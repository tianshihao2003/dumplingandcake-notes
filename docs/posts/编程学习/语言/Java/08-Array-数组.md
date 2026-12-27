---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-25
title: "08-Array-数组"
---

````mindmap
---
mindmap-title: "08-Array-数组"
---
## 一种<mark style="background:#ffd43b99">线性</mark>数据结构，用于存储多个<mark style="background:#ffd43b99">相同</mark>类型的数据
%%w=426%%

## 定义

### 静态初始化数组
- 简化格式: 数据类型[] 数组名 = { 元素1，元素2 ，元素3，… } %%w=391%%
- 完整格式:<br>数据类型[] 数组名；<br>数组名 = new 数据类型[]{ 元素1，元素2 ，元素3，… } %%w=370%%
- 区别: 完整格式支持先定义后赋值, 但是简化格式必须一气呵成 %%w=402%%

### 动态初始化数组
- 数据类型[]  数组名 = new 数据类型[长度]

## 访问

### 数组名[索引]

### 索引: 元素在容器中所处的位置
- 范围：0,  lenth-1

## 遍历

### 普通for循环遍历

```Java
for (int i = 0; i < 数组名.length; i++) {
    System.out.println(数组名[i]);
}
```

### 增强for循环

```java
for (数据类型 变量名 : 数组名) {
    System.out.println(变量名);
}
```

## 注意事项

### <mark style="background:#ffd43b99">长度固定</mark>：数组一旦创建，长度不可改变

### 索引范围：超出范围会抛<span style="color:#e03e3e">ArrayIndexOutOfBoundsException</span>
%%w=406%%
- 数组索引越界异常

### 空指针异常：数组变量<mark style="background:#ffd43b99">可以为null</mark>，但<mark style="background:#ffd43b99">访问null数组会抛出</mark><span style="color:#e03e3e">NullPointerException</span>
%%w=517%%
- 空指针异常
````
