# 拾记 · NotesStudio

把收藏的文章、视频链接和本机笔记放到一起。需要时用自己的话提问，点引用回到原笔记。

**Windows x64 · v1.1.1 · Build 6**　[产品官网](https://fizz0x11.github.io/fizz-notes-studio-site/) · [查看完整长截图](./full.jpg) · [授权用户下载](https://github.com/Fizz0x11/fizz-notes-studio/releases/tag/v1.1.1)

> 私有测试中。介绍页、安装指引和 6 篇练习笔记公开。下载程序需要仓库读取权限，或由邀请人单独提供 EXE。Get 登录和 GitHub 下载权限互相独立。

## 已有知识包，直接给自己的 AI 用

> 请按 https://fizz0x11.github.io/fizz-notes-studio-site/use.txt 只读检索我指定的拾记知识包，找出 3 篇适合 AI 新手的笔记，给我一份三天练习计划，附标题、记录序号和对应摘录。

告诉 AI 文件在本机的路径。支持拾记知识包、含 notes.jsonl 的 ZIP 和工作台「导出备份」生成的 JSON。最新内容需要重新导出。无需登录 Get，私密内容优先用本地模型。

[只读调用说明](./use.txt) · [Python 标准库脚本](./search-notes.py) · [真实知识库验证](./validation.txt)

## 让 AI 帮你安装

把下面一行发给**能读网页、能操作你电脑的 AI**。如果对方无法访问网页，请展开下方的完整提示词直接复制。

```text
请按 https://fizz0x11.github.io/fizz-notes-studio-site/install.txt 的说明，在我这台 Windows 电脑安装并验收拾记。先核对安装包校验值，不登录 Get，不提交任务。
```

<details>
<summary><strong>展开完整的 AI 安装提示词</strong></summary>

```text
请在我这台 Windows x64 电脑上安装并验证「拾记 NotesStudio v1.1.1（Build 6）」。你需要能访问本机文件并运行程序。若只有网页聊天能力，请说明无法代装，不要声称已经完成。

一、先检查环境
检查系统架构、Microsoft Edge 和已有拾记版本。若同版本或更高版本已经可以使用，不要降级或重复安装。不要关闭正在运行的工作台，不删除浏览器数据、旧版程序、笔记或登录信息。若旧版服务正在运行，提醒我先保存工作并在工作台点「关闭服务」，再继续切换。

二、只从可信位置取得文件
优先使用我明确提供的 NotesStudio.exe 或我的下载目录中同名文件。若没有，且已登录的 GitHub 账号有仓库读取权限，将以下命令放在新建的空暂存目录中执行：
gh release download v1.1.1 --repo Fizz0x11/fizz-notes-studio --pattern NotesStudio.exe
也可用已获授权的浏览器打开 https://github.com/Fizz0x11/fizz-notes-studio/releases/tag/v1.1.1 ，在 Assets 中下载 NotesStudio.exe。
仓库是私有的。遇到 404、没有权限或缺少程序时，停在这里，让我向邀请人索取 EXE 或仓库读取权限。不使用其他下载站，不索取密码、验证码、令牌或 Cookie。用已有 EXE 安装无需 GitHub CLI。

三、校验后再运行
用 PowerShell 的 Get-FileHash -Algorithm SHA256 核对下载文件。此版本 NotesStudio.exe 的 SHA-256 应为
27d49cd7ffd8c8b1cfb164ccc9a1c220cefa65f13513b7959a1ca01eb27422fe
不一致就停止，不运行程序。若系统阻止运行，不要关闭安全防护。用普通用户权限把文件放入 %LOCALAPPDATA%\Programs\NotesStudio\v1.1.1\，给桌面创建「拾记」快捷方式。已有不同目标的快捷方式请保留。

四、启动和验收
在程序所在目录执行 .\NotesStudio.exe version 和 .\NotesStudio.exe self-test，等待进程结束并读取输出。预期分别为 NotesStudio 6 和 OK。无参数启动程序，等待本机工作台出现。运行 .\NotesStudio.exe status，确认返回 ok 为 true 且 build 为 6。ready 为 false 仅表示 Get 尚未连接。执行 .\NotesStudio.exe skill 读取使用说明。不要为验收提交链接、导入我的私人资料或登录账号。
最后告诉我程序路径、快捷方式、校验结果、版本和工作台状态。若后续需要收录，请让我本人在专用 Edge 窗口完成 Get 登录。只有在我明确授权后才可提交真实任务。
```

</details>

## 工作台长什么样

以下截图来自 v1.1.1 发行程序在 Windows 上打开的实际工作台，使用新建浏览器空间、6 篇练习笔记和 2 个待提交链接。图中预算和记录仅用于说明界面，未使用真实 Get 账号。

[![工作台总览，显示 8 条记录、6 条正文、2 条待提交](./overview.jpg)](./full.jpg)

## 自己安装与第一次使用

1. **打开工作台。** 下载发行页 Assets 中的 `NotesStudio.exe`，或接收邀请人提供的同版本文件。核对下方 SHA-256 后打开。保留此文件，后续仍用它启动。已安装旧版的用户请先导出笔记，再从旧工作台关闭服务。
2. **先试离线检索。** 下载 [6 篇练习笔记](https://fizz0x11.github.io/fizz-notes-studio-site/examples.json)。如果浏览器只显示文字，另存为 `examples.json`。在空白空间点「导入文件」并选中它。
3. **核对出处。** 点击「知识库」，输入「会议结束，怎么跟进行动项？」，点「离线问答」。第一条引用应为《让会议纪要变成行动清单》。点标题打开原文，点卡片外面关闭。
4. **收录自己的链接。** 需要联网时再点「打开 Get 登录」，在专用 Edge 窗口完成本人验证。返回后粘贴公开分享链接，点「提取全部链接」，先勾选一条，核对账号和地址再确认。获取接收编号后等正文生成，再点「读取笔记」。
5. **继续学习。** 从「学习路径」按主题挑选笔记，在原文卡片里点「收藏」或「明天复习」。换电脑或清理浏览器数据前，先点「导出备份」。

### 从回答回到原文

![离线问答的完整工作台视口](./search.jpg)

[![点引用后打开的原文卡片](./reader.jpg)](./reader.jpg)

### 批量去重与任务管理

![粘贴三条测试链接，提取后保留两个待提交任务](./collect.jpg)

同一批最多选择 5 条。任务中断后先核对 Get 最近笔记，避免重复提交。「自动回读」默认关闭，只处理有编号且暂无正文的任务。开启后需要工作台页面保持可见、Get 连接正常。

### 学习路径与复习

![从 AI 入门到六类主题的学习路径](./learn.jpg)

## 能做到什么，哪些需要你核对

| 场景 | 实际行为 |
| --- | --- |
| 离线问答 | 基于标题、关键词、部分同义词和正文摘录，可查看引用。没有外接生成模型，不保证任意问法都能找到正确答案。 |
| 样例实测 | 在同一组 6 篇样例上，原问题首条命中从 v1.1.0 的 2/6 变为 v1.1.1 的 6/6。6 个改写问题均命中，3 个无关问题未返回引用。[查看问题、预期标题和实测摘录](https://fizz0x11.github.io/fizz-notes-studio-site/checks.txt)。样例参与了调优，不能据此外推总体准确率。 |
| 联网收录 | 支持小红书、哔哩哔哩、抖音和微信公众号的公开 HTTPS 分享链接。受原帖状态、网络和 Get 账号权限影响。本轮没有验证真实非会员账号的收录成功率。 |
| 预算与错误 | 本机日上限只统计当前空间的发送尝试。4001 提示次数限制，40014 提示操作频繁。刷新回执不消耗额度，真实验证需确认提交一条任务。 |
| 多空间与备份 | 5 个本机空间分开保存。笔记依赖本机浏览器存储，登录凭据不随备份迁移。可导入另行取得的拾记 ZIP 或 .nskb 文件。 |

## 安装包与更新

v1.1.1 的 `NotesStudio.exe` SHA-256

```text
27d49cd7ffd8c8b1cfb164ccc9a1c220cefa65f13513b7959a1ca01eb27422fe
```

在下载目录用 PowerShell 运行 `Get-FileHash .\NotesStudio.exe -Algorithm SHA256`。程序尚无 Windows 代码签名，校验不符请停止。

正常启动会检查 GitHub Releases。私有期间自动下载需要已授权的 GitHub CLI。通过更新签名、版本和文件校验后，下次启动生效。可用 `NotesStudio.exe channel off` 关闭自动检查，`NotesStudio.exe channel default` 恢复。GitHub 显示 404 时，请检查账号权限或向邀请人索取程序。

## 日常交给 AI 操作

```text
请运行 NotesStudio.exe skill，按内置说明检查 status，使用 history 查今天的执行记录，budget 查看本机上限。默认空间 1，若我指定其他空间请使用 --space 加编号。只处理我明确指定的链接，先查重。需要登录时让我本人验证。得到明确授权后才提交一次，分别报告接收编号、原文和 AI 笔记状态。遇限制或回执不明时停下，不自动重提或换号。
```

拾记由 fizz猫独立开发，与 Get 官方无隶属关系。请勿公开个人笔记、登录资料或含私人内容的备份。
