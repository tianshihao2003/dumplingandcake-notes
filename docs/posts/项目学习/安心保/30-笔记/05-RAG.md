---
title: "05-RAG"
date: 2026-12-10
cover: false
---
# 思维导图
![[学习笔记/项目学习/安心保/30-笔记/思维导图/RAG]]
# 笔记

## LangChain提供了丰富的**文档加载器**（**Document Loaders**）

- **Webpages**: 将网页内容加载为Document，例如WebBaseLoader
- **PDFs**: 将PDF文件加载为Document，例如PyPDF、OpenDataLoader PDF
- **CommonFiles**: 各种常见文件类型加载为Document，例如TextLoader、CSVLoader
- **Social platforms**: 从社交媒体加载文档，例如Twitter、Reddit
- **Messaging services**: 从消息平台加载文档，例如Telegram、WhatsApp、Discord
更多文档加载器参考[LangChain官网](https://docs.langchain.com/oss/python/integrations/document_loaders#all-document-loaders)

## 使用MinerU

### 配置TOKEN(.env)
```Python
# MinerU
MINERU_TOKEN=sk-dvxHfoIjDAlhat0iTobAh
```

修改`app.core.config.py`文件，添加一个RAG有关的配置类，添加`mineru_token`配置项：

```Python
class RAGSettings(EnvSettings):
    """RAG相关配置"""
    mineru_token: str = Field(alias="MINERU_TOKEN")

class Settings(BaseSettings):
    app: AppSettings = Field(default_factory=AppSettings)
    db: DatabaseSettings = Field(default_factory=DatabaseSettings)
    llm: LLMSettings = Field(default_factory=LLMSettings)
    logging: LoggingSettings = Field(default_factory=LoggingSettings)
    rag: RAGSettings = Field(default_factory=RAGSettings)
```

### 使用MinerU
MinerU的API是基于Http协议，理论上我们可以直接基于Http请求调用（麻烦）
这里重点说两种：
- **SDK** : 原生SDK，兼容性最好，可以自由的处理MinerU解析好的markdown、images、json
- **LangChain** : 完美适配LangChain，但解析PDF时只能得到markdown，其它内容无法获取

SDK用法

```Plain
uv add mineru-open-sdk==0.2.5
```
Flash模式：
```Python
from mineru import MinerU

# 创建客户端，Flash 模式，无需Token
client = MinerU()
# 解析文件
result = client.flash_extract("./resources/sample.pdf")

# 获取markdown
print(result.markdown)
# 保存到本地
result.save_markdown("./resources/r2.md")
```
Precision模式：
```Python
from mineru import MinerU
from app.core.config import settings

# 创建客户端，Precision 模式，需要Token
client = MinerU(settings.rag.mineru_token)

# 解析文件
result = client.extract("./resources/sample.pdf",model="pipeline")

# 获取markdown
print(result.markdown)
# 输出到本地
# result.save_markdown("./resources/r3.md", with_images=True)
```
OCR功能
对于扫描件类型的PDF，MinerU处理起来也毫不费力，只需要把OCR参数改为True即可：
```Python
from mineru import MinerU
from app.core.config import settings

# 创建客户端，Precision 模式，需要Token
client = MinerU(settings.rag.mineru_token)
# 解析文件，支持各种自定义参数，例如：ocr、
result = client.extract('./resources/small_ocr.pdf', ocr=True)

# 获取markdown
print(result.markdown)
```
MinerU不仅处理PDF是一把好手，它也能处理Html、ppt、pptx、doc、docx、xls、xlsx、图片等多种格式，理论上有这一种加载器就能满足99%的企业需求了。
更何况还免费，真香！

## 常见的文档切分策略如下

|策略名称|核心原理|✅ 优点|❌ 缺点|适用场景|
|---|---|---|---|---|
|**固定长度切分**|按预设字符数或Token数切分|实现简单，速度快，可预测。|易在句子中间截断，严重破坏语义完整性。或者出现超大块。|日志、代码等结构不敏感文本；或作为性能基线。|
|**递归切分**|按优先级分隔符（如段落`\n\n` > 句子`。`）逐级递归分割，直至满足大小要求。|尊重文档结构，语义完整性好，能动态调整。|对无标准分隔符的文本效果下降。|**通用首选**，适用于报告、文章等大多数规范文档。|
|**语义切分**|用嵌入模型计算相邻句子相似度，在低于阈值时切分，识别主题转折点。|最大限度保持语义连贯性，分块质量高。|计算成本高，依赖嵌入模型精度。|对语义完整性要求极高的场景，如学术论文、法律文件。|
|**结构感知切分**|利用文档元数据（如Markdown/HTML标题）识别逻辑区块进行切分。|天然符合文档组织逻辑，结构清晰准确。|需要格式良好的文档，灵活性受限。|Markdown、网页等有清晰原生结构的文档。|
|**滑动窗口切分**|固定窗口，通过高重叠率（如20%）滑动生成连续分块，保留上下文。|上下文连接紧密，避免信息断裂。|冗余度高，存储和计算开销大。|可以与其它策略结合|
