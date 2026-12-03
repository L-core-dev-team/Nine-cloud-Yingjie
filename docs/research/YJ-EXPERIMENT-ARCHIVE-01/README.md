# 映界实验总档案：设想、实施、数据与失败

- 档案编号：`YJ-EXPERIMENT-ARCHIVE-01`
- 整理日期：2026-12-03（北京时间）
- 数据截点：项目二 dev02 回执；项目一 IDENTITY-04；映界主体供应商接收修补 `bcf95fa4`。
- 性质：研究记录整理与 GitHub 文档归档，不是新增实验、业务代码合并或产品验收。

**2026-12-03 原件补齐：** 两个原始 ZIP 已由用户提交至本归档分支（上传提交 `57619cdb03a78ffbe8f608f6553fa51aa49d5482`）。本次读取远端目录，两个文件字节数与 Git blob SHA-1 均与本会话实际取得并校验的原件完全一致。参见 [原始数据核验报告](evidence/raw/README.md)。这不是重新运行模型或复算历史定位成绩。

## 先读结论

**项目二目前验证了“能够在真实生成时保存参考侧与成图侧特征”，没有验证出这套特征读出能够增加实例身份识别。** dev01 的 A/B 都为 2/2；dev02 的 A/B/C 都为 0/2，全部弃判。缺失正确候选的单实体查询中，三组又各错绑 2/2。正式八场景没有执行。[S2 完整报告](S2-EXPERIMENT-REPORT.md)

**项目一已经取得部分跨独立生成的身份识别正例，但样本规模和困难条件仍不够。** IDENTITY-04 的独立组四图含六次身份请求，其中三个可辨身份全部正确绑定，另三项合理留空；三个正例只涉及两个登记实体。不能把这写成通用定位已经解决。[项目一历程](S1-HISTORY.md)

**主体系统的工程能力与视觉质量要分别评价。** 时机、复用、撤图、恢复和接收故障处理已有证据；最近唯一一次真实供应商派发在图像传输时断流，尚未证明自主新图完整返回、验图并展示成功。历史手工 ImageGen、研发 Codex 阅图、模拟控制图不能替代该证据。[前置与主体实验](SUPPORTING-EXPERIMENTS.md)

## 阅读入口

| 文件 | 内容 |
|---|---|
| [S2-EXPERIMENT-REPORT.md](S2-EXPERIMENT-REPORT.md) | 最初设想、研究路线收缩、实际执行、dev01/dev02 全部已披露数据、负控、成本、失败及结论边界 |
| [HYPOTHESES-AND-FAILURES.md](HYPOTHESES-AND-FAILURES.md) | 已支持、未支持、未测试假设；可能根因；曾经的设计偏差与修正；重新开启研究的条件 |
| [S1-HISTORY.md](S1-HISTORY.md) | 方案一从 2/10、独立组 0/8 到有限跨生成正例的逐阶段数据，不混淆开发与留出 |
| [SUPPORTING-EXPERIMENTS.md](SUPPORTING-EXPERIMENTS.md) | VERIFY、SHADOW、REPAIR、集成和 CORE 的数据与自主运行边界 |
| [DATA.json](DATA.json) | 结构化实验指标、空值、来源、分母、费用及提交索引 |
| [METRICS.csv](METRICS.csv) | 可用于电子表格的逐指标导出；不同组不能直接汇总成总准确率 |
| [SOURCES.md](SOURCES.md) | 用户执行回执、已读取文档、公开一手研究的分级索引 |
| [evidence/DEV01-RECEIPT.md](evidence/DEV01-RECEIPT.md) / [DEV02-RECEIPT.md](evidence/DEV02-RECEIPT.md) | 本次收到的执行回执转录；不是原始 ZIP、张量或逐候选原文件 |
| [原始证据包与核验](evidence/raw/README.md) | dev01/dev02 原始 ZIP、原图、内部特征、实测配置及耗时更正 |
| [HANDOFF.md](HANDOFF.md) | 原件缺口、补齐方法、复验顺序、版本归属及后续接手边界 |
| [SHA256SUMS.json](SHA256SUMS.json) | 当前归档文件与原始 ZIP 摘要，注明原件本地校验及远端核对方式 |

## 证据范围：原始生成包已补齐，完整复现材料尚未齐备

初次归档（`523d8c6db5cff0415664c03d33033f537cb75f98`）整理的是会话实验回执、任务书与审计资料。后续已取得并实际核验两份生成原始包，并将未修改的原件保存至本分支：

- [dev01 原始 ZIP](evidence/raw/yj-grounding-return-ru8mZvRa.zip)
- [dev02 原始 ZIP](evidence/raw/yj-dev02-return.zip)

原包包含 PNG、生成期与后验特征、种子、层/步信息和实际资源记录；24/24 有效载荷通过内部 SHA-256 校验。本轮远端按文件大小与 Git blob SHA-1 核对，未重新下载二进制文件逐字节计算 SHA-256。

原件纠正了耗时口径：dev01/dev02 纯生成时间分别为 28.23/27.51 秒，阶段总耗时分别为 41.83/39.87 秒。初次整理的 DATA.json、METRICS.csv 和执行回执转录保留历史口径，须结合[原件增补](evidence/raw/README.md)阅读，不能把旧的未知字段或 39.87 秒继续当作当前纯生图事实。

仍缺原始参考 PNG/掩码、匹配与评分源码、完整候选和逐例预测、标注依据、正式账单。历史 A/B/C 成绩仍来自执行回执，本轮未独立复算，正式八场景仍为 NOT_RUN。详见 [HANDOFF.md](HANDOFF.md)。本次没有重新启用云实例，也没有改变业务分支、main、正式点击或自动编辑权限。

## 当前建议

归档当前 UNO 特征读出路线，保持原件和资源可恢复，研发优先级可转向项目一。这个建议针对本轮配置与投入决策，**不把两张开发图的结果扩大为“所有生成期信息无效”或“方案二整体被证伪”**。继续研究应先有具体新机制与区分性验证，不自动追加 dev03 或八场景云运行。[假设账本](HYPOTHESES-AND-FAILURES.md)
