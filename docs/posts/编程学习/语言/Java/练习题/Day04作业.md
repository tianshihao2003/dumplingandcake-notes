---
title: "Day04作业"
date: 2026-12-26
cover: false
---
## 一、单选题

**1. 以下关于Java数组的说法正确的是（C）**

A. 数组的大小可以动态改变 B. 数组只能存储不同类型的数据

C. 数组是线性数据结构 D. 数组索引从1开始

**2. 下列属于Java数组静态定义方式的是（A）**

A. int[] arr = new int[5]; B. int[] arr = {1,2,3};

C. int arr[] = new int[1]{5}; D. 以上都不是

**3. 以下不属于Java字符串创建方式的是（D）**

A. String s = "test"; 

B. String s = new String("test");

C. String s = new String({'t','e','s','t'}); 

D. String s = new String(123);

**4. String类中** **`length()`** **方法的作用是（C）**

A. 获取字符串占用内存大小 B. 获取字符串字符个数 

C. 修改字符串长度 D. 判断字符串是否为空

**5. 字符串截取方法** **`substring(begin,end)`** **的特点是（B）**

A. 包后不包前 B. 包前不包后 C. 首尾都包含 D. 首尾都不包含

**6. 想要忽略大小写判断两个字符串内容是否一致，需要使用的方法是（C）**

A. equals() B. == C. equalsIgnoreCase() D. contains()

**7. 以下关于String类方法的说法正确的是（C）**

A. replace()方法会修改原字符串 B. substring()方法会改变原串

C. 所有String方法都不会修改原字符串 D. split()方法返回单个字符串

**8. 相比于数组，ArrayList集合的核心优势是（B）**

A. 存储数据类型更多 B. 长度可动态变化 C. 访问速度更快 D. 线程安全

**9. 下列关于List集合的特点描述正确的是（B）**

A. 无序、可重复 B. 有序、可重复 C. 无序、不可重复 D. 有序、不可重复

**10. 遍历ArrayList集合时，以下哪种方式可以安全删除元素（B）**

A. 增强for循环直接删除 B. 迭代器iterator的remove方法

C. 普通for循环正序遍历直接删除不处理索引 D. 以上都可以

**11. 判断ArrayList集合中是否包含指定元素的方法是（C）**

A. get() B. size() C. contains() D. indexOf()

**12. HashSet集合的核心特点是（C）**

A. 有序、可重复 B. 有序、不可重复 C. 无序、不可重复 D. 无序、可重复

**13. HashSet实现对象去重的核心依据是（C）**

A. 仅重写equals方法 B. 仅重写hashCode方法 

C. 同时重写hashCode和equals方法 D. 无需重写任何方法

**14. 关于HashMap集合的特点，说法错误的是（C）**

A. 存储键值对元素 B. 键唯一，值可重复 

C. 键和值都可以重复 D. 是双列集合

**15. HashMap中put方法的特点是（B）**

A. 重复键会新增元素 B. 重复键会覆盖原有值 

C. 重复值会报错 D. 无法存储重复值

**16. 获取HashMap集合中所有键的方法是（不会）**

A. values() B. keySet() C. entrySet() D. get()

**17. Java集合中，单列集合的顶级接口是（C）**

A. List B. Set C. Collection D. Map

**18. 以下哪种不是HashMap的遍历方式（不会）**

A. 遍历keySet获取键再取值 B. 遍历entrySet键值对 

C. 增强for循环直接遍历map D. Lambda forEach遍历

**19. 下列属于int类型对应的包装类的是（A）**

A. Integer B. Int C. Character D. Double

**20. 关于StringBuilder的说法正确的是（B）**

A. 是不可变字符串对象 B. 适合频繁进行字符串拼接、修改操作 

C. 没有反转方法 D. 拼接后会生成新的字符串对象

## 二、简答题

1. 简述Java数组的两大定义方式及区别
	数据类型[] 数组名 = new 数据类型[]{}
	数据类型[] 数组名 = new 数据类型[长度]
	一个是静态初始化，一个是动态初始化。
2. 简述List和Set集合的核心区别
	List集合：可重复、有索引、有顺序、可修改
	Set集合：不可重复、没索引、无顺序
3. 遍历ArrayList集合有哪些方式
	for循环遍历、增强for遍历、迭代器遍历、for-Each遍历
4. 简述HashSet的去重原理
	重写HashSet方法和equse方法
5. 遍历HashMap集合有哪些方式
	迭代器遍历、for循环遍历

## 三、编程题

**1. ArrayList操作**

创建String类型ArrayList集合，添加元素："苹果"、"香蕉"、"橙子"、"葡萄"完成修改第二个元素为"芒果"、删除第一个元素、判断是否包含"橙子"、输出集合长度的操作

**2. ArrayList遍历**

创建存储学生对象的ArrayList集合，学生属性：姓名、年龄，添加3个学生对象，使用迭代器遍历输出所有学生信息

**3. 集合删除实战**

现有集合元素："华为手机"、"小米耳机"、"华为平板"、"苹果手机"、"华为手表"，批量删除所有包含“华为”的元素，使用迭代器方式实现

**4. HashSet去重**

创建自定义Person类（姓名、年龄），重写hashCode和equals方法，向HashSet中添加2个属性完全相同的Person对象，验证去重效果，遍历输出集合元素

**5. HashMap**

定义字符串数组 `String[] data = {"语文-90","数学-95","英语-88"}`，遍历数组，将科目作为键、分数作为值存入HashMap
最后使用Lambda方式遍历输出所有成绩信息

## 扩展题目： 完成下面的题目【可参考答案】

1. **模拟用户登录**

需求说明:

- 系统预设正确账号：`itheima`，密码：`123456`
- 控制台接收用户输入账号密码进行校验
- 最多允许 3 次登录尝试
    - 登录成功：输出 `欢迎进入系统!`，程序结束
    - 登录失败：提示剩余尝试次数；3 次全部失败，输出登录失败并结束程序

```Java
import java.util.Scanner;

/**
 * 模拟控制台用户登录案例
 */
public class StringLoginDemo {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        // 系统预设账号密码
        final String USER_NAME = "itheima";
        final String PASSWORD = "123456";
        // 记录登录失败次数
        int failCount = 0;
        // 最多3次机会，循环接收输入
        while (true) {
            System.out.print("请输入您的账户名：");
            String inputName = scanner.next();
            System.out.print("请输入您的密码：");
            String inputPwd = scanner.next();

            // 账号密码校验，使用equals做内容比对
            if (USER_NAME.equals(inputName) && PASSWORD.equals(inputPwd)) {
                System.out.println("欢迎进入系统!");
                break;
            } else {
                failCount++;
                // 三次机会耗尽
                if (failCount >= 3) {
                    System.out.println("登录失败，尝试次数已用尽！");
                    break;
                } else {
                    System.out.println("账户或者密码有误，剩余"+(3 - failCount)+" 次机会，请重新输入", );
                }
            }
        }
    }
}
```

2. **将字符串的所有的数字累加:**

```Java
public class Test {

    public static void main(String[] args) {

        String s1 = "1123,12,3,123,12,312,2";
        //1.利用字符串的split切割, 按照逗号切割  ===> String[] numbers;
        String[] arr = s1.split(",");
        //2.定义求和变量int sum = 0;
        int num = 0;
        //3.将String类型的数据转成基本数据类型, 然后在和求和变量进行运算
        for (String s : arr) {
            int each = Integer.parseInt(s);
            num+=each;
        }
        System.out.println(num);
    }
}
```

3. **使用Map统计订单**

已知有一堆订单, 其中订单包含订单的下单人, 订单金额, 订单的分类, 请统计所有的订单中每一类订单的数量

定义订单类

```Java
package cn.itcast.map;

public class Order {
    //订单下单人
    private String name;
    //种类
    private String  category;
    //价格
    private double amount;

    public Order() {
    }

    public Order(String name, String category, double amount) {
        this.name = name;
        this.category = category;
        this.amount = amount;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    @Override
    public String toString() {
        return "Order{" +
                "name='" + name + '\'' +
                ", category='" + category + '\'' +
                ", amount=" + amount +
                '}';
    }
}
```

定义测试类完成操作

```Java
public class Test2 {

    public static void main(String[] args) {
        List<Order> list = new ArrayList<>();
        list.add(new Order("小王", "咖啡", 10));
        list.add(new Order("小张", "咖啡", 10));
        list.add(new Order("小花", "奶茶", 10));
        list.add(new Order("大壮", "奶茶", 20));
        list.add(new Order("大嘴", "果茶", 22));
        list.add(new Order("大脚", "果茶", 4));
        list.add(new Order("小可爱", "果茶", 3));
        /*
            咖啡 2
            奶茶: 2
            果茶: 3
         */
        //统计每一类饮品的消费个数
        Map<String, Integer> map = new HashMap<>();

        //遍历所有的订单, 拿到每一个订单, 去map集合中查询是否有类型的订单, 包含: 将其原来的个数+1, 不包含: 设置类型的数量1
        for (Order order : list) {
            //获取订单的类别
            String category = order.getCategory();
            //判断map集合中是否存在这个类别
            if(map.containsKey(category)){
                // 存在, 将原来的次数+1, 在存入
                map.put(category, map.get(category)+1);
            }else{
                //不存在
                map.put(category, 1);
            }
        }
        System.out.println(map);
    }
}
```

4. **Map收集遍历**

现有字符串数组如下: String[] bookArr = {"《红楼梦》-曹雪芹","《西游记》-吴承恩","《三国演义》-罗贯中","《水浒传》-施耐庵"} 请将字符串中的书名提取为Map集合的键，将作者提取为Map集合的值；最后遍历Map打印键值对元素内容

```Java
package com.itheima.c_map;

import java.util.HashMap;
import java.util.Map;

/*
现有字符串数组如下: String[] bookArr = {"《红楼梦》-曹雪芹","《西游记》-吴承恩","《三国演义》-罗贯中","《水浒传》-施耐庵"};
请将字符串中的书名提取为Map集合的键，将作者提取为Map集合的值；最后遍历Map打印键值对元素内容
*/
public class Demo3 {
    public static void main(String[] args) {
        //1. 定义一个Map来接收数据
        Map<String, String> map = new HashMap<>();

        //2. 将数组遍历,得到每个元素
        String[] bookArr = {"《红楼梦》-曹雪芹", "《西游记》-吴承恩", "《三国演义》-罗贯中", "《水浒传》-施耐庵"};
        for (String s : bookArr) {
            //s---> "《红楼梦》-曹雪芹"
            String[] split = s.split("-");//[《红楼梦》,曹雪芹]
            String name = split[0];//《红楼梦》
            String author = split[1];//曹雪芹
            map.put(name, author);
        }

        //3. 打印map
        map.forEach((key, value) -> {
            System.out.println("书名:" + key + ",作者:" + value);
        });
    }
}
```