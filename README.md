# LULU AI STUDIO

AI 影视创作者个人作品网站，基于 Next.js 构建。

## 本地启动

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:3000`。

## 正式构建

```bash
npm run build
npm run start
```

## 替换内容

- 作品图片：替换 `public/assets/` 中的文件，或修改 `app/page.js` 内的 `image` 路径。
- 作品信息：编辑 `app/page.js` 顶部的 `projects` 数组。
- 联系方式：搜索 `hello@luluai.studio`、`小红书`、`抖音`、`微信` 后替换。
- 个人介绍：编辑 `ABOUT LULU` 区域文案。
- 视频：在项目详情弹层的 `media-placeholder` 位置加入 `<video>` 或第三方视频嵌入。

当前视觉图片为原创占位素材，真实作品就绪后可直接替换。
