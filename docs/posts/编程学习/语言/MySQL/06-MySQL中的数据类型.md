---
title: "06-MySQL中的数据类型"
date: 2026-12-19
cover: false
---

- 数值类型
- 字符串类型
- 日期时间类型

## 数值类型

![](https://img.tsh520.cn/file/notes/learning/humWjBg8.webp)

### 有无符号

- **有符号:** 字段可以为 正数 也可以为负数
- **无符号:** 字段只能为正数
- 常用
	- int
	- bigint
	- decimal(精度,标度)

## 字符串类型

![](https://img.tsh520.cn/file/notes/learning/BGTPxQfr.webp)

- varchar
	- 定义的是最大限制长度
	- 定多少存多少
- char
	- 定多少分配多少空间
- text
	- 长文本数据

## 日期时间类型

![](https://img.tsh520.cn/file/notes/learning/ro9QOTA9.webp)

- 只需要年月日：date
- 需要精确到时分秒：datatime
- 常用
	- data
	- datatime