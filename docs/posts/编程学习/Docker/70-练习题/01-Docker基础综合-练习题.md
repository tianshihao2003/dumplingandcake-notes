---
tags: [练习题, Docker, 容器]
type: 练习题
主题: Docker
模块: 01
知识点: [KP-01, KP-02, KP-03, KP-04, KP-05, KP-06]
难度: 基础+应用+分析
date: 2026-12-02
状态: 已批改
cover: false
title: "01-Docker基础综合-练习题"
---

# Docker 基础综合 练习题

> [!info] 做题说明
> 共 12 题：选择 5、思维 5、实践 2。
> 选择题写选项和理由；思维题按四段写；实践题在 FinalShell 连接的虚拟机上跑通后贴命令和输出。
> 参考答案在 `参考答案/01-Docker基础综合-参考答案.md`，做完再看。

> [!tip] 遇到不会的，在这里问
> 卡在概念、命令或报错上，不用硬做：直接回到生成这份练习的对话框，带上题号问（如「Q03 为什么……」）。
> 我会边答边记进 `待整理卡点.md`；你说「整理卡点本」时，再把它们整理成正式卡点写进 `学习笔记/编程学习/Docker/10-卡点本/`。

## 0. 覆盖表

| 题号 | 类型 | 知识点 | 难度 | 考查能力 |
|---|---|---|---|---|
| Q01 | 选择 | KP-04 | T2 | 数据卷与绑定挂载辨析 |
| Q02 | 选择 | KP-01 | T2 | 配置生效流程 |
| Q03 | 选择 | KP-05 | T3 | 镜像层与构建缓存 |
| Q04 | 选择 | KP-06 | T2 | Compose 启动依赖 |
| Q05 | 选择 | KP-03 | T2 | 端口映射行为预测 |
| Q06 | 思维 | KP-02/03 | T3 | 分层故障定位 |
| Q07 | 思维 | KP-04 | T3 | 持久化方案取舍 |
| Q08 | 思维 | KP-05 | T3 | 构建优化与验证 |
| Q09 | 思维 | KP-06 | T3 | 多容器编排设计 |
| Q10 | 思维 | KP-01 | T3 | 网络问题归因 |
| Q11 | 实践 | KP-03/04 | T2 | MySQL 部署与持久化 |
| Q12 | 实践 | KP-05 | T2 | Dockerfile 构建与缓存验证 |

## 一、选择题

<!-- study-loop:q id=Q01 type=mcq kp=KP-04 difficulty=应用 source=03-数据卷.md -->
### Q01. 下面两条启动参数，Docker 会如何解释 `-v` 的冒号左边？

```shell
docker run -d --name a -v mysql:/var/lib/mysql mysql:8.0
docker run -d --name b -v /mysql:/var/lib/mysql mysql:8.0
```

- A. 两条都把 `mysql` 当成宿主机上名为 `mysql` 的目录
- B. 第一条把 `mysql` 当成具名数据卷，第二条把 `/mysql` 当成宿主机绝对路径
- C. 两条都会在 `/var/lib/docker/volumes/mysql/_data` 下建目录
- D. 第一条会报错，因为数据卷必须先 `docker volume create`

- [x] **我的答案** ✅ 2026-12-02

> 我的选择：B
> 理由：第一条是创建数据卷，第二条是挂载本机目录到容器目录

<!-- study-loop:grade q=Q01 attempt=1 date=2026-12-02 grade=通过 score=1/1 -->
> [!success] 批改：Q01 ｜ 通过 ｜ 1/1
> 选 B 正确。`mysql` 不以 `/` 开头，被当作具名数据卷，不存在时自动创建；`/mysql` 是宿主机绝对路径。
> 理由基本对，只差一点：是「自动创建具名数据卷」，不需要先 `docker volume create`。
> **错因分类**：无
> **依据**：`03-数据卷.md`
<!-- /study-loop:grade -->

<!-- study-loop:q id=Q02 type=mcq kp=KP-01 difficulty=应用 source=01-Docker安装.md -->
### Q02. 往 `/etc/docker/daemon.json` 里加了新的 `registry-mirrors` 后，接下来最符合笔记流程的说法是？

- A. 保存文件即生效，下一条 `docker pull` 就会走新镜像源
- B. 只需要 `systemctl daemon-reload`，不用动 Docker 进程
- C. 需要重启 Docker 守护进程，让配置被重新读取
- D. 需要重新 `yum install` 一遍 docker-ce 才会读取新配置

- [x] **我的答案** ✅ 2026-12-02

> 我的选择：我不会
> 理由：没有学过的印象

<!-- study-loop:grade q=Q02 attempt=1 date=2026-12-02 grade=未通过 score=0/1 -->
> [!failure] 批改：Q02 ｜ 未作答 ｜ 0/1
> - 正确答案：C
> - 你写「我不会」，按未作答处理。
> - A 是常见误区：`daemon.json` 只在 dockerd 启动时读取，保存文件不会自动生效。
> - B 只让 systemd 重读单元文件，dockerd 不会重新读配置。
> - **最小修正**：记住三步「改 `daemon.json` → `systemctl restart docker` → `docker info` 看 `Registry Mirrors`」。
> - **错因分类**：概念混淆
> - **依据**：`01-Docker安装.md`
<!-- /study-loop:grade -->

<!-- study-loop:q id=Q03 type=mcq kp=KP-05 difficulty=分析 source=04-自定义镜像.md -->
### Q03. 笔记里的 Python 镜像是「先 COPY `pyproject.toml` → RUN 安装依赖 → 再 COPY `src/`」。这样安排的主要目的是？

- A. 利用镜像层缓存：只改源码时，安装依赖那一层还能复用
- B. Docker 语法要求依赖声明文件必须写在源码之前
- C. 可以减少最终镜像里源码的份数
- D. 避免 `src/` 被 COPY 进镜像两次

- [x] **我的答案** ✅ 2026-12-02

> 我的选择：不会
> 理由：

<!-- study-loop:grade q=Q03 attempt=1 date=2026-12-02 grade=未通过 score=0/1 -->
> [!failure] 批改：Q03 ｜ 未作答 ｜ 0/1
> - 正确答案：A
> - 先拷依赖清单再装依赖，是为了让「安装依赖」这一层在只改源码时仍能命中缓存。
> - B 是误区：Docker 没有强制这个顺序；C/D 与源码的份数无关。
> - **最小修正**：把「改源码不重装依赖」和「镜像层缓存」绑定起来记。
> - **错因分类**：概念混淆
> - **依据**：`04-自定义镜像.md`「镜像结构」
<!-- /study-loop:grade -->

<!-- study-loop:q id=Q04 type=mcq kp=KP-06 difficulty=应用 source=04-自定义镜像.md -->
### Q04. Compose 文件里 `backend` 对 `mysql` 写了 `depends_on` + `condition: service_healthy`，它的实际效果是？

- A. 让 backend 容器启动得更快
- B. 给 backend 配置崩溃后自动重启
- C. 只有在执行 `docker compose down` 时才会用到
- D. 等 mysql 的健康检查通过后，再启动 backend

- [x] **我的答案** ✅ 2026-12-02

> 我的选择：不会
> 理由：

<!-- study-loop:grade q=Q04 attempt=1 date=2026-12-02 grade=未通过 score=0/1 -->
> [!failure] 批改：Q04 ｜ 未作答 ｜ 0/1
> - 正确答案：D
> - `depends_on` 单独只保证启动顺序；`condition: service_healthy` 会等 mysql 健康检查通过再启动 backend。
> - A 反了：等待健康检查只会让启动更慢；B 是 `restart` 策略；C 与 `down` 无关。
> - **最小修正**：分清「启动顺序」和「就绪状态」是两件事。
> - **错因分类**：概念混淆
> - **依据**：`04-自定义镜像.md`「多容器部署」
<!-- /study-loop:grade -->

<!-- study-loop:q id=Q05 type=mcq kp=KP-03 difficulty=应用 source=02-Docker操作.md -->
### Q05. 执行下面这条命令后，从**宿主机**连接这个 MySQL 应该用哪个端口？

```shell
docker run -d --name mysql -p 3307:3306 -e MYSQL_ROOT_PASSWORD=123 mysql:8.0
```

- A. 3306，因为 MySQL 默认端口是 3306
- B. 3307，因为宿主机侧监听的是冒号左边的端口
- C. 3306 和 3307 都能连，Docker 会同时监听两端
- D. 必须先 `docker inspect` 看随机分配的端口才能确定

- [x] **我的答案** ✅ 2026-12-02

> 我的选择：B
> 理由：这是宿主机对容器内端口的映射，宿主机无法直接访问容器内部的端口

<!-- study-loop:grade q=Q05 attempt=1 date=2026-12-02 grade=通过 score=1/1 -->
> [!success] 批改：Q05 ｜ 通过 ｜ 1/1
> 选 B 正确，理由也说到点上了：宿主机侧监听的是冒号左边，容器内才是 3306。
> **错因分类**：无
> **依据**：`02-Docker操作.md`
<!-- /study-loop:grade -->

## 二、思维题

<!-- study-loop:q id=Q06 type=thinking kp=KP-02/03 difficulty=分析 source=02-Docker操作.md -->
### Q06. 如何解决：容器显示运行中，但 Windows 浏览器打不开虚拟机里的服务

**背景**：你用 FinalShell 连到本地虚拟机，执行
`docker run -d --name web -p 80:80 nginx:alpine`，`docker ps` 显示容器 `Up`。
但在 Windows 浏览器访问 `http://<虚拟机IP>:80` 一直转圈，最后超时。

**目标**：在不重装 Docker、不重建容器的前提下定位原因，并让页面能打开；给出每一步的验证命令。

**约束**：只能在 FinalShell 里操作；虚拟机里的防火墙可以调整，但不能长期整台机器裸奔；必须能说清「哪一层出了问题」。

请按四段回答：
1. 问题理解（可能的故障层有哪些）
2. 方案与步骤（从内到外，每步看什么输出）
3. 方法选择与理由（为什么按这个顺序查）
4. 验证与边界（怎么证明修好了，什么情况下这套方法不成立）

- [x] **我的答案** ✅ 2026-12-02

> **1. 问题理解**：防火墙没放行对应的端口或者浏览器有缓存
> **2. 方案与步骤**：使用防火墙关闭指定端口的命令放行80端口，或者就直接关闭防火墙
> **3. 方法选择与理由**：内部没问题只能找二者之间连通的问题和外部显示的问题
> **4. 验证与边界**：关闭防火墙周刷新页面重新访问、清空还缓存之后重新访问

<!-- study-loop:grade q=Q06 attempt=1 date=2026-12-02 grade=C score=4/8 -->
> [!warning] 批改：Q06 ｜ C 待补 ｜ 4/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 1/2 | 你写了「防火墙没放行对应的端口或者浏览器有缓存」，只覆盖两层；漏了容器内服务、端口映射、宿主机监听、VM 网络模式 |
> | 思路与步骤 | 1/3 | 你写「使用防火墙关闭指定端口的命令…或者就直接关闭防火墙」，直接跳到防火墙，没有先证明容器和映射是通的 |
> | 方法选择与理由 | 1/2 | 「内部没问题只能找二者之间连通的问题」——但你没有验证过「内部没问题」，顺序依据不成立 |
> | 边界与验证 | 1/1 | 提到「刷新页面、清缓存」，但没有具体命令和判定标准 |
> **缺口**：`docker ps` 看 `0.0.0.0:80->80/tcp`、`docker exec web wget -qO- 127.0.0.1`、`curl -I 127.0.0.1`、`ss -lntp | grep :80`、`systemctl status firewalld`、`ip addr` 这几步都没出现。
> **最小修正**：按「容器内 → VM 本机 → 防火墙 → Windows 到 VM」从内到外，每层给一条命令和预期输出。
> **错因分类**：流程顺序、验证缺失
> **下一步**：重做 Q06，先写清五层，再写命令。
<!-- /study-loop:grade -->

<!-- study-loop:q id=Q07 type=thinking kp=KP-04 difficulty=分析 source=03-数据卷.md -->
### Q07. 如何解决：MySQL 容器的数据、配置、初始化脚本怎样安排才不怕重建

**背景**：你要在虚拟机里长期跑一个 MySQL 8.0 容器，接受「容器随时可能 `docker rm` 后重建」。
需要：数据不丢；能改 `my.cnf`；第一次建库时自动执行初始化 SQL；以后要迁移到另一台机器。

**目标**：给出一套挂载方案（哪部分用数据卷、哪部分用绑定目录），并说明重建、备份、迁移各自怎么做。

**约束**：配置文件不能打进镜像；初始化 SQL 只能在空库首次启动时执行；不能把数据库密码写进 Compose/Dockerfile。

请按四段回答：
1. 问题理解（三类数据各自的生命周期）
2. 方案与步骤（具体的 `-v` 或 Compose 片段）
3. 方法选择与理由（具名卷 vs 绑定目录各用在哪，为什么）
4. 验证与边界（怎么验证重建后数据还在、迁移是否完整）

- [x] **我的答案** ✅ 2026-12-02

> **1. 问题理解**：初始化在创建容器的时候、配置文件持久使用、另一个我忘了是啥了
> **2. 方案与步骤**：将三类数据放在本地然后挂载本机的这是三个目录到容器内的对应路径，在创建容器的时候挂载
> **3. 方法选择与理由**：然后创建容器的时候就会自动进行初始化和使用自己挂载过去的配置文件了
> **4. 验证与边界**：测试链接数据库和检查配置文件

<!-- study-loop:grade q=Q07 attempt=1 date=2026-12-02 grade=C score=3/8 -->
> [!warning] 批改：Q07 ｜ C 待补 ｜ 3/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 1/2 | 你写了「初始化在创建容器的时候、配置文件持久使用、另一个我忘了是啥了」——三类数据里最关键的「数据」没说出来 |
> | 思路与步骤 | 1/3 | 「将三类数据放在本地然后挂载…」方向对，但没有具体路径、没有密码环境变量、没有备份与迁移 |
> | 方法选择与理由 | 1/2 | 全部用绑定目录，没有比较具名卷；数据目录更适合具名卷 |
> | 边界与验证 | 0/1 | 「测试链接数据库和检查配置文件」无法验证「重建后数据仍在」和「迁移完整」 |
> **缺口**：`-v mysql_data:/var/lib/mysql`（数据）、`./conf:/etc/mysql/conf.d`（配置）、`./init:/docker-entrypoint-initdb.d`（初始化）、`mysqldump` 备份、重建后再 `select` 验证。
> **最小修正**：先把三类数据说全：数据 / 配置 / 初始化脚本。
> **错因分类**：概念混淆
> **下一步**：重做 Q07，按三类各写一条挂载和验证方式。
<!-- /study-loop:grade -->

<!-- study-loop:q id=Q08 type=thinking kp=KP-05 difficulty=分析 source=04-自定义镜像.md -->
### Q08. 如何解决：每次改一行代码就要重装依赖、镜像还 1.2G

**背景**：现有 Dockerfile 大致是：

```dockerfile
FROM python:3.12
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0"]
```

改任何源码，`docker build` 都会重装全部依赖；镜像 1.2G；容器默认以 root 运行。

**目标**：给出改进后的 Dockerfile 要点，并说明每项改动解决什么问题、怎么验证。

**约束**：不能改变应用本身的启动方式和端口；不能引入需要付费的工具；构建过程必须仍然可复现。

请按四段回答：
1. 问题理解（慢和大的原因分别是什么）
2. 方案与步骤（Dockerfile 改动顺序）
3. 方法选择与理由（哪些改动收益最大）
4. 验证与边界（用什么证据证明缓存生效、体积下降）

- [x] **我的答案** ✅ 2026-12-02

> **1. 问题理解**：不会
> **2. 方案与步骤**：
> **3. 方法选择与理由**：
> **4. 验证与边界**：

<!-- study-loop:grade q=Q08 attempt=1 date=2026-12-02 grade=D score=0/8 -->
> [!failure] 批改：Q08 ｜ D 重学 ｜ 0/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 0/2 | 你写「不会」，未作答 |
> | 思路与步骤 | 0/3 | 未覆盖 |
> | 方法选择与理由 | 0/2 | 未覆盖 |
> | 边界与验证 | 0/1 | 未覆盖 |
> **最小修正**：先回答两个原因——`COPY . .` 让源码改动使依赖层失效；完整版基础镜像让体积大。
> **错因分类**：未作答
> **下一步**：回看 `04-自定义镜像.md` 的 Dockerfile 示例，再做一次。
<!-- /study-loop:grade -->

<!-- study-loop:q id=Q09 type=thinking kp=KP-06 difficulty=分析 source=04-自定义镜像.md -->
### Q09. 如何解决：一条命令起停「前端 + 后端 + MySQL」三个服务

**背景**：一个项目包含 nginx 前端、Python 后端、MySQL。现在靠一份写满 `docker run` 的 shell 脚本部署，
改端口、换密码、加服务都要改脚本；而且经常出现后端先起来、连不上数据库。

**目标**：用一份 Compose 文件替代脚本，做到一条命令起、一条命令停，数据库就绪后再起后端，数据不丢。

**约束**：不能改应用代码；三个服务的网络要能互相访问，但只把 80 和 3307 暴露给宿主机；密码不能明文写在 Compose 文件里。

请按四段回答：
1. 问题理解（脚本方式的具体痛点）
2. 方案与步骤（Compose 结构：services / volumes / networks / 依赖）
3. 方法选择与理由（`depends_on`、healthcheck、env_file 各解决什么）
4. 验证与边界（怎么证明顺序正确、数据持久、网络隔离生效）

- [x] **我的答案** ✅ 2026-12-02

> **1. 问题理解**：使用脚本太零散了没有做到统一管理、每次都要执行很多个脚本太麻烦
> **2. 方案与步骤**：创建对应的服务和配置，写进对应文件里
> **3. 方法选择与理由**：一条命令就能启动整个服务
> **4. 验证与边界**：执行一次看是否能正常启动三个服务

<!-- study-loop:grade q=Q09 attempt=1 date=2026-12-02 grade=C score=3/8 -->
> [!warning] 批改：Q09 ｜ C 待补 ｜ 3/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 1/2 | 你写了「脚本太零散了没有做到统一管理、每次都要执行很多个脚本太麻烦」，抓住了维护痛点；漏了「后端先起连不上库」 |
> | 思路与步骤 | 1/3 | 「创建对应的服务和配置，写进对应文件里」——没有 services / volumes / networks / 依赖的具体结构 |
> | 方法选择与理由 | 1/2 | 只写了「一条命令就能启动整个服务」，没提 `depends_on`、healthcheck、env_file 各解决什么 |
> | 边界与验证 | 0/1 | 「看是否能正常启动三个服务」无法证明启动顺序、数据持久、网络隔离 |
> **最小修正**：把三个服务、一个数据卷、一个网络、mysql 的 healthcheck 写成具体结构，再补 `docker compose ps` 验证。
> **错因分类**：表达不清
> **下一步**：重做 Q09，先列 Compose 的四个顶层块。
<!-- /study-loop:grade -->

<!-- study-loop:q id=Q10 type=thinking kp=KP-01 difficulty=分析 source=01-Docker安装.md -->
### Q10. 如何解决：配了镜像加速，`docker pull` 还是一直 timeout

**背景**：你在虚拟机里按笔记配了多个 `registry-mirrors`，但 `docker pull nginx:alpine` 卡很久后报
`TLS handshake timeout` / `i/o timeout`。不清楚是镜像源失效、DNS、虚拟机网络，还是配置根本没加载。

**目标**：用一组命令把原因收敛到一类，并给出恢复方案。

**约束**：不能重装 Docker 作为第一步；不能盲目一条条换镜像源试；必须能证明 daemon 实际用了哪些 mirror。

请按四段回答：
1. 问题理解（可能的原因分类）
2. 方案与步骤（每条命令要看的输出）
3. 方法选择与理由（为什么先验证配置加载，再验证网络）
4. 验证与边界（怎么确认恢复；什么情况需要换源或走代理）

- [x] **我的答案** ✅ 2026-12-02

> **1. 问题理解**：不会
> **2. 方案与步骤**：
> **3. 方法选择与理由**：
> **4. 验证与边界**：

<!-- study-loop:grade q=Q10 attempt=1 date=2026-12-02 grade=D score=0/8 -->
> [!failure] 批改：Q10 ｜ D 重学 ｜ 0/8
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 问题理解 | 0/2 | 你写「不会」，未作答 |
> | 思路与步骤 | 0/3 | 未覆盖 |
> | 方法选择与理由 | 0/2 | 未覆盖 |
> | 边界与验证 | 0/1 | 未覆盖 |
> **最小修正**：先分清四类原因——配置没加载 / 镜像源失效 / DNS / 虚拟机出网；再用 `docker info` 证明配置是否生效。
> **错因分类**：未作答
> **下一步**：回看 `01-Docker安装.md` 的镜像加速一节，再做一次。
<!-- /study-loop:grade -->

## 三、实践题

<!-- study-loop:q id=Q11 type=practice kp=KP-03/04 difficulty=应用 source=03-数据卷.md -->
### Q11. 实现：部署一个「重建不丢数据」的 MySQL 容器

**需求**：

1. 在 FinalShell 连接的虚拟机上，用 `mysql:8.0` 启动容器，容器名 `mysql-lab`，宿主机端口 `3307`。
2. 数据目录 `/var/lib/mysql` 必须持久化（自行选择具名数据卷或绑定目录）。
3. 准备一个 `init.sql`，在空库首次启动时自动建库 `lab`、建表 `t`、插入一行数据。
4. 设置时区为 `Asia/Shanghai`，root 密码通过环境变量传入，不写进任何文件。
5. 从 Windows 侧的客户端或 FinalShell 隧道连上 `3307`，能查到这行数据。
6. `docker rm -f mysql-lab` 后，用**同样的数据挂载**重新跑一次，数据仍在。

**验收标准**：

- [x] `docker ps` 里能看到 `0.0.0.0:3307->3306/tcp` ✅ 2026-12-02
- [x] 初始化 SQL 生效，`select` 能查到预置的那一行 ✅ 2026-12-02
- [x] `docker volume ls`（或宿主机目录 `ls`）能看到持久化位置 ✅ 2026-12-02
- [x] 删除容器重建后，数据没有丢失 ✅ 2026-12-02
- [x] 能说明为什么初始化脚本第二次启动没有再执行 ✅ 2026-12-02

**运行方式**：全部在虚拟机 shell 里执行；Windows 侧用数据库客户端连 `虚拟机IP:3307`。

**输出证据**：粘贴关键命令与输出（至少覆盖「首次启动」「查询」「删容器」「重建后再查询」四个环节）。

- [x] **我的答案** ✅ 2026-12-02

```shell
# 把本地执行的命令贴进来
[root@heima init]# docker run -d --name mysql-lab -p 3307:3306 -e TZ=Asia/Shanghai -e MYSQL_ROOT_PASSWORD=123456 -v /opt/mysql-lab/data:/var/lib/mysql -v /opt/mysql-lab/init:/docker-entrypoint-initdb.d mysql:8.0
2526dcef764523219b453a89b9f8ca2326fb544aba3bf47347c014d6ad676b35
[root@heima init]# docker exec -it mysql-lab mysql -uroot -p123456
mysql: [Warning] Using a password on the command line interface can be insecure.
Welcome to the MySQL monitor.  Commands end with ; or \g.
Your MySQL connection id is 8
Server version: 8.0.46 MySQL Community Server - GPL

Copyright (c) 2000, 2026, Oracle and/or its affiliates.

Oracle is a registered trademark of Oracle Corporation and/or its
affiliates. Other names may be trademarks of their respective
owners.

Type 'help;' or '\h' for help. Type '\c' to clear the current input statement.

mysql> USE lab;
Reading table information for completion of table and column names
You can turn off this feature to get a quicker startup with -A

Database changed
mysql> SELECT * FROM t;
+----+--------------------+
| id | msg                |
+----+--------------------+
|  1 | lab init test data |
+----+--------------------+
1 row in set (0.00 sec)

mysql> exit
Bye
[root@heima init]# docker volume ls
DRIVER    VOLUME NAME
local     4d9089399f0950ab3f01629a8ae443d7bd31500898620a2b0b0c84d51d492bc7
local     4f157162360da18854f4a207ed512175cd3d0067a90ff74ff6712a134d23c2d0
[root@heima init]# 
[root@heima init]# docker exec -it mysql-lab mysql -uroot -p123456
Error response from daemon: No such container: mysql-lab
[root@heima init]# docker run -d --name mysql-lab -p 3307:3306 -e TZ=Asia/Shanghai -e MYSQL_ROOT_PASSWORD=123456 -v /opt/mysql-lab/data:/var/lib/mysql -v /opt/mysql-lab/init:/docker-entrypoint-initdb.d mysql:8.0
504e72c47af435dfc550b90d2c029126e2456d1c7245588f64398398aaff2ad2
[root@heima init]# docker exec -it mysql-lab mysql -uroot -p123456mysql: [Warning] Using a password on the command line interface can be insecure.
Welcome to the MySQL monitor.  Commands end with ; or \g.
Your MySQL connection id is 8
Server version: 8.0.46 MySQL Community Server - GPL

Copyright (c) 2000, 2026, Oracle and/or its affiliates.

Oracle is a registered trademark of Oracle Corporation and/or its
affiliates. Other names may be trademarks of their respective
owners.

Type 'help;' or '\h' for help. Type '\c' to clear the current input statement.

mysql> USE lab;
Reading table information for completion of table and column names
You can turn off this feature to get a quicker startup with -A

Database changed
mysql> SELECT * FROM t;
+----+--------------------+
| id | msg                |
+----+--------------------+
|  1 | lab init test data |
+----+--------------------+
1 row in set (0.00 sec)

mysql> exit
Bye
[root@heima init]# 

# 这是我问的ai。我不会
# `/docker-entrypoint-initdb.d` 里面的 sql **只有数据目录是空的时候才执行**！
```

<!-- study-loop:grade q=Q11 attempt=1 date=2026-12-02 grade=部分通过 score=3/4 -->
> [!warning] 批改：Q11 ｜ 部分通过 ｜ 3/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | 容器成功启动，`SELECT * FROM t` 查到 `lab init test data` |
> | 验收标准 | 1/2 | 端口映射、初始化、重建后数据仍在都有证据；但「持久化位置」你贴的是 `docker volume ls`，而你用的是 `-v /opt/mysql-lab/data` 绑定目录，绑定目录不会出现在 `docker volume ls` 里；「为什么第二次不执行 init」写的是「这是我问的ai。我不会」 |
> | 输出证据 | 1/1 | 首次启动、查询、删容器重建、再次查询都有输出 |
> **亮点**：流程完整，重建后再次 `SELECT` 是本题最关键的证据。
> **最小修正**：补 `ls -l /opt/mysql-lab/data` 证明绑定目录，并用自己的话写「`/var/lib/mysql` 非空时 entrypoint 跳过 init 脚本」。
> **错因分类**：验证缺失
> **下一步**：补这两条证据后可达 4/4。
<!-- /study-loop:grade -->


<!-- study-loop:q id=Q12 type=practice kp=KP-05 difficulty=应用 source=04-自定义镜像.md -->
### Q12. 实现：写 Dockerfile 构建镜像，并证明依赖层被缓存

**需求**：

1. 在虚拟机里建一个最小 Python 项目：`app.py` 用 `http.server` 返回一段 JSON，`requirements.txt` 可为空或放一个轻量依赖。
2. 写 Dockerfile：基于 `python:3.12-slim`，设置工作目录，**先拷依赖文件并安装，再拷源码**，用 exec 形式的 `CMD`/`ENTRYPOINT` 启动。
3. `docker build -t lab-app:1.0 .` 构建成功。
4. `docker run -d --name lab-app -p 8000:8000 lab-app:1.0`，`curl` 能拿到 JSON。
5. 只改 `app.py` 里返回的内容，再 `docker build` 一次，日志里安装依赖那一步应命中缓存（`CACHED`）。
6. 贴出 `docker images` 里该镜像的大小。

**验收标准**：

- [x] 镜像 tag 为 `lab-app:1.0`，不是 `latest` ✅ 2026-12-02
- [x] 容器运行后 `curl http://127.0.0.1:8000` 返回 JSON ✅ 2026-12-02
- [x] 第二次构建日志显示依赖安装层 `CACHED` ✅ 2026-12-02
- [x] 能指出最终镜像大小，并说明 slim 基础镜像的作用 ✅ 2026-12-02
- [x] 说明如果先 `COPY . .` 再安装依赖，会发生什么 ✅ 2026-12-02

**运行方式**：全部在虚拟机 shell 里执行；如 Windows 浏览器想访问，注意 `8000` 的映射与防火墙。

**输出证据**：粘贴两次 `docker build` 的关键日志行、`curl` 输出、`docker images` 输出。

- [x] **我的答案** ✅ 2026-12-02

```shell
# 把本地执行的关键命令贴进来
[root@heima robot]# cd ../lab-app
[root@heima lab-app]# docker build -t lab-app:1.0 .
[+] Building 32.1s (10/10) FINISHED                       docker:default
 => [internal] load build definition from Dockerfile                0.0s
 => => transferring dockerfile: 408B                                0.0s
 => [internal] load metadata for docker.io/library/python:3.12-sli  0.0s
 => [internal] load .dockerignore                                   0.0s
 => => transferring context: 2B                                     0.0s
 => [1/5] FROM docker.io/library/python:3.12-slim                   0.0s
 => [internal] load build context                                   0.0s
 => => transferring context: 899B                                   0.0s
 => CACHED [2/5] WORKDIR /app                                       0.0s
 => [3/5] COPY requirements.txt ./                                  0.1s
 => [4/5] RUN pip install --no-cache-dir -r requirements.txt       31.7s
 => [5/5] COPY app.py ./                                            0.0s 
 => exporting to image                                              0.1s 
 => => exporting layers                                             0.1s
 => => writing image sha256:5fecd63fd7fa7c0539e842a413c37c28571313  0.0s
 => => naming to docker.io/library/lab-app:1.0                      0.0s
[root@heima lab-app]# docker run -d --name lab-app -p 8000:8000 lab-app:1.0
b39a5ba986644aec1d286f2dd1d2160b7f50ebbfe1a332bec9ad377d185f1c6b
docker: Error response from daemon: driver failed programming external connectivity on endpoint lab-app (c98fddec9e865545828eb58bf088f0bc5232d52bc7825540a4f4fd2f1b236318): Bind for 0.0.0.0:8000 failed: port is already allocated.
[root@heima lab-app]# ss -lntp | grep ':8000'
LISTEN     0      128          *:8000                     *:*                   users:(("docker-proxy",pid=73258,fd=4))
LISTEN     0      128       [::]:8000                  [::]:*                   users:(("docker-proxy",pid=73265,fd=4))
[root@heima lab-app]# docker ps
CONTAINER ID   IMAGE           COMMAND                   CREATED          STATUS                    PORTS                                                  NAMES
ade7ff21a022   nginx:alpine    "/docker-entrypoint.…"   29 minutes ago   Up 29 minutes             0.0.0.0:80->80/tcp, :::80->80/tcp                      chatbot-frontend
9c3f11b6a780   robot-backend   "uv run uvicorn src.…"   29 minutes ago   Up 29 minutes             0.0.0.0:8000->8000/tcp, :::8000->8000/tcp              chatbot-backend
6c11f721f569   mysql:8.0       "docker-entrypoint.s…"   29 minutes ago   Up 29 minutes (healthy)   0.0.0.0:3306->3306/tcp, :::3306->3306/tcp, 33060/tcp   chatbot-mysql
504e72c47af4   mysql:8.0       "docker-entrypoint.s…"   3 hours ago      Up 3 hours                33060/tcp, 0.0.0.0:3307->3306/tcp, :::3307->3306/tcp   mysql-lab
[root@heima lab-app]# docker stop rebot
Error response from daemon: No such container: rebot
[root@heima lab-app]# docker stop robot
Error response from daemon: No such container: robot
[root@heima lab-app]# docker run -d --name lab-app -p 8001:8001 lab-app:1.0
docker: Error response from daemon: Conflict. The container name "/lab-app" is already in use by container "b39a5ba986644aec1d286f2dd1d2160b7f50ebbfe1a332bec9ad377d185f1c6b". You have to remove (or rename) that container to be able to reuse that name.
See 'docker run --help'.
[root@heima lab-app]# docker rm lab-app
lab-app
[root@heima lab-app]# docker run -d --name lab-app -p 8001:8000 lab-app:1.0
8b89cb78548feb6c061352bb0f89e7c084c28f59938137847b04e03b7c3dda50
[root@heima lab-app]# docker ps
CONTAINER ID   IMAGE           COMMAND                   CREATED          STATUS                    PORTS                                                  NAMES
8b89cb78548f   lab-app:1.0     "python app.py"           18 seconds ago   Up 17 seconds             0.0.0.0:8001->8000/tcp, :::8001->8000/tcp              lab-app
ade7ff21a022   nginx:alpine    "/docker-entrypoint.…"   32 minutes ago   Up 31 minutes             0.0.0.0:80->80/tcp, :::80->80/tcp                      chatbot-frontend
9c3f11b6a780   robot-backend   "uv run uvicorn src.…"   32 minutes ago   Up 31 minutes             0.0.0.0:8000->8000/tcp, :::8000->8000/tcp              chatbot-backend
6c11f721f569   mysql:8.0       "docker-entrypoint.s…"   32 minutes ago   Up 32 minutes (healthy)   0.0.0.0:3306->3306/tcp, :::3306->3306/tcp, 33060/tcp   chatbot-mysql
504e72c47af4   mysql:8.0       "docker-entrypoint.s…"   3 hours ago      Up 3 hours                33060/tcp, 0.0.0.0:3307->3306/tcp, :::3307->3306/tcp   mysql-lab
[root@heima lab-app]# curl -s http://127.0.0.1:8001
{"msg": "hello from lab-app", "path": "/"}[root@heima lab-app]# 
[root@heima lab-app]# sed -i 's/hello from lab-app/hello from lab-app v2/' app.py
[root@heima lab-app]# docker rm lab-app
Error response from daemon: cannot remove container "/lab-app": container is running: stop the container before removing or force remove
[root@heima lab-app]# docker stop lab-app
lab-app
[root@heima lab-app]# docker rm lab-app
lab-app
[root@heima lab-app]# docker build -t lab-app:1.0 .[+] Building 0.1s (10/10) FINISHED                        docker:default
 => [internal] load build definition from Dockerfile                0.0s
 => => transferring dockerfile: 408B                                0.0s
 => [internal] load metadata for docker.io/library/python:3.12-sli  0.0s
 => [internal] load .dockerignore                                   0.0s
 => => transferring context: 2B                                     0.0s
 => [1/5] FROM docker.io/library/python:3.12-slim                   0.0s
 => [internal] load build context                                   0.0s
 => => transferring context: 841B                                   0.0s
 => CACHED [2/5] WORKDIR /app                                       0.0s
 => CACHED [3/5] COPY requirements.txt ./                           0.0s
 => CACHED [4/5] RUN pip install --no-cache-dir -r requirements.tx  0.0s
 => [5/5] COPY app.py ./                                            0.0s
 => exporting to image                                              0.0s
 => => exporting layers                                             0.0s
 => => writing image sha256:bbf3559b201c310787331ec35ce0e984be8128  0.0s
 => => naming to docker.io/library/lab-app:1.0                      0.0s
[root@heima lab-app]# docker run -d --name lab-app -p 8001:8000 lab-app:1.0
6b67aa8a12fe00d36f3d7995f63fdbf92517f46732ce88812249d5ac9f87cc6f
[root@heima lab-app]# curl -s http://127.0.0.1:8001{"msg": "hello from lab-app v2", "path": "/"}[root@heima lab-app]# 
[root@heima lab-app]# docker rm -f lad-app
Error response from daemon: No such container: lad-app
[root@heima lab-app]# docker rm -f lab-app
lab-app
[root@heima lab-app]# docker run -d --name lab-app -p 8001:8000 lab-app:1.0
669d1e8af13b523b6145610b33928f576304f86ee61e2eeea174bb96f5c97845
[root@heima lab-app]# curl -s http://127.0.0.1:8001
{"msg": "hello from lab-app v2", "path": "/"}[root@heima lab-app]# 
[root@heima lab-app]# docker images lab-app
REPOSITORY   TAG       IMAGE ID       CREATED         SIZE
lab-app      1.0       bbf3559b201c   4 minutes ago   127MB
[root@heima lab-app]# 

```

<!-- study-loop:grade q=Q12 attempt=1 date=2026-12-02 grade=部分通过 score=3/4 -->
> [!warning] 批改：Q12 ｜ 部分通过 ｜ 3/4
> | 维度 | 得分 | 依据 |
> |---|---|---|
> | 可运行 | 1/1 | 两次构建成功，容器运行，`curl` 返回 JSON |
> | 验收标准 | 1/2 | tag `lab-app:1.0`、`curl`、第二次构建 `CACHED [4/5]`、127MB 都有证据；但「slim 的作用」和「先 `COPY . .` 会发生什么」只在我们对话里解释过，答案里没写，按未覆盖 |
> | 输出证据 | 1/1 | 构建日志、端口冲突处理、CACHED 对比、`docker images` 都贴了 |
> **亮点**：端口冲突那段排查和「第二次构建 0.1s、`CACHED [4/5]`」正是本题要的证据。
> **最小修正**：把两句话写进答案：slim 去掉构建工具/文档，体积从约 1GB 降到 127MB；`COPY . .` 会让任何源码改动使依赖层失效重装。
> **错因分类**：验证缺失（说明未落到答案）
> **下一步**：补这两句后可达 4/4；另外 `-p 8001:8000` 可以接受，题目要的是可访问，不是必须 8000。
<!-- /study-loop:grade -->

