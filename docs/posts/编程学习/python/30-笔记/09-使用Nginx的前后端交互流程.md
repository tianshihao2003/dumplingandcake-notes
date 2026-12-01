---
title: "09-使用Nginx的前后端交互流程"
date: 2026-11-30
cover: false
---
## 环境准备

整体分前端、服务端两部分：

![](https://img.tsh520.cn/file/notes/learning/l1maeT2P.webp)

### 前端环境（Nginx）

把 `nginx-ai-partner.zip` 解压到**没有中文、不带空格**的目录：

![](https://img.tsh520.cn/file/notes/learning/Sprh5mSI.webp)

- **启动**：双击 `nginx.exe`，占用 <span style="color:#d83931">88</span> 端口（端口在 `conf/nginx.conf` 里配置）
- **停止**：
  - 方式一：Nginx 目录下开 cmd，执行 `nginx.exe -s stop`
  - 方式二：任务管理器找到 nginx 进程，右键结束


> [!warning] 坑
> Nginx 不会开机自启，**每次关机重开都要手动启动**。

启动后浏览器访问 `http://localhost:88` 就是项目页面：

### 服务端环境（FastAPI）

1. 新建名为 `ai_partner` 的项目

![](https://img.tsh520.cn/file/notes/learning/pbYdYusF.webp)


选 `FastAPI` 模板时，IDE 会自动装好 `fastapi`、`uvicorn`，并生成实例和样例代码：

![](https://img.tsh520.cn/file/notes/learning/zGL3QG5d.webp)

2. 把资料里的 `data` 目录拷到项目目录下（存放基础数据）

![](https://img.tsh520.cn/file/notes/learning/FQVuwMMS.webp)

3. 改实例描述信息 + 加启动代码

```python
from fastapi import FastAPI

app = FastAPI(title="AI智能伴侣", description="一款基于人工智能的情感陪伴应用", version="1.0.0")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

## 前后端交互流程

1. 浏览器请求 `http://localhost:88`，路径后没写资源 → 默认返回 `index.html`
2. 浏览器解析、渲染页面
3. 页面加载完，前端自动请求 `http://localhost:88/api/presets` 拿伴侣预设
4. `conf/nginx.conf` 里配了规则：`/api` 开头的请求转发给 `http://localhost:8000`
5. 服务端处理完把结果给 Nginx，Nginx 再回给前端渲染

![](https://img.tsh520.cn/file/notes/learning/55tAqAqv.webp)

> [!tip] 两个入口别混
> 访问完整项目走前端 `http://localhost:88/`；单独测接口走服务端 `http://localhost:8000/`。