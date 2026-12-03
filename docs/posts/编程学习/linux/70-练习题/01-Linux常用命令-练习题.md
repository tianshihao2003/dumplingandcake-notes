---
tags: [练习题, Linux]
type: 练习题
主题: Linux
模块: 01
知识点: [KP-01, KP-02, KP-03, KP-04, KP-05, KP-06, KP-07]
难度: 基础+应用+分析
date: 2026-12-02
状态: 待做
cover: false
title: "01-Linux常用命令-练习题"
---

# Linux 常用命令 练习题

> 共 10 题：选择 2、思维 2、实践 6，全部在 FinalShell 连接的虚拟机上做。
> 实践题统一在 `~/linux-lab` 里操作；删除、覆盖只碰这个目录和 `/tmp` 下自己建的目录。
> 命令权限不足时前面加 `sudo`。参考答案在 `参考答案/01-Linux常用命令-参考答案.md`，做完再看。

> [!tip] 遇到不会的，在这里问
> 卡在概念、命令或报错上，不用硬做：直接回到生成这份练习的对话框，带上题号问（如「Q03 为什么……」）。
> 我会边答边记进 `待整理卡点.md`；你说「整理卡点本」时，再把它们整理成正式卡点写进 `学习笔记/编程学习/linux/10-卡点本/`。

## 0. 覆盖表

| 题号 | 类型 | 知识点 | 难度 | 考查能力 |
|---|---|---|---|---|
| Q01 | 选择 | KP-02 | T2 | `>` 与 `>>` 的输出预测 |
| Q02 | 实践 | KP-01 | T2 | 目录创建与路径切换 |
| Q03 | 选择 | KP-03 | T2 | `mv` 的目标是目录还是文件 |
| Q04 | 实践 | KP-02 | T2 | 写入、分页与动态查看 |
| Q05 | 思维 | KP-07 | T3 | 分层排查网页访问失败 |
| Q06 | 实践 | KP-03 | T2 | 递归复制、改名移动、删除 |
| Q07 | 实践 | KP-04 | T2 | 打包、压缩、解包、解压 |
| Q08 | 思维 | KP-06 | T3 | `find` + `grep` 组合定位 |
| Q09 | 实践 | KP-05 | T2 | vim 三种模式与常用操作 |
| Q10 | 实践 | KP-07 | T2 | 进程、服务、防火墙、软件查询 |

知识点编号：KP-01 目录与导航、KP-02 写入与查看、KP-03 复制移动删除、KP-04 打包压缩、KP-05 vim、KP-06 查找与管道、KP-07 进程/服务/防火墙/软件。

<!-- study-loop:q id=Q01 type=mcq kp=KP-02 difficulty=应用 source=01-初识及命令.md -->
### Q01. 依次执行下面三条命令后，`f.txt` 的内容是什么？

```shell
echo "alpha" > f.txt
echo "beta" > f.txt
echo "gamma" >> f.txt
```

- A. 三行：alpha、beta、gamma
- B. 两行：beta、gamma
- C. 一行：gamma
- D. 报错，因为 `f.txt` 已经存在

- [ ] **我的答案**

> 我的选择：
> 理由：

<!-- study-loop:q id=Q02 type=practice kp=KP-01 difficulty=应用 source=01-初识及命令.md -->
### Q02. 建目录、换路径

**任务**

1. 用一条命令在 home 下创建 `linux-lab/practice/2026` 三级目录，父目录不存在也要能建成。
2. 进入 `2026`，确认当前绝对路径。
3. 在 `2026` 下创建空文件 `note.txt`。
4. 查看 `~/linux-lab` 下所有文件（含隐藏文件）的详细信息。
5. 进入 `/etc`，执行 `cd -`，再执行 `cd ..`，记录两次 `pwd` 的结果。

**验收**

- [ ] `linux-lab/practice/2026` 三层目录存在
- [ ] 能用一条输出证明 `note.txt` 已创建
- [ ] 写清 `cd -` 和 `cd ..` 的区别

- [ ] **我的答案**

```text
（命令 + 关键输出）
```

<!-- study-loop:q id=Q03 type=mcq kp=KP-03 difficulty=应用 source=01-初识及命令.md -->
### Q03. 目录 `backup` 和文件 `backup.txt` 都已存在，`report.txt` 也存在。下面两条命令**分别单独执行**（每次执行前 `report.txt` 都在原位置），哪条说法正确？

- A. `mv report.txt backup/` 把文件放进目录；`mv report.txt backup.txt` 会覆盖 `backup.txt` 的内容
- B. 两条命令都只是复制，`report.txt` 仍在原位置
- C. 第一条会报错，因为 `backup` 不是文件
- D. 第二条会报错，因为目标文件已经存在

- [ ] **我的答案**

> 我的选择：
> 理由：

<!-- study-loop:q id=Q04 type=practice kp=KP-02 difficulty=应用 source=01-初识及命令.md -->
### Q04. 写入、分页、动态查看

**任务**

1. 在 `~/linux-lab` 下创建 `servers.txt`，第一行写入 `web01`。
2. 再追加 `web02`、`web03` 两行，不能覆盖前面的内容。
3. 用 `cat` 带行号查看结果。
4. 生成 `access.log`，至少 20 行且每行不同；再分别查看前 5 行、后 5 行。
5. 用 `more` 打开 `access.log`，把空格、回车、`b`、`q` 各按一次。
6. 开第二个 FinalShell 标签页，用 `tail -f` 盯住 `access.log`；在第一个标签页追加一行，看到新行出现后按 `Ctrl+C` 退出。

**验收**

- [ ] `servers.txt` 恰好三行
- [ ] `cat -n` 输出带行号
- [ ] `head`/`tail` 各输出 5 行
- [ ] 答案里写清 `>` 与 `>>` 的区别
- [ ] `tail -f` 能看到新增行，并能用 `Ctrl+C` 正常退出

- [ ] **我的答案**

```text
（命令 + 关键输出）
```

<!-- study-loop:q id=Q05 type=thinking kp=KP-07 difficulty=分析 source=03-防火墙.md -->
### Q05. 如何排查：浏览器打不开虚拟机上的 Nginx

**背景**：CentOS 7 虚拟机用 FinalShell 连得上，Nginx 按笔记装在 `/usr/local/nginx`。Windows 浏览器访问 `http://<虚拟机IP>` 一直打不开。

**目标**：用尽量少的命令，判断问题出在哪一层：Nginx 进程、端口监听、防火墙、虚拟机网络模式。

**约束**

- 不能重启 Nginx 或其他服务；
- 不能直接关闭防火墙；
- 以笔记里的命令为主；端口监听允许补 `ss -lntp` 或 `netstat -lntp`，网络层允许补 `ip addr`、`ping`。

请按四段回答：

1. 问题理解（目标、现象、可能的层）
2. 方案与步骤（按顺序写命令，以及每步看什么输出）
3. 方法选择与理由（为什么按这个顺序）
4. 验证与边界（怎么确认定位对了）

- [ ] **我的答案**

```text
（四段文字）
```

<!-- study-loop:q id=Q06 type=practice kp=KP-03 difficulty=应用 source=01-初识及命令.md -->
### Q06. 复制、改名、移动、删除

**任务**

1. 把整个 `~/linux-lab` 递归复制到 `/tmp/linux-lab-copy`。
2. 把 `~/linux-lab/practice/2026/note.txt` 改名为 `note.bak`。
3. 把 `note.bak` 移动到 `~/linux-lab/practice/` 下。
4. 创建 `~/linux-lab/tmpdir/a/b`，在里面放两个文件；用 `rm -r` 删除；出现确认时先输入 `n` 取消一次，再重新执行并确认删除。
5. 再建一个测试目录，用 `rm -rf` 直接删除。

**验收**

- [ ] `/tmp/linux-lab-copy` 存在，原 `linux-lab` 还在
- [ ] 改名、移动后，原位置不再有旧文件名
- [ ] 写清 `rm -r`、`rm -rf`、`rm -f` 的区别，以及 `rm -f` 能否删目录
- [ ] 全程没有删除 `~/linux-lab` 以外的路径

- [ ] **我的答案**

```text
（命令 + 关键输出）
```

<!-- study-loop:q id=Q07 type=practice kp=KP-04 difficulty=应用 source=01-初识及命令.md -->
### Q07. 打包与压缩

**任务**

1. 进入 `~/linux-lab`，把 `practice` 目录打包成 `practice.tar`（不压缩）。
2. 再打包并压缩成 `practice.tar.gz`。
3. 创建 `unpack-tar`，把 `practice.tar` 解包进去。
4. 创建 `unpack-gz`，把 `practice.tar.gz` 解压进去。
5. 用 `ls -l` 比较两个包的大小。

**验收**

- [ ] 四个产物（两个包、两个解包目录）都存在
- [ ] 解包目录里能再看到 `practice/2026`
- [ ] 写清 `-c`、`-x`、`-z`、`-v`、`-f` 各自的含义
- [ ] 能说明 `.tar` 与 `.tar.gz` 的区别

- [ ] **我的答案**

```text
（命令 + 关键输出）
```

<!-- study-loop:q id=Q08 type=thinking kp=KP-06 difficulty=分析 source=01-初识及命令.md -->
### Q08. 如何定位：不确定路径、不确定大小写的文本

**背景**：`~/linux-lab` 下有多层子目录，散落着 `.txt` 和 `.log`。需要找出哪个 `.txt` 文件里出现了 `hello`（大小写不确定），并看到该行及其后 3 行。

**目标**：给出两条核心命令：一条找文件，一条显示带行号和相关上下文的匹配行。

**约束**

- 不知道文件在哪个子目录；
- 不能修改文件；
- 不能靠 vim 逐个打开翻。

请按四段回答：

1. 问题理解
2. 方案与步骤
3. 方法选择与理由（`find` 和 `grep` 各负责什么）
4. 验证与边界（文件很多、路径带空格时怎么办）

- [ ] **我的答案**

```text
（四段文字）
```

<!-- study-loop:q id=Q09 type=practice kp=KP-05 difficulty=应用 source=01-初识及命令.md -->
### Q09. vim 三种模式

**任务**

1. 用 vim 新建 `~/linux-lab/vim-lab.txt`，分别用 `i`、`a`、`o` 进入插入模式，写入三行内容。
2. 在命令模式下用 `gg` 跳到第一行、`G` 跳到最后一行；用 `dd` 删一行，再用 `u` 撤销。
3. 用 `:set nu` 显示行号，用 `:set nonu` 关闭。
4. 用 `:wq` 保存退出，重新打开确认内容。
5. 再随便改一处，用 `:q!` 退出，确认文件内容没有变化。

**验收**

- [ ] 最终文件内容与预期一致
- [ ] 能说明命令模式、插入模式、底行模式之间怎么切换
- [ ] 能说明 `:wq` 与 `:q!` 的区别

- [ ] **我的答案**

```text
（关键命令 + 最终 cat 输出）
```

<!-- study-loop:q id=Q10 type=practice kp=KP-07 difficulty=应用 source=03-防火墙.md -->
### Q10. 进程、服务、防火墙、软件查询

**任务**（只读，不要改防火墙规则）

1. 用 `ps -ef | grep nginx` 查看 Nginx 进程，并说明输出里为什么会多出一条 `grep`。
2. 查看防火墙状态：`systemctl status firewalld` 或 `firewall-cmd --state`。
3. 查看当前已开放的端口。
4. 查询系统里名称带 `mysql` 的已安装软件。
5. 用 `systemctl status sshd`（或 `mysqld`）查看服务状态，并说明 `active (running)` 与 `enabled` 的区别。

**验收**

- [ ] 五条命令都有输出
- [ ] 能指出 `ps` 输出里 PID、CMD 列的位置
- [ ] 能说明「暂时关闭防火墙」和「永久关闭防火墙」的命令差异
- [ ] 没有修改防火墙规则

- [ ] **我的答案**

```text
（命令 + 关键输出）
```
