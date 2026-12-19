---
title: "05-service脚本"
date: 2026-11-30
cover: false
---
## 创建文件
```Shell
vim /etc/systemd/system/robot-api.service
```
## 编写
## 加载systemd配置

```Shell
systemctl daemon-reload
```
## 日志权限
```Shell
chmod 755 backend -R
```
## 操作命令
```YAML
# 启动服务
systemctl start robot-api

# 查看状态
systemctl status robot-api

# 停止服务
systemctl stop robot-api

# 开机自启（谨慎）
systemctl enable robot-api
```