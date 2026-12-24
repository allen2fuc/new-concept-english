# 新概念英语

**[打开第一册在线同步练习册](http://new-concept-english.allen2fuc.xyz/)** · [本地预览](http://127.0.0.1:8000/)（先运行 `make dev`）

## 第一册 · 练习目录

| 单元 | 课文 | 练习册页码 | 练习内容 |
| --- | --- | --- | --- |
| [Lesson 1 & 2](http://new-concept-english.allen2fuc.xyz/?lesson=1-2) | Excuse me! / Is this your …? | 1–2 | 词汇填空、看图写词、完成句子、句子改错、阅读理解、对话写作 |
| [Lesson 3 & 4](http://new-concept-english.allen2fuc.xyz/?lesson=3-4) | Sorry, sir. / Is this your …? | 3–5 | 图词配对、词汇填空、完成句子、句型转换、任务型阅读、对话写作 |
| [Lesson 5 & 6](http://new-concept-english.allen2fuc.xyz/?lesson=5-6) | Nice to meet you. / What make is it? | 6–8 | 词汇填空、一词多义、车标配对、连词成句、代词填空、选择疑问句、答语配对、对话写作 |

第一册共 144 课，按每两课一组分为 72 个单元。目前开放第 1–6 课。

- **切换单元**：使用横幅下方的「上一单元」「下一单元」，或打开「全部单元」按课号（如 `6`、`5-6`）或英文课名（如 `Nice to meet you`）搜索。标为「待开放」的单元暂不能答题。
- **查看进度**：可筛选「未开始」「学习中」「已完成」。仅浏览不算开始，完成所有题组（含自评）后标为已完成，不要求全对。
- **继续学习**：打开首页会回到上次的单元和题组，指定课号的链接优先。手机端点击「练习目录」展开当前单元的题组。

- **分组批改**：前两个单元各有 23 道自动批改题，Lesson 5 & 6 有 45 道。填完一组后点击「提交批改」，可以查看错因、只重练错题。批改忽略大小写、多余空格、常用句末标点及直弯撇号差异。
- **翻译与写作**：Lesson 3 & 4 的阅读翻译题提交后可对照参考译文自评。每个单元各有 1 道写作题，可检查提示词并对照范文自评。自评题不计入正确率。
- **保存进度**：答案、错题和草稿按单元保存在当前浏览器，不会上传。切换设备、浏览器、协议或端口不会同步。「重新开始」只清空当前单元。

## 第一册 · 学习资源

- [新概念英语第一册｜教学](https://www.bilibili.com/video/BV1xa411J7jJ)（哔哩哔哩）
- [新概念英语第一册｜动画](https://www.bilibili.com/video/BV158411S7y7/)（哔哩哔哩）

## 课文与同步练习册 PDF

[第一册](01新概念英语第一册/) · [第二册](02新概念英语第二册/) · [第三册](03新概念英语第三册/)

每册包含课文和同步练习册各一份，共 6 份 PDF，使用 Git LFS 管理。克隆后如只看到指针文件，安装 Git LFS，在仓库根目录运行 `git lfs install --local` 和 `git lfs pull`。本地网页和 GitHub Pages 都只使用 `web/`，无需下载 PDF。

## 本地调试

在项目根目录运行。预览需要 Make 和 Python 3.7+，无需安装前端依赖。

```bash
make help            # 列出命令
make dev             # 启动 http://127.0.0.1:8000/
make dev PORT=8080   # 端口被占用时改用 8080
make test            # 运行题库与批改测试，需要 Node.js 18+
```

本地直达：[Lesson 1 & 2](http://127.0.0.1:8000/?lesson=1-2) · [Lesson 3 & 4](http://127.0.0.1:8000/?lesson=3-4) · [Lesson 5 & 6](http://127.0.0.1:8000/?lesson=5-6)。修改 `web/` 后刷新浏览器，按 `Ctrl+C` 停止服务。

## GitHub Pages

[仓库](https://github.com/allen2fuc/new-concept-english) · [Pages 设置](https://github.com/allen2fuc/new-concept-english/settings/pages) · [部署记录](https://github.com/allen2fuc/new-concept-english/actions/workflows/pages.yml)

站点已部署到 GitHub Pages，使用自定义域名 `new-concept-english.allen2fuc.xyz`。推送到 `main` 的变更涉及 `web/`、`tests/` 或 [部署工作流](.github/workflows/pages.yml) 时，GitHub Actions 会先运行测试，通过后仅发布 `web/`。只修改 README 不会触发部署。需要手动发布时，选择 **Actions → Deploy workbook to GitHub Pages → Run workflow → main**。

[课文目录](web/titles.mjs) 收录全部英文课名。[单元配置](web/units.mjs) 关联 [Lesson 1 & 2 题库](web/lesson.mjs)、[Lesson 3 & 4 题库](web/lesson-3-4.mjs) 和 [Lesson 5 & 6 题库](web/lesson-5-6.mjs)。新增题库后，在单元配置中导入并登记到 `exercises` 即可开放相应单元。题目和参考答案均在浏览器端，适合自学。
