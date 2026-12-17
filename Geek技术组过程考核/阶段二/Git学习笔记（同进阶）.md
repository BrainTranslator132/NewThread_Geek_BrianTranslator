# Git学习笔记

## 2. git是什么？

### 集中式 vs 分布式

集中式版本控制系统，版本库是集中存放在中央服务器的，而干活的时候，用的都是自己的电脑，所以要先从中央服务器取得最新的版本，然后开始干活，干完活了，再把自己的活推送给中央服务器

必须联网才能工作，如果在局域网内还好，带宽够大，速度够快，可如果在互联网上，遇到网速慢的话，可能提交一个 10M 的文件就需要 5 分钟

分布式版本控制系统根本没有“中央服务器”，每个人的电脑上都是一个完整的版本库，这样，你工作的时候，就不需要联网了

安全性要高很多

中央服务器要是出了问题，所有人都没法干活了。

实很少在两人之间的电脑上推送版本库的修改，因为可能你们俩不在一个局域网内，两台电脑互相访问不了，

分布式版本控制系统通常也有一台充当“中央服务器”的电脑，但这个服务器的作用仅仅是用来方便“交换”大家的修改，没有它大家也一样干活，只是交换修改不方便而已。

Git 的优势不单是不必联网这么简单，后面我们还会看到 Git 极其强大的分支管理，

![](https://cdn.jsdelivr.net/gh/BrainTranslator132/ImageHosting@main/images/b49e10c4dc37426159ab3e7903bcbc82_origin(1).jpg)

[Git（一）Windows 下安装及使用 Git Bash-CSDN 博客](https://blog.csdn.net/qq_33204709/article/details/133963278)



[![Git 代码状态转换图](https://cdn.jsdelivr.net/gh/BrainTranslator132/ImageHosting@main/images/gitversionpocession.png)](https://blog.csdn.net/chanzig/article/details/46391961)

## 4. 创建版本库

1. **新建目录**（最好空目录）

   ```git
   $ mkdir <name>
   $ cd <name>
   $ pwd
   /Users/michael/<name>(当前路径)
   ```

2. **git 初始化**

   ```git
   $ git init
   Initialized empty Git repository in /Users/michael/learngit/.git/
   ```

   **注**：**.git 文件** 是 Git 来跟踪管理版本库的，不可随意修改, 如未看到，则该目录默认隐藏，用 `ls -ah` 命令就可以看见。

3. 把文件添加到版本库

4. 所有的版本控制系统，其实只能跟踪文本文件的改动，比如 TXT 文件，网页，所有的程序代码等等，Git 也不例外。而图片、视频这些二进制文件，虽然也能由版本控制系统管理，但没法跟踪文件的变化，只能把二进制文件每次改动串起来，也就是只知道图片从 100KB 改成了 120KB，

5. Microsoft 的 Word 格式是二进制格式如果要真正使用版本控制系统，就要以纯文本方式编写文件

   如果没有历史遗留问题，强烈建议使用标准的 UTF-8 编码，所有语言使用同一种编码，既没有冲突，又被所有平台所支持。

   原因是 Microsoft 开发记事本的团队使用了一个非常弱智的行为来保存 UTF-8 编码的文件，他们自作聪明地在每个文件开头添加了 0xefbbbf（十六进制）的字符，你会遇到很多不可思议的问题，比如，网页第一行可能会显示一个“?”，明明正确的程序一编译就报语法错误，等等，都是由记事本的弱智行为带来的。

建议你下载 [Visual Studio Code](https://code.visualstudio.com/) 代替记事本，不但功能强大，而且免费！



一定要放到 `learngit` 目录下（子目录也行），因为这是一个 Git 仓库，放到其他地方 Git 再厉害也找不到这个文件

第一步，用命令 `git add` 告诉 Git，把文件添加到仓库：

```plain
$ git add readme.txt
```



执行上面的命令，没有任何显示，这就对了，Unix 的哲学是“没有消息就是好消息”，说明添加成功。

第二步，用命令 `git commit` 告诉 Git，把文件提交到仓库：

```plain
$ git commit -m "wrote a readme file"
[master (root-commit) eaadf4e] wrote a readme file
 1 file changed, 2 insertions(+)
 create mode 100644 readme.txt
```



到这，那就再记录一 git 提交相关的一些东西：

`git add` 可以把工作区提交到缓存区，也可以把 git 未追踪的文件变成需要追踪的文件。

`git commit -a` 会自动把所有已经跟踪过的文件暂存起来一并提交，从而跳过 git add

如果只是某个文件内容的修改，提交时其实完全可以使用 `git commit -a` 命令来提交，就不需要走 git add 这一步了，`git commit -a` 如果不加 `-m` 也会像上面一样进入 vim 模式让你填写注释的。所以要 `git commit -a -m "注释"`。

但是如果添加或者删除文件，即工作区文件数量变化了，那么一定要走 git add 操作

[记录：git commit 提交时没有使用-m 添加注释进入了 VIM 模式的处理 git add . 但是如果 git commi - 掘金](https://juejin.cn/post/6844903613421060110)

### 疑难解答

Q：输入 `git add readme.txt`，得到错误：`fatal: not a git repository (or any of the parent directories)`。

A：Git 命令必须在 Git 仓库目录内执行（`git init` 除外），在仓库目录外执行是没有意义的。

Q：输入 `git add readme.txt`，得到错误 `fatal: pathspec 'readme.txt' did not match any files`。

A：添加某个文件时，该文件必须在当前目录下存在，用 `ls` 或者 `dir` 命令查看当前目录的文件，看看文件是否存在，或者是否写错了文件名。

### 小结

现在总结一下今天学的两点内容：

初始化一个 Git 仓库，使用 `git init` 命令。

添加文件到 Git 仓库，分两步：

1. 使用命令 `git add <file>`，注意，可反复多次使用，添加多个文件；
2. 使用命令 `git commit -m <message>`，完成。

### 个人总结：

#### linux 命令

- mkdir 创建目录
- cd 打开目录
- pwd 打印工作目录
- cat --file 打印文件内容
- mv \[options] source destination
  - 移动文件或目录，或者更改它们的名称
  - 其中，*source* 是指定的源文件或目录，而 *destination* 是目标文件或目录的路径。

#### git 命令

- git init    git 仓库初始化

- git add 文件名

  - rm a.txt 
  - git add -A 
    - a.txt 的删除会被暂存，下次 commit 会删除仓库里的 a.txt 
  - git add --ignore-removal . 
    - 只暂存新增和修改，不暂存 a.txt 的删除 
    - 下次 commit 不会删除仓库里的 a.txt
  - [git add .，git add -A，git add -u，git add * 的区别与联系主要考察在日常开发中对基 - 掘金](https://juejin.cn/post/7053831273277554696)
  - [git add 全面用法_git add .-CSDN 博客](https://blog.csdn.net/u013546647/article/details/144019321)

- git commit "更新快照文件"

  - -m 描述

- git status 查看文件状态

- git diff 查看文件前后差异

  - [git 查看历史记录及修改内容_git 查看修改内容-CSDN 博客](https://blog.csdn.net/albertsh/article/details/126455725)

  - `git log -p` 本身只是一次性参数，不会“开启”什么，所以“关”要看你说的是哪种情况：

    **1. 卡在翻页界面出不来（最常见）**

    按 `q` 退出 `less` 分页器。其他常用键：空格/`f` 翻页、`b` 回翻、`/关键词` 搜索、`h` 帮助。

- 文件操作：增/删/改/查

## 5. 时光机穿梭

###  5.1 版本回退 

现在总结一下：

- `HEAD` 指向的版本就是当前版本，因此，Git 允许我们在版本的历史之间穿梭，使用命令 `git reset --hard commit_id`。
- 穿梭前，用 `git log` 可以查看提交历史，以便确定要回退到哪个版本。
- 要重返未来，用 `git reflog` 查看命令历史，以便确定要回到未来的哪个版本。

command id

- **HEAD** 指向的版本就是当前版本，本质 **指针**

  - ```
    ┌────┐
    │HEAD│
    └────┘
       │
       └──▶ ○ append GPL
            │
            ○ add distributed
            │
            ○ wrote a readme file
    ```

    改为指向 `add distributed`：

    ```
    ┌────┐
    │HEAD│
    └────┘
       │
       │    ○ append GPL
       │    │
       └──▶ ○ add distributed
            │
            ○ wrote a readme file
    ```

- **git log** (版本日志, 时间从近到远)

  - `git log --pretty=oneline` (单行精简版)
    - commit id+Change
  - 好用参数
    - --graph 绘制合并图

    - --pretty = oneline 单行输出

    - --abbrev-commit 前六位输出

- **git reset**

  - +--<参数>  
    - `只改"提交历史"，不改"代码"--hard` 会回退到上个版本的已提交状态，版本区，暂存区和工作区全部撤销。
    - `--soft` 会回退到上个版本的已添加未提交状态，只撤销版本区中的一次提交，只改 "提交历史"，不改 "代码"
    - `--mixed` 会回退到上个版本未添加的状态。不仅能撤销版本区中的提交还能撤销暂存区的更改
  - +HOW 回退
    - HEAD^^^(几个^就回退几个版本，太多就用~数字表示)commit id (撤销 commit)
    - commit id 的几位即可（能唯一确定即可）

- **git reflog**

  - 查看命令历史，可用于查找丢失的 commit id，且命令不改变 commit id，故为 commit id 的显示前六位不变

### 5.2 工作区和暂存区

![git-repo](https://liaoxuefeng.com/books/git/time-travel/working-stage/repo.png)

![git-stage](https://liaoxuefeng.com/books/git/time-travel/working-stage/add.png)

![git-stage-after-commit](https://liaoxuefeng.com/books/git/time-travel/working-stage/commit.png)

#### 5.2.1 工作区

Working Directory

就是你在电脑里能看到的目录

#### 5.2.2 版本库

Repository

工作区有一个隐藏目录 `.git`，这个不算工作区，而是 Git 的版本库。

- **stage（或者叫 index）**（暂存区）
  - Git 的版本库里存了很多东西，其中最重要的就是称为 stage（或者叫 index）的暂存区，还有 Git 为我们自动创建的第一个分支 `master`，以及指向 `master` 的一个指针叫 `HEAD`

- **master** 主分支

### 5.3 管理修改

Git 是跟踪修改的，每次修改，如果不用 `git add` 到暂存区，那就不会加入到 `commit` 中。

例如：两次修改，有两种方式保证两次修改都提交并清空 working tree，第一种相当于两次合并提交，第二种相当于两次分开提交，

- 第一次修改 -> `git add` -> 第二次修改 -> `git add` -> `git commit`

- 第一次修改 -> `git add` -> `git commit-> 第二次修改 -> ` git add ` -> ` git commit
- 好文章：[已追踪（Tracked） 、未追踪（Untracked），已暂存（Staged）、未暂存（Unstaged） - 一起来学 Git 吧！ | Imall's Blog ~](https://imall.dev/git-learn/10 - 已追蹤(Tracked) 、未追蹤(Untracked)，已暫存(Staged)、未暫存(Unstaged)/)

### 5.4 撤销修改

- git checkout -- <file>（not git checkout file > 切换分支）
- git restore <file>
- 让这个文件回到最近一次 `git commit` 或 `git add` 时的状态。
- 注：与 git reset 区别：reset 只将 commit 和 add 操作撤销，不影响修改内容, 只查栈（版本回退），不拆栈（撤销修改是 restore 的活）
- 即：
  - changes > git restore
  - changes > git add > git reset HEAD readme.txt > git restore
  - changes > git add > git commit > git reset -- hard HEAD^

### 5.5 删除文件

 注意：从来没有被添加到版本库就被删除的文件，是无法恢复的！

```
命令行删除（git rm <file>)
|	|_ 确实想删git commit				
|	|_误删git checkout/git restore从版本库恢复				
|
手动删除git add <file>==git rm <file>(其他同命令行)
```

## 6. 远程仓库

> Git 是分布式版本控制系统，同一个 Git 仓库，可以分布到不同的机器上。而且每台机器的版本库其实都是一样的，并没有主次之分。
>
> 其实一台电脑上也是可以克隆多个版本库的，只要不在同一个目录下。
>
> 实际情况往往是这样，找一台电脑充当服务器的角色，每天 24 小时开机，其他每个人都从这个“服务器”仓库克隆一份到自己的电脑上，并且各自把各自的提交推送到服务器仓库里，也从服务器仓库中拉取别人的提交。

```
第1步：创建SSH Key。（.ssh文件（id_rsa（私钥） id_rsa.pub(公钥)））
 有：跳过
 无：$ ssh-keygen -t rsa -C "youremail@example.com"
第2步：登陆GitHub，打开“Account settings”，“SSH Keys”页面：
 然后，点“Add SSH Key”，填上任意Title，
 在Key文本框里粘贴 id_rsa.pub文件的内容：
```

**补充：**

- GitHub 允许你添加多个 Key

- 如果你不想让别人看到 Git 库，

  - 交点保护费，让 GitHub 把公开的仓库变成私有的或

  - 搭建自己的 Git 服务器

### 6.1 添加远程库

首先，登陆 GitHub，然后，在右上角找到“Create a new repo”按钮，创建一个新的仓库：

目前，在 GitHub 上的这个 `learngit` 仓库还是空的，GitHub 告诉我们，可以从这个仓库克隆出新的仓库，也可以把一个已有的本地仓库与之关联，然后，把本地仓库的内容推送到 GitHub 仓库。

现在，我们根据 GitHub 的提示，在本地的 `learngit` 仓库下运行命令：

添加后，远程库的名字就是 `origin`，这是 Git 默认的叫法，也可以改成别的，但是 `origin` 这个名字一看就知道是远程库。

```plain
$ git push -u origin master
Counting objects: 20, done.
Delta compression using up to 4 threads.
Compressing objects: 100% (15/15), done.
Writing objects: 100% (20/20), 1.64 KiB | 560.00 KiB/s, done.
Total 20 (delta 5), reused 0 (delta 0)
remote: Resolving deltas: 100% (5/5), done.
To github.com:michaelliao/learngit.git
 * [new branch]      master -> master
Branch 'master' set up to track remote branch 'master' from 'origin'.
```

把本地库的内容推送到远程，用 `git push` 命令，实际上是把当前分支 `master` 推送到远程。

由于远程库是空的，我们第一次推送 `master` 分支时，加上了 `-u` 参数，Git 不但会把本地的 `master` 分支内容推送的远程新的 `master` 分支，还会把本地的 `master` 分支和远程的 `master` 分支关联起来，在以后的推送或者拉取时就可以简化命令。

从现在起，只要本地作了提交，就可以通过命令：

```plain
$ git push origin master
```



把本地 `master` 分支的最新修改推送至 GitHub，现在，你就拥有了真正的分布式版本库！

### SSH 警告

当你第一次使用 Git 的 `clone` 或者 `push` 命令连接 GitHub 时，会得到一个警告：

```plain
The authenticity of host 'github.com (xx.xx.xx.xx)' can't be established.
RSA key fingerprint is xx.xx.xx.xx.xx.
Are you sure you want to continue connecting (yes/no)?
```



这是因为 Git 使用 SSH 连接，而 SSH 连接在第一次验证 GitHub 服务器的 Key 时，需要你确认 GitHub 的 Key 的指纹信息是否真的来自 GitHub 的服务器，输入 `yes` 回车即可。

Git 会输出一个警告，告诉你已经把 GitHub 的 Key 添加到本机的一个信任列表里了：

```plain
Warning: Permanently added 'github.com' (RSA) to the list of known hosts.
```



这个警告只会出现一次，后面的操作就不会有任何警告了。

如果你实在担心有人冒充 GitHub 服务器，输入 `yes` 前可以对照 [GitHub 的 RSA Key 的指纹信息](https://help.github.com/articles/what-are-github-s-ssh-key-fingerprints/) 是否与 SSH 连接给出的一致。

### 删除远程库

如果添加的时候地址写错了，或者就是想删除远程库，可以用 `git remote rm <name>` 命令。使用前，建议先用 `git remote -v` 查看远程库信息：

```plain
$ git remote -v
origin  git@github.com:michaelliao/learn-git.git (fetch)
origin  git@github.com:michaelliao/learn-git.git (push)
```



然后，根据名字删除，比如删除 `origin`：

```plain
$ git remote rm origin
```



此处的“删除”其实是解除了本地和远程的绑定关系，并不是物理上删除了远程库。远程库本身并没有任何改动。要真正删除

### 小结

要关联一个远程库，使用命令 `git remote add origin git@server-name:path/repo-name.git`；

关联一个远程库时必须给远程库指定一个名字，`origin` 是默认习惯命名；

关联后，使用命令 `git push -u origin master` 第一次推送 `master` 分支的所有内容；

此后，每次本地提交后，只要有必要，就可以使用命令 `git push origin master` 推送最新修改；

分布式版本系统的最大好处之一是在本地工作完全不需要考虑远程库的存在，也就是有没有联网都可以正常工作，而 SVN 在没有联网的时候是拒绝干活的！当有网络的时候，再把本地提交推送一下就完成了同步，真是太方便了！

### 6.2 从远程库克隆

现在，远程库已经准备好了，下一步是用命令 `git clone` 克隆一个本地库：

```plain
$ git clone git@github.com:michaelliao/gitskills.git
Cloning into 'gitskills'...
remote: Counting objects: 3, done.
remote: Total 3 (delta 0), reused 0 (delta 0), pack-reused 3
Receiving objects: 100% (3/3), done.
```



注意把 Git 库的地址换成你自己的，然后进入 `gitskills` 目录看看，已经有 `README.md` 文件了：

要克隆一个仓库，首先必须知道仓库的地址，然后使用 `git clone` 命令克隆。

Git 支持多种协议，包括 `https`，但 `ssh` 协议速度最快。

你也许还注意到，GitHub 给出的地址不止一个，还可以用 `https://github.com/michaelliao/gitskills.git` 这样的地址。实际上，Git 支持多种协议，默认的 `git://` 使用 `ssh`，但也可以使用 `https` 等其他协议。

使用 `https` 除了速度慢以外，还有个最大的麻烦是每次推送都必须输入口令，但是在某些只开放 `http` 端口的公司内部就无法使用 `ssh` 协议而只能用 `https`。

## 7. 分支管理

分支在实际中有什么用呢？假设你准备开发一个新功能，但是需要两周才能完成，第一周你写了 50%的代码，如果立刻提交，由于代码还没写完，不完整的代码库会导致别人不能干活了。如果等代码全部写完再一次提交，又存在丢失每天进度的巨大风险。

现在有了分支，就不用怕了。你创建了一个属于你自己的分支，别人看不到，还继续在原来的分支上正常工作，而你在自己的分支上干活，想提交就提交，直到开发完毕后，再一次性合并到原来的分支上，这样，既安全，又不影响别人工作。

其他版本控制系统如 SVN 等都有分支管理，但是用过之后你会发现，这些版本控制系统创建和切换分支比蜗牛还慢，简直让人无法忍受，结果分支功能成了摆设，大家都不去用。

但 Git 的分支是与众不同的，无论创建、切换和删除分支，Git 在 1 秒钟之内就能完成！无论你的版本库是 1 个文件还是 1 万个文

### 7.1 创建与合并分支

git 分支操作速度快与只 **管理指针** 而非文件关系密切

#### 7.1.1 指针含义

**HEAD** (当前指向分支)（和 5. 有很多联动）

**main**（主分支当前提交）

**dev**（次分支当前提交）

#### 7.1.2 分支-指针：

对分支操作即为对不同指针的移动操作

0. 查看

   - ```
                       HEAD
                         │
                         ▼
                      master
                         │
                         ▼
     ┌───┐    ┌───┐    ┌───┐
     │   │───▶│   │───▶│   │
     └───┘    └───┘    └───┘
     ```

1. 创建（dev 指针 or 分支） + 切换（HEAD 指针转向）

   - Git 新建了一个指针叫 `dev`，指向 `master` 相同的提交，再把 `HEAD` 指向 `dev`，就表示当前分支在 `dev` 上：

   - ```
                      master
                         │
                         ▼
     ┌───┐    ┌───┐    ┌───┐
     │   │───▶│   │───▶│   │
     └───┘    └───┘    └───┘
                         ▲
                         │
                        dev
                         ▲
                         │
                       HEAD
     ```

2. 工作区修改提交

   - 从现在开始，对工作区的修改和提交就是针对 `dev` 分支了，比如新提交一次后，`dev` 指针往前移动一步，而 `master` 指针不变：

   - ```
                      master
                         │
                         ▼
     ┌───┐    ┌───┐    ┌───┐    ┌───┐
     │   │───▶│   │───▶│   │───▶│   │
     └───┘    └───┘    └───┘    └───┘
                                  ▲
                                  │
                                 dev
                                  ▲
                                  │
                                HEAD
     ```

3. 合并

   - 就是直接把 `master` 指向 `dev` 的当前提交

   - ```
                                HEAD
                                  │
                                  ▼
                               master
                                  │
                                  ▼
     ┌───┐    ┌───┐    ┌───┐    ┌───┐
     │   │───▶│   │───▶│   │───▶│   │
     └───┘    └───┘    └───┘    └───┘
                                  ▲
                                  │
                                 dev
     ```

4. 删除

   - 删除 `dev` 分支就是把 `dev` 指针给删掉，

   - ```
                                HEAD
                                  │
                                  ▼
                               master
                                  │
                                  ▼
     ┌───┐    ┌───┐    ┌───┐    ┌───┐
     │   │───▶│   │───▶│   │───▶│   │
     └───┘    └───┘    └───┘    └───┘
     ```

#### 7.1.3 命令总结：

Git 鼓励大量使用分支（安全性）：

1. 查看分支：`git branch`

2. 创建分支：`git branch <name>`

3. 切换分支：`git checkout <name>` 或者 `git switch <name>`

4. 创建+切换分支：`git checkout -b <name>` 或者 `git switch -c <name>`

5. 合并某分支到当前分支：`git merge <name>`

6. 删除分支：`git branch -d <name>`

###### **注释：**

1. 4 == 2+3（-b 即 branch）（-c 即 creative）

2. `Fast-forward` 信息，Git 告诉我们，这次合并是“快进模式”，也就是直接把 `master` 指向 `dev` 的当前提交，所以合并速度非常快。

   当然，也不是每次合并都能 `Fast-forward`，我们后面会讲其他方式的合并。

3. 切换分支使用 `git checkout <branch>`，而前面讲过的撤销修改则是 `git checkout -- <file>`，同一个命令，有两种作用，有点令人迷惑，实际上，切换分支这个动作，用 `switch` 更科学。

### 7.2 解决冲突

[git merge 命令应用的三种情景_use "git add ..." to mark resolution-CSDN 博客](https://blog.csdn.net/mocas_wang/article/details/106950416)

当 Git 无法自动合并分支时，就必须首先解决冲突。解决冲突后，再提交，合并完成。

解决冲突就是把 Git 合并失败的文件手动编辑为我们希望的内容，再提交。

用 `git log --graph` 命令可以看到分支合并图。

eg：git log --graph --pretty = oneline --abbrev-commit

### 7.3 分支管理策略

```plain
$ git merge --no-ff -m "merge with no-ff" dev
Merge made by the 'recursive' strategy.
 readme.txt | 1 +
 1 file changed, 1 insertion(+)
```



因为本次合并要创建一个新的commit，所以加

### 7.4 Bug分支策略

在实际开发中，我们应该按照几个基本原则进行分支管理：

首先，`master`分支应该是非常稳定的，也就是仅用来发布新版本，平时不能在上面干活；

那在哪干活呢？干活都在`dev`分支上，也就是说，`dev`分支是不稳定的，到某个时候，比如1.0版本发布时，再把`dev`分支合并到`master`上，在`master`分支发布1.0版本；

你和你的小伙伴们每个人都在`dev`分支上干活，每个人都有自己的分支，时不时地往`dev`分支上合并就可以了。

所以，团队合作的分支看起来就像这样：Git分支十分强大，在团队开发中应该充分应用。

![git-br-policy](https://liaoxuefeng.com/books/git/branch/policy/branches.png)

合并分支时，加上`--no-ff`(no fast forward禁用快进)参数就可以用普通模式合并，合并后的历史有分支，能看出来曾经做过合并，而`fast forward`合并就看不出来曾经做过合并。也就是保留了两个父提交，在线性log表(只代表提交顺序，在--graph参数下，文字顺序不代表提交顺序)中可以有两个分支名字标识，这样就可以看出谁和谁合并，

解释：通常，合并分支时，如果可能，Git会用Fast forward模式，但这种模式下，删除分支后，会丢掉分支信息。如果要强制禁用Fast forward模式，Git就会在merge时生成一个新的commit，这样，从分支历史上就可以看出分支信息Bug分支

而是工作只进行到一半，还没法提交，预计完成还需1天时间。但是，必须在两个小时内修复该bug，怎么办？

幸好，Git还提供了一个`stash`功能，可以把当前工作现场“储藏”起来，等以后恢复现场后继续工作：

实践经验：不能在没有保存文件的情况下git add乃至git stash的，否则会冲突覆盖

修复bug时，我们会通过创建新的bug分支进行修复，然后合并，最后删除；

当手头工作没有完成时，先把工作现场git stash一下，然后去修复bug，修复后，再git stash pop，回到工作现场；

在master分支上修复的bug，想要合并到当前dev分支，可以用git cherry-pick <commit>命令，把bug提交的修改“复制”到当前分支，避免重复劳动。

工作区是干净的，刚才的工作现场存到哪去了？用git stash list命令看看：

工作现场还在，Git把stash内容存在某个地方了，但是需要恢复一下，有两个办法：

一是用git stash apply恢复，但是恢复后，stash内容并不删除，你需要用git stash drop来删除；

另一种方式是用git stash pop，恢复的同时把stash内容也删了：

为了方便操作，Git专门提供了一个`cherry-pick`命令，让我们能复制一个特定的提交到当前分支：

### **小结**

修复bug时，我们会通过创建新的bug分支进行修复，然后合并，最后删除；

当手头工作没有完成时，先把工作现场`git stash`一下，然后去修复bug，修复后，再`git stash pop`，回到工作现场；

在`master`分支上修复的bug，想要合并到当前`dev`分支，可以用`git cherry-pick <commit>`命令，把bug提交的修改“复制”到当前分支，避免重复劳动。

### 7.5 **Feature分支**

> 软件开发中，总有无穷无尽的新的功能要不断添加进来。
>
> 添加一个新功能时，你肯定不希望因为一些实验性质的代码，把主分支搞乱了，所以，每添加一个新功能，最好新建一个feature分支，在上面开发，完成后，合并，最后，删除该feature分支。

```
$ git branch -d feature-vulcan
error: The branch 'feature-vulcan' is not fully merged.
If you are sure you want to delete it, run 'git branch -D feature-vulcan'.
```

git保护机制：分支未合并不可用-d来删除

如果要丢弃一个没有被合并过的分支，可以通过`git branch -D <name>`强行删除。

### **7.6 多人协作**



下图为与远程仓库冲突后的修改、合并、拉取分支拓扑图示

![屏幕截图 2026-12-12 191452.png](<assets/屏幕截图 2026-12-12 191452-1.png>)



1. 本地查看远程库信息：
   - 要查看远程库的信息，用`git remote`：
     ```
     $ git remote
     origin

     ```

   - 或者，用`git remote -v`显示更详细的信息：

     ```
     $ git remote -v
     origin  git@github.com:michaelliao/learngit.git (fetch)
     origin  git@github.com:michaelliao/learngit.git (push)
     ```

   - git remote -vv 查看各分支链接的仓库网址

1. 推送分支
   - git push origin　<branch name>
   - 各类分支
     - `master`分支是主分支，因此要时刻与远程同步；
     - `dev`分支是开发分支，团队所有成员都需要在上面工作，所以也需要与远程同步；
     - bug分支只用于在本地修复bug，就没必要推到远程了，除非老板要看看你每周到底修复了几个bug；
     - feature分支是否推到远程，取决于你是否和你的小伙伴合作在上面开发。
2. 抓取分支
   1. 从抓取到本地的旧分支中创建的branch 无法直接与远程仓库链接，需要手动关联或者临时手动指定分支
      - 手动关联:

        ```
        git branch --set-upstream-to=origin/ dev
        ```
      - 临时指定:

        ```
        git pull <remote> <branch>
        ```
   2. git pull即可,或者git clone \<remote>(只能看到main分支)
   3. exit add commit
   4. git push origin \<branch>
3. 冲突解决
   1. git pull
   2. 同分支管理中的冲突解决
   3. git origin push \<branch>

因此，多人协作的工作模式通常是这样：

1. 首先，可以尝试用`git push origin <branch-name>`推送自己的修改；
2. 如果推送失败，则因为远程分支比你的本地更新，需要先用`git pull`试图合并；
3. 如果合并有冲突，则解决冲突，并在本地提交；
4. 没有冲突或者解决掉冲突后，再用`git push origin <branch-name>`推送就能成功！

如果`git pull`提示`no tracking information`，则说明本地分支和远程分支的链接关系没有创建，用命令`git branch --set-upstream-to <branch-name> origin/<branch-name>`。

这就是多人协作的工作模式，一旦熟悉了，就非常简单。

#### **小结**

- 查看远程库信息，使用`git remote -v`；
- 本地新建的分支如果不推送到远程，对其他人就是不可见的；
- 从本地推送分支，使用`git push origin branch-name`，如果推送失败，先用`git pull`抓取远程的新提交；
- 在本地创建和远程分支对应的分支，使用`git checkout -b branch-name origin/branch-name`，本地和远程分支的名称最好一致；
- 建立本地分支和远程分支的关联，使用`git branch --set-upstream branch-name origin/branch-name`
- 从远程抓取分支，使用`git pull`，如果有冲突，要先处理冲突。

### 7.7 Rebase

- rebase操作可以把本地未push的分叉提交历史整理成直线；
- rebase的目的是使得我们在查看历史提交的变化时更容易，因为分叉的提交需要三方对比。
- <https://chat.deepseek.com/share/erhd8jrxjugr3qynty>

## 8.标签管理

发布一个版本时，我们通常先在版本库中打一个标签（tag），这样，就唯一确定了打标签时刻的版本。将来无论什么时候，取某个标签的版本，就是把那个打标签的时刻的历史版本取出来。所以，标签也是版本库的一个快照。

Git的标签虽然是版本库的快照，但其实它就是指向某个commit的指针（跟分支很像对不对？但是分支可以移动，标签不能移动），所以，创建和删除标签都是瞬间完成的。

tag就是一个让人容易记住的有意义的名字，它跟某个commit绑在一起。

### 8.1 创建标签

注意

标签总是和某个commit挂钩。如果这个commit既出现在master分支，又出现在dev分支，那么在这两个分支上都可以看到这个标签。

- 命令`git tag <tagname>`用于新建一个标签，默认为`HEAD`，也可以指定一个commit id

  (后面直接最后面空格加一个commit id即可)；
- 命令`git tag -a <tagname> -m "blablabla..."`可以指定标签信息；
- 命令`git tag`可以查看所有标签。
- 用命令`git show <tagname>`可以看到说明文字：

### 8.2 操作标签

因为创建的标签都只存储在本地，不会自动推送到远程。所以，打错的标签可以在本地安全删除。但也导致了推送远程时tag删除不会被推送

> 从 Git 1.7.0 起，支持更直观的语法：
>
> ```
> 删除远程标签（推荐）
> git push origin --delete v0.9
> 或者（等效）
> git push origin :v0.9
> ```
>
> 注意：这只会删除远程标签！ 本地标签依然存在！ 如果你想同时删除本地标签，需要额外执行：
>
> ```
> 先删除远程标签
> git push origin --delete v0.9
> 再删除本地标签
> git tag -d v0.9
> ```
>
> 为什么标签路径是 refs/tags/v0.9？ 在 Git 内部，所有引用（分支、标签等）都存储在 refs/ 命名空间下： 分支：refs/heads/main 标签：refs/tags/v0.9 远程跟踪分支：refs/remotes/origin/main 所以 :refs/tags/v0.9 是标签的完整引用路径，但日常使用中通常可以简写为 :v0.9
>
> 可以使用`git push origin -d tagName`
>
> 也可以 `git push origin -d tag tagName`
>
> 但是如果远程分支名和标签名重名,那么
>
> 第一种就会报一个错误,第二种可以指定
>
> 删除标签,

- 命令`git push origin <tagname>`可以推送一个本地标签；
- 命令`git push origin --tags`可以推送全部未推送过的本地标签；
- 命令`git tag -d <tagname>`可以删除一个本地标签；
- 命令`git push origin :refs/tags/<tagname>`可以删除一个远程标签。

## 9.使**用GitHub**

- 在GitHub上，可以任意Fork开源仓库；
- 自己拥有Fork后的仓库的读写权限；
- 可以推送pull request给官方仓库来贡献代码。

```
┌─ GitHub ────────────────────────────────────┐
│                                             │
│ ┌─────────────────┐     ┌─────────────────┐ │
│ │ twbs/bootstrap  │────▶│  my/bootstrap   │ │
│ └─────────────────┘     └─────────────────┘ │
│                                  ▲          │
└──────────────────────────────────┼──────────┘
                                   ▼
                          ┌─────────────────┐
                          │ local/bootstrap │
                          └─────────────────┘
```

## 10. 使用gitee

和GitHub相比，Gitee也提供免费的Git仓库。此外，还集成了代码质量检测、项目演示等功能。对于团队协作开发，Gitee还提供了项目管理、代码托管、文档管理的服务，5人以下小团队免费。

未进行，待后续

## 11.自定义git

### **11.1 忽略特殊文件**

#### 11.1.1编写规则：

##### 1. 被忽略后强制添加

```
$ git add -f App.class
```

##### 2. 规则错误检查`git check-ignore`：

```
$ git check-ignore -v App.class
.gitignore:3:*.class	App.class

```

##### 3. 除规则的例外：

把指定文件排除在`.gitignore`规则外的写法就是`!`+文件名，所以，只需把例外文件添加进去即可。

```
# 排除所有.开头的隐藏文件:
.*
# 排除所有.class文件:
*.class

# 不排除.gitignore和App.class:
!.gitignore
!App.class
```

#### 11.1.2 作用域

放Git仓库根目录下，但其实一个Git仓库也可以有多个`.gitignore`文件，`.gitignore`文件放在哪个目录下，就对哪个目录（包括子目录）起作用。

#### 11.1.3 备注：

忽略某些文件时，需要编写`.gitignore`；

可以通过[GitIgnore Online Generator](https://gitignore.puppylab.org/)在线生成`.gitignore`文件并直接下载。

检验`.gitignore`的标准是`git status`命令是不是说`working directory clean`。

`.gitignore`文件本身要放到版本库里，并且可以对`.gitignore`做版本管理！

### 11\.2 配置别名

别名（alias）配置总结

```
$ git config --global alias.st status
$ git config --global alias.co checkout
$ git config --global alias.ci commit
$ git config --global alias.br branch
$ git config --global alias.unstage 'reset HEAD'
$ git reset HEAD test.py
git config --global alias.lg "log --color --graph --pretty=format:'%Cred%h%Creset -%C(yellow)%d%Creset %s %Cgreen(%ad, %cr) %C(bold blue)<%an>%Creset' --abbrev-commit --date=format:'%y-%m-%d %H:%M:%S'"
# 追加改动(git版)
git config --global alias.append '!git diff --cached --quiet && echo "nothing to append to last commit." || git commit --amend --no-edit'
# 追加改动(powershell版)（双引号）
git config --global alias.append "!git diff --cached --quiet && echo 'nothing to append to last commit.' || git commit --amend --no-edit"
# git 仓库名中文显示配置：
 git config --global core.quotepath false
```

配置文件

每个仓库的Git配置文件都放在`.git/config`文件中：

当前用户的Git配置文件放在用户主目录下的一个隐藏文件`.gitconfig`中：

配置别名也可以直接修改这个文件，如果改错了，可以删掉文件重新通过命令配置，或者直接删掉配置文件错误的那一行。

### **11.3 搭建Git服务器**

貌似不太可能需要，先留在这里一个链接

#### [搭建Git服务器 - Git教程 - 廖雪峰的官方网站](https://liaoxuefeng.com/books/git/customize/server/index.html)

## 12. 使用SourceTree

以后吧呜呜呜，时间不够且命令行有点好用

[Git - GUI Clients](https://git-scm.com/tools/guis?os=windows)

[使用SourceTree - Git教程 - 廖雪峰的官方网站](https://liaoxuefeng.com/books/git/gui/index.html)










