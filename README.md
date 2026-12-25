<h1 align="center">新概念英语 · 第一册同步练习册</h1>

<p align="center">学完两课，合上书，做一组练习。答错的题有讲解，答对的题不用重做。</p>

<p align="center">
  <strong><a href="http://new-concept-english.allen2fuc.xyz/?lesson=3-4">先试 5 道图词配对 →</a></strong>
  &nbsp; · &nbsp; <a href="http://new-concept-english.allen2fuc.xyz/?lesson=1-2">从第 1 课开始</a>
  &nbsp; · &nbsp; <a href="http://new-concept-english.allen2fuc.xyz/">继续上次练习</a>
</p>

<p align="center">
  <a href="https://new-concept-english.allen2fuc.xyz/"><img src="docs/workbook-qr.png" width="164" height="164" alt="打开新概念英语第一册同步练习册"></a><br>
  手机扫码或点击二维码，打开练习册
</p>

[![电脑端正在做 Lesson 3 & 4 的图词配对，手机端可按学习进度选择单元。点击进入第 3、4 课。](docs/screenshots/workbook.png)](http://new-concept-english.allen2fuc.xyz/?lesson=3-4)

## 今天练哪一课？

目前开放 **第 1–12 课**，共 **190 道自动批改题**、6 道对话写作和 1 道翻译自评。手机和电脑都能直接打开，无需注册或下载 PDF。

| 进入练习 | 课文 | 练习册 | 可以这样练 |
| --- | --- | --- | --- |
| [Lesson 1 & 2](http://new-concept-english.allen2fuc.xyz/?lesson=1-2) | Excuse me! / Is this your …? | 第 1–2 页 | 看图写词、改正错句，再写一段认领物品的对话。 |
| [Lesson 3 & 4](http://new-concept-english.allen2fuc.xyz/?lesson=3-4) | Sorry, sir. / Is this your …? | 第 3–5 页 | 把单词和插图配对，读一段在衣帽间取伞的对话，试着翻译。 |
| [Lesson 5 & 6](http://new-concept-english.allen2fuc.xyz/?lesson=5-6) | Nice to meet you. / What make is it? | 第 6–8 页 | 认车标、点词组句、用 `or` 提问，再用英语介绍朋友。 |
| [Lesson 7 & 8](http://new-concept-english.allen2fuc.xyz/?lesson=7-8) | Are you a teacher? / What’s your job? | 第 9–11 页 | 给单词归类、看图认职业、补全拼写，再练习询问姓名、国籍和职业。 |
| [Lesson 9 & 10](http://new-concept-english.allen2fuc.xyz/?lesson=9-10) | How are you today? / Look at … | 第 12–14 页 | 用 `Look at` 仿写句子，读人物短文判断正误，再编写问候对话。 |
| [Lesson 11 & 12](https://new-concept-english.allen2fuc.xyz/?lesson=11-12) | Is this your shirt? / Whose is this …? | 第 15–16 页 | 用 `Whose` 询问物品归属，练习所有格与 `his`、`her`，再和 Lily 谈谈连衣裙。 |

## 连衣裙是 dress 还是 skirt？

在 [第 1、2 课](http://new-concept-english.allen2fuc.xyz/?lesson=1-2) 里填了 `skirt`，提交后就能看到区别：`dress` 是连衣裙，`skirt` 是半身裙。点 **「重练错题」**，这一组只剩刚才填错的那一题。

![左图：点选单词拼出 Nice to meet you, too.，可撤回或手动输入。右图：词汇填空答对 4 题，错题下方显示参考答案、中文讲解和重练入口。](docs/screenshots/practice.png)

想练语序？打开 [第 5、6 课](http://new-concept-english.allen2fuc.xyz/?lesson=5-6)，在「练习目录」里选 **「连词成句」**。试着把 `daughter`、`Mr.`、`Wang’s`、`is`、`she` 拼成一句话。可以直接点词，也可以用键盘输入。

### 下次打开，从上次停下的地方继续

- **找课**：「全部单元」收录第一册 144 课、72 个单元的英文课名。输入 `6`、`5-6` 或 `Nice to meet you` 都能定位到同一单元。尚无练习的单元标为「待开放」。
- **看进度**：按「未开始 / 学习中 / 已完成」筛选。完成所有题组即标为已完成，不要求全对。翻译和写作可对照译文或范文自评，不计入正确率。
- **接着练**：[打开首页](http://new-concept-english.allen2fuc.xyz/)会恢复上一次的单元和题组。答案、错题和草稿只保存在当前浏览器，不上传，也不跨设备同步。「重新开始」只清空当前单元。

## 配套学习资源

**哔哩哔哩**　[新概念英语第一册｜教学](https://www.bilibili.com/video/BV1xa411J7jJ) · [新概念英语第一册｜动画](https://www.bilibili.com/video/BV158411S7y7/)

**课文与同步练习册 PDF**　[第一册](01新概念英语第一册/) · [第二册](02新概念英语第二册/) · [第三册](03新概念英语第三册/)

<details>
<summary>如何获取 6 份完整 PDF？</summary>

每册包含课文和同步练习册各一份，使用 Git LFS 管理。克隆后如只看到指针文件，请安装 Git LFS，在仓库根目录运行 `git lfs install --local` 和 `git lfs pull`。本地网页和 GitHub Pages 都只使用 `web/`，无需下载 PDF。

</details>

## 在自己的电脑上运行

准备好 Make 和 Python 3.7+，无需安装前端依赖。已有仓库可直接运行 `make dev`。

```bash
GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/allen2fuc/new-concept-english.git
cd new-concept-english
make dev
```

打开 [本地首页](http://127.0.0.1:8000/) 或直达 [Lesson 1 & 2](http://127.0.0.1:8000/?lesson=1-2) · [Lesson 3 & 4](http://127.0.0.1:8000/?lesson=3-4) · [Lesson 5 & 6](http://127.0.0.1:8000/?lesson=5-6) · [Lesson 7 & 8](http://127.0.0.1:8000/?lesson=7-8) · [Lesson 9 & 10](http://127.0.0.1:8000/?lesson=9-10) · [Lesson 11 & 12](http://127.0.0.1:8000/?lesson=11-12)。修改 `web/` 后刷新浏览器，按 `Ctrl+C` 停止服务。

<details>
<summary>常用命令、添加题库与 GitHub Pages 部署</summary>

```bash
make help            # 列出命令
make dev             # 启动 http://127.0.0.1:8000/
make dev PORT=8080   # 端口被占用时改用 8080
make test            # 运行题库、批改与导航测试，需要 Node.js 18+
```

**题库维护**：[课文目录](web/titles.mjs) 收录全部英文课名。[单元配置](web/units.mjs) 关联 [Lesson 1 & 2](web/lesson.mjs)、[Lesson 3 & 4](web/lesson-3-4.mjs)、[Lesson 5 & 6](web/lesson-5-6.mjs)、[Lesson 7 & 8](web/lesson-7-8.mjs)、[Lesson 9 & 10](web/lesson-9-10.mjs) 和 [Lesson 11 & 12](web/lesson-11-12.mjs) 的题库。新增题库后，在单元配置中导入并登记到 `exercises` 即可开放相应单元。题目和参考答案均在浏览器端，适合自学。

**批改规则**：前两个单元各有 23 道自动批改题，第 5–6 课有 45 道，第 7–8 课有 44 道，第 9–10 课有 30 道，第 11–12 课有 25 道。单词归类每类计 1 题，同一类内不要求词序。批改忽略大小写、多余空格、常用句末标点和直弯撇号差异。更换浏览器、协议或端口后，原有进度不会同步。

**发布**：站点已部署到 GitHub Pages，使用自定义域名 `new-concept-english.allen2fuc.xyz`。推送到 `main` 的变更涉及 `web/`、`tests/` 或 [部署工作流](.github/workflows/pages.yml) 时，GitHub Actions 会先运行测试，通过后仅发布 `web/`。只修改 README 或截图不会触发部署。手动发布时选择 **Actions → Deploy workbook to GitHub Pages → Run workflow → main**。

[仓库](https://github.com/allen2fuc/new-concept-english) · [Pages 设置](https://github.com/allen2fuc/new-concept-english/settings/pages) · [部署记录](https://github.com/allen2fuc/new-concept-english/actions/workflows/pages.yml)

</details>
