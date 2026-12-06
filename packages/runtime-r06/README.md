# R06 · 继承望气台近景的明确规则身份

状态：**隔离候选实现；未合并、未部署**。基线 `e22798b91d603a22badb00be9ea0d47c3e932d33`；旧 `runtime-r05` 所有文件与原美术保持原样。新的独立零依赖入口为 `yingjie-public-visual-r06-v1`，可由主仓校验精确源码摘要后直接加载。

## 实际变化与保留边界

在原 `prologue-v1.2-transcendence-r02-candidate` 精确 tuple 之外，只增加 `prologue-v1.3-transcendence-r06-candidate`。两者仍要求 Canon `prologue-canon-v1.1-candidate` 与 artifact `sha256:04ace8867f5c52e70529a6c0f9a6eaaf647e8ab33dbcc095bd7c83e1f0b88395`。规则前缀、其他 Canon 或任意新版不因此获得资格。

R06 主仓新规则增添直接渡口交谈见证，观察与清障语义沿用 v1.2。本模块不读取交谈见证来授权图像。地点仍只有望气台，镜位仍只有 `detail`。当前落石必须有当前事实、已知事实、可见物件和匹配画面锚点；只有历史记忆或未知状态不会取得堵塞画面。公开任务完成、`obstacleCleared` 与 `SceneSpec.clearance` 必须一致。

清障后沿用已审局部清地形，旧石面鸟层退休，并保留「清障后的鸟群位置尚未呈现」的说明。芦花渡和其他地点仍 text-only；没有新图、扩大镜位、完整鸟群运动或人物视觉能力。旧 H3B2S 语义 FAIL 没有被本模块接入或宣告修复。

输出 schema、身份、修订、地点、游戏时刻、子地点与数值检查保持不变。token 包含新 providerVersion 和实际规则 tuple，不是登录令牌；主仓仍须处理认证 epoch、迟到 HTTP/图片、历史标识以及切换后撤销旧展示。原历史快照仍属于自身修订，不能重标成当前场景。

## 实际组件核验

```sh
node --test --test-reporter=tap packages/runtime-r05/test/*.test.mjs
node --test --test-reporter=tap packages/runtime-r06/test/*.test.mjs
sha256sum packages/runtime-r06/index.mjs
```

原 R05 **8 项通过**；R06 **14 项通过**，其中 8 项继承旧行为回归，6 项新增精确 tuple、堵塞/清障图片与旧入口逐字段比较、未知/仅历史/已知否定、矛盾事实、地点/镜位/时点、迟到历史正文以及独立入口加载检查。旧入口拒绝新 tuple 是正确的版本边界负对照，不是旧入口故障。所有 test 均为合成公共 wire 组件输入，不冒充真实 PG、浏览器或独立审查。

[实际命令、运行版本、精确输入与原始日志](evidence/verification.json) 同时核对旧 R05 五个文件逐字不变。主仓 R06 的真实跨仓运行及新规则实际语义由主报告单列；本组件不持有世界权威，没有模型调用、付费、部署或真人审美优越性证据。
