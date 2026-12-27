# S6 第三批：统一草稿 API 离线准备（3a）

状态：**STATIC_ONLY**。只完成 Host/RPC 准备环节；未完成统一 API 执行链、原生设置选择 UI、Desktop 安装包或真实 API 验收。

## 范围与保全

- 依据用户“同意进行下一步”，延续已批准离线接线；不重新实现已有四字段文档映射。
- 开始前核对上一批收据：162 项源代码、测试、package/lock/patch/build 配置与主目录、隔离构建均一致；两个已生成 lib 与上一批一致。已有未提交 S6 变更全部保留，不暂存、提交或推送。
- 权威 API 文档 SHA-256 仍为 `429357f3e60e39aeaae1c879c475d629633e88f5a1f71975c618c6899768feb1`。
- 持久变更仅为主源码、对应测试、计划记录及既有隔离构建测试副本；没有安装到开发 Profile、操作日常 DSH、读取凭据或实际外传。原候选 `--check` 会临时建立并正常释放根目录 `startup.lock`，不启动 Desktop/Host。

## 实现合同

新增精确 POST/RPC `task/prepare-api`，仅接受 Workspace、task 及显示的业务/设置 revision。Host 读取同一份权利要求 v2 草稿，复用 `claims-api-document.js` 的 UTF-8 TXT 和四字段映射。客户端不能注入正文、绑定、输入哈希或上传 URL。

返回分离的准备快照：Workspace 路径、完整绑定、两个 revision、模板/来源/输入版本、四字段原文、映射 revision、文档字段/文件名/字节长度/SHA-256、映射后的文本字段及文件 URL 允许来源。`allowedUploadOrigins` 指允许接受的上传返回文件 URL 来源，不是新的材料上传目的地址。

`preparationSha256` 绑定上述准备内容，重复读取稳定，账户/目录/服务/schema、设置 revision、输入变化都会改变。它不是凭据快照、认证证据、上传回执、持久运行标识，也不是调用授权；不修改旧运行哈希。

缺少/跨 Workspace 绑定、Workspace 根变化、origin/environment 变化、旧 revision、错误模板/来源、空技术交底、非法 Unicode、额外文件/上游材料、未结束生成均拒绝。源对象与响应不共享可变引用，旧结果/审核/回写不变。

响应固定 `status=unverified`、`canSubmit=false`，明确列出绑定、文档服务合同及执行接线未完成。保存的旧 schema hash 不能证明 TXT 和省略其他字段已被真实服务接受。不开放 UI 来源，不进入 legacy start/continue，不读材料文件，不读取凭据，不上传/创建/轮询，不写原生设置或业务存储。

## 新鲜验证与异常记录

执行器为显式 `cmd.exe`；通过既有隔离运行器固定私有 Node、DSH_HOME、用户目录和 npm 缓存。主 node_modules 未更新。

路径前缀：
%OASIS_SYNC_ROOT%\9、绿洲慧写4.0预研\.dsh-test\source-promotion-20260915

| 检查 | 收据/日志 | 结果 |
|---|---|---|
| TDD 红灯：新增准备路径尚不存在 | check-1789875521353084200.json / .log | 退出 1，路由缺失/unknown endpoint，非依赖导入故障 |
| 新准备、已有文档映射、绑定、实际 Host 注册、RPC、账户/配置及未知创建防重发定向回归 | check-1789875650960094800.json / .log | 108/108，退出 0 |
| 第一次整体验证 | check-1789875676097457700.json / .log | 构建、484 测试通过，2 个旧路径条件跳过；pack 前隔离 npm.cmd 路径解析失败，整体退出 1，不计为 verify 通过 |
| 最终 `npm run verify` | check-1789875726575201100.json / .log | 构建、484 测试通过，0 失败、2 个旧路径条件跳过；pack dry-run 94 项，整体退出 0 |

第一次 verify 暴露已有测试运行器将中文绝对路径写入 UTF-8 npm.cmd，在当前代码页 936 下不能执行的问题。本批只做一次最小本地修正：隔离 npm.cmd 改用 ASCII `%~dp0` 相对定位同一私有 Node，并同步原运行器的期望字节；未改变 App/系统 shell 或代码页，也未改全局 npm。旧 shim 字节保留于：
%OASIS_SYNC_ROOT%\9、绿洲慧写4.0预研\.dsh-test\s6-mapping-20260920-npm-before.cmd

复核方式为单代理代码复核，不冒充独立审计。重点检查无权限升级/无真实副作用、当前草稿和绑定归属、响应脱离源对象、旧执行防重发回归以及历史变更保全。

最终 163 项输入与隔离测试副本哈希一致，相比上一批仅 7 项既有源/测试文件变更及 1 个新增测试；package、lock、补丁配置未变。两份 lib 重新构建后与上一批保持一致，无需回写。两项候选 pin 哈希保持，原候选完整启动预检退出 0；未启动候选。`git diff --check` 退出 0。

输入哈希、红/绿/失败后修正的全部日志哈希与收据、候选 pin 及预检结果：
%OASIS_SYNC_ROOT%\9、绿洲慧写4.0预研\.dsh-test\s6-mapping-20260920\verification.json

## 后续与不可替代的证据

任务 3b 仍待接线：真实服务语义指纹、TXT/字段省略合同、冻结输入、上传回执和既有执行状态机，以及共同编辑/审核/保存/对话结果操作。原生绑定选择 UI 和 Desktop 验收也未完成；本批没有新界面设计。

真实账号/服务读取、材料上传、创建及费用须遵守独立授权；测试中的合成绑定与 mock 传输不构成真实服务证明。S6 不得标记完成。
