# dev01 / dev02 原始证据包核验与归档索引

核验日期：2026-12-03（北京时间）。本次直接读取用户上传的两个 ZIP，而非仅转录历史执行回执。未重新生成、未启动云实例、未复算 A/B/C 定位算法。

## 原件身份与保存状态

| 样本 | 原文件名 | 字节数 | 整包 SHA-256 | Git blob SHA-1（已核验） |
|---|---|---:|---|---|
| dev01 | [yj-grounding-return-ru8mZvRa.zip](yj-grounding-return-ru8mZvRa.zip) | 13021630 | `1e76882034dffcea44a9b1ae8fddf9d9f915b735a8551d74d7911ae6ea06fff5` | `1ba0ee5a2b24bcb4cfdc28153468dc4f61a310db` |
| dev02 | [yj-dev02-return.zip](yj-dev02-return.zip) | 13043621 | `5dd7f27fdd3578b5fd79c4a7150339d915421c14f50e87bd0e0838768c0486e5` | `95b0fa6acea5d6e904d78266a3347ece262e689c` |

两个原件均已在本次会话实际取得并完整校验。dev01 大小等于前序预期；整包 SHA-256 为本次计算，旧回执未披露完整摘要。dev02 大小和整包摘要均与执行端回执一致。

**远端保存状态：两个 ZIP 本体已由用户原样提交至本目录。** 上传提交 [`57619cdb03a78ffbe8f608f6553fa51aa49d5482`](https://github.com/L-core-dev-team/Nine-cloud-Yingjie/commit/57619cdb03a78ffbe8f608f6553fa51aa49d5482)。本次直接读取该提交的 GitHub Contents 目录元数据，两个 ZIP 的实际字节数和 Git blob SHA-1 均与上表原件记录完全一致。由此核实远端存储对象与本地校验原件相符；本轮未重新下载远端二进制 ZIP 另算 SHA-256。

上级归档的 DATA.json、METRICS.csv 与历史报告原有数据是 523d8c6db5cff0415664c03d33033f537cb75f98 时点的历史快照。当前 SHA256SUMS.json 已追加本次原件与索引校验摘要。本增补以取得原件后的直接读数纠正其中未知项及耗时口径，不将历史快照静默改写成当时已经取得原件。

## 本次独立文件核验

- 两个 ZIP 的 CRC 检查通过，无损坏项。
- 每包 13 个 ZIP 条目：12 个有效载荷及 SHA256.json 自身；各包内部 manifest 的全部 12 项 SHA-256 逐项通过，合计 24/24。
- 两张原始 PNG 成功解码，均为 512×512；RGB8 像素摘要与 image.json 一致。dev01 左侧青色条纹杯、右侧红色点纹瓶；dev02 左侧圆点绿杯、右侧竖条绿杯。实际阅图与此前回执一致。
- 两个 same-generation.npz 及六个 .npy 文件使用 NumPy allow_pickle=False 打开，所有张量元素有限，文件摘要与回执匹配。CLIP 缓存文件的名称、摘要和 clip.json 对应关系核对通过。
- 两包包含完全相同的 18 项权重核验清单，累计权重登记 37,290,619,931 字节。包内没有模型权重本体，仅有权重文件名、字节数和摘要。文本记录未发现明显的 HF/OpenAI 令牌。该检查不是对第三方模型许可及内部特征公开再分发权的法律保证；仓库为公开仓库。
- 包内没有参考 PNG/参考掩码本体（只有文件名、ID 与摘要），也不包含本地候选框、预测矩阵、冻结评分器、完整执行源码或正式账单。不能据此独立复算历史 A/B/C 正确率，也不能证明整套实验已经具备完全复现条件。

## 原件新增的精确实测参数

来源：各包 slots/devXX/started.json、image.json、end.json、posthoc-runtime.json。下表是原件记录，不是本次新增 GPU 推理。

| 字段 | dev01 | dev02 |
|---|---:|---:|
| seed | 730201 | 730202 |
| 分辨率 | 512×512 | 512×512 |
| steps | 25 | 25 |
| guidance | 4 | 4 |
| probe_on | true | true |
| pack | 16 | 16 |
| pe | d | d |
| layer_index | 9 | 9 |
| step_one_based | 12 | 12 |
| timestep | 0.66796875 | 0.66796875 |
| generate_seconds | 28.23104364052415 | 27.513277251273394 |
| end.elapsed_seconds | 41.83309392258525 | 39.873667031526566 |
| posthoc-runtime.seconds | 0.5225241035223007 | 0.541494682431221 |
| generation_peak_allocated（bytes） | 14593148416 | 14593148416 |
| generation_peak_reserved（bytes） | 15212740608 | 15212740608 |
| generation_rss_highwater_bytes | 36571611136 | 36571529216 |
| GPU | RTX 4090 | RTX 4090 |
| 显存登记（bytes） | 25250627584 | 25250627584 |
| PyTorch / CUDA / Python | 2.5.1 / 12.4 / 3.12.7 | 2.5.1 / 12.4 / 3.12.7 |

**耗时更正：** dev02 回执中的 39.87 秒是实验阶段总耗时，不是纯生图耗时。纯生图是 27.51 秒；dev01 的 28.23 秒才是纯生图。两次纯生图合计约 55.74 秒，两个阶段总耗时约 81.71 秒，都不能当作云实例计费时长。之前的 68.10 秒混合了不同口径，应以本表为准。

两包 image.json 记录的 source_commit 均为 `a563432dcfb4caf98df4368facb8102bf97d376c`，weights-verified.json 的 source_sha256 均为 `27930352e8977579333c9d33e0c14bf21fc279e57c9961fdd61bfe33be933712`。本次没有取得对应源码，不能确认该提交具体属于哪个仓库或 hook 的确切实现。

### 原始提示词与参考登记

dev01:
> A quiet pottery stall, eye-level front view. The teal striped mug and the red dotted vase from the two reference images stand apart on one plain wooden shelf. Both entire objects are visible, with a simple plaster wall behind them. Soft daylight, no text.

参考顺序 p41（mug）与 p16（vase），参考图摘要分别为 0278f57e22cddeb2fc94d5adf0ed2178da01913af40253b5afe2c7fde3df6e13、92586b10c57ea8a72b1011787204ed7b0a35628841d006e04ffcfaa3cb8f98a9。

dev02:
> Eye-level view of two green ceramic mugs on a pale kitchen counter, one decorated with tall cream stripes and the other with cream dots. Both mugs from the references are fully visible, separated by a little space in soft natural light. No text.

参考顺序 q12（mug）与 q73（mug），参考图摘要分别为 8e01afd86f5745c244872e22b3eab472265a4e4a6073a6c55bba8372aa1dd8aa、15a91f14d9211040abe64daf7e595c96b1d4ab59dda5d0034228f4675f55df5f。两份参考掩码登记摘要相同（62de74f44faa0b441afa4d036c3c706f8f3abe713e5ae55dbc2879c0b90c8d8c），不能由此推断两个实体相同。

## 实际张量结构

每个 same-generation.npz 为 11,219,074 字节，包含：

| key | shape | dtype |
|---|---|---|
| block0 | (32,32,3072) | float16 |
| block1、block2 | (20,20,3072) | float16 |
| ids0 | (32,32,3) | int16 |
| ids1、ids2 | (20,20,3) | int16 |

两包 ids0 三轴最小/最大值均为 [0,0,0] / [0,31,31]；ids1 为 [0,32,32] / [0,51,51]；ids2 为 [0,52,52] / [0,71,71]。这些是实际数组索引读数，不是最终实体身份掩码，不单独证明输出向量的实例区分性。

每包另有三份生成后 CLIP 特征缓存，每份形状 (16,16,1024)、float16、524416 字节；按目标/参考图片摘要对应，clip.json 均记录 cache_hit=false。

### 核心文件摘要

| 文件 | dev01 SHA-256 | dev02 SHA-256 |
|---|---|---|
| first.png | a90f06e0d4433566738811c2511743626fe879a47933293eb80516d4e3803a6a | 296fb75367fb962c23e9ce9b4950304b45b4e538b0abe1eeb3f1931959eaf149 |
| RGB8 像素 | e81dd325b405b3dd35427db267b826ca62b86e7551103763164019edbfeea8b3 | dcc043d4c4a2f9902687bdc7c1f1d685dcb477f2a307b497887d6d29c051b01f |
| same-generation.npz | 790205b85a832ef382aa2555ff6c0e53754f2bf8b968abe70c2270692c1b2f1c | b8a2fa38fdb5eeab94a9d1e60ac3fccb562ac2a82aca0736776fa0b8f81fef57 |
| SHA256.json | ac77af5abe59b00e20b04e7ba6b7a985c6e9e7ce8ccd306e64ccc983cbb601cd | b290aa3fe893f16fcbc310f2f4be6c394c3b241c3426e5f27fc563a6b0dd155b |

两个 ZIP 的 cost.jsonl 完全相同，记录的是 dev01 开始/结束与费用估算，而非 dev02 正式账单。不要把这份重复日志计为两段实付。历史 ¥8.43 累计实付仍来自执行回执，原始供应商账单未取得。

## 核心结论及复跑边界

原件支持两次真实生成及保存生成期、后验特征的工程记录。当前新增证据不改变此前 dev01 A/B 均为 2/2，dev02 A/B/C 均为 0/2 的历史回执结论；本次未取得逐候选预测与代码，未复算这些结果。正式八场景仍为 NOT_RUN。

本目录两个 ZIP 已完成原件归档；如需完整复算，另补参考原图与掩码、锁定的匹配源码、候选与负控结果、金标和账单。没有必要重新租用 GPU 或重新生成这两张图。

可在下载原件后执行（PowerShell）：
```powershell
Get-FileHash .\yj-grounding-return-ru8mZvRa.zip -Algorithm SHA256
Get-FileHash .\yj-dev02-return.zip -Algorithm SHA256
```
