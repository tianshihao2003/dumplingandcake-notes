---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-27
title: "12-匿名内部类、Lambda"
---

````mindmap
---
mindmap-title: "12-匿名内部类、Lambda"
---
## 如何快速创建子类/实现类对象？

### 匿名内部类

### Lambda

### 方法引用

## 匿名内部类

### 本质
- 在代码运行处，动态生成一个已知==接口 / 抽象类 / 普通父类==的子类对象。 %%w=475%%

### 匿名
- 这个子类没有我们手动书写的类名，由 JVM 自动生成类名。 %%w=392%%

### 语法格式

```Java
new 父类/父接口(构造参数){
    // 重写父类或接口中的抽象方法
};
```

### 注意事项

> [!note]
> 1. 匿名内部类依然是真实的类，编译之后会在磁盘生成独立的 `.class` 字节码文件。
> 2. 核心作用：快速生成接口 / 抽象类的子类对象，不需要手动编写独立的`.java`类文件。
> 3. ✅适合场景：抽象方法数量少、逻辑简短、该子类仅使用一次。
> 4. ❌不建议使用场景：
>     1. 需要重写的抽象方法数量≥4 个；
>     2. 方法内部业务逻辑复杂、代码量大；
>     3. 该子类对象需要在多处代码复用。
> 5. 匿名内部类复用性很差，多次使用就应当抽取为独立类。

## Lambda

### JDK 8新增

### 作用
- 专门用来<span style="color:#e03e3e">简化</span><mark style="background:#ffd43b99">函数式接口</mark>的<mark style="background:#ffd43b99">匿名内部类写法</mark>，快速生成函数式接口的<mark style="background:#ffd43b99">实现类</mark>对象。 %%w=526%%
- 函数式接口
	```Java
	@FunctionalInterface
	public interface A{
	    void method();
	}
	```
	- 指的是<mark style="background:#ffd43b99">有且仅有一个</mark><span style="color:#e03e3e">抽象方法的接口</span>
	- <span style="color:#e03e3e">@FunctionalInterface</span>注解

### 语法

``` Java
(抽象方法参数列表)->{
    对唯一的抽象方法的重写
}
//->：Lambda 运算符，读作 “箭头”，分割参数列表与方法体。
```

### 简化规则
- 接口方法如果有参数，<mark style="background:#ffd43b99">参数类型</mark>可以省略不写
- 接口方法如果只有<mark style="background:#ffd43b99">一个参数</mark>，小括号()也可以省略 %%w=330%%
- 如果方法体代码只有<mark style="background:#ffd43b99">一行代码</mark>，可以省略花括号{}不写，同时要省略分号！ %%w=487%%
	- 如果这行代码是return语句，也必须<mark style="background:#ffd43b99">去掉return不写</mark> %%w=351%%

## 匿名内部类和lambda的对比

| 方式         | 适用类型                 | JDK 版本 |
| ---------- | -------------------- | ------ |
| 匿名内部类      | 接口、抽象类、普通父类，允许多个抽象方法 | JDK1.1 |
| Lambda 表达式 | 仅限函数式接口（仅有一个抽象方法）    | JDK8   |
````
