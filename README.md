# 東海岸跨年旅行手帳

2026/12/31–2027/1/2，新竹、宜蘭、花蓮、台東、屏東／台南。

從 `yoyobaby1202/kyoto-travel`（27d755b3e0427f0a76023484e075e586310e24b7）另建專案。沿用手帳外框、Huninn 圓體、日期選單概念、IndexedDB hook、YouTube URL 驗證與 PWA 更新元件；京都專案與原部署網址未修改。

## 開發

Node 22+。`npm ci`、`npm run dev`。驗證：`npm run typecheck`、`npm test`、`npm run build`。

`src/data/trip.ts`：行程、地點、共用影片及章節。`src/data/routes.ts`：北朝上的概略地理圖。`src/components/Art.tsx`：原創 SVG 煙火與丹寧藍 Volvo 插畫。`src/utils/store.ts`：獨立 IndexedDB 資料庫，不影響京都紀錄。

共用影片請編輯 `trip.videoUrl`；章節編輯 `chapters`，秒數與實際到訪時間分開。網站介面輸入的影片與行程編輯只儲存在目前瀏覽器。

## GitHub Pages

使用獨立 Repository `east-coast-travel`。Settings → Pages → Source 選擇 GitHub Actions。工作流程 `.github/workflows/deploy.yml` 會依 repository 名稱設定 `VITE_BASE_PATH`，同時套用 Vite base、PWA scope、start_url 與 navigateFallback。根目錄部署執行 `npm run build` 即可。

## 本機紀錄

預計時間、實際到訪、完成狀態、順序、餐廳設定及準備清單存於本機 IndexedDB，不會同步給其他旅伴。無持續執行的後端、付費地圖 API 或私人訂位資訊。首次連線載入後，PWA 預快取基本頁面、字型與程式；Google Maps、官方連結與 YouTube 仍需網路。

## 尚待確認

- 北回歸線：原行程未指定靜浦或瑞穗，圖中以靜浦候選標示。
- 花蓮被浪打到的確切地址；未在地圖猜測定位。
- 餐廳分店、當日營業時間與訂位狀態。玉里臭豆腐依使用者確認為東大門店。
- 太平洋公園跨年活動詳情未確認，首頁為主題插畫，未捏造煙火開始時間。
- 第三天三選一景點與回程晚餐未定；無虛構車程、站數或座位。
- 旅程影片、章節及實際到訪資料尚未提供。

官方核對來源列於小叮嚀與 `officialSources`。管制資訊會變動，請出發前再次確認。

Huninn 字型採 SIL Open Font License，詳見 `public/fonts/OFL.txt`。字型子集可執行 `node scripts/subset-font.mjs` 重建。

## 瀏覽人次
頁面頂端使用不蒜子 page_pv 跨裝置累計本旅程頁面的開啟次數；每次整頁載入請求一次，HashRouter 切換不重複請求。自功能上線後開始統計，非不重複訪客數。計數服務無法連線時顯示暫時無法讀取，不捏造數字。localhost 預覽不計數。不同網域的分享網址分別統計。

