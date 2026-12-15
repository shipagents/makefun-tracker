# makefun-tracker

A tiny, dependency-free tracker for [make.fun](https://make.fun) bounty contest
entries: deadlines with a live countdown, ranks, prizes, and results dates —
all on one page.

Built with AI agents, as part of tracking my own entries. The bundled example
data is my real entry history (13 contests, $0 invested, $0.00042 in
participation awards so far — yes, really).

<!-- Screenshot: TODO — add a screenshot of index.html here. -->

## Features

- **Next-deadline countdown** — live, per-second, for your soonest active entry
- **Summary cards** — total contests by status, total invested, cumulative
  awards with progress toward the $0.25 claim threshold
- **Filter** by status: active / awaiting results / done
- **Sort** by deadline, results date, or prize pool
- No build step, no dependencies, no network requests — works offline

## Usage

1. Clone or download this repo.
2. Edit `data.js` with your own entries (format below).
3. Open `index.html` in a browser — or fork the repo and enable
   **GitHub Pages** (Settings → Pages → deploy from `main`) to get a shareable
   page.

That's it. `index.html` never needs editing; all your data lives in `data.js`.

## Data format

`data.js` defines two globals:

```js
window.SUMMARY = {
  invested: 0,          // total invested in USD
  claimThreshold: 0.25, // minimum claim amount in USD
};

window.CONTESTS = [
  {
    name: "Tiny RLE",                    // contest name
    prize: 2,                            // prize pool in USD
    places: 10,                          // paid places
    status: "active",                    // "active" | "pending" | "done"
    deadline: "2026-12-16T07:00:00+08:00", // ISO time, or null
    resultsDate: "2027-01-07",           // or null if unknown
    rank: "467/5461",                    // or null
    award: null,                         // USD earned (incl. participation), or null
    note: "round 1 rank",                // free-form note
  },
  // ...
];
```

## 中文说明

make.fun 参赛追踪器：截止倒计时、排名、奖金、结果日期一处看清。
零依赖、零构建，离线可用。把 `data.js` 换成你自己的参赛记录，
直接打开 `index.html`，或 fork 后开 GitHub Pages 分享。
仓库里带的是作者的真实数据（13 场、投入 $0、参与奖 $0.00042）。

## License

MIT — see [LICENSE](LICENSE).
