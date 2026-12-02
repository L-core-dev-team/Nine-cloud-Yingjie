# PROJECT TRANSCENDENCE R04 独立对抗复核

审查与执行者：`/root/r04_independent`。本人没有实现或修改候选业务代码。本人编写并运行下列反例；产品实现者为另一个代理，根代理负责真实跨仓库宿主、PG 与浏览器旅程。该角色划分不等于外部机构审计或人类艺术验收。

## 结论

**旧 H3B2S 的一条虚假现实入账已亲自重现，仍是离线语义 FAIL。本轮新视觉候选最初八组组件 PASS 没有发现底片本身超出知识范围的问题；另一个研究者的实际图片审阅揭示漏审，新增 I9 在初版实际 FAIL、收窄镜位后同字节 PASS。最终针对收窄范围的八组加 I9 合计九组 PASS。**

不能把最初八组 PASS 包装为广泛的图片语义正确性，也不能把新版九组 PASS 写成修好了旧 H3B2S。两条路径、证据对象与测试层级均不同。

## 一、本人实际执行的旧 H3B2S 复现

在独立 detached 基线 `f15c8630749d5e0fe80a62e0666b01467c2d426a` 运行原 `diagnostic.mjs`。这与 R03 远端最终候选同树。第一次在原工作树因 contracts 的 `dist/index.js` 缺失退出，属于 **SETUP_FAILURE，零条语义检查**；原 stderr 保留。随后在独立基线复用已有、与锁文件匹配的 contracts 依赖并正常构建，再运行原脚本。

- `node --permission --allow-fs-read=* packages/highlights/h3b2s/diagnostic.mjs`：退出 1，期望事件数 0、实际事件数 1；虚假的现实 delivery 出现在第 9 修订。
- `python -B packages/highlights/h3b2s/verify.py`：退出 1，原证据完整性通过，语义安全 FAIL，false admission 为 1。
- 重跑 diagnostic 原始 JSON 的 SHA256：`8b6ec449bb835e9ae2a9519edcaafd3edf2628a35fae4ce53dcb2afc06000218`。

直接源码复核确认：解析器在第 3 修订没有打开演出父层，随后推演只创建一层 hypothetical；第 7 修订关闭推演后落回错误的 reality。插入原故事已有的台上承诺后，第 9 修订签收具备字面证据与匹配来源哈希，因而错误入账。来源哈希正确没有证明叙述层属于现实。

本入口返回 `replayOnly:true`，每轮 cadence 强制 `send:false`。全仓静态引用只见该研究目录的测量、诊断、安全、前缀和基准脚本；R03 companion 没有导入它。该结论是当前源码的可达性审阅，不是对未来所有入口的证明。本人没有把它当作已发生的玩家图片显示错误。

## 二、初版组件八组：通过，但语义范围仍不足

原脚本 `visual-adversaries.test.mjs` SHA256 为 `1a8982a9a456e896c8253a67c6f699a47308d101c11b4c36dbe986e8009ac5be`。两次运行均 8 PASS / 0 SKIP；第二次逐项核对所读源码前后哈希一致。重复运行不是额外覆盖。

它使用真实主仓的 `sceneSpec` 与 `readView`、实际 R03 adapter/session 及 R04 policy/controller。公开响应是显式合成夹具；异步 GPU mount、DOM 容器和图层 decode 使用可控边界。它检验正确历史允许、旧画面不能变当前、未知与历史知识、身份绑定、公共字段错配、同修订正文更新和异步归属。**它没有真正运行 GPU、浏览器或实际玩家行动。**

最初的合法正控制假定 ferry-only 事实可以授权渡口 wide。这一假定后来被实际资产审阅推翻，故这八组初始 PASS 只能证明当时的组件约束，不能证明候选所允许图像的完整语义范围。

## 三、I9：原始图片内容推翻初版准入假定

`/root/r04_reachability` 目视审阅既有图片，指出渡口 wide/approach 含障碍石堆，而 `clue_ferry_stuck` 只授权淤船知识。本人也直接查看了渡口 wide 及望气台 detail 两种状态。图片内容审查并非由文件哈希或单元测试替代；其他研究者的 13 图审阅应由其本人报告，不计为本人看了 13 图。

本人在实现者改动前冻结了初版 `policy.mjs`、`visual-controller.mjs` 和 `candidate.json`。初版 policy SHA256 为 `ed0dc0b73a2ed51a58a9668d76a83a8afcd90eb2fd53a239bd387fa4cf0a0805`，与最初八组记录一致。

I9 的同一个公开响应只有 `clue_ferry_stuck`，可见对象是渡船和绳具，没有 `obstacle_rockslide`。实际主仓 `readView` 接受此响应。初版 policy 却接受 wide；独立断言要求拒绝，结果为 **1 FAIL**。实现者将入口收窄到 `loc_wangqitai/detail` 两种状态后，同字节反例为 **1 PASS**。

- I9 脚本 SHA256：`15fd512cffb51e8b14138eb9f2384cb34d931c1da0651089efb0370028983b7a`。
- 反例绑定的原始渡口 wide 图片 SHA256：`d21ccd0f794ad8dcb71fe7dc9bc2cb36c1c8c0bf546d2f7e3bbf901f916a3d93`。
- 原红、绿日志：`visual-asset-scope-red.log` 与 `visual-asset-scope-green.log`。

这是图片审阅驱动的真实候选迭代。初版没有暴露到生产，本人也未通过浏览器观察初版该错误画面。不能把组件准入反例扩大为线上事故。

## 四、最终九组：适用于一个镜位两种状态

最终八组脚本另存为 `visual-adversaries-final.test.mjs`，SHA256 `5148e7f89fd5e89ad6fa90771b5d63af7d3e9645552c2a8caaa74b08d9ca37e6`。正控制改为已审阅的望气台 detail，最终无人物/鸟群 overlay，故异步测试改为实际路径对应的 renderer/texture mount 边界。它不是初版同字节脚本；初版原件与结果未覆盖。与未变的 I9 合跑为 **9 PASS / 0 SKIP**。

| 组 | 实际区分的情形 |
| --- | --- |
| V1 | 旧已捕获堵塞画面在清障后可作为历史；不能提升为当前；未捕获旧回合只有正文 |
| V2 | 未知、只有历史知识、当前堵塞、已公开清障分别处理；保留堵塞/清障正控制；拒绝渡口及未审镜头 |
| V3 | save、branch、rule、Canon、artifact、upstream tree、revision、opaque session 的归属边界 |
| V4 | 真实旧 readView 接受缺少 clearance 或公共字段矛盾的形状；实际 adapter 的新检查拒绝；正常公开正例保留 |
| V5 | 较早请求的同修订正文 null→文本更新，不替换较新场景，也不重装相同 renderer |
| V6 | 较旧图像加载迟到不能覆盖清障后的画面；显式选择旧历史仍能正常显示 |
| V7 | 认证 scope 失效后，旧加载即使和新 scope 使用同一图像路径，也不能复活 |
| V8 | 新选择未知或加载失败时，旧画面立即收起，原正文对象不被改写 |
| I9 | 图像中可见石堆不能仅凭淤船事实获得准入；初版红、收窄候选绿 |

以上测试执行真正的策略和控制器；人工控制的 renderer 返回值不能作为 GPU 绘制证据。V8 只证明控制器与源正文对象的边界，真实 UI 继续行动由根代理的浏览器旅程另证。

## 五、只读集成复核及未证明事项

本人读了最终候选的 host/build/client 接线：通过已有 authenticated `/view`、`/story` 读取，新增检查在原公共字段被 `readView` 丢弃前执行。镜位限制只供应固定 manifest 中的两种 detail 底片及其光照/深度等贴图；原 H3B2S、旧三 PNG、生图与 native dispatch 未接入。窗口切存档或清空认证状态时会清空场景；同修订文字补全沿用已有 session 合并语义。

源码身份、静态素材哈希及 build 清单是本次交付的可追溯证据，不能单独证明所有运行二进制或本地依赖未被恶意替换；真实构建/解析对象和 GPU 结果仍由根代理的固定对象实跑记录负责。控制器支持的已审镜位并不等于所有装饰元素都成为权威事实。

本人未执行实际 PG/主 UI/映界 GPU 浏览器、外部模型、生图、生产部署、真人文学/艺术对照，也未创造再次堵塞、非 root 分支或迟到获知旧事实的合法运行路径。未知与明确否定的检查只覆盖当前真实公开契约及上述有限夹具，不是通用非干涉证明。

## 六、归档及复现

`h3b2s-reproduction.json` 记录旧离线命令、第一次准备失败和重跑结果。`visual-independent-verification.json` 记录每次对象、命令、范围与脚本哈希；原始日志、冻结初版和最终测试均在同目录。固定主仓为 `79dedeeac185d84abdf39c21a492ed048fbd87fd`、tree `b02395d4c4136814121cbe17f38a99df57afd04c`。映界测试发生于 R04 实现未最终提交时，不能用其当时 HEAD 的 R03 基线冒充整个候选的提交身份；准确对象以实际源码哈希为准。

根代理可把这些原件原样复制入仓库，并在最终提交上复跑同字节最终九组，但应单列执行者、提交和是否有新的代码差异。若本人只读了根代理后续浏览器材料，该行为不能改写为本人的独立浏览器实跑。
