---
tags: [参考答案, Docker, 容器]
type: 参考答案
主题: Docker
模块: 01
date: 2026-12-02
cover: false
title: "01-Docker基础综合-参考答案"
---

# Docker 基础综合 参考答案

## Q01 · [知识点：KP-04]

- 答案：B
- 解析：`-v` 冒号左边**不以 `/` 或 `./` 开头**时，Docker 把它当作具名数据卷，自动创建并放在 `/var/lib/docker/volumes/<名字>/_data`；以 `/` 或 `./` 开头才当作宿主机路径（绑定挂载）。
- 干扰项：
  - A 把两种写法的左边都当宿主机目录 —— 这正是笔记里强调的命名误区。
  - C 只有具名卷才落在 `volumes/_data`，`/mysql` 是宿主机的真实目录。
  - D 具名卷不存在时会在创建容器时自动创建，不会报错。

## Q02 · [知识点：KP-01]

- 答案：C
- 解析：`daemon.json` 是 dockerd 的配置文件，进程启动时读取，所以要重启 Docker 服务（笔记里的 `systemctl daemon-reload` 是重读 systemd 单元、顺带执行，真正让配置生效的是 `systemctl restart docker`）。生效后可用 `docker info` 的 `Registry Mirrors` 段确认。
- 干扰项：
  - A 保存即生效 —— dockerd 不会监听文件变化。
  - B 只 `daemon-reload` 不重启进程，配置没被重新读取。
  - D 配置读取与软件安装无关，重装是过度操作。

## Q03 · [知识点：KP-05]

- 答案：A
- 解析：镜像按层缓存，某一层的内容（指令 + 输入文件校验）没变就复用。依赖文件不常变、源码常变，所以把「装依赖」放在「拷源码」之前，改 `src/` 时安装层仍命中缓存。
- 干扰项：
  - B 语法上 `COPY` 与 `RUN` 的先后没有强制要求。
  - C 镜像里的源码份数由 `COPY` 次数决定，与顺序无关。
  - D 顺序不解决重复拷贝，多次 `COPY` 才会。

## Q04 · [知识点：KP-06]

- 答案：D
- 解析：`depends_on` 单独只保证**启动顺序**；加了 `condition: service_healthy` 后，会等被依赖服务的 `healthcheck` 通过才启动当前服务，解决「mysql 还没就绪 backend 就连库失败」的问题。
- 干扰项：
  - A 它反而会让启动变慢（等健康检查），不是加速。
  - B 自动重启由 `restart` 策略控制。
  - C `down` 不依赖这个字段。

## Q05 · [知识点：KP-03]

- 答案：B
- 解析：`-p 宿主机端口:容器端口`，左边是宿主机侧监听端口，右边是容器内进程端口。容器里 MySQL 仍监听 3306，但宿主机只转发到 3307。
- 干扰项：
  - A 3306 是容器内部端口，宿主机上不一定有监听。
  - C Docker 只按映射监听左边那一个端口。
  - D 端口是显式指定的，不是随机分配（省略左边端口时才会随机）。

## Q06 · [知识点：KP-02/03]

- 评分点：
  1. **问题理解**（2 分）：能分层列出——容器内服务是否正常 → 端口映射是否正确 → 宿主机是否监听 → 防火墙/安全组 → 虚拟机网络模式与 IP 是否可达。
  2. **方案与步骤**（3 分）：`docker ps` 看 `PORTS` 是否是 `0.0.0.0:80->80/tcp` → `docker exec web wget -qO- http://127.0.0.1` 验证容器内服务 → 宿主机 `curl -I http://127.0.0.1` 验证映射 → `ss -lntp | grep :80` 看监听 → `systemctl status firewalld` / `firewall-cmd` 看拦截 → `ip addr` 确认真实 IP → 检查虚拟机网络模式（NAT 需端口转发，桥接则同网段可直连）。
  3. **方法选择与理由**（2 分）：从内到外逐层排除，每层都有「通了/没通」的判定，避免一上来关防火墙碰运气。
  4. **验证与边界**（1 分）：Windows 浏览器/`curl` 拿到 200，`docker logs web` 出现访问记录；边界：云主机安全组、SELinux、NAT 模式未做端口转发时，即使容器和防火墙都对也访问不到。
- 常见误区：一上来 `systemctl stop firewalld` 然后以为修好了；只看 `docker ps` 有 `Up` 就断定服务可用；把容器内部端口当宿主机端口访问。

## Q07 · [知识点：KP-04]

- 评分点：
  1. **问题理解**（2 分）：区分三类数据——数据（频繁写、最怕丢）、配置（人为改、版本可控）、初始化脚本（只读、首次执行）；各自的生命周期不同。
  2. **方案与步骤**（3 分）：数据用**具名数据卷** `mysql_data:/var/lib/mysql`；配置 `./conf/my.cnf:/etc/mysql/conf.d/`；初始化 `./init:/docker-entrypoint-initdb.d`；密码用 `-e MYSQL_ROOT_PASSWORD` 或 `env_file`；重建时复用同名卷。
  3. **方法选择与理由**（2 分）：数据用卷——由 Docker 管理、跨容器复用、不依赖宿主机路径规范；配置/init 用绑定目录——方便直接用编辑器改、可进 Git。
  4. **验证与边界**（1 分）：删容器重建后 `select` 数据仍在；备份用 `mysqldump`（逻辑备份）或停容器后拷卷目录；迁移用 dump 恢复到新机的卷。边界：初始化脚本只在数据目录为空时执行；热备直接拷文件可能不一致。
- 常见误区：把数据也放绑定目录但不写绝对路径（被当成卷名）；以为改 init 脚本会重新执行；迁移时只拷 `docker-compose.yml` 不拷数据。

## Q08 · [知识点：KP-05]

- 评分点：
  1. **问题理解**（2 分）：慢是因为 `COPY . .` 让源码变化使后续所有层失效；大是因为完整版基础镜像 + 构建缓存/无用文件进镜像。
  2. **方案与步骤**（3 分）：先 `COPY requirements.txt` → `RUN pip install` → 再 `COPY .`；基础镜像换 `python:3.12-slim`；加 `.dockerignore`（排除 `.git`、`__pycache__`、`.venv`）；`USER` 切换非 root；`CMD`/`ENTRYPOINT` 用 exec 数组形式。
  3. **方法选择与理由**（2 分）：调整 COPY 顺序收益最大（构建时间）；换 slim 次之（体积）；非 root 是安全收益，几乎零成本。
  4. **验证与边界**（1 分）：改一行源码二次构建应看到依赖层 `CACHED`；`docker images` 对比大小；`docker run --rm image whoami` 应为非 root。边界：多阶段构建、依赖编译型包时收益另算。
- 常见误区：只换 slim 不改顺序（构建仍慢）；用 `COPY . .` 后又加 `.dockerignore` 却没有排除 `node_modules`/`.venv`；为了瘦身把运行时需要的文件也删掉。

## Q09 · [知识点：KP-06]

- 评分点：
  1. **问题理解**（2 分）：脚本方式的痛点——重复命令、改配置要改脚本、无依赖顺序、无健康检查、无统一生命周期管理。
  2. **方案与步骤**（3 分）：`services` 下定义 `mysql`（healthcheck + volumes + env_file）、`backend`（`build: ./backend`、`depends_on: mysql: condition: service_healthy`）、`frontend`（`image: nginx:alpine`、ports 80）；定义 `volumes: mysql_data`；自定义 `networks`；密码放 `.env` 用 `env_file` 引入；只暴露 `80`、`3307`。
  3. **方法选择与理由**（2 分）：`depends_on` 管顺序、`healthcheck` 管就绪、`env_file` 管密钥；Compose 内部网络用服务名互访，比手工 `--network` 可维护。
  4. **验证与边界**（1 分）：`docker compose up -d` 后 `docker compose ps` 看健康状态；`docker compose logs backend` 确认连库成功；`docker compose down` 后数据卷仍在；`docker compose config` 校验语法与变量替换。
- 常见误区：只写 `depends_on` 不加健康检查（顺序对了但仍可能连库失败）；把密码写进 `environment` 提交到 Git；把数据库端口也暴露给宿主机。

## Q10 · [知识点：KP-01]

- 评分点：
  1. **问题理解**（2 分）：原因分类——配置文件没被加载/JSON 格式错；mirror 地址失效或不可达；DNS 解析失败；虚拟机出网/代理被限制。
  2. **方案与步骤**（3 分）：`docker info` 看 `Registry Mirrors` 是否列出 → `cat /etc/docker/daemon.json` + `python -m json.tool` 校验语法 → `systemctl status docker` / `journalctl -u docker` 看是否报错 → `curl -I <mirror地址>`、`nslookup` 判断域名与连通性 → 换一个可用的 mirror 或配置代理 → `systemctl restart docker` 后重试。
  3. **方法选择与理由**（2 分）：先证明「配置到底有没有被加载」，再查网络，避免在配置无效的情况下一遍遍换源。
  4. **验证与边界**（1 分）：`docker info` 出现 mirror 且 `docker pull` 成功；边界：某些 mirror 只代理 Docker Hub 特定路径、HTTPS 证书问题、公司网络需代理时 mirror 也救不了。
- 常见误区：直接删 Docker 重装；不看 `docker info` 就反复换源；daemon.json 里多写逗号导致 dockerd 启动失败（此时 `systemctl status docker` 会报错）。

## Q11 · [知识点：KP-03/04]

- 验收要点：
  - `docker ps` 中端口为 `0.0.0.0:3307->3306/tcp`。
  - 初始化 SQL 生效：能 `select * from lab.t` 查到预置行。
  - 持久化位置可见：具名卷用 `docker volume ls` / `docker volume inspect <name>`，绑定目录用 `ls -l`。
  - `docker rm -f mysql-lab` 后用同一挂载重建，数据仍在。
  - 能解释初始化脚本只在 `/var/lib/mysql` 为空（首次）时执行，第二次启动数据目录非空会跳过。
- 参考命令（要点）：

```shell
mkdir -p /root/mysql-lab/init
cat > /root/mysql-lab/init/init.sql <<'SQL'
CREATE DATABASE IF NOT EXISTS lab;
USE lab;
CREATE TABLE t (id INT PRIMARY KEY, msg VARCHAR(32));
INSERT INTO t VALUES (1, 'hello-docker');
SQL

docker run -d --name mysql-lab \
  -p 3307:3306 \
  -e MYSQL_ROOT_PASSWORD=123 \
  -e TZ=Asia/Shanghai \
  -v mysql_lab_data:/var/lib/mysql \
  -v /root/mysql-lab/init:/docker-entrypoint-initdb.d \
  mysql:8.0

docker exec -it mysql-lab mysql -uroot -p123 -e "select * from lab.t;"
docker rm -f mysql-lab
# 用同样的 -v 重新 run，再次查询
docker exec -it mysql-lab mysql -uroot -p123 -e "select * from lab.t;"
```

- 常见误区：用相对路径 `init:/docker-entrypoint-initdb.d`（被当成卷名）；把 SQL 放在数据卷里导致容器重建后仍执行/不执行混淆；忘了 `-p`，Windows 侧连不上；虚拟机上 `docker ps` 的 PORTS 为空还以为是防火墙问题。
- 评分：可运行 1 分 / 验收 2 分 / 输出证据 1 分（共 4）。没贴「重建后再查询」的输出最多判部分通过。

## Q12 · [知识点：KP-05]

- 验收要点：
  - 镜像 tag 为 `lab-app:1.0`。
  - `curl http://127.0.0.1:8000` 返回 JSON。
  - 第二次构建日志里安装依赖层显示 `CACHED`（或 `Using cache`）。
  - 能报出镜像大小，并说明 slim 去掉编译工具链/文档后更小。
  - 能说明先 `COPY . .` 再安装依赖的后果：任何源码改动都会让缓存失效，每次重装依赖。
- 参考 Dockerfile：

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py ./
EXPOSE 8000
CMD ["python", "app.py"]
```

- 参考 `app.py`：

```python
from http.server import BaseHTTPRequestHandler, HTTPServer
import json

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        body = json.dumps({"msg": "hello"}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

HTTPServer(("0.0.0.0", 8000), H).serve_forever()
```

- 验证要点：`docker build -t lab-app:1.0 .` → `docker run -d --name lab-app -p 8000:8000 lab-app:1.0` → `curl -s http://127.0.0.1:8000`；改 `app.py` 后 `docker build` 观察 `CACHED`；`docker images lab-app` 看大小。
- 常见误区：`CMD` 用 shell 形式导致信号传递问题；把 `.venv`、`__pycache__` 拷进镜像；端口写成 8000 但容器内监听 `127.0.0.1` 而非 `0.0.0.0`，宿主机映射失效。
- 评分：可运行 1 分 / 验收 2 分 / 输出证据 1 分（共 4）。
