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
