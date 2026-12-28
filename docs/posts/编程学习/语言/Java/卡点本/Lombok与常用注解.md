---
tags: [卡点本, Java, Lombok]
主题: Java
技术点: Lombok与常用注解
更新: 2026-12-28
cover: false
date: 2026-12-28
title: "Lombok与常用注解"
---

# Lombok 与常用注解

> [!summary] 一句话
> Lombok 是编译期生成样板代码的 Java 库：贴注解自动生成 getter/setter、构造方法、`toString`、`equals`/`hashCode`，源码不用手写。

## 问答

### 2026-12-28 · Q14 / Q09 · Lombok 是什么

- **问**：Lombok 是什么？
- **来源**：[[Day05作业-错题#Q14 · Lombok 常用注解|Q14 · Lombok 常用注解]]、[[Day05作业-错题#Q09 · Lombok @Data 注解|Q09 · Lombok @Data 注解]]

**答**

Lombok 是 Java 的**编译期代码生成库**：`pom.xml` 引 `org.projectlombok:lombok`、IDEA 装 Lombok 插件，在类上贴注解，编译时自动把样板方法生成进 `.class`。源码里不写这些方法，也不是运行时反射。

常用注解三件套（详见 [官方文档 @Data](https://projectlombok.org/features/Data)）：

| 注解 | 生成什么 |
|---|---|
| `@Data` | getter/setter、`toString`、`equals`、`hashCode` |
| `@NoArgsConstructor` | 无参构造 |
| `@AllArgsConstructor` | 全参构造 |

最小例子：

```java
@Data               // getter/setter、toString、equals、hashCode
@NoArgsConstructor  // 无参构造
@AllArgsConstructor // 全参构造
public class User {
    private String name;  // 只写字段，getter/setter 由注解生成
    private int age;
}
```
