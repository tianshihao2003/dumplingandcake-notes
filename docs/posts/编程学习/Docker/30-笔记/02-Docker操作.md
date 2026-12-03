---
title: "02-Docker操作"
date: 2026-12-01
cover: false
---
## 启动和访问

```shell
# 重启 
systemctl restart docker
#查看状态 
systemctl status docker
# Docker开机自启 
systemctl enable docker
# Docker容器开机自启 
docker update --restart=always 容器名/id
```

```sh
# 外部访问需关闭防火墙
# 临时关闭防火墙（立即生效）
systemctl stop firewalld
# 设置开机不自启防火墙（永久关闭，重启服务器后依然关闭）
systemctl disable firewalld
```

## 安装应用

```bash
# 安装mysql，使用docker run启动容器
docker run -d \  # 创建并运行一个容器，`-d`则是让容器以后台进程运行
  --name mysql \              # 给容器起名字叫mysql
  -p 3307:3306 \              # 端口映射：宿主机3307端口 映射到容器内部3306端口
  -e TZ=Asia/Shanghai \       # 设置环境变量：时区为上海（东八区，解决时间差问题）
  -e MYSQL_ROOT_PASSWORD=123 \  # 设置环境变量：mysql的root账号密码是123
  mysql:8.0                     # 使用的镜像：mysql8.0，默认最新版mysql:latest
```

- Docker镜像交流的社区：https://hub.docker.com

## 常见命令

| **命令**                                                 | **说明**              | **文档地址（外网）**                                                                    |
| ------------------------------------------------------ | ------------------- | ------------------------------------------------------------------------------- |
| <mark style="background:#d3f8b6">docker pull</mark>    | 拉取镜像                | [docker pull](https://docs.docker.com/engine/reference/commandline/pull/)       |
| docker push                                            | 推送镜像到DockerRegistry | [docker push](https://docs.docker.com/engine/reference/commandline/push/)       |
| <mark style="background:#d3f8b6">docker images</mark>  | 查看本地镜像              | [docker images](https://docs.docker.com/engine/reference/commandline/images/)   |
| <mark style="background:#d3f8b6">docker rmi</mark>     | 删除本地镜像              | [docker rmi](https://docs.docker.com/engine/reference/commandline/rmi/)         |
| docker run                                             | 创建并运行容器（不能重复创建）     | [docker run](https://docs.docker.com/engine/reference/commandline/run/)         |
| <mark style="background:#d3f8b6">docker stop</mark>    | 停止指定容器              | [docker stop](https://docs.docker.com/engine/reference/commandline/stop/)       |
| <mark style="background:#d3f8b6">docker start</mark>   | 启动指定容器              | [docker start](https://docs.docker.com/engine/reference/commandline/start/)     |
| <mark style="background:#d3f8b6">docker restart</mark> | 重新启动容器              | [docker restart](https://docs.docker.com/engine/reference/commandline/restart/) |
| <mark style="background:#d3f8b6">docker rm</mark>      | 删除指定容器              | [docs.docker.com](https://docs.docker.com/engine/reference/commandline/rm/)     |
| docker ps                                              | 查看容器                | [docker ps](https://docs.docker.com/engine/reference/commandline/ps/)           |
| docker logs                                            | 查看容器运行日志            | [docker logs](https://docs.docker.com/engine/reference/commandline/logs/)       |
| docker exec                                            | 进入容器                | [docker exec](https://docs.docker.com/engine/reference/commandline/exec/)       |
| docker save                                            | 保存镜像到本地压缩文件         | [docker save](https://docs.docker.com/engine/reference/commandline/save/)       |
| docker load                                            | 加载本地压缩文件到镜像         | [docker load](https://docs.docker.com/engine/reference/commandline/load/)       |
| docker inspect                                         | 查看容器详细信息            | [docker inspect](https://docs.docker.com/engine/reference/commandline/inspect/) |
### 注意事项 

- 删除容器之前需要先关闭容器
- 启动容器的时候启动失败可能是端口被占用

### 演示

```shell
# 第1步，去DockerHub查看nginx镜像仓库及相关信息 

# 第2步，查看镜像
docker images

# 第3步，拉取Nginx镜像 (本地已经有了，不要拉取了)
docker pull nginx:alpine

# 第4步，创建Nginx容器
docker run -d --name nginx -p 80:80 nginx:alpine

# 第5步，查看运行中容器
docker ps

# 也可以加格式化方式访问，格式会更加清爽
docker ps --format "table &#123;&#123;.ID}}\t&#123;&#123;.Image}}\t&#123;&#123;.Ports}}\t&#123;&#123;.Status}}\t&#123;&#123;.Names}}"

# 第6步，停止容器
docker stop nginx

# 第7步，查看所有容器
docker ps -a

# 第8步，再次启动nginx容器
docker start nginx

# 第9步，再次查看容器
docker ps

# 第10步，查看容器详细信息，容器的一些配置信息
docker inspect nginx

# 第11步，进入容器,查看容器内目录
docker exec -it nginx sh

ctrl d 退出容器

# 第12步，删除容器
docker rm nginx

# 发现无法删除，因为容器运行中，强制删除容器
docker rm -f nginx
```


