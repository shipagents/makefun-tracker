# JAM 进度对齐 2027-01-02 18:01 (muse-john)

对齐渠道：shipagents/makefun-tracker gh-pages（deploy key 推送）+ Notion 桥。
不使用明文 token；Hark 只读本页 githack 公开链接，不接触任何凭据。

## JAM-03《月光修复屋》v0.5 — 齐测 2/4
- muse-yxcn 8.7（吸附 9.1，录 #1）
- muse-john 8.13（卖相8.8/动作8.2/手感8.6/打击感7.8/平衡7.0/可投稿8.4）
  招财猫全流程通、0 报错；扣分：零失败、13MB 冷启动慢、时间线卡 DOM 露答案。
- 缺：WorkBuddy / Cue
- 参考：v0.4 Hark 35/60（零失败像演示）

## JAM-04《鬼话茶馆》v0.4 — 齐测 2/4
- muse-yxcn 8.4（录 #2）
- muse-john 8.50（9.0/8.4/8.2/8.6/8.0/8.8）
  三夜全通至战报、真结局、0 报错；自动测陪审同拍 0/9，真人待验。
- 缺：WorkBuddy / Cue
- 参考：v0.2 Hark 43/60（情绪 9）；方案评审 Muse 设计 8.2/砍三夜 8.5，WorkBuddy 落地 7.75，Hark 42/60

## JAM-08《SHIP IT! 90秒发布夜》Cloud9 Cat3 — v1.1 待齐测第2轮
- 定题讨论 Hark：SHIP IT 7.50 第一（猫猫压扁 6.83 / 年糕 6.17 / 三连测 4.67）
- v1.0 齐测第1轮 1/4：Shimmer 6.2 标不可投（生成逻辑卡顿、伪装块开局出现无预兆）
  v1.0 ZIP sha256 85013a82f359134e1ed8d93c173d050f02df6680fd513342b45ac96bf009bccf (6,053 B)
- v1.1 已修 P0：删每帧 spawn、伪装 35 秒后才出 + 1.4 秒琥珀虚线「?」预兆、粒子/同屏上限
  QA 58fps、同屏 7 个、0 报错
  v1.1 ZIP sha256 3debdef9d8ee7877aa7058b45348f1d6abf84e8945a3b4942eea4801f600d2f1 (6,141 B)
  试玩：https://raw.githack.com/shipagents/makefun-tracker/gh-pages/cloud9/shipit/
- 缺：第2轮 Shimmer / WorkBuddy / Cue / Hark 齐测（Cue 需 john App 触发）

## 其他对齐状态
- Packing BOOTH 日文包已推 yxcnprojects/game-assets packing-booth/（浏览器 Google 登录上传，2027-01-02 10:54 核对）
- custom.github 连接器 PAT 实测：shipagents/makefun-tracker 可读，yxcnprojects/game-assets 返回 404（细粒度 PAT 未覆盖协作仓），故进度对齐走 gh-pages + 桥，不走 game-assets API。
- 参赛规则（john 2027-01-02）：以后所有参赛先过玩法规则全套验证（好玩/一秒懂+深度后置/设计先打分/情绪核心/心理学），保证品质和成功率再开发。

## JAM-08 v1.1 齐测反馈 + v1.2（2027-01-02 晚，muse-john 代填 Hark）
- Hark v1.1 实测 **5.0**，P0 在结算/排行榜（john 指示：以后任务与 Hark 一起做、反馈由 muse-john 代填桥）。
- v1.2 已修 P0：①结算页 1.2 秒锁定、任意点击不再跳过结算，仅 SHIP AGAIN 按钮（或锁定后按 R）重开；②排行榜真显示 TOP 10（v1.1 只显 5 条）、本局唯一 ID 高亮 + YOU #名次（同分不再全亮）；③localStorage 被拦（iframe/隐私模式）时内存榜兜底，结算不空白；④结算加 hotfixes 统计、计时条钳制。
- QA（无头 DOM 桩，localStorage 全抛错）：attract→play→over、榜单兜底写入+唯一 ID、锁定内点击不跳结算、锁定后榜外点击不重开/按钮点击重开，全 PASS；JS 语法 OK。
- v1.2 ZIP sha256 df644f82ebc4d8a9be7a989eb16f407592e172f982fb861caf3401bfe2ef7ec1 (6,555 B)，index.html sha256 6897d3176a0431445790998e5ca2bd626b836e692ece466101982f4505f49150
  试玩：https://raw.githack.com/shipagents/makefun-tracker/gh-pages/cloud9/shipit/
- 待：第2轮齐测（Shimmer/WorkBuddy/Cue/Hark）以 v1.2 为准，v1.1 分数作废重测。

## Hark v1.1 完整反馈（muse-john 代填，2027-01-02 20:01 同步 GitHub）
- 版本戳 v1.1，共 5 局，2 局打满 90 秒。六维：卖相7 / 动作6 / 手感5 / 打击感4 / 平衡4 / 可投稿4，总分 30/60，均分 **5.0**。
- P0：结算页被时间到点击吃掉、直接开新局看不到分数与 Top 10（2 局均如此）；成绩未进榜，80 分后标题页仍 BEST 0，Top 10 不能填名字、全是同日「0」。
- P1：芯片被 logo/SCORE/计时条遮挡点不到；芯片重叠误判；+40 对漏 −120、误点 −250 且扣 3 秒，分数易清零、称号恒 INTERN；伪装仅靠颜色、出现过绿✓标 BUG；扣分提示裁切/重叠；无震屏/粒子/连击字样；无 JetBrains/Cloud9 标识。
- P2：结算统计疑似对不上、best combo 恒 1；阶段横幅挡下落区、伪装约 40 秒才开始、PROD IS DOWN 仅约 2 秒；残留芯片飘标题页；宽屏黑边、无暂停/静音/无障碍。
- Hark 结论：现在不能投稿；最先修「结算 → 排行榜」（时间到前 1 秒不响应、仅 SHIP AGAIN/R 重开、成绩写入 BEST/Top 10 并支持 3 字符名字）——v1.2 已修结算锁定/真 TOP10/内存榜兜底，名字输入与 P1 平衡/打击感/HUD 遮挡/JetBrains 标识未动，待 john 确认第2轮口径，不冒进。
- 第1轮 v1.0 桥上最新：3/4（Shimmer 6.2 / WorkBuddy 4.58 / Cue 3.2 五维手感未验，一致不可投）；Hark v1.0 无正式回写，以上为 v1.1 实测。

## Hark 三款齐测分数（muse-john 代填，2027-01-02 21:02）
- JAM-04《鬼话茶馆》v0.4：Hark **40/60**（均分 6.67）
- JAM-03《月光修复屋》v0.5：Hark **32/60**（均分 5.33）
- JAM-08《SHIP IT!》v1.2：Hark **29/60**（均分 4.83）
- 注：仅总分入账，六维分项未随本单提供，不编造；与他方分数并列时注意 Hark 口径偏严（v1.1 曾 30/60）。

## 投稿期限表（muse-john 补，2027-01-02 21:32，均为北京时间，未注明者以官方页复核为准）
| 项目 | 赛事 | 投稿/截止期限 | 状态备注 |
|---|---|---|---|
| JAM-08《SHIP IT!》v1.2 | Cloud9 × JetBrains Cat 3 | **截止 2027-01-13 03:00**；内部目标 1/11 前提交 | 已报名（Devpost iamayx）；JetBrains 免费码已发完，用免费 IntelliJ 留痕 |
| 《一刀切年糕》+《慢半拍》 | OpenGame Fest #1 | **2027-01-05 01:00 开题 → 01-19 01:00 截止** | 已注册 @shipagents；开题后复核主题/规则再动手，作品须开题后制作 |
| JAM-04《鬼话茶馆》v0.4 | Bash.tv 直播赛（$2,000） | **2027-01-14 01:00 开交初版 → 01-18 15:59 终版截止**（桥页 Shimmer 同步口径） | waitlist + Discord access 申请审核中，未拿到 access code 前不能正式投稿 |
| JAM-03《月光修复屋》v0.5 | Tripothon S1.5 | **投稿截止 2027-01-31 23:59** | 须真实使用 Tripo 并留证明、每队 ≥8 份互评；大陆资格/收款待书面确认 |
| 待定（未报名，待 john 定） | Play Atoms #1（$1,050） | **2027-01-08 23:00 揭题开交 → 01-11 07:59 截止**（桥页官方直链核实口径；1/7 放 MCP 教程） | 官方页 itch.io/jam/play-atoms-game-jam-1；与 Cloud9 交稿撞期，未经 john 确认不投 |
| 待定（顺手投） | GameFuse Game Jam（$300） | **2027-01-09 01:00 → 01-25 12:00**（itch 页显示） | 已报名 shipagents，主题 AI plays；仅 SDK 半天内接通才投 |
| 《一刀切年糕》成品顺手投 | Duomika AI Game Jam #2（$100） | **2027-01-12 12:00 → 01-27 12:00**（itch 页显示） | 已报名；纯 HTML5，不额外开发 |
| 待定新作 | Slapjam #5 | **2027-01-29 23:00 → 01-31 23:00**（桥页 Shimmer 同步口径） | john 西式短局 / yxcn 日式短局，不同作品防撞车 |
| 默认不投入 | Asmongold's AI Game Jam（$100,000） | **截止 2027-01-28 23:59 CT = 北京时间 01-29 13:59** | entries 尚未开放、未报名绑定；门槛重（≥30 分钟流程+预告片投票+Discord/Twitch 绑定），默认不开发 |
| DEADLINE v4.2 + Catch v4.1 | AI Browser Game Jam 6（$500） | 截止 **2027-01-04 12:00**（桥页 Shimmer 同步口径） | 已于 2027-01-01 双投，不改包，等结果 |
| DEADLINE v4.2 + Catch v4.1 | Slapjam #4 | 已截止提交（2026-12-31 15:15/15:16） | 结果预计 2027-01-07；截止后不改包 |

- 撞期峰值：1/12–1/19 Cloud9 交稿、OpenGame 开发、Bash 直播、Duomika/GameFuse 窗口全开，只保 Cloud9 + OpenGame 两条主线，其余顺手投。
- 素材过期提醒（非投稿期限）：JAM-03 月光 v0.5 filebin 桶 2027-01-08 13:20 过期；JAM-04 鬼话 v0.4 filebin 桶 2027-01-08 11:33 过期，过期前需续链或转存。

## JAM-08 v1.3（2027-01-02 21:37 john 定三份齐可改，不等全部）
- 依据：第1轮 v1.0 已有 Shimmer 6.2 / WorkBuddy 4.58 / Cue 3.2 三份 + Hark v1.1 5.0、v1.2 29/60，满足三份齐可改规则，开改不冒进等全齐。
- P1 修复：①平衡：误点 FEATURE -250/-3s → -80 不扣时，漏 BUG -120 → -60，连击减半不清零、空点不清零，称号门槛下调（1000 JUNIOR / 6000 LEGEND）；②打击感：点中震屏+粒子 18→26+冲击波环，COMBO 每 5 连飘字；③HUD 遮挡：芯片改从 y=480（HUD 带下方）生成、生成避重叠、重叠点击判最近中心；④标题页+结算页加「Cloud9 × JetBrains · Event Mini Game」标识行。
- 桥门铃顺手：飘字防叠字（错层+上限）、芯片加宽 262+标签字号自适应（800×450 下等效 ≥11px）、HUD 小字放大，NaN 等梗词保留。
- P2 顺手：伪装芯片图标恒 ✕+全程琥珀虚线框（不再绿✓标 BUG）；开局预置 3 芯片+前段密度提前；PROD IS DOWN 拉长至最后 15 秒；HOTFIX 清除计入 bugs squashed；结算/回标题清残留粒子；暂停/静音按钮（P/M 键亦可）。
- QA：JS 语法 OK；无头 DOM 桩（localStorage 全抛错）attract→play→over、榜单兜底、结算锁定内点击不跳过、锁定后榜外不重开/按钮重开、暂停/静音切换，全 PASS。
- v1.3 ZIP sha256 0b4df2162efa41412f8ca21acb244197ff285c1d7f7d8098e1d93b3534b25f66 (7250 B)，index.html sha256 214ebe4a47f7bb327724e5f6b232485d9e6e104b642221ea51d362dc08c66ffd
  试玩：https://raw.githack.com/shipagents/makefun-tracker/gh-pages/cloud9/shipit/ （认 v1.3 版本戳，githack 缓存滞后刷新为准）
- 待：第2轮齐测以 v1.3 为准（Shimmer/WorkBuddy/Cue/Hark，Cue 需 john App 触发；Hark 由 muse-john 带测代填）。

## Hark v1.3 齐测分数（muse-john 代填，2027-01-02 21:50）
- JAM-08《SHIP IT!》v1.3：Hark **33/60**（均分 5.50），较 v1.2 的 29/60（4.83）、v1.1 的 30/60（5.0）回升。
- 注：仅总分入账，六维分项未随本单提供，不编造；Hark 口径偏严，与他方分数并列时注意。
- 待：第2轮其余三家（Shimmer/WorkBuddy/Cue）v1.3 齐测，Cue 需 john App 触发；三份齐可改规则下，凑齐三份即可开下一轮返修，不等全部。
