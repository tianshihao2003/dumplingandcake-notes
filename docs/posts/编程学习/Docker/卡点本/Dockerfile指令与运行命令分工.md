---
tags: [卡点本, Docker, Dockerfile指令与运行命令分工]
主题: Docker
技术点: Dockerfile指令与运行命令分工
更新: 2026-12-28
cover: false
date: 2026-12-28
title: "Dockerfile指令与运行命令分工"
---

# Dockerfile指令与运行命令分工

> 一句话：Dockerfile 里的 WORKDIR / EXPOSE / CMD 管的是镜像，`docker run` 管的是容器；EXPOSE 不发布端口。

## 问答

### 2026-12-02 · Q12 · WORKDIR / EXPOSE / docker run 三者分工

- **问**：「解释一下 WORKDIR /app；不加 EXPOSE 8000 会不会访问不到；运行命令也不用写吗」
- **答**：
  - `WORKDIR /app` 设定后续 `COPY`/`RUN`/`CMD` 的工作目录（相当于镜像里固定的 `cd`），目录不存在会自动创建；运行时容器的当前目录也是它。
  - `EXPOSE 8000` 只是声明镜像预期端口，不会发布到宿主机；宿主机访问靠 `docker run -p 8000:8000`，没有 `-p` 时连 VM 本地都连不到容器端口。
  - 进程启动命令是 Dockerfile 的 `CMD ["python", "app.py"]`；`docker run -d -p ...` 是启动容器时在宿主机敲的命令，不属于镜像。
  - 还要应用监听 `0.0.0.0`，并在 VM 防火墙放行 8000，Windows 才能访问 `http://<VM_IP>:8000`。
- **相关知识点**：KP-03（端口映射）/ KP-05（Dockerfile）
