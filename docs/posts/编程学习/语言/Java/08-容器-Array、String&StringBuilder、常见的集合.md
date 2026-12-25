---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-25
title: "08-容器-Array、String&StringBuilder、常见的集合"
---

```mindmap
---
mindmap-title: "08-容器-Array、String&StringBuilder、常见的集合"
---
## Array【数组】

### 一种<mark style="background:#ffd43b99">线性</mark>数据结构，用于存储多个<mark style="background:#ffd43b99">相同</mark>类型的数据
%%w=342%%

### 定义与访问
- 静态初始化数组
	- 简化格式: 数据类型[] 数组名 = { 元素1，元素2 ，元素3，… } %%w=391%%
	- 完整格式:<br>数据类型[] 数组名；<br>数组名 = new 数据类型[]{ 元素1，元素2 ，元素3，… } %%w=370%%
	- 区别: 完整格式支持先定义后赋值, 但是简化格式必须一气呵成 %%w=402%%
- 动态初始化数组
	- 数据类型[]  数组名 = new 数据类型[长度]
```
