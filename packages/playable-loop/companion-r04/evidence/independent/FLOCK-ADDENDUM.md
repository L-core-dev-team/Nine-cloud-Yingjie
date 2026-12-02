# R04 独立补充复核：已知鸟群与局部地形画面

审查与实际执行者：`/root/r04_independent`。这是 `INDEPENDENT-REVIEW.md` 所记九组与其无 overlay 候选之后的补充，原报告、九组脚本、原执行结果及对象记录均保留。

## 一、再次由实际画面与原文发现遗漏

根代理在真实 GPU 截图和原文核对中发现：`clue_rockslide` 明确描写石上停着灰羽鸦，而此前选出的堵塞底片只有地形。主仓原 `TianguangScene` 已有该公开 clue 与独立 flock 层的对应关系。因此实现者恢复了 **仅在当前堵塞正证下** 使用的既有 `loc_wangqitai/detail.flock.webp`，没有扩展镜位、生成新图或启用模型。

本人直接查看了该透明层，包含多只灰色鸦形，没有据此宣称完整鸟群数量与正文数字一致。层的 SHA256 为 `25643b0f3df522e6a9f31379b366e355aa22ced0e256a875a2cc111d62ae83f1`。图片显示的是局部近景，不是对全文全部数量、方位或装饰细节的证明。

另一个研究者指出清障正文仍有“又落回石头上”等描写。**清障不代表已知无鸟。** 根代理明确采用带范围说明的清障地形局部图：清障后的鸟群位置尚未呈现；不把旧堵塞石面的 flock 坐标直接粘贴到新地形。这一限制应同时保留在 UI 与正式报告中，不能由组件 PASS 隐去。

## 二、同字节两组红绿

在实现者修改前，本人冻结了无 flock 候选，位于 `pre-flock-candidate/`。其中：

- policy SHA256：`ae100a6781c131b0bf8b176873113071933208ebb8c59a78d9c7be59e9e977b1`。
- controller SHA256：`b639e44ca3f5edbd2990989e3af69da596ac2693d64b2431a425458c8f9cb27d`。
- candidate SHA256：`597402b2eb70f2b0d69e8cb3eb9bf9c5a43fe97d5f249177040514d435178986`。

新增独立脚本 `flock-adversaries.test.mjs` SHA256：`03af853e3bc8d986b2197361352d12a23c340f152da61eb80d01ffce4d4bcbb7`。

| 组 | 初版无层 | 修后同字节 | 范围 |
| --- | --- | --- | --- |
| F1 | FAIL | PASS | 实际 policy 在真实 `sceneSpec/readView` 公开夹具上：当前落石堵塞 clue 应有既有 flock；捕获历史允许该层；未知与过期当前依据不能获准；清障局部地形不复用旧坐标 |
| F2 | PASS | PASS | 实际 controller 在明确合成的授权 presentation plan 与 decode 屏障上：旧层解码迟到不能跨认证 scope，也不能贴到后来已选的清障地形 |

F2 直接给控制器提供预期图层计划，以便隔离异步边界；它没有借此宣称旧 policy 已正确选择图层。旧 policy 的缺层由 F1 真实失败揭示。此处仍是 **组件层执行，不是浏览器/GPU执行**。

原九组脚本逐字未改，与新增两组联合亲自运行 **11 PASS / 0 SKIP**。再次带前后源码哈希确认的复跑亦 11 PASS，输入一致。这是同十一组重复确认，不能相加成额外覆盖。原最初 wide 八组、后来收窄九组与本次十一组存在大量继承，也不能简单累计。

## 三、证据与限制

- `flock-red.log`：1 FAIL / 1 PASS。
- `flock-green.log`：同字节 2 PASS。
- `visual-adversaries-with-flock.log`：11 PASS。
- `visual-adversaries-with-flock-confirm.log`：同十一组重复确认。
- `flock-inputs-before.json`、`flock-inputs-after.json`：此次所读 policy/controller/candidate/adapter/session 前后哈希一致。

本人没有执行根代理的实际 GPU 截图、真实纹理传输延迟或真实 decode 浏览器旅程。此处引用根代理发现的触发原因，并亲自运行独立组件反例；实际浏览器证据由根代理单列。

完整鸟群的清障后连续性仍未完成。清障无旧 overlay 只表示不复用错误坐标，**不表示鸟群不存在**。未知没有被当成已知否定；旧 H3B2S 离线 FAIL、非 root 分支、再次堵塞、外部模型、生图与生产边界均未被此补充改变。
