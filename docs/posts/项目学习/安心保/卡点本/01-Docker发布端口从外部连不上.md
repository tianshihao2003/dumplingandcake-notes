---
title: "01-Docker发布端口从外部连不上"
date: 2026-12-04
cover: false
---
## 现象

启动应用连接数据库失败，等约 21 秒后报：

```
OSError: [WinError 121] 信号灯超时时间已到
```

## 原因

VM 的 `net.ipv4.ip_forward = 0`。Docker 发布端口的包需要转发进容器网桥，开关关着，包在转发入口被静默丢弃，所以表现为超时而不是连接被拒绝。

SSH 能连、VM 本机能连，是因为它们不经过转发。

## 修复

```bash
sysctl -w net.ipv4.ip_forward=1
grep -q '^net.ipv4.ip_forward' /etc/sysctl.conf || echo 'net.ipv4.ip_forward = 1' >> /etc/sysctl.conf
```
