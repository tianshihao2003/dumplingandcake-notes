---
mindmap: true
icon: lucide:mindmap-tree
cover: false
date: 2026-12-27
title: "13-Stream"
---

````mindmap
---
mindmap-title: "13-Stream"
---
## JDK 8 新增 API

### java.util.stream.*

### 专门用来简化集合、数组的数据处理

### tream 大量结合 Lambda 表达式编程，把遍历、过滤、筛选、转换、排序、去重等数据处理操作以流式链式调用完成。
%%w=405%%

### 优势：代码简洁、可读性高，告别大量 for 循环迭代。
%%w=359%%

### ![](https://img.tsh520.cn/file/notes/learning/tW6pSb22.webp)

## 创建对象

### 获取<mark style="background:#ffd43b99">集合的</mark>Stream对象

#### Collection 接口提供默认方法：<mark style="background:#ffd43b99">default Stream<E> stream()</mark>
%%w=404%%

#### <mark style="background:#ffd43b99">所有单列集合</mark>（List、Set）都可以直接调用.stream()得到<mark style="background:#ffd43b99">流对象</mark>
%%w=424%%

#### 语法

```Java
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;

public class Test {
    public static void main(String[] args) {
        List&lt;String> list = new ArrayList<>();
        list.add("aaa");
        list.add("bbb");
        list.add("ccc");
        list.add("ddd");
        // 集合转Stream流
        Stream&lt;String> s1 = list.stream();
    }
}
```

### 获取<mark style="background:#ffd43b99">数组的</mark>Stream对象
- 工具类 <mark style="background:#ffd43b99">Arrays.stream(数组)</mark>：支持引用类型数组、基本数据类型数组<span style="color:#e03e3e">【推荐优先使用】</span> %%w=571%%
- Stream.of(T... element)：静态方法
	- 底层调用Arrays.stream；<mark style="background:#ffd43b99">只支持引用类型数组</mark>，不支持基本类型数组。 %%w=481%%
	- 坑点
		- Stream.of(int[] arr)传入 int 基本类型数组，会把<mark style="background:#ffd43b99">整个数组对象当成一个</mark>元素，不会拆分成数组内数字。处理基本类型数组优先用Arrays.stream()。 %%w=488%%
- 语法
	```Java
	import java.util.Arrays;
	import java.util.stream.Stream;

	public class Test {
	    public static void main(String[] args) {
	        String[] arr = {"aaa", "bbb", "ccc", "ddd"};
	        // 方式1 Arrays.stream(数组)
	        Stream&lt;String> s2 = Arrays.stream(arr);
	        // 方式2 Stream.of(T... element)
	        Stream&lt;String> s3 = Stream.of(arr);
	    }
	}
	```

## Stream流的功能

### Stream 流方法分为三大类
- 中间方法
	- 返回新 Stream 对象，<mark style="background:#ffd43b99">可以继续链式调用</mark>；
	- 惰性执行，调用时并不会立刻执行，要等到终结方法触发才真正执行。 %%w=463%%
- 终结方法
	- 返回值不再是 Stream，流执行完毕，流管道关闭，<mark style="background:#ffd43b99">不能继续调用流方法。</mark> %%w=483%%
- 转换方法
	- 属于<mark style="background:#ffd43b99">终结操作</mark>，把流处理完的数据收集回集合 / 数组。 %%w=393%%

### 终结方法
- 特点: 调用结束后, 流直接关闭，不可复用
- void forEach(Consumer<? super T>action)
	- 括号内容解释
		- Consumer
			- 一个**函数式接口**，代表 “接收一个参数、不返回结果” 的操作（消费型接口）
		- ? super T
			- 通配符泛型，意思是 “`Consumer` 中泛型可以是 `T` 本身，也可以是 `T` 的父类型”
			- ? extends T
				- 可接收 `T` 及其子类型，但通常用于读取场景
			- T
				- 只能接收 `T` 类型的消费者
		- action
			- 方法形参名，指代你传入的那段遍历逻辑（Lambda / 匿名内部类） %%w=439%%
	- 作用：遍历Stream中的元素
- long count()
	- 作用：获取流中元素的个数

## 中间方法

|   |   |   |
|---|---|---|
|返回值|方法名 参数|作用|
|_Stream<R>_|_filter(Predicate<? super T> predicate)_|根据条件过滤元素，保留满足条件的|
|_Stream_|_limit(long maxSize)_|限制取前几个元素|
|_Stream_|_skip(long n)_|跳过前几个元素|
|_Stream_|_distinct()_|去重,采用的Hash去重|
|_Stream_|_sorted()_|自然排序|
|_Stream_|_sorted(比较器)_|比较器排序|
|_Stream<T>_|_static concat(Stream<? extends T> a, Stream<? extends T> b)_|将两个流合并成一个流|
|_Stream<R>_|_map(Function<? super T,? extends R> mapper)_|元素转换，把 T 类型转为 R 类型|
|_Stream<R>_|flatMap(Function<? super T,? extends Stream<? extends R>> mapper)|扁平化处理嵌套集合 / 数组，拆成单层流|

### 补充知识
- Java 源码里习惯用单个大写字母代表不确定的类型 %%w=340%%
- T
	- Type，当前流中元素的原始类型
		- `Stream<String>` 中 `T = String`
- R
	- Result / Return，转换后结果的元素类型
		- `map` 之后新流的元素类型
- E
	- Element，集合元素类型
		- List<E>
- K / V
	- Key / Value，键值对
		- Map<K,V>

### 示例代码1

```Java
package com.itheima.stream;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.function.Predicate;

public class Demo04 {
    public static void main(String[] args) {

        ArrayList&lt;String> names = new ArrayList<>();
        names.add("张三丰");
        names.add("张三");
        names.add("杨戬1234567");
        names.add("张飞12");
        names.add("张飞123");
        names.add("赵云1234");
        names.add("杨戬123456");
        names.add("孙悟空12345");

        System.out.println(names);


        //打印names集合中，姓张的人物姓名
        //filter： 对集合元素筛选，筛选逻辑： 如果结果为真，就留下该元素； 如果结果为假，就过滤掉该元素
        names.stream().filter(t -> t.startsWith("张")).forEach(x->System.out.println(x));

        //留下两个字的人物姓名，打印
        //names.stream().filter(x->x.length()==2).forEach(System.out::println);

        //System.out.println("================================");

        //获取集合中前两个元素，打印
        names.stream().limit(2).forEach(System.out::println);

        //System.out.println("================================");

        //跳过集合中前两个元素，获取后面的元素，打印
        names.stream().skip(2).forEach(System.out::println);

        //System.out.println("================================");

        //去重list集合中重复的元素
        names.stream().distinct().forEach(System.out::println);

        //System.out.println("================================");

        //对集合中的元素排序，自然排序
        names.stream().sorted().forEach(System.out::println);

        System.out.println("================================");
        //想要按照字符的长度排序，升序
        //sorted方法参数返回值：
        //  1. 返回值为int类型
        //  2. 返回值的规则： 如果int=0: 去重, 如果int > 0 o1放后面,o2放前面,  如果int < 0 ，o1继续在前，o2继续在后
        //自定义排序总结：如果想要升序： o1-o2  如果想要降序：o2-o1
        names.stream().sorted((o1,o2) -> o2.length()-o1.length()).forEach(System.out::println);
    }
}
```

### 示例代码2

```Java
package com.itheima.stream;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Stream;

public class Demo06 {
    public static void main(String[] args) {

        ArrayList&lt;String> names = new ArrayList<>();
        names.add("张三丰");
        names.add("张三");
        names.add("杨戬1234567");
        names.add("张飞12");
        names.add("张飞123");
        names.add("赵云1234");
        names.add("杨戬123456");
        names.add("孙悟空12345");

        ArrayList&lt;String> names2 = new ArrayList<>();
        names2.add("张三丰");
        names2.add("张三");

        //concat: 将两个集合元素合并,返回值是stream对象
        //toList: 将stream对象转为list集合
        List&lt;String> list = Stream.concat(names.stream(), names2.stream()).toList();
        System.out.println(list);

        //将names集合中每个元素的长度,收集起来,保存在一个新集合中
        List&lt;Integer> list1 = names.stream().map(x -> x.length()).toList();
        System.out.println(list1);


        //[[],[],[]]   ((),(),())   [(),(),()]
        //一维数组： 数组中存储的元素是具体的数据
        //二维数组： 数组中存储的元素，是一个个一维数组
        String[][] strs = {
                {"张三","李四","王五"},
                {"张三2","李四2","王五2"}
        };
        Arrays.stream(strs).forEach(System.out::println);

        //扁平化处理：
        //String strs2 = {"张三","李四","王五","张三2","李四2","王五2"}
        Arrays.stream(strs).flatMap(x -> Arrays.stream(x)).forEach(System.out::println);

    }
}
```

## 转换方法

| **返回值**    | **方法名 参数**                                    | **作用**                        |
| ---------- | --------------------------------------------- | ----------------------------- |
| `<R,A> R`  | `collect(Collector<? super T,A,R> collector)` | 将流搜集成集合, 可以继续使用集合的功能          |
| List       | toList()                                      | JDK16 新增，直接转为不可变 List 集合      |
| `Object[]` | `toArray()`                                   | 将流转成数组 toArray(String[]::new) |

### 示例代码

```Java
package com.itheima.stream;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

public class Demo07 {
    public static void main(String[] args) {

        ArrayList&lt;String> names = new ArrayList<>();
        names.add("张三丰");
        names.add("张三");
        names.add("杨戬1234567");
        names.add("张飞12");
        names.add("张飞123");
        names.add("赵云1234");
        names.add("杨戬123456");
        names.add("孙悟空12345");


        //将stream转换为list，转换的list是不可变的
        List&lt;String> list1 = names.stream().filter(name -> name.startsWith("张")).toList();
        System.out.println(list1);

        //将stream转换为set, 返回的set是可变的
        Set&lt;String> set1 = names.stream().filter(name -> name.startsWith("张")).collect(Collectors.toSet());
        //将stream转换为list, 转换的list是可变的
        List&lt;String> list2 = names.stream().filter(name -> name.startsWith("张")).collect(Collectors.toList());

        list2.add("张万森");
        System.out.println(list2);


        //将stream转换为数组， 数组默认为Object类型
        //Object[] arrays = names.stream().filter(name -> name.startsWith("张")).toArray();

        //将stream转换为数组， 数组为String类型
        String[] strs = names.stream().filter(name -> name.startsWith("张")).toArray(String[]::new);

    }
}
```

### 注意
- Collectors.toList()返回可变集合；
- JDK16 stream.toList()返回不可变集合，不能 add/remove %%w=388%%

## Stream流的注意事项

### Stream 操作<mark style="background:#ffd43b99">不会修改</mark><span style="color:#e03e3e">原始集合 / 数组</span>

### distinct()去重依赖对象的hashCode()与equals()方法，<mark style="background:#ffd43b99">自定义实体类</mark><span style="color:#e03e3e">必须重写这两个方法</span>，去重才生效。
%%w=371%%
````
