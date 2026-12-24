# 新概念英语

## 第一册 · 学习入口

- [新概念英语 第一册｜胶学 x 刘羽Leo](https://www.bilibili.com/video/BV1xa411J7jJ)（哔哩哔哩）
- [新概念英语第一册动画](https://www.bilibili.com/video/BV158411S7y7/)（哔哩哔哩）
- [Lesson 1 & 2 · 同步练习（GitHub Pages，部署后可用）](https://allen2fuc.github.io/new-concept-english/)
- [本地练习入口](http://127.0.0.1:8000/)（先运行 `make dev`）

## 在线练习

目前开放 **Lesson 1 & 2 · Excuse me! / Is this your …?**，对应第一册同步练习册第 1–2 页。

| 题组 | 数量 | 练习方式 |
| --- | ---: | --- |
| 词汇填空、看图写词 | 各 5 题 | 输入英文单词 |
| 完成句子、句子改错 | 各 5 题 | 每空一词或写出改正后的句子 |
| 阅读理解 | 3 题 | 阅读对话后单选 |
| 对话写作 | 1 题 | 用上 5 个提示词，写至少 6 句话，对照范文自评 |

前五组共 23 题，填完一组后点击「提交批改」，可以查看错因、只重练错题。批改忽略大小写、多余空格和常用句末标点。写作只检测提示词，不自动判分。

进度保存在当前浏览器的本地存储里，不会上传。切换设备、浏览器或站点地址（包括端口）不会同步。点击「重新开始」并确认会清空整个单元的答案和草稿。

## 本地调试

在项目根目录运行。预览需要 Make 和 Python 3.7+，无需安装前端依赖。

```bash
make help            # 列出命令
make dev             # 启动 http://127.0.0.1:8000/
```

修改 `web/` 中的文件后刷新浏览器；按 `Ctrl+C` 停止服务。端口已占用时用 `make dev PORT=8080`，再打开 [8080 端口的练习页](http://127.0.0.1:8080/)。安装 Node.js 18+ 后可用 `make test` 核对题库和批改逻辑。

## 部署到 GitHub Pages

[仓库](https://github.com/allen2fuc/new-concept-english) · [Pages 设置](https://github.com/allen2fuc/new-concept-english/settings/pages) · [部署记录](https://github.com/allen2fuc/new-concept-english/actions/workflows/pages.yml)

1. 在仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。若空仓库暂时不能设置，先完成首次推送，再选择来源并手动运行工作流。
2. 确认要发布的题目与插图可公开分享。**以下命令会推送并触发发布**，仅本地试用时不需要运行。

   ```bash
   git remote -v  # 确认 origin 指向上面的仓库
   git add .gitignore .github/workflows/pages.yml Makefile README.md web tests
   git status --short
   git commit -m "Add interactive workbook for Lessons 1 and 2"
   git push -u origin main
   ```

3. 在 **Actions → Deploy workbook to GitHub Pages** 查看结果。需要重新部署时，选择 **Run workflow → main**。成功后访问 [在线练习页](https://allen2fuc.github.io/new-concept-english/)，实际地址以部署记录为准。

[部署工作流](.github/workflows/pages.yml) 在 `main` 分支上的 `web/`、`tests/` 或工作流文件发生变更时运行。测试通过后仅发布 `web/`。原始 PDF 已加入 `.gitignore`，不放入发布目录。网页题库与参考答案位于 [web/lesson.mjs](web/lesson.mjs)，适合自学，不适合保密考试。
