# R03 伴随视窗：独立竞争反例与复核

审查者 `/root/genesis_research` 未参与生产实现；只编写独立测试。生产修复由 `/root/yingjie_audit` 完成。独立测试调用真实主仓 `director.readView`、实际映界 `createReader`、`createViewSession` 和本地 HTTP server，但向适配器显式注入合成公开响应与惰性时序屏障。

**结论：初始候选有两项可重复时序缺陷；修复后同一原始五组测试全部通过，扩充两个修复约束后仍为同五组通过。此证据是组件和 loopback HTTP 层，不是实际 PG 读取、真实认证或跨仓浏览器验收。**

## 固定对象与红绿

红例映界 HEAD `4d359921032866ed280137803401fd24be02ff3f`、主仓 HEAD `7e4d7ae1d2a7bd2eb65b597910e344fee1ee23cd` 均只表示工作树基线，候选当时未提交。精确测试对象是每次日志旁 JSON 内记录的 source SHA256；各次运行前后完全一致。

| 运行 | 独立测试源码 SHA256 | client SHA256 | 结果 |
| --- | --- | --- | --- |
| red | `c827b8704a2cc4ef73f4190aac172a98f256d57e6adaca52dab77aa1772197a7` | `6e66a930c351c6e714b38a3980d425549bf589da281183840ebe7ee0cacd3652` | 2 FAIL / 3 PASS |
| green-original | 同一原始源码 | `d92f0f1cf21799d342ec7025a225739ea4df57a967aef4c085de33f252496e00` | 5 PASS |
| green | `bf38fd7687f6e96a305e9aac41d9ba0f9564ffe2c4784eba2e96909bb5ada93c` | 同一修复 client | 5 PASS |

最终测试仅在 I1 加入中间序号失败控制，在 I3 加入已观察失败使当时全部在途请求失效的控制；组数仍为五。不能把原始与最终两次五组累加成十组。实现者原有/新增测试另有重叠，不能把数字简单相加声称新的独立覆盖。

## 五组实际检查

1. **I1：发起顺序不同于读取修订。** A 先发却后读到 R5，B 后发先收到 R4；两个快照经过真实 readView 和 adapter，scope 相同。原客户端仅按序号拒绝 A。修复允许同 scope 的权威修订前进；最终控制同时验证 `applied` 不降低，使中间请求的迟到失败不能清除 R5。
2. **I2：同回合迟到正文。** A 先发、其 story 读取被延迟；B 后发返回 R4 且正文为 null；A 后读到已保存正文。原客户端丢弃该增补。修复在相同修订的旧 ticket 上只补充不可变正文，保留较新场景呈现。
3. **I3：失效边界。** 已接受失败之后旧成功不能复活；最终控制包含比失败请求更晚发出、但在失败被观察之前就已在途的请求。认证 scope 换新后旧 scope 即使修订更高或 ticket 更晚，也不能恢复；同修订切换存档后旧存档响应不能覆盖。
4. **I4：历史不重建。** 明确选择 R1 后接收 R4 更新，R1 捕获场景保留。R2 只有档案正文，旧 R2 当前视图迟到后仍不能填入场景；同回执正文冲突被拒且原正文保留。
5. **I5：实际 loopback HTTP 代理。** A/B cookie 的并发读取严格分别捕获，A 的两次上游读取都用 A，B 的两次都用 B；scope 不同且结果不含 cookie。固定只读 URL、Host/Origin 和重复 session cookie 负例在上游调用前拒绝。外层 scope 合法而 SceneSpec 内层 save 不同，被实际主仓 readView 拒绝，不能交付部分视图。

这些合成对象不是从游戏行动产生的世界状态；测试中的“读点”是可控响应屏障，并非注入数据库行为。实际 PostgreSQL 和真实浏览器闭环须引用主审另行运行的材料。本文件没有将 I4 的合成清障状态称为真实玩法。

## 修复只读复核

修复把 generation/save 归属与发起序号分开：同 scope 比较权威 revision；较低 revision 继续拒绝；同 revision 的旧请求仅增补正文，不替换已显示场景。`applied = Math.max(...)` 保留失败序号边界；新的已接受失败递增 generation 并清除视图，防止仍在途的旧会话成功恢复内容。跨 scope 继续要求新鲜 ticket，并拒绝 retired scope。未发现这一补丁新增事实来源、写入入口或认证权限。

每次脚本通过显式 factory 注入；没有调用官方 `loadUpstream`，没有绕过官方 host pin。运行时 manifest 仍是 PENDING，官方入口不可视为可启动。父任务的最终 manifest 固定、主仓 commit 和实际浏览器验收尚属另一层证据。

## 复跑

候选组件命令（在最终映界工作树）：

```sh
R03_UPSTREAM_CHECKOUT=/absolute/Nine-cloud-r03 node --test packages/playable-loop/companion-r03/independent.test.mjs
```

独立保存的 `red-fixture/` 包含与初次红证据 SHA256 一致的 adapter、host、candidate 与修复前 client。为避免证据目录复制测试中的合成 cookie 常量，原始测试通过 `original-probe-from-final.patch` 从仓库当前测试逐字重构；该补丁只含两个新增控制断言的反向差异，已在仓库外临时目录应用并验证结果 SHA256。该目录仅供反例复现，不能作为正式 host。它不包含或调用真实用户数据。先把该 fixture 复制到仓库外临时目录，再复制仓库正式 `independent.test.mjs` 到该临时目录，对其应用上述补丁，然后运行：

```sh
R03_UPSTREAM_CHECKOUT=/absolute/Nine-cloud-r03 node --test /absolute/temporary-red-fixture/independent.test.mjs
```

上述命令需要 Node 支持原生 TS strip，并将主仓指向包含被记录 `director.ts` 的 checkout。fixture 中旧 client 是实现者逆向补丁恢复后由独立审查者核对 SHA256，与初次实跑输入逐字一致；未覆盖候选工作树。`r03-companion-order-fix.patch` 保存该前后差异。

## 明确未完成/未声称

- 没有生产部署、外部模型、图片生成或真实费用。
- 没有在本审查中运行真实 PG/真实登录浏览器；不会继承父任务的运行作为本人的实跑。
- 没有声称完整历史回放、浏览器刷新后的持久场景存档或完整分页历史；窗口只保留实际捕获场景，档案正文的无场景状态应显式展示。
- 既有独立主仓 PG 五组、R02 三十项和本次五组保持不同证据集合，不累计为一个功能总覆盖数字。

## 归档最小化与凭据检查

此归档没有复制 node_modules、测试输出截图、实际会话 cookie 或真实用户数据。日志只保存公开合成状态及断言结果。含显式合成 cookie 常量的原始/最终测试冗余副本没有进入 evidence；正式测试仍位于仓库 `companion-r03/independent.test.mjs`。原始测试的精确字节可由该正式源码和本目录反向补丁重构，预期 SHA256 为 `c827b8704a2cc4ef73f4190aac172a98f256d57e6adaca52dab77aa1772197a7`；此重构已亲自检验，但没有把重构检查算成新的功能测试。
