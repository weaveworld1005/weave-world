# WEAVE WORLD 正式版

這是 WEAVE WORLD 正式版網站，開放版本，歡迎複製到自己的帳號使用。網站、資料與圖片都在同一個倉庫。

- 正式版網址：https://weaveworld1005.github.io/weave-world/
- 公開版網址：https://weaveworld1005.github.io/weave-world/public/

把正式版搬到自己的 GitHub 倉庫後，網址裡的 `weaveworld1005` 要換成自己的 GitHub 帳號名稱，才能打開自己的網站。

例如自己的帳號名稱是 `abc123`，正式版網址就是：
https://abc123.github.io/weave-world/

自己的公開版網址就是：
https://abc123.github.io/weave-world/public/

如果倉庫名稱也改了，網址後面的 `weave-world` 也要換成自己的倉庫名稱。

公開版只能閱讀、不能編輯。編輯保存並完成同步後，公開內容會顯示在公開版；不公開的文章不會出現，上鎖的文章需要輸入正確密碼才能閱讀。也可以在菜單排版裡，設定哪些頁面要對公開版隱藏。

## 使用方式

1. 把這個倉庫複製（Fork）到自己的 GitHub 帳號，開啟 Pages（Settings → Pages → main 分支根目錄）。
2. 打開自己的網站網址就能編輯使用，資料先存在自己裝置的瀏覽器裡。
3. 要線上儲存與上傳圖片：到 GitHub 建立細粒度權杖，Repository access 只選自己複製的那個倉庫，Contents 選 Read and write；再到網站「偏好設定」的 GitHub 同步區貼上權杖按「連接並載入」。
4. 連接後編輯保存會自動寫入同倉庫 `data.json`；凡是填寫圖片網址的地方旁邊都有「上傳圖片」按鈕，選好的圖片會上傳到同倉庫 `images/` 資料夾，網站資料只記圖片網址。
5. 字體上傳後存同倉庫 `fonts/` 資料夾，換裝置連接後自動下載選用。

## 注意事項

- 倉庫是公開的話，`data.json` 與 `images/` 裡的內容別人也看得到；不想公開的內容請勿放上來，或改用私人倉庫方案。
- 也可以繼續用外部圖片網址顯示圖片，不一定要上傳。
- 換裝置前先確認已同步（綠色「已同步」），或匯出資料備份。
