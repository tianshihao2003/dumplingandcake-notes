---
title: "09-保险顾问加入RGA的思路分析"
date: 2026-12-13
cover: false
---
![](https://img.tsh520.cn/file/notes/learning/p7vnDxX3.webp)

**主要步骤**
构建知识库，也就是离线阶段，主要分成四步：

- 解析保险条款PDF文档，转为Markdown
- 切分文档，得到条款片段
- 将条款片段向量化
- 存入向量库
检索回答，也就是在线阶段，分为三步：

- 用户问题向量化
- 根据问题向量检索知识片段
- 根据片段生成答案

**MinerU**

处理PDF文档为指定格式

**切分策略**

1. 文档结构切分
2. 父子块切分
3. 原本的完整条款大块，我们称为**父块**；
4. 切分得来的小块，我们称为**子块**。
5. 为了确保检索精度，避免块过大，真正存入向量库的是**子块**。

**总结一下：**

为了保证保险条款检索的精准度和完整性，我们把条款按节切，作为父块，存入数据库。再把父块切成更小的子块，存入向量库。检索时去向量库检索出子块，再根据子块去数据库查询出父块：

- **子块**：小片段，存入向量库，保证检索精度
    
- **父块**：大片段，存入数据库，保证知识完整度

**数据结构**

- **父块**：存数据库，作用是保存完整的条款内容，用来返回给模型作为生成回答的上下文
- **子块**：存向量库，作用是向量检索，找出与问题相关的片段、父块id

子块结构

先说子块，用于向量检索，所以字段非常简单：

- `id`：子块的唯一标识
- `parent_id`：子块所属的父块id
- `content`：子块内容，用来生成稀疏和稠密向量的
- dense parese

父块保存在数据库，需要有完整的内容，作用有两个：

- 一方面是把文档片段内容给LLM，让它生成答案。
- 另一方面是保留文档片段所属的保险条款信息，用于展示RAG的检索来源，让结果更可信。
![619](https://img.tsh520.cn/file/notes/learning/ogbRAnyu.webp)

- `id`：父块的唯一标识
- `content`：父块内容，是完整的条款章节信息
- `product_id`：条款片段所属的产品id
- `clause_name`：条款名称
- `section_path`：章节路径

**创建`app.rag`包**

创建`app.rag.mdels`模块

内容如下：

```Python
from uuid import UUID

from sqlalchemy import ARRAY, BigInteger, String, Text
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from sqlalchemy.orm import Mapped, mapped_column

from app.common.models import Base, CreateAtMixin


class ParentChunk(Base, CreateAtMixin):
    """父知识块"""

    __tablename__ = "parent_chunks"

    id: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True),
        primary_key=True,
    )
    product_id: Mapped[int] = mapped_column(BigInteger)
    clause_name: Mapped[str] = mapped_column(String(300))
    section_path: Mapped[list[str]] = mapped_column(
        ARRAY(Text),
        default=list,
    )
    content: Mapped[str] = mapped_column(Text)
```

## 完整RAG流程

根据前面的分析，保险知识库的完整的RAG流程是这样的：
![](https://img.tsh520.cn/file/notes/learning/cUN2vVJh.webp)

当然，知识检索的流程还有进一步优化的空间，暂时先这样，后续继续优化。