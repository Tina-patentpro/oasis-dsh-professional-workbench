<a name="绿洲慧写-dsh-专业工作台预研"></a>

# DSH 专业工作台 · 早期原型

在桌面右栏登记材料、预览结果，再由人确认是否写入新文件。这份原型可用来研究不同工作区如何分别保存任务，以及重启后如何接着处理。

**[查看后续的 DSH-Oasis 桌面插件](https://github.com/Tina-patentpro/DSH-Oasis)** · [浏览早期实现](packages/oasis-professional-service/) · [试写交底材料](https://github.com/Tina-patentpro/oasis-patent-skills/blob/main/docs/inventor-handoff.md)

## 读懂一次本地操作

1. **登记**　选择研发辅助或发明专利撰写，填写表单并登记当前工作区内的普通文件。系统计算文件摘要，保存元数据。
2. **预览**　`local-mock` 只重组表单和材料元数据，不使用文件正文，也不向外部模型发送任务。
3. **审核**　专利事实尚未确认时，审核和写回会受阻。通过后先看写入预览，再确认创建新文件，原文件保留。
4. **复查**　切换工作区或重启 Host 后，检查页面、运行快照与审核记录是否仍属于原工作区。

<a name="当前边界"></a>

## 适用范围

第三周分别检查了安装包的内容和隔离工作台的本地操作。要复查，可先看[包内检查覆盖什么](#包内检查)，再看[如何在隔离环境验证](#隔离验证)。

验证只覆盖当时的 DSH `0.1.1-rc.2` 隔离回环环境，状态为 `externalSystems: not-invoked`。真实模型、Dify、收费服务、其他版本和专业内容质量需要另行验证。

<details>
<summary><strong>源码组成与右栏行为</strong></summary>

## 当前组成

- `packages/oasis-professional-service`：Host 状态工具、Web Client、构建配置和 Bundle patch。
- `.dsh/skills/dsh-plugin-development`：以当前 DSH 版本、官方合同和隔离 Profile 规则为基线的插件开发 Skill。
- `.dsh/skills/oasis-rd-intake`：技术研发与中国发明专利任务受理 Skill。
- `scripts/dsh-isolated.cmd` / `scripts/dsh-isolated.mjs`：只接受可追溯到官方 `@deepseek-ai/dsh` 包的 CLI，以 `shell:false` 原样传参，并把运行限定到项目 `.dsh-test` 或 `%TEMP%\oasis-dsh-*` 下的无链接隔离 Home。
- `scripts/dsh-local-api-smoke.mjs`：仅允许 loopback、固定 RPC allowlist 且校验 `result.ok=true` 的烟雾工具。
- `scripts/verify-week1-supplement.mjs`：新建临时 Profile、启动无凭据回环 Host、运行 RPC/Skill/live Slot/A-A-B 浏览器回归、保护真实 Profile 并在成功后清理临时根。
- `scripts/baseline-capture-core.mjs` / `scripts/compare-baselines.mjs`：普通文件强哈希、link 目标文本哈希且不遍历目标，并以精确 allowlist 失败关闭。
- `scripts/verify-week2-persistence.mjs`：在同一临时 Home 上执行 Host1 写入/冲突、Host2 恢复和真实浏览器 A/A/B/A、刷新及布局验证。
- `scripts/verify-week3-local-loop.mjs`：在全新临时 Home/Workspace 中验证 v1→v2、两类本地工作流、材料登记、运行/审核/写回、Host 重启、浏览器交互、原生节点身份和文件系统后置条件。
- `scripts/audit-week3-closure.mjs`：对最终 tarball 执行根目录 allowlist、敏感信息、业务边界、材料/写回结构和生命周期脚本审计。

## 右栏合同

- 入口注册到 `conversation.input.right`；`shell.overlay`只作为生命周期锚点，工作台通过 React Portal 挂到 `document.body`；不注册 `details`、`root`、`sidebar` 或 `conversation` 单槽。
- normal 由版本化最小布局适配器给 `#root` 增加插件自有360px右侧推挤，保证中栏不被遮挡；expanded清除推挤并只读跟随原生侧栏边界；hidden卸载面板、清除全部自有CSS/属性并把焦点返回当前Workspace入口。
- 视口小于1024px或预计中栏小于520px时，normal请求自动显示为expanded；DSH DOM失配、布局冲突、异常、HMR和卸载均fail-closed并恢复原布局。
- 页面状态按 DSH Workspace 保存；Workspace 只通过当前 Session 在 `sessionIds` 中的唯一归属解析，不按 cwd 猜测。
- 新页先显示两类工作流选择，选择后原位显示“工作流输入”“项目材料”“生成与结果”“人工审核与写回”。
- 当前 Host 以严格 schema v2、revision/CAS 和 Workspace 串行化持久化任务页、材料元数据、不可变运行快照、审核与写回记录，并固定资源预算（32 tasks、64 inputRefs、JSON 深度 8、草稿 1 MiB）。
- 材料只能登记当前 Workspace 内的普通文件；Host 在本机流式读取字节计算 SHA-256，但不提取、不持久化正文，也不把正文用于本周 local-mock。
- local-mock 只确定性重组表单和材料元数据，不调用外部专业服务；专利未确认事实会阻断审核/写回。写回先预演、后确认，只创建新文件且默认 no-overwrite。

</details>

<a name="包内检查"></a>

<details>
<summary><strong>静态检查和包验证</strong></summary>

## 静态与包验证

```cmd
cd packages\oasis-professional-service
pnpm install --frozen-lockfile
pnpm --config.verify-deps-before-run=false run verify
cd ..\..
node --test tests\scripts\*.test.mjs tests\skills\*.test.mjs
```

`verify-deps-before-run=false`只关闭 pnpm 11 在执行脚本前的隐式重装；显式的 frozen install 仍然必须先成功。依赖升级必须单独执行并审查锁文件。

## 静态包检查边界

`scripts\audit-week3-closure.mjs` 虽保留历史文件名，但职责仅是检查实际 tarball 的文件 allowlist、秘密和个人路径特征、测试夹具泄漏、浏览器持久化 API、网络监听、递归删除及安装 lifecycle。报告固定声明 `scope: STATIC_PACKAGE_ONLY`、`semanticProof: false`，结果只使用 `CLEAN/FINDINGS`。

该工具不证明路径和并发语义、Domain 持久化一致性、DSH Host/浏览器行为，也不证明技术、专利或法律专业质量；不得把静态 `CLEAN` 当作 Week 3 或产品总体验收结论。

</details>

<a name="隔离验证"></a>

<details>
<summary><strong>Windows 隔离验证步骤</strong></summary>

先检查脚本中的本机目录和浏览器路径是否适用。请勿直接使用日常工作配置。

## 一键隔离 Host 与浏览器验证

```cmd
set OASIS_BROWSER_EXECUTABLE=C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe
node scripts\verify-week1-supplement.mjs
node scripts\verify-week2-persistence.mjs
node scripts\verify-week3-local-loop.mjs
```

验证器只接受本机 loopback Host，各自使用 `%TEMP%\oasis-dsh-*` 新 Profile。Week 1/2/3 三个验证器会对预设的真实 DSH 配置目录 **整棵树**建立前后基线；统一使用 `lstat` 识别链接、用 `readlink` 记录链接目标文本及其 SHA-256，并且不跟随链接目标。任何前后行级差异都使验证失败。验证成功后还会确认安全边界再清理临时根。浏览器路径必须解析为真实普通文件；不得在命令、日志或文档中写 API Key。

手工检查隔离路径时可使用下列命令。

```cmd
scripts\dsh-isolated.cmd --print-home
scripts\dsh-isolated.cmd --print-bin
scripts\dsh-isolated.cmd --home C:\path\to\new-temp-home plugin --profile web add .\packages\oasis-professional-service
scripts\dsh-isolated.cmd --home C:\path\to\new-temp-home --profile web --dump-config
```

`--dump-config`会准备 Profile 文件，不是对真实 Profile 的纯读取操作。

</details>

---

[绿洲慧写主页](https://github.com/Tina-patentpro) · [发明人练习](https://github.com/Tina-patentpro/oasis-patent-skills/blob/main/docs/inventor-handoff.md) · [反馈问题](https://github.com/Tina-patentpro/oasis-dsh-professional-workbench/issues) · [许可](LICENSE) · [NOTICE](NOTICE)

公开反馈请只用虚构材料。不要上传未公开发明、客户文件、凭据或含个人信息的日志。

### 开发者附注 · 第四阶段 API 离线核验

仅在运行 scripts/verify-oasis-api-phase4.mjs 的 prepare 或 inspect 阶段时使用。日常阅读和体验不需要配置此项。

在当前终端将 `OASIS_API_AUTHORITY_FILE` 设为已核准 API 基线文档的绝对路径。Windows PowerShell 示例（请替换成自己的文档路径）：

~~~powershell
$env:OASIS_API_AUTHORITY_FILE = 'D:\Baseline\API接口文档-用户端.md'
Get-FileHash -LiteralPath $env:OASIS_API_AUTHORITY_FILE -Algorithm SHA256
~~~

所需原始文件 SHA-256 为 `429357F3E60E39AEAAE1C879C475D629633E88F5A1F71975C618C6899768FEB1`。文件必须是可读的普通文件，不能使用目录或符号链接。准备阶段会在创建证据目录前校验，采集前后仍会检查。文件缺失或摘要不符时，请向基线维护者核对原版。不要直接采用前端仓库的当前同名文件，也不要改写预期摘要。
