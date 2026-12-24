---
tags: [错题, 做题本, Java]
type: 做题本
主题: Java
来源: Day02作业
date: 2026-12-22
更新: 2026-12-22
cover: false
title: "Day02作业-错题"
---

# Day02作业 · 错题本

> 这里只放批改判定为错题的题；先看「原题」重做，做完再展开「答案与解析」核对。

## 错题一览

| 题号 | 知识点 | 错因分类 | 状态 |
|---|---|---|---|
| Q21 | setter 数据校验（边界、非空） | 边界遗漏 / 审题遗漏 | 待重做 |

## Q21 · setter 校验：年龄闭区间与性别非空

- [ ] 重做 1
- **原题**：定义Person类，私有属性：姓名、年龄、性别，提供getter/setter方法，在setter中校验：年龄0-150、性别不能为空，创建对象赋值并输出所有属性。
- **我的答案**（`home-work/src/cn/tsh520/day02/Person.java`）：
```java
public class Person {
    private String name;
    private int age;
    // 性别
    private String sex;

    public String getName() {
        return name;
    }
    // 姓名不能为null
    public void setName(String name) {
        // 姓名不能为null
        if(name!=null){
            this.name = name;
        }
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        if(age>0&&age<150){
            this.age = age;
        }
    }

    public String getSex() {
        return sex;
    }

    public void setSex(String sex) {
        this.sex = sex;
    }
}
```
- **批改结论**：部分通过 3/4 ｜ 错因：边界遗漏 / 审题遗漏
- **错在哪**：`age>0&&age<150` 把 0 和 150 两个边界都排除在外，需求是 0–150 闭区间；`setSex` 完全没做「性别不能为空」校验，`null` 和 `""` 都能写入。
- **最小修正**：`if (age >= 0 && age <= 150)`；`setSex` 加 `if (sex != null && !sex.isEmpty())`。
- **来源**：[[Day02作业]] · Q21
- **知识点**：封装 · setter 数据校验

> [!success]- 答案与解析
> **参考写法**：
> ```java
> public void setAge(int age) {
>     if (age >= 0 && age <= 150) {
>         this.age = age;
>     }
> }
>
> public void setSex(String sex) {
>     if (sex != null && !sex.isEmpty()) {
>         this.sex = sex;
>     }
> }
> ```
> **解析**：区间校验先想清是开区间还是闭区间——「0-150」含两端，就写 `>= 0 && <= 150`；「不能为空」对 String 要同时挡住 `null` 和空串 `""`。改完用 0、150、-1、151、`null`、`""` 各测一次。
> **依据**：[[06-面向对象-封装、继承、静态]]「封装」；完整参考见 [[Day02作业-参考答案]] Q21。
