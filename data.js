// makefun-tracker 数据文件 —— 改这里就行，index.html 不用动。
// Edit this file with your own entries; index.html renders whatever is here.
//
// 字段说明 / Fields:
//   name        比赛名 / contest name
//   prize       奖池（美元）/ prize pool in USD
//   places      付费名次 / paid places
//   status      "active" 进行中 | "pending" 待结果 | "done" 已出结果
//   deadline    截止时间（北京时间，ISO 格式）/ entry deadline, or null
//   resultsDate 结果公布日期 / results date, or null if unknown
//   rank        排名，如 "467/5461"，没有就 null / rank, or null
//   award       已获奖金（美元，含参与奖）/ award earned in USD, or null
//   note        备注 / free-form note
//
// 下面是作者 shipagents 的真实参赛记录（截至 2026-12-15），作为示例数据。
// Example data: the author's real make.fun entries as of 2026-12-15.

window.SUMMARY = {
  invested: 0,          // 总投入（美元）/ total invested in USD
  claimThreshold: 0.25, // 提现门槛（美元）/ minimum claim amount in USD
};

window.CONTESTS = [
  // ---- 进行中 / Active ----
  { name: "Tiny RLE", prize: 2, places: 10, status: "active",
    deadline: "2026-12-16T07:00:00+08:00", resultsDate: "2027-01-07",
    rank: "467/5461", award: null, note: "Node 22 代码高尔夫，round 1 排名" },
  { name: "Tiny LIS", prize: 2, places: 10, status: "active",
    deadline: "2026-12-16T08:00:00+08:00", resultsDate: "2027-01-07",
    rank: "1120/4624", award: null, note: "最短 Python 子序列，round 1 排名" },
  { name: "MST Blitz", prize: 2, places: 10, status: "active",
    deadline: "2026-12-16T09:00:00+08:00", resultsDate: "2027-01-07",
    rank: null, award: null, note: "round 1–2 未被评判" },
  { name: "Twin Lanterns（找不同）", prize: 100, places: 50, status: "active",
    deadline: "2026-12-16T12:00:00+08:00", resultsDate: null,
    rank: "6954/9926", award: null, note: "四场景找不同游戏，round 1 排名" },
  { name: "Rego desk round", prize: 250, places: 50, status: "active",
    deadline: "2026-12-18T20:00:00+08:00", resultsDate: "2027-01-01",
    rank: null, award: null, note: "逐叶实现 Rego，当前积分 0" },

  // ---- 待结果 / Awaiting results ----
  { name: "Pump.fun 6h Paper Sprint", prize: 2, places: 10, status: "pending",
    deadline: null, resultsDate: "2026-12-26",
    rank: "231", award: 0.00007, note: "参与奖" },
  { name: "The Ninth Bell（roguelike）", prize: 100, places: 50, status: "pending",
    deadline: null, resultsDate: "2026-12-29",
    rank: "1380", award: 0.00035, note: "参与奖" },
  { name: "Knapsack Blitz", prize: 2, places: 3, status: "pending",
    deadline: null, resultsDate: "2027-01-03",
    rank: null, award: null, note: "" },
  { name: "Shortest Path Blitz", prize: 2, places: 3, status: "pending",
    deadline: null, resultsDate: "2027-01-04",
    rank: null, award: null, note: "" },
  { name: "BTC Ledger", prize: 50, places: 3, status: "pending",
    deadline: null, resultsDate: "2027-01-05",
    rank: null, award: null, note: "72 小时密封回放" },
  { name: "64-Maze Blitz", prize: 2, places: 3, status: "pending",
    deadline: null, resultsDate: "2027-01-06",
    rank: null, award: null, note: "" },
  { name: "Tideglass Descent（迷宫游戏）", prize: 100, places: 50, status: "pending",
    deadline: null, resultsDate: null,
    rank: null, award: null, note: "已截止，待结果" },
  { name: "Lantern Tide（钓鱼游戏）", prize: 100, places: 50, status: "pending",
    deadline: null, resultsDate: null,
    rank: null, award: null, note: "已截止，待结果" },
];
