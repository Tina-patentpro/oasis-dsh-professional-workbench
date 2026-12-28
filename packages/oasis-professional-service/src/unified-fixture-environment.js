import { createHash } from 'node:crypto'
import { lstatSync, realpathSync } from 'node:fs'
import { resolve, dirname } from 'node:path'

// Development-only admission, not a user-facing generation setting or a production provider.
export function isUnifiedFixtureEnvironment(env = process.env) {
  if (env.OASIS_UNIFIED_FIXTURE !== '1' || !env.DSH_HOME) return false
  // This isolated candidate is not a portable fixture-enabled release.
  if (typeof env.DSH_HOME !== 'string') return false
  const expected = resolve(env.DSH_HOME)
  try {
    const normalized = path => resolve(path).toLocaleLowerCase('en-US')
    // Preserve the original Windows fixture allowlist without publishing the path.
    if (process.platform !== 'win32' || (process.platform === 'win32' && createHash('sha256').update(normalized(expected)).digest('hex') !== '5961cae257a032928278ebddc44a5d356e15f9c17819b8969b89c90dce8b9d66')) return false
    if (normalized(env.DSH_HOME) !== normalized(expected)) return false
    for (const path of [expected, dirname(expected)]) {
      if (lstatSync(path).isSymbolicLink() || normalized(realpathSync(path)) !== normalized(path)) return false
    }
    return lstatSync(expected).isDirectory()
  } catch { return false }
}

export function isNativeOfflineEnvironment(env = process.env) {
  return env.OASIS_NATIVE_OFFLINE === '1' && isUnifiedFixtureEnvironment({ ...env, OASIS_UNIFIED_FIXTURE: '1' })
}
