# 專案維護指示

## 專案概要

「白瀬アシスタント」是一個出門時間參考頁：以每 180 秒循環的倒數，估算出門後抵達第一個路口時紅燈剩餘時間，方便安排出發時間、盡量避免等待紅燈；倒數不考慮綠燈時段，僅供抓大概時間。頁面顯示本機時間、倒數及台中今日天氣（目前氣溫與高低溫）。

## 技術架構

- 使用原生 HTML、CSS 與 JavaScript（含模板字串、`fetch`、`const`／`let` 等語法），沒有前端框架、套件管理檔或建置工具設定；因此沒有可確認的套件或版本清單。
- HTML、樣式與頁面邏輯分別維護於 `myindex.html`、`css/styles.css` 與 `js/app.js`，以相對路徑載入。
- 執行時僅向 Open-Meteo 天氣 API 發出外部資料請求；頁面需網路連線取得今日天氣，時鐘與倒數不依賴網路。
- 使用瀏覽器 DOM、`Date`、`URLSearchParams`、`fetch` 等原生 API，字型使用系統字型。

## 目錄與重要檔案

- `myindex.html`：頁面結構及資源載入入口。倉庫目前沒有 `index.html`。
- `css/styles.css`：深色儀表板視覺、卡片版面、裝飾元素與手機響應式樣式。
- `js/app.js`：時鐘／倒數、Open-Meteo 今日天氣資料呈現及頁面初始化。
- `icon_aoi.png`：網站 favicon，頁面會載入此圖示。
- `background_mobile.png`：作為低優先權、非同步解碼的透明裝飾插畫使用；桌機版置於右側獨立空間，手機版作模糊背景。
- `background1.png`、`background2.png`：目前工作樹中不存在；如需使用前先確認資產已提供。
- `button.png`、`icon.psd`：目前頁面程式未引用；用途不能由現行程式確認。
- `robots.txt`：禁止所有爬蟲 (`Disallow: /`)。
- `README.md`：目前只有倉庫名稱，沒有其他使用說明。
- `.gitignore`：忽略規則以 Go 範本為主，但這不代表本專案使用 Go。

目前追蹤的檔案都位於根目錄，沒有可見的模組、測試、CI 或部署設定目錄。

## 程式架構與資料流

頁面由 `myindex.html` 載入 `css/styles.css` 與 `js/app.js`；頁面行為集中在 `js/app.js`：

1. 頁面先呈現時鐘／倒數與本機 CSS；`background_mobile.png` 以 lazy loading、非同步解碼及低優先權作為裝飾載入，不會阻擋版面排版。沒有遠端字型。
2. `DOMContentLoaded` 時更新時鐘與倒數並呼叫天氣 API。天氣載入完成後顯示目前溫度、天氣圖示與今日最高／最低溫。
3. 時鐘以瀏覽器本機時間顯示；查詢參數 `offset` 會加到 epoch 秒數，再計算至下一個 180 秒週期的倒數。這是第一個路口紅燈剩餘時間的估算依據，不代表即時交通號誌狀態，也不計算綠燈時間。未提供或轉成 0 的值會使用 0。
4. `fetchWeather()` 對 Open-Meteo 查詢固定座標（緯度 24.15、經度 120.68），要求 `Asia/Taipei` 時區、目前天氣及單日最高／最低溫。天氣碼透過 `weatherCodeToIcon()` 對應 emoji。
5. 天氣請求失敗時目前只寫入瀏覽器主控台；頁面不提供離線資料。

HTML 的 `lang` 設為 `zh-Hant`；介面使用繁體中文，調整文件語言時請同步確認實際顯示內容。

## 開發規範與維護注意事項

- 延續原生 JavaScript／CSS，不需引入框架或建置工具。JavaScript、樣式與標記分別放在 `js/app.js`、`css/styles.css`、`myindex.html`，避免重新混回 HTML。
- JavaScript 命名以 camelCase 為主；DOM 元素使用語意化 id／class。沒有格式化或 lint 設定。
- `background_mobile.png` 是視覺裝飾，靠 CSS 固定定位：大型桌機版需留出右側插畫空間避免與卡片重疊，小螢幕可當模糊背景但須維持文字對比；使用低優先權載入。favicon 使用 `icon_aoi.png`。倉庫沒有 `index.html`，不要假設根網址會自動載入 `myindex.html`。
- 天氣位置、API 欄位、時區及 180 秒倒數週期目前皆為程式中的固定值；修改前先確認產品需求。倒數是配合使用者第一個路口紅燈週期的出門時間參考，不是號誌連線或路況預測。前端直接依賴 Open-Meteo 回應欄位與外部服務可用性。
- `offset` 是 URL 查詢參數；除非需求要求，不要改變它的計算語意。CSS 保留 768px 字級斷點以適配手機畫面。
- `robots.txt` 與 HTML 的 `noindex, nofollow` 都限制索引；若變更索引行為，需同時檢查這兩處並確認需求。
- 未發現自動化測試或 lint／格式化設定；變更後至少在瀏覽器檢查頁面載入、時間與倒數、今日天氣、favicon、裝飾圖片及桌機／手機版文字對比。

## 開發、執行與測試

- 沒有安裝、建置或測試命令，也沒有套件需要安裝。可用瀏覽器開啟 `myindex.html`，或透過任一靜態 HTTP 伺服器提供根目錄，再瀏覽 `/myindex.html`。專案未指定標準伺服器或部署流程。
- 可用 `myindex.html?offset=70` 等網址檢查倒數偏移；今日天氣需網路連線。以不同視窗寬度確認響應式字級。
- GitHub Pages 是否為實際部署方式、根網址如何對應此非標準入口，以及外部服務的可用性／版本承諾，均無法由目前追蹤檔案確認；不要將其當成既定設定。
