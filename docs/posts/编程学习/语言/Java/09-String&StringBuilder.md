---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-25
title: "09-String&StringBuilder"
---

````mindmap
---
mindmap-title: "09-String&StringBuilder"
---
## String

### java.lang.String

### 不可变性

### 创建方式
- 构造器创建对象
	|                      | 构造方法            | 使用建议        |
	| -------------------- | --------------- | ----------- |
	| String()             | 创建空字符串对象，等价于 "" | 几乎不使用       |
	| String(String str)   | 根据传入字符串，新建字符串对象 | 无实际业务价值，不推荐 |
	| String(byte[] bytes) | 将字节数组转为字符串      | 字节数组封装为字符串  |
	| String(char[] value) | 将字符数组转为字符串      | 字符数组封装为字符串  |
- 字符串常量直接赋值（推荐）
	```Java
	String s = "aaa";
	```

### 常用方法

| 方法名                                                                  | 说明                            |
| -------------------------------------------------------------------- | ----------------------------- |
| public int length()                                                 | 获取字符串的长度返回（就是字符个数）            |
| public char charAt(int index)                                       | 获取某个索引位置处的字符返回                |
| public char[] toCharArray()：                                        | 将当前字符串转换成字符数组返回               |
| public boolean equals(Object anObject)                               | 判断当前字符串与另一个字符串的内容一样，一样返回true  |
| public boolean equalsIgnoreCase(String anotherString)                | 判断当前字符串与另一个字符串的内容是否一样(忽略大小写)  |
| public String substring(int beginIndex, int endIndex)                | 根据开始和结束索引进行截取，得到新的字符串（包前不包后）  |
| public String substring(int beginIndex)                              | 从传入的索引处截取，截取到末尾，得到新的字符串返回     |
| public String replace(CharSequence target, CharSequence replacement) | 使用新值，将字符串中的旧值替换，得到新的字符串       |
| public boolean contains(CharSequence s)                              | 判断字符串中是否包含了某个字符串              |
| public boolean startsWith(String prefix)                             | 判断字符串是否以某个字符串内容开头，开头返回true，反之 |
| public String[] split(String regex)                                  | 把字符串按照某个字符串内容分割，并返回字符串数组回来    |

## StringBuilder

### java.lang.StringBuilder

### 可变字符序列

### 专门用于字符串的频繁拼接、修改操作

### 创建方式
- 构造方法
	 |   |   |
	|---|---|
	|构造方法|功能说明|
	|StringBuilder()|创建空的可变字符串容器|
	|StringBuilder(String str)|使用给定字符串初始化可变字符串容器|

### 常用方法

 |   |   |
|---|---|
|方法名|说明|
|public int length()|获取字符串的长度返回（就是字符个数）|
|public StringBuilder append(任意类型)|在字符序列末尾追加内容,返回本身|
|public StringBuilder reverse()：|将字符序列内容反转,返回本身|
|public String toString();|将字符序列内容转成字符串返回|

## StringBuilder 和 String 的核心<mark style="background:#ffd43b99">对比</mark>

### String
- 不可变字符序列

### StringBuilder
- 可变字符序列
- 字符串频繁拼接场景优先使用

### ✅开发规范：业务中做字符串的大量拼接，务必使用 StringBuilder，不要直接使用 +=。
%%w=584%%
````
