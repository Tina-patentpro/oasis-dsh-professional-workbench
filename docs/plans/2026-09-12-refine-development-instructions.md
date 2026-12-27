# 开发指引维护计划 — 2026-09-12

## 目标与授权
用户已批准审计后的跨根目录方案。本地项目没有 OpenSpec；本文件是等价 scoped record，主变更为 %OASIS_SYNC_ROOT%\Codex\openspec\changes\refine-agents-and-custom-skills-for-astra。

## 写入范围
仅本项目 AGENTS.md、.dsh/skills/dsh-plugin-development/SKILL.md 及 references/official-contracts.md；新增本计划、docs/project-current-state.md 与 docs/governance/agents-history-2026-09-12.md。完整路径、基线和逐文件候选见 %OASIS_SYNC_ROOT%\Codex\reports\agents-skills-astra-20260912\baseline.json。

## 实施
1. 保存原文及哈希，保留未提交/staged 工作；候选先放新报告目录。
2. 提取持续规则，完整旧文存档，最新阶段放条件读取索引；同步已取消保密门禁，保留其他安全边界。
3. 写前比较原始哈希，发现并发修改即停该目标；新文件无覆盖创建。
4. 检查原文字节、有效规则、链接、Skill 格式、目标差异及保全清单；不运行安装/模型/业务验证。

## 验收与停止条件
仅开发指引静态验收；不声称 DSH 运行或 App 加载生效。历史不能续期一次调用，取消保密不代表技术通过。并发变化、路径跳转、受保护文件变化或必要合同缺失时停止，不覆盖或弱化验证器。App/行为证据由用户已有或自行发起的真实任务返回，记录在主变更；不自动创建任务或消费预算。

## 不做
不修改 flow-2-6 正文、业务代码/YAML、Profile、凭据、配置、第三方 Skills、旧证据或 Git 索引；不提交、推送、发布、远端写入、安装、启动 DSH 或真实调用。回退仅可在已安装哈希仍匹配时逆向恢复本次内容，不覆盖其他任务。
