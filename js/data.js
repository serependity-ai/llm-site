const QUIZ_DATA = {
  "Prompt Chaining": {
    "name": "提示词链",
    "nameEn": "Prompt Chaining",
    "questions": [
      {
        "id": "Prompt Chaining-1",
        "num": 1,
        "type": "single",
        "question": "提示词链(Prompt Chaining)也被称为以下哪种模式?",
        "options": [
          {
            "label": "A",
            "text": "适配器模式"
          },
          {
            "label": "B",
            "text": "管道模式(Pipeline pattern)"
          },
          {
            "label": "C",
            "text": "观察者模式"
          },
          {
            "label": "D",
            "text": "工厂模式"
          }
        ],
        "answer": "B",
        "explanation": "提示词链有时被称为管道模式(Pipeline pattern)，因为它将复杂任务分解为一系列顺序处理的子任务，类似于计算流水线的处理方式。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-2",
        "num": 2,
        "type": "single",
        "question": "在使用单一复杂提示词处理多维度任务时，以下哪项不是常见的LLM问题?",
        "options": [
          {
            "label": "A",
            "text": "指令忽略"
          },
          {
            "label": "B",
            "text": "上下文偏离"
          },
          {
            "label": "C",
            "text": "过度拟合"
          },
          {
            "label": "D",
            "text": "幻觉"
          }
        ],
        "answer": "C",
        "explanation": "过度拟合是机器学习模型训练时的问题，而非LLM处理单一复杂提示词时的典型问题。教材中列举的问题包括:指令忽略、上下文偏离、错误传播、上下文窗口不足和幻觉。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-3",
        "num": 3,
        "type": "single",
        "question": "在提示词链中，确保步骤之间数据传递可靠性的关键实践是什么?",
        "options": [
          {
            "label": "A",
            "text": "使用更强大的LLM模型"
          },
          {
            "label": "B",
            "text": "指定结构化输出格式(如JSON或XML)"
          },
          {
            "label": "C",
            "text": "增加提示词的长度"
          },
          {
            "label": "D",
            "text": "减少链中的步骤数量"
          }
        ],
        "answer": "B",
        "explanation": "提示词链的可靠性高度依赖于步骤之间传递的数据完整性。指定结构化输出格式(如JSON或XML)确保机器可解析性，支持精确解析并无歧义插入后续提示，最小化自然语言解释错误。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-4",
        "num": 4,
        "type": "single",
        "question": "在LangChain中，以下哪个组件用于将LLM的消息输出转换为简单字符串?",
        "options": [
          {
            "label": "A",
            "text": "ChatPromptTemplate"
          },
          {
            "label": "B",
            "text": "ChatOpenAI"
          },
          {
            "label": "C",
            "text": "StrOutputParser"
          },
          {
            "label": "D",
            "text": "OutputParser"
          }
        ],
        "answer": "C",
        "explanation": "StrOutputParser( )是LangChain中的组件，专门用于将LLM的消息输出转换为简单字符串，便于在链中传递和处理。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-5",
        "num": 5,
        "type": "single",
        "question": "上下文工程(Context Engineering)与传统提示工程的主要区别是什么?",
        "options": [
          {
            "label": "A",
            "text": "上下文工程只关注单一查询的措辞优化"
          },
          {
            "label": "B",
            "text": "上下文工程扩展到构建多层信息环境"
          },
          {
            "label": "C",
            "text": "上下文工程不需要外部数据"
          },
          {
            "label": "D",
            "text": "上下文工程只适用于小型语言模型"
          }
        ],
        "answer": "B",
        "explanation": "上下文工程代表着传统提示工程的重大演进:从单纯优化即时查询措辞，扩展到构建多层信息环境，包括系统提示词、外部数据集成和隐式数据融合。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-6",
        "num": 6,
        "type": "single",
        "question": "在\"信息处理工作流\"中，提示词链的典型第一步操作是什么?",
        "options": [
          {
            "label": "A",
            "text": "从文档中提取特定实体"
          },
          {
            "label": "B",
            "text": "从URL或文档中提取文本内容"
          },
          {
            "label": "C",
            "text": "生成最终报告"
          },
          {
            "label": "D",
            "text": "查询数据库"
          }
        ],
        "answer": "B",
        "explanation": "在信息处理工作流中，典型的第一步是从给定的URL或文档中提取文本内容，然后才是后续的总结、提取实体、搜索知识库和生成报告等步骤。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-7",
        "num": 7,
        "type": "single",
        "question": "以下哪个场景最适合使用提示词链模式?",
        "options": [
          {
            "label": "A",
            "text": "简单的问答任务"
          },
          {
            "label": "B",
            "text": "需要多步推理和信息检索的复杂问题回答"
          },
          {
            "label": "C",
            "text": "单轮翻译任务"
          },
          {
            "label": "D",
            "text": "简单的文本分类"
          }
        ],
        "answer": "B",
        "explanation": "提示词链适用于当任务对于单个提示词过于复杂、涉及多个不同的处理阶段、需要在步骤之间与外部工具交互，或者需要执行多步推理并维护状态的场景。选项B准确描述了教材中提到的\"复杂查询回答\"场景，即回答需要多步推理或信息检索的复杂问题。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-8",
        "num": 8,
        "type": "single",
        "question": "在提示词链的实现中，以下哪个框架特别适合处理状态化和循环计算?",
        "options": [
          {
            "label": "A",
            "text": "LangChain"
          },
          {
            "label": "B",
            "text": "LangGraph"
          },
          {
            "label": "C",
            "text": "NumPy"
          },
          {
            "label": "D",
            "text": "Pandas"
          }
        ],
        "answer": "B",
        "explanation": "LangChain为线性序列提供基础抽象，而LangGraph扩展了这些能力以支持状态化和循环计算，这对于实现更复杂的Agent行为是必需的。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-9",
        "num": 9,
        "type": "single",
        "question": "在内容生成工作流中，以下哪项是典型的正确顺序?",
        "options": [
          {
            "label": "A",
            "text": "起草 → 大纲 → 构思 → 修订"
          },
          {
            "label": "B",
            "text": "构思 → 大纲 → 起草 → 修订"
          },
          {
            "label": "C",
            "text": "修订 → 起草 → 大纲 → 构思"
          },
          {
            "label": "D",
            "text": "大纲 → 构思 → 修订 → 起草"
          }
        ],
        "answer": "B",
        "explanation": "内容生成工作流的典型顺序是:生成主题想法(构思)→ 生成详细大纲 → 根据大纲编写草稿 → 审查和完善草稿。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-10",
        "num": 10,
        "type": "single",
        "question": "在代码生成工作流中，以下哪项不是典型的步骤?",
        "options": [
          {
            "label": "A",
            "text": "生成伪代码或大纲"
          },
          {
            "label": "B",
            "text": "编写初始代码草稿"
          },
          {
            "label": "C",
            "text": "识别潜在错误或改进领域"
          },
          {
            "label": "D",
            "text": "训练一个新的语言模型"
          }
        ],
        "answer": "D",
        "explanation": "代码生成工作流包括:理解请求并生成伪代码、编写初始草稿、识别错误或改进领域、重写或完善代码、添加文档或测试用例。训练新的语言模型不属于这个流程。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-11",
        "num": 11,
        "type": "multiple",
        "question": "提示词链模式的核心特点包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "将复杂问题分解为更小的子问题序列"
          },
          {
            "label": "B",
            "text": "每个子问题通过专门设计的提示词处理"
          },
          {
            "label": "C",
            "text": "一个步骤的输出作为下一个步骤的输入"
          },
          {
            "label": "D",
            "text": "所有步骤必须同时执行"
          }
        ],
        "answer": "ABC",
        "explanation": "提示词链采用分而治之策略:将原始复杂问题分解为更小、更易管理的子问题序列，每个子问题通过专门设计的提示词单独处理，输出作为输入传递给链中后续提示词。步骤是顺序执行的，而非同时执行。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-12",
        "num": 12,
        "type": "multiple",
        "question": "使用单一复杂提示词处理多维度任务可能导致哪些问题?",
        "options": [
          {
            "label": "A",
            "text": "指令忽略"
          },
          {
            "label": "B",
            "text": "上下文偏离"
          },
          {
            "label": "C",
            "text": "错误传播"
          },
          {
            "label": "D",
            "text": "上下文窗口不足"
          },
          {
            "label": "E",
            "text": "幻觉"
          }
        ],
        "answer": "ABCDE",
        "explanation": "教材明确列举了单一提示词处理复杂任务时的五个常见问题:指令忽略、上下文偏离、错误传播、上下文窗口不足和幻觉。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-13",
        "num": 13,
        "type": "multiple",
        "question": "上下文工程的核心组件包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "系统提示词"
          },
          {
            "label": "B",
            "text": "外部数据集成(检索文档、工具输出)"
          },
          {
            "label": "C",
            "text": "隐式数据融合"
          },
          {
            "label": "D",
            "text": "模型架构优化"
          }
        ],
        "answer": "ABC",
        "explanation": "上下文工程的核心组件包括:系统提示词(定义AI操作参数的基础指令)、外部数据集成(检索文档和工具输出)、隐式数据融合(结合用户身份、交互历史和环境状态等)。模型架构优化不属于上下文工程的范畴。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-14",
        "num": 14,
        "type": "multiple",
        "question": "以下哪些是提示词链的实际应用场景?",
        "options": [
          {
            "label": "A",
            "text": "信息处理工作流"
          },
          {
            "label": "B",
            "text": "复杂查询回答"
          },
          {
            "label": "C",
            "text": "数据提取和转换"
          },
          {
            "label": "D",
            "text": "内容生成工作流"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材中列举的提示词链实际应用包括:信息处理工作流、复杂查询回答、数据提取和转换、内容生成工作流、具有状态的对话Agent、代码生成和完善、多模态和多步推理。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-15",
        "num": 15,
        "type": "multiple",
        "question": "在数据提取和转换工作流中，如果首次提取失败或数据不完整，可以采取哪些措施?",
        "options": [
          {
            "label": "A",
            "text": "检查是否提取了所有必需字段"
          },
          {
            "label": "B",
            "text": "检查字段是否满足格式要求"
          },
          {
            "label": "C",
            "text": "制作新提示词要求模型专门查找缺失信息"
          },
          {
            "label": "D",
            "text": "放弃提取任务"
          }
        ],
        "answer": "ABC",
        "explanation": "在数据提取和转换工作流中，如果字段缺失或格式错误，可以制作新提示词要求模型专门查找缺失/格式错误的信息，可能提供失败尝试的上下文，然后再次验证结果。放弃任务不是合理的措施。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-16",
        "num": 16,
        "type": "multiple",
        "question": "以下哪些框架可以用于实现提示词链?",
        "options": [
          {
            "label": "A",
            "text": "LangChain"
          },
          {
            "label": "B",
            "text": "LangGraph"
          },
          {
            "label": "C",
            "text": "Crew AI"
          },
          {
            "label": "D",
            "text": "Google Agent Development Kit (ADK)"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材明确提到，诸如LangChain、LangGraph、Crew AI和Google Agent Development Kit (ADK)等框架提供了用于构建和执行多步过程的结构化环境。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-17",
        "num": 17,
        "type": "multiple",
        "question": "提示词链模式相比单一提示词的优势包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "更容易理解和调试每个单独步骤"
          },
          {
            "label": "B",
            "text": "整个过程更加健壮和可解释"
          },
          {
            "label": "C",
            "text": "每一步都可以精心设计和优化"
          },
          {
            "label": "D",
            "text": "产生更准确和聚焦的输出"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材指出，通过分解复杂任务，更容易理解和调试每个单独的步骤，使整个过程更加健壮和可解释。链中的每一步都可以精心设计和优化，专注于更大问题的特定方面，从而产生更准确和聚焦的输出。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-18",
        "num": 18,
        "type": "multiple",
        "question": "在具有状态的对话Agent中，提示词链可以用于实现哪些功能?",
        "options": [
          {
            "label": "A",
            "text": "识别用户意图和关键实体"
          },
          {
            "label": "B",
            "text": "更新对话状态"
          },
          {
            "label": "C",
            "text": "基于当前状态生成响应"
          },
          {
            "label": "D",
            "text": "识别下一个所需的信息片段"
          }
        ],
        "answer": "ABCD",
        "explanation": "在具有状态的对话Agent中，提示词链可以:处理用户话语并识别意图和关键实体、使用意图和实体更新对话状态、基于当前状态生成响应和/或识别下一个所需的信息片段。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-19",
        "num": 19,
        "type": "multiple",
        "question": "以下哪些是提示词链模式的关键要点?",
        "options": [
          {
            "label": "A",
            "text": "任务分解"
          },
          {
            "label": "B",
            "text": "链式处理"
          },
          {
            "label": "C",
            "text": "可靠性提升"
          },
          {
            "label": "D",
            "text": "框架支持"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材总结的提示词链关键要点包括:任务分解(将复杂任务拆解为聚焦步骤序列)、链式处理(每步使用前步输出作为输入)、可靠性提升(显著增强复杂语言交互的可控性和稳定性)、框架支持(LangChain/LangGraph和Google ADK等提供工具支持)。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-20",
        "num": 20,
        "type": "multiple",
        "question": "在提示词链中，以下哪些做法有助于提高输出质量?",
        "options": [
          {
            "label": "A",
            "text": "为模型分配不同的角色"
          },
          {
            "label": "B",
            "text": "使用结构化输出格式"
          },
          {
            "label": "C",
            "text": "在每个步骤中集成外部工具"
          },
          {
            "label": "D",
            "text": "尽可能减少链的长度"
          }
        ],
        "answer": "ABC",
        "explanation": "教材提到可以为模型分配不同角色(如市场分析师、贸易分析师、专业文档撰写者)以确保各步骤准确性;使用结构化输出格式确保数据完整性;在每一步集成外部知识、API或数据库以扩展能力。链的长度应根据任务复杂度决定，而非一味追求最短。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-21",
        "num": 21,
        "type": "judge",
        "question": "提示词链仅适用于文本处理任务，不能用于代码生成或图像分析。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "提示词链是一种多用途模式，适用于广泛的场景，包括代码生成和完善、多模态和多步推理(如分析包含图片、标签和表格的复杂数据)，远不止文本处理。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-22",
        "num": 22,
        "type": "judge",
        "question": "在提示词链中，一个步骤的输出作为下一个步骤的输入，这种信息传递建立了依赖链。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "教材明确指出，一个步骤的输出作为下一个步骤的输入至关重要。这种信息传递建立了依赖链(因此得名)，其中先前操作的上下文和结果指导后续处理。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-23",
        "num": 23,
        "type": "judge",
        "question": "结构化输出格式(如JSON或XML)在提示词链中是可选的，对系统可靠性影响不大。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "结构化输出格式在提示词链中至关重要。教材明确指出，提示词链的可靠性高度依赖于步骤之间传递的数据完整性。结构化格式确保机器可解析性，是最小化自然语言解释错误、构建健壮多步骤LLM系统的关键组件。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-24",
        "num": 24,
        "type": "judge",
        "question": "LangChain提供基础抽象用于线性序列，而LangGraph扩展了这些能力以支持状态化和循环计算。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "教材明确指出，LangChain为线性序列提供基础抽象，而LangGraph扩展了这些能力以支持状态化和循环计算，这对于实现更复杂的Agent行为是必需的。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-25",
        "num": 25,
        "type": "judge",
        "question": "上下文工程认为模型输出的质量主要依赖于模型架构本身，而非所提供的上下文。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "上下文工程的方法论断言，模型输出的质量较少依赖于模型架构本身，而更多依赖于所提供上下文的丰富性。核心原则表明:即使高级模型在有限或不良构建的操作环境下也会表现不佳。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-26",
        "num": 26,
        "type": "judge",
        "question": "在复杂操作中，并行处理收集独立数据与链式调用处理依赖步骤可以结合使用。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "教材以自动化研究Agent为例说明:从多个来源提取信息的任务可以并发执行(并行处理)，但后续的整合数据、综合成草稿和审查完善阶段存在逻辑依赖关系，需应用提示词链式调用。因此复杂操作常结合这两种方法。教材原文明确指出:\"因此复杂操作常结合并行处理收集独立数据与链式调用处理依赖步骤。\"",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-27",
        "num": 27,
        "type": "judge",
        "question": "提示词链中的每个步骤必须直接调用LLM，不能包含纯处理逻辑。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "提示词链中的步骤可以是LLM调用，也可以是处理逻辑。例如在数据提取工作流中，检查是否提取了所有必需字段以及验证格式要求的处理步骤不需要调用LLM。链式处理包括\"每步使用前步输出作为输入，执行LLM调用或处理逻辑\"。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-28",
        "num": 28,
        "type": "judge",
        "question": "提示词链是构建复杂AI智能体的基础技术。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "教材明确指出，提示词链的重要性超越了简单的问题解决。它是构建复杂AI智能体的基础技术。这些智能体可以利用提示词链在动态环境中自主规划、推理和行动。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-29",
        "num": 29,
        "type": "judge",
        "question": "在LangChain中，使用LCEL(LangChain Expression Language)可以优雅地链接各组件构建处理链。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "教材在代码示例说明中提到，利用LangChain表达式语言(LCEL)优雅链接各组件:extraction_chain执行初始提取，full_chain将提取结果输入转换提示词。",
        "topic": "提示词链"
      },
      {
        "id": "Prompt Chaining-30",
        "num": 30,
        "type": "judge",
        "question": "提示词链模式要求所有步骤必须成功执行，无法处理条件性步骤或循环。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "提示词链支持条件性步骤和循环。教材在数据提取和转换工作流示例中明确展示了条件性步骤:如果字段缺失或格式错误，制作新提示词要求模型专门查找缺失信息，并说明\"如有必要重复\"。更复杂的条件分支和循环可以结合LangGraph等框架实现。",
        "topic": "提示词链"
      }
    ]
  },
  "Routing & Prompting": {
    "name": "路由与高级提示",
    "nameEn": "Routing & Prompting",
    "questions": [
      {
        "id": "Routing & Prompting-1",
        "num": 1,
        "type": "single",
        "question": "路由模式的核心作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "实现顺序执行的线性工作流"
          },
          {
            "label": "B",
            "text": "将条件逻辑引入Agent的操作框架，实现动态决策"
          },
          {
            "label": "C",
            "text": "提高LLM的生成速度"
          },
          {
            "label": "D",
            "text": "减少系统内存占用"
          }
        ],
        "answer": "B",
        "explanation": "路由模式的核心作用是将条件逻辑引入Agent的操作框架，使系统能够从固定的执行路径转变为动态评估特定标准并选择后续操作的模型。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-2",
        "num": 2,
        "type": "single",
        "question": "以下哪种路由方式使用向量嵌入来比较查询与不同路由的相似度?",
        "options": [
          {
            "label": "A",
            "text": "基于LLM的路由"
          },
          {
            "label": "B",
            "text": "基于嵌入的路由"
          },
          {
            "label": "C",
            "text": "基于规则的路由"
          },
          {
            "label": "D",
            "text": "基于机器学习模型的路由"
          }
        ],
        "answer": "B",
        "explanation": "基于嵌入的路由将输入查询转换为向量嵌入，然后与代表不同路由的嵌入进行比较，查询被路由到嵌入最相似的路由，适用于语义路由场景。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-3",
        "num": 3,
        "type": "single",
        "question": "在LangChain代码示例中，coordinator_router_chain的主要功能是什么?",
        "options": [
          {
            "label": "A",
            "text": "直接处理用户请求"
          },
          {
            "label": "B",
            "text": "调用预订处理程序"
          },
          {
            "label": "C",
            "text": "分析用户请求并输出分类标签"
          },
          {
            "label": "D",
            "text": "生成最终响应文本"
          }
        ],
        "answer": "C",
        "explanation": "coordinator_router_chain利用ChatPromptTemplate指示语言模型将传入的用户请求分类为指定类别之一(如'booker'、'info'或'unclear')，它的输出是分类标签而非最终处理结果。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-4",
        "num": 4,
        "type": "single",
        "question": "基于规则的路由相比基于LLM的路由有什么显著特点?",
        "options": [
          {
            "label": "A",
            "text": "更灵活，能处理细微或新颖输入"
          },
          {
            "label": "B",
            "text": "更快、更确定，但灵活性较差"
          },
          {
            "label": "C",
            "text": "需要更多的计算资源"
          },
          {
            "label": "D",
            "text": "必须使用神经网络"
          }
        ],
        "answer": "B",
        "explanation": "基于规则的路由使用预定义规则或逻辑(如if-else语句)，可以比基于LLM的路由更快、更确定，但在处理细微或新颖输入方面的灵活性较差。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-5",
        "num": 5,
        "type": "single",
        "question": "在Google ADK示例中，协调器Agent如何实现向子Agent的委托?\n\nbooking_agent = Agent(name=\"Booker\", tools=[...])\ninfo_agent = Agent(name=\"Info\", tools=[...])\ncoordinator = Agent(\nname=\"Coordinator\",\ninstruction=\"分析请求并委托给适当Agent...\",\nsub_agents=[booking_agent, info_agent]\n)",
        "options": [
          {
            "label": "A",
            "text": "通过手动调用子Agent的方法"
          },
          {
            "label": "B",
            "text": "通过定义sub_agents属性启用自动流机制"
          },
          {
            "label": "C",
            "text": "通过外部配置文件"
          },
          {
            "label": "D",
            "text": "通过数据库查询"
          }
        ],
        "answer": "B",
        "explanation": "在Google ADK中，协调器Agent通过定义sub_agents属性启用LLM驱动的自动委托(自动流)机制，框架会自动将请求路由到适当的子Agent。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-6",
        "num": 6,
        "type": "single",
        "question": "RunnableBranch在LangChain路由实现中的作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "生成用户提示词"
          },
          {
            "label": "B",
            "text": "解析LLM输出"
          },
          {
            "label": "C",
            "text": "根据路由链的输出将请求分发到相应处理程序"
          },
          {
            "label": "D",
            "text": "创建语言模型实例"
          }
        ],
        "answer": "C",
        "explanation": "RunnableBranch接收路由链的输出(决策标签)，然后根据这个输出将原始输入请求路由到相应的处理函数(如booking_handler、info_handler等)。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-7",
        "num": 7,
        "type": "single",
        "question": "以下哪种场景最适合使用路由模式?",
        "options": [
          {
            "label": "A",
            "text": "只需要按固定顺序执行的简单任务"
          },
          {
            "label": "B",
            "text": "需要根据用户意图选择不同工作流的客户服务系统"
          },
          {
            "label": "C",
            "text": "单一功能的文本生成应用"
          },
          {
            "label": "D",
            "text": "仅进行数值计算的程序"
          }
        ],
        "answer": "B",
        "explanation": "路由模式最适合需要根据用户输入或当前状态在多个不同的工作流、工具或子Agent之间做出决策的场景，如客户服务机器人区分不同类型的查询。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-8",
        "num": 8,
        "type": "single",
        "question": "基于机器学习模型的路由与基于嵌入的路由的关键区别是什么?",
        "options": [
          {
            "label": "A",
            "text": "是否使用向量表示"
          },
          {
            "label": "B",
            "text": "是否经过监督微调过程"
          },
          {
            "label": "C",
            "text": "是否需要LLM参与"
          },
          {
            "label": "D",
            "text": "是否支持多语言"
          }
        ],
        "answer": "B",
        "explanation": "基于机器学习模型的路由采用判别模型(如分类器)，关键特征是监督微调过程，该过程调整模型参数以创建专门的路由功能，而基于嵌入的路由主要依赖语义相似度匹配。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-9",
        "num": 9,
        "type": "single",
        "question": "在LangGraph框架中，路由决策通常依赖于什么?",
        "options": [
          {
            "label": "A",
            "text": "只有当前输入"
          },
          {
            "label": "B",
            "text": "整个系统的累积状态"
          },
          {
            "label": "C",
            "text": "固定的配置文件"
          },
          {
            "label": "D",
            "text": "随机选择"
          }
        ],
        "answer": "B",
        "explanation": "LangGraph基于状态的图架构特别适合复杂路由场景，其中决策取决于整个系统的累积状态，而不仅仅是当前输入。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-10",
        "num": 10,
        "type": "single",
        "question": "以下关于路由模式的描述，哪项是错误的?",
        "options": [
          {
            "label": "A",
            "text": "路由可以在Agent操作周期的多个节点实现"
          },
          {
            "label": "B",
            "text": "路由只能在工作流开始时应用"
          },
          {
            "label": "C",
            "text": "路由可以将查询定向到专门的处理程序或工具链"
          },
          {
            "label": "D",
            "text": "路由支持在子程序期间选择最合适的工具"
          }
        ],
        "answer": "B",
        "explanation": "路由机制可以在Agent操作周期内的多个节点实现，包括开始时对主要任务分类、在处理链内的中间点确定后续操作，或在子程序期间选择最合适的工具，不仅限于开始时。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-11",
        "num": 11,
        "type": "single",
        "question": "Zero-shot提示的核心特征是什么?",
        "options": [
          {
            "label": "A",
            "text": "提供多个输入-输出示例"
          },
          {
            "label": "B",
            "text": "仅提供指令和输入数据，不提供任何示例"
          },
          {
            "label": "C",
            "text": "使用高温度设置生成多样化输出"
          },
          {
            "label": "D",
            "text": "要求模型进行逐步推理"
          }
        ],
        "answer": "B",
        "explanation": "Zero-shot提示是最基础的提示形式，语言模型仅接收指令和输入数据，不提供任何期望的输入-输出对示例。它完全依赖模型的预训练知识来理解任务并生成相关响应。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-12",
        "num": 12,
        "type": "single",
        "question": "在Few-shot提示中，通常建议使用多少个示例?",
        "options": [
          {
            "label": "A",
            "text": "1个"
          },
          {
            "label": "B",
            "text": "2-3个"
          },
          {
            "label": "C",
            "text": "3-5个"
          },
          {
            "label": "D",
            "text": "10个以上"
          }
        ],
        "answer": "C",
        "explanation": "Few-shot提示通常提供三到五个输入-输出对示例。使用至少三到五个示例是通用经验法则，可根据任务复杂度和模型token限制进行调整。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-13",
        "num": 13,
        "type": "single",
        "question": "以下哪个不是核心提示原则?",
        "options": [
          {
            "label": "A",
            "text": "清晰性和具体性"
          },
          {
            "label": "B",
            "text": "使用复杂专业术语"
          },
          {
            "label": "C",
            "text": "善用动词"
          },
          {
            "label": "D",
            "text": "指令优于约束"
          }
        ],
        "answer": "B",
        "explanation": "核心提示原则包括清晰性和具体性、简洁性、善用动词、指令优于约束以及实验和迭代。避免使用不必要专业术语或过度复杂措辞是简洁性原则的要求。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-14",
        "num": 14,
        "type": "single",
        "question": "思维链(CoT)提示技术的主要目的是什么?",
        "options": [
          {
            "label": "A",
            "text": "减少token使用量"
          },
          {
            "label": "B",
            "text": "提高模型的文本生成速度"
          },
          {
            "label": "C",
            "text": "通过生成中间推理步骤提高复杂任务的准确性"
          },
          {
            "label": "D",
            "text": "限制模型的输出格式"
          }
        ],
        "answer": "C",
        "explanation": "思维链(CoT)提示技术通过明确提示模型在得出最终答案前生成中间推理步骤来提高语言模型的推理能力。这特别适用于需要计算或逻辑推演的任务。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-15",
        "num": 15,
        "type": "single",
        "question": "在使用思维链(CoT)进行数学问题时，建议将温度设置为多少?",
        "options": [
          {
            "label": "A",
            "text": "0"
          },
          {
            "label": "B",
            "text": "0.5"
          },
          {
            "label": "C",
            "text": "0.7"
          },
          {
            "label": "D",
            "text": "1.0"
          }
        ],
        "answer": "A",
        "explanation": "对于具有单一正确答案的任务(如数学问题)，建议在使用CoT时将模型温度设置为0(贪婪解码)，以确保在每一步确定性地选择最可能的下一个token。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-16",
        "num": 16,
        "type": "single",
        "question": "ReAct模式中的\"观察\"环节指的是什么?",
        "options": [
          {
            "label": "A",
            "text": "模型生成思维过程"
          },
          {
            "label": "B",
            "text": "用户输入新的问题"
          },
          {
            "label": "C",
            "text": "Agent系统执行工具并将结果反馈给模型"
          },
          {
            "label": "D",
            "text": "模型输出最终答案"
          }
        ],
        "answer": "C",
        "explanation": "ReAct模式包含循环过程:思考、行动、观察。其中\"观察\"指Agent系统执行工具并将结果(观察)反馈给模型，模型基于此生成新的思考。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-17",
        "num": 17,
        "type": "single",
        "question": "自我一致性(Self-Consistency)技术的主要代价是什么?",
        "options": [
          {
            "label": "A",
            "text": "需要大量训练数据"
          },
          {
            "label": "B",
            "text": "需要多次运行模型，导致计算成本增加"
          },
          {
            "label": "C",
            "text": "只能用于特定类型的任务"
          },
          {
            "label": "D",
            "text": "需要复杂的后处理算法"
          }
        ],
        "answer": "B",
        "explanation": "自我一致性技术需要为同一查询多次运行模型，导致计算成本和费用大幅增加。这是该方法的主要缺点。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-18",
        "num": 18,
        "type": "single",
        "question": "关于Few-shot分类任务中的示例顺序，最佳实践是什么?",
        "options": [
          {
            "label": "A",
            "text": "按类别分组排列"
          },
          {
            "label": "B",
            "text": "随机混合不同类别的示例"
          },
          {
            "label": "C",
            "text": "按难度递增排列"
          },
          {
            "label": "D",
            "text": "只包含一个类别的示例"
          }
        ],
        "answer": "B",
        "explanation": "在使用few-shot提示进行分类任务时，混合不同类别的示例顺序是最佳实践。这防止模型过度拟合特定示例序列，确保其学会独立识别每个类别的关键特征。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-19",
        "num": 19,
        "type": "single",
        "question": "使用Pydantic处理LLM输出的主要优势是什么?",
        "options": [
          {
            "label": "A",
            "text": "提高模型的推理能力"
          },
          {
            "label": "B",
            "text": "减少token使用量"
          },
          {
            "label": "C",
            "text": "同时完成JSON解析和数据验证，提供类型安全的对象"
          },
          {
            "label": "D",
            "text": "自动生成提示"
          }
        ],
        "answer": "C",
        "explanation": "使用Pydantic的model_validate_json方法可以直接将来自LLM的JSON字符串解析为Pydantic对象，这在一个步骤中同时完成解析和验证，提供干净、类型安全的Python对象。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-20",
        "num": 20,
        "type": "single",
        "question": "后退提示(Step-back Prompting)的核心思想是什么?",
        "options": [
          {
            "label": "A",
            "text": "逐步后退简化问题"
          },
          {
            "label": "B",
            "text": "先考虑与任务相关的一般原则或概念，再处理具体细节"
          },
          {
            "label": "C",
            "text": "在回答前先进行多次搜索"
          },
          {
            "label": "D",
            "text": "将任务分解为多个子任务"
          }
        ],
        "answer": "B",
        "explanation": "后退提示通过首先要求语言模型考虑与任务相关的一般原则或概念来增强推理，然后再处理具体细节。对这一更广泛问题的响应随后用作解决原始问题的上下文。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-21",
        "num": 21,
        "type": "multiple",
        "question": "路由模式可以通过以下哪些方式实现?",
        "options": [
          {
            "label": "A",
            "text": "基于LLM的路由"
          },
          {
            "label": "B",
            "text": "基于嵌入的路由"
          },
          {
            "label": "C",
            "text": "基于规则的路由"
          },
          {
            "label": "D",
            "text": "基于机器学习模型的路由"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材中明确指出路由机制可以通过四种方式实现:基于LLM的路由、基于嵌入的路由、基于规则的路由和基于机器学习模型的路由。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-22",
        "num": 22,
        "type": "multiple",
        "question": "以下哪些是路由模式的典型应用场景?",
        "options": [
          {
            "label": "A",
            "text": "虚拟助手中解释用户意图"
          },
          {
            "label": "B",
            "text": "自动化文档处理管道中的分类和分发"
          },
          {
            "label": "C",
            "text": "多Agent系统中的高级调度"
          },
          {
            "label": "D",
            "text": "AI编码助手中识别编程语言和意图"
          }
        ],
        "answer": "ABCD",
        "explanation": "路由模式在人机交互(如虚拟助手)、自动化数据处理管道、多Agent系统调度、AI编码助手等多个领域都有应用，用于实现条件逻辑和动态决策。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-23",
        "num": 23,
        "type": "multiple",
        "question": "在LangChain代码示例中，系统包含哪些处理程序(Handler)?",
        "options": [
          {
            "label": "A",
            "text": "booking_handler"
          },
          {
            "label": "B",
            "text": "info_handler"
          },
          {
            "label": "C",
            "text": "unclear_handler"
          },
          {
            "label": "D",
            "text": "support_handler"
          }
        ],
        "answer": "ABC",
        "explanation": "代码示例中定义了三个模拟子Agent处理程序:booking_handler(处理预订请求)、info_handler(处理信息请求)和unclear_handler(处理不清楚的请求)。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-24",
        "num": 24,
        "type": "multiple",
        "question": "Google ADK框架中，以下哪些是正确的说法?",
        "options": [
          {
            "label": "A",
            "text": "路由通常通过定义离散的工具来实现"
          },
          {
            "label": "B",
            "text": "子Agent通过sub_agents属性关联到父Agent"
          },
          {
            "label": "C",
            "text": "InMemoryRunner用于执行Agent"
          },
          {
            "label": "D",
            "text": "FunctionTool可以将Python函数包装为Agent工具"
          }
        ],
        "answer": "ABCD",
        "explanation": "在Google ADK中:路由通过定义工具实现;子Agent通过sub_agents属性关联;InMemoryRunner用于执行Agent;FunctionTool可以将Python函数包装为Agent可用的工具。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-25",
        "num": 25,
        "type": "multiple",
        "question": "路由机制可以在Agent操作周期的哪些位置实现?",
        "options": [
          {
            "label": "A",
            "text": "开始时对主要任务进行分类"
          },
          {
            "label": "B",
            "text": "处理链内的中间点确定后续操作"
          },
          {
            "label": "C",
            "text": "子程序期间选择最合适的工具"
          },
          {
            "label": "D",
            "text": "只能在固定位置实现"
          }
        ],
        "answer": "ABC",
        "explanation": "路由机制可以在Agent操作周期内的多个节点实现:开始时用于分类主要任务、在处理链内的中间点用于确定后续操作、在子程序期间用于从给定集合中选择最合适的工具。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-26",
        "num": 26,
        "type": "multiple",
        "question": "以下哪些框架提供了实现路由的支持?",
        "options": [
          {
            "label": "A",
            "text": "LangChain"
          },
          {
            "label": "B",
            "text": "LangGraph"
          },
          {
            "label": "C",
            "text": "Google Agent Developer Kit (ADK)"
          },
          {
            "label": "D",
            "text": "以上都是"
          }
        ],
        "answer": "ABCD",
        "explanation": "LangChain、LangGraph和Google ADK等计算框架都提供了用于定义和管理条件逻辑的显式构造，支持路由模式的实现。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-27",
        "num": 27,
        "type": "multiple",
        "question": "基于LLM的路由的特点包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "LLM被提示分析输入并输出特定标识符"
          },
          {
            "label": "B",
            "text": "决策基于输入的含义而不仅是关键词"
          },
          {
            "label": "C",
            "text": "Agent系统读取LLM输出来指导工作流"
          },
          {
            "label": "D",
            "text": "需要预训练的分类模型"
          }
        ],
        "answer": "ABC",
        "explanation": "基于LLM的路由中，语言模型被提示分析输入并输出指示下一步或目的地的特定标识符或指令，Agent系统读取此输出并相应地指导工作流。由于LLM能够理解自然语言的语义，决策是基于输入的含义而不仅是关键词匹配。选项D是机器学习模型路由的特点，需要监督微调过程而非预训练的分类模型。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-28",
        "num": 28,
        "type": "multiple",
        "question": "以下关于LangGraph和Google ADK的比较，哪些是正确的?",
        "options": [
          {
            "label": "A",
            "text": "LangGraph基于状态的图结构，适合复杂多步工作流"
          },
          {
            "label": "B",
            "text": "Google ADK专注于定义离散的能力(工具)"
          },
          {
            "label": "C",
            "text": "LangGraph提供定义状态和转换的可视化方式"
          },
          {
            "label": "D",
            "text": "两者采用完全相同的架构方法"
          }
        ],
        "answer": "ABC",
        "explanation": "LangGraph基于图的结构提供定义状态和转换的可视化和显式方式，适合复杂多步工作流;Google ADK专注于定义离散的能力(工具)并依赖框架路由请求。两者采用不同的架构方法。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-29",
        "num": 29,
        "type": "multiple",
        "question": "一个设计用于客户查询的路由Agent可以基于意图将查询路由到哪些目的地?",
        "options": [
          {
            "label": "A",
            "text": "与数据库交互的子Agent或工具链"
          },
          {
            "label": "B",
            "text": "搜索产品目录的子Agent或链"
          },
          {
            "label": "C",
            "text": "访问故障排除指南或升级到人工的链"
          },
          {
            "label": "D",
            "text": "澄清子Agent或提示词链"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材中的客户查询Agent示例展示了四种路由目的地:订单状态→数据库交互;产品信息→产品目录搜索;技术支持→故障排除或人工升级;意图不清楚→澄清子Agent。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-30",
        "num": 30,
        "type": "multiple",
        "question": "路由模式带来的系统改进包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "超越确定性顺序处理"
          },
          {
            "label": "B",
            "text": "开发自适应执行流"
          },
          {
            "label": "C",
            "text": "动态响应广泛的输入"
          },
          {
            "label": "D",
            "text": "适应状态变化"
          }
        ],
        "answer": "ABCD",
        "explanation": "路由的实现使系统能够超越确定性顺序处理，促进更自适应执行流的开发，可以动态且适当地响应更广泛的输入和状态变化。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-31",
        "num": 31,
        "type": "multiple",
        "question": "以下哪些是有效的提示分隔符?",
        "options": [
          {
            "label": "A",
            "text": "三重反引号(```)"
          },
          {
            "label": "B",
            "text": "XML标签(<instruction>、<context>)"
          },
          {
            "label": "C",
            "text": "分隔线(---)"
          },
          {
            "label": "D",
            "text": "HTML注释(<!-- -->)"
          }
        ],
        "answer": "ABC",
        "explanation": "可使用分隔符如三重反引号(```)、XML标签(<instruction>、<context>)或标记(---)，在视觉和程序上分隔提示的各个部分。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-32",
        "num": 32,
        "type": "multiple",
        "question": "上下文工程包含哪些层次的信息?",
        "options": [
          {
            "label": "A",
            "text": "系统提示"
          },
          {
            "label": "B",
            "text": "检索文档"
          },
          {
            "label": "C",
            "text": "工具输出"
          },
          {
            "label": "D",
            "text": "隐式数据"
          }
        ],
        "answer": "ABCD",
        "explanation": "上下文工程的层次包括:系统提示(定义AI操作参数的基础指令)、外部数据(检索文档和工具输出)、隐式数据(用户身份、交互历史和环境状态)。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-33",
        "num": 33,
        "type": "multiple",
        "question": "以下哪些是思维链(CoT)的优势?",
        "options": [
          {
            "label": "A",
            "text": "相对易于实施"
          },
          {
            "label": "B",
            "text": "无需微调"
          },
          {
            "label": "C",
            "text": "增强模型输出的可解释性"
          },
          {
            "label": "D",
            "text": "减少token使用量"
          }
        ],
        "answer": "ABC",
        "explanation": "CoT的优势包括:相对易于实施且无需微调;增强模型输出的可解释性;提升提示在不同版本语言模型间的鲁棒性。主要缺点是生成推理步骤会增加输出长度和token使用量。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-34",
        "num": 34,
        "type": "multiple",
        "question": "ReAct模式的循环过程包含哪些环节?",
        "options": [
          {
            "label": "A",
            "text": "思考(Thought)"
          },
          {
            "label": "B",
            "text": "行动(Action)"
          },
          {
            "label": "C",
            "text": "观察(Observation)"
          },
          {
            "label": "D",
            "text": "训练(Training)"
          }
        ],
        "answer": "ABC",
        "explanation": "ReAct模式包含一个循环过程:思考(模型生成思维过程)、行动(模型决定执行操作)、观察(系统执行工具并将结果反馈给模型)。循环继续直至任务完成。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-35",
        "num": 35,
        "type": "multiple",
        "question": "以下哪些是代码提示的常见应用场景?",
        "options": [
          {
            "label": "A",
            "text": "代码编写提示"
          },
          {
            "label": "B",
            "text": "代码解释提示"
          },
          {
            "label": "C",
            "text": "代码翻译提示"
          },
          {
            "label": "D",
            "text": "代码调试与审查提示"
          }
        ],
        "answer": "ABCD",
        "explanation": "代码提示的常见应用场景包括:代码编写提示、代码解释提示、代码翻译提示、代码调试与审查提示。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-36",
        "num": 36,
        "type": "multiple",
        "question": "关于提示工程的最佳实践，以下哪些说法正确?",
        "options": [
          {
            "label": "A",
            "text": "提供one-shot或few-shot示例是最有效的模型引导方法之一"
          },
          {
            "label": "B",
            "text": "积极指令通常比消极约束更有效"
          },
          {
            "label": "C",
            "text": "应始终使用尽可能复杂的措辞"
          },
          {
            "label": "D",
            "text": "建议记录各类提示尝试"
          }
        ],
        "answer": "ABD",
        "explanation": "最佳实践包括:提供示例、保持提示简明清晰、指令优于约束、记录各类提示尝试。应避免不必要的专业术语或过度复杂措辞。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-37",
        "num": 37,
        "type": "multiple",
        "question": "以下哪些是自动提示工程(APE)的核心组件或策略?",
        "options": [
          {
            "label": "A",
            "text": "金标准集(高质量输入-输出对)"
          },
          {
            "label": "B",
            "text": "目标函数(评分指标)"
          },
          {
            "label": "C",
            "text": "Few-Shot示例优化"
          },
          {
            "label": "D",
            "text": "指令提示优化"
          }
        ],
        "answer": "ABCD",
        "explanation": "APE的核心组件包括金标准集和目标函数。优化策略包括Few-Shot示例优化(程序化采样示例组合)和指令提示优化(使用LLM迭代变异提示文本)。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-38",
        "num": 38,
        "type": "multiple",
        "question": "结构化输出的常见格式包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "JSON"
          },
          {
            "label": "B",
            "text": "XML"
          },
          {
            "label": "C",
            "text": "CSV"
          },
          {
            "label": "D",
            "text": "Markdown表格"
          }
        ],
        "answer": "ABCD",
        "explanation": "请求结构化输出包括JSON、XML、CSV或Markdown表格等格式。通过明确要求特定格式输出，可以引导模型以易于被系统解析和使用的方式组织响应。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-39",
        "num": 39,
        "type": "multiple",
        "question": "以下哪些属于推理与思维过程技术?",
        "options": [
          {
            "label": "A",
            "text": "思维链(CoT)"
          },
          {
            "label": "B",
            "text": "思维树(ToT)"
          },
          {
            "label": "C",
            "text": "自我一致性(Self-Consistency)"
          },
          {
            "label": "D",
            "text": "后退提示(Step-back Prompting)"
          }
        ],
        "answer": "ABCD",
        "explanation": "推理与思维过程技术包括思维链(CoT)、自我一致性、后退提示和思维树(ToT)。这些技术旨在通过鼓励模型揭示其内部思维过程来增强推理能力。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-40",
        "num": 40,
        "type": "multiple",
        "question": "以下哪些是使用LLM改进提示(元方法)的优势?",
        "options": [
          {
            "label": "A",
            "text": "加速迭代"
          },
          {
            "label": "B",
            "text": "识别提示中的盲点"
          },
          {
            "label": "C",
            "text": "学习提示工程技能"
          },
          {
            "label": "D",
            "text": "保证提示完美无缺"
          }
        ],
        "answer": "ABC",
        "explanation": "使用LLM改进提示的优势包括加速迭代、识别盲点、提供学习机会和可扩展性。但LLM的建议并非总是完美的，应像对待任何手动设计的提示一样进行评估和测试。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-41",
        "num": 41,
        "type": "judge",
        "question": "路由模式使Agent系统能够从固定的执行路径转变为动态评估并选择后续操作的模型。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "这正是路由模式的核心价值，它将条件逻辑引入Agent的操作框架，使系统能够动态选择最佳执行路径。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-42",
        "num": 42,
        "type": "judge",
        "question": "基于规则的路由比基于LLM的路由在处理细微或新颖输入方面更灵活。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "基于规则的路由可以比基于LLM的路由更快、更确定，但在处理细微或新颖输入方面的灵活性较差。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-43",
        "num": 43,
        "type": "judge",
        "question": "基于嵌入的路由适用于语义路由场景，其中决策基于输入的含义而不仅仅是关键词。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "基于嵌入的路由将查询转换为向量嵌入并与不同路由的嵌入进行比较，这种方法适合基于语义相似度的路由决策。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-44",
        "num": 44,
        "type": "judge",
        "question": "在LangChain示例中，coordinator_agent将路由链和委托分支组合成单个可运行对象。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "coordinator_agent通过组合路由链的输出(decision)和原始输入(request)，然后传递给delegation_branch，最终提取处理结果。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-45",
        "num": 45,
        "type": "judge",
        "question": "基于机器学习模型的路由在推理时需要执行提示词的生成模型。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "基于机器学习模型的路由与基于LLM的路由不同，决策组件不是在推理时执行提示词的生成模型，路由逻辑被编码在微调模型的学习权重中。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-46",
        "num": 46,
        "type": "judge",
        "question": "路由模式只能应用于Agent操作周期的开始阶段。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "路由机制可以在Agent操作周期内的多个节点实现，包括开始时、处理链内的中间点以及子程序期间。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-47",
        "num": 47,
        "type": "judge",
        "question": "LangGraph的基于状态的图架构特别适合复杂路由场景，其中决策取决于整个系统的累积状态。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "LangGraph基于状态的图架构使其特别适合复杂路由场景，能够基于系统的累积状态做出路由决策。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-48",
        "num": 48,
        "type": "judge",
        "question": "Google ADK中的协调器Agent需要手动编写代码来实现向子Agent的委托。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "在Google ADK中，sub_agents的存在默认启用LLM驱动的委托(自动流)，框架自动处理委托逻辑。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-49",
        "num": 49,
        "type": "judge",
        "question": "路由模式将Agent从预定义序列的静态执行器转变为能在变化条件下做出决策的动态系统。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "路由提供了创建功能多样化和上下文感知系统所必需的逻辑仲裁能力，使Agent能够在变化条件下就完成任务的最有效方法做出决策。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-50",
        "num": 50,
        "type": "judge",
        "question": "RunnableBranch是LangChain中用于实现并行处理的组件，与路由无关。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "RunnableBranch是LangChain中用于实现路由委托逻辑的组件，它根据路由链的输出将请求分发到相应的处理函数，与路由密切相关。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-51",
        "num": 51,
        "type": "judge",
        "question": "One-shot提示是指在呈现实际任务前，向语言模型提供一个输入及其对应期望输出的示例。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "One-shot提示在呈现实际任务前，向语言模型提供一个输入及其对应期望输出的示例。这种方法作为初始演示，展示模型应遵循的模式。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-52",
        "num": 52,
        "type": "judge",
        "question": "Zero-shot CoT通过在提示中添加\"让我们逐步思考\"等短语来提升模型性能，无需提供推理示例。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "Zero-Shot CoT涉及简单地在提示中添加\"让我们逐步思考\"(或类似措辞)的短语，不提供任何推理过程示例。这一简单添加能通过触发模型暴露内部推理轨迹的能力，显著提升其性能。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-53",
        "num": 53,
        "type": "judge",
        "question": "系统提示和角色提示是完全相同的概念。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "系统提示为语言模型设定整体上下文和目的，定义其在交互中的预期行为;角色提示为语言模型分配特定角色、身份或专业背景。两者通常结合使用，但概念不同。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-54",
        "num": 54,
        "type": "judge",
        "question": "思维树(ToT)与思维链(CoT)的主要区别在于ToT允许同时探索多个推理路径，而非遵循单一线性进程。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "思维树(ToT)扩展了思维链方法，使语言模型能够同时探索多个推理路径，而非遵循单一线性进程。它采用树状结构，每个节点代表一个\"思维\"，允许模型从初始错误中恢复。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-55",
        "num": 55,
        "type": "judge",
        "question": "RAG技术主要用于限制模型的输出格式，确保生成结构化数据。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "RAG(检索增强生成)是一种通过在提示过程中赋予语言模型访问外部、最新或领域特定信息的能力来增强模型的技术，而非限制输出格式。它有助于缓解幻觉问题。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-56",
        "num": 56,
        "type": "judge",
        "question": "在Few-shot提示中，示例的质量和多样性对效果有重要影响，即使微小错误也可能混淆模型。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "Few-shot提示的效果很大程度上取决于所提供示例的质量和多样性。高质量、精心编写的示例至关重要;即使微小错误也可能混淆模型并导致不良输出。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-57",
        "num": 57,
        "type": "judge",
        "question": "工具调用时，语言模型直接执行工具并返回结果。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "模型本身并不直接执行工具，而是生成结构化输出(通常为JSON格式)，指定要使用的工具及其参数。随后，Agent系统处理此输出，执行工具，并将工具结果返回给模型。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-58",
        "num": 58,
        "type": "judge",
        "question": "用户画像模式涉及描述用户或模型输出的目标受众，帮助模型在语言、复杂度、语气等方面定制响应。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "用户画像模式涉及描述用户或模型输出的目标受众。这有助于模型在语言、复杂度、语气和提供信息类型方面定制其响应。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-59",
        "num": 59,
        "type": "judge",
        "question": "因式认知/分解技术适合将极其复杂的任务分解为更小的子任务，并对每个子任务分别提示模型。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "对于极其复杂的任务，将总体目标分解为更小、更易管理的子任务，并对每个子任务分别提示模型，是有效的方法。子任务的结果随后被组合以实现最终成果。",
        "topic": "路由与高级提示"
      },
      {
        "id": "Routing & Prompting-60",
        "num": 60,
        "type": "judge",
        "question": "多模态提示只能使用图像作为输入。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "多模态提示涉及使用输入组合引导模型，采用多种输入格式(文本、图像、音频、视频等)而非仅文本或仅图像。",
        "topic": "路由与高级提示"
      }
    ]
  },
  "Parallelization": {
    "name": "并行化",
    "nameEn": "Parallelization",
    "questions": [
      {
        "id": "Parallelization-1",
        "num": 1,
        "type": "single",
        "question": "并行化模式的核心目的是什么?",
        "options": [
          {
            "label": "A",
            "text": "提高LLM生成内容的质量"
          },
          {
            "label": "B",
            "text": "通过并发执行独立任务来减少总执行时间"
          },
          {
            "label": "C",
            "text": "减少系统内存占用"
          },
          {
            "label": "D",
            "text": "简化代码逻辑结构"
          }
        ],
        "answer": "B",
        "explanation": "并行化模式的核心目的是通过并发执行多个独立任务来减少总执行时间，从而提升Agent系统的效率和响应能力，特别是在处理涉及多个独立查询、计算或与外部服务交互的任务时。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-2",
        "num": 2,
        "type": "single",
        "question": "以下哪种情况最适合使用并行化模式?",
        "options": [
          {
            "label": "A",
            "text": "后一个任务必须等待前一个任务的输出才能执行"
          },
          {
            "label": "B",
            "text": "多个任务之间没有依赖关系，可同时执行"
          },
          {
            "label": "C",
            "text": "单一LLM调用的简单任务"
          },
          {
            "label": "D",
            "text": "需要严格按顺序处理数据的场景"
          }
        ],
        "answer": "B",
        "explanation": "并行化模式适用于工作流中不依赖其他部分输出的环节，可以并行执行。核心思想是识别工作流中不依赖其他部分输出的环节并并行执行，这在处理具有延迟的外部服务时尤其有效。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-3",
        "num": 3,
        "type": "single",
        "question": "在LangChain表达式语言(LCEL)中，用于实现并行执行的关键构造是什么?",
        "options": [
          {
            "label": "A",
            "text": "RunnableSequence"
          },
          {
            "label": "B",
            "text": "RunnableParallel"
          },
          {
            "label": "C",
            "text": "RunnableBranch"
          },
          {
            "label": "D",
            "text": "RunnablePassthrough"
          }
        ],
        "answer": "B",
        "explanation": "在LangChain表达式语言(LCEL)中，RunnableParallel是并行运行多个可运行对象的关键构造，通过在字典或列表结构中组织多个可运行组件实现并行执行。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-4",
        "num": 4,
        "type": "single",
        "question": "Python的asyncio库提供的是什么类型的并发?",
        "options": [
          {
            "label": "A",
            "text": "真正的多进程并行"
          },
          {
            "label": "B",
            "text": "基于多线程的并行"
          },
          {
            "label": "C",
            "text": "单线程上的并发，通过事件循环在任务间切换"
          },
          {
            "label": "D",
            "text": "分布式计算"
          }
        ],
        "answer": "C",
        "explanation": "asyncio提供的是并发性而非真正的并行性。它通过事件循环在单线程上实现并发，在任务空闲时(如等待网络请求)智能地在任务间切换，但代码实际上仍由单个线程执行，受Python全局解释器锁(GIL)限制。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-5",
        "num": 5,
        "type": "single",
        "question": "在Google ADK框架中，ParallelAgent的作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "顺序执行子Agent"
          },
          {
            "label": "B",
            "text": "并发运行多个子Agent"
          },
          {
            "label": "C",
            "text": "条件路由到不同Agent"
          },
          {
            "label": "D",
            "text": "管理Agent的生命周期"
          }
        ],
        "answer": "B",
        "explanation": "Google ADK中的ParallelAgent用于协调子Agent的并发执行。当所有子Agent完成并将结果存储在状态中后，ParallelAgent结束执行。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-6",
        "num": 6,
        "type": "single",
        "question": "在代码示例中，RunnablePassthrough的作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "转换输入数据格式"
          },
          {
            "label": "B",
            "text": "解析LLM输出"
          },
          {
            "label": "C",
            "text": "将原始输入传递到后续步骤"
          },
          {
            "label": "D",
            "text": "创建并行执行环境"
          }
        ],
        "answer": "C",
        "explanation": "RunnablePassthrough用于确保原始输入主题可用于后续步骤。在并行块中，它将原始输入原样传递，使得综合步骤可以同时访问并行处理结果和原始输入。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-7",
        "num": 7,
        "type": "single",
        "question": "并行化模式在处理外部API调用时特别有效的原因是什么?",
        "options": [
          {
            "label": "A",
            "text": "API返回结果更准确"
          },
          {
            "label": "B",
            "text": "可以并发发出多个请求，避免顺序等待的延迟"
          },
          {
            "label": "C",
            "text": "减少API调用次数"
          },
          {
            "label": "D",
            "text": "提高API安全性"
          }
        ],
        "answer": "B",
        "explanation": "并行化模式在处理具有延迟的外部服务(如API或数据库)时特别有效，因为可以并发发出多个请求。若无并发执行，总处理时间等于所有单个任务持续时间之和，而并行化可以显著减少等待时间。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-8",
        "num": 8,
        "type": "single",
        "question": "在Google ADK示例中，子Agent的研究结果通过什么机制传递给合并Agent?",
        "options": [
          {
            "label": "A",
            "text": "直接返回值"
          },
          {
            "label": "B",
            "text": "通过全局变量"
          },
          {
            "label": "C",
            "text": "通过会话状态中的output_key"
          },
          {
            "label": "D",
            "text": "通过文件系统"
          }
        ],
        "answer": "C",
        "explanation": "在Google ADK中，每个研究员Agent通过output_key将摘要存储在会话状态中。ParallelAgent完成后，合并Agent可以通过引用这些状态变量来获取并行执行的结果。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-9",
        "num": 9,
        "type": "single",
        "question": "以下哪项不是并行化模式带来的潜在挑战?",
        "options": [
          {
            "label": "A",
            "text": "增加系统设计复杂性"
          },
          {
            "label": "B",
            "text": "调试难度增加"
          },
          {
            "label": "C",
            "text": "提高LLM输出质量"
          },
          {
            "label": "D",
            "text": "系统日志管理更复杂"
          }
        ],
        "answer": "C",
        "explanation": "采用并发或并行架构会引入显著复杂性，影响设计、调试和系统日志等关键开发环节。但并行化主要优化的是执行效率，并不直接提高LLM的输出质量。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-10",
        "num": 10,
        "type": "single",
        "question": "SequentialAgent和ParallelAgent在Google ADK中的主要区别是什么?",
        "options": [
          {
            "label": "A",
            "text": "SequentialAgent使用异步执行，ParallelAgent使用同步执行"
          },
          {
            "label": "B",
            "text": "SequentialAgent顺序执行子Agent，ParallelAgent并发执行子Agent"
          },
          {
            "label": "C",
            "text": "SequentialAgent只能有一个子Agent，ParallelAgent可以有多个"
          },
          {
            "label": "D",
            "text": "SequentialAgent不需要LLM，ParallelAgent需要LLM"
          }
        ],
        "answer": "B",
        "explanation": "SequentialAgent按顺序依次执行其sub_agents列表中的Agent，而ParallelAgent并发执行所有子Agent。在实际应用中，通常将两者结合使用，先用ParallelAgent并行收集信息，再用SequentialAgent协调整体流程。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-11",
        "num": 11,
        "type": "multiple",
        "question": "以下哪些是并行化模式的典型应用场景?",
        "options": [
          {
            "label": "A",
            "text": "同时从多个新闻源收集信息"
          },
          {
            "label": "B",
            "text": "对一批反馈条目同时执行情感分析和关键词提取"
          },
          {
            "label": "C",
            "text": "并发查询航班价格和酒店可用性"
          },
          {
            "label": "D",
            "text": "顺序处理用户登录请求"
          }
        ],
        "answer": "ABC",
        "explanation": "并行化模式适用于:信息收集与研究(同时从多个来源收集信息)、数据处理与分析(并发执行不同分析技术)、多API或工具交互(调用多个独立的API)。顺序处理用户登录请求需要按顺序执行，不适合并行化。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-12",
        "num": 12,
        "type": "multiple",
        "question": "在LangChain中实现并行化需要哪些关键组件?",
        "options": [
          {
            "label": "A",
            "text": "RunnableParallel用于组织并行任务"
          },
          {
            "label": "B",
            "text": "ChatPromptTemplate用于定义提示词"
          },
          {
            "label": "C",
            "text": "StrOutputParser用于解析输出"
          },
          {
            "label": "D",
            "text": "RunnablePassthrough用于传递原始输入"
          }
        ],
        "answer": "ABCD",
        "explanation": "在LangChain实现并行化时，RunnableParallel用于捆绑多个可运行对象实现同时执行，ChatPromptTemplate定义每个任务的提示词，StrOutputParser解析输出，RunnablePassthrough确保原始输入可用于后续步骤。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-13",
        "num": 13,
        "type": "multiple",
        "question": "并行化模式相比顺序执行的优势包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "显著减少总执行时间"
          },
          {
            "label": "B",
            "text": "更有效地利用等待I/O的时间"
          },
          {
            "label": "C",
            "text": "提高Agent系统的响应能力"
          },
          {
            "label": "D",
            "text": "降低系统设计复杂度"
          }
        ],
        "answer": "ABC",
        "explanation": "并行化模式的优势包括:显著减少总执行时间、更有效地利用等待I/O操作的时间、提高Agent系统的响应能力。但是，采用并发架构会增加而非降低系统设计复杂度。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-14",
        "num": 14,
        "type": "multiple",
        "question": "以下哪些框架支持并行化执行?",
        "options": [
          {
            "label": "A",
            "text": "LangChain"
          },
          {
            "label": "B",
            "text": "LangGraph"
          },
          {
            "label": "C",
            "text": "Google ADK"
          },
          {
            "label": "D",
            "text": "所有以上框架都支持"
          }
        ],
        "answer": "ABCD",
        "explanation": "LangChain通过LCEL的RunnableParallel支持并行执行;LangGraph凭借其图结构允许定义可从单个状态转换执行的多个节点;Google ADK提供ParallelAgent等原生机制促进和管理Agent的并行执行。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-15",
        "num": 15,
        "type": "multiple",
        "question": "在代码示例中，三个独立的链(summarize_chain、questions_chain、terms_chain)有什么共同特点?",
        "options": [
          {
            "label": "A",
            "text": "都使用相同的LLM实例"
          },
          {
            "label": "B",
            "text": "都接收相同的输入主题"
          },
          {
            "label": "C",
            "text": "都使用StrOutputParser解析输出"
          },
          {
            "label": "D",
            "text": "都可以并行执行"
          }
        ],
        "answer": "ABCD",
        "explanation": "三个链都使用相同的llm实例(ChatOpenAI)，都接收{topic}作为输入，都使用StrOutputParser进行输出解析，由于它们相互独立、没有依赖关系，因此可以并行执行。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-16",
        "num": 16,
        "type": "multiple",
        "question": "在Google ADK的研究示例中，三个研究员Agent分别负责研究哪些主题?",
        "options": [
          {
            "label": "A",
            "text": "可再生能源"
          },
          {
            "label": "B",
            "text": "电动汽车技术"
          },
          {
            "label": "C",
            "text": "碳捕获方法"
          },
          {
            "label": "D",
            "text": "人工智能发展"
          }
        ],
        "answer": "ABC",
        "explanation": "根据教材代码示例，三个专门的研究员LlmAgent配置如下:researcher_agent_1(RenewableEnergyResearcher)专注于可再生能源，researcher_agent_2(EVResearcher)研究电动汽车技术，researcher_agent_3(CarbonCaptureResearcher)调查碳捕获方法。每个研究员都使用google_search工具并配置output_key存储研究结果。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-17",
        "num": 17,
        "type": "multiple",
        "question": "并行化模式在多模态处理中的应用包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "同时分析文本情感和关键词"
          },
          {
            "label": "B",
            "text": "同时识别图像中的对象和场景描述"
          },
          {
            "label": "C",
            "text": "同时处理音频转写和语义分析"
          },
          {
            "label": "D",
            "text": "顺序等待每种模态处理完成"
          }
        ],
        "answer": "ABC",
        "explanation": "多模态处理是并行化的典型应用场景，可以并发处理同一输入的不同模态(文本、图像、音频)。例如，对于社交媒体帖子，可以同时分析文本情感与关键词，并识别图像中的对象和场景描述。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-18",
        "num": 18,
        "type": "multiple",
        "question": "在Google ADK示例中，合并Agent(SynthesisAgent)的指令强调哪些关键要求?",
        "options": [
          {
            "label": "A",
            "text": "输出必须严格基于提供的输入摘要"
          },
          {
            "label": "B",
            "text": "禁止添加外部知识或不存在的细节"
          },
          {
            "label": "C",
            "text": "必须使用google_search工具验证信息"
          },
          {
            "label": "D",
            "text": "必须按照指定格式输出结构化报告"
          }
        ],
        "answer": "ABD",
        "explanation": "根据教材中MergerAgent的instruction，关键要求包括:输出必须完全基于提供的信息摘要(\"你的整个响应必须*完全*基于下面'输入摘要'中提供的信息\")，禁止添加这些特定摘要中不存在的外部知识、事实或细节，并且必须按照指定的结构化报告格式输出(包含各主题标题和简短结论)。合并Agent不需要工具，因为它只是综合已有的研究结果。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-19",
        "num": 19,
        "type": "multiple",
        "question": "以下哪些因素会影响并行化效果?",
        "options": [
          {
            "label": "A",
            "text": "任务之间的依赖程度"
          },
          {
            "label": "B",
            "text": "外部服务的响应延迟"
          },
          {
            "label": "C",
            "text": "系统的并发处理能力"
          },
          {
            "label": "D",
            "text": "LLM的temperature参数设置"
          }
        ],
        "answer": "ABC",
        "explanation": "并行化效果受多种因素影响:任务之间的依赖程度决定了可并行化的程度;外部服务的响应延迟决定了并行化的收益;系统的并发处理能力限制了同时执行的任务数量。temperature参数主要影响LLM输出的随机性，与并行化效果无直接关系。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-20",
        "num": 20,
        "type": "multiple",
        "question": "并行化模式可以与哪些其他设计模式结合使用?",
        "options": [
          {
            "label": "A",
            "text": "提示链(Prompt Chaining)"
          },
          {
            "label": "B",
            "text": "路由(Routing)"
          },
          {
            "label": "C",
            "text": "反思(Reflection)"
          },
          {
            "label": "D",
            "text": "工具使用(Tool Use)"
          }
        ],
        "answer": "ABCD",
        "explanation": "并行化是Agent设计中的基础优化技术，可以与其他设计模式结合使用。例如，可以与提示链结合构建复杂工作流，与路由结合实现条件并行，与反思结合实现并行评估，与工具使用结合实现并行工具调用。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-21",
        "num": 21,
        "type": "judge",
        "question": "并行化模式可以将所有顺序执行的任务都转变为并行执行，从而最大化性能提升。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "并行化模式只能将相互独立的任务并行执行。如果任务之间存在依赖关系(后一个任务需要前一个任务的输出)，则不能并行执行。核心思想是识别工作流中不依赖其他部分输出的环节并并行执行。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-22",
        "num": 22,
        "type": "judge",
        "question": "在LangGraph中，并行工作流通过设计图结构来定义，使得多个无直接顺序依赖关系的节点可从单个公共节点启动。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "在LangGraph中，并行工作流通过设计图结构来定义。多个无直接顺序依赖关系的节点可从单个公共节点启动，这些并行路径独立执行，其结果可在图中的后续汇聚点进行聚合。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-23",
        "num": 23,
        "type": "judge",
        "question": "asyncio库通过多线程实现真正的并行执行，每个任务在独立的线程中运行。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "asyncio提供的是并发性而非真正的并行性。它通过事件循环在单线程上实现并发，在任务空闲时智能地在任务间切换。代码实际上仍由单个线程执行，受Python全局解释器锁(GIL)限制。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-24",
        "num": 24,
        "type": "judge",
        "question": "在Google ADK中，ParallelAgent会等待所有子Agent完成后才结束执行。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "Google ADK中的ParallelAgent协调子Agent的并发执行，一旦所有研究员完成并将结果存储在状态中，ParallelAgent就完成执行。这是一种同步汇聚模式，确保后续步骤可以访问所有并行结果。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-25",
        "num": 25,
        "type": "judge",
        "question": "并行化模式仅适用于LLM调用，不能用于工具使用或外部API调用。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "并行化涉及并发执行多个组件，包括LLM调用、工具使用乃至整个子Agent。在处理具有延迟的外部服务(如API或数据库)时，并行化尤其有效，因为可以并发发出多个请求。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-26",
        "num": 26,
        "type": "judge",
        "question": "使用RunnableParallel时，所有并行任务必须返回相同类型的数据结构。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "RunnableParallel可以包含返回不同类型结果的可运行对象。在代码示例中，三个链分别返回摘要、问题和关键术语，它们被组织在字典中作为并行块的输出，后续的综合链可以分别处理这些不同类型的结果。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-27",
        "num": 27,
        "type": "judge",
        "question": "并行化模式会增加系统的资源消耗和复杂度。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "采用并发或并行架构会引入显著复杂性和成本，影响设计、调试和系统日志等关键开发环节。同时，并发执行多个任务会增加系统的资源消耗(如API调用次数、内存使用等)。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-28",
        "num": 28,
        "type": "judge",
        "question": "在代码示例中，full_parallel_chain是通过将并行块直接连接到综合提示、再接入LLM和输出解析器来构建的。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "根据代码示例，full_parallel_chain = map_chain | synthesis_prompt | llm | StrOutputParser( )。完整的端到端处理链通过将map_chain(并行块)连接到综合提示模板，再接入语言模型和输出解析器来创建。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-29",
        "num": 29,
        "type": "judge",
        "question": "A/B测试或多选项生成是并行化模式的典型应用场景之一。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "A/B测试或多选项生成是并行化的典型应用场景。可以并行生成多个响应或输出变体以选择最佳方案，例如使用略有不同的提示或模型同时为文章生成多个不同标题，便于快速比较并选择最佳选项。",
        "topic": "并行化"
      },
      {
        "id": "Parallelization-30",
        "num": 30,
        "type": "judge",
        "question": "在Google ADK的SequentialAgent中，sub_agents列表中的Agent是同时启动并发执行的。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "SequentialAgent会按顺序依次执行其sub_agents列表中的Agent，前一个Agent完成后才执行下一个。这与ParallelAgent不同，ParallelAgent才是并发执行所有子Agent。在示例中，SequentialAgent先执行ParallelAgent进行并行研究，完成后才执行MergerAgent进行综合。",
        "topic": "并行化"
      }
    ]
  },
  "Reflection": {
    "name": "反思模式",
    "nameEn": "Reflection",
    "questions": [
      {
        "id": "Reflection-1",
        "num": 1,
        "type": "single",
        "question": "反思模式(Reflection Pattern)与简单顺序链式执行的主要区别是什么?",
        "options": [
          {
            "label": "A",
            "text": "反思模式使用更多的LLM调用"
          },
          {
            "label": "B",
            "text": "反思模式引入了反馈循环，允许Agent评估和优化自身输出"
          },
          {
            "label": "C",
            "text": "反思模式只适用于代码生成任务"
          },
          {
            "label": "D",
            "text": "反思模式不需要任何状态管理"
          }
        ],
        "answer": "B",
        "explanation": "与简单顺序链(输出直接传递至下一步)不同，反思引入了反馈循环。Agent不仅产生输出，还会检查该输出，识别潜在问题或改进空间，并运用这些洞察生成优化版本。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-2",
        "num": 2,
        "type": "single",
        "question": "在反思模式的\"生成器-评审者\"模型中，评审者Agent的主要职责是什么?",
        "options": [
          {
            "label": "A",
            "text": "执行任务的初始工作"
          },
          {
            "label": "B",
            "text": "生成输出的第一版本"
          },
          {
            "label": "C",
            "text": "评估生产者生成的输出并发现缺陷"
          },
          {
            "label": "D",
            "text": "管理对话历史"
          }
        ],
        "answer": "C",
        "explanation": "评审者Agent的唯一目的是评估生产者生成的输出。它被赋予不同的指令集，通常承担特定角色，其设计目标是发现缺陷、提出改进建议并提供结构化反馈。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-3",
        "num": 3,
        "type": "single",
        "question": "以下哪个不是反思模式典型流程的步骤?",
        "options": [
          {
            "label": "A",
            "text": "执行:Agent执行任务或生成初始输出"
          },
          {
            "label": "B",
            "text": "评估/评审:分析上一步结果"
          },
          {
            "label": "C",
            "text": "路由:将请求分发到不同的处理路径"
          },
          {
            "label": "D",
            "text": "反思/优化:基于评审意见确定改进方向"
          }
        ],
        "answer": "C",
        "explanation": "反思模式的典型流程包括:执行、评估/评审、反思/优化和迭代。路由是另一种设计模式的特征，不属于反思模式的流程步骤。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-4",
        "num": 4,
        "type": "single",
        "question": "为什么反思模式通常使用两个独立的Agent(生产者和评审者)而不是单个Agent进行自我反思?",
        "options": [
          {
            "label": "A",
            "text": "单个Agent无法进行自我反思"
          },
          {
            "label": "B",
            "text": "双Agent模型成本更低"
          },
          {
            "label": "C",
            "text": "关注点分离可以避免\"认知偏差\"，产生更客观的结果"
          },
          {
            "label": "D",
            "text": "双Agent模型执行速度更快"
          }
        ],
        "answer": "C",
        "explanation": "关注点分离有效避免了Agent审查自身工作时可能产生的\"认知偏差\"。评审者Agent以全新视角处理输出，专注于发现错误和改进空间。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-5",
        "num": 5,
        "type": "single",
        "question": "在反思模式中，当LLM保持对话记忆时，反思的效果会有什么变化?",
        "options": [
          {
            "label": "A",
            "text": "反思变得无效"
          },
          {
            "label": "B",
            "text": "反思从独立事件转变为累积过程，实现更智能的上下文感知优化"
          },
          {
            "label": "C",
            "text": "反思速度会变慢"
          },
          {
            "label": "D",
            "text": "反思不再需要评审者Agent"
          }
        ],
        "answer": "B",
        "explanation": "当LLM保持对话记忆时，反思模式有效性显著增强。对话历史提供关键上下文，使Agent能在先前交互和用户反馈背景下评估输出。没有记忆时，反思是独立事件;有了记忆，反思成为累积过程。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-6",
        "num": 6,
        "type": "single",
        "question": "在LangChain反思循环代码示例中，评审者Agent使用什么短语来表示代码已完美无需进一步修改?",
        "options": [
          {
            "label": "A",
            "text": "CODE_COMPLETE"
          },
          {
            "label": "B",
            "text": "CODE_IS_PERFECT"
          },
          {
            "label": "C",
            "text": "NO_ISSUES_FOUND"
          },
          {
            "label": "D",
            "text": "REVIEW_PASSED"
          }
        ],
        "answer": "B",
        "explanation": "在代码示例中，当评审者Agent认为代码完美并满足所有要求时，会响应短语'CODE_IS_PERFECT'。这个短语被用作停止条件。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-7",
        "num": 7,
        "type": "single",
        "question": "使用Google ADK实现反思模式时，SequentialAgent的作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "并行执行多个Agent"
          },
          {
            "label": "B",
            "text": "确保生成器在审查者之前按顺序运行"
          },
          {
            "label": "C",
            "text": "自动生成代码"
          },
          {
            "label": "D",
            "text": "管理API密钥"
          }
        ],
        "answer": "B",
        "explanation": "SequentialAgent用于管理两个Agent的执行顺序，确保生成器先运行，然后是评审者。这是实现反思流程顺序执行的关键组件。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-8",
        "num": 8,
        "type": "single",
        "question": "反思模式最适合以下哪种场景?",
        "options": [
          {
            "label": "A",
            "text": "需要快速响应的实时聊天"
          },
          {
            "label": "B",
            "text": "对输出质量、准确性要求高于速度和成本的任务"
          },
          {
            "label": "C",
            "text": "简单的数据查询"
          },
          {
            "label": "D",
            "text": "固定格式的表单填写"
          }
        ],
        "answer": "B",
        "explanation": "当最终输出的质量、准确性和细节比速度和成本更重要时使用反思模式。它对生成精炼长篇内容、编写调试代码以及创建详细计划等任务特别有效。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-9",
        "num": 9,
        "type": "single",
        "question": "反思模式的主要代价(trade-off)是什么?",
        "options": [
          {
            "label": "A",
            "text": "代码实现复杂"
          },
          {
            "label": "B",
            "text": "需要更多的训练数据"
          },
          {
            "label": "C",
            "text": "增加的延迟和计算成本，以及超出上下文窗口的风险"
          },
          {
            "label": "D",
            "text": "只能使用特定LLM模型"
          }
        ],
        "answer": "C",
        "explanation": "虽然反思模式显著提升输出质量，但也带来重要权衡。迭代过程虽强大，但可能导致更高成本和延迟。此外，随着每次迭代对话历史扩展，可能超出模型上下文窗口或被API服务限制。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-10",
        "num": 10,
        "type": "single",
        "question": "在反思模式的代码示例中，为什么要使用较低的temperature值(如0.1)?",
        "options": [
          {
            "label": "A",
            "text": "为了节省计算资源"
          },
          {
            "label": "B",
            "text": "为了获得更确定性的输出"
          },
          {
            "label": "C",
            "text": "为了加快响应速度"
          },
          {
            "label": "D",
            "text": "为了增加创意性"
          }
        ],
        "answer": "B",
        "explanation": "使用较低的temperature值是为了获得更确定性的输出。在反思场景中，需要稳定、可预测的结果来进行有效的评估和优化。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-11",
        "num": 11,
        "type": "multiple",
        "question": "反思模式适用于以下哪些实际应用场景?",
        "options": [
          {
            "label": "A",
            "text": "创意写作与内容生成"
          },
          {
            "label": "B",
            "text": "代码生成与调试"
          },
          {
            "label": "C",
            "text": "复杂问题解决"
          },
          {
            "label": "D",
            "text": "摘要与信息综合"
          },
          {
            "label": "E",
            "text": "简单数据复制"
          }
        ],
        "answer": "ABCD",
        "explanation": "反思模式在输出质量、准确性或复杂约束遵循度至关重要的场景中极具价值，包括:创意写作与内容生成、代码生成与调试、复杂问题解决、摘要与信息综合、规划与策略、对话Agent等。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-12",
        "num": 12,
        "type": "multiple",
        "question": "反思模式的典型流程包括哪些步骤?",
        "options": [
          {
            "label": "A",
            "text": "执行:Agent执行任务或生成初始输出"
          },
          {
            "label": "B",
            "text": "评估/评审:分析上一步结果"
          },
          {
            "label": "C",
            "text": "反思/优化:基于评审意见确定改进方向"
          },
          {
            "label": "D",
            "text": "迭代:重复进行直至获得满意结果"
          },
          {
            "label": "E",
            "text": "广播:将结果发送给多个接收者"
          }
        ],
        "answer": "ABCD",
        "explanation": "反思模式的典型流程包括:1.执行- Agent执行任务或生成初始输出;2.评估/评审- 分析上一步结果;3.反思/优化- 基于评审意见确定改进方向;4.迭代(可选但常见)- 重复进行直至获得满意结果或达到停止条件。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-13",
        "num": 13,
        "type": "multiple",
        "question": "在\"生产者-评审者\"模型中，生产者Agent的特点包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "主要职责是执行任务的初始工作"
          },
          {
            "label": "B",
            "text": "完全专注于内容生成"
          },
          {
            "label": "C",
            "text": "负责评估输出的质量"
          },
          {
            "label": "D",
            "text": "接收初始提示并生成输出的第一版"
          },
          {
            "label": "E",
            "text": "以全新视角处理输出"
          }
        ],
        "answer": "ABD",
        "explanation": "生产者Agent的主要职责是执行任务的初始工作，完全专注于内容生成，接收初始提示并生成输出的第一版。选项C和E是评审者Agent的特点。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-14",
        "num": 14,
        "type": "multiple",
        "question": "以下关于反思模式的描述，哪些是正确的?",
        "options": [
          {
            "label": "A",
            "text": "反思可以由专门的Agent来促进"
          },
          {
            "label": "B",
            "text": "反思是一种自我纠正或自我改进机制"
          },
          {
            "label": "C",
            "text": "反思总是需要两个独立的LLM模型"
          },
          {
            "label": "D",
            "text": "反思使Agent能够基于反馈迭代优化输出"
          },
          {
            "label": "E",
            "text": "反思只适用于文本生成任务"
          }
        ],
        "answer": "ABD",
        "explanation": "反思模式是一种自我纠正或自我改进机制，可以由专门的Agent来促进，使Agent能够基于反馈、内部评审或与预期标准的对比，迭代优化其输出或调整策略。它不总是需要两个独立的LLM模型，也不只适用于文本生成任务。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-15",
        "num": 15,
        "type": "multiple",
        "question": "在LangChain反思循环代码示例中，用于评估代码的评审者Agent需要检查哪些方面?",
        "options": [
          {
            "label": "A",
            "text": "事实准确性"
          },
          {
            "label": "B",
            "text": "代码错误"
          },
          {
            "label": "C",
            "text": "风格问题"
          },
          {
            "label": "D",
            "text": "缺失的边缘情况"
          },
          {
            "label": "E",
            "text": "改进领域"
          }
        ],
        "answer": "ABCDE",
        "explanation": "根据代码示例中的reflector_prompt，评审者Agent需要根据原始任务要求批判性地评估提供的Python代码，查找错误、风格问题、缺失的边缘情况和改进领域。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-16",
        "num": 16,
        "type": "multiple",
        "question": "反思模式与哪些其他章节的概念存在交叉点?",
        "options": [
          {
            "label": "A",
            "text": "目标设定和监控(第11章)"
          },
          {
            "label": "B",
            "text": "记忆管理(第8章)"
          },
          {
            "label": "C",
            "text": "提示链(第2章)"
          },
          {
            "label": "D",
            "text": "路由(第3章)"
          },
          {
            "label": "E",
            "text": "并行化(第3章)"
          }
        ],
        "answer": "AB",
        "explanation": "反思与目标设定和监控(第11章)存在交叉点:目标为Agent自我评估提供最终基准，监控跟踪其进展。此外，当LLM保持对话记忆(第8章)时，反思模式有效性显著增强。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-17",
        "num": 17,
        "type": "multiple",
        "question": "使用反思模式时需要注意的风险包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "超出模型上下文窗口的风险"
          },
          {
            "label": "B",
            "text": "被API服务限制的风险"
          },
          {
            "label": "C",
            "text": "输出质量下降的风险"
          },
          {
            "label": "D",
            "text": "增加的延迟和计算成本"
          },
          {
            "label": "E",
            "text": "内存密集的问题"
          }
        ],
        "answer": "ABDE",
        "explanation": "反思模式的优势以增加的延迟和计算成本为代价，同时伴随超出模型上下文窗口或被API服务限制的更高风险。此外，该模式内存密集，随着每次迭代对话历史扩展。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-18",
        "num": 18,
        "type": "multiple",
        "question": "在Google ADK的反思实现中，评审者Agent的输出结构包含哪些键?",
        "options": [
          {
            "label": "A",
            "text": "status"
          },
          {
            "label": "B",
            "text": "reasoning"
          },
          {
            "label": "C",
            "text": "code"
          },
          {
            "label": "D",
            "text": "suggestions"
          },
          {
            "label": "E",
            "text": "score"
          }
        ],
        "answer": "AB",
        "explanation": "在ADK代码示例中，评审者Agent的输出是包含两个键的结构化字典:status(字符串，\"ACCURATE\"或\"INACCURATE\")和reasoning(字符串，提供对状态的清楚解释)。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-19",
        "num": 19,
        "type": "multiple",
        "question": "以下哪些是反思模式在代码生成与调试场景中的优势?",
        "options": [
          {
            "label": "A",
            "text": "生成更健壮和功能完善的代码"
          },
          {
            "label": "B",
            "text": "自动识别错误或低效环节"
          },
          {
            "label": "C",
            "text": "基于测试或分析结果修改代码"
          },
          {
            "label": "D",
            "text": "减少代码行数"
          },
          {
            "label": "E",
            "text": "完全消除人为代码审查"
          }
        ],
        "answer": "ABC",
        "explanation": "在代码生成与调试场景中，反思模式的优势包括:编写初始代码、运行测试或静态分析、识别错误或低效环节，然后基于发现修改代码，从而生成更健壮和功能完善的代码。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-20",
        "num": 20,
        "type": "multiple",
        "question": "实现完整的迭代反思过程需要哪些关键机制?",
        "options": [
          {
            "label": "A",
            "text": "状态管理"
          },
          {
            "label": "B",
            "text": "循环执行机制"
          },
          {
            "label": "C",
            "text": "并行处理"
          },
          {
            "label": "D",
            "text": "反馈循环"
          },
          {
            "label": "E",
            "text": "数据加密"
          }
        ],
        "answer": "ABD",
        "explanation": "实现完整的迭代反思过程需要状态管理和循环执行机制。虽然这些在基于图的框架(如LangGraph)中内置处理或通过自定义程序代码实现，但核心是反馈循环机制。并行处理和数据加密不是反思模式的核心需求。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-21",
        "num": 21,
        "type": "judge",
        "question": "反思模式中的评审者Agent必须使用与生产者Agent不同的LLM模型。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "评审者Agent不需要使用不同的LLM模型。通常使用同一个LLM但使用不同的系统提示(System Prompt)来定义不同的角色。关注点分离通过提示设计实现，而非必须使用不同模型。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-22",
        "num": 22,
        "type": "judge",
        "question": "反思模式引入的反馈循环允许Agent不仅产生输出，还能检查输出并识别改进空间。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "这正是反思模式的核心特征。与简单顺序链不同，反思引入了反馈循环，使Agent能够评估自身工作，识别潜在问题或改进空间，并运用这些洞察生成优化版本。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-23",
        "num": 23,
        "type": "judge",
        "question": "反思模式只能在LangChain框架中实现。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "反思模式可以在多种框架中实现，包括LangChain/LangGraph、Google ADK、Crew.AI等。教材中提供了LangChain和ADK两种实现示例。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-24",
        "num": 24,
        "type": "judge",
        "question": "在没有对话记忆的情况下，反思是一个累积过程，每个周期基于前一个构建。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "恰恰相反。没有记忆时，反思是独立事件;有了记忆，反思才成为累积过程，每个周期基于前一个，实现更智能的上下文感知优化。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-25",
        "num": 25,
        "type": "judge",
        "question": "反思模式对所有任务都是最佳选择，应该总是启用。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "反思模式有成本和延迟代价，并不适合所有场景。当最终输出的质量、准确性和细节比速度和成本更重要时才使用反思模式。对于需要快速响应或简单任务，反思模式可能不是最优选择。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-26",
        "num": 26,
        "type": "judge",
        "question": "在LangChain的反思循环示例中，对话历史(message_history)被维护并在每一步传递给LLM以提供上下文。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "在代码示例中，对话历史被维护并在每一步传递给语言模型，为生成/优化和反思阶段提供上下文。这确保模型能够基于先前的交互进行有效的反思和改进。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-27",
        "num": 27,
        "type": "judge",
        "question": "反思模式中的迭代优化过程通常会一直进行，直到人工干预停止。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "反思循环通常有明确的停止条件，如评审者确认代码完美(CODE_IS_PERFECT)或达到最大迭代次数。这不需要人工干预，而是通过预设条件自动停止。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-28",
        "num": 28,
        "type": "judge",
        "question": "\"认知偏差\"是指Agent在审查自身工作时可能产生的偏差，通过分离生产者和评审者角色可以有效避免。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "关注点分离有效避免了Agent审查自身工作时可能产生的\"认知偏差\"。评审者Agent以全新视角处理输出，专注于发现错误和改进空间，从而产生更客观的评审结果。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-29",
        "num": 29,
        "type": "judge",
        "question": "在Google ADK中，LlmAgent的output_key参数用于指定该Agent的输出保存到哪个状态键。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "在ADK代码示例中，output_key参数确实用于指定Agent输出保存的状态键。例如，generator的output_key=\"draft_text\"意味着其输出保存到state['draft_text']。",
        "topic": "反思模式"
      },
      {
        "id": "Reflection-30",
        "num": 30,
        "type": "judge",
        "question": "反思模式可以与目标设定和监控机制协同工作，使Agent从被动执行者转变为有目的的自适应工作体。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "反思与目标设定和监控存在交叉点:目标为Agent自我评估提供最终基准，监控跟踪其进展。反思常充当纠正引擎，利用监控反馈分析偏差并调整策略。这种协同使Agent从被动执行者转变为有目的的自适应工作体。",
        "topic": "反思模式"
      }
    ]
  },
  "Tool Use": {
    "name": "工具使用",
    "nameEn": "Tool Use",
    "questions": [
      {
        "id": "Tool Use-1",
        "num": 1,
        "type": "single",
        "question": "工具使用模式中，LLM在决定使用工具后会生成什么类型的输出?",
        "options": [
          {
            "label": "A",
            "text": "纯文本描述"
          },
          {
            "label": "B",
            "text": "结构化输出(通常是JSON对象)"
          },
          {
            "label": "C",
            "text": "二进制代码"
          },
          {
            "label": "D",
            "text": "XML配置文件"
          }
        ],
        "answer": "B",
        "explanation": "当LLM决定使用工具时，它会生成一个结构化输出(通常是JSON对象)，指定要调用的工具名称和要传递给它的参数。这种结构化格式便于智能体框架解析和执行。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-2",
        "num": 2,
        "type": "single",
        "question": "在工具使用模式的工作流程中，\"工具执行\"步骤由谁负责?",
        "options": [
          {
            "label": "A",
            "text": "大语言模型(LLM)"
          },
          {
            "label": "B",
            "text": "智能体框架或编排层"
          },
          {
            "label": "C",
            "text": "终端用户"
          },
          {
            "label": "D",
            "text": "工具定义本身"
          }
        ],
        "answer": "B",
        "explanation": "工具执行由智能体框架或编排层负责。它们拦截LLM生成的结构化输出，识别请求的工具，并使用提供的参数执行实际的外部函数。LLM只负责决策和生成调用请求，不直接执行工具。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-3",
        "num": 3,
        "type": "single",
        "question": "在LangChain中，使用什么装饰器来定义工具?",
        "options": [
          {
            "label": "A",
            "text": "@function_tool"
          },
          {
            "label": "B",
            "text": "@tool"
          },
          {
            "label": "C",
            "text": "@define_tool"
          },
          {
            "label": "D",
            "text": "@create_tool"
          }
        ],
        "answer": "B",
        "explanation": "在LangChain中，使用@tool装饰器(代码中为@langchain_tool，即from langchain_core.tools import tool as langchain_tool)来定义工具。这个装饰器将普通的Python函数转换为LangChain可以识别和使用的工具。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-4",
        "num": 4,
        "type": "single",
        "question": "Google ADK中的built_in_code_execution工具的主要作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "搜索互联网信息"
          },
          {
            "label": "B",
            "text": "查询企业数据库"
          },
          {
            "label": "C",
            "text": "在沙盒环境中执行Python代码"
          },
          {
            "label": "D",
            "text": "发送电子邮件"
          }
        ],
        "answer": "C",
        "explanation": "Google ADK的built_in_code_execution工具提供沙盒化Python解释器，让模型能编写运行代码执行计算、操作数据结构及运行脚本。此功能对需要确定性逻辑和精确计算的任务至关重要。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-5",
        "num": 5,
        "type": "single",
        "question": "工具使用模式将语言模型从什么转变为能够感知、推理和行动的Agent?",
        "options": [
          {
            "label": "A",
            "text": "代码生成器"
          },
          {
            "label": "B",
            "text": "文本生成器"
          },
          {
            "label": "C",
            "text": "图像处理器"
          },
          {
            "label": "D",
            "text": "音频分析器"
          }
        ],
        "answer": "B",
        "explanation": "工具使用将语言模型从文本生成器转变为能够在数字或物理世界中感知、推理和行动的Agent。这是工具使用模式的核心价值所在。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-6",
        "num": 6,
        "type": "single",
        "question": "在CrewAI框架中，定义Agent时需要指定tools参数，这个参数的作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "指定Agent使用的LLM模型"
          },
          {
            "label": "B",
            "text": "指定Agent可以使用的工具列表"
          },
          {
            "label": "C",
            "text": "指定Agent的输出格式"
          },
          {
            "label": "D",
            "text": "指定Agent的日志级别"
          }
        ],
        "answer": "B",
        "explanation": "在CrewAI中，tools参数用于指定Agent可以使用的工具列表。例如代码中`tools=[get_stock_price]`表示该财务分析师Agent可以使用get_stock_price工具来查询股票价格。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-7",
        "num": 7,
        "type": "single",
        "question": "工具定义过程中，需要向LLM提供哪些信息?",
        "options": [
          {
            "label": "A",
            "text": "函数的目的、名称以及参数的类型和描述"
          },
          {
            "label": "B",
            "text": "仅函数的名称"
          },
          {
            "label": "C",
            "text": "函数的源代码"
          },
          {
            "label": "D",
            "text": "函数的执行时间限制"
          }
        ],
        "answer": "A",
        "explanation": "工具定义包括向LLM描述外部函数的目的、名称以及它接受的参数及其类型和描述。这些信息帮助LLM理解工具的功能和如何正确调用它。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-8",
        "num": 8,
        "type": "single",
        "question": "Vertex AI扩展(Vertex Extensions)与普通工具调用的主要区别是什么?",
        "options": [
          {
            "label": "A",
            "text": "扩展功能更强大"
          },
          {
            "label": "B",
            "text": "扩展只能用于Google产品"
          },
          {
            "label": "C",
            "text": "Vertex AI自动执行扩展，而工具调用需要手动执行"
          },
          {
            "label": "D",
            "text": "扩展不需要API密钥"
          }
        ],
        "answer": "C",
        "explanation": "根据教材，扩展和工具调用之间的关键区别在于它们的执行方式:Vertex AI自动执行扩展，而工具调用需要用户或客户端手动执行。扩展还提供企业级安全性、数据隐私和性能保证。这需要理解企业级AI系统的架构差异。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-9",
        "num": 9,
        "type": "single",
        "question": "在LangChain的工具调用Agent中，ChatPromptTemplate需要包含哪个特殊占位符?",
        "options": [
          {
            "label": "A",
            "text": "{agent_output}"
          },
          {
            "label": "B",
            "text": "{tool_result}"
          },
          {
            "label": "C",
            "text": "{agent_scratchpad}"
          },
          {
            "label": "D",
            "text": "{llm_response}"
          }
        ],
        "answer": "C",
        "explanation": "在LangChain中，创建工具调用Agent的提示词模板需要一个`agent_scratchpad`占位符，用于Agent的内部步骤，包括工具调用和结果处理等中间过程。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-10",
        "num": 10,
        "type": "single",
        "question": "当工具无法找到请求的数据时(如股票代码不存在)，最佳实践是什么?",
        "options": [
          {
            "label": "A",
            "text": "返回空字符串"
          },
          {
            "label": "B",
            "text": "返回None值"
          },
          {
            "label": "C",
            "text": "引发特定错误(如ValueError)"
          },
          {
            "label": "D",
            "text": "返回错误消息字符串"
          }
        ],
        "answer": "C",
        "explanation": "根据CrewAI示例代码中的最佳实践，当工具无法找到数据时，应该引发特定错误(如ValueError)，而不是返回字符串。这样Agent可以正确处理异常情况并决定下一步行动。返回错误字符串可能会被误解为有效结果。理解这一区别需要对Agent的异常处理机制有深入理解。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-11",
        "num": 11,
        "type": "multiple",
        "question": "工具使用模式的典型工作流程包括哪些步骤?",
        "options": [
          {
            "label": "A",
            "text": "工具定义"
          },
          {
            "label": "B",
            "text": "LLM决策"
          },
          {
            "label": "C",
            "text": "工具调用生成"
          },
          {
            "label": "D",
            "text": "工具执行"
          },
          {
            "label": "E",
            "text": "观察/结果返回"
          }
        ],
        "answer": "ABCDE",
        "explanation": "工具使用模式的完整工作流程包括6个步骤:工具定义、LLM决策、工具调用生成、工具执行、观察/结果返回，以及可选的LLM处理步骤。所有这些都是工具调用流程的重要组成部分。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-12",
        "num": 12,
        "type": "multiple",
        "question": "以下哪些是工具使用模式的典型应用场景?",
        "options": [
          {
            "label": "A",
            "text": "从外部源检索实时信息"
          },
          {
            "label": "B",
            "text": "与数据库和API交互"
          },
          {
            "label": "C",
            "text": "执行计算和数据分析"
          },
          {
            "label": "D",
            "text": "发送通信(如电子邮件)"
          },
          {
            "label": "E",
            "text": "控制智能家居设备"
          }
        ],
        "answer": "ABCDE",
        "explanation": "这些都是教材中提到的工具使用模式的典型应用场景:1)从外部源检索信息(天气API)2)与数据库和API交互(电商Agent)3)执行计算(金融Agent)4)发送通信(个人助理Agent)5)控制其他系统(智能家居Agent)。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-13",
        "num": 13,
        "type": "multiple",
        "question": "Google ADK提供了哪些预构建工具?",
        "options": [
          {
            "label": "A",
            "text": "Google搜索工具"
          },
          {
            "label": "B",
            "text": "代码执行工具"
          },
          {
            "label": "C",
            "text": "Vertex AI搜索工具"
          },
          {
            "label": "D",
            "text": "电子邮件发送工具"
          },
          {
            "label": "E",
            "text": "Vertex Extensions"
          }
        ],
        "answer": "ABCE",
        "explanation": "根据教材，Google ADK提供的预构建工具包括:Google搜索工具(google_search)、代码执行工具(built_in_code_execution)、Vertex AI搜索工具(VSearchAgent)以及Vertex Extensions。电子邮件发送工具不是ADK的预构建工具。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-14",
        "num": 14,
        "type": "multiple",
        "question": "在LangChain中创建工具调用Agent需要哪些组件?",
        "options": [
          {
            "label": "A",
            "text": "具有工具调用能力的LLM模型"
          },
          {
            "label": "B",
            "text": "工具列表"
          },
          {
            "label": "C",
            "text": "ChatPromptTemplate"
          },
          {
            "label": "D",
            "text": "create_tool_calling_agent函数"
          },
          {
            "label": "E",
            "text": "AgentExecutor"
          }
        ],
        "answer": "ABCDE",
        "explanation": "在LangChain中创建工具调用Agent需要:1)具有工具调用能力的LLM模型 2)定义的工具列表 3)包含agent_scratchpad的ChatPromptTemplate 4)create_tool_calling_agent函数来创建Agent 5)AgentExecutor作为运行时执行器。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-15",
        "num": 15,
        "type": "multiple",
        "question": "工具使用模式解决了LLM的哪些固有局限性?",
        "options": [
          {
            "label": "A",
            "text": "知识仅限于训练数据"
          },
          {
            "label": "B",
            "text": "无法执行精确计算"
          },
          {
            "label": "C",
            "text": "无法访问实时信息"
          },
          {
            "label": "D",
            "text": "无法与用户特定数据交互"
          },
          {
            "label": "E",
            "text": "无法触发现实世界的行动"
          }
        ],
        "answer": "ABCDE",
        "explanation": "工具使用模式是基础性的，因为它打破了LLM训练数据的限制，允许它访问最新信息、执行它内部无法完成的计算、与用户特定数据交互或触发现实世界的行动。这些都是LLM的固有局限性。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-16",
        "num": 16,
        "type": "multiple",
        "question": "以下哪些框架支持工具使用模式的实现?",
        "options": [
          {
            "label": "A",
            "text": "LangChain"
          },
          {
            "label": "B",
            "text": "LangGraph"
          },
          {
            "label": "C",
            "text": "Google ADK"
          },
          {
            "label": "D",
            "text": "CrewAI"
          },
          {
            "label": "E",
            "text": "TensorFlow"
          }
        ],
        "answer": "ABCD",
        "explanation": "根据教材，LangChain、LangGraph、Google Agent Developer Kit (ADK)和CrewAI都为定义工具并将它们集成到Agent工作流中提供了强大的支持。TensorFlow是机器学习框架，不是专门用于Agent开发的框架。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-17",
        "num": 17,
        "type": "multiple",
        "question": "在CrewAI中，定义一个完整的工具使用场景需要哪些组件?",
        "options": [
          {
            "label": "A",
            "text": "Agent(定义角色和目标)"
          },
          {
            "label": "B",
            "text": "Task(定义具体任务)"
          },
          {
            "label": "C",
            "text": "Tool(定义可用工具)"
          },
          {
            "label": "D",
            "text": "Crew(组建团队)"
          },
          {
            "label": "E",
            "text": "Runner(运行器)"
          }
        ],
        "answer": "ABCD",
        "explanation": "在CrewAI中需要:1)Agent定义角色、目标和可用工具 2)Task定义具体任务描述和预期输出 3)Tool使用@tool装饰器定义工具功能 4)Crew将Agent和Task组合成团队。Runner是Google ADK的概念，不是CrewAI的组件。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-18",
        "num": 18,
        "type": "multiple",
        "question": "Google ADK的LlmAgent配置中可以包含哪些参数?",
        "options": [
          {
            "label": "A",
            "text": "name"
          },
          {
            "label": "B",
            "text": "model"
          },
          {
            "label": "C",
            "text": "instruction"
          },
          {
            "label": "D",
            "text": "code_executor"
          },
          {
            "label": "E",
            "text": "tools"
          }
        ],
        "answer": "ABCDE",
        "explanation": "根据教材代码示例，Google ADK的LlmAgent可以配置:name(Agent名称)、model(使用的模型)、instruction(指令说明)、code_executor(代码执行器)、tools(工具列表)以及description(描述)等参数。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-19",
        "num": 19,
        "type": "multiple",
        "question": "工具使用模式中，\"工具\"可以是什么形式?",
        "options": [
          {
            "label": "A",
            "text": "传统函数"
          },
          {
            "label": "B",
            "text": "复杂的API端点"
          },
          {
            "label": "C",
            "text": "数据库查询请求"
          },
          {
            "label": "D",
            "text": "向其他专业Agent发送的指令"
          },
          {
            "label": "E",
            "text": "代码解释器"
          }
        ],
        "answer": "ABCDE",
        "explanation": "根据教材，采用更广泛的\"工具调用\"概念更具实践价值。\"工具\"既可以是传统函数，也可以是复杂的API端点、数据库查询请求，甚至是向其他专业Agent发送的指令，以及代码解释器等。这种抽象理解需要跳出传统编程思维，将Agent视为跨数字资源和智能实体生态系统的编排者。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-20",
        "num": 20,
        "type": "multiple",
        "question": "在Google ADK中使用VSearchAgent时，需要配置哪些关键参数?",
        "options": [
          {
            "label": "A",
            "text": "name"
          },
          {
            "label": "B",
            "text": "datastore_id"
          },
          {
            "label": "C",
            "text": "model"
          },
          {
            "label": "D",
            "text": "app_name"
          },
          {
            "label": "E",
            "text": "session_service"
          }
        ],
        "answer": "ABC",
        "explanation": "VSearchAgent的配置参数包括:name(Agent名称)、datastore_id(Vertex AI搜索数据存储ID)、model(使用的模型)以及可选的model_parameters。app_name和session_service是Runner的配置参数，不是VSearchAgent的直接参数。这需要区分Agent定义和运行时配置的概念。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-21",
        "num": 21,
        "type": "judge",
        "question": "在工具使用模式中，LLM直接执行外部函数调用。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "错误。在工具使用模式中，LLM只负责决策和生成结构化的工具调用请求，实际的工具执行由智能体框架或编排层完成。LLM不会直接执行外部函数。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-22",
        "num": 22,
        "type": "judge",
        "question": "工具使用模式只适用于需要访问互联网的场景。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "错误。工具使用模式的应用场景非常广泛，不仅限于访问互联网。它还包括与数据库交互、执行计算、发送通信、执行代码、控制智能设备等多种场景，凡是需要突破LLM内部知识限制的场景都适用。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-23",
        "num": 23,
        "type": "judge",
        "question": "在LangChain中，AgentExecutor负责调用Agent并执行所选的工具。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "正确。AgentExecutor是调用Agent并执行所选工具的运行时。它管理Agent的执行流程，包括调用LLM、解析工具调用请求、执行工具并将结果返回给Agent。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-24",
        "num": 24,
        "type": "judge",
        "question": "Google ADK的代码执行工具在本地环境中直接运行用户代码。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "错误。Google ADK的built_in_code_execution工具提供的是沙盒化Python解释器，代码在隔离的沙盒环境中执行，而不是直接在用户的本地环境中运行，这确保了安全性。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-25",
        "num": 25,
        "type": "judge",
        "question": "在CrewAI中，一个工具必须返回字符串类型的结果。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "错误。根据教材示例，CrewAI工具可以返回不同类型的数据，例如get_stock_price工具返回float类型的价格数据。最佳实践是让工具返回干净的数据(如浮点数)或引发标准Python错误，而不是强制返回字符串。这涉及到类型系统和Agent如何解析工具返回值的深层理解。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-26",
        "num": 26,
        "type": "judge",
        "question": "工具定义时的描述信息对LLM理解何时以及如何使用工具至关重要。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "正确。工具定义包括函数的目的、名称以及参数的类型和描述。这些描述信息帮助LLM理解工具的功能、适用场景以及如何正确传递参数，是LLM做出正确工具调用决策的基础。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-27",
        "num": 27,
        "type": "judge",
        "question": "Vertex AI扩展和普通工具调用的执行方式完全相同。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "错误。Vertex AI扩展和工具调用之间的关键区别在于执行方式:Vertex AI自动执行扩展，而工具调用需要用户或客户端手动执行。此外，扩展还提供企业级安全性和性能保证。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-28",
        "num": 28,
        "type": "judge",
        "question": "工具使用模式允许LLM突破训练数据的限制，访问最新信息。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "正确。工具使用模式是基础性的，因为它打破了LLM训练数据的限制，允许它访问最新信息、执行它内部无法完成的计算、与用户特定数据交互或触发现实世界的行动。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-29",
        "num": 29,
        "type": "judge",
        "question": "在LangChain中创建工具调用Agent时，必须使用具有函数/工具调用能力的模型。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "正确。如教材代码注释所述，需要\"具有函数/工具调用能力的模型\"。不是所有LLM都支持工具调用，必须选择支持此功能的模型(如Gemini系列、GPT系列等)才能实现工具使用。",
        "topic": "工具使用"
      },
      {
        "id": "Tool Use-30",
        "num": 30,
        "type": "judge",
        "question": "工具使用只能用于单个工具调用的场景，不支持连续调用多个工具。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "错误。工具使用模式支持连续调用多个工具。例如金融Agent的用例中，LLM先调用股票API获取当前价格，然后调用计算器工具计算潜在利润。工具使用的工作流程允许多轮工具调用和结果处理。理解这一点需要掌握Agent工作流的复杂编排机制。",
        "topic": "工具使用"
      }
    ]
  },
  "Planning": {
    "name": "规划",
    "nameEn": "Planning",
    "questions": [
      {
        "id": "Planning-1",
        "num": 1,
        "type": "single",
        "question": "规划模式的核心能力是什么?",
        "options": [
          {
            "label": "A",
            "text": "对即时输入做出快速反应"
          },
          {
            "label": "B",
            "text": "将复杂任务分解为更小的可管理步骤，制定实现期望结果的策略"
          },
          {
            "label": "C",
            "text": "存储大量的历史数据"
          },
          {
            "label": "D",
            "text": "生成随机的行动序列"
          }
        ],
        "answer": "B",
        "explanation": "规划模式的核心在于Agent或Agent系统制定一系列行动以从初始状态向目标状态移动的能力，需要将复杂任务分解为更小的可管理步骤。",
        "topic": "规划"
      },
      {
        "id": "Planning-2",
        "num": 2,
        "type": "single",
        "question": "当规划Agent的首选方案受阻时，高效Agent的正确行为是什么?",
        "options": [
          {
            "label": "A",
            "text": "立即终止任务并报告失败"
          },
          {
            "label": "B",
            "text": "记录新约束、重新评估选项，并制定新计划"
          },
          {
            "label": "C",
            "text": "忽略障碍继续执行原计划"
          },
          {
            "label": "D",
            "text": "将问题转交给人类处理"
          }
        ],
        "answer": "B",
        "explanation": "高效的规划Agent具有适应性，当首选场地不可用或遇到其他障碍时，Agent会记录新约束、重新评估选项，并制定替代方案。",
        "topic": "规划"
      },
      {
        "id": "Planning-3",
        "num": 3,
        "type": "single",
        "question": "以下哪种情况更适合使用固定工作流而非动态规划Agent?",
        "options": [
          {
            "label": "A",
            "text": "解决方案未知需要探索的任务"
          },
          {
            "label": "B",
            "text": "问题已被充分理解且可重复的任务"
          },
          {
            "label": "C",
            "text": "需要根据新信息调整策略的任务"
          },
          {
            "label": "D",
            "text": "目标状态不明确的任务"
          }
        ],
        "answer": "B",
        "explanation": "当问题的解决方案已经被充分理解且可重复时，将Agent限制为预定的固定工作流更有效，可以减少不确定性和不可预测行为的风险。",
        "topic": "规划"
      },
      {
        "id": "Planning-4",
        "num": 4,
        "type": "single",
        "question": "在Crew AI的规划模式实现中，使用哪个Process来确保任务按顺序执行?",
        "options": [
          {
            "label": "A",
            "text": "Process.parallel"
          },
          {
            "label": "B",
            "text": "Process.sequential"
          },
          {
            "label": "C",
            "text": "Process.hierarchical"
          },
          {
            "label": "D",
            "text": "Process.concurrent"
          }
        ],
        "answer": "B",
        "explanation": "在Crew AI代码示例中，使用`process=Process.sequential`来确保任务按照顺序执行，这是规划模式实现的关键配置。",
        "topic": "规划"
      },
      {
        "id": "Planning-5",
        "num": 5,
        "type": "single",
        "question": "Google DeepResearch系统的核心特点是什么?",
        "options": [
          {
            "label": "A",
            "text": "只能执行单次搜索"
          },
          {
            "label": "B",
            "text": "通过多步Agent管道动态迭代查询，系统探索复杂主题"
          },
          {
            "label": "C",
            "text": "不需要用户确认研究计划"
          },
          {
            "label": "D",
            "text": "只能处理结构化数据"
          }
        ],
        "answer": "B",
        "explanation": "Google DeepResearch是基于Agent的自主信息检索与综合系统，通过多步Agent管道动态迭代查询Google搜索，系统探索复杂主题。这涉及复杂的架构理解。",
        "topic": "规划"
      },
      {
        "id": "Planning-6",
        "num": 6,
        "type": "single",
        "question": "Google DeepResearch在执行研究计划之前会做什么?",
        "options": [
          {
            "label": "A",
            "text": "直接开始搜索"
          },
          {
            "label": "B",
            "text": "将用户提示分解为多点研究计划供审阅修改"
          },
          {
            "label": "C",
            "text": "随机选择搜索关键词"
          },
          {
            "label": "D",
            "text": "跳过规划阶段"
          }
        ],
        "answer": "B",
        "explanation": "Google DeepResearch先将用户提示分解为多点研究计划供审阅修改，实现研究轨迹的协作塑造，计划获批后才开始执行。",
        "topic": "规划"
      },
      {
        "id": "Planning-7",
        "num": 7,
        "type": "single",
        "question": "OpenAI Deep Research API的哪个工具用于执行网络搜索?",
        "options": [
          {
            "label": "A",
            "text": "code_interpreter"
          },
          {
            "label": "B",
            "text": "web_search_preview"
          },
          {
            "label": "C",
            "text": "mcp_connector"
          },
          {
            "label": "D",
            "text": "file_search"
          }
        ],
        "answer": "B",
        "explanation": "在OpenAI Deep Research API中，使用`web_search_preview`工具来执行网络搜索，这是Agent获取外部信息的核心工具。",
        "topic": "规划"
      },
      {
        "id": "Planning-8",
        "num": 8,
        "type": "single",
        "question": "在OpenAI Deep Research API中，如何访问推理步骤的摘要信息?\n```python\n# 遍历 response.output 查找推理步骤\nfor item in response.output:\nif item.type == \"reasoning\":\nreasoning_summary = item.summary\nprint(f\"推理步骤: {reasoning_summary}\")\n```",
        "options": [
          {
            "label": "A",
            "text": "直接从response.output[0]获取"
          },
          {
            "label": "B",
            "text": "遍历response.output查找type为\"reasoning\"的项"
          },
          {
            "label": "C",
            "text": "调用response.get_reasoning(        )方法"
          },
          {
            "label": "D",
            "text": "访问response.reasoning属性"
          }
        ],
        "answer": "B",
        "explanation": "在代码示例中，需要遍历response.output查找type为\"reasoning\"的项:`reasoning_step = next(item for item in response.output if item.type == \"reasoning\")`",
        "topic": "规划"
      },
      {
        "id": "Planning-9",
        "num": 9,
        "type": "single",
        "question": "规划模式最适合处理哪种类型的任务?",
        "options": [
          {
            "label": "A",
            "text": "单步即可完成的简单任务"
          },
          {
            "label": "B",
            "text": "需要多个相互依赖操作才能完成的复杂任务"
          },
          {
            "label": "C",
            "text": "只需要调用一个工具的任务"
          },
          {
            "label": "D",
            "text": "不需要任何决策的任务"
          }
        ],
        "answer": "B",
        "explanation": "规划模式适用于复杂问题，这些问题通常无法单步解决，需要前瞻性规划和多个相互依赖的操作来实现目标。",
        "topic": "规划"
      },
      {
        "id": "Planning-10",
        "num": 10,
        "type": "single",
        "question": "在规划模式中，初始计划的正确角色定位是什么?",
        "options": [
          {
            "label": "A",
            "text": "必须严格遵循的固定脚本"
          },
          {
            "label": "B",
            "text": "只是起点而非固定脚本，需要根据实际情况调整"
          },
          {
            "label": "C",
            "text": "完全可以忽略的参考"
          },
          {
            "label": "D",
            "text": "只有在失败时才需要修改"
          }
        ],
        "answer": "B",
        "explanation": "初始计划仅是起点而非固定脚本，Agent的真正价值在于整合新信息、规避障碍的能力，需要根据实际情况动态调整。",
        "topic": "规划"
      },
      {
        "id": "Planning-11",
        "num": 11,
        "type": "multiple",
        "question": "规划模式的主要应用领域包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "过程任务自动化(如新员工入职流程)"
          },
          {
            "label": "B",
            "text": "机器人和自主导航"
          },
          {
            "label": "C",
            "text": "结构化信息综合(如研究报告生成)"
          },
          {
            "label": "D",
            "text": "简单的问答系统"
          }
        ],
        "answer": "ABC",
        "explanation": "规划模式应用于过程任务自动化、机器人和自主导航中的状态空间遍历、以及结构化信息综合等多个领域。简单问答系统不需要复杂规划。",
        "topic": "规划"
      },
      {
        "id": "Planning-12",
        "num": 12,
        "type": "multiple",
        "question": "使用规划Agent与简单任务执行Agent的选择取决于哪些因素?",
        "options": [
          {
            "label": "A",
            "text": "是否需要发现\"如何\"实现目标"
          },
          {
            "label": "B",
            "text": "解决方案是否已经知道"
          },
          {
            "label": "C",
            "text": "任务是否需要多次迭代"
          },
          {
            "label": "D",
            "text": "用户的预算限制"
          }
        ],
        "answer": "ABC",
        "explanation": "使用规划Agent取决于是否需要发现\"如何\"，还是已经知道解决方案。任务复杂度和迭代需求也是重要考量因素。",
        "topic": "规划"
      },
      {
        "id": "Planning-13",
        "num": 13,
        "type": "multiple",
        "question": "Crew AI实现规划模式时，Agent的定义包括哪些关键属性?",
        "options": [
          {
            "label": "A",
            "text": "role(角色)"
          },
          {
            "label": "B",
            "text": "goal(目标)"
          },
          {
            "label": "C",
            "text": "backstory(背景故事)"
          },
          {
            "label": "D",
            "text": "llm(语言模型)"
          }
        ],
        "answer": "ABCD",
        "explanation": "Crew AI的Agent定义包含role、goal、backstory、llm等关键属性，这些属性共同定义了Agent的能力和行为特征。",
        "topic": "规划"
      },
      {
        "id": "Planning-14",
        "num": 14,
        "type": "multiple",
        "question": "Google DeepResearch系统的架构特点包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "异步管理长时间运行的流程"
          },
          {
            "label": "B",
            "text": "对单点故障具有弹性"
          },
          {
            "label": "C",
            "text": "允许用户脱离并在完成时收到通知"
          },
          {
            "label": "D",
            "text": "只能处理公开网络资源"
          }
        ],
        "answer": "ABC",
        "explanation": "Google DeepResearch可以异步管理长时间运行的流程，对单点故障具有弹性，允许用户脱离。但它也支持集成用户提供的私有文档。",
        "topic": "规划"
      },
      {
        "id": "Planning-15",
        "num": 15,
        "type": "multiple",
        "question": "OpenAI Deep Research API提供的主要好处包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "结构化、带引用的输出"
          },
          {
            "label": "B",
            "text": "透明度(公开所有中间步骤)"
          },
          {
            "label": "C",
            "text": "可扩展性(支持MCP协议)"
          },
          {
            "label": "D",
            "text": "免费使用"
          }
        ],
        "answer": "ABC",
        "explanation": "OpenAI Deep Research API提供结构化引用输出、透明度和可扩展性等好处，但需要付费使用。",
        "topic": "规划"
      },
      {
        "id": "Planning-16",
        "num": 16,
        "type": "multiple",
        "question": "OpenAI Deep Research API可以访问哪些类型的中间步骤?",
        "options": [
          {
            "label": "A",
            "text": "推理步骤(reasoning)"
          },
          {
            "label": "B",
            "text": "网络搜索调用(web_search_call)"
          },
          {
            "label": "C",
            "text": "代码执行(code_interpreter_call)"
          },
          {
            "label": "D",
            "text": "用户认证步骤"
          }
        ],
        "answer": "ABC",
        "explanation": "OpenAI Deep Research API可以访问推理步骤、网络搜索调用和代码执行等中间步骤，这些都是Agent执行过程中的重要组成部分。需要深入理解API响应结构才能正确访问这些步骤。",
        "topic": "规划"
      },
      {
        "id": "Planning-17",
        "num": 17,
        "type": "multiple",
        "question": "规划模式的关键要点包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "规划使Agent能够将复杂目标分解为可操作的顺序步骤"
          },
          {
            "label": "B",
            "text": "LLM可以通过基于任务描述生成逐步方法来执行规划"
          },
          {
            "label": "C",
            "text": "明确提示或设计任务以要求规划步骤会鼓励这种行为"
          },
          {
            "label": "D",
            "text": "规划只适用于人类用户"
          }
        ],
        "answer": "ABC",
        "explanation": "规划模式的关键要点包括:分解复杂目标、LLM的规划能力、以及通过提示设计鼓励规划行为。规划适用于Agent系统。",
        "topic": "规划"
      },
      {
        "id": "Planning-18",
        "num": 18,
        "type": "multiple",
        "question": "Google DeepResearch在竞争分析场景中可以自动化哪些任务?",
        "options": [
          {
            "label": "A",
            "text": "收集市场趋势数据"
          },
          {
            "label": "B",
            "text": "整理竞争对手产品规格"
          },
          {
            "label": "C",
            "text": "分析公众情绪"
          },
          {
            "label": "D",
            "text": "制定最终战略决策"
          }
        ],
        "answer": "ABC",
        "explanation": "在竞争分析中，DeepResearch可以收集市场趋势、竞争对手产品规格和公众情绪数据，但最终战略决策仍需人类分析师做出。",
        "topic": "规划"
      },
      {
        "id": "Planning-19",
        "num": 19,
        "type": "multiple",
        "question": "规划模式适用于以下哪些场景?",
        "options": [
          {
            "label": "A",
            "text": "生成详细的研究报告"
          },
          {
            "label": "B",
            "text": "新员工入职流程自动化"
          },
          {
            "label": "C",
            "text": "执行竞争分析"
          },
          {
            "label": "D",
            "text": "单一工具调用"
          }
        ],
        "answer": "ABC",
        "explanation": "规划模式适用于生成研究报告、新员工入职和竞争分析等复杂任务，而单一工具调用不需要规划。",
        "topic": "规划"
      },
      {
        "id": "Planning-20",
        "num": 20,
        "type": "multiple",
        "question": "OpenAI Deep Research API中，引用信息(annotations)包含哪些元数据?",
        "options": [
          {
            "label": "A",
            "text": "start_index和end_index(引用在文本中的位置)"
          },
          {
            "label": "B",
            "text": "title(来源标题)"
          },
          {
            "label": "C",
            "text": "url(来源链接)"
          },
          {
            "label": "D",
            "text": "page_rank(页面排名)"
          }
        ],
        "answer": "ABC",
        "explanation": "根据代码示例，annotations包含start_index、end_index、title和url等元数据，但不包含page_rank。这需要仔细阅读API响应结构。",
        "topic": "规划"
      },
      {
        "id": "Planning-21",
        "num": 21,
        "type": "judge",
        "question": "规划模式将简单的反应性Agent转变为战略性、目标导向的执行者。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "规划模式的核心价值在于将Agent从只能对即时输入做出反应提升为能够制定策略、规划路径并朝着目标工作的执行者。",
        "topic": "规划"
      },
      {
        "id": "Planning-22",
        "num": 22,
        "type": "judge",
        "question": "动态规划是所有任务的最佳解决方案，应该尽可能使用。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "动态规划是一个特定的工具，而不是通用解决方案。当问题的解决方案已经被充分理解且可重复时，固定工作流更有效。",
        "topic": "规划"
      },
      {
        "id": "Planning-23",
        "num": 23,
        "type": "judge",
        "question": "在Crew AI中，planner_writer_agent需要设置allow_delegation=True才能正常工作。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "在示例代码中，planner_writer_agent设置的是`allow_delegation=False`，表示该Agent不需要委托任务给其他Agent。",
        "topic": "规划"
      },
      {
        "id": "Planning-24",
        "num": 24,
        "type": "judge",
        "question": "Google DeepResearch系统在研究过程中只能访问公开的网络资源，无法处理私有文档。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "Google DeepResearch可以集成用户提供的文档，将来自私有来源的信息与其基于网络的研究相结合。",
        "topic": "规划"
      },
      {
        "id": "Planning-25",
        "num": 25,
        "type": "judge",
        "question": "LLM特别适合执行规划任务，因为它们可以基于庞大的训练数据生成合理且有效的计划。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "LLM基于其庞大的训练数据，能够理解任务描述并生成逐步的、合理的执行计划，这使其非常适合规划任务。",
        "topic": "规划"
      },
      {
        "id": "Planning-26",
        "num": 26,
        "type": "judge",
        "question": "OpenAI Deep Research API只支持一种模型选择。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "OpenAI Deep Research API支持多种模型，包括高质量综合模型(如o3-deep-research-2025-06-26)和低延迟模型(如o4-mini-deep-research-2025-06-26)。",
        "topic": "规划"
      },
      {
        "id": "Planning-27",
        "num": 27,
        "type": "judge",
        "question": "规划模式的核心是将高级目标转换为离散可执行步骤组成的结构化计划。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "规划模式的本质就是将高级目标转换为由离散可执行步骤组成的结构化计划，这是其核心功能。",
        "topic": "规划"
      },
      {
        "id": "Planning-28",
        "num": 28,
        "type": "judge",
        "question": "Google DeepResearch生成的最终报告只是发现的简单串联列表。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "Google DeepResearch的最终输出不是简单的串联列表，而是结构化的多页报告，包含对收集信息的批判性评估、主题识别和逻辑组织的连贯叙述。",
        "topic": "规划"
      },
      {
        "id": "Planning-29",
        "num": 29,
        "type": "judge",
        "question": "规划模式只在最终执行阶段才有价值，规划过程本身不产生价值。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "规划过程本身就是有价值的，它帮助组织思路、识别依赖关系和潜在障碍。Google DeepResearch会让用户审阅修改研究计划，实现研究轨迹的协作塑造。",
        "topic": "规划"
      },
      {
        "id": "Planning-30",
        "num": 30,
        "type": "judge",
        "question": "Google DeepResearch通过处理比人类研究人员在可比时间框架内通常可行的更大量和更多样化的信息来源，可以减少选择偏差的潜力。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "通过系统处理更大量和更多样化的信息来源，Google DeepResearch有助于减少选择偏差，增加发现不太明显但可能至关重要的信息的可能性。",
        "topic": "规划"
      }
    ]
  },
  "Memory Management": {
    "name": "记忆管理",
    "nameEn": "Memory Management",
    "questions": [
      {
        "id": "Memory Management-1",
        "num": 1,
        "type": "single",
        "question": "在Agent系统中，短期记忆(上下文记忆)主要存储在哪里?",
        "options": [
          {
            "label": "A",
            "text": "外部数据库"
          },
          {
            "label": "B",
            "text": "向量数据库"
          },
          {
            "label": "C",
            "text": "LLM的上下文窗口中"
          },
          {
            "label": "D",
            "text": "知识图谱"
          }
        ],
        "answer": "C",
        "explanation": "短期记忆(上下文记忆)类似于工作记忆，保存当前处理或最近访问的信息。对于使用LLM的Agent，短期记忆主要存在于上下文窗口中，包含最近消息、Agent回复、工具使用结果等。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-2",
        "num": 2,
        "type": "single",
        "question": "以下关于长期记忆的描述，哪项是正确的?",
        "options": [
          {
            "label": "A",
            "text": "长期记忆仅存在于当前会话中"
          },
          {
            "label": "B",
            "text": "长期记忆存储在LLM的上下文窗口中"
          },
          {
            "label": "C",
            "text": "长期记忆通常存储在数据库、知识图谱或向量数据库中"
          },
          {
            "label": "D",
            "text": "长期记忆在会话结束后会自动删除"
          }
        ],
        "answer": "C",
        "explanation": "长期记忆(持久记忆)作为Agent跨交互、任务或延长期间所需信息的存储库。数据通常存储在Agent即时处理环境之外，常见于数据库、知识图谱或向量数据库中。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-3",
        "num": 3,
        "type": "single",
        "question": "在Google ADK中，以下哪个组件负责管理单个聊天线程?",
        "options": [
          {
            "label": "A",
            "text": "MemoryService"
          },
          {
            "label": "B",
            "text": "Session"
          },
          {
            "label": "C",
            "text": "State"
          },
          {
            "label": "D",
            "text": "Runner"
          }
        ],
        "answer": "B",
        "explanation": "在ADK中，Session对象旨在跟踪和管理单个聊天线程。Session表示为google.adk.sessions.Session，封装了与特定对话线程相关的所有数据。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-4",
        "num": 4,
        "type": "single",
        "question": "在ADK中，如果要更新session.state，推荐的方法是什么?",
        "options": [
          {
            "label": "A",
            "text": "直接修改session.state字典"
          },
          {
            "label": "B",
            "text": "使用session_service.append_event(        )并在EventActions中包含state_delta"
          },
          {
            "label": "C",
            "text": "使用session.update_state(        )方法"
          },
          {
            "label": "D",
            "text": "创建新的Session对象"
          }
        ],
        "answer": "B",
        "explanation": "强烈不建议直接修改session.state字典，因为它会绕过标准事件处理机制。推荐的方法是在通过session_service.append_event( )追加事件时在EventActions.state_delta中包含状态更改，或在LlmAgent上使用output_key参数。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-5",
        "num": 5,
        "type": "single",
        "question": "在ADK的session.state中，使用\"user:\"前缀的数据具有什么特性?",
        "options": [
          {
            "label": "A",
            "text": "仅在当前处理轮次有效"
          },
          {
            "label": "B",
            "text": "在所有用户间共享"
          },
          {
            "label": "C",
            "text": "与用户ID关联，在该用户的所有会话间共享"
          },
          {
            "label": "D",
            "text": "仅在当前会话有效"
          }
        ],
        "answer": "C",
        "explanation": "在ADK中，状态前缀定义数据范围和持久性。user:前缀将数据与用户ID关联，在该用户的所有会话间共享;app:前缀在应用程序所有用户间共享;temp:前缀仅对当前处理轮次有效。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-6",
        "num": 6,
        "type": "single",
        "question": "在LangChain中，ConversationBufferMemory的return_messages参数设置为True时，返回什么格式?",
        "options": [
          {
            "label": "A",
            "text": "单个格式化字符串"
          },
          {
            "label": "B",
            "text": "消息对象列表"
          },
          {
            "label": "C",
            "text": "JSON字符串"
          },
          {
            "label": "D",
            "text": "字典对象"
          }
        ],
        "answer": "B",
        "explanation": "ConversationBufferMemory的return_messages参数决定历史格式。如果为True，它返回消息对象列表，这是聊天模型的推荐格式;如果为False(默认)，它返回单个格式化字符串。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-7",
        "num": 7,
        "type": "single",
        "question": "在LangGraph的长期记忆中，用于\"记住事实\"(如用户偏好)的记忆类型是什么?",
        "options": [
          {
            "label": "A",
            "text": "情景记忆"
          },
          {
            "label": "B",
            "text": "程序记忆"
          },
          {
            "label": "C",
            "text": "语义记忆"
          },
          {
            "label": "D",
            "text": "工作记忆"
          }
        ],
        "answer": "C",
        "explanation": "长期记忆分为三种类型:语义记忆涉及保留特定事实和概念，如用户偏好或领域知识;情景记忆涉及回忆过去事件或行动;程序记忆关于如何执行任务的规则。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-8",
        "num": 8,
        "type": "single",
        "question": "Vertex AI的Memory Bank服务使用什么模型来分析对话历史?",
        "options": [
          {
            "label": "A",
            "text": "PaLM模型"
          },
          {
            "label": "B",
            "text": "Gemini模型"
          },
          {
            "label": "C",
            "text": "GPT模型"
          },
          {
            "label": "D",
            "text": "Claude模型"
          }
        ],
        "answer": "B",
        "explanation": "Memory Bank是Vertex AI Agent Engine的托管服务，使用Gemini模型异步分析对话历史，提取关键事实和用户偏好，并持久存储这些信息。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-9",
        "num": 9,
        "type": "single",
        "question": "以下哪个SessionService实现适合测试但不提供跨应用程序重启的数据持久性?",
        "options": [
          {
            "label": "A",
            "text": "DatabaseSessionService"
          },
          {
            "label": "B",
            "text": "VertexAiSessionService"
          },
          {
            "label": "C",
            "text": "InMemorySessionService"
          },
          {
            "label": "D",
            "text": "RedisSessionService"
          }
        ],
        "answer": "C",
        "explanation": "InMemorySessionService适合测试目的，数据存储在内存中但不提供跨应用程序重启的数据持久性。DatabaseSessionService和VertexAiSessionService则支持持久存储。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-10",
        "num": 10,
        "type": "single",
        "question": "在ADK中，当Agent需要从长期知识库中检索信息时，应该使用哪个服务?",
        "options": [
          {
            "label": "A",
            "text": "SessionService"
          },
          {
            "label": "B",
            "text": "MemoryService"
          },
          {
            "label": "C",
            "text": "Runner"
          },
          {
            "label": "D",
            "text": "ToolContext"
          }
        ],
        "answer": "B",
        "explanation": "MemoryService监督管理长期知识的存储和检索。其主要功能包括添加信息(add_session_to_memory)和检索信息(search_memory)，允许Agent查询存储并接收相关数据。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-11",
        "num": 11,
        "type": "multiple",
        "question": "Agent系统中的记忆管理有哪些主要应用场景?",
        "options": [
          {
            "label": "A",
            "text": "聊天机器人与对话式AI"
          },
          {
            "label": "B",
            "text": "面向任务的Agent"
          },
          {
            "label": "C",
            "text": "个性化体验"
          },
          {
            "label": "D",
            "text": "信息检索(RAG)"
          }
        ],
        "answer": "ABCD",
        "explanation": "记忆管理的主要应用包括:聊天机器人与对话式AI、面向任务的Agent、个性化体验、学习与改进、信息检索(RAG)、自主系统等场景。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-12",
        "num": 12,
        "type": "multiple",
        "question": "在Google ADK中，Session对象封装了哪些数据?",
        "options": [
          {
            "label": "A",
            "text": "唯一标识符(id、app_name、user_id)"
          },
          {
            "label": "B",
            "text": "作为Event对象的事件的时间顺序记录"
          },
          {
            "label": "C",
            "text": "用于会话特定临时数据的存储区域(state)"
          },
          {
            "label": "D",
            "text": "指示最后更新的时间戳(last_update_time)"
          }
        ],
        "answer": "ABCD",
        "explanation": "Session对象封装了与特定对话线程相关的所有数据，包括唯一标识符、事件的时间顺序记录、临时数据存储区域(state)以及最后更新时间戳。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-13",
        "num": 13,
        "type": "multiple",
        "question": "以下哪些是ADK提供的SessionService实现?",
        "options": [
          {
            "label": "A",
            "text": "InMemorySessionService"
          },
          {
            "label": "B",
            "text": "DatabaseSessionService"
          },
          {
            "label": "C",
            "text": "VertexAiSessionService"
          },
          {
            "label": "D",
            "text": "FileSessionService"
          }
        ],
        "answer": "ABC",
        "explanation": "ADK提供了几种SessionService实现:InMemorySessionService(适合测试)、DatabaseSessionService(支持数据库持久化)、VertexAiSessionService(用于Google Cloud上的可扩展生产)。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-14",
        "num": 14,
        "type": "multiple",
        "question": "在ADK中，session.state可以使用哪些前缀来定义数据范围?",
        "options": [
          {
            "label": "A",
            "text": "user:"
          },
          {
            "label": "B",
            "text": "app:"
          },
          {
            "label": "C",
            "text": "temp:"
          },
          {
            "label": "D",
            "text": "session:"
          }
        ],
        "answer": "ABC",
        "explanation": "session.state可使用键前缀定义数据范围:user:前缀将数据与用户ID关联跨所有会话;app:前缀在应用程序所有用户间共享;temp:前缀仅对当前处理轮次有效且不持久存储。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-15",
        "num": 15,
        "type": "multiple",
        "question": "在LangChain中，ConversationBufferMemory可以通过哪些参数自定义其行为?",
        "options": [
          {
            "label": "A",
            "text": "memory_key"
          },
          {
            "label": "B",
            "text": "return_messages"
          },
          {
            "label": "C",
            "text": "max_tokens"
          },
          {
            "label": "D",
            "text": "temperature"
          }
        ],
        "answer": "AB",
        "explanation": "ConversationBufferMemory的行为可以通过两个关键参数自定义:memory_key指定提示词中保存聊天历史的变量名;return_messages决定历史格式(字符串或消息对象列表)。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-16",
        "num": 16,
        "type": "multiple",
        "question": "LangGraph中的长期记忆可以分为哪几种类型?",
        "options": [
          {
            "label": "A",
            "text": "语义记忆"
          },
          {
            "label": "B",
            "text": "情景记忆"
          },
          {
            "label": "C",
            "text": "程序记忆"
          },
          {
            "label": "D",
            "text": "临时记忆"
          }
        ],
        "answer": "ABC",
        "explanation": "LangGraph中的长期记忆分为三种类型:语义记忆(记住事实)、情景记忆(记住经历)、程序记忆(记住规则)。临时记忆属于短期记忆范畴。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-17",
        "num": 17,
        "type": "multiple",
        "question": "以下关于向量数据库的描述，哪些是正确的?",
        "options": [
          {
            "label": "A",
            "text": "信息被转换为数字向量存储"
          },
          {
            "label": "B",
            "text": "支持基于语义相似性的检索"
          },
          {
            "label": "C",
            "text": "仅支持精确关键字匹配"
          },
          {
            "label": "D",
            "text": "检索过程称为语义搜索"
          }
        ],
        "answer": "ABD",
        "explanation": "在向量数据库中，信息被转换为数字向量存储，使Agent能基于语义相似性(而非精确关键字匹配)检索数据，此过程称为语义搜索。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-18",
        "num": 18,
        "type": "multiple",
        "question": "在ADK中，更新session.state的正确方法有哪些?",
        "options": [
          {
            "label": "A",
            "text": "在LlmAgent上使用output_key参数"
          },
          {
            "label": "B",
            "text": "直接修改session.state字典"
          },
          {
            "label": "C",
            "text": "在通过session_service.append_event(        )追加事件时使用EventActions.state_delta"
          },
          {
            "label": "D",
            "text": "调用session.update(        )方法"
          }
        ],
        "answer": "AC",
        "explanation": "更新会话状态的推荐方法是:在LlmAgent上使用output_key参数(专门用于Agent的最终文本响应)，或在通过session_service.append_event( )追加事件时在EventActions.state_delta中包含状态更改。直接修改session.state是不推荐的做法。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-19",
        "num": 19,
        "type": "multiple",
        "question": "Vertex AI Memory Bank服务具有哪些特性?",
        "options": [
          {
            "label": "A",
            "text": "使用Gemini模型异步分析对话历史"
          },
          {
            "label": "B",
            "text": "提取关键事实和用户偏好"
          },
          {
            "label": "C",
            "text": "按定义范围(如用户ID)组织信息"
          },
          {
            "label": "D",
            "text": "智能更新(整合新数据、解决矛盾)"
          }
        ],
        "answer": "ABCD",
        "explanation": "Memory Bank是Vertex AI Agent Engine的托管服务，使用Gemini模型异步分析对话历史，提取关键事实和用户偏好，按定义范围组织，并智能更新(整合新数据、解决矛盾)。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-20",
        "num": 20,
        "type": "multiple",
        "question": "以下哪些是记忆管理设计模式的关键要点?",
        "options": [
          {
            "label": "A",
            "text": "短期内存是临时的，受LLM上下文窗口限制"
          },
          {
            "label": "B",
            "text": "长期内存使用外部存储跨不同聊天保存信息"
          },
          {
            "label": "C",
            "text": "记忆管理对于只需回答单个问题的Agent必不可少"
          },
          {
            "label": "D",
            "text": "ADK的MemoryService用于将信息放入长期存储并搜索"
          }
        ],
        "answer": "ABD",
        "explanation": "记忆管理的关键要点包括:短期内存临时受LLM上下文窗口限制，长期内存使用外部存储跨会话保存信息，ADK的MemoryService用于长期存储和搜索。对于只需回答单个问题的简单Agent，记忆管理不是必需的。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-21",
        "num": 21,
        "type": "judge",
        "question": "在Agent系统中，短期记忆和长期记忆的区别在于短期记忆存储在上下文窗口中，会话结束即丢失，而长期记忆存储在外部存储中，可跨会话持久保存。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "短期记忆(上下文记忆)存在于LLM的上下文窗口中，是临时的，会话结束即丢失。长期记忆(持久记忆)存储在外部数据库、知识图谱或向量数据库中，可跨会话持久保存信息。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-22",
        "num": 22,
        "type": "judge",
        "question": "在ADK中，session.state只能存储字符串类型的数据。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "session.state作为字典运行，存储可序列化的Python类型值，包括字符串、数字、布尔值、列表及包含这些基本类型的字典，不限于字符串。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-23",
        "num": 23,
        "type": "judge",
        "question": "在ADK中，InMemorySessionService适合生产环境使用，因为它可以持久化存储数据。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "InMemorySessionService适合测试目的，数据存储在内存中，不提供跨应用程序重启的数据持久性。对于生产环境，应使用DatabaseSessionService或VertexAiSessionService。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-24",
        "num": 24,
        "type": "judge",
        "question": "在LangChain中，ChatMessageHistory类适用于在正式链外直接简单控制对话历史。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "ChatMessageHistory类是手动记忆管理的理想选择，允许在正式链外直接简单控制对话历史，可以手动跟踪对话交换。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-25",
        "num": 25,
        "type": "judge",
        "question": "在ADK中，直接修改session.state字典是更新状态的推荐方法。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "强烈不建议直接修改session.state字典，因为它会绕过标准事件处理机制，不会记录在事件历史中，可能不会被持久化，可能导致并发问题。推荐使用output_key或EventActions.state_delta更新状态。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-26",
        "num": 26,
        "type": "judge",
        "question": "语义搜索是基于精确关键字匹配来检索数据的搜索方式。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "语义搜索是基于语义相似性(而非精确关键字匹配)来检索数据的方式。在向量数据库中，信息被转换为数字向量，Agent可以基于语义相似性检索相关数据。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-27",
        "num": 27,
        "type": "judge",
        "question": "在LangGraph中，长期记忆存储在自定义命名空间中，可以在任何线程的任何时间调用。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "LangGraph将长期记忆存储为存储中的JSON文档，每个记忆都在自定义命名空间(如文件夹)和不同的键(如文件名)下组织，可以在任何线程的任何时间调用。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-28",
        "num": 28,
        "type": "judge",
        "question": "具有\"长上下文\"窗口的LLM模型可以替代Agent的长期记忆系统。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "具有\"长上下文\"窗口的模型仅扩展了短期记忆容量，允许单次交互保存更多信息。然而，这种上下文仍是临时的，会话结束即丢失，且每次处理可能成本高昂。Agent仍需要独立的长期记忆类型实现真正持久性。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-29",
        "num": 29,
        "type": "judge",
        "question": "在ADK中，temp:前缀的状态数据会被持久化存储到数据库中。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "temp:前缀指示数据仅对当前处理轮次有效且不持久存储。user:和app:前缀的数据会被持久化，但temp:前缀的数据不会。",
        "topic": "记忆管理"
      },
      {
        "id": "Memory Management-30",
        "num": 30,
        "type": "judge",
        "question": "程序记忆是LangGraph长期记忆的一种类型，用于存储关于如何执行任务的规则，通常包含在Agent的系统提示中。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "程序记忆是关于如何执行任务的记忆——Agent的核心指令和行为，通常包含在其系统提示中。Agent可以通过\"反思\"技术修改自身提示以适应和改进。",
        "topic": "记忆管理"
      }
    ]
  },
  "Reasoning": {
    "name": "推理",
    "nameEn": "Reasoning",
    "questions": [
      {
        "id": "Reasoning-1",
        "num": 1,
        "type": "single",
        "question": "思维链(Chain-of-Thought, CoT)提示词的核心思想是什么?",
        "options": [
          {
            "label": "A",
            "text": "让模型直接生成最终答案"
          },
          {
            "label": "B",
            "text": "引导模型生成一系列中间推理步骤"
          },
          {
            "label": "C",
            "text": "使用多个模型并行处理问题"
          },
          {
            "label": "D",
            "text": "通过代码执行来解决问题"
          }
        ],
        "answer": "B",
        "explanation": "CoT提示词的核心思想是引导LLM生成一系列中间推理步骤，而不是直接给出答案。这种显式的分解使LLM能够将复杂问题拆分为更小、更易管理的子问题来逐步解决。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-2",
        "num": 2,
        "type": "single",
        "question": "在ReAct框架中，Agent的核心操作循环是什么?",
        "options": [
          {
            "label": "A",
            "text": "输入-处理-输出"
          },
          {
            "label": "B",
            "text": "规划-执行-评估"
          },
          {
            "label": "C",
            "text": "思考-行动-观察"
          },
          {
            "label": "D",
            "text": "分析-设计-实现"
          }
        ],
        "answer": "C",
        "explanation": "ReAct框架的核心操作循环是\"思考-行动-观察\"(Thought-Action-Observation)。Agent首先生成思考，然后执行行动，最后观察结果，这个循环重复进行直到完成任务。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-3",
        "num": 3,
        "type": "single",
        "question": "思维树(Tree-of-Thought, ToT)与思维链(CoT)的主要区别是什么?",
        "options": [
          {
            "label": "A",
            "text": "ToT只能处理简单问题"
          },
          {
            "label": "B",
            "text": "ToT允许探索多个推理路径并支持回溯"
          },
          {
            "label": "C",
            "text": "ToT不需要LLM参与"
          },
          {
            "label": "D",
            "text": "ToT只能用于数学问题"
          }
        ],
        "answer": "B",
        "explanation": "思维树(ToT)建立在CoT基础上，但允许LLM通过分支到不同的中间步骤来探索多个推理路径，形成树状结构。这种方法支持回溯、自我纠正和探索替代解决方案。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-4",
        "num": 4,
        "type": "single",
        "question": "程序辅助语言模型(PALM)的主要优势是什么?",
        "options": [
          {
            "label": "A",
            "text": "能够生成更长的文本"
          },
          {
            "label": "B",
            "text": "将LLM与符号推理能力相结合，通过代码执行实现精确计算"
          },
          {
            "label": "C",
            "text": "能够处理图像输入"
          },
          {
            "label": "D",
            "text": "能够减少模型参数量"
          }
        ],
        "answer": "B",
        "explanation": "PALM将LLM与符号推理能力相结合，允许LLM在问题解决过程中生成和执行代码(如Python)。这种方法将复杂的计算、逻辑操作卸载到确定性编程环境中，结合了LLM的理解能力与精确计算。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-5",
        "num": 5,
        "type": "single",
        "question": "可验证奖励强化学习(RLVR)训练策略的主要特点是什么?",
        "options": [
          {
            "label": "A",
            "text": "使用人类标注的所有数据"
          },
          {
            "label": "B",
            "text": "只在简单问题上训练"
          },
          {
            "label": "C",
            "text": "通过在具有已知正确答案的问题上训练，让模型学会生成有效的长篇推理"
          },
          {
            "label": "D",
            "text": "不需要任何训练数据"
          }
        ],
        "answer": "C",
        "explanation": "RLVR通过在具有已知正确答案的问题(如数学或代码)上训练模型，使其通过试错学习生成有效的长篇推理。这使得模型能够在没有直接人类监督的情况下发展其问题解决能力。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-6",
        "num": 6,
        "type": "single",
        "question": "推理扩展定律(Inference Scaling Laws)的核心观点是什么?",
        "options": [
          {
            "label": "A",
            "text": "更大的模型总是产生更好的性能"
          },
          {
            "label": "B",
            "text": "通过增加推理时间的计算投资，可以从相对较小的LLM获得优越的结果"
          },
          {
            "label": "C",
            "text": "推理时间与模型性能无关"
          },
          {
            "label": "D",
            "text": "只有最大的模型才能用于Agent系统"
          }
        ],
        "answer": "B",
        "explanation": "推理扩展定律揭示了通过增加推理时间的计算投资(如采用更复杂的推理策略)，通常可以从相对较小的LLM获得优越的结果。这挑战了\"更大模型总是更好\"的直观概念。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-7",
        "num": 7,
        "type": "single",
        "question": "辩论链(Chain of Debates, CoD)框架的主要目标是什么?",
        "options": [
          {
            "label": "A",
            "text": "让单一模型快速生成答案"
          },
          {
            "label": "B",
            "text": "通过多个不同模型协作和争论来提高准确性和减少偏见"
          },
          {
            "label": "C",
            "text": "减少推理时间"
          },
          {
            "label": "D",
            "text": "简化问题结构"
          }
        ],
        "answer": "B",
        "explanation": "CoD是微软提出的框架，其中多个不同的模型协作和争论以解决问题。其主要目标是通过利用集体智慧来提高准确性、减少偏见并改善最终答案的整体质量。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-8",
        "num": 8,
        "type": "single",
        "question": "多Agent系统搜索(MASS)框架的优化过程包含哪三个阶段?",
        "options": [
          {
            "label": "A",
            "text": "数据收集、模型训练、结果评估"
          },
          {
            "label": "B",
            "text": "块级提示词优化、工作流拓扑优化、工作流级提示词优化"
          },
          {
            "label": "C",
            "text": "问题定义、方案设计、实施部署"
          },
          {
            "label": "D",
            "text": "需求分析、系统开发、测试验收"
          }
        ],
        "answer": "B",
        "explanation": "MASS采用三阶段优化策略:1)块级提示词优化-优化各个Agent的提示词;2)工作流拓扑优化-选择和安排Agent交互;3)工作流级提示词优化-对整个系统提示词进行全局优化。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-9",
        "num": 9,
        "type": "single",
        "question": "Deep Research工具与传统搜索的主要区别是什么?",
        "options": [
          {
            "label": "A",
            "text": "Deep Research只能搜索新闻"
          },
          {
            "label": "B",
            "text": "Deep Research采用迭代搜索和推理，自主执行复杂的信息收集步骤"
          },
          {
            "label": "C",
            "text": "Deep Research不需要用户输入"
          },
          {
            "label": "D",
            "text": "Deep Research只返回链接列表"
          }
        ],
        "answer": "B",
        "explanation": "与传统搜索提供即时链接不同，Deep Research让AI以agentic方式代表用户工作，自主执行初始探索、推理和改进、后续查询和最终综合等复杂步骤，经过几轮迭代搜索和推理后生成详细报告。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-10",
        "num": 10,
        "type": "single",
        "question": "根据教材，Agent的\"思考\"过程由什么驱动?",
        "options": [
          {
            "label": "A",
            "text": "规则引擎"
          },
          {
            "label": "B",
            "text": "强大的LLM"
          },
          {
            "label": "C",
            "text": "传统算法"
          },
          {
            "label": "D",
            "text": "数据库查询"
          }
        ],
        "answer": "B",
        "explanation": "Agent的\"思考\"由强大的LLM驱动。这个LLM生成一系列指导Agent后续行动的思考，形成思考-行动-观察的循环。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-11",
        "num": 11,
        "type": "multiple",
        "question": "以下哪些是推理技术的实际应用场景?",
        "options": [
          {
            "label": "A",
            "text": "复杂问答(多跳查询)"
          },
          {
            "label": "B",
            "text": "数学问题解决"
          },
          {
            "label": "C",
            "text": "代码调试和生成"
          },
          {
            "label": "D",
            "text": "战略规划"
          },
          {
            "label": "E",
            "text": "医疗诊断"
          }
        ],
        "answer": "ABCDE",
        "explanation": "教材中列出的推理技术应用场景包括:复杂问答、数学问题解决、代码调试和生成、战略规划、医疗诊断、法律分析等。这些场景都需要多步骤逻辑推理和复杂问题解决能力。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-12",
        "num": 12,
        "type": "multiple",
        "question": "思维链(CoT)提示词的主要优势包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "将困难的单步问题转化为一系列更简单的步骤"
          },
          {
            "label": "B",
            "text": "提高LLM推理过程的透明度"
          },
          {
            "label": "C",
            "text": "为理解模型决策过程提供见解"
          },
          {
            "label": "D",
            "text": "完全消除模型的所有错误"
          },
          {
            "label": "E",
            "text": "适用于算术计算、常识推理和符号操作"
          }
        ],
        "answer": "ABCE",
        "explanation": "CoT的主要优势包括:将困难问题转化为简单步骤、提高推理透明度、提供模型决策过程的见解、适用于多种推理任务(算术、常识、符号)。但CoT不能完全消除错误。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-13",
        "num": 13,
        "type": "multiple",
        "question": "自我纠正(Self-Correction)过程中，Agent会检查哪些方面?",
        "options": [
          {
            "label": "A",
            "text": "准确性问题(事实错误)"
          },
          {
            "label": "B",
            "text": "完整性差距(是否覆盖所有要求)"
          },
          {
            "label": "C",
            "text": "清晰度和连贯性"
          },
          {
            "label": "D",
            "text": "语气和风格"
          },
          {
            "label": "E",
            "text": "冗余和冗长"
          }
        ],
        "answer": "ABCDE",
        "explanation": "教材中自我纠正Agent会检查:准确性问题、完整性差距、清晰度与连贯性、语气与风格、参与度、冗余与冗长等多个方面，进行全面的内部评估。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-14",
        "num": 14,
        "type": "multiple",
        "question": "ReAct框架结合了哪两种能力?",
        "options": [
          {
            "label": "A",
            "text": "思维链(CoT)提示词"
          },
          {
            "label": "B",
            "text": "图像识别能力"
          },
          {
            "label": "C",
            "text": "通过工具与外部环境交互的能力"
          },
          {
            "label": "D",
            "text": "语音合成能力"
          },
          {
            "label": "E",
            "text": "数据库存储能力"
          }
        ],
        "answer": "AC",
        "explanation": "ReAct是一种将思维链(CoT)提示词与Agent通过工具与外部环境交互的能力相结合的范式。它使Agent能够进行推理并执行实际操作。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-15",
        "num": 15,
        "type": "multiple",
        "question": "推理扩展定律帮助开发人员在哪些因素之间取得平衡?",
        "options": [
          {
            "label": "A",
            "text": "模型大小"
          },
          {
            "label": "B",
            "text": "响应延迟"
          },
          {
            "label": "C",
            "text": "运营成本"
          },
          {
            "label": "D",
            "text": "用户界面设计"
          },
          {
            "label": "E",
            "text": "数据存储量"
          }
        ],
        "answer": "ABC",
        "explanation": "推理扩展定律帮助平衡:模型大小(较小模型内存要求低)、响应延迟(增加推理时间计算可能增加延迟)、运营成本(更大模型通常成本更高)。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-16",
        "num": 16,
        "type": "multiple",
        "question": "以下哪些是MASS框架得出的有效多Agent系统设计原则?",
        "options": [
          {
            "label": "A",
            "text": "在组合Agent之前，使用高质量提示词优化各个Agent"
          },
          {
            "label": "B",
            "text": "通过组合有影响力的拓扑来构建多Agent系统"
          },
          {
            "label": "C",
            "text": "始终使用最大可能的模型"
          },
          {
            "label": "D",
            "text": "通过工作流级联合优化来建模Agent之间的相互依赖性"
          },
          {
            "label": "E",
            "text": "避免使用任何外部工具"
          }
        ],
        "answer": "ABD",
        "explanation": "MASS框架得出的三个关键设计原则是:1)先优化各个Agent的提示词;2)组合有影响力的拓扑构建系统;3)通过工作流级联合优化建模Agent相互依赖性。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-17",
        "num": 17,
        "type": "multiple",
        "question": "Deep Research工具执行的研究步骤包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "初始探索:运行多个有针对性的搜索"
          },
          {
            "label": "B",
            "text": "推理和改进:分析结果，识别差距"
          },
          {
            "label": "C",
            "text": "后续查询:进行更细致的搜索"
          },
          {
            "label": "D",
            "text": "最终综合:编译验证的信息成结构化摘要"
          },
          {
            "label": "E",
            "text": "直接返回第一个搜索结果"
          }
        ],
        "answer": "ABCD",
        "explanation": "Deep Research的步骤包括:1)初始探索-运行多个搜索;2)推理和改进-分析结果识别差距;3)后续查询-填补差距;4)最终综合-编译成结构化摘要。它不会直接返回第一个结果。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-18",
        "num": 18,
        "type": "multiple",
        "question": "以下关于辩论图(Graph of Debates, GoD)的描述哪些是正确的?",
        "options": [
          {
            "label": "A",
            "text": "将讨论重新构想为动态的、非线性网络"
          },
          {
            "label": "B",
            "text": "论点是由边连接的各个节点"
          },
          {
            "label": "C",
            "text": "结论通过识别最稳健的论点集群来达成"
          },
          {
            "label": "D",
            "text": "只支持单向的线性讨论"
          },
          {
            "label": "E",
            "text": "支持\"支持\"或\"反驳\"等关系的边"
          }
        ],
        "answer": "ABCE",
        "explanation": "GoD是高级Agentic框架，将讨论重新构想为动态的、非线性网络。论点是节点，边表示\"支持\"或\"反驳\"关系，结论通过识别最稳健和得到良好支持的论点集群来达成。它不是单向线性的。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-19",
        "num": 19,
        "type": "multiple",
        "question": "Agent思考过程中，\"思考-行动-观察\"循环中的\"行动\"可能包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "在线搜索"
          },
          {
            "label": "B",
            "text": "从特定网页检索信息"
          },
          {
            "label": "C",
            "text": "提供最终答案"
          },
          {
            "label": "D",
            "text": "执行代码"
          },
          {
            "label": "E",
            "text": "查询API"
          }
        ],
        "answer": "ABCDE",
        "explanation": "在Agent的行动阶段，Agent从预定义的离散选项集中选择行动。行动空间可能包括在线搜索、检索网页信息、执行代码、查询API、提供最终答案等多种操作。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-20",
        "num": 20,
        "type": "multiple",
        "question": "以下哪些是推理技术适用于的问题特征?",
        "options": [
          {
            "label": "A",
            "text": "问题对于单次通过的答案过于复杂"
          },
          {
            "label": "B",
            "text": "需要分解和多步骤逻辑"
          },
          {
            "label": "C",
            "text": "需要与外部数据源或工具交互"
          },
          {
            "label": "D",
            "text": "需要战略规划和适应"
          },
          {
            "label": "E",
            "text": "展示\"工作\"或思考过程与最终答案同样重要"
          }
        ],
        "answer": "ABCDE",
        "explanation": "教材指出，当问题过于复杂需要分解、需要多步骤逻辑、需要与外部交互、需要战略规划，或思考过程与答案同样重要时，应使用这些推理技术。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-21",
        "num": 21,
        "type": "judge",
        "question": "思维链(CoT)提示词只能通过提供少样本示例来实现。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "CoT可以通过多种策略实现，包括提供展示逐步推理的少样本示例，或简单地指示模型\"逐步思考\"。不只有一种实现方式。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-22",
        "num": 22,
        "type": "judge",
        "question": "ReAct框架中，Agent的推理和行动是以交错的方式运行的。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "ReAct以交错的方式运行:Agent执行一个动作，观察结果，并将此观察纳入后续推理。这种\"思考、行动、观察、思考...\"的迭代循环是ReAct的核心特点。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-23",
        "num": 23,
        "type": "judge",
        "question": "根据推理扩展定律，更大的模型总是产生更好的性能。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "推理扩展定律挑战了\"更大模型总是更好\"的直观概念。当在推理期间被授予更充足的\"思考预算\"时，较小的模型有时可以超越依赖更简单生成过程的更大模型。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-24",
        "num": 24,
        "type": "judge",
        "question": "程序辅助语言模型(PALM)将计算任务卸载到确定性编程环境中，以提高准确性。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "PALMs将复杂的计算、逻辑操作和数据操作卸载到确定性编程环境中，利用传统编程的优势来处理LLM在准确性或一致性方面可能存在局限的任务。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-25",
        "num": 25,
        "type": "judge",
        "question": "思维树(ToT)只能形成线性的推理结构。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "思维树(ToT)允许LLM通过分支到不同的中间步骤来探索多个推理路径，形成树状结构，而非线性结构。这种结构支持回溯和探索替代解决方案。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-26",
        "num": 26,
        "type": "judge",
        "question": "自我纠正只能在生成最终答案后进行。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "自我纠正涉及Agent对其生成内容和中间思考过程的内部评估。它可以在推理过程的各个阶段进行，不是只能在最终答案生成后才进行。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-27",
        "num": 27,
        "type": "judge",
        "question": "辩论链(CoD)是单个AI模型独立工作的推理方法。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "辩论链(CoD)是微软提出的框架，其中多个不同的模型协作和争论以解决问题，超越了单个AI的\"思维链\"。这是多模型协作的方法。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-28",
        "num": 28,
        "type": "judge",
        "question": "MASS框架中的块级提示词优化是在工作流拓扑优化之后进行的。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "MASS的优化顺序是:1)块级提示词优化(先优化各个Agent);2)工作流拓扑优化;3)工作流级提示词优化。块级优化是在拓扑优化之前进行的。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-29",
        "num": 29,
        "type": "judge",
        "question": "RLVR训练的推理模型可以在没有直接人类监督的情况下发展问题解决能力。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "RLVR通过在具有已知正确答案的问题上训练模型，使其通过试错学习生成有效的长篇推理，从而在没有直接人类监督的情况下发展问题解决能力。",
        "topic": "推理"
      },
      {
        "id": "Reasoning-30",
        "num": 30,
        "type": "judge",
        "question": "Deep Research工具会立即返回搜索结果，无需迭代推理。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "Deep Research采用迭代方式工作。用户授予AI一个\"时间预算\"，AI在此期间进行初始探索、推理和改进、后续查询等多轮迭代，最终生成详细报告。它不会立即返回结果。",
        "topic": "推理"
      }
    ]
  },
  "RAG": {
    "name": "RAG",
    "nameEn": "RAG",
    "questions": [
      {
        "id": "RAG-1",
        "num": 1,
        "type": "single",
        "question": "以下哪种数据库专门设计用于高效存储和查询嵌入向量?",
        "options": [
          {
            "label": "A",
            "text": "层次数据库"
          },
          {
            "label": "B",
            "text": "向量数据库"
          },
          {
            "label": "C",
            "text": "MySQL"
          },
          {
            "label": "D",
            "text": "关系型数据库"
          }
        ],
        "answer": "B",
        "explanation": "向量数据库是一种专门设计用于高效存储和查询嵌入的专用数据库类型。它能够基于概念含义而不仅仅是关键字重叠来查找结果，常见的有Pinecone、Weaviate、Chroma DB等。",
        "topic": "RAG"
      },
      {
        "id": "RAG-2",
        "num": 2,
        "type": "single",
        "question": "BM25是一种基于什么原理的检索算法?",
        "options": [
          {
            "label": "A",
            "text": "知识图谱"
          },
          {
            "label": "B",
            "text": "关键字和词频"
          },
          {
            "label": "C",
            "text": "向量距离"
          },
          {
            "label": "D",
            "text": "语义理解"
          }
        ],
        "answer": "B",
        "explanation": "BM25是一种基于关键字的算法，根据词频对块进行排名，但不理解语义含义。它擅长查找包含查询中确切单词的文档，但缺乏对语言的深入理解。",
        "topic": "RAG"
      },
      {
        "id": "RAG-3",
        "num": 3,
        "type": "single",
        "question": "在向量空间中，如果两个词的语义含义相似，它们的嵌入向量会呈现什么特征?",
        "options": [
          {
            "label": "A",
            "text": "相互垂直"
          },
          {
            "label": "B",
            "text": "距离较远"
          },
          {
            "label": "C",
            "text": "彼此靠近"
          },
          {
            "label": "D",
            "text": "完全相同"
          }
        ],
        "answer": "C",
        "explanation": "在嵌入的向量空间中，具有相似含义的单词或短语会彼此靠近。例如\"cat\"和\"kitten\"会在向量空间中位置接近，而\"car\"则会较远，反映其不同的语义含义。",
        "topic": "RAG"
      },
      {
        "id": "RAG-4",
        "num": 4,
        "type": "single",
        "question": "以下哪项不是Agentic RAG相比传统RAG所增加的能力?",
        "options": [
          {
            "label": "A",
            "text": "源验证和反思"
          },
          {
            "label": "B",
            "text": "更简单的系统架构"
          },
          {
            "label": "C",
            "text": "多步推理和子查询分解"
          },
          {
            "label": "D",
            "text": "知识冲突协调"
          }
        ],
        "answer": "B",
        "explanation": "Agentic RAG增加了源验证、知识冲突协调、多步推理和外部工具使用等能力，但代价是显著增加了系统复杂性，而不是简化架构。设计、实施和维护agent的决策逻辑需要大量的工程工作。",
        "topic": "RAG"
      },
      {
        "id": "RAG-5",
        "num": 5,
        "type": "single",
        "question": "在LangChain的RAG实现中，以下哪个组件负责从向量存储中获取相关文档?",
        "options": [
          {
            "label": "A",
            "text": "Retriever"
          },
          {
            "label": "B",
            "text": "StrOutputParser"
          },
          {
            "label": "C",
            "text": "ChatOpenAI"
          },
          {
            "label": "D",
            "text": "TextSplitter"
          }
        ],
        "answer": "A",
        "explanation": "在LangChain的RAG实现中，Retriever负责从向量存储中检索相关文档。它通过`vectorstore.as_retriever( )`创建，并使用`retriever.invoke(question)`方法查询相关文档。",
        "topic": "RAG"
      },
      {
        "id": "RAG-6",
        "num": 6,
        "type": "single",
        "question": "在RAG系统中，将文本转换为数值表示形式的过程称为什么?",
        "options": [
          {
            "label": "A",
            "text": "嵌入"
          },
          {
            "label": "B",
            "text": "检索"
          },
          {
            "label": "C",
            "text": "增强"
          },
          {
            "label": "D",
            "text": "分块"
          }
        ],
        "answer": "A",
        "explanation": "嵌入(Embeddings)是文本的数值表示形式，可以是单词、短语或整个文档，以向量形式存在于高维数学空间中，捕捉文本的语义含义和关系。",
        "topic": "RAG"
      },
      {
        "id": "RAG-7",
        "num": 7,
        "type": "single",
        "question": "在RAG系统中，将大型文档分解为更小片段的过程称为什么?",
        "options": [
          {
            "label": "A",
            "text": "向量化"
          },
          {
            "label": "B",
            "text": "语义搜索"
          },
          {
            "label": "C",
            "text": "文档分块"
          },
          {
            "label": "D",
            "text": "知识增强"
          }
        ],
        "answer": "C",
        "explanation": "文档分块是将大型文档分解为更小、更易于管理的片段或\"块\"的过程，使RAG系统能够高效处理和检索相关信息，而不是将整个大型文档直接输入LLM。",
        "topic": "RAG"
      },
      {
        "id": "RAG-8",
        "num": 8,
        "type": "single",
        "question": "GraphRAG与传统RAG的主要区别是什么?",
        "options": [
          {
            "label": "A",
            "text": "只能处理单一文档"
          },
          {
            "label": "B",
            "text": "不需要嵌入过程"
          },
          {
            "label": "C",
            "text": "使用更快的处理器"
          },
          {
            "label": "D",
            "text": "利用知识图谱而非简单的向量数据库"
          }
        ],
        "answer": "D",
        "explanation": "GraphRAG是RAG的高级形式，它利用知识图谱而不是简单的向量数据库进行信息检索。它通过导航结构化知识库中数据实体之间的明确关系来回答复杂查询，能够综合来自多个文档的碎片化信息。",
        "topic": "RAG"
      },
      {
        "id": "RAG-9",
        "num": 9,
        "type": "single",
        "question": "HNSW算法在向量数据库中的主要作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "快速搜索最相似的向量"
          },
          {
            "label": "B",
            "text": "生成文本嵌入"
          },
          {
            "label": "C",
            "text": "分割大型文档"
          },
          {
            "label": "D",
            "text": "创建知识图谱"
          }
        ],
        "answer": "A",
        "explanation": "HNSW(分层可导航小世界)是一种高度优化的算法，用于在向量数据库中快速搜索数百万个向量，并找到在语义含义上\"最接近\"的向量。这是向量数据库高效检索的核心技术之一。",
        "topic": "RAG"
      },
      {
        "id": "RAG-10",
        "num": 10,
        "type": "single",
        "question": "在Agentic RAG中，当agent发现检索到的信息存在冲突时，通常会采取什么行为?",
        "options": [
          {
            "label": "A",
            "text": "分析来源权威性并协调冲突"
          },
          {
            "label": "B",
            "text": "随机选择一个答案"
          },
          {
            "label": "C",
            "text": "直接忽略所有冲突信息"
          },
          {
            "label": "D",
            "text": "要求用户重新提问"
          }
        ],
        "answer": "A",
        "explanation": "Agentic RAG的agent擅长协调知识冲突。当发现矛盾信息时，agent会分析文档的元数据和权威性，将更可靠的来源优先，确保最终答案基于最准确的数据。",
        "topic": "RAG"
      },
      {
        "id": "RAG-11",
        "num": 11,
        "type": "multiple",
        "question": "RAG系统面临的主要挑战包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "来自矛盾来源的信息综合"
          },
          {
            "label": "B",
            "text": "检索到不相关的块引入噪声"
          },
          {
            "label": "C",
            "text": "知识库需要预处理和定期更新"
          },
          {
            "label": "D",
            "text": "信息分散在多个文档中"
          }
        ],
        "answer": "ABCD",
        "explanation": "RAG面临的主要挑战包括:回答所需信息可能分散在多个文档中导致答案不完整;检索到不相关的块会引入噪声;综合来自矛盾来源的信息是重大障碍;需要预处理并存储知识库，且需要定期协调以保持更新。",
        "topic": "RAG"
      },
      {
        "id": "RAG-12",
        "num": 12,
        "type": "multiple",
        "question": "Agentic RAG的agent可以执行哪些高级功能?",
        "options": [
          {
            "label": "A",
            "text": "多步推理和综合复杂答案"
          },
          {
            "label": "B",
            "text": "识别知识差距并使用外部工具"
          },
          {
            "label": "C",
            "text": "协调知识冲突"
          },
          {
            "label": "D",
            "text": "反思和源验证"
          }
        ],
        "answer": "ABCD",
        "explanation": "Agentic RAG的agent具备四项主要能力:反思和源验证(分析元数据识别最新权威来源);协调知识冲突(识别矛盾并优先可靠来源);多步推理(分解子查询并综合答案);识别知识差距并使用外部工具(如实时网络搜索API)。",
        "topic": "RAG"
      },
      {
        "id": "RAG-13",
        "num": 13,
        "type": "multiple",
        "question": "以下哪些是常见的向量数据库解决方案?",
        "options": [
          {
            "label": "A",
            "text": "Milvus"
          },
          {
            "label": "B",
            "text": "Pinecone"
          },
          {
            "label": "C",
            "text": "MySQL"
          },
          {
            "label": "D",
            "text": "Chroma DB"
          }
        ],
        "answer": "ABD",
        "explanation": "Pinecone、Chroma DB和Milvus都是常见的向量数据库解决方案。MySQL是传统的关系型数据库，虽然可以通过扩展(如pgvector)增强向量搜索功能，但本身不是向量数据库。",
        "topic": "RAG"
      },
      {
        "id": "RAG-14",
        "num": 14,
        "type": "multiple",
        "question": "Agentic RAG相比传统RAG的缺点包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "无法使用外部工具"
          },
          {
            "label": "B",
            "text": "系统复杂性和成本显著增加"
          },
          {
            "label": "C",
            "text": "agent本身可能成为新的错误来源"
          },
          {
            "label": "D",
            "text": "可能导致延迟增加"
          }
        ],
        "answer": "BCD",
        "explanation": "Agentic RAG的主要缺点包括:复杂性和成本显著增加(需要大量工程工作);延迟增加(反思、工具使用和多步推理需要更多时间);agent本身可能成为新的错误来源(有缺陷的推理可能导致循环或不当丢弃信息)。Agentic RAG实际上能够使用外部工具，这是其优势之一。",
        "topic": "RAG"
      },
      {
        "id": "RAG-15",
        "num": 15,
        "type": "multiple",
        "question": "GraphRAG相比传统RAG的优势包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "能够综合来自多个文档的碎片化信息"
          },
          {
            "label": "B",
            "text": "实施和维护成本更低"
          },
          {
            "label": "C",
            "text": "理解数据实体之间的明确关系"
          },
          {
            "label": "D",
            "text": "提供更上下文准确和细致的响应"
          }
        ],
        "answer": "ACD",
        "explanation": "GraphRAG的优势包括:利用知识图谱导航数据实体间的明确关系;能够综合来自多个文档的碎片化信息(传统RAG的常见失败之处);提供更上下文准确和细致的响应。但GraphRAG的主要缺点是构建和维护知识图谱需要显著的复杂性、成本和专业知识，而非成本更低。",
        "topic": "RAG"
      },
      {
        "id": "RAG-16",
        "num": 16,
        "type": "multiple",
        "question": "RAG框架提供了哪些重要优势?",
        "options": [
          {
            "label": "A",
            "text": "访问最新信息"
          },
          {
            "label": "B",
            "text": "减少\"幻觉\"风险"
          },
          {
            "label": "C",
            "text": "提供信息来源引用"
          },
          {
            "label": "D",
            "text": "利用专业知识库"
          }
        ],
        "answer": "ABCD",
        "explanation": "RAG框架的四个主要优势包括:允许LLM访问最新信息克服静态训练数据的局限;通过将响应建立在可验证数据上减少\"幻觉\"风险;利用内部公司文档或维基中的专业知识;以及提供\"引用\"明确信息来源增强可信度。",
        "topic": "RAG"
      },
      {
        "id": "RAG-17",
        "num": 17,
        "type": "multiple",
        "question": "文档分块时，以下哪些是常见的分块策略?",
        "options": [
          {
            "label": "A",
            "text": "将整个文档作为单个块"
          },
          {
            "label": "B",
            "text": "按段落分块"
          },
          {
            "label": "C",
            "text": "按章节分块"
          },
          {
            "label": "D",
            "text": "按句子分块"
          }
        ],
        "answer": "BCD",
        "explanation": "文档分块策略包括按章节、段落甚至句子进行分解。将50页的用户手册分解为章节可以让\"故障排除\"部分与\"安装指南\"分开作为独立的块，使检索过程更快、信息更集中。将整个文档作为单个块不是有效的分块策略。",
        "topic": "RAG"
      },
      {
        "id": "RAG-18",
        "num": 18,
        "type": "multiple",
        "question": "以下哪些算法或库常用于向量检索的核心机制?",
        "options": [
          {
            "label": "A",
            "text": "ScaNN"
          },
          {
            "label": "B",
            "text": "BM25"
          },
          {
            "label": "C",
            "text": "HNSW"
          },
          {
            "label": "D",
            "text": "FAISS"
          }
        ],
        "answer": "ACD",
        "explanation": "FAISS(Meta AI开发)和ScaNN(Google Research开发)是向量检索的核心库，HNSW(分层可导航小世界)是向量数据库中用于快速搜索的优化算法。BM25是基于关键字的检索算法，不属于向量检索机制。",
        "topic": "RAG"
      },
      {
        "id": "RAG-19",
        "num": 19,
        "type": "multiple",
        "question": "在LangChain的RAG实现中，以下哪些是必要的组件?",
        "options": [
          {
            "label": "A",
            "text": "Document Loader(文档加载器)"
          },
          {
            "label": "B",
            "text": "Text Splitter(文本分割器)"
          },
          {
            "label": "C",
            "text": "Embeddings(嵌入模型)"
          },
          {
            "label": "D",
            "text": "Vector Store(向量存储)"
          }
        ],
        "answer": "ABCD",
        "explanation": "LangChain的完整RAG实现需要:Document Loader加载数据;Text Splitter将文档分块;Embeddings将文本转换为向量;Vector Store存储和检索嵌入。此外还需要LLM和Prompt Template来生成最终响应。",
        "topic": "RAG"
      },
      {
        "id": "RAG-20",
        "num": 20,
        "type": "multiple",
        "question": "以下哪些是RAG的实际应用场景?",
        "options": [
          {
            "label": "A",
            "text": "客户支持和帮助台"
          },
          {
            "label": "B",
            "text": "新闻和时事摘要"
          },
          {
            "label": "C",
            "text": "个性化内容推荐"
          },
          {
            "label": "D",
            "text": "企业搜索和问答"
          }
        ],
        "answer": "ABCD",
        "explanation": "RAG的主要应用包括:企业搜索和问答(利用内部文档响应员工查询);客户支持和帮助台(访问产品手册和FAQ提供精确响应);个性化内容推荐(识别语义相关内容);新闻和时事摘要(与实时新闻源集成生成最新摘要)。",
        "topic": "RAG"
      },
      {
        "id": "RAG-21",
        "num": 21,
        "type": "judge",
        "question": "混合搜索方法结合了BM25的关键字精度和语义搜索的上下文理解。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "混合搜索方法将BM25的关键字搜索能力与基于嵌入的语义搜索相结合，实现了两全其美的效果。这种融合能够捕获字面匹配和概念相关性，实现更强大和准确的检索。",
        "topic": "RAG"
      },
      {
        "id": "RAG-22",
        "num": 22,
        "type": "judge",
        "question": "GraphRAG适用于所有RAG应用场景，应该作为默认选择。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "GraphRAG并非适用于所有场景。虽然它在需要深度、互联洞察的复杂问题中表现出色，但存在显著缺点:构建和维护知识图谱需要复杂性和高成本;设置不太灵活;可能引入更高延迟。在速度和简单性更重要的场景中，标准RAG可能是更好的选择。",
        "topic": "RAG"
      },
      {
        "id": "RAG-23",
        "num": 23,
        "type": "judge",
        "question": "嵌入向量通常存在于二维空间中以简化计算。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "嵌入实际上存在于具有数百甚至数千个维度的高维空间中，而不是二维空间。高维空间能够对语言进行非常细致的理解和语义表示。二维坐标系只是为了便于理解概念而使用的简化比喻。",
        "topic": "RAG"
      },
      {
        "id": "RAG-24",
        "num": 24,
        "type": "judge",
        "question": "RAG系统只能访问内部私有数据，无法集成外部公共信息源。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "RAG系统可以访问各种外部知识源，包括内部文档、实时新闻源、公共互联网信息等。例如Google Search工具可以作为RAG的检索机制，LLM可以与实时新闻源集成来生成基于最新信息的摘要。RAG的核心价值正是扩展LLM的信息访问能力。",
        "topic": "RAG"
      },
      {
        "id": "RAG-25",
        "num": 25,
        "type": "judge",
        "question": "RAG系统的知识库一旦建立就不需要再进行更新维护。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "RAG系统需要将整个知识库预处理并存储在专门的数据库中，这些知识需要定期协调以保持最新，特别是在处理不断演变的来源(如公司维基)时。这是一项相当大的工作和关键任务。",
        "topic": "RAG"
      },
      {
        "id": "RAG-26",
        "num": 26,
        "type": "judge",
        "question": "RAG使LLM能够从\"闭卷推理者\"转变为\"开卷推理者\"。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "RAG通过将LLM连接到外部知识源，使其能够\"查找\"信息就像人类查阅书籍一样，有效地将LLM从仅依赖内部预训练知识的\"闭卷推理者\"转变为能够访问外部、实时信息的\"开卷推理者\"。",
        "topic": "RAG"
      },
      {
        "id": "RAG-27",
        "num": 27,
        "type": "judge",
        "question": "语义相似度和语义距离是相同的概念。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "语义相似度和语义距离是相反的概念。高语义相似度意味着低语义距离，反之亦然。语义相似度衡量两段文本在含义上的接近程度，而语义距离衡量它们在向量空间中的\"距离\"。",
        "topic": "RAG"
      },
      {
        "id": "RAG-28",
        "num": 28,
        "type": "judge",
        "question": "Agentic RAG可以识别知识差距并激活外部工具来获取缺失的信息。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "这是Agentic RAG的关键能力之一。当agent在内部知识库中找不到相关信息时(例如搜索昨天刚发布的产品市场反应)，它可以识别这个知识差距，并激活外部工具(如实时网络搜索API)来获取最新信息，从而克服静态内部数据库的限制。",
        "topic": "RAG"
      },
      {
        "id": "RAG-29",
        "num": 29,
        "type": "judge",
        "question": "在Vertex AI RAG的配置中，SIMILARITY_TOP_K参数定义的是向量距离阈值。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "SIMILARITY_TOP_K定义的是要检索的最相似结果的数量，而不是向量距离阈值。VECTOR_DISTANCE_THRESHOLD才是定义检索结果允许的最大语义距离的参数，距离大于此值的结果会被过滤掉。",
        "topic": "RAG"
      },
      {
        "id": "RAG-30",
        "num": 30,
        "type": "judge",
        "question": "在RAG系统中，检索到不相关的块可能会引入噪声并混淆LLM。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "这是RAG系统面临的主要挑战之一。系统的有效性高度依赖于分块和检索过程的质量;如果检索到不相关的块，可能会引入噪声并混淆LLM，导致生成不准确或不相关的响应。",
        "topic": "RAG"
      }
    ]
  },
  "MCP & Skills": {
    "name": "MCP与技能",
    "nameEn": "MCP & Skills",
    "questions": [
      {
        "id": "MCP & Skills-1",
        "num": 1,
        "type": "single",
        "question": "模型上下文协议(MCP)采用什么架构运行?",
        "options": [
          {
            "label": "A",
            "text": "主从架构"
          },
          {
            "label": "B",
            "text": "点对点架构"
          },
          {
            "label": "C",
            "text": "客户端-服务器架构"
          },
          {
            "label": "D",
            "text": "分布式架构"
          }
        ],
        "answer": "C",
        "explanation": "MCP基于客户端-服务器架构运行。MCP服务器公开数据(资源)、交互模板(提示)和可操作函数(工具)，MCP客户端(如LLM宿主应用程序或AI Agent)使用这些元素。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-2",
        "num": 2,
        "type": "single",
        "question": "以下哪个命令用于直接从npm注册表执行Node.js包，常用于运行社区MCP服务器?",
        "options": [
          {
            "label": "A",
            "text": "node"
          },
          {
            "label": "B",
            "text": "yarn"
          },
          {
            "label": "C",
            "text": "npx"
          },
          {
            "label": "D",
            "text": "npm"
          }
        ],
        "answer": "C",
        "explanation": "npx(Node Package Execute)与npm版本5.2.0及更高版本捆绑，是可以直接从npm注册表执行Node.js包的实用程序，消除了全局安装的需要，常用于运行许多社区MCP服务器。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-3",
        "num": 3,
        "type": "single",
        "question": "Agent技能管理的五阶段生命周期，正确顺序是?",
        "options": [
          {
            "label": "A",
            "text": "定义→发现→披露→加载→执行"
          },
          {
            "label": "B",
            "text": "发现→定义→披露→加载→执行"
          },
          {
            "label": "C",
            "text": "定义→发现→披露→执行→加载"
          },
          {
            "label": "D",
            "text": "定义→加载→发现→披露→执行"
          }
        ],
        "answer": "A",
        "explanation": "技能管理的五阶段生命周期依次为:定义(编写SKILL.md)→发现/注册(从多源位置扫描注册)→披露(轻量注入系统提示)→加载(按需读取完整内容)→执行(作为对话上下文的一部分被执行)。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-4",
        "num": 4,
        "type": "single",
        "question": "在Agent系统中，技能(Skill)的本质是什么?",
        "options": [
          {
            "label": "A",
            "text": "结构化的提示词模板"
          },
          {
            "label": "B",
            "text": "一段可执行的二进制代码"
          },
          {
            "label": "C",
            "text": "机器学习模型的权重参数"
          },
          {
            "label": "D",
            "text": "RESTful API接口定义"
          }
        ],
        "answer": "A",
        "explanation": "技能本质上是将领域专业知识和操作流程编码为Agent可理解的文本指令，即结构化的提示词模板。不需要特殊执行引擎——Agent通过LLM的自然语言理解能力来解释和执行其中的指令。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-5",
        "num": 5,
        "type": "single",
        "question": "在MCP的交互流程中，\"发现\"阶段的主要目的是什么?",
        "options": [
          {
            "label": "A",
            "text": "执行具体操作"
          },
          {
            "label": "B",
            "text": "验证用户身份"
          },
          {
            "label": "C",
            "text": "传输数据文件"
          },
          {
            "label": "D",
            "text": "MCP客户端查询服务器了解其提供的能力"
          }
        ],
        "answer": "D",
        "explanation": "在发现阶段，MCP客户端代表LLM查询MCP服务器询问其提供能力。服务器响应清单列出可用工具、资源和提示。这种\"即时\"发现机制对需要适应新能力而无需重新部署的Agent非常强大。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-6",
        "num": 6,
        "type": "single",
        "question": "以下关于MCP服务器的描述，哪一项是正确的?",
        "options": [
          {
            "label": "A",
            "text": "MCP服务器只能部署在本地"
          },
          {
            "label": "B",
            "text": "MCP服务器可部署在本地或远程"
          },
          {
            "label": "C",
            "text": "MCP服务器必须与Agent在同一进程内运行"
          },
          {
            "label": "D",
            "text": "MCP服务器只能部署在远程"
          }
        ],
        "answer": "B",
        "explanation": "MCP服务器可部署在与Agent相同机器本地，或远程部署在不同服务器。本地服务器可能因速度和敏感数据安全性被选择，而远程服务器架构允许组织内共享可扩展访问公共工具。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-7",
        "num": 7,
        "type": "single",
        "question": "在ADK中使用MCPToolset连接本地MCP服务器时，对于本地交互使用什么传输机制?",
        "options": [
          {
            "label": "A",
            "text": "WebSocket"
          },
          {
            "label": "B",
            "text": "HTTP"
          },
          {
            "label": "C",
            "text": "gRPC"
          },
          {
            "label": "D",
            "text": "基于STDIO的JSON-RPC"
          }
        ],
        "answer": "D",
        "explanation": "对本地交互，MCP使用基于STDIO(标准输入/输出)的JSON-RPC实现高效进程间通信。对远程连接则利用Web友好协议如可流式HTTP和服务器发送事件(SSE)。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-8",
        "num": 8,
        "type": "single",
        "question": "技能与传统的函数调用级工具的核心区别是什么?",
        "options": [
          {
            "label": "A",
            "text": "技能只能由开发者手动调用"
          },
          {
            "label": "B",
            "text": "技能不需要任何参数输入"
          },
          {
            "label": "C",
            "text": "技能是\"提示词级工具\"，修改Agent的行为上下文而非返回结构化结果"
          },
          {
            "label": "D",
            "text": "技能执行速度更快、延迟更低"
          }
        ],
        "answer": "C",
        "explanation": "技能是\"提示词级工具\"，区别于函数调用级工具。技能不返回结构化结果，而是通过注入文本指令修改Agent的行为上下文，Agent通过自然语言理解来解释和执行技能中的指令。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-9",
        "num": 9,
        "type": "single",
        "question": "渐进式披露(Progressive Disclosure)策略的根本驱动力是什么?",
        "options": [
          {
            "label": "A",
            "text": "降低API调用的经济成本"
          },
          {
            "label": "B",
            "text": "提高Agent的响应速度"
          },
          {
            "label": "C",
            "text": "增强系统的安全性"
          },
          {
            "label": "D",
            "text": "上下文窗口的有限性"
          }
        ],
        "answer": "D",
        "explanation": "渐进式披露的根本驱动力是上下文窗口的有限性。上下文窗口是硬性限制，不可能将所有技能全文放入系统提示。渐进式披露通过分层管理在有限预算内最大化信息密度。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-10",
        "num": 10,
        "type": "single",
        "question": "关于技能的内联(Inline)执行模式，以下描述正确的是?",
        "options": [
          {
            "label": "A",
            "text": "将技能编译为中间代码后执行"
          },
          {
            "label": "B",
            "text": "技能执行结果以结构化JSON返回"
          },
          {
            "label": "C",
            "text": "技能内容注入当前对话，可修改上下文参数"
          },
          {
            "label": "D",
            "text": "在独立进程中异步执行技能"
          }
        ],
        "answer": "C",
        "explanation": "内联模式将技能内容注入当前对话中，成为对话历史的一部分。它可以修改上下文参数如allowedTools、model、effort等，使Agent在执行技能时使用特定的配置。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-11",
        "num": 11,
        "type": "single",
        "question": "以下哪种情况最适合使用MCP而不是直接工具调用?",
        "options": [
          {
            "label": "A",
            "text": "单一LLM提供商的专有应用"
          },
          {
            "label": "B",
            "text": "需要与各种不断发展的外部工具和数据源交互的复杂Agent系统"
          },
          {
            "label": "C",
            "text": "固定有限数量预定义函数的简单应用程序"
          },
          {
            "label": "D",
            "text": "只需调用一个简单的数学计算函数"
          }
        ],
        "answer": "B",
        "explanation": "在构建需要与各种不断发展的外部工具、数据源和API交互的复杂可扩展或企业级Agent系统时使用MCP。当不同LLM和工具间互操作性是优先考虑事项时，以及当Agent需要动态发现新能力时，它是理想选择。对简单应用程序，直接工具调用可能足够。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-12",
        "num": 12,
        "type": "single",
        "question": "在MCP中，以下哪一项被定义为\"静态数据\"?",
        "options": [
          {
            "label": "A",
            "text": "函数(Function)"
          },
          {
            "label": "B",
            "text": "提示(Prompt)"
          },
          {
            "label": "C",
            "text": "资源(Resource)"
          },
          {
            "label": "D",
            "text": "工具(Tool)"
          }
        ],
        "answer": "C",
        "explanation": "在MCP中，资源是静态数据，如PDF文件、数据库记录。工具是执行操作的可执行函数，提示是指导LLM如何与资源或工具交互的模板。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-13",
        "num": 13,
        "type": "single",
        "question": "FastMCP框架的主要特点是什么?",
        "options": [
          {
            "label": "A",
            "text": "使用装饰器简化MCP服务器开发"
          },
          {
            "label": "B",
            "text": "只支持Node.js开发"
          },
          {
            "label": "C",
            "text": "必须手动编写所有接口规范"
          },
          {
            "label": "D",
            "text": "只能用于数据库集成"
          }
        ],
        "answer": "A",
        "explanation": "FastMCP是高级Python框架，使用简单的Python装饰器快速定义工具、资源和提示词。它具有自动模式生成功能，智能地解释Python函数签名、类型提示和文档字符串，以构建必要的AI模型接口规范。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-14",
        "num": 14,
        "type": "single",
        "question": "教材中提到的哪种工具允许Agent与Google Cloud的图像生成服务集成?",
        "options": [
          {
            "label": "A",
            "text": "Google Lyria"
          },
          {
            "label": "B",
            "text": "Google Veo"
          },
          {
            "label": "C",
            "text": "Google Chirp"
          },
          {
            "label": "D",
            "text": "Google Imagen"
          }
        ],
        "answer": "D",
        "explanation": "通过生成媒体服务的MCP工具，Agent可编排涉及Google Imagen图像生成、Google Veo视频创建、Google Chirp 3 HD语音或Google Lyria音乐创作的工作流。Imagen是图像生成服务。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-15",
        "num": 15,
        "type": "single",
        "question": "MCP与传统的工具调用(Tool Calling)相比，主要优势是什么?",
        "options": [
          {
            "label": "A",
            "text": "更少的网络开销"
          },
          {
            "label": "B",
            "text": "开放标准化协议，促进互操作性"
          },
          {
            "label": "C",
            "text": "更低的实现复杂度"
          },
          {
            "label": "D",
            "text": "更快的执行速度"
          }
        ],
        "answer": "B",
        "explanation": "工具调用通常是专有和供应商特定的，格式和实现在不同LLM提供商间各异。而MCP是开放标准化协议，促进不同LLM和工具间互操作性，支持动态发现和可重用性。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-16",
        "num": 16,
        "type": "multiple",
        "question": "MCP定义了哪些核心元素类型供服务器公开?",
        "options": [
          {
            "label": "A",
            "text": "资源(Resources)"
          },
          {
            "label": "B",
            "text": "提示(Prompts)"
          },
          {
            "label": "C",
            "text": "工具(Tools)"
          },
          {
            "label": "D",
            "text": "模型(Models)"
          }
        ],
        "answer": "ABC",
        "explanation": "MCP定义了三种核心元素类型:资源(Resources)是静态数据，工具(Tools)是执行操作的可执行函数，提示(Prompts)是指导LLM如何与资源或工具交互的模板。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-17",
        "num": 17,
        "type": "multiple",
        "question": "使用ADK连接MCP服务器时，可以使用哪些连接参数类型?",
        "options": [
          {
            "label": "A",
            "text": "GrpcServerParameters"
          },
          {
            "label": "B",
            "text": "HttpServerParameters"
          },
          {
            "label": "C",
            "text": "StdioServerParameters"
          },
          {
            "label": "D",
            "text": "WebSocketServerParameters"
          }
        ],
        "answer": "BC",
        "explanation": "教材示例展示了两种连接参数类型:StdioServerParameters用于本地MCP服务器连接(基于STDIO)，HttpServerParameters用于远程MCP服务器连接(基于HTTP)。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-18",
        "num": 18,
        "type": "multiple",
        "question": "以下哪些是触发技能执行的有效方式?",
        "options": [
          {
            "label": "A",
            "text": "Agent根据任务描述自动匹配技能"
          },
          {
            "label": "B",
            "text": "用户通过斜杠命令显式触发"
          },
          {
            "label": "C",
            "text": "基于文件路径模式的条件激活"
          },
          {
            "label": "D",
            "text": "由外部系统通过Webhook远程触发"
          }
        ],
        "answer": "ABC",
        "explanation": "技能触发方式包括:Agent自动匹配(根据任务描述匹配技能的description和whenToUse)、用户斜杠命令显式触发(如/skill-name)、基于文件路径的条件激活(如paths:模式匹配文件类型)。Webhook远程触发不是标准技能触发机制。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-19",
        "num": 19,
        "type": "multiple",
        "question": "以下哪些是Agent技能系统中常见的技能注册来源?",
        "options": [
          {
            "label": "A",
            "text": "MCP服务器声明的技能"
          },
          {
            "label": "B",
            "text": "用户主目录的全局技能"
          },
          {
            "label": "C",
            "text": "插件提供的技能"
          },
          {
            "label": "D",
            "text": "项目目录下的技能文件"
          }
        ],
        "answer": "ABCD",
        "explanation": "Agent技能系统支持多源注册，包括:项目目录(如.claude/skills/)、用户主目录的全局技能(如~/.claude/skills/)、插件提供的技能、MCP服务器声明的技能、CLI参数传入的技能等。这种多源设计让技能可以从不同层级灵活管理。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-20",
        "num": 20,
        "type": "multiple",
        "question": "MCP的交互流程包括哪些主要步骤?",
        "options": [
          {
            "label": "A",
            "text": "客户端通信"
          },
          {
            "label": "B",
            "text": "服务器执行和响应"
          },
          {
            "label": "C",
            "text": "发现"
          },
          {
            "label": "D",
            "text": "请求制定"
          }
        ],
        "answer": "ABCD",
        "explanation": "MCP交互流程包括:1)发现-MCP客户端查询服务器了解其能力;2)请求制定-LLM确定需要使用的工具并制定请求;3)客户端通信-MCP客户端将请求作为标准化调用发送到服务器;4)服务器执行-服务器验证并执行操作;5)响应和上下文更新-服务器将结果返回客户端。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-21",
        "num": 21,
        "type": "multiple",
        "question": "在设计MCP集成时，开发人员需要考虑哪些因素以确保真正兼容性?",
        "options": [
          {
            "label": "A",
            "text": "API数据格式对Agent是否友好"
          },
          {
            "label": "B",
            "text": "仅关注连接本身"
          },
          {
            "label": "C",
            "text": "数据交换的性质"
          },
          {
            "label": "D",
            "text": "底层API是否支持过滤和排序等确定性特性"
          }
        ],
        "answer": "ACD",
        "explanation": "教材强调，MCP的有效性很大程度上取决于其所公开底层API的设计。开发人员不能仅简单包装现有遗留API。例如，若API返回PDF文件但Agent无法解析PDF内容则基本无用。开发人员必须考虑的不只是连接，还有数据交换的性质，并确保底层API通过过滤和排序等确定性特性进行改进。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-22",
        "num": 22,
        "type": "multiple",
        "question": "FastMCP框架具有哪些特性?",
        "options": [
          {
            "label": "A",
            "text": "只支持本地部署"
          },
          {
            "label": "B",
            "text": "自动模式生成"
          },
          {
            "label": "C",
            "text": "使用装饰器定义工具"
          },
          {
            "label": "D",
            "text": "支持服务器组合和代理"
          }
        ],
        "answer": "BCD",
        "explanation": "FastMCP使用简单的Python装饰器快速定义工具、资源和提示词;具有自动模式生成功能，智能地解释函数签名和类型提示;促进高级架构模式如服务器组合和代理;可用于本地和远程部署。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-23",
        "num": 23,
        "type": "multiple",
        "question": "关于渐进式披露的必要性，以下哪些论述是正确的?",
        "options": [
          {
            "label": "A",
            "text": "随着技能数量增长，全文注入的token成本和延迟不可接受"
          },
          {
            "label": "B",
            "text": "渐进式披露能完全消除上下文窗口的大小限制"
          },
          {
            "label": "C",
            "text": "大部分技能在给定时刻与当前任务无关"
          },
          {
            "label": "D",
            "text": "上下文窗口是硬性限制，不可能将所有技能全文放入系统提示"
          }
        ],
        "answer": "ACD",
        "explanation": "渐进式披露的必要性在于:上下文窗口是硬性限制(A);技能数量增长后全文注入成本不可接受(B);大部分技能在给定时刻与当前任务无关(C)。但渐进式披露不能消除上下文窗口的限制(D错误)，它是在有限窗口内的优化策略。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-24",
        "num": 24,
        "type": "multiple",
        "question": "渐进式披露采用两层架构设计，以下关于轻量元数据层的描述，正确的有哪些?",
        "options": [
          {
            "label": "A",
            "text": "始终注入系统提示中"
          },
          {
            "label": "B",
            "text": "包含技能的完整指令内容"
          },
          {
            "label": "C",
            "text": "包含技能名称和一句话描述"
          },
          {
            "label": "D",
            "text": "每个技能仅占用约50-100 tokens"
          }
        ],
        "answer": "ACD",
        "explanation": "轻量元数据层始终注入系统提示中，包含技能名称、一句话描述和可选的whenToUse字段，每个技能仅占用约50-100 tokens。完整指令内容属于完整内容层，不在轻量层中。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-25",
        "num": 25,
        "type": "multiple",
        "question": "以下哪些关于Agent技能的描述体现了\"模块化设计\"的思想?",
        "options": [
          {
            "label": "A",
            "text": "技能的添加和移除不影响核心系统"
          },
          {
            "label": "B",
            "text": "用户和开发者可以在不修改核心代码的情况下扩展Agent能力"
          },
          {
            "label": "C",
            "text": "每个技能是一个独立的功能模块"
          },
          {
            "label": "D",
            "text": "技能之间通过共享内存直接通信"
          }
        ],
        "answer": "ABC",
        "explanation": "技能实现了模块化能力扩展:每个技能是一个独立的功能模块(A)，技能的添加和移除不影响核心系统(B)，用户和开发者可以在不修改核心代码的情况下扩展Agent能力(D)。技能之间不通过共享内存直接通信(C错误)，它们通过上下文和工具调用间接交互。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-26",
        "num": 26,
        "type": "multiple",
        "question": "在ADK中使用MCPToolset时，tool_filter参数的作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "限制Agent只能使用特定工具"
          },
          {
            "label": "B",
            "text": "加速工具执行"
          },
          {
            "label": "C",
            "text": "减少网络延迟"
          },
          {
            "label": "D",
            "text": "提高安全性"
          }
        ],
        "answer": "AD",
        "explanation": "tool_filter参数允许限制Agent对服务器提供的特定工具的使用，例如只允许'read_file'和'list_directory'。这既可以限制Agent的能力范围，也可以提高安全性，防止Agent访问不需要的工具。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-27",
        "num": 27,
        "type": "multiple",
        "question": "以下哪些是MCP的主要用例?",
        "options": [
          {
            "label": "A",
            "text": "数据库集成"
          },
          {
            "label": "B",
            "text": "外部API交互"
          },
          {
            "label": "C",
            "text": "物联网设备控制"
          },
          {
            "label": "D",
            "text": "金融服务自动化"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材列出了MCP的九个关键用例，包括数据库集成、外部API交互、物联网设备控制和金融服务自动化。其他用例还包括生成媒体编排、基于推理的信息提取、自定义工具开发、标准化的LLM到应用程序通信、复杂工作流编排。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-28",
        "num": 28,
        "type": "multiple",
        "question": "以下哪些是MCP实现需要考虑的其他重要因素?",
        "options": [
          {
            "label": "A",
            "text": "传输机制"
          },
          {
            "label": "B",
            "text": "可发现性"
          },
          {
            "label": "C",
            "text": "安全性(身份验证和授权)"
          },
          {
            "label": "D",
            "text": "错误处理"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材列举了MCP的其他考虑因素包括:安全性-需要强大安全措施控制访问;错误处理-必须定义如何将错误传达回LLM;传输机制-本地用STDIO JSON-RPC，远程用HTTP/SSE;可发现性-MCP客户端可动态查询服务器了解其能力。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-29",
        "num": 29,
        "type": "multiple",
        "question": "以下哪些是MCP支持远程连接的传输协议?",
        "options": [
          {
            "label": "A",
            "text": "可流式HTTP"
          },
          {
            "label": "B",
            "text": "服务器发送事件(SSE)"
          },
          {
            "label": "C",
            "text": "STDIO"
          },
          {
            "label": "D",
            "text": "FTP"
          }
        ],
        "answer": "AB",
        "explanation": "对远程连接，MCP利用Web友好协议如可流式HTTP和服务器发送事件(SSE)实现持久高效客户端-服务器通信。STDIO用于本地交互，FTP不是MCP使用的传输协议。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-30",
        "num": 30,
        "type": "multiple",
        "question": "以下关于工具调用(Tool Calling)与MCP的对比，哪些描述是正确的?",
        "options": [
          {
            "label": "A",
            "text": "MCP支持动态发现可用工具"
          },
          {
            "label": "B",
            "text": "工具调用的格式在不同LLM提供商间各异"
          },
          {
            "label": "C",
            "text": "工具调用通常与特定应用程序和LLM紧密耦合"
          },
          {
            "label": "D",
            "text": "MCP采用开放标准化协议"
          }
        ],
        "answer": "ABCD",
        "explanation": "工具调用是专有和供应商特定的，格式和实现在不同LLM提供商间各异，工具集成通常与所用特定应用程序和LLM紧密耦合。而MCP是开放标准化协议，支持动态发现可用工具，MCP客户端可查询服务器以查看其提供能力。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-31",
        "num": 31,
        "type": "judge",
        "question": "MCP本身可以保证API数据格式对Agent友好可用。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "MCP可包装输入或输出对Agent仍非固有可理解的API。仅当API数据格式对Agent友好时才有用，而MCP本身无法保证此点。例如，为返回PDF文件的文档存储创建MCP服务器基本无用，若Agent无法解析PDF内容。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-32",
        "num": 32,
        "type": "judge",
        "question": "MCP只能用于访问数据库和执行API调用，不能用于控制物理设备。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "教材明确提到MCP可促进LLM与物联网(IoT)设备交互。Agent可使用MCP向智能家居电器、工业传感器或机器人发送命令，实现自然语言控制和物理系统自动化。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-33",
        "num": 33,
        "type": "judge",
        "question": "在Agent技能管理中，分叉(Fork)执行模式意味着技能在独立的子Agent中执行，拥有隔离的上下文和token预算。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "分叉(Fork)执行模式会启动独立子Agent执行技能，拥有隔离的上下文和独立的token预算，执行完成后将结果提取返回主对话。这适用于复杂、长流程的技能执行场景。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-34",
        "num": 34,
        "type": "judge",
        "question": "Claude Code中的\"verify\"技能需要专门的代码执行引擎来验证代码变更是否正确。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "即使像\"verify\"这样的具体技能，也不需要专门的代码执行引擎。所有技能本质上都是结构化的提示词模板，Agent通过LLM的自然语言理解能力来解释和执行其中的指令，而不依赖特殊的执行引擎。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-35",
        "num": 35,
        "type": "judge",
        "question": "FastMCP的@mcp_server.tool装饰器会将Python函数的文档字符串用作LLM的工具描述。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "FastMCP的@mcp_server.tool装饰器将Python函数注册为MCP工具，函数的文档字符串成为LLM的工具描述，类型提示被用来告诉Agent工具的工作原理、需要什么输入以及它将返回什么。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-36",
        "num": 36,
        "type": "judge",
        "question": "UVX是一个命令行工具，允许在临时的、隔离的Python环境中执行命令。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "在Python的上下文中，UVX是一个命令行工具，它利用uv在临时的、隔离的Python环境中执行命令，允许运行Python工具和包而无需全局安装或在项目环境中安装它们。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-37",
        "num": 37,
        "type": "judge",
        "question": "对于简单应用程序，具有固定有限数量预定义函数的场景，直接工具调用可能足够。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "教材明确指出，对简单应用程序，特定工具足够;对需要适应的复杂互联AI系统，像MCP的通用标准必不可少。经验法则也提到，对具有固定有限数量预定义函数的简单应用程序，直接工具调用可能足够。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-38",
        "num": 38,
        "type": "judge",
        "question": "在Agent技能的多源注册体系中，当不同来源的同名技能发生冲突时，所有Agent CLI都采用\"先到先得\"策略处理。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "不同Agent CLI的冲突处理策略不同:Claude Code使用文件路径去重(realpath);Pi-Mono采用先到先得并记录警告日志;Hermes Agent采用后者覆盖前者的策略(优先级:用户>可选>内置)。因此并非所有系统都采用\"先到先得\"。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-39",
        "num": 39,
        "type": "judge",
        "question": "渐进式披露中的完整内容层会在系统启动时一次性加载所有技能的全文。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "完整内容层采用按需加载策略，只有在Agent决定使用某个技能时才读取该技能的完整SKILL.md内容。系统启动时仅加载轻量元数据层(名称+描述)，不会一次性加载所有技能全文。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-40",
        "num": 40,
        "type": "judge",
        "question": "Claude Code中的技能条件路径激活(paths:模式)可以根据文件类型自动激活相应技能，这本质上是一种路由(Routing)模式的应用。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "Claude Code的paths:字段使用gitignore风格的模式匹配(如\"**/*.ts\")，当用户操作的文件匹配该模式时自动激活对应技能。这本质上是一种基于文件类型的路由模式——根据上下文特征将请求\"路由\"到不同的技能。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-41",
        "num": 41,
        "type": "judge",
        "question": "npx命令需要先全局安装npm包才能执行。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "npx(Node Package Execute)可以直接从npm注册表执行Node.js包，这消除了全局安装的需要。它作为npm包运行器，允许直接运行包而无需预先安装。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-42",
        "num": 42,
        "type": "judge",
        "question": "Agent可以神奇地替代所有确定性工作流，无需任何改进。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "教材明确指出Agent无法神奇替代确定性工作流，它们通常需要更强确定性支持才能成功。例如，底层API应通过过滤和排序等确定性特性进行改进，以帮助非确定性Agent高效工作。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-43",
        "num": 43,
        "type": "judge",
        "question": "MCP服务器必须通过第三方服务才能执行实际操作。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "第三方(3P)服务是\"可选的\"，代表MCP服务器管理和公开的实际外部工具、应用程序或数据源。MCP服务器本身也可以直接实现功能，不一定需要第三方服务。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-44",
        "num": 44,
        "type": "judge",
        "question": "在MCP交互中，MCP客户端负责对客户端进行身份验证。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "在服务器执行阶段，是MCP服务器(而非客户端)对客户端进行身份验证，验证请求，然后通过与底层软件交互执行指定操作。服务器负责安全验证。",
        "topic": "MCP与技能"
      },
      {
        "id": "MCP & Skills-45",
        "num": 45,
        "type": "judge",
        "question": "MCP的动态发现机制允许Agent适应新能力而无需重新部署。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "MCP的关键优势是MCP客户端可动态查询服务器了解其提供的工具和资源。这种\"即时\"发现机制对需要适应新能力而无需重新部署的Agent非常强大。",
        "topic": "MCP与技能"
      }
    ]
  },
  "Multi-Agent": {
    "name": "多智能体",
    "nameEn": "Multi-Agent",
    "questions": [
      {
        "id": "Multi-Agent-1",
        "num": 1,
        "type": "single",
        "question": "\"网络\"模型的通信方式通常具有什么特点?",
        "options": [
          {
            "label": "A",
            "text": "通过中心服务器中转"
          },
          {
            "label": "B",
            "text": "只能单向通信"
          },
          {
            "label": "C",
            "text": "点对点的去中心化通信"
          },
          {
            "label": "D",
            "text": "必须经过监督者批准"
          }
        ],
        "answer": "C",
        "explanation": "网络模型中多个Agent以去中心化方式直接相互交互，通信通常以点对点方式进行，允许共享信息、资源甚至任务。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-2",
        "num": 2,
        "type": "single",
        "question": "在Google ADK中，当需要让一个Agent的输出供后续Agent使用时，应该使用哪个参数?",
        "options": [
          {
            "label": "A",
            "text": "input_key"
          },
          {
            "label": "B",
            "text": "context_key"
          },
          {
            "label": "C",
            "text": "output_key"
          },
          {
            "label": "D",
            "text": "state_transfer"
          }
        ],
        "answer": "C",
        "explanation": "在Google ADK中，使用output_key参数来指定Agent的输出应存储在会话状态的哪个键下，以便后续Agent可以访问。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-3",
        "num": 3,
        "type": "single",
        "question": "在\"批评者-审查者\"协作模式中，第二组Agent的主要职责是什么?",
        "options": [
          {
            "label": "A",
            "text": "执行工具调用"
          },
          {
            "label": "B",
            "text": "创建初始输出"
          },
          {
            "label": "C",
            "text": "分配任务给其他Agent"
          },
          {
            "label": "D",
            "text": "批判性评估输出是否符合政策、安全性和正确性"
          }
        ],
        "answer": "D",
        "explanation": "在批评者-审查者模式中，第一组Agent创建初始输出，第二组Agent然后批判性地评估此输出是否符合政策、安全性、合规性、正确性、质量等要求。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-4",
        "num": 4,
        "type": "single",
        "question": "在\"监督者\"模型中，主要的潜在问题是什么?",
        "options": [
          {
            "label": "A",
            "text": "无法进行任务分配"
          },
          {
            "label": "B",
            "text": "监督者成为单点故障和潜在瓶颈"
          },
          {
            "label": "C",
            "text": "Agent之间无法通信"
          },
          {
            "label": "D",
            "text": "缺乏层次结构"
          }
        ],
        "answer": "B",
        "explanation": "监督者模型虽然提供了清晰的权限线，但引入了单点故障(监督者)，如果监督者被大量下属或复杂任务压倒，可能会成为瓶颈。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-5",
        "num": 5,
        "type": "single",
        "question": "多智能体协作模式的核心设计原则是什么?",
        "options": [
          {
            "label": "A",
            "text": "将高级目标分解为离散的子问题并分配给专门化Agent"
          },
          {
            "label": "B",
            "text": "避免Agent之间的通信以减少复杂性"
          },
          {
            "label": "C",
            "text": "使用单一的强大LLM模型处理所有任务"
          },
          {
            "label": "D",
            "text": "让所有Agent使用相同的工具和知识库"
          }
        ],
        "answer": "A",
        "explanation": "多智能体协作模式基于任务分解原则，其中高级目标被分解为离散的子问题，然后将每个子问题分配给拥有最适合该任务的特定工具、数据访问或推理能力的Agent。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-6",
        "num": 6,
        "type": "single",
        "question": "在CrewAI框架中，以下哪个参数用于指定Agent执行任务的方式为顺序执行?",
        "options": [
          {
            "label": "A",
            "text": "mode=\"ordered\""
          },
          {
            "label": "B",
            "text": "execution_order=sequential"
          },
          {
            "label": "C",
            "text": "process=Process.sequential"
          },
          {
            "label": "D",
            "text": "process=Process.parallel"
          }
        ],
        "answer": "C",
        "explanation": "在CrewAI中，使用`process=Process.sequential`来指定任务按顺序执行，这是通过Crew类的process参数设置的。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-7",
        "num": 7,
        "type": "single",
        "question": "多智能体协作模式最适合哪种类型的任务?",
        "options": [
          {
            "label": "A",
            "text": "复杂、可分解为需要不同专业技能子任务的多领域任务"
          },
          {
            "label": "B",
            "text": "不需要通信的独立任务"
          },
          {
            "label": "C",
            "text": "简单、定义明确的单一任务"
          },
          {
            "label": "D",
            "text": "只需一个Agent即可完成的任务"
          }
        ],
        "answer": "A",
        "explanation": "当任务对于单个Agent来说太复杂并且可以分解为需要专业技能或工具的不同子任务时，应该使用多智能体协作模式。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-8",
        "num": 8,
        "type": "single",
        "question": "在Google ADK中，AgentTool的主要功能是什么?",
        "options": [
          {
            "label": "A",
            "text": "创建新的Agent类型"
          },
          {
            "label": "B",
            "text": "监控Agent的性能"
          },
          {
            "label": "C",
            "text": "允许一个Agent将另一个Agent作为工具调用"
          },
          {
            "label": "D",
            "text": "管理Agent的生命周期"
          }
        ],
        "answer": "C",
        "explanation": "AgentTool充当桥梁，允许一个Agent将另一个Agent作为工具来调用，实现了\"Agent作为工具\"的范式。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-9",
        "num": 9,
        "type": "single",
        "question": "在Google ADK中，LoopAgent的主要作用是什么?",
        "options": [
          {
            "label": "A",
            "text": "创建层次化的Agent结构"
          },
          {
            "label": "B",
            "text": "建立迭代工作流，重复执行子Agent直到满足条件"
          },
          {
            "label": "C",
            "text": "将Agent转换为工具"
          },
          {
            "label": "D",
            "text": "并行执行多个Agent"
          }
        ],
        "answer": "B",
        "explanation": "LoopAgent用于建立迭代工作流，它会顺序执行子Agent并重复，直到满足终止条件或达到最大迭代次数(max_iterations)。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-10",
        "num": 10,
        "type": "single",
        "question": "在多智能体系统中，以下哪种协作形式是指\"一个Agent完成任务并将其输出传递给另一个Agent\"?",
        "options": [
          {
            "label": "A",
            "text": "顺序交接"
          },
          {
            "label": "B",
            "text": "并行处理"
          },
          {
            "label": "C",
            "text": "辩论和共识"
          },
          {
            "label": "D",
            "text": "专家团队"
          }
        ],
        "answer": "A",
        "explanation": "顺序交接是指一个Agent完成任务并将其输出传递给另一个Agent以进行管道中的下一步，类似于规划模式但明确涉及不同的Agent。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-11",
        "num": 11,
        "type": "multiple",
        "question": "在Google ADK中，以下哪些方式可以实现Agent间的数据共享?",
        "options": [
          {
            "label": "A",
            "text": "使用output_key参数指定输出存储位置"
          },
          {
            "label": "B",
            "text": "使用session.state存储和读取数据"
          },
          {
            "label": "C",
            "text": "通过instruction中引用state['key']来访问数据"
          },
          {
            "label": "D",
            "text": "使用context传递数据"
          }
        ],
        "answer": "ABCD",
        "explanation": "在Google ADK中，可以通过session.state存储和读取数据，使用output_key参数指定输出存储位置，在instruction中通过state['key']引用数据，以及通过InvocationContext的context传递数据。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-12",
        "num": 12,
        "type": "multiple",
        "question": "以下关于层次化模型的描述，哪些是正确的?",
        "options": [
          {
            "label": "A",
            "text": "它是监督者概念的扩展"
          },
          {
            "label": "B",
            "text": "适用于可分解为子问题的复杂问题"
          },
          {
            "label": "C",
            "text": "高级监督者监督低级监督者"
          },
          {
            "label": "D",
            "text": "包含多个监督者级别"
          }
        ],
        "answer": "ABCD",
        "explanation": "层次化模型扩展了监督者概念，创建了多层组织结构，涉及多个监督者级别，高级监督者监督低级监督者，最终在最低层有操作Agent。它非常适合可分解为子问题的复杂问题。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-13",
        "num": 13,
        "type": "multiple",
        "question": "在Google ADK中创建自定义Agent时，需要实现哪些关键要素?",
        "options": [
          {
            "label": "A",
            "text": "实现_run_async_impl方法"
          },
          {
            "label": "B",
            "text": "继承BaseAgent类"
          },
          {
            "label": "C",
            "text": "使用AsyncGenerator返回Event"
          },
          {
            "label": "D",
            "text": "定义name和description属性"
          }
        ],
        "answer": "ABCD",
        "explanation": "在Google ADK中创建自定义Agent需要:继承BaseAgent类，定义name和description属性，实现_run_async_impl异步方法，并使用AsyncGenerator[Event, None]作为返回类型。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-14",
        "num": 14,
        "type": "multiple",
        "question": "在Google ADK中，以下哪些是有效的Agent类型或模式?",
        "options": [
          {
            "label": "A",
            "text": "LoopAgent"
          },
          {
            "label": "B",
            "text": "SequentialAgent"
          },
          {
            "label": "C",
            "text": "LlmAgent"
          },
          {
            "label": "D",
            "text": "ParallelAgent"
          }
        ],
        "answer": "ABCD",
        "explanation": "Google ADK框架提供了多种Agent类型，包括LlmAgent(基于LLM的Agent)、SequentialAgent(顺序执行)、ParallelAgent(并行执行)和LoopAgent(循环迭代)。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-15",
        "num": 15,
        "type": "multiple",
        "question": "多智能体协作系统的主要优势包括哪些?",
        "options": [
          {
            "label": "A",
            "text": "稳健性(单个Agent故障不一定导致系统故障)"
          },
          {
            "label": "B",
            "text": "协同效应(集体性能超过单个Agent能力之和)"
          },
          {
            "label": "C",
            "text": "增强的模块化"
          },
          {
            "label": "D",
            "text": "可扩展性"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材明确指出，分布式架构提供了增强的模块化、可扩展性和稳健性，因为单个Agent的故障不一定会导致整个系统故障。协作允许产生协同结果，其中多Agent系统的集体性能超过集合内任何单个Agent的潜在能力。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-16",
        "num": 16,
        "type": "multiple",
        "question": "多智能体协作模式适用于以下哪些应用场景?",
        "options": [
          {
            "label": "A",
            "text": "复杂研究和分析"
          },
          {
            "label": "B",
            "text": "财务分析"
          },
          {
            "label": "C",
            "text": "创意内容生成"
          },
          {
            "label": "D",
            "text": "软件开发"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材列出的实际应用包括:复杂研究和分析、软件开发、创意内容生成、财务分析、客户支持升级、供应链优化、网络分析与修复等。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-17",
        "num": 17,
        "type": "multiple",
        "question": "在ParallelAgent模式下，以下哪些描述是正确的?",
        "options": [
          {
            "label": "A",
            "text": "执行完成后可以收集所有子Agent的结果"
          },
          {
            "label": "B",
            "text": "每个子Agent的结果存储在各自的output_key中"
          },
          {
            "label": "C",
            "text": "多个子Agent同时执行"
          },
          {
            "label": "D",
            "text": "子Agent之间可以直接通信"
          }
        ],
        "answer": "ABC",
        "explanation": "ParallelAgent促进多个Agent任务的并发执行，每个子Agent可以配置自己的output_key，结果会被收集并存储在会话状态中。但子Agent之间通常不直接通信，而是各自独立执行。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-18",
        "num": 18,
        "type": "multiple",
        "question": "以下关于\"自定义\"协作模型的描述，哪些是正确的?",
        "options": [
          {
            "label": "A",
            "text": "可以结合前述模型的元素形成混合方法"
          },
          {
            "label": "B",
            "text": "需要仔细考虑通信协议和协调机制"
          },
          {
            "label": "C",
            "text": "需要对多Agent系统原理有深入理解"
          },
          {
            "label": "D",
            "text": "代表多Agent系统设计的终极灵活性"
          }
        ],
        "answer": "ABCD",
        "explanation": "自定义模型代表了多Agent系统设计的终极灵活性，允许创建精确满足特定要求的独特相互关系和通信结构，可能涉及混合方法，设计和实现通常需要对多Agent系统原理有深入理解。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-19",
        "num": 19,
        "type": "multiple",
        "question": "在CrewAI框架中，定义Agent时可以指定哪些属性?",
        "options": [
          {
            "label": "A",
            "text": "role(角色)"
          },
          {
            "label": "B",
            "text": "backstory(背景故事)"
          },
          {
            "label": "C",
            "text": "goal(目标)"
          },
          {
            "label": "D",
            "text": "allow_delegation(是否允许委托)"
          }
        ],
        "answer": "ABCD",
        "explanation": "在CrewAI中，Agent可以定义role(角色描述)、goal(目标)、backstory(背景故事)、verbose(详细输出)、allow_delegation(是否允许委托)等属性。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-20",
        "num": 20,
        "type": "multiple",
        "question": "以下哪些是多智能体协作的常见形式?",
        "options": [
          {
            "label": "A",
            "text": "辩论和共识"
          },
          {
            "label": "B",
            "text": "顺序交接"
          },
          {
            "label": "C",
            "text": "层次结构"
          },
          {
            "label": "D",
            "text": "并行处理"
          }
        ],
        "answer": "ABCD",
        "explanation": "教材列出的协作形式包括:顺序交接、并行处理、辩论和共识、层次结构、专家团队、批评者-审查者等。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-21",
        "num": 21,
        "type": "judge",
        "question": "\"专家团队\"协作模式要求所有Agent具有相同的专业领域知识。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "\"专家团队\"模式的核心是Agent在不同领域具有专业知识(例如研究员、作家、编辑)，他们协作产生复杂输出。强调的是专业多样性而非相同性。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-22",
        "num": 22,
        "type": "judge",
        "question": "在Google ADK中，LoopAgent可以通过设置escalate=True来终止循环。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "在Google ADK的LoopAgent中，当子Agent生成一个带有`EventActions(escalate=True)`的Event时，循环会被终止。这是在满足条件时停止循环的标准方式。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-23",
        "num": 23,
        "type": "judge",
        "question": "使用AgentTool将Agent包装为工具后，其他Agent可以像调用普通工具一样调用该Agent。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "AgentTool充当桥梁，允许一个Agent将另一个Agent作为工具来调用。当Agent被AgentTool包装后，其他Agent可以通过工具调用的方式使用其能力。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-24",
        "num": 24,
        "type": "judge",
        "question": "\"监督者作为工具\"模型与普通\"监督者\"模型的唯一区别是监督者直接命令和控制所有下属Agent。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "\"监督者作为工具\"模型中，监督者的角色更多是向其他Agent提供资源、指导或分析支持，而不是直接命令和控制。这与普通监督者模型的自上而下控制方式不同。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-25",
        "num": 25,
        "type": "judge",
        "question": "多智能体协作系统中，单个Agent的故障必然导致整个系统故障。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "教材明确指出，分布式架构提供稳健性，因为单个Agent的故障不一定会导致整个系统故障。这是多智能体协作的优势之一。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-26",
        "num": 26,
        "type": "judge",
        "question": "Google ADK中的SequentialAgent会并行执行所有子Agent。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "SequentialAgent是顺序执行子Agent的，一个Agent的输出成为下一个Agent的输入。ParallelAgent才是并行执行多个Agent。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-27",
        "num": 27,
        "type": "judge",
        "question": "多智能体协作模式只适用于使用相同LLM模型的Agent之间的协作。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "多智能体协作模式不限制Agent必须使用相同的LLM模型。实际上，不同Agent可以使用不同的模型，甚至可以包含非LLM的自定义Agent(如Google ADK中的BaseAgent子类)。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-28",
        "num": 28,
        "type": "judge",
        "question": "在多智能体协作中，Agent之间的通信协议和共享本体是实现有效协作的关键。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "教材明确指出，多智能体系统的效能关键依赖于智能体间通信的机制，这需要标准化的通信协议和共享本体，允许Agent交换数据、委托子任务并协调其行动。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-29",
        "num": 29,
        "type": "judge",
        "question": "多智能体协作只能通过顺序方式执行，无法实现并行处理。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "B",
        "explanation": "多智能体协作可以采取多种形式，包括顺序交接、并行处理、辩论和共识、层次结构等。并行处理是常见的协作形式之一。",
        "topic": "多智能体"
      },
      {
        "id": "Multi-Agent-30",
        "num": 30,
        "type": "judge",
        "question": "在CrewAI中，Task的context参数可以指定依赖的其他任务。",
        "options": [
          {
            "label": "A",
            "text": "对"
          },
          {
            "label": "B",
            "text": "错"
          }
        ],
        "answer": "A",
        "explanation": "在CrewAI中，Task的context参数可以传入其他Task的列表，表示当前任务依赖于这些任务的输出。例如:`context=[research_task]`表示写作任务依赖研究任务。",
        "topic": "多智能体"
      }
    ]
  }
};
