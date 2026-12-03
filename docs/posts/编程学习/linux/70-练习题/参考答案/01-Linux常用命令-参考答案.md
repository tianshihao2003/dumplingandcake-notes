---
tags: [参考答案, Linux]
type: 参考答案
主题: Linux
模块: 01
对应练习: "[[01-Linux常用命令-练习题]]"
date: 2026-12-02
cover: false
title: "01-Linux常用命令-参考答案"
---

# Linux 常用命令 参考答案

> 与 `01-Linux常用命令-练习题.md` 按题号一一对应。
> 命令在 CentOS 7 上验证思路，路径、输出以你机器上的实际结果为准。

## Q01

**答案：B**

`>` 是覆盖写：第二条命令把第一条写进去的 `alpha` 清掉，文件只剩 `beta`。`>>` 是追加写，所以第三条把 `gamma` 加到后面。最终两行：`beta`、`gamma`。

**干扰项诊断**

- A：把 `>` 当成追加，忽略了覆盖。
- C：把 `>>` 当成覆盖，忽略了追加。
- D：`>` 对已存在的文件会直接截断重写，不会报错。

**评分点**：选 B 且理由提到「`>` 截断、`>>` 追加」得 1 分。

## Q02

**参考命令**

```shell
mkdir -p ~/linux-lab/practice/2026
cd ~/linux-lab/practice/2026
pwd
touch note.txt
ls -al ~/linux-lab
cd /etc
pwd          # /etc
cd -
pwd          # 回到 ~/linux-lab/practice/2026
cd ..
pwd          # ~/linux-lab/practice
```

**关键点**

- `-p` 让中间不存在的父目录一起建出来；不加 `-p` 建三层会报错。
- `pwd` 输出的是绝对路径，能直接证明当前所在位置。
- `cd -` 回到上一次所在目录（`OLDPWD`），并打印目标路径；`cd ..` 只退到父目录。两者只有在「上一次目录正好是父目录」时才等价。
- `ls -al` 里的 `-a` 才包含 `.`、`..` 和隐藏文件；`-l` 是详细信息。

**验收对照**

- `mkdir -p` 一次建成功；`ls -al ~/linux-lab` 能看到 `practice`。
- `touch` 后 `note.txt` 大小为 0。
- 能说清 `cd -` 依赖历史目录，`cd ..` 只看目录层级。

**常见错误**

- 写成 `mkdir ~/linux-lab/practice/2026`，父目录不存在时报 `No such file or directory`。
- 把 `cd -` 解释成「返回上级」，这是 `cd ..` 的行为。

**评分点**：可运行 1 + 验收 2 + 输出证据 1，共 4 分。

## Q03

**答案：A**

`mv` 的第二个参数如果是已存在的目录，就把源移动进这个目录；否则按「改名」处理。目标文件已存在时，改名会直接覆盖它。

**干扰项诊断**

- B：把 `mv` 和 `cp` 搞混，`mv` 移动后原位置不再保留。
- C：`mv` 的目标可以是目录，这正是「移动到目录里」的用法。
- D：`mv` 默认覆盖已存在文件，不会因为目标存在就报错（除非权限不足等）。

**评分点**：选 A 且理由提到「目标是已存在目录 → 移动进去；否则改名/覆盖」得 1 分。

## Q04

**参考命令**

```shell
cd ~/linux-lab
echo "web01" > servers.txt
echo "web02" >> servers.txt
echo "web03" >> servers.txt
cat -n servers.txt

# 生成 20 行；for 循环是扩展写法，笔记里没有，用 vim 手写也可以
for i in $(seq 1 20); do echo "line $i" >> access.log; done

head -5 access.log
tail -5 access.log
more access.log       # 空格翻屏、回车翻行、b 回翻、q 退出
tail -f access.log    # 另开一个标签页：echo "line 21" >> access.log，看到新行后 Ctrl+C
```

**关键点**

- `>` 覆盖、`>>` 追加；第 2、3 步必须用 `>>`，否则只剩最后一行。
- `cat -n` 从 1 开始给所有输出行编号。
- `more` 是分页阅读，`q` 或 `Ctrl+C` 退出。
- `tail -f` 会一直占用当前终端，必须用 `Ctrl+C` 结束；这正好对应笔记里「动态读日志」的用法。

**验收对照**

- `cat -n servers.txt` 三行编号 1–3。
- `head -5`、`tail -5` 各 5 行；`access.log` 不足 5 行说明没生成够。
- `tail -f` 期间追加的新行能立刻显示。

**常见错误**

- 第 2、3 步误用 `>`，最后只剩 `web03`。
- `tail -f` 之后直接关窗口，不按 `Ctrl+C`，进程可能留在后台。

**评分点**：可运行 1 + 验收 2 + 输出证据 1，共 4 分。

## Q05

**参考思路（四段）**

1. **问题理解**：FinalShell 能连上说明 SSH 和虚拟机网络基本通；浏览器打不开要按「Nginx 进程 → 端口监听 → 防火墙 → 虚拟机网络模式」从内到外分层排查。
2. **方案与步骤**
   - `ps -ef | grep nginx`：看有没有 master/worker 进程。没有 → 问题在进程层（没启动或启动失败）。
   - `ss -lntp | grep :80`（或 `netstat -lntp`）：看 80 端口是否 `LISTEN`，进程是不是 nginx。没有 → 没监听，或配置里端口不是 80。
   - `firewall-cmd --state`、`firewall-cmd --zone=public --list-ports`：看防火墙是否开启、80/tcp 是否在开放列表。没开放 → 防火墙层。
   - 前三层都正常，再看虚拟机网络：`ip addr` 确认 IP，Windows 侧 `ping <虚拟机IP>`；NAT/桥接模式不同，宿主能否直连也不同。
3. **方法选择与理由**：从内到外，每层都有明确判据（进程在不在、端口听不听、规则放不放、网络通不通），可以一次排除一层；先关防火墙会掩盖真正原因，也违反约束。
4. **验证与边界**：在虚拟机内先 `curl -I http://127.0.0.1`。本机 curl 通、Windows 不通 → 问题在防火墙或网络层；本机 curl 也不通 → 问题在 Nginx 或端口层。修复后再从 Windows 浏览器访问确认。边界：如果 80 被其他进程占用，`ss` 能看到占用者，不能只盯着 nginx。

**评分点（8 分）**

- 问题理解 2：点出分层、现象与 SSH 可用的事实。
- 方案与步骤 3：命令顺序合理，每步有判据。
- 方法理由 2：解释为什么从内到外、为什么不直接关防火墙。
- 验证与边界 1：有本机 curl 对照或端口占用等边界。

**常见错误**

- 一上来就 `systemctl stop firewalld`，跳过了进程和端口。
- 只执行 `ps -ef | grep nginx` 就下结论。
- 把「FinalShell 连得上」当成「80 端口一定通」。

## Q06

**参考命令**

```shell
cp -r ~/linux-lab /tmp/linux-lab-copy
mv ~/linux-lab/practice/2026/note.txt ~/linux-lab/practice/2026/note.bak
mv ~/linux-lab/practice/2026/note.bak ~/linux-lab/practice/
mkdir -p ~/linux-lab/tmpdir/a/b
touch ~/linux-lab/tmpdir/a/b/1.txt ~/linux-lab/tmpdir/a/b/2.txt
rm -r ~/linux-lab/tmpdir          # 确认时先输 n 取消一次，再执行并输 y
rm -rf ~/linux-lab/tmpdir2        # 先建好再删
```

**关键点**

- 复制目录必须 `cp -r`；不加 `-r` 会提示 `omitting directory`。
- `mv` 第二参数是已存在目录 → 移进去；是文件名 → 改名。
- `rm -r` 递归删除，会逐项确认；`rm -rf` 递归且不确认；`rm -f` 只对文件生效，对目录会报 `Is a directory`。
- 删除前先 `pwd` 确认位置，路径写全，避免在错误目录执行 `rm -rf`。

**验收对照**

- `/tmp/linux-lab-copy` 存在且 `~/linux-lab` 仍在。
- `note.txt` 改名后原路径不存在；`note.bak` 出现在 `practice/` 下。
- `rm -f` 对目录的报错能复现并解释。

**常见错误**

- 把 `rm -rf` 用在 `~` 或 `/` 这类路径上；本题只允许在 `~/linux-lab` 和 `/tmp` 的自建目录操作。
- 以为 `rm -f` 可以删目录。

**评分点**：可运行 1 + 验收 2 + 输出证据 1，共 4 分。

## Q07

**参考命令**

```shell
cd ~/linux-lab
tar -cvf practice.tar practice
tar -zcvf practice.tar.gz practice

mkdir -p unpack-tar unpack-gz
tar -xvf practice.tar -C unpack-tar
tar -zxvf practice.tar.gz -C unpack-gz

ls -l practice.tar practice.tar.gz
ls -R unpack-tar
```

**关键点**

- `-c` 创建包、`-x` 还原、`-z` 走 gzip、`-v` 显示过程、`-f` 指定包文件名。
- `.tar` 只打包不压缩；`.tar.gz` 打包后再 gzip 压缩，通常明显更小。
- `-C` 指定解压目标目录，目录要事先存在。
- 解包后用 `ls -R` 看层级，确认 `practice/2026` 还原完整。

**验收对照**

- 两个包、两个解包目录都存在。
- `unpack-tar/practice/2026` 和 `unpack-gz/practice/2026` 都能看到。
- `practice.tar.gz` 小于 `practice.tar`。

**常见错误**

- 打包时漏写 `-f` 或包名，tar 会去读标准输入。
- `-C` 后面的目录不存在，报 `Cannot open`。
- 把 `-c` 和 `-x` 同时写进去导致行为混乱。

**评分点**：可运行 1 + 验收 2 + 输出证据 1，共 4 分。

## Q08

**参考思路（四段）**

1. **问题理解**：输入是一个不确定层级的目录树；输出是「哪个 `.txt` 命中」以及「命中行 + 后 3 行」。边界是大小写不定、路径可能有空格。
2. **方案与步骤**
   - 先找文件：`cd ~/linux-lab`，`find . -name "*.txt"`。
   - 再查内容：对找到的文件执行 `grep -in -A3 "hello" 文件名`。`-i` 忽略大小写，`-n` 显示行号，`-A3` 输出命中行之后 3 行。
3. **方法选择与理由**：`find` 负责「按路径/名字找文件」，`grep` 负责「在文件内容里找文本」，职责分开；先缩小文件范围再搜内容，比直接全目录递归更快、也更容易看懂。
4. **验证与边界**：先 `grep -in "hello"` 确认命中，再加上 `-A3` 看上下文；文件多时可以先用 `find ... -name "*.txt"` 逐个确认。路径带空格时给变量加引号；要一次搜多个文件，可用 `find . -name "*.txt" -exec grep -in -A3 "hello" {} +`（扩展写法）。

**评分点（8 分）**

- 问题理解 2：说清输入、输出、大小写与路径边界。
- 方案与步骤 3：`find` + `grep` 两条命令正确，选项齐全。
- 方法理由 2：讲清两者分工，先缩小范围。
- 验证与边界 1：提到路径空格、多文件或先验证再扩展。

**常见错误**

- 用 `grep -r hello .` 代替 `find`，但笔记里没讲 `-r`，且会把 `.log` 也算进来。
- 只写 `grep hello`，漏掉 `-i`、`-n`、`-A3`。
- 把 `-A3` 理解成「前 3 行」，那是 `-B3`。

## Q09

**参考步骤**

```shell
vim ~/linux-lab/vim-lab.txt
```

1. 进入后默认是命令模式；按 `i` 在光标前插入、`a` 在光标后插入、`o` 在下一行插入，各写一行。
2. 按 `Esc` 回命令模式；`gg` 到第一行，`G` 到最后一行。
3. 光标停在某行按 `dd` 删除整行；按 `u` 撤销。
4. 输入 `:set nu` 显示行号，`:set nonu` 关闭。
5. `:wq` 保存退出；再 `cat ~/linux-lab/vim-lab.txt` 确认。
6. 再 `vim` 打开，改一处，按 `Esc` 后输入 `:q!`，文件应保持上次保存的内容。

**关键点**

- 三种模式：命令模式（默认，按键是操作）、插入模式（打字）、底行模式（`:` 开头执行命令）。
- `Esc` 从插入/底行回到命令模式；`i`/`a`/`o` 从命令模式进插入模式；`:` 从命令模式进底行模式。
- `:wq` 保存并退出；`:q!` 丢弃本次修改强制退出。
- `dd` 删的是整行，不是字符；`u` 只撤销一步操作。

**验收对照**

- 最终 `cat` 输出与第 1 步写的三行一致（减去被 `dd` 删掉的那行）。
- 能演示 `:set nu` 前后行号变化。
- `:q!` 后文件内容没有变化。

**常见错误**

- 在命令模式直接打字，结果触发 `dd`、`x` 等误操作。
- 改完直接关窗口，没保存。
- 把 `:q!` 当成「保存退出」。

**评分点**：可运行 1 + 验收 2 + 输出证据 1，共 4 分。

## Q10

**参考命令**

```shell
ps -ef | grep nginx
systemctl status firewalld
firewall-cmd --state
firewall-cmd --zone=public --list-ports
rpm -qa | grep -i mysql
systemctl status sshd
```

**关键点**

- `ps -ef | grep nginx` 会多出一条 `grep nginx`，因为管道同时启动了 `grep` 进程，而它的命令行里正好包含 `nginx`。想排除可以写 `ps -ef | grep [n]ginx` 或直接用 `pgrep nginx`（扩展）。
- `ps -ef` 的列：`UID PID PPID C STIME TTY TIME CMD`；PID 是进程号，CMD 是启动命令。
- `firewall-cmd --state` 只报运行状态；`--list-ports` 看开放了哪些端口（要带 `--zone=public`）。
- `rpm -qa` 列出所有已安装软件，配合 `grep` 过滤。
- `systemctl status` 输出里 `Active: active (running)` 表示当前在跑；`Loaded: ...; enabled` 表示开机自启。二者是两件事：可以正在跑但未设自启，也可以设了自启但当前没跑。
- 暂时关闭：`systemctl stop firewalld`；永久关闭：`systemctl disable firewalld`（禁开机自启）。要彻底关掉通常两条都执行。

**验收对照**

- 五条命令都有输出；`ps` 里能指出 PID 和 CMD 两列。
- 能解释多出来的 `grep` 行。
- 能区分 running（当前状态）和 enabled（开机自启）。

**常见错误**

- 看到 `grep nginx` 那条就以为 Nginx 在跑。
- 把 `systemctl stop` 当成永久关闭，重启后防火墙又起来了。
- 用 `--list-ports` 时漏掉 `--zone=public`，不同版本可能报错或无输出。

**评分点**：可运行 1 + 验收 2 + 输出证据 1，共 4 分。
