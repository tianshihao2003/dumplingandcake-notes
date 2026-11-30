---
title: "04-Nignx安装使用"
date: 2026-11-30
cover: false
---
# 安装Nginx

安装Nginx运行时需要的依赖
```Shell
yum install -y pcre pcre-devel zlib zlib-devel openssl openssl-devel
```
安装C语言的编译环境.
```Shell
yum install gcc-c++
```
解压源码包到当前目录
```Shell
tar -zxvf nginx-1.20.2.tar.gz
```
进入到解压目录后，执行指令
```Shell
#进入解压目录
cd nginx-1.20.2

#执行命令配置, 生成Makefile文件
./configure --prefix=/usr/local/nginx
```
执行命令进行编译和安装
```Shell
#编译
make

#编译安装
make install
```
## 启动Nginx

```Shell
cd /usr/local/nginx/
sbin/nginx

./nginx
# 启动
sbin/nginx
# 重启
sbin/nginx -s reload
#停止
sbin/nginx -s stop
```

# ps 查看进程
```Shell
ps -ef | grep nginx
```
