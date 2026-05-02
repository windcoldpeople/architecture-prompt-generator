# AI 建築概念轉譯器

這是一個可部署到 Vercel 的 React + Vite 小工具。
功能是讓使用者選擇建築類型、核心概念、參考建築師、風格、基地與版面條件，並自動產生一段可複製到 ChatGPT 圖像生成工具的英文 Prompt。

## 本機執行

```bash
npm install
npm run dev
```

## 建置

```bash
npm run build
```

## 部署到 Vercel

1. 將整個資料夾上傳到 GitHub repository。
2. 到 Vercel 新增 Project。
3. 選擇該 GitHub repository。
4. Framework Preset 選 `Vite`。
5. Build Command 使用 `npm run build`。
6. Output Directory 使用 `dist`。
7. Deploy。

## 使用方式

使用者先在 App 裡選擇條件，按下「複製 Prompt」，再將 Prompt 與抽象靈感圖片一起上傳到 ChatGPT 圖像生成工具。
