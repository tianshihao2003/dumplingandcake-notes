---
title: "19-MySQL中的数据类型"
date: 2026-12-02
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

## 字符串类型

![](https://img.tsh520.cn/file/notes/learning/BGTPxQfr.webp)

- varchar: 变长字符串，定义的长度表示限制最大长度，存储的数据长度是多大，就分配多大的内存
- char：定长字符串，定义的长度表示限制的最大长度，存储的数据不管是多大，分配的内存就是定义的长 度大小

## 日期时间类型

![](https://img.tsh520.cn/file/notes/learning/ro9QOTA9.webp)

- 只需要年月日：date
- 需要精确到时分秒：datatime