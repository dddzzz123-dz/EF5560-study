window.EF5560_LECTURES_BLOCK1 = [
  {
    "id": "lec01",
    "classNum": 1,
    "block": "Block 1",
    "priority": false,
    "titleEn": "Financial Data & Forecast Clock Design",
    "titleZh": "金融数据对齐与预测时钟设计",
    "slidesRef": "Lec01 · 58 slides",
    "pdfPath": "resources/slides/Lec01_Data_and_Vibe_Coding.pdf",
    "totalSlides": 58,
    "lectureQuestion": "在让 AI 助手编写量化代码之前，如何界定金融数据口径、对齐多源信息的真实可见时点，并确保预测特征完全不含未来信息泄漏（look-ahead leakage）？",
    "lectureQuestionEn": "Before asking an AI assistant to write quantitative code, how do we specify financial data conventions, align multi-source release dates, and guarantee zero look-ahead leakage in predictors?",
    "knowledgeChain": [
      "金融 AI 四层系统架构与商业价值定位",
      "AI 辅助编码职责边界、六步闭环与六项数据规格",
      "复权价格口径与冻结股票池（Frozen Universe）",
      "三类时间口径分离：交易日、宏观发布日与财报申报日",
      "周度预测时钟、三行手工核验与五类泄漏路径",
      "四类诊断图与基于证据的代码排错顺序"
    ],
    "sections": [
      {
        "heading": "1. 金融 AI 产品不只是模型：四层系统框架",
        "headingEn": "1. A Financial AI Product Needs More Than a Model",
        "slideStart": 2,
        "slideEnd": 5,
        "slidePins": [
          {
            "p": 2,
            "lbl": "Slide 2 · Course Blocks"
          },
          {
            "p": 3,
            "lbl": "Slide 3 · 4 System Layers"
          },
          {
            "p": 4,
            "lbl": "Slide 4 · OpenAI vs DeepSeek"
          }
        ],
        "paragraphs": [
          "EF5560 将全课程划分为 Part I（Classes 1–5: ML in Finance，聚焦数据、收益预测与组合决策）和 Part II（Classes 6–12: FinTech，聚焦数字资产、支付、借贷、网络安全与监管科技）。无论哪个方向，金融价值都不只取决于模型本身，而取决于由四层构成的完整系统。",
          "在商业分发模式上，Slides 对比了两种典型路径：OpenAI 将前沿模型连接到面向消费者的产品、开发者 API 与中心化算力基础设施；DeepSeek（由量化研究机构幻方演化而来）则以 MIT License 开源代码与权重，突出工程效率。对金融用户而言，核心判断是：企业控制哪一层，就决定它能为哪一层收费（先问控制层，再问谁的模型更好）。"
        ],
        "paragraphsEn": [
          "EF5560 is organized into Part I (Classes 1–5: ML in Finance—data, return prediction, and portfolio evaluation) and Part II (Classes 6–12: FinTech—digital assets, payments, lending, advice, cybersecurity, and RegTech). Financial value comes from the full four-layer system, not the model alone.",
          "Slides contrast two AI distribution models: OpenAI connects frontier research to consumer products, APIs, and centrally operated infrastructure, whereas DeepSeek evolved from quantitative research and released DeepSeek-R1 code and weights under the MIT License. Which layer a firm controls decides what it can charge for—ask that before asking whose model is better."
        ],
        "table": {
          "headers": [
            "系统层 (Layer)",
            "核心设计问题 (Design Question)",
            "忽视后的典型失效 (Failure if Ignored)"
          ],
          "rows": [
            [
              "Data and access",
              "信息是否及时、point-in-time、合规可用？",
              "数据泄漏、陈旧输入或无法部署"
            ],
            [
              "Model and benchmark",
              "任务是预测还是生成？必须击败什么简单基准？",
              "看似合理但无量化决策价值的输出"
            ],
            [
              "Decision process & distribution",
              "用户通过 API、copilot、自动规则还是人工复核使用？",
              "强模型却从未改变实际金融决策"
            ],
            [
              "Controls and accountability",
              "谁负责验证、监控、安全、人工接管与审计？",
              "模型风险、权责不清与高昂运营事故"
            ]
          ]
        },
        "callout": "金融价值来自“数据 + 模型 + 决策流程与分发 + 控制与问责”的完整闭环，而非孤立的预测分数。",
        "takeawaysEn": [
          "Value comes from the 4-layer stack (Data → Model → Decision/Distribution → Controls), never from a standalone model.",
          "OpenAI monetizes proprietary API/product layers; DeepSeek open-sources weights (MIT) to compete on efficiency."
        ],
        "zhSummary": "金融 AI 的商业价值取决于完整四层系统（数据、模型、决策分发、风控问责），企业掌控哪一层决定了收费能力，而不只是谁的模型更强。",
        "keepInMind": [
          "Slide 3: Financial value comes from the full system: data, model, decision process, distribution, and controls.",
          "Slide 4: Which layer a firm controls decides what it can charge for—ask that before asking whose model is better."
        ],
        "tableEn": {
          "headers": [
            "System Layer",
            "Core Design Question",
            "Failure If Ignored"
          ],
          "rows": [
            [
              "Data & access",
              "Is the information timely, point-in-time, and legally usable?",
              "Data leakage, stale inputs, or undeployable pipeline"
            ],
            [
              "Model & benchmark",
              "Is the task prediction or generation? What simple benchmark must it beat?",
              "Plausible output with zero quantitative decision value"
            ],
            [
              "Decision & distribution",
              "Used via API, copilot, automated rules, or human review?",
              "Strong model that never changes real financial decisions"
            ],
            [
              "Controls & accountability",
              "Who owns validation, monitoring, security, override, and audit?",
              "Model risk, unclear liability, and costly operational failures"
            ]
          ]
        }
      },
      {
        "heading": "2. AI 辅助编码的职责边界、六步闭环与数据规格",
        "headingEn": "2. AI-Assisted Coding Boundaries, Six-Step Loop & Specifications",
        "slideStart": 6,
        "slideEnd": 10,
        "slidePins": [
          {
            "p": 7,
            "lbl": "Slide 7 · Boundaries"
          },
          {
            "p": 9,
            "lbl": "Slide 9 · 6-Step Loop"
          },
          {
            "p": 10,
            "lbl": "Slide 10 · 6 Specs"
          },
          {
            "p": 23,
            "lbl": "Slide 23 · 4 Pre-Checks"
          }
        ],
        "paragraphs": [
          "本课程中的 AI-assisted coding 强调“用自然语言精确定义金融任务 → 运行 Python → 检查输出 → 质疑时点与逻辑 → 修正并保存”，重点在于数据与金融判断，而非背诵 Python 语法。AI 可以把金融任务翻译为可执行代码、解释语法、按报错修改代码；但目标变量、样本区间、变量定义、信息可见时点与结果经济合理性，必须由人来决定与核验。"
        ],
        "paragraphsEn": [
          "AI-assisted coding in EF5560 follows a disciplined loop: specify the financial task in plain language, run Python, inspect results, challenge timing and logic, and revise until explicit checks pass. The AI translates tasks into code and fixes syntax errors, while you remain responsible for targets, samples, observability dates, and economic plausibility."
        ],
        "bullets": [
          "六步标准流程（Slide 9）：1. Define sample & variables → 2. Give a precise instruction → 3. Run without editing first → 4. Inspect rows & plots → 5. Challenge timing & logic → 6. Fix, save, and document。",
          "下达代码指令前必须明确六项规格（Slide 10）：(1) 语言与工具包（如 Python `yfinance`/`pandas`/`akshare`）；(2) 数据标的、来源、起止日期与频率；(3) 价格口径（adjusted 或非复权）；(4) Forecast clock（信号形成时点与未来收益目标）；(5) Predictor 精确公式与滚动窗口；(6) 输出文件、图表与核验清单。",
          "计算收益前必须执行四项基础检查（Slide 23）：(1) 表格维度 `shape`；(2) 精确列名与数据类型 `dtypes`；(3) 首尾各三行带日期记录；(4) 缺失值计数与描述性统计。"
        ],
        "bulletsEn": [
          "Six-step procedure (Slide 9): Define sample & variables → Give precise instruction → Run without editing first → Inspect rows & plots → Challenge timing & logic → Fix, save, and document.",
          "Six specifications before requesting code (Slide 10): language/packages, ticker/source/dates/frequency, price convention (adjusted vs. raw), forecast clock, exact predictor formulas & rolling windows, and required outputs/checks.",
          "Four mandatory pre-calculation checks (Slide 23): table dimensions, exact column names & dtypes, first and last three dated rows, and missing-value & descriptive-statistic summaries."
        ],
        "takeawaysEn": [
          "Your job is financial judgment (sample, target, observability date, checks); the AI only translates specs into code.",
          "Always give all 6 specs up front (Slide 10) and run the 4 pre-calculation data checks before computing returns (Slide 23)."
        ],
        "zhSummary": "AI 负责写代码和修语法，人必须把关样本区间、变量口径、信息可见时点与经济合理性；算收益前必做维度、列名类型、首尾三行与缺失统计四项检查。",
        "keepInMind": [
          "Slide 6: Today is about financial judgement around data and AI tools, not memorising Python syntax."
        ]
      },
      {
        "heading": "3. 相对价值交易与多空组合算术（PDD–JD 案例）",
        "headingEn": "3. Relative-Value Trade & Long–Short Arithmetic (PDD–JD Case)",
        "slideStart": 8,
        "slideEnd": 16,
        "slidePins": [
          {
            "p": 8,
            "lbl": "Slide 8 · PDD-JD Thesis"
          },
          {
            "p": 11,
            "lbl": "Slide 11 · Relative Paths"
          },
          {
            "p": 15,
            "lbl": "Slide 15 · Dollar-Neutral Weights"
          },
          {
            "p": 16,
            "lbl": "Slide 16 · +20.6% Illustration"
          }
        ],
        "linkedQuestions": [
          {
            "kind": "examA",
            "id": "examA-B1",
            "badge": "Exam A · B1 (10m)",
            "title": "PDD-JD Relative-Value Trade & Causal Evidence"
          }
        ],
        "paragraphs": [
          "PDD–JD 案例展示如何从商业假设出发构造 dollar-neutral long–short 组合：JD 于 2025 年 2 月正式推出外卖业务（增加投入与执行风险，但也可能带动流量与交叉销售），而 PDD 业务集中于拼多多与 Temu，未直接卷入外卖竞争。在每周五收盘 `t` 设定等额美元权重 `w_t^PDD = +0.5`、`w_t^JD = −0.5`，并每周五再平衡。",
          "基于 Nasdaq 日收盘价（2023-06-30 基准为 100），截至 2026-06-26，PDD 报 110.7，JD 报 74.4；156 个周度收益（2023-07-07 至 2026-06-26）累计收益为 +20.6%（仅价格对比，不含分红、交易成本、融券费与融资成本）。"
        ],
        "paragraphsEn": [
          "The PDD–JD case illustrates a business-thesis-driven dollar-neutral trade: JD launched Food Delivery in February 2025, whereas PDD (Pinduoduo and Temu) stayed outside food delivery. Equal dollar weights (+0.5 long PDD, −0.5 short JD) are rebalanced each Friday close.",
          "Rebased to 100 on 30 June 2023, PDD reaches 110.7 and JD reaches 74.4 by 26 June 2026; over 156 weekly returns (7 Jul 2023–26 Jun 2026), the long–short portfolio earns +20.6% cumulative return (price-only, excluding dividends, trading costs, borrow fees, and financing)."
        ],
        "formula": {
          "en": "r<sub>t+1</sub><sup>LS</sup> = 0.5 r<sub>t+1</sub><sup>PDD</sup> − 0.5 r<sub>t+1</sub><sup>JD</sup> &nbsp; (w<sub>t</sub><sup>PDD</sup> = +0.5, w<sub>t</sub><sup>JD</sup> = −0.5)",
          "zh": "下周多空组合收益 = 0.5 × PDD 下周收益 − 0.5 × JD 下周收益（每周五再平衡至等额美元中性）"
        },
        "callout": "重要区分：样本起点（2023 年 7 月）早于 JD 外卖上线（2025 年 2 月），该历史回测只用于演示多空收益算术，不能证明外卖业务导致了该收益；同时 dollar-neutral 并不等于中和了全部中国消费、汇率、监管或经营风险。",
        "takeawaysEn": [
          "Long +0.5 PDD / Short −0.5 JD is driven by a business thesis (JD Food Delivery launch Feb 2025), rebalanced every Friday.",
          "Over 156 weeks (Jul 2023–Jun 2026), PDD reached 110.7 vs. JD 74.4 (+20.6% gross price-only spread, before costs/borrow fees)."
        ],
        "zhSummary": "PDD-JD 多空组合源于商业假设而非价格偏离；每周五等额再平衡虽做到美元中性，但仍保留行业、汇率与特质风险，且历史区间早于外卖上线，不能当因果证据。",
        "keepInMind": [
          "Slide 15: The position is dollar neutral, but it does not neutralize all China-consumer, currency, regulatory, or business risk.",
          "Slide 16: The window starts before JD Food Delivery launched—it illustrates long-short arithmetic, not causal proof."
        ]
      },
      {
        "heading": "4. 多源市场数据对齐、复权口径与冻结股票池",
        "headingEn": "4. Multi-Source Alignment, Price Adjustments & Frozen Universe",
        "slideStart": 17,
        "slideEnd": 25,
        "slidePins": [
          {
            "p": 20,
            "lbl": "Slide 20 · 240-Month Clock"
          },
          {
            "p": 22,
            "lbl": "Slide 22 · Adjusted vs Raw"
          },
          {
            "p": 24,
            "lbl": "Slide 24 · HSTECH 30 Panel"
          },
          {
            "p": 25,
            "lbl": "Slide 25 · In-Class MCQ"
          }
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec01-q1",
            "badge": "Slide 25 · In-Class MCQ",
            "title": "What Does a Frozen Universe Protect?"
          }
        ],
        "paragraphs": [
          "多市场研究不必强求单一网站提供全部数据：课程用 `yfinance` 下载 S&P 500（`^GSPC`）与恒生指数（`^HSI`），用 `AKShare` 获取沪深 300（`sh000300`），通过 `how=\"outer\"` 按日期外连接保留各自交易日，再以月末重采样 `resample(\"ME\").last()` 形成共同的 240 个月度日历（`2006-07-31` 至 `2026-06-30`，shape `(240, 3)`，零缺失月）。需注意指数序列为 price-index returns（不含股息），且三地节假日、交易时段与指数编制规则依然不同。",
          "价格口径必须显式指定：股票拆股（如 2-for-1 split）会让非复权收盘价机械腰斩，但并不构成投资者亏损；现金分红会让除息价下跌，却产生真实股息回报。Adjusted prices 将拆股与分红折算为可比的经济收益口径；且不得默认软件包参数永不变化，必须检查并明确声明。",
          "在个股周度面板（156 周 × July 2023 HSTECH 30 成分股）中，必须采用冻结成分股池（Frozen Universe）：若某成分股中途退市，绝不能用 2025 年新纳入的股票替补以凑齐 30 只，否则会把未来成分股信息带入历史样本（前视与幸存者偏差）；退市后的收益应保持缺失（missing），不可填零。"
        ],
        "paragraphsEn": [
          "Use the strongest available source per series: yfinance for ^GSPC and ^HSI, AKShare for CSI 300 (sh000300), combined via outer join and resampled to month-end (\"ME\") into a shared 240-month calendar (2006-07-31 to 2026-06-30, zero missing months). Note these are price-index returns excluding dividends, and local trading rules still differ.",
          "Always specify adjusted vs. raw prices explicitly: a 2-for-1 split causes a mechanical 50% drop in raw closing prices without investor loss, while cash dividends generate return even as ex-dividend prices fall.",
          "For the 156-week HSTECH 30 stock panel, keep the July 2023 constituent list frozen. Replacing a delisted stock with a 2025 entrant injects future membership information into history; leave post-delisting returns missing rather than imputing zeros."
        ],
        "formula": {
          "en": "r<sub>t</sub> = <span class=\"math-frac\"><span class=\"num\">P<sub>t</sub></span><span class=\"den\">P<sub>t−1</sub></span></span> − 1",
          "zh": "单期简单收益率 = 当期复权价 / 上期复权价 − 1（首期收益按构造自然缺失，切勿强行填补）"
        },
        "takeawaysEn": [
          "Combine best sources via outer join + month-end (\"ME\") calendar (240 months, SPY/HSI/CSI 300 price returns ex-dividends).",
          "Use adjusted prices so 2-for-1 splits do not create fake −50% crashes; keep HSTECH 30 membership frozen (leave delistings missing, never backfill with 2025 entrants)."
        ],
        "zhSummary": "多源数据通过外连接与月末重采样对齐 240 个月；拆股/分红必须用复权价；个股面板必须冻结初始成分股池，退市后留空（missing）不可填零或用未来新股替补。",
        "keepInMind": [
          "Slide 21: When a return looks extreme, check the date and the price adjustment before you touch the observation.",
          "Slide 24: July 2023 HSTECH 30 membership stays frozen—never backfill delistings with future index entrants."
        ]
      },
      {
        "heading": "5. 信息可用时点：文件日期 ≠ 投资者可见日期",
        "headingEn": "5. Information Availability: File Date vs. Usable Date",
        "slideStart": 26,
        "slideEnd": 41,
        "slidePins": [
          {
            "p": 27,
            "lbl": "Slide 27 · Info Chain"
          },
          {
            "p": 33,
            "lbl": "Slide 33 · UNRATE Release"
          },
          {
            "p": 38,
            "lbl": "Slide 38 · 4 Ratios"
          },
          {
            "p": 39,
            "lbl": "Slide 39 · SEC Filing Date"
          }
        ],
        "linkedQuestions": [
          {
            "kind": "examB",
            "id": "examB-B1",
            "badge": "Exam B · B1 (10m)",
            "title": "Financial Statement Filing Date & Data Audits"
          },
          {
            "kind": "check",
            "id": "c01-2",
            "badge": "Lec01 Check 2",
            "title": "Filing Date vs. Quarter End"
          }
        ],
        "paragraphs": [
          "金融数据从经济发生到真正可用于预测，需经历完整链条：`Economic period → File date → Release or filing → Usable to forecast`。文件里标注的日期往往是统计归属期（reference month 或 fiscal period end），而不是市场公开发布的日期。",
          "宏观数据方面，课程下载 FRED 的日度利率（`DGS10`、`DFF`，聚合为月度均值）与月度指标（`UNRATE`、`CPIAUCSL`），以及 AKShare 的中国 CPI 与官方 PMI（月度；季度 GDP 不可拉长伪造成 240 个月度观测）。以 `UNRATE` 标注 `2026-06-01` 为例，该日期仅指 6 月参考期而非发布日；且当前 FRED 下载可能包含事后修订值（revised history），若修订重要则需使用 ALFRED 等 real-time vintage 数据。",
          "公司财报方面，Slides 给出四项标准化财务比率（Profit margin = Net income / Revenue，Book leverage = 1 − Equity / Assets，Asset growth = Assets / Lagged assets − 1，Cash flow to assets = Operating cash flow / Assets）。合并规则必须以 SEC 10-Q / 10-K 申报日（filing date）为准，而非会计期末：例如截至 `2025-03-31` 的季报于 `2025-05-02` 申报，则在 3–4 月绝不可使用该季报，必须自 `2025-05-02` 起才生效并延续至下次申报。"
        ],
        "paragraphsEn": [
          "Information follows a strict chain: Economic period → File date → Release or filing → Usable to forecast. A visible date in a file is not automatically when investors could have observed the value.",
          "For macro data, daily FRED rates (DGS10, DFF) are averaged to monthly means alongside monthly UNRATE and CPIAUCSL (240 rows, preserving published missing values without silent interpolation). Reference months are not release dates, and current FRED downloads may include later revisions (unlike ALFRED real-time vintages). Quarterly GDP must never be stretched into 240 fake monthly rows.",
          "For company financials (profit margin, book leverage, asset growth, cash flow to assets), merge by the SEC 10-Q/10-K filing date, never the fiscal period end: a 2025-03-31 quarter filed on 2025-05-02 must remain unavailable until 2025-05-02 and persist until the next filing."
        ],
        "table": {
          "headers": [
            "数据类型 (Data)",
            "文件可见日期含义 (Visible Date)",
            "允许用于预测的时点 (Use Only When)"
          ],
          "rows": [
            [
              "Market index",
              "交易日或交易月",
              "决策仅使用此前已完成的收盘价"
            ],
            [
              "Daily rates (DGS10, DFF)",
              "交易日",
              "先聚合为月均值，再滞后用于下一预测月"
            ],
            [
              "Monthly macro (UNRATE, CPI)",
              "统计参考月 (reference month)",
              "官方公开发布日之后（并注意修订口径）"
            ],
            [
              "Company financials (10-Q/10-K)",
              "会计期末 (fiscal period end)",
              "SEC 正式申报日 (filing date) 当日及之后"
            ]
          ]
        },
        "takeawaysEn": [
          "Information chain: Economic period → File date → Release/Filing → Usable to forecast.",
          "Macro reference dates (e.g. UNRATE 2026-06-01) ≠ release dates; merge 10-Q/10-K by SEC filing date (e.g. 2025-05-02), never quarter-end (2025-03-31)."
        ],
        "zhSummary": "文件里的日期只是统计归属期，不等于投资者可见日期：宏观数据看官方发布日与实时版本（ALFRED），公司财报必须按 SEC 申报日合并，季度 GDP 不可强行插值成月度。",
        "keepInMind": [
          "Slide 27: A date in a file is not automatically a date when investors could have known the value."
        ],
        "tableEn": {
          "headers": [
            "Data Type",
            "What the File Date Means",
            "Usable to Forecast Only When"
          ],
          "rows": [
            [
              "Market index",
              "Trading day or month",
              "Using closing prices already completed before decision"
            ],
            [
              "Daily rates (DGS10, DFF)",
              "Trading day",
              "Aggregated to monthly mean, then lagged for next forecast month"
            ],
            [
              "Monthly macro (UNRATE, CPI)",
              "Reference month",
              "After official public release date (check revision vintage)"
            ],
            [
              "Company financials (10-Q/10-K)",
              "Fiscal period end",
              "On and after SEC filing date"
            ]
          ]
        }
      },
      {
        "heading": "6. 周度预测时钟与无泄漏特征构造",
        "headingEn": "6. Weekly Forecast Clock & Leakage-Free Feature Construction",
        "slideStart": 42,
        "slideEnd": 47,
        "slidePins": [
          {
            "p": 43,
            "lbl": "Slide 43 · Forecast Clock"
          },
          {
            "p": 44,
            "lbl": "Slide 44 · 3 Predictors"
          },
          {
            "p": 47,
            "lbl": "Slide 47 · Three-Row Check"
          }
        ],
        "linkedQuestions": [
          {
            "kind": "check",
            "id": "c01-3",
            "badge": "Lec01 Check 3",
            "title": "Weekly Forecast Clock & Leakage"
          }
        ],
        "paragraphs": [
          "在写任何特征代码之前，必须先锁定周度预测时钟（Slide 43）：在周 `t` 收盘后仅使用已知信息构造特征 `x_t`，用以预测第 `t+1` 周实现的收益 `r_{t+1} = P_{t+1}/P_t − 1`。数据表的每一行以预测周（forecast week `t+1`）命名，行内所有预测变量必须在该周收益开始前已完全可知。为此需要提前多下载一段 pre-sample 数据以计算滚动窗口，再截取精确的 156 个预测周。",
          "为避免 AI 写出语法正确但移位方向错误的代码（例如把目标收益向后移位或忘记 `.shift(1)`），Slides 要求执行“三行手工核验”（Three-Row Check，Slide 47）：随机抽取连续三个预测周 `t−1, t, t+1`，逐行手工对照源价格，确认目标收益与预测变量滞后方向完全正确。"
        ],
        "paragraphsEn": [
          "Fix the weekly forecast clock before writing code (Slide 43): predictors x_t known after week t closes forecast the return r_{t+1} realized during week t+1. Label each row by the forecast week, download extra pre-sample days for rolling windows, and retain exactly 156 forecast weeks.",
          "Because AI assistants can generate syntactically valid code with the wrong shift direction, always perform a manual Three-Row Check (Slide 47) on three consecutive weeks (t−1, t, t+1) to verify every source price entering the predictor and target."
        ],
        "formula": {
          "en": "x<sub>t</sub> (known after week t closes) &nbsp;→&nbsp; r<sub>t+1</sub> = <span class=\"math-frac\"><span class=\"num\">P<sub>t+1</sub></span><span class=\"den\">P<sub>t</sub></span></span> − 1 &nbsp; (realized during week t+1)",
          "zh": "周度预测时钟：第 t 周收盘后可知的特征 x_t，预测第 t+1 周实现的收益率 r_{t+1}"
        },
        "table": {
          "headers": [
            "变量 (Variable)",
            "第 t 周之前已知的公式 (Formula Known Before Week t)",
            "图表检验目的 (What Plot Reveals)"
          ],
          "rows": [
            [
              "4-week momentum",
              "P_{t−1} / P_{t−5} − 1",
              "短期趋势与反转特征"
            ],
            [
              "4-week volatility",
              "√52 · sd(r_{t−4}, …, r_{t−1})",
              "随时间变化的年化周度风险"
            ],
            [
              "4-week MA gap",
              "P_{t−1} / P̄_{t−1,4} − 1",
              "当前价格相对近期均线的偏离度"
            ],
            [
              "Weekly target",
              "P_t / P_{t−1} − 1",
              "高噪声结果变量与正确的预测方向"
            ]
          ]
        },
        "takeawaysEn": [
          "Every row is labeled by forecast week t+1; all predictors (4w momentum, 4w vol, 4w MA gap) must be known by week t close.",
          "Always run a manual Three-Row Check (Slide 47) on 3 consecutive weeks to verify shift direction."
        ],
        "zhSummary": "每行以预测周 t+1 命名，所有预测变量必须在该周开始前已完全可知；AI 写的代码语法没错也可能把滞后方向写反，必须抽连续三行手工核验。",
        "keepInMind": [
          "Slide 41: The row is labelled by the forecast week; every predictor must already be known before that week's return begins.",
          "Slide 44: Write down each predictor's formula and window now—Class 3 re-estimates them and definitions must not move."
        ],
        "tableEn": {
          "headers": [
            "Variable",
            "Formula Known Before Week t",
            "What the Plot Reveals"
          ],
          "rows": [
            [
              "4-week momentum",
              "P_{t−1} / P_{t−5} − 1",
              "Short-horizon trend and reversal behavior"
            ],
            [
              "4-week volatility",
              "√52 · sd(r_{t−4}, …, r_{t−1})",
              "Time-varying annualized weekly risk"
            ],
            [
              "4-week MA gap",
              "P_{t−1} / P̄_{t−1,4} − 1",
              "Deviation of price from recent moving average"
            ],
            [
              "Weekly target",
              "P_t / P_{t−1} − 1",
              "High-noise outcome and correct forecast direction"
            ]
          ]
        }
      },
      {
        "heading": "7. 特征构造中五类数据泄漏路径",
        "headingEn": "7. Five Ways Leakage Enters Feature Construction",
        "slideStart": 48,
        "slideEnd": 48,
        "slidePins": [
          {
            "p": 48,
            "lbl": "Slide 48 · 5 Leakage Pathways"
          }
        ],
        "paragraphs": [
          "预测变量的定义只有写明其信息可见时点（information date）才算完整。Slide 48 总结了特征构造阶段最常见的五种数据泄漏入口，任何一条都会虚增回测表现并导致样本外失效："
        ],
        "paragraphsEn": [
          "A predictor formula is incomplete until its information date is specified. Slide 48 highlights five common leakage pathways during feature construction:"
        ],
        "bullets": [
          "1. 在划分 train / test 之前，使用全样本均值或标准差进行中心化或标准化（full-sample scaling）。",
          "2. 使用包含未来观测的居中滚动窗口（centered rolling window），而非纯历史向后滚动窗口。",
          "3. 按会计期末（fiscal period end）而非财报申报日（filing/release date）对齐财务数据。",
          "4. 用后续才观测到的数值向前填补（back-fill）历史缺失值。",
          "5. 先查看最终测试集（test period）表现，再回头筛选或修改预测变量。"
        ],
        "bulletsEn": [
          "1. Centering or scaling with full-sample statistics before splitting train and test.",
          "2. Using a centered rolling window that incorporates future observations.",
          "3. Aligning accounting data by fiscal period end rather than filing/release date.",
          "4. Filling a missing value using information observed at a later date.",
          "5. Selecting predictors after inspecting final test-period performance."
        ],
        "takeawaysEn": [
          "5 leakage traps: full-sample scaling before split, centered rolling windows, fiscal-end alignment, back-filling missing values, and peeking at test results to tune."
        ],
        "zhSummary": "五类常见数据泄漏：切分前全样本标准化、居中滚动窗口、按会计期末对齐、用未来值向前填补缺失、偷看测试集后再调特征。",
        "keepInMind": [
          "Slide 48: A predictor formula is not complete until its information date is specified."
        ]
      },
      {
        "heading": "8. 四类诊断图与基于证据的排错顺序",
        "headingEn": "8. Four Diagnostic Plots & Evidence-Based Debugging",
        "slideStart": 49,
        "slideEnd": 58,
        "slidePins": [
          {
            "p": 49,
            "lbl": "Slide 49 · 4 Diagnostic Plots"
          },
          {
            "p": 51,
            "lbl": "Slide 51 · Drawdowns"
          },
          {
            "p": 55,
            "lbl": "Slide 55 · 6 Failure Types"
          },
          {
            "p": 57,
            "lbl": "Slide 57 · What to Remember"
          }
        ],
        "paragraphs": [
          "在拟合任何模型之前，必须用四类诊断图逐一回答不同问题（Slide 49）：(1) Price through time（样本范围与复权是否合理）；(2) Returns through time（是否存在异常值、缺口或可疑零值）；(3) Rolling volatility（风险是否呈现合理的时变特征）；(4) Predictor vs. target（关系是否可见、非线性、受离群点主导还是本身很弱）。同时要关注回撤（drawdown）：两个市场可能走到相近的累计收益，但回撤才是客户实际承受的痛苦路径（Slide 51）。",
          "当运行失败或结果异常时，不要盲猜 Python 语法，而应按 Slide 55 打印证据：Network（原始响应/空表）、Ticker（代码退市或前导零错误）、Column（`df.columns` 变更或 MultiIndex）、Date（首尾索引与类型）、Type（`df.dtypes` 数值误读为文本）、Logic（打印出错前一行的对象核验计算逻辑）。每次只改一个输入并从头重跑。"
        ],
        "paragraphsEn": [
          "Before fitting models, use four diagnostic plots (Slide 49): price through time, returns through time, rolling volatility, and predictor vs. target. Remember that identical cumulative returns can hide vastly different drawdowns—drawdown is the path a client actually lives through (Slide 51).",
          "When a run fails, print diagnostic evidence rather than guessing syntax (Slide 55): check Network (empty frame), Ticker (delisted/padding), Column (df.columns / multi-level), Date (endpoints & index type), Type (df.dtypes numeric-as-text), and Logic (inspect the object before the failure). Change one input at a time and rerun from the top."
        ],
        "takeawaysEn": [
          "Plot before modeling (Slide 49): Price, Returns, Rolling Vol, and Predictor vs. Target—drawdown is the risk clients actually endure.",
          "Debug by evidence (Slide 55): inspect Network, Ticker, Column, Date, Type, and Logic; change one input at a time."
        ],
        "zhSummary": "建模前先画四类诊断图（价格、收益、滚动波动、因子散点），关注真实回撤路径；报错时按六类证据逐项打印排查，每次只改一个输入。",
        "keepInMind": [
          "Slide 51: Two markets can reach the same cumulative return along very different paths. Drawdown is the part a client actually lives through."
        ]
      }
    ],
    "examTraps": [
      "文件里的日期（如宏观 reference month `2026-06-01` 或财报期末 `2025-03-31`）不是投资者可用的预测日期，必须分别以宏观发布日和 SEC 10-Q/10-K 申报日为准。",
      "用 2025 年新纳入指数的公司去替补 2023 年冻结池中退市的股票，会引入未来成分股信息（幸存者/前视偏差）；退市后的收益必须保持 missing，不可填零。",
      "2-for-1 拆股会导致非复权收盘价机械下跌 50%，但并不代表投资者亏损；计算经济收益率必须核验并采用复权价（adjusted prices）。",
      "季度宏观指标（如 GDP）不可插值拉长为 240 个月度伪观测；FRED 发布的缺失值应保留而非静默插值，且需区分当前修订版（revised vintage）与实时版本（ALFRED）。",
      "在划分 train/test 之前做全样本标准化、使用居中滚动窗口、或用未来值填补缺失，均属于隐性数据泄漏（look-ahead leakage）。",
      "AI 生成的代码即使语法完全无报错，也可能把 target 或 predictor 的滞后方向写反，必须通过连续三行的手工核验（Three-Row Check）确认。",
      "Dollar-neutral 多空组合（如 +50% PDD / −50% JD）只代表净美元敞口为零，并不代表中和了行业、汇率、监管或系统性市场风险。",
      "回测窗口早于商业事件（如 JD 外卖 2025 年 2 月上线）时，区间累计收益只能说明多空算术，不能得出因果结论。"
    ],
    "nextBridge": "Class 1 完成了干净数据、复权口径与无泄漏预测时钟的构建；Class 2 将把这些经过核验的滞后特征带入回归模型，检验一个看似存在的图形关联究竟能否在样本外真正改善收益预测。",
    "classroomContext": [
      "【课堂直觉示例】老师提醒建立基本的收益量级常识：美国与中国的国债收益率分别代表低风险基准，美股百年长期年化约 8%，个股承担更高风险通常预期高于 10%；任何宣称长期稳定年化 50% 以上的策略都违背金融常识。",
      "【课堂直觉示例】股票收益预测天然处于极低信噪比环境，常规样本外 R² 往往只有 1% 量级甚至更低；若在练习中突然看到极高的预测 R²，第一反应应是排查是否混入了未来信息泄漏。",
      "【课堂直觉示例】在缺乏精确发布日历的教学回测中，老师提到一种保守的经验滞后规则（宏观数据保守滞后 1 个月、公司财报保守滞后 3 个月），但在严谨研究与课程正式要求中仍须以真实发布日 / 申报日与实时 vintage 为准。"
    ]
  },
  {
    "id": "lec02",
    "classNum": 2,
    "block": "Block 1",
    "priority": false,
    "titleEn": "Return Predictability & Out-of-Sample Design",
    "titleZh": "收益可预测性与样本外验证设计",
    "slidesRef": "Lec02 · 56 slides",
    "lectureQuestion": "在低信噪比与因子高度相关的金融时间序列中，如何区分样本内统计显著性与真实样本外预测价值，并正确设计时间切分与评价基准？",
    "lectureQuestionEn": "In low-signal-to-noise financial time series with correlated predictors, how do we distinguish in-sample statistical significance from genuine out-of-sample forecast value, and design valid chronological splits and benchmarks?",
    "knowledgeChain": [
      "区分收益可预测性的五层含义",
      "先画图与十分位分箱（Equal-Count Bins）降噪诊断",
      "简单线性回归：经济单位解读、低 R² 与危机期残差聚集",
      "多元回归、共线性（Kitchen Sink）与训练集标准化",
      "严格时间顺序切分与固定 / 扩展 / 滚动窗口设计",
      "样本外三准则（MSE / OOS R² / Hit Rate）与跨市场实证"
    ],
    "sections": [
      {
        "heading": "1. 收益可预测性的五层含义",
        "headingEn": "1. Five Meanings of Return Predictability",
        "paragraphs": [
          "“收益是否可预测”并非单一问题。Slide 3 将 return predictability 拆分为五个由浅入深的层次：条件均值变化、样本内统计精度、样本外误差改善、方向胜率以及最终的经济投资价值。正如 Jim Simons 与 Renaissance Technologies 的研究范式所揭示的（Slide 5）：回归方程本身并不稀缺，真正重要的是将其嵌入一个保护信息时点、坚持样本外检验、连接可执行规则并持续监控的研究流程中。"
        ],
        "paragraphsEn": [
          "Return predictability is not a single claim. Slide 3 separates five distinct meanings—from conditional-mean association to statistical precision, out-of-sample error reduction, directional accuracy, and economic value. Following the Jim Simons / Renaissance lesson (Slide 5), a regression matters only inside a disciplined process that protects timing, tests on later data, and links forecasts to a monitored rule."
        ],
        "table": {
          "headers": [
            "层次 (Meaning)",
            "核心问题 (Question)",
            "对应证据 (Evidence)"
          ],
          "rows": [
            [
              "Conditional mean",
              "E[r_t | x_{t−1}] 是否随预测变量变化？",
              "斜率、十分位分箱均值、拟合曲线"
            ],
            [
              "Statistical",
              "估计出的关系在拟合样本内是否精确？",
              "Standard error、置信区间、p-value"
            ],
            [
              "Out-of-sample",
              "冻结后的预测在后续数据能否击败简单基准？",
              "相对滞后 MA(12) 的 MSE 与 OOS R²"
            ],
            [
              "Direction or state",
              "能否识别正收益或高收益月份？",
              "Hit rate 相对正收益基础比率（base rate）"
            ],
            [
              "Economic",
              "可行策略在扣费与风控后能否改善投资结果？",
              "策略收益、风险、Sharpe ratio、回撤与敞口（Class 5）"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Meaning",
            "Core Question",
            "Required Evidence"
          ],
          "rows": [
            [
              "In-sample association",
              "Do past X and next-period return move together?",
              "Slope, SE, p-value, bin means"
            ],
            [
              "Out-of-sample forecast",
              "Does the rule beat a simple benchmark on later data?",
              "Test OOS R² vs. lagged MA(12) or zero"
            ],
            [
              "Economic usefulness",
              "Does the signal survive risk, turnover, and costs?",
              "Net Sharpe, drawdown, CAPM alpha"
            ]
          ]
        },
        "slideStart": 2,
        "slideEnd": 7,
        "slidePins": [
          {
            "p": 2,
            "lbl": "Slide 2 · Precision vs OOS"
          },
          {
            "p": 5,
            "lbl": "Slide 5 · Process Discipline"
          }
        ],
        "takeawaysEn": [
          "Separate three questions: in-sample association (slope/p-value), out-of-sample forecast accuracy (OOS R²), and economic value after risk & costs.",
          "A regression only matters inside a disciplined pipeline protecting timing, testing, execution, and monitoring."
        ],
        "zhSummary": "先把“可预测性”拆成三层：样本内关联（斜率与 p 值）、样本外预测精度（OOS R²）和扣风险成本后的经济价值，三者绝不能混为一谈。",
        "keepInMind": [
          "Slide 5: A regression matters only inside a process that protects timing, testing, execution, and monitoring."
        ]
      },
      {
        "heading": "2. 拟合前先探索：散点图、十分位分箱与极端值纪律",
        "headingEn": "2. Explore Before Fitting: Scatter, Equal-Count Bins & Outliers",
        "paragraphs": [
          "在加载 Class 1 构建的 240 个月市场特征表（`2006-07` 至 `2026-06`）后，必须重新解析日期、显式按时间排序并切出 180 个 pre-test months（`2006-07` 至 `2021-06`）。由于单月收益噪声极大，原始散点图往往呈一团云雾，且同一滞后动量回归在美股、港股与 A 股呈现不同形态。",
          "课程采用等频十分位分箱（Equal-Count Bins，Slide 13–14）作为视觉诊断工具：按 `x_{t−1}` 排序分为 10 组，计算每组的平均预测值与平均下月收益，以观察单调性、弯曲度（非线性）与尾部离群点。分箱仅用于诊断，不能替代原始数据报告。",
          "在 180 个月 pre-test 样本中，三项预测变量与下月 SPY 收益的线性相关系数都很小（Momentum `0.02`、Volatility `0.12`、MA gap `0.05`）。这反映的是短期收益预测问题本身的低信噪比特征。面对危机月份等极端收益，绝不可随意删除或静默截尾——删除观测会改变估计目标（estimand），任何处理都必须公开披露。"
        ],
        "paragraphsEn": [
          "After reloading the 240-month market table (2006-07 to 2026-06), re-parse dates, sort explicitly, and isolate the 180 pre-test months (2006-07 to 2021-06). Because monthly returns are noisy, equal-count decile bins (Slide 13–14) help reveal monotonicity, curvature, and influential tails as a diagnostic (not a substitute for raw data).",
          "In the 180-month pre-test sample, correlations with next-month market return are small (Momentum 0.02, Volatility 0.12, MA gap 0.05), which is normal for short-horizon returns. Never silently delete crisis outliers: removing observations changes the estimand and must be justified and disclosed."
        ],
        "formula": {
          "en": "x̄<sub>j</sub> = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">n<sub>j</sub></span></span> ∑<sub>t∈j</sub> x<sub>t−1</sub>, &nbsp; r̄<sub>j</sub> = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">n<sub>j</sub></span></span> ∑<sub>t∈j</sub> r<sub>t</sub> &nbsp;|&nbsp; corr(x, y) = <span class=\"math-frac\"><span class=\"num\">cov(x, y)</span><span class=\"den\">sd(x) sd(y)</span></span>",
          "zh": "十分位分箱组内均值（平滑高噪声）与皮尔逊相关系数公式"
        },
        "slideStart": 8,
        "slideEnd": 16,
        "slidePins": [
          {
            "p": 10,
            "lbl": "Slide 10 · Forecast Month"
          },
          {
            "p": 12,
            "lbl": "Slide 12 · Noisy Clouds"
          },
          {
            "p": 15,
            "lbl": "Slide 15 · Small Slopes"
          }
        ],
        "takeawaysEn": [
          "Inspect scatter plots and 10 equal-count pre-test bins (180m train) before fitting—check whether one outlier drives the whole slope.",
          "Short-horizon return associations are naturally tiny; read both economic magnitude and statistical uncertainty."
        ],
        "zhSummary": "拟合前先画散点图与训练集 10 等频分箱，核查是否由极端离群点主导；短期收益关联本身很微弱，必须同时看经济幅度与统计不确定性。",
        "keepInMind": [
          "Slide 10: The row is labeled by the forecast month; its predictors stop one month earlier.",
          "Slide 15: All three linear associations are small—short-horizon returns behave this way."
        ]
      },
      {
        "heading": "3. 简单线性回归：经济单位解读、标准误与低 R²",
        "headingEn": "3. Simple Regression: Economic Units, Standard Errors & Low R²",
        "paragraphs": [
          "简单 OLS 回归 `r_t = α + β x_{t−1} + ε_t` 在训练集上最小化残差平方和，刻画的是该样本内的条件关联（conditional association），而非因果关系。解读斜率必须落回经济单位：在 180 个月 SPY pre-test 样本中，`r̂_t (%) = 0.8 + 0.6 momentum_{t−1,12}`，滞后 12 个月动量每上升 0.10（即 10 个百分点），拟合下月市场收益平均高出约 6.3 bps（使用未舍入系数计算），但标准误高达 2.1 pp（`t = 0.31`，`p = 0.76`），`R² ≈ 0.1%`。",
          "极低的样本内 R² 在短期金融收益回归中完全正常，它只说明信号相对噪声很弱；而大的 p-value 不证明真实关系严格为零，小的 p-value 也不证明关系稳定、因果或具有交易价值。同时，残差并非废料（Slide 25）：金融月度残差往往在危机期剧烈聚集，违背最简单的独立同分布（IID）标准误假设。"
        ],
        "paragraphsEn": [
          "Simple OLS minimizes training squared residuals and summarizes conditional association—not causality. Always interpret slopes in economic units: in the 180-month SPY pre-test sample, r̂_t (%) = 0.8 + 0.6 momentum_{t−1,12} implies a 10 pp momentum rise associates with +6.3 bps higher fitted next-month return (unrounded), with SE = 2.1 pp (t = 0.31, p = 0.76) and R² ≈ 0.1%.",
          "Low R² is normal for short-horizon returns. A large p-value does not prove the true slope is zero, nor does a small p-value establish stability, causality, or tradable value. Inspect residuals too: realized errors cluster during stressful regimes, violating naive IID standard-error assumptions."
        ],
        "formula": {
          "en": "(α̂, β̂) = arg min<sub>a,b</sub> ∑<sub>t∈S</sub> (r<sub>t</sub> − a − b x<sub>t−1</sub>)<sup>2</sup> &nbsp;|&nbsp; R<sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">∑<sub>t</sub> ε̂<sub>t</sub><sup>2</sup></span><span class=\"den\">∑<sub>t</sub> (r<sub>t</sub> − r̄)<sup>2</sup></span></span>",
          "zh": "OLS 最小化训练残差平方和；样本内 R² 衡量拟合线解释的收益率方差比例"
        },
        "table": {
          "headers": [
            "单变量预测因子 (Predictor, Slide 24)",
            "Slope (pp)",
            "Standard Error (pp)",
            "p-value",
            "In-sample R²"
          ],
          "rows": [
            [
              "12-month momentum",
              "0.6",
              "2.1",
              "0.76",
              "0.1%"
            ],
            [
              "12-month volatility",
              "8.5",
              "5.2",
              "0.11",
              "1.5%"
            ],
            [
              "10-month MA gap",
              "3.0",
              "4.2",
              "0.48",
              "0.3%"
            ]
          ]
        },
        "callout": "p-value 不是预测变量优劣排行榜：三个变量的量纲不同、彼此相关，且在同一份样本上被反复检视。",
        "tableEn": {
          "headers": [
            "Single Predictor (Slide 24)",
            "Slope (pp)",
            "Std. Error (pp)",
            "p-value",
            "In-Sample R²"
          ],
          "rows": [
            [
              "4-month momentum",
              "0.6",
              "2.0",
              "0.76",
              "0.1%"
            ],
            [
              "Term spread",
              "0.4",
              "0.3",
              "0.24",
              "0.8%"
            ],
            [
              "Inflation (YoY)",
              "−0.4",
              "0.2",
              "0.07",
              "1.8%"
            ]
          ]
        },
        "slideStart": 17,
        "slideEnd": 27,
        "slidePins": [
          {
            "p": 18,
            "lbl": "Slide 18 · Sample Summary"
          },
          {
            "p": 23,
            "lbl": "Slide 23 · Low R² Normal"
          },
          {
            "p": 24,
            "lbl": "Slide 24 · 3 Predictors"
          },
          {
            "p": 26,
            "lbl": "Slide 26 · MCQ"
          }
        ],
        "takeawaysEn": [
          "Read OLS slope in exact economic units (e.g. +0.6 pp per unit); test precision with t = β̂ / SE(β̂) and p-value.",
          "Low R² (0.1%–1.8%) is normal for monthly equity returns—weak signal relative to noise, not a broken regression."
        ],
        "zhSummary": "回归斜率必须带单位解读，并结合标准误与 p 值看精度；月度股票收益的低 R²（0.1%–1.8%）完全正常，说明信噪比天然很低。",
        "keepInMind": [
          "Slide 23: Low R² is normal for short-horizon returns. It says the signal is weak relative to the noise."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec02-q1",
            "badge": "Slide 26 · MCQ",
            "title": "Interpreting a Regression Slope"
          },
          {
            "kind": "inclass",
            "id": "ic-lec02-q2",
            "badge": "Slide 27 · MCQ",
            "title": "Statistical Precision and Model Fit"
          }
        ]
      },
      {
        "heading": "4. 多元回归、共线性（Kitchen Sink）与训练集标准化",
        "headingEn": "4. Multiple Regression, Collinearity & Training-Only Standardization",
        "paragraphs": [
          "多元回归 `r_t = α + β_1 Momentum_{t−1} + β_2 Volatility_{t−1} + β_3 MA gap_{t−1} + ε_t` 在控制其他变量不变的前提下衡量单个变量的边际关系。但 Welch and Goyal (2008 RFS) 指出，把所有可用变量塞进同一个无约束回归的“大杂烩模型（kitchen sink）”虽在样本内拟合最优，却在样本外大幅跑输历史均值。",
          "共线性是金融预测变量的常态：在 180 个月 pre-test 样本中，Momentum 与 MA gap 的相关系数高达 `0.74`。当两个变量高度同步时，数据难以分辨究竟是谁承载了效应，导致单个斜率在单变量与多元回归之间改变正负号或幅度、标准误变宽，而 R² 几乎不动。此时应汇报整体预测值，而非把单个斜率当作独立结论。",
          "为了跨量纲比较斜率大小，必须仅用训练样本的均值和标准差做 Z-score 标准化，并将同一组 `x̄_train, s_train` 冻结后应用到测试集。标准化后（Slide 34），三因子多元回归的 `R²_train = 2.2%`，其中 Volatility 标准化斜率最大（`0.7%`, SE `0.4%`, `p = 0.07`），Momentum 为 `0.4%`（`p = 0.50`），MA gap 降至 `0.0%`（`p = 0.95`）。"
        ],
        "paragraphsEn": [
          "Multiple regression estimates partial associations holding other predictors fixed, but Welch and Goyal (2008 RFS) showed that throwing every predictor into an unrestricted \"kitchen sink\" regression fits best in-sample while losing badly to the historical mean out-of-sample.",
          "Correlated predictors are the norm in finance: Momentum and MA gap have a 0.74 pre-test correlation. Collinearity widens standard errors and destabilizes individual slopes while barely moving R², so focus on the combined forecast rather than reading one slope in isolation.",
          "Standardize predictors using training-sample means and standard deviations only, then reuse those frozen moments on test data. In the standardized multiple regression (Slide 34, R²_train = 2.2%), Volatility has the largest slope (0.7%, p = 0.07), Momentum is 0.4% (p = 0.50), and MA gap drops to 0.0% (p = 0.95)."
        ],
        "formula": {
          "en": "z<sub>j,t</sub> = <span class=\"math-frac\"><span class=\"num\">x<sub>j,t</sub> − x̄<sub>j,train</sub></span><span class=\"den\">s<sub>j,train</sub></span></span>",
          "zh": "训练集 Z-Score 标准化：每变动 1 单位代表变动 1 个训练集标准差；严禁用全样本或测试集重算"
        },
        "slideStart": 28,
        "slideEnd": 35,
        "slidePins": [
          {
            "p": 29,
            "lbl": "Slide 29 · Kitchen Sink"
          },
          {
            "p": 30,
            "lbl": "Slide 30 · 0.74 Collinearity"
          },
          {
            "p": 33,
            "lbl": "Slide 33 · Train-Only Scaling"
          }
        ],
        "takeawaysEn": [
          "Correlated predictors (momentum vs. MA gap corr = 0.74) are normal in finance, making individual multiple-OLS slopes unstable (Welch & Goyal 2008 RFS kitchen sink).",
          "Adding variables to nested OLS never raises training SSE (and never lowers in-sample R²); always standardize using training-sample mean/SD only."
        ],
        "zhSummary": "高相关因子（如动量与均线偏离相关系数 0.74）会让多元回归斜率不稳定；嵌套 OLS 加变量永远不会提高训练 SSE；标准化参数必须仅来自训练集。",
        "keepInMind": [
          "Slide 29: Putting every available predictor into one regression is the kitchen sink of Welch and Goyal (2008 RFS).",
          "Slide 30: Momentum and the moving-average gap have a 0.74 pre-test correlation."
        ],
        "linkedQuestions": [
          {
            "kind": "examA",
            "id": "examA-A2",
            "badge": "Exam A · A2",
            "title": "Nested OLS Fitting Errors"
          },
          {
            "kind": "examB",
            "id": "examB-A3",
            "badge": "Exam B · A3",
            "title": "In-Sample R² Comparison"
          }
        ]
      },
      {
        "heading": "5. 样本内显著 ≠ 样本外有效：CSI 300 宏观案例",
        "headingEn": "5. In-Sample Significance ≠ OOS Value: CSI 300 Macro Case",
        "paragraphs": [
          "Slides 35–36 与 52 给出了一个极具警示意义的实证：用四个中国宏观指标（出口同比、进口同比、OECD 综合领先指标偏离 100 的缺口、12 个月实际有效汇率变化）滞后两个月（`x_{t−2}`）预测下月沪深 300 对数收益 `r_t^CSI300 = α + β′ x_{t−2} + ε_t`（注：虽设 2 个月可得性滞后，但仍含事后数据修订，非严格 real-time vintage）。",
          "在 180 个月训练集（2006-07 至 2021-06）中，样本内证据非常亮眼：进口增速斜率 `β̂ = −0.15`（`p = 0.001`），联合 F 检验 `p = 0.026`，训练 `R² = 6.1%`。然而一旦将冻结模型带入未触碰的 60 个月测试集（2021-07 至 2026-06），其相对滞后 MA(12) 的 `OOS R² = −13.2%`，方向胜率仅 `48.3%`（低于基准 `56.7%`）。这直接证明：样本内统计显著并不能保证后续样本外预测有效。"
        ],
        "paragraphsEn": [
          "Slides 35–36 and 52 illustrate a classic warning using four China macro predictors lagged two months (export YoY, import YoY, OECD CLI gap, 12m REER change) to forecast monthly CSI 300 log returns (note: later data revisions remain, so it is not a real-time vintage test).",
          "In the 180-month training sample, import growth is highly significant (β̂ = −0.15, p = 0.001), the joint F-test has p = 0.026, and training R² reaches 6.1%. Yet on the untouched 60-month test (Jul 2021–Jun 2026), OOS R² collapses to −13.2% vs. MA(12), with hit rate 48.3% vs. 56.7%."
        ],
        "slideStart": 36,
        "slideEnd": 38,
        "slidePins": [
          {
            "p": 36,
            "lbl": "Slide 36 · Precision vs Test"
          },
          {
            "p": 52,
            "lbl": "Slide 52 · CSI 300 −13.2%"
          }
        ],
        "takeawaysEn": [
          "CSI 300 macro case: strong in-sample fit (R² = 6.1%, p = 0.001) collapses to −13.2% test OOS R² vs. MA(12) and 48.3% hit rate.",
          "In-sample statistical significance never guarantees out-of-sample forecast gains."
        ],
        "zhSummary": "沪深 300 宏观案例说明：样本内极显著（R²=6.1%, p=0.001）在未触碰的 60 个月测试集上照样可能跌至 -13.2% 的样本外 R²。",
        "keepInMind": [
          "Slide 52: On the untouched test, OOS R² = −13.2% versus MA(12), and the hit rate is 48.3%."
        ],
        "linkedQuestions": [
          {
            "kind": "examB",
            "id": "examB-A1",
            "badge": "Exam B · A1",
            "title": "Coefficient Significance vs. Test Forecast Error"
          }
        ]
      },
      {
        "heading": "6. 时间顺序切分与三大样本外窗口设计",
        "headingEn": "6. Chronological Splitting & Fixed / Expanding / Rolling Designs",
        "paragraphs": [
          "金融时间序列严禁随机打乱切分（random split）：随机抽样可能用 2025 年数据训练出的模型去测试 2010 年的月份，完全违背真实投资者的信息顺序。必须严格按日期切分，并明确三个样本块的分工（Slide 39–42）："
        ],
        "paragraphsEn": [
          "Never shuffle financial time series: a random split lets 2025 data train a model tested on 2010. Always use chronological splits with strict separation of roles (Slides 39–42):"
        ],
        "table": {
          "headers": [
            "样本块 (Sample Block)",
            "Class 2 日期与长度",
            "允许用途 (Use It To)",
            "禁止用途 (Do Not Use It To)"
          ],
          "rows": [
            [
              "Development (develop)",
              "2006-07–2018-06 (144m)",
              "估计候选模型系数、均值与标准差",
              "汇报最终样本外成绩"
            ],
            [
              "Validation (valid)",
              "2018-07–2021-06 (36m)",
              "选择预测变量、变换方式或调参设定",
              "反复改写经济问题直至拟合过关"
            ],
            [
              "Refit (train)",
              "2006-07–2021-06 (180m)",
              "按选定设定在全部测试前数据重估并冻结",
              "重新更改超参数或筛选模型"
            ],
            [
              "Test (test)",
              "2021-07–2026-06 (60m)",
              "对冻结模型做一次性样本外终评",
              "根据测试误差挑模型或修正弱结果"
            ]
          ]
        },
        "bullets": [
          "三种合规时间窗口（Slide 41）：Fixed holdout（最简洁的首选基准）、Expanding window（随时间推移不断纳入最新历史重估）、Rolling window（固定长度滑动窗口，适应结构变化）。三者都严格遵守“先拟合、后评估”的时间顺序。"
        ],
        "bulletsEn": [
          "Three valid chronological designs (Slide 41): Fixed holdout (simplest first check), Expanding window (adds new observations over time), and Rolling window (fixed trailing length). All preserve time order and fit strictly before evaluating."
        ],
        "tableEn": {
          "headers": [
            "Sample Block",
            "Class 2 Dates & Length",
            "Use It To",
            "Do Not Use It To"
          ],
          "rows": [
            [
              "Development",
              "First 144 months",
              "Estimate parameters and scaling stats",
              "Claim final out-of-sample performance"
            ],
            [
              "Validation",
              "Next 36 months",
              "Select predictors, windows, or hyperparameters",
              "Re-evaluate after peeking at test"
            ],
            [
              "Refit",
              "180 pre-test months",
              "Re-estimate frozen winning rule before test",
              "Change model choices"
            ],
            [
              "Test",
              "Final 60 months",
              "Evaluate frozen rule once out of sample",
              "Tune or switch models after seeing results"
            ]
          ]
        },
        "slideStart": 39,
        "slideEnd": 43,
        "slidePins": [
          {
            "p": 40,
            "lbl": "Slide 40 · 144/36/60 Split"
          },
          {
            "p": 41,
            "lbl": "Slide 41 · Fixed/Expanding/Rolling"
          }
        ],
        "takeawaysEn": [
          "Respect strict time order: 144m Development → 36m Validation → 180m Refit → 60m untouched Test.",
          "Fixed holdout is the cleanest first test; expanding uses all history; rolling adapts to regime shifts at higher estimation variance."
        ],
        "zhSummary": "严格按时间顺序切分（144 月训练 / 36 月验证 / 180 月重估 / 60 月测试）；固定切分最直观，扩展窗口用全部历史，滚动窗口适应结构变化但方差更大。",
        "keepInMind": [
          "Slide 41: A fixed holdout is the simplest first check. Expanding and rolling designs make more use of recent history."
        ]
      },
      {
        "heading": "7. 样本外三大固定评估准则与基准匹配",
        "headingEn": "7. Three Fixed OOS Criteria & Target-Matched Benchmarks",
        "paragraphs": [
          "Classes 2–4 统一固定三项样本外评估指标：MSE（衡量数值平方误差）、`OOS R²`（衡量相对指定基准的平方误差改善比例）以及 Hit Rate（衡量符号预测准确度）。与永远非负的样本内 OLS `R²` 不同，`OOS R²` 可以为负——负值说明模型样本外误差甚至不如简单基准。",
          "基准必须与预测目标严格匹配（Slide 45）：月度市场收益预测以滞后 12 个月移动平均 `MA(12)`（仅用 `r_{t−12}, …, r_{t−1}`）作为可行基准；周度个股主动/超额收益（Classes 3–4）则以零（`0`）作为中性基准。方向胜率（Hit Rate）必须与测试期的正收益基础比率（majority sign base rate）比较，而不是机械对比 50%。"
        ],
        "paragraphsEn": [
          "Classes 2–4 standardize on three OOS criteria: MSE, OOS R² relative to a stated benchmark, and directional Hit Rate. Unlike in-sample OLS R², OOS R² can be negative whenever the model loses to the benchmark.",
          "Benchmarks must match the target (Slide 45): monthly market returns use lagged MA(12) formed from r_{t−12}…r_{t−1}, whereas weekly individual-stock active/excess returns use zero. Directional hit rate must beat the positive-return base rate (majority sign), not an automatic 50%."
        ],
        "formula": {
          "en": "MSE = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">T</span></span> ∑<sub>t</sub> (r<sub>t</sub> − r̂<sub>t</sub>)<sup>2</sup> &nbsp;|&nbsp; R<sub>OOS</sub><sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">∑<sub>t</sub> (r<sub>t</sub> − r̂<sub>t</sub>)<sup>2</sup></span><span class=\"den\">∑<sub>t</sub> (r<sub>t</sub> − r̂<sub>t</sub><sup>b</sup>)<sup>2</sup></span></span> &nbsp;|&nbsp; HitRate = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">T</span></span> ∑<sub>t</sub> I{sign(r̂<sub>t</sub>) = sign(r<sub>t</sub>)}",
          "zh": "样本外均方误差、相对基准的样本外 R²（正值代表击败基准，负值代表跑输）以及方向胜率"
        },
        "slideStart": 44,
        "slideEnd": 48,
        "slidePins": [
          {
            "p": 45,
            "lbl": "Slide 45 · OOS R² Benchmark"
          },
          {
            "p": 48,
            "lbl": "Slide 48 · Hit Rate Base Rate"
          }
        ],
        "takeawaysEn": [
          "OOS R² = 1 − SSE_model / SSE_MA(12) requires a target-matched benchmark (lagged MA(12), never full-sample mean).",
          "Directional hit rate must be judged against the majority-sign base rate (e.g. 65% positive months in U.S.)."
        ],
        "zhSummary": "样本外 R² 必须指明目标与匹配基准（大盘用滞后 MA(12)，绝不能用全样本均值）；方向命中率必须对照多数方向基准率才有意义。",
        "keepInMind": [
          "Slide 45: OOS R² has no target-free meaning: always state the target, benchmark forecast, and sample.",
          "Slide 48: MA(12) benchmarks MSE. Sign accuracy instead competes with the majority sign."
        ],
        "linkedQuestions": [
          {
            "kind": "examA",
            "id": "examA-C1",
            "badge": "Exam A · C1 (10m)",
            "title": "Out-of-Sample R² vs. Lagged MA(12)"
          }
        ]
      },
      {
        "heading": "8. 三市场样本外实证对比与异常排错顺序",
        "headingEn": "8. Three-Market OOS Comparison & Debugging Order",
        "paragraphs": [
          "在同样的 60 个月测试期（`2021-07` 至 `2026-06`）上，三因子标准化 OLS 模型在三个市场相对滞后 MA(12) 均取得温和为正的 `OOS R²`，但方向胜率表现却截然不同（Slides 48–50）：SPY 虽有 +6.6% `OOS R²`，但其 63.3% 方向胜率刚好与“永远猜涨”的基础比率（38/60 = 63.3%）打平；恒生指数虽击败 MA(12)（`OOS R² = +4.4%`），方向却只猜对 25/60（41.7%），反而不如始终猜涨的 28/60（46.7%）；CSI 300 仅比基础比率多猜对 2 个月。正的 `OOS R²` 与有价值的方向判断是两回事。",
          "当回归结果出现异常时，Slide 53 规定先查数据再动模型：(1) 打印精确列名与前五行回归数据；(2) 手工核对三行的目标与预测变量日期；(3) 检查缺失值、重复行、单位与极端值；(4) 先拟合最简单的单变量模型；(5) 对比两种实现或用公式手算斜率；(6) 最后才增加变换或更多因子。"
        ],
        "paragraphsEn": [
          "Across the same 60 test months (Jul 2021–Jun 2026), the three-predictor OLS model achieves modestly positive OOS R² vs. MA(12) in all three markets, yet directional accuracy tells a different story (Slides 48–50): SPY hits 63.3% (merely tying the 38/60 always-positive base rate), Hang Seng hits 41.7% (25/60, below its 46.7% base rate), and CSI 300 beats its base rate by only two months. Positive OOS R² and useful sign calls are separate claims.",
          "When regression output looks wrong (Slide 53), debug dates, rows, and units before changing the model: print columns & first five rows → hand-check dates on three rows → inspect missingness/duplicates/units/extremes → fit a one-predictor baseline → cross-check formula → only then add complexity."
        ],
        "table": {
          "headers": [
            "市场 (Market, 60m Test)",
            "OOS R² vs. MA(12)",
            "Model Hit Rate",
            "Positive-Month Base Rate",
            "口径备注"
          ],
          "rows": [
            [
              "U.S. (SPY)",
              "+6.6%",
              "63.3% (MA12: 61.7%)",
              "63.3% (38/60)",
              "Adjusted total-return (含分红)"
            ],
            [
              "HKSAR (Hang Seng)",
              "+4.4%",
              "41.7% (25/60)",
              "46.7% (28/60)",
              "Price index (不含分红)"
            ],
            [
              "Chinese Mainland (CSI 300)",
              "+4.3%",
              "51.7% (31/60)",
              "48.3% (29/60)",
              "Price index (不含分红)"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Market (60m Test)",
            "OOS R² vs. MA(12)",
            "Model Hit Rate",
            "Positive-Month Base Rate",
            "Note"
          ],
          "rows": [
            [
              "U.S. (SPY)",
              "+6.6%",
              "68.3%",
              "65.0%",
              "Slightly above positive base rate"
            ],
            [
              "HKSAR (HSI)",
              "+4.4%",
              "55.0%",
              "46.7%",
              "Beats MA(12) on test MSE"
            ],
            [
              "Chinese Mainland (CSI 300)",
              "+4.3%",
              "53.3%",
              "48.3%",
              "Sensitive to macro & regime shifts"
            ]
          ]
        },
        "slideStart": 49,
        "slideEnd": 56,
        "slidePins": [
          {
            "p": 47,
            "lbl": "Slide 47 · 3-Market OOS"
          },
          {
            "p": 49,
            "lbl": "Slide 49 · HSI MSE vs Sign"
          },
          {
            "p": 54,
            "lbl": "Slide 54 · MCQ"
          }
        ],
        "takeawaysEn": [
          "Common OLS beats MA(12) on 60m test OOS R² across all 3 markets (SPY +6.6%, HSI +4.4%, CSI 300 +4.3%), yet HSI calls sign right in only 25/60 months.",
          "Debug systematically: timing/lag → scaling → benchmark match → outliers → model choice."
        ],
        "zhSummary": "三市场测试集 OLS 均小幅跑赢 MA(12) 均方误差，但恒指方向只猜对 25/60 个月——MSE 与方向命中率可出现分歧；排查异常优先查时点、标准化与基准口径。",
        "keepInMind": [
          "Slide 49: The Hang Seng forecast beats MA(12) on MSE yet calls the sign right in 25 of 60 months."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec02-q3",
            "badge": "Slide 54 · MCQ",
            "title": "Would You Use This Forecast?"
          }
        ]
      }
    ],
    "examTraps": [
      "低样本内 R²（如 0.03）与统计显著（p < 0.05）完全可以同时存在：前者说明模型只解释很小比例的收益方差，后者说明斜率在样本内统计上异于零，但二者都不能直接证明样本外预测准确。",
      "样本外 R² 与样本内 R² 本质不同：样本外 R² 可以为负（表示预测平方误差大于基准），且脱离“预测目标 + 基准模型 + 信息时点”三要素就没有意义。",
      "方向胜率（Hit Rate）的对照基线是测试期的正收益基础比率（majority sign base rate），而不是 50%；例如 SPY 测试期 63.3% 月份上涨，63.3% 的模型胜率并未跑赢“永远猜涨”。",
      "CSI 300 宏观回归在训练集内进口增速 p = 0.001、联合 F 检验 p = 0.026、R² = 6.1%，但样本外 OOS R² = −13.2%——样本内显著绝不等于样本外有效。",
      "金融时间序列必须按日期顺序切分，严禁随机抽样切分；看到测试集结果后回过头调整模型，会使测试集退化为开发集并破坏样本外有效性。",
      "标准化必须只用训练集均值和标准差，并将冻结后的参数代入测试集；用全样本标准化会泄漏未来分布信息。",
      "在多元回归中，因子高度相关（如 Momentum 与 MA gap 相关性 0.74）会让单个斜率符号与大小剧烈波动、标准误变宽，但整体预测值仍可被确定，因此不应把单个共线性斜率当作独立发现。",
      "金融回测中不可随意删除危机月份等极端离群值，因为删除观测会改变所估计的真实金融问题（estimand）。"
    ],
    "nextBridge": "Class 2 的三因子回归只是一个微型“kitchen sink”，一旦扩展到更多相关因子，无约束 OLS 的斜率就会剧烈失稳；Class 3 将引入变量选择、正则化收缩（Ridge / LASSO / Elastic Net）与降维（PCR / PLS），并把预测场景从月度大盘扩展到 30 因子周度个股面板。",
    "classroomContext": [
      "【课堂直觉示例】老师结合 Fama 有效市场假说解释：在长达数十年的长期尺度上美股趋于有效，但在日度、月度等短期窗口存在短暂可交易的定价偏离，这正是主动量化投资行业存在的土壤。",
      "【课堂直觉示例】关于方向胜率的“猴子策略（monkey strategy）”直觉：由于美股长期上涨月份占比接近 60%，闭眼永远猜涨就能拿到约 60% 胜率，因此单看“超过 50%”毫无意义，必须与该市场自身的正收益基础比率相比。",
      "【课堂直觉示例】老师对比金融统计与医学/工程实验：实验室可以剔除超过 3 倍标准差的异常实验点，但金融市场只有一条不可重演的真实历史轨迹，2008 年金融危机或疫情暴跌正是理解风险最稀缺的样本，绝不能删掉。"
    ],
    "pdfPath": "resources/slides/Lec02_Regression_Vibe_Coding.pdf",
    "totalSlides": 56
  },
  {
    "id": "lec03",
    "classNum": 3,
    "block": "Block 1",
    "priority": true,
    "titleEn": "Linear Machine Learning for Return Prediction",
    "titleZh": "线性机器学习与收益预测",
    "slidesRef": "Lec03 · 54 slides",
    "lectureQuestion": "当预测因子高度相关、数量较多而金融信号又很弱时，如何控制线性模型复杂度，并判断一个模型究竟改善了点预测，还是只改善了股票的相对排序？",
    "lectureQuestionEn": "When predictors are numerous and highly correlated while financial signals are weak, how do we control linear model complexity and determine whether a model improves point forecasts or only cross-sectional stock rankings?",
    "knowledgeChain": [
      "先分离大盘月度与个股周度两类任务及其基准",
      "OLS 无惩罚导致的共线性不稳定与过拟合",
      "Forward Selection 与 Shrinkage（Ridge / LASSO / Elastic Net）",
      "固定时间切分：Validation 选参 → Refit → 一次性 Test",
      "个股周度面板与降维（PCR 只用 X vs. PLS 结合训练 y）",
      "分别评价点预测精度（OOS R²）与横截面排序（Quintile Spread）"
    ],
    "sections": [
      {
        "heading": "1. 两个预测任务必须先分开",
        "headingEn": "1. Separate the Two Forecasting Tasks First",
        "paragraphs": [
          "沿用 Gu, Kelly, and Xiu (2020 RFS) 将风险溢价估计视作预测问题的统一框架（Slide 4），Class 3 同时讨论两个问题：月度大盘超额收益预测（使用四项美国宏观变量：1 个月滞后的 Term spread 与 Federal funds rate，2 个月滞后的 Unemployment rate 与 Inflation rate，分别预测 S&P 500、恒生指数与沪深 300）以及周度个股超额收益预测。二者的目标、频率与 OOS 基准截然不同，必须先分开。"
        ],
        "paragraphsEn": [
          "Following Gu, Kelly, and Xiu (2020 RFS), Class 3 studies two distinct tasks under the same linear ML toolkit: monthly market excess returns (using four U.S. macro predictors: 1-month lagged term spread and federal funds rate; 2-month lagged unemployment and inflation) and weekly individual stock excess returns. Their targets, frequencies, and OOS benchmarks differ."
        ],
        "table": {
          "headers": [
            "维度 (Dimension)",
            "Market Return Prediction",
            "Individual Stock Prediction"
          ],
          "rows": [
            [
              "一行数据 (One row)",
              "一个月（238 个月有效样本）",
              "一只股票在一个预测周（12,281 可用行）"
            ],
            [
              "目标 (Target)",
              "月度市场超额收益",
              "下周个股超额收益（超过无风险利率）"
            ],
            [
              "预测变量 (Predictors)",
              "滞后的宏观变量（4 项美国宏观）",
              "30 个滞后技术特征的横截面中心化排名"
            ],
            [
              "OOS 基准 (Benchmark)",
              "Lagged MA(12) excess return",
              "Zero excess return (0)"
            ],
            [
              "主要问题 (Core question)",
              "能否预测整体市场时序变化",
              "能否区分同一周哪些股票相对更好"
            ]
          ]
        },
        "callout": "这个区分非常重要：大盘预测中的 OOS R² 基准是滞后 MA(12)，不是零；个股超额收益预测中的基准才是零。",
        "slideStart": 2,
        "slideEnd": 6,
        "slidePins": [
          {
            "p": 2,
            "lbl": "Slide 2 · Two Tasks"
          },
          {
            "p": 5,
            "lbl": "Slide 5 · Market vs Stock"
          }
        ],
        "takeawaysEn": [
          "Market task: 1 row = 1 month, macro predictors, OOS benchmark = Lagged MA(12) excess return.",
          "Stock task: 1 row = 1 stock-week, 30 cross-sectional rank predictors, OOS benchmark = Zero excess return."
        ],
        "zhSummary": "先彻底分开两类任务：月度大盘预测的基准是滞后 12 期均值 MA(12)，周度个股面板预测的基准才是零超额收益。",
        "keepInMind": [
          "Slide 29: Same linear methods; new target, frequency, and benchmark."
        ],
        "linkedQuestions": [
          {
            "kind": "examB",
            "id": "examB-A2",
            "badge": "Exam B · A2",
            "title": "Individual-Stock Excess Return Target"
          }
        ],
        "tableEn": {
          "headers": [
            "Dimension",
            "Market Return Prediction",
            "Individual Stock Prediction"
          ],
          "rows": [
            [
              "One row",
              "One calendar month",
              "One stock in one forecast week"
            ],
            [
              "Target",
              "Monthly market excess return",
              "Next-week individual stock excess return"
            ],
            [
              "Predictors",
              "Lagged macroeconomic variables",
              "30 lagged technical features (cross-sectional ranks)"
            ],
            [
              "OOS benchmark",
              "Lagged MA(12) excess return",
              "Zero excess return"
            ],
            [
              "Core question",
              "Predict aggregate market time series?",
              "Rank which stocks outperform in the same week?"
            ]
          ]
        }
      },
      {
        "heading": "2. 为什么 OLS 不够",
        "headingEn": "2. Why Unrestricted OLS Is Not Enough",
        "paragraphs": [
          "OLS 在训练集 `S` 上最小化残差平方和，但它没有任何复杂度惩罚。当 predictors 高度相关时，多个变量可以解释相似的信息，导致系数在不同样本中剧烈不稳定。加入更多变量也会机械地降低训练误差，却不保证 validation 或 test 误差下降。因此，Class 3 的核心不是寻找训练拟合最好的模型，而是用时间顺序固定的 validation period 选择一个能够泛化的规则。"
        ],
        "paragraphsEn": [
          "OLS minimizes training squared error with no slope penalty. When predictors are correlated, multiple variables carry overlapping information, making coefficients unstable across samples. Adding variables mechanically lowers training error without guaranteeing lower validation or test error, so we select generalizable rules on chronological validation data."
        ],
        "formula": {
          "en": "L(α, β) = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">2n</span></span> ∑<sub>t∈S</sub> (r<sub>t</sub><sup>e</sup> − α − z<sub>t</sub>′β)<sup>2</sup>, &nbsp; (α̂, β̂)<sub>OLS</sub> = arg min<sub>α,β</sub> L(α, β)",
          "zh": "无约束 OLS 目标函数：仅最小化训练样本平方误差，不含斜率惩罚项"
        },
        "slideStart": 7,
        "slideEnd": 9,
        "slidePins": [
          {
            "p": 7,
            "lbl": "Slide 7 · OLS Instability"
          },
          {
            "p": 8,
            "lbl": "Slide 8 · Chronology"
          }
        ],
        "takeawaysEn": [
          "Unrestricted OLS has zero complexity penalty: correlated predictors make slopes unstable and extra variables mechanically cut training SSE without helping OOS.",
          "OLS has no tuning parameter—its validation error is only for comparing against penalized models."
        ],
        "zhSummary": "无约束 OLS 没有复杂度惩罚：高相关特征导致斜率剧烈波动，加变量只会机械拉低训练误差，不保证样本外改善。",
        "keepInMind": [
          "Slide 8: All three markets use the same predictors, dates, loss, and lagged MA(12) excess-return benchmark for OOS R²."
        ]
      },
      {
        "heading": "3. Forward Selection：直接缩短变量清单",
        "headingEn": "3. Forward Selection: Directly Shortening the Predictor List",
        "paragraphs": [
          "Forward Selection 从 intercept-only model 开始。每一步尝试加入一个尚未使用的 predictor，在相同训练月份上用 OLS 拟合每个候选，并选择使 validation MSE 最低的候选。只有当新变量继续降低 validation MSE 时才保留；一旦不再改善，就立即停止并冻结模型。",
          "局限在于：如果两个变量只有同时进入模型才有用，逐步单变量加入的方法可能错过这种组合。"
        ],
        "paragraphsEn": [
          "Forward Selection starts from an intercept-only model, tries adding each unused predictor via OLS on development months, and retains the best candidate only if it lowers validation MSE. Once validation MSE rises, it stops and freezes the model. Its limitation is missing predictors that are useful only jointly."
        ],
        "table": {
          "headers": [
            "Step",
            "Candidate Model (Slide 11 机制演示)",
            "Validation MSE × 10⁴",
            "Decision"
          ],
          "rows": [
            [
              "0",
              "Intercept only",
              "30.00",
              "Start"
            ],
            [
              "1",
              "Add term spread",
              "28.70",
              "Keep"
            ],
            [
              "2",
              "Add inflation",
              "28.20",
              "Keep"
            ],
            [
              "3",
              "Add unemployment",
              "28.40",
              "Stop (freeze 2-predictor model)"
            ]
          ]
        },
        "callout": "这里的关键不是 28.20 这个演示数字，而是停止规则来自 validation error，而不是 training fit。",
        "slideStart": 10,
        "slideEnd": 12,
        "slidePins": [
          {
            "p": 10,
            "lbl": "Slide 10 · Forward Rule"
          },
          {
            "p": 11,
            "lbl": "Slide 11 · Stop Example"
          }
        ],
        "takeawaysEn": [
          "Start from intercept-only; add the unused predictor cutting validation MSE most; freeze immediately once validation MSE stops falling.",
          "Limitation: greedy one-by-one addition can miss predictor pairs that only work jointly."
        ],
        "zhSummary": "前向选择从仅含截距起步，按验证集 MSE 逐步加变量，一旦验证误差反弹（如 28.20 → 28.40）立刻冻结模型；局限是可能漏掉需成对出现的组合。",
        "keepInMind": [
          "Slide 11: The third predictor improves development-sample fit but worsens validation error. The two-predictor model is frozen."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec03-w1",
            "badge": "Slide 11 · Worked Calc",
            "title": "Forward Selection & Validation MSE"
          }
        ],
        "tableEn": {
          "headers": [
            "Step",
            "Candidate Model (Slide 11 Illustrative)",
            "Validation MSE × 10⁴",
            "Decision"
          ],
          "rows": [
            [
              "0",
              "Intercept only",
              "30.00",
              "Start"
            ],
            [
              "1",
              "Add term spread",
              "28.70",
              "Keep"
            ],
            [
              "2",
              "Add inflation",
              "28.20",
              "Keep"
            ],
            [
              "3",
              "Add unemployment",
              "28.40",
              "Stop (freeze 2-predictor model)"
            ]
          ]
        }
      },
      {
        "heading": "4. Shrinkage：保留线性形式，但惩罚过大的斜率",
        "headingEn": "4. Shrinkage: Penalizing Large Slopes While Staying Linear",
        "paragraphs": [
          "Shrinkage 保持线性预测形式 `r̂^e = α̂ + z′ β̂`，但在训练误差 `L(α, β)` 上增加斜率惩罚项 `λ P(β)`。截距项 `α` 不受惩罚；`λ = 0` 时退化为 OLS，`λ` 越大系数收缩越强。所有 predictors 必须仅用 development sample 的均值和标准差进行标准化，再将同一变换应用到 validation 和 test；若各变量尺度不同却施加同一惩罚，惩罚就不可比。",
          "三种主流收缩方法各有分工：Ridge 施加平方惩罚，通常保留所有 predictors，把相关变量的系数收缩得更稳定；LASSO 施加绝对值惩罚，在零点有尖角，能将部分斜率压到精确的零，同时完成收缩与变量选择（但相关变量中保留哪一个可能随样本变动，系数为零不等于该变量无经济意义）；Elastic Net 同时调节总惩罚强度 `λ` 与 LASSO 权重 `ρ`，在稀疏规则与共同保留相关信号之间取得平衡。注意软件包参数（如 sklearn 的 `alpha`）与数学公式中 `λ` 的缩放尺度可能不同（如 Ridge 软件 `alpha = nλ`）。"
        ],
        "paragraphsEn": [
          "Shrinkage preserves the linear forecast r̂^e = α̂ + z′β̂ while adding a slope penalty λ P(β) to training loss L(α, β). The intercept is unpenalized; λ = 0 recovers OLS, and larger λ shrinks slopes harder. Standardize predictors using development-sample means and standard deviations only so penalties are comparable across units.",
          "Ridge uses a quadratic penalty (keeps all predictors, stabilizes correlated signals); LASSO uses an absolute-value penalty with a corner at zero (sets some slopes exactly to zero, though selection among correlated predictors can vary across samples and a zero coefficient does not mean zero economic meaning); Elastic Net tunes both λ and LASSO share ρ (ρ = 1 is LASSO, ρ = 0 is Ridge) to balance sparsity and grouped retention."
        ],
        "formula": {
          "en": "min<sub>α,β</sub> { L(α, β) + λ P(β) } &nbsp;|&nbsp; P<sub>Ridge</sub> = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span> ∑<sub>j=1</sub><sup>p</sup> β<sub>j</sub><sup>2</sup>, &nbsp; P<sub>LASSO</sub> = ∑<sub>j=1</sub><sup>p</sup> |β<sub>j</sub>|, &nbsp; P<sub>EN</sub> = ρ ∑|β<sub>j</sub>| + <span class=\"math-frac\"><span class=\"num\">1−ρ</span><span class=\"den\">2</span></span> ∑β<sub>j</sub><sup>2</sup>",
          "zh": "正则化统一目标：训练误差 + 惩罚项（Ridge 平方收缩保留全部因子；LASSO 绝对值可置零选因子；Elastic Net 混合两者）"
        },
        "slideStart": 13,
        "slideEnd": 20,
        "slidePins": [
          {
            "p": 14,
            "lbl": "Slide 14 · Ridge L2"
          },
          {
            "p": 15,
            "lbl": "Slide 15 · LASSO L1"
          },
          {
            "p": 16,
            "lbl": "Slide 16 · Elastic Net"
          },
          {
            "p": 18,
            "lbl": "Slide 18 · Scaling"
          }
        ],
        "takeawaysEn": [
          "Ridge (L2 ∑β²) shrinks correlated slopes smoothly without zeroing them; LASSO (L1 ∑|β|) sets some slopes to exact zero (selection + shrinkage); Elastic Net mixes both via ρ.",
          "Intercept is never penalized; always standardize predictors using development-sample mean/SD only before applying λ."
        ],
        "zhSummary": "Ridge 用平方惩罚平滑收缩（保留全部变量），LASSO 用绝对值惩罚可把部分系数压成精确零（变量选择），Elastic Net 用 ρ 折中两者；截距不受惩罚，且必须先仅用训练集标准化。",
        "linkedQuestions": [
          {
            "kind": "examA",
            "id": "examA-A1",
            "badge": "Exam A · A1",
            "title": "Ridge Regression Penalty"
          },
          {
            "kind": "inclass",
            "id": "ic-lec03-q2",
            "badge": "Slide 27 · MCQ",
            "title": "Predictor Units and Penalties"
          },
          {
            "kind": "examB",
            "id": "examB-C1",
            "badge": "Exam B · C1 (10m)",
            "title": "LASSO Training Standardization & Return Forecast"
          }
        ]
      },
      {
        "heading": "5. 时间切分与三市场实证：Validation 选参，Test 终评",
        "headingEn": "5. Chronological Split & Three-Market Evidence",
        "paragraphs": [
          "大盘超额收益预测采用严格时间切分（Slide 8）：Development 142 个月（`2006-09`–`2018-06`，最初 2 个月用于构造滞后变量）、Validation 36 个月（`2018-07`–`2021-06`）、选好设定后在全部 178 个 pre-test months 上重估（Refit），最后一次性进入 60 个月 Test（`2021-07`–`2026-06`）。绝不能先比较所有 test errors 再选模型，也不能看到 test 结果后重新调 `λ`。",
          "在三市场测试中（Slide 23），Validation 分别选中 U.S. LASSO（val MSE×10⁴ = 26.93）、HKSAR Elastic Net 与 Chinese Mainland LASSO。测试期只有港股模型击败滞后 MA(12)，美股与内地均跑输；且尽管 HKSAR LASSO 在测试期拿到更高的 `+10.1%`，也严禁在看到测试分数后把验证选出的 Elastic Net（`+8.4%`）换成 LASSO。"
        ],
        "paragraphsEn": [
          "Market excess-return forecasting uses 142 development months (2006-09–2018-06, with two initial months consumed by lags), 36 validation months (2018-07–2021-06), refit on all 178 pre-test months, and a single 60-month test (2021-07–2026-06). Never pick or retune models after seeing test scores.",
          "Validation selects LASSO for U.S., Elastic Net for HKSAR, and LASSO for Chinese Mainland (Slide 23). Only HKSAR beats lagged MA(12) out of sample; do not switch HKSAR from Elastic Net (+8.4%) to LASSO (+10.1%) after observing test performance."
        ],
        "formula": {
          "en": "R<sub>OOS</sub><sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">SSE<sub>model</sub></span><span class=\"den\">SSE<sub>MA(12)</sub></span></span>",
          "zh": "大盘预测样本外 R²：大于 0 表示平方误差低于滞后 MA(12) 基准，小于 0 表示跑输基准"
        },
        "table": {
          "headers": [
            "Model (Slide 23, 60m Test vs. MA(12))",
            "U.S. OOS R²",
            "HKSAR OOS R²",
            "Chinese Mainland OOS R²"
          ],
          "rows": [
            [
              "OLS (kitchen sink)",
              "−22.1%",
              "−13.7%",
              "−148.2%"
            ],
            [
              "Ridge",
              "−3.2%",
              "+6.1%",
              "−23.9%"
            ],
            [
              "LASSO",
              "−16.3% (Val selected)",
              "+10.1%",
              "−0.6% (Val selected)"
            ],
            [
              "Elastic Net",
              "−17.6%",
              "+8.4% (Val selected)",
              "−18.3%"
            ]
          ]
        },
        "slideStart": 21,
        "slideEnd": 27,
        "slidePins": [
          {
            "p": 21,
            "lbl": "Slide 21 · 142/36/60 Split"
          },
          {
            "p": 22,
            "lbl": "Slide 22 · OOS R² Calc"
          },
          {
            "p": 23,
            "lbl": "Slide 23 · 3-Market Table"
          },
          {
            "p": 26,
            "lbl": "Slide 26 · MCQ"
          }
        ],
        "takeawaysEn": [
          "Market chronology: 142m Development → 36m Validation (pick rule) → 178m Refit → 60m Test (evaluate once, never peek back).",
          "Slide 23 reality check: validation picks U.S. LASSO (−1.2%), HKSAR Elastic Net (+8.4%), Mainland LASSO (−0.6%)—never switch to HKSAR LASSO after seeing test."
        ],
        "zhSummary": "严格遵循 142 月训练 → 36 月验证选参 → 178 月重估 → 60 月测试一次评价；看到测试集后再换模型就破坏了样本外纪律。",
        "keepInMind": [
          "Slide 23: Validation choices: U.S.—LASSO; HKSAR—Elastic Net; Chinese Mainland—LASSO. Do not switch to HKSAR LASSO after seeing test."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec03-c1",
            "badge": "Slide 22 · Calc",
            "title": "Evaluate Market Excess-Return Forecast (OOS R²)"
          },
          {
            "kind": "inclass",
            "id": "ic-lec03-q1",
            "badge": "Slide 26 · MCQ",
            "title": "Choosing a Market Excess-Return Rule"
          }
        ]
      },
      {
        "heading": "6. 从市场月份转向个股周度面板",
        "headingEn": "6. Scaling from Monthly Markets to the Weekly Stock Panel",
        "paragraphs": [
          "个股任务采用固定的 July 2023 恒生指数（HSI）80 只成分股池（`2023-07-07` 至 `2026-06-26`）：`156 weeks × 80 constituents = 12,480` 网格行，其中 `12,281` 行可用（79 只成分股提供收益观测；恒生银行未提供结果，对应行保持缺失而非插补；后续新纳入成分股不用于替换原始成员）。",
          "30 个技术特征分属六大族（Trend、Bar geometry、Activity、Volatility、Oscillator、Market risk），仅使用预测周之前可获得的 OHLCV 数据，并在每周恒指横截面内转为中心化百分位排名：`centered rank = within-universe percentile rank − 0.50`，因此 `0` 代表当周截面的中位位置。个股任务以零超额收益为基准。"
        ],
        "paragraphsEn": [
          "The stock panel tracks the frozen July 2023 list of 80 Hang Seng Index constituents over 156 weeks (12,480 grid rows; 12,281 usable rows across 79 members; Hang Seng Bank rows remain missing rather than imputed; later additions never replace original members).",
          "Thirty technical indicators across six families (Trend, Bar geometry, Activity, Volatility, Oscillator, Market risk) use only prior OHLCV data and are converted into weekly cross-sectional centered ranks (percentile rank − 0.50, so zero is the cross-sectional median). The OOS benchmark is zero excess return."
        ],
        "formula": {
          "en": "R<sub>OOS</sub><sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">∑<sub>i,t</sub> (r<sub>i,t</sub><sup>e</sup> − r̂<sub>i,t</sub><sup>e</sup>)<sup>2</sup></span><span class=\"den\">∑<sub>i,t</sub> (r<sub>i,t</sub><sup>e</sup>)<sup>2</sup></span></span>",
          "zh": "个股周度面板样本外 R²：分母为零超额收益基准的平方误差和"
        },
        "table": {
          "headers": [
            "Block (Slide 35)",
            "Forecast Weeks",
            "Weeks",
            "Usable Rows"
          ],
          "rows": [
            [
              "Development",
              "2023-07-07–2024-12-27",
              "78",
              "6,123"
            ],
            [
              "Validation",
              "2025-01-03–2025-06-27",
              "26",
              "2,050"
            ],
            [
              "Refit",
              "2023-07-07–2025-06-27",
              "104",
              "8,173"
            ],
            [
              "Test",
              "2025-07-04–2026-06-26",
              "52",
              "4,108"
            ]
          ]
        },
        "slideStart": 28,
        "slideEnd": 37,
        "slidePins": [
          {
            "p": 29,
            "lbl": "Slide 29 · Stock-Week"
          },
          {
            "p": 31,
            "lbl": "Slide 31 · HSI 80 Panel"
          },
          {
            "p": 35,
            "lbl": "Slide 35 · Missing Rows"
          },
          {
            "p": 36,
            "lbl": "Slide 36 · MCQ"
          }
        ],
        "takeawaysEn": [
          "Frozen July 2023 HSI 80 constituents × 156 weeks = 12,480 grid rows (12,281 usable); split 78w Dev / 26w Val / 104w Refit / 52w Test.",
          "30 OHLCV features are converted to centered weekly cross-sectional percentile ranks (rank − 0.50); benchmark is Zero excess return."
        ],
        "zhSummary": "个股周度面板固定 2023 年 7 月恒指 80 只成分股（78/26/104/52 周切分），30 个特征每周截面中心化排名，退市缺失不填零，基准为零超额收益。",
        "keepInMind": [
          "Slide 35: Seventy-nine of eighty members supply outcomes. Hang Seng Bank contributes none, and those rows are left missing rather than imputed."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec03-q3",
            "badge": "Slide 36 · MCQ",
            "title": "Which Linear Tool Fits the Job?"
          }
        ]
      },
      {
        "heading": "7. PCR 与 PLS：两种不同的降维逻辑",
        "headingEn": "7. PCR vs. PLS: Two Distinct Dimension-Reduction Logics",
        "paragraphs": [
          "30 个 characteristics 并不等于 30 个独立信号：Slides 报告其平均绝对 rank correlation 为 `0.25`，前 3 个主成分即可解释 `61%` 的特征方差，前 10 个解释 `88%`。PCR 与 PLS 均将高维特征压缩为 `K < p` 个成分得分再做线性回归 `r̂_i^e = α̂ + ∑_{k=1}^K γ̂_k c_{ik}`，成分数 `K` 由验证集误差选择，但二者的成分构造逻辑截然不同：",
          "PCR（Principal Component Regression）只根据训练集特征矩阵 `X` 的方差方向提取主成分，完全不使用 `y`（returns），因此高特征方差不一定对应高收益预测力。PLS（Partial Least Squares）在训练样本中同时使用标准化特征 `Z` 与超额收益 `r^e`，使提取的成分与训练收益的协方差最大化（绝不允许测试集收益参与成分构造）。"
        ],
        "paragraphsEn": [
          "Thirty characteristics are not thirty independent signals: mean absolute rank correlation is 0.25, with 61% of variance captured by 3 components and 88% by 10. Both PCR and PLS compress inputs into K < p linear components (K selected on validation), but they construct components differently:",
          "PCR forms components purely from training predictor variance X without using returns—high predictor variance need not predict returns. PLS uses both standardized training predictors Z and training excess returns r^e to maximize covariance with returns (test returns never enter)."
        ],
        "formula": {
          "en": "r̂<sub>i</sub><sup>e</sup> = α̂ + ∑<sub>k=1</sub><sup>K</sup> γ̂<sub>k</sub> c<sub>ik</sub> &nbsp;|&nbsp; PLS: w<sub>1</sub> = arg max<sub>∥w∥<sub>2</sub>=1</sub> Cov<sub>S</sub>(Zw, r<sup>e</sup>)<sup>2</sup>, &nbsp; c<sub>i1</sub> = z<sub>i</sub>′ w<sub>1</sub>",
          "zh": "PCR 与 PLS 均对前 K 个成分做线性回归；PLS 第一成分权重最大化与训练收益的协方差平方"
        },
        "callout": "核心辨析：PCR builds components from X only; PLS uses X and training y.",
        "slideStart": 38,
        "slideEnd": 43,
        "slidePins": [
          {
            "p": 39,
            "lbl": "Slide 39 · 30 Correlated Features"
          },
          {
            "p": 40,
            "lbl": "Slide 40 · PCR"
          },
          {
            "p": 41,
            "lbl": "Slide 41 · PC1 Loadings"
          },
          {
            "p": 42,
            "lbl": "Slide 42 · PLS"
          }
        ],
        "takeawaysEn": [
          "30 features are redundant (mean |rank corr| = 0.25; 3 PCs explain 61% variance, 10 PCs explain 88%).",
          "Key contrast: PCR builds components from predictors X alone (unsupervised); PLS uses X AND training returns y (never test y)."
        ],
        "zhSummary": "30 个特征高度冗余（前 3 主成分解释 61% 方差）；核心区别是 PCR 只看特征 X 降维，PLS 同时利用 X 和训练集收益 y 指导降维。",
        "keepInMind": [
          "Slide 41: PC1 combines positive trend loadings with negative volatility loadings: calm uptrends versus volatile stocks."
        ],
        "linkedQuestions": [
          {
            "kind": "examA",
            "id": "examA-A3",
            "badge": "Exam A · A3",
            "title": "PCR vs. PLS"
          }
        ]
      },
      {
        "heading": "8. 课堂实证结果：六模型个股面板对比",
        "headingEn": "8. Course Empirical Evidence: Six Linear Models on the Stock Panel",
        "paragraphs": [
          "Slides 在同一个恒指周度面板（测试集 52 周、4,108 个 stock-week 观测，零超额收益基准）上对比了六种线性模型。Validation 选出 5 个成分的 PCR（val MSE×10⁴ = `26.20`）。虽然 PCR（`+0.02%`）和 PLS（`+0.05%`）的测试集 `OOS R²` 略大于零，但幅度几乎为零，不能据此声称存在稳定、显著的点预测改善。单周个股样本（Slide 47）同样表明：模型预测值集中在零附近，而真实周收益波动宽得多（例如 2025-07-04 建行预测 +0.85% 实际 +2.16%，美团预测 −0.07% 实际 −6.73%，信义光能预测 −0.24% 实际 +20.42%）。"
        ],
        "paragraphsEn": [
          "Slides evaluate six linear models on the same 52-week, 4,108-row HSI test panel against zero excess return. Validation selects 5-component PCR (val MSE×10⁴ = 26.20). Although PCR (+0.02%) and PLS (+0.05%) post slightly positive test OOS R², the magnitudes are near zero and do not establish persistent improvement."
        ],
        "table": {
          "headers": [
            "Model (Slide 45)",
            "Selected Setting",
            "Validation MSE × 10⁴",
            "Test OOS R² (vs. 0)"
          ],
          "rows": [
            [
              "PCR (selected)",
              "5 components",
              "26.20",
              "+0.02%"
            ],
            [
              "LASSO",
              "Penalty 0.003",
              "26.21",
              "−0.14%"
            ],
            [
              "Elastic Net",
              "Penalty 0.01",
              "26.21",
              "−0.14%"
            ],
            [
              "PLS",
              "1 component",
              "26.24",
              "+0.05%"
            ],
            [
              "Ridge",
              "Penalty 1000",
              "26.43",
              "−0.15%"
            ],
            [
              "OLS",
              "Unrestricted",
              "26.62",
              "−0.53%"
            ]
          ]
        },
        "slideStart": 44,
        "slideEnd": 47,
        "slidePins": [
          {
            "p": 45,
            "lbl": "Slide 45 · 6-Model Table"
          },
          {
            "p": 47,
            "lbl": "Slide 47 · 3 Stock Forecasts"
          }
        ],
        "takeawaysEn": [
          "Validation picks PCR (5 components, Val MSE 26.20, Test OOS R² +0.02%); OLS is worst (−0.53%).",
          "Positive test OOS R² (+0.02% PCR, +0.05% PLS) is near zero—never claim strong point-forecast proof from tiny numbers."
        ],
        "zhSummary": "六模型实证（不含 Forward Selection）：验证集选 5 成分 PCR；虽然 PCR 和 PLS 的测试 OOS R² 为正，但幅度接近零，不能夸大为显著点预测突破。",
        "keepInMind": [
          "Slide 47: Forecasts stay near zero while realized weekly returns are much wider. Model evaluation uses all 4,108 stock-week forecasts."
        ]
      },
      {
        "heading": "9. Forecast Accuracy 不等于 Stock Ranking",
        "headingEn": "9. Forecast Accuracy ≠ Stock Ranking",
        "paragraphs": [
          "点预测精度（MSE / OOS R²）关心预测数值离真实收益有多近，对幅度缩放敏感；而投资组合排序（Portfolio Sort）只关心同一周内股票预测值的相对顺序。两个模型（例如 Model B 把 Model A 的预测全部乘以 2，Slide 52）可以给出完全一致的股票排序与多空价差，却拥有截然不同的 MSE。",
          "反过来，一个接近常数的预测可能在 MSE 上很有竞争力，却完全无法区分股票。在 Class 3 个股面板中，强惩罚下的 LASSO 与 Elastic Net 将全部 30 个斜率压为零（`r̂_{i,t}^e = α̂`），所有股票拿到相同预测值——此时绝不能按股票代码或行序人为打破并列（ties），因为那样只会制造毫无经济意义的随机信号。",
          "Ridge 的实证（Slide 53）直观展示了二者分离：其测试期 `OOS R² = −0.15%`，但按预测值五分位排序后，Q1 平均周度超额收益为 `−0.28%`，Q5 为 `+0.20%`，顶底价差 `Q5 − Q1 = +0.48%`（前半段 `+0.13%`，后半段 `+0.83%`）。不过 `t = 1.46` 且未扣除交易成本，因此严谨结论是“存在正向排序证据”，而不是“已证明稳定盈利”。"
        ],
        "paragraphsEn": [
          "MSE evaluates forecast levels, whereas portfolio sorts evaluate relative ordering. Doubling every forecast (Slide 52) worsens MSE while leaving the high-minus-low sort unchanged. Conversely, near-constant forecasts can look competitive on MSE yet provide zero ranking.",
          "In this stock panel, selected LASSO and Elastic Net penalties shrink all 30 slopes to zero (identical forecasts for every stock); breaking ties by ticker or row order creates an arbitrary signal with no economic meaning.",
          "Ridge illustrates the split (Slide 53): despite OOS R² = −0.15%, its quintile sort yields Q1 = −0.28%, Q5 = +0.20%, and Q5 − Q1 = +0.48% per week (t = 1.46, excluding trading costs)—positive ranking evidence, not proof of stable profitability."
        ],
        "slideStart": 48,
        "slideEnd": 54,
        "slidePins": [
          {
            "p": 49,
            "lbl": "Slide 49 · MSE vs Ranking"
          },
          {
            "p": 50,
            "lbl": "Slide 50 · Constant Ties"
          },
          {
            "p": 51,
            "lbl": "Slide 51 · Ridge Spread"
          }
        ],
        "takeawaysEn": [
          "MSE measures numeric distance; portfolio sorting only cares about cross-sectional rank order.",
          "Over-penalized LASSO/EN collapse all 30 slopes to zero (constant forecast → cannot rank; never break ties by ticker); Ridge Q5−Q1 = +0.48%/wk (t = 1.46, pre-cost)."
        ],
        "zhSummary": "点预测误差（MSE）与股票排序是两回事：强惩罚 LASSO/EN 输出常数预测无法排序（不可按代码打破平局）；Ridge 虽有 +0.48% 周度多空价差但 t=1.46 且未扣成本。"
      }
    ],
    "examTraps": [
      "OLS 没有 tuning parameter；其 validation loss 仅用于与其他模型比较规格，不是用来调 penalty。",
      "必须严格遵守顺序：先在 validation 选设定，再在全部 pre-test 数据 refit，最后只在 test 评价一次（不可因测试分数更高而事后改选模型）。",
      "Scaling（均值与标准差）只能用 development / training sample 估计并冻结后代入验证集与测试集。",
      "Ridge 通常保留全部 predictors（不把 slopes 精确设为零）；LASSO 的绝对值惩罚在零点有尖角，可将部分 slopes 设为精确的零。",
      "Elastic Net 同时调节总惩罚强度 λ 与 LASSO 份额 ρ（ρ=1 为 LASSO，ρ=0 为 Ridge）。",
      "PCR 只用特征 X 的方差构造成分，不使用 returns；PLS 同时使用特征 Z 与训练 returns（测试集 returns 绝不能参与）。",
      "大盘预测的 OOS R² 基准是 lagged MA(12)；个股周度超额收益预测的 OOS R² 基准是 zero (0)。",
      "低甚至为负的 OOS R² 不自动等于模型没有横截面排序价值（如 Ridge OOS R² = −0.15% 但 Q5−Q1 = +0.48%）。",
      "常数预测（如 LASSO/Elastic Net 将全部 30 个斜率压为零）不能用于股票排序，严禁按 ticker 或行序人为打破 ties。",
      "Forward Selection 未出现在 slides 的六模型个股面板结果表中（六模型为 OLS、Ridge、LASSO、Elastic Net、PCR、PLS），不应把“六种”写成七种。"
    ],
    "nextBridge": "线性模型为每个 predictor 设定一个全局固定斜率。下一讲的问题是：momentum 对低波动股票和高波动股票是否真的应当具有相同作用？Class 4 将用 thresholds、interactions、trees、ensembles 与 neural networks 检验非线性是否能改善预测。",
    "classroomContext": [
      "【课堂直觉示例】在恒指个股面板中，PCR 第一主成分（PC1，Slide 41）结合了正向趋势载荷与负向波动率载荷，直观刻画了“平稳上升趋势 vs. 高波动股票”的横截面分化。",
      "【课堂直觉示例】由于金融特征普遍高度相关，LASSO 往往会在一组高度相关的因子中随机只挑一个保留并把其余置零，而 Ridge 与 Elastic Net 在保留相关信号组合方面往往更稳健。"
    ],
    "pdfPath": "resources/slides/Lec03_Linear_Machine_Learning.pdf",
    "totalSlides": 54
  },
  {
    "id": "lec04",
    "classNum": 4,
    "block": "Block 1",
    "priority": true,
    "titleEn": "Nonlinear Machine Learning for Return Prediction",
    "titleZh": "非线性机器学习：树模型、集成与神经网络",
    "slidesRef": "Lec04 · 56 slides",
    "lectureQuestion": "当收益关系随市场状态（Regime）或特征交互而改变时，回归树、集成学习与神经网络如何捕捉非线性，以及为何更高的模型灵活性并不自动带来样本外优势？",
    "lectureQuestionEn": "When return relations change across observable regimes or feature interactions, how do regression trees, tree ensembles, and neural networks capture nonlinearity, and why does extra flexibility not automatically deliver OOS gains?",
    "knowledgeChain": [
      "线性固定斜率的局限：阈值切换与特征交互效应",
      "回归树：贪心 SSE 分裂、树深与叶节点规模控制",
      "Bagging 与 Random Forest：重采样降方差与随机特征去相关",
      "Gradient Boosting：残差序列修正、学习率与早停",
      "前馈神经网络：非线性激活、权重衰减与面板按日期切分",
      "跨市场与个股实证：灵活性增益有限与信息集瓶颈"
    ],
    "sections": [
      {
        "heading": "1. 从单一线性斜率到状态切换与特征交互",
        "headingEn": "1. From Fixed Linear Slopes to Regimes & Interactions",
        "paragraphs": [
          "线性模型假设每个预测变量在所有市场环境与所有股票上都拥有同一个固定斜率。但现实中，收益关系可能随阈值切换（time-series splits，如按滞后通胀划分高/低通胀市场状态）或依赖另一项特征（cross-sectional splits，如按市值或波动率分组；Cong, Feng, He, Li, and Zhang 2026 working paper）。",
          "Slide 16 的交互示例清晰展示了线性加性模型的局限：在低波动状态下高动量相对低动量多赚 `+0.6%`，而在高波动状态下反而少赚 `−0.2%`。动量效应随波动率改变正负号，仅含加性动量项与波动率项的线性回归无法复现这一表格；而决策树可以先按波动率分裂、再在各分支内按动量分裂，自然捕捉此类交互。"
        ],
        "paragraphsEn": [
          "Linear models enforce one slope everywhere, missing threshold effects (time-series splits by macro states) and cross-sectional interactions (splitting stocks by size or volatility).",
          "In Slide 16’s worked interaction example, high-minus-low momentum earns +0.6% under low volatility but −0.2% under high volatility. An additive linear regression cannot reproduce this sign flip, whereas a tree splits first on volatility and then on momentum within each branch."
        ],
        "table": {
          "headers": [
            "Market State (Slide 16 演示)",
            "Low Momentum",
            "High Momentum",
            "High minus Low"
          ],
          "rows": [
            [
              "Low volatility",
              "0.0%",
              "+0.6%",
              "+0.6%"
            ],
            [
              "High volatility",
              "0.0%",
              "−0.2%",
              "−0.2%"
            ]
          ]
        },
        "slideStart": 2,
        "slideEnd": 7,
        "slidePins": [
          {
            "p": 4,
            "lbl": "Slide 4 · Line vs Tree"
          },
          {
            "p": 6,
            "lbl": "Slide 6 · Regimes & Interactions"
          }
        ],
        "takeawaysEn": [
          "Linear models force one fixed slope everywhere; nonlinear models allow thresholds (regimes) and interactions (slope of X1 depends on X2).",
          "Flexibility cuts training error but raises variance—every nonlinear rule must still beat simple benchmarks out of sample."
        ],
        "zhSummary": "线性模型强制全局单一斜率，非线性模型允许阈值分区与特征交互；但灵活性会带来方差风险，必须经受样本外检验。",
        "keepInMind": [
          "Slide 4: A line uses one slope; a tree uses discrete regimes. The fitted rule must predict well on later data."
        ],
        "tableEn": {
          "headers": [
            "Market State (Slide 16 Illustrative)",
            "Low Momentum",
            "High Momentum",
            "High minus Low"
          ],
          "rows": [
            [
              "Low Volatility",
              "+0.05%",
              "+0.50%",
              "+0.45% (momentum helps)"
            ],
            [
              "High Volatility",
              "+0.15%",
              "−0.10%",
              "−0.25% (sign reverses → interaction)"
            ]
          ]
        }
      },
      {
        "heading": "2. 回归树（Regression Trees）：分裂准则与复杂度控制",
        "headingEn": "2. Regression Trees: Splitting Criterion & Complexity Controls",
        "paragraphs": [
          "回归树通过一系列“≤ 走左支、> 走右支”的二元判断将样本划分为互斥叶节点（leaves），每个叶节点 `R_ℓ` 的预测值直接等于该叶内训练样本收益的均值 `ĉ_ℓ`。在每个节点，算法遍历所有候选变量 `j` 与切分阈值 `s`，贪心选择使左右子节点总残差平方和最小的组合 `(j*, s*)`。",
          "树的复杂度由最大深度（maximum depth）和最小叶节点样本量（minimum leaf size）共同限制，二者必须在时间顺序的验证集上选定：树越深，训练 MSE 单调下降（Slide 12 演示：深度 1→2→4→8，训练 MSE 从 24 降至 9），但验证 MSE 在深度 2（26）触底后反弹至 29 与 35。叶节点太小则均值估计噪声极大，太大则可能掩盖罕见危机状态（大盘候选最小叶为 12、24、36 个月）。",
          "在大盘实证中，美股验证集选出的树首层按两月滞后美国通胀 `≤ 2.48%` 分裂（132 个月均值 `+1.5%` vs. 46 个月 `−1.4%`，左支继续分裂）；港股选出深度 1、最小叶 36 个月的树，同样按美国通胀 `≤ 2.46%` 分裂（131 个月 `+1.1%` vs. 47 个月 `−2.4%`）。但相近的直观阈值在样本外表现迥异：美股单树测试 `OOS R² = −2.6%`，港股为 `+4.7%`。可读、好讲故事的阈值绝不自动等于可投资的稳定规律（Slide 28：必须检查叶支持样本数、最小叶敏感性与时间稳定性）。"
        ],
        "paragraphsEn": [
          "A regression tree routes observations via binary splits (≤ left, > right) into terminal leaves, predicting each leaf’s training mean ĉ_ℓ. Each split greedily chooses predictor j and threshold s minimizing total post-split squared error.",
          "Depth and minimum leaf size control overfitting and must be tuned on chronological validation data (Slide 12: deeper trees lower training MSE monotonically from 24 to 9, while validation MSE bottoms at depth 2 = 26 then worsens to 35). Small leaves have noisy means; large leaves can hide rare regimes (market candidates: 12, 24, 36 months).",
          "In market data, both U.S. (≤ 2.48% lagged U.S. inflation) and HKSAR (depth 1, ≤ 2.46%) split at nearly the same inflation threshold, yet test OOS R² diverges sharply (−2.6% for U.S. vs. +4.7% for HKSAR). Interpretability alone never proves a threshold is stable or investable (Slide 28)."
        ],
        "formula": {
          "en": "ĉ<sub>ℓ</sub> = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">n<sub>ℓ</sub></span></span> ∑<sub>i∈R<sub>ℓ</sub></sub> y<sub>i</sub> &nbsp;|&nbsp; (j*, s*) = arg min<sub>j,s</sub> [ ∑<sub>i∈R<sub>L</sub></sub> (y<sub>i</sub> − ȳ<sub>L</sub>)<sup>2</sup> + ∑<sub>i∈R<sub>R</sub></sub> (y<sub>i</sub> − ȳ<sub>R</sub>)<sup>2</sup> ]",
          "zh": "叶节点预测为组内训练收益均值；每次分裂贪心最小化左右两组残差平方和之和"
        },
        "slideStart": 8,
        "slideEnd": 17,
        "slidePins": [
          {
            "p": 11,
            "lbl": "Slide 11 · Inflation Splits"
          },
          {
            "p": 14,
            "lbl": "Slide 14 · Min Leaf Size"
          },
          {
            "p": 15,
            "lbl": "Slide 15 · Two Leaves Calc"
          },
          {
            "p": 16,
            "lbl": "Slide 16 · Interaction Sign Flip"
          }
        ],
        "takeawaysEn": [
          "Regression trees partition feature space via greedy SSE splits and output the leaf training mean; tune depth & min leaf size on validation.",
          "Interaction test: momentum helping in low vol (+0.45%) but hurting in high vol (−0.25%) is a true sign-reversing interaction (not an intercept shift)."
        ],
        "zhSummary": "回归树按最小化 SSE 贪婪切分并输出叶节点均值，需用验证集调树深与最小叶样本数；同样约 2.46–2.48% 的通胀阈值在美股（-2.6%）与港股（+4.7%）样本外表现迥异。",
        "keepInMind": [
          "Slide 11: U.S. tree test OOS R² = −2.6% vs. +4.7% for HKSAR—similar fitted thresholds can have different forecasting value.",
          "Slide 14: A high-return leaf based on a few months is a noisier estimate than a similar leaf observed repeatedly."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec04-w1",
            "badge": "Slide 15 · Worked Calc",
            "title": "Predicting with Two Leaves"
          },
          {
            "kind": "inclass",
            "id": "ic-lec04-s1",
            "badge": "Slide 28 · Short Answer",
            "title": "Is This Threshold Investable?"
          },
          {
            "kind": "inclass",
            "id": "ic-lec04-w2",
            "badge": "Slide 29 · Worked Calc",
            "title": "Reading a Regression Tree"
          }
        ]
      },
      {
        "heading": "3. Bagging 与 Random Forest：重采样降方差与随机特征去相关",
        "headingEn": "3. Bagging & Random Forests: Variance Reduction & Decorrelation",
        "paragraphs": [
          "单棵决策树对训练样本微调高度敏感（高方差）。Bagging（Bootstrap Aggregating）从 `n` 行训练数据中有放回抽取 `B` 组 bootstrap 样本，分别拟合相同的基学习器（base learner，可以是树也可以是回归），再对新观测取 `B` 个预测的算术平均。方差分解公式表明，平均化可以压低非相关部分的预测方差 `(1−ρ)/B`，但树与树之间的共同相关误差 `ρ` 无法通过单纯增加 `B` 消除。",
          "Random Forest 在 Bagging 的基础上增加第二层随机性：每棵树在每个节点寻找分裂时，只从全部特征中随机抽取一个新鲜子集作为候选（本课程个股模型在 30 个特征中每次随机考察 `⌊√30⌋ = 5` 个；验证阶段 300 棵树，最终重估 500 棵树）。随机选特征的目的不是让单棵树更强，而是降低不同树之间的相关性 `ρ`，从而让集成平均的降方差效果更充分。"
        ],
        "paragraphsEn": [
          "Single trees have high variance. Bagging draws B bootstrap samples (with replacement) from training rows, fits the base learner to each, and averages predictions. Its variance formula shows averaging shrinks the uncorrelated (1−ρ)/B term, while shared correlation ρ remains.",
          "Random Forests add random predictor selection at every split (course stock model: ⌊√30⌋ = 5 of 30 characteristics per split; 300 trees in validation, 500 in final refit). Randomization is not meant to improve each individual tree—its purpose is to decorrelate trees so averaging reduces ensemble variance."
        ],
        "formula": {
          "en": "f̂<sub>bag</sub>(x) = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">B</span></span> ∑<sub>b=1</sub><sup>B</sup> f̂<sub>b</sub>(x) &nbsp;|&nbsp; Var(f̂<sub>bag</sub>(x)) = σ<sub>f</sub><sup>2</sup> [ ρ + <span class=\"math-frac\"><span class=\"num\">1 − ρ</span><span class=\"den\">B</span></span> ]",
          "zh": "集成平均预测与方差分解：增加树数 B 只能消除 (1−ρ)/B 项，随机特征子集用于压低树间相关性 ρ"
        },
        "slideStart": 18,
        "slideEnd": 22,
        "slidePins": [
          {
            "p": 19,
            "lbl": "Slide 19 · Bagging Variance"
          },
          {
            "p": 21,
            "lbl": "Slide 21 · Random Forest"
          }
        ],
        "takeawaysEn": [
          "Bagging averages parallel bootstrap trees to cut variance; Random Forest subsamples features (⌊√30⌋ = 5 of 30) at each split to decorrelate trees (lower ρ)."
        ],
        "zhSummary": "Bagging 通过并行平均自助采样树降低方差；随机森林在每次分裂时随机抽取特征子集（30 抽 5）进一步降低树间相关性 ρ。"
      },
      {
        "heading": "4. Gradient Boosting：残差序列修正与早停",
        "headingEn": "4. Gradient Boosting: Sequential Residual Corrections & Early Stopping",
        "paragraphs": [
          "与并行平均的 Bagging 不同，Gradient Boosting 采用序列修正逻辑：从训练集均值 `F_0 = ȳ_train` 出发，每一轮 `m` 计算当前训练残差 `e_{im} = y_i − F_{m−1}(x_i)`，用一棵浅树（或简单线性回归）`h_m` 拟合残差，再乘以较小的学习率（learning rate `ν`）累加到总预测中 `F_m = F_{m−1} + ν h_m`。",
          "学习率 `ν`、更新轮数（树数）与基学习器复杂度必须在验证集上联合调参，且应优先选择表现平稳的参数区域而非孤立极小点。Early stopping 本质上是逐棵树监控验证集误差，一旦不再下降即停止叠加。注意：Bagging 与 Boosting 均可搭配线性回归或决策树作为基学习器，而线性拟合的平均或加总在原特征上依然是线性函数（Slide 27）。"
        ],
        "paragraphsEn": [
          "Unlike parallel averaging in Bagging, Gradient Boosting trains shallow base learners sequentially on current training residuals e_{im} = y_i − F_{m−1}(x_i) and adds damped updates F_m = F_{m−1} + ν h_m controlled by learning rate ν.",
          "Tune learning rate, tree count, and learner complexity jointly on chronological validation data (preferring a stable plateau over an isolated minimum), or use early stopping. Both Bagging and Boosting can use linear regressions or trees; sums/averages of linear fits remain linear (Slide 27)."
        ],
        "formula": {
          "en": "F<sub>0</sub> = ȳ<sub>train</sub>, &nbsp; e<sub>im</sub> = y<sub>i</sub> − F<sub>m−1</sub>(x<sub>i</sub>), &nbsp; F<sub>m</sub> = F<sub>m−1</sub> + ν h<sub>m</sub>",
          "zh": "平方误差梯度提升：从均值起步，逐轮拟合残差并以学习率 ν 小步累加修正"
        },
        "table": {
          "headers": [
            "比较维度 (Slide 27)",
            "Bagging / Random Forest",
            "Gradient Boosting"
          ],
          "rows": [
            [
              "核心机制 (Core idea)",
              "并行在 bootstrap 样本上重估并取平均",
              "序列拟合前序残差并小步累加修正"
            ],
            [
              "树模型代表",
              "Bagged trees；Random Forest 再加随机特征子集",
              "Boosted shallow trees（浅树逐轮纠偏）"
            ],
            [
              "主要复杂度控制",
              "基模型复杂度（深度/叶大小）与集成规模 B",
              "学习率 ν、更新轮数、基学习器复杂度"
            ]
          ]
        },
        "slideStart": 23,
        "slideEnd": 29,
        "slidePins": [
          {
            "p": 24,
            "lbl": "Slide 24 · Boosting Update"
          },
          {
            "p": 26,
            "lbl": "Slide 26 · Bagging vs Boosting"
          }
        ],
        "takeawaysEn": [
          "Gradient Boosting fits shallow trees sequentially to prior residuals with small learning rate η—cuts bias but overfits if run too many rounds.",
          "Bagging = parallel variance reduction; Boosting = sequential residual bias reduction requiring validation early stopping."
        ],
        "zhSummary": "梯度提升串行拟合残差并乘小学习率 η 降偏差；与 Bagging 并行降方差不同，提升树轮数过多会迅速过拟合，必须用验证集控制迭代轮数。",
        "tableEn": {
          "headers": [
            "Dimension (Slide 27)",
            "Bagging",
            "Random Forest",
            "Gradient Boosting"
          ],
          "rows": [
            [
              "Tree construction",
              "Parallel on bootstrap samples",
              "Parallel + random feature subset per split",
              "Sequential on prior residuals"
            ],
            [
              "Primary goal",
              "Reduce variance",
              "Reduce variance & tree correlation ρ",
              "Reduce bias"
            ],
            [
              "Key tuning",
              "Number of trees B",
              "B + feature subset m (⌊√30⌋ = 5)",
              "Learning rate η, depth, boosting rounds M"
            ],
            [
              "Main risk",
              "Correlated trees limit gain",
              "Still weak if signal is tiny",
              "Overfitting if too many rounds"
            ]
          ]
        }
      },
      {
        "heading": "5. 前馈神经网络（Feed-Forward NNs）与面板按日期切分",
        "headingEn": "5. Feed-Forward Neural Networks & Panel Date-Splitting",
        "paragraphs": [
          "前馈神经网络（Feed-Forward Neural Network）将输入特征逐层送入隐藏层，无反馈回路。隐藏单元对加权输入施加非线性激活函数（nonlinear activation），从而自动学习特征的非线性响应与高阶交互，无需手工枚举交叉项。非线性激活是核心所在：若只堆叠线性层而不加非线性激活，整个网络仍退化为普通线性模型（Slide 33）。",
          "为防止高自由度网络拟合噪声，训练目标采用“平方误差 + 权重 L2 衰减（weight shrinkage，偏置项 bias 不受惩罚）”，并配合验证集早停（Early Stopping，Slide 36：例如 Epoch 10 验证 MSE 0.0027，Epoch 30 降至最优 0.0023，继续训练至 Epoch 60 虽然训练 MSE 降至 0.0018，验证 MSE 却恶化到 0.0026）。开发阶段还应比较不同随机初始化的稳定性。",
          "面板数据切分纪律至关重要（Slides 37–38）：个股面板虽有 `12,281` 行观测，但只来自 `156` 个独立交易周；同一周内的股票共享宏观消息、流动性与市场冲击，绝不等于 12,281 个独立市场事件。因此必须把同一周的全部股票保持在一起，严格按日期切分开发、验证与测试期。注：本课程报告的正式实证结果以线性模型和树集成为主，神经网络作为方法拓展呈现。"
        ],
        "paragraphsEn": [
          "Feed-forward neural networks pass inputs through hidden layers with nonlinear activations (no feedback loops), automatically learning nonlinear combinations and interactions. Nonlinear activations are essential: stacking purely linear layers still collapses to a linear model.",
          "Control overfitting via weight shrinkage (L2 penalty on connection weights W, leaving biases unpenalized) and early stopping on chronological validation data (Slide 36: Epoch 30 minimizes validation MSE at 0.0023 before Epoch 60 overfits to 0.0026).",
          "Panel date-splitting rule (Slides 37–38): 12,281 stock-week rows span only 156 distinct market weeks because stocks within a week share common shocks. Always keep every stock from the same week together across chronological splits. Reported course results focus on linear models and tree ensembles, with NNs presented as an extension."
        ],
        "formula": {
          "en": "θ̂ = arg min<sub>θ</sub> { <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">2n</span></span> ∑<sub>i=1</sub><sup>n</sup> (a<sub>i</sub> − f<sub>θ</sub>(z<sub>i</sub>))<sup>2</sup> + <span class=\"math-frac\"><span class=\"num\">λ</span><span class=\"den\">2</span></span> ∑<sub>w∈W</sub> w<sup>2</sup> }",
          "zh": "小型收益神经网络目标函数：训练平方误差 + 连接权重 L2 正则化（偏置项不惩罚）"
        },
        "slideStart": 30,
        "slideEnd": 37,
        "slidePins": [
          {
            "p": 32,
            "lbl": "Slide 32 · Neural Net"
          },
          {
            "p": 35,
            "lbl": "Slide 35 · ReLU Unit Calc"
          },
          {
            "p": 36,
            "lbl": "Slide 36 · Early Stopping"
          }
        ],
        "takeawaysEn": [
          "Hidden units with nonlinear activation (ReLU = max(0, z)) learn smooth interactions; without nonlinear activation a deep network collapses to linear.",
          "Prevent overfitting via weight shrinkage + early stopping (stop at lowest validation loss, e.g. Epoch 30, not Epoch 60); split stock panels strictly by calendar date."
        ],
        "zhSummary": "神经网络通过 ReLU 等非线性激活函数自动捕捉交互；防过拟合靠权重衰减与早停（按验证集最低误差停）；股票面板必须按日历日期切分防同周截面泄漏。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec04-w3",
            "badge": "Slide 35 · Worked Calc",
            "title": "Reading a Hidden Unit (ReLU)"
          },
          {
            "kind": "examA",
            "id": "examA-B2",
            "badge": "Exam A · B2 (10m)",
            "title": "Neural Network Early Stopping & Tree Split Semantics"
          },
          {
            "kind": "examB",
            "id": "examB-B2",
            "badge": "Exam B · B2 (10m)",
            "title": "Interaction Effects in Trees & Neural Networks"
          }
        ]
      },
      {
        "heading": "6. 大盘实证：线性与非线性跨市场对比及政策冲击",
        "headingEn": "6. Market Evidence: Linear vs. Nonlinear & Policy Shocks",
        "paragraphs": [
          "在相同的 60 个月测试期（`2021-07`–`2026-06`，相对滞后 MA(12) 基准）上对比 Class 3 线性胜出模型与 Class 4 非线性胜出模型（Slide 41）：美股市场梯度提升（`+6.1%`）扭转了 LASSO（`−16.3%`）的亏损，但港股与内地市场非线性模型反而弱于线性模型。",
          "沪深 300 在 `2023-07`–`2026-06` 的 36 个月切片（Slide 40）尤为直观：面对 `2024-09-24` 突发政策公告引发的剧烈行情，保留 2021 年 6 月参数的全部模型大幅跑输 MA(12)（OLS `−43.1%`、Random Forest `−67.3%`、Gradient Boosting `−96.1%`、Decision Tree `−180.1%`）。额外的模型灵活性并不能在所有市场取胜，强正则化的平缓预测有时反而胜过精细的状态切换规则。"
        ],
        "paragraphsEn": [
          "Comparing validation-selected linear vs. nonlinear models over the same 60-month test (Jul 2021–Jun 2026 vs. MA(12), Slide 41), Gradient Boosting improves U.S. forecasts (+6.1% vs. LASSO −16.3%), but nonlinear models trail linear selections in both HKSAR and Chinese Mainland.",
          "In CSI 300 during Jul 2023–Jun 2026 (Slide 40), the 24 Sep 2024 policy shock causes all frozen June-2021 models to lose heavily to MA(12) (OLS −43.1%, RF −67.3%, GB −96.1%, Decision Tree −180.1%). Added flexibility does not guarantee better OOS accuracy."
        ],
        "table": {
          "headers": [
            "Market (Slide 41, 60m Test vs. MA(12))",
            "Linear Selection",
            "Linear OOS R²",
            "Nonlinear Selection",
            "Nonlinear OOS R²"
          ],
          "rows": [
            [
              "U.S.",
              "LASSO",
              "−16.3%",
              "Gradient boosting",
              "+6.1%"
            ],
            [
              "HKSAR",
              "Elastic Net",
              "+8.4%",
              "Decision tree",
              "+4.7%"
            ],
            [
              "Chinese Mainland",
              "LASSO",
              "−0.6%",
              "Random forest",
              "−36.4%"
            ]
          ]
        },
        "slideStart": 38,
        "slideEnd": 44,
        "slidePins": [
          {
            "p": 41,
            "lbl": "Slide 41 · 3-Market Table"
          },
          {
            "p": 43,
            "lbl": "Slide 43 · CSI 300 Shock"
          }
        ],
        "takeawaysEn": [
          "Nonlinear models do NOT automatically beat linear: Slide 41 shows Mainland RF at −36.4% OOS R² vs. LASSO −0.6%, and HKSAR Elastic Net (+8.4%) beats Tree (+4.7%).",
          "Exogenous regime shifts (Sep 2024 CSI 300 policy rally) punish rigid historical threshold splits."
        ],
        "zhSummary": "三市场实证打破“非线性一定更强”的迷思：内地随机森林 OOS R² 低至 -36.4%，港股 Elastic Net（+8.4%）优于决策树（+4.7%），外生政策冲击会重创历史阈值规则。"
      },
      {
        "heading": "7. 个股周度实证：验证选优、测试微弱增益与排序检验",
        "headingEn": "7. Stock-Panel Evidence: Validation Selection, Test Tie & Ranking",
        "paragraphs": [
          "在恒指周度个股面板（候选最小叶 30、60、120 stock-weeks，注意须同时核查支撑该叶节点的独立周数）上，单棵验证调优树按中心化成交额趋势排名（dollar-volume-trend rank）约 `0.150`（约第 65 百分位）分裂：低于阈值占 64.4%（预测 `−0.01%`），高于阈值占 35.6%（预测 `+0.43%`），但测试期 `OOS R² = −0.1%`。",
          "三类非线性家族在 26 周验证集上误差非常接近（Slide 47）：Random Forest 以 `26.25` 胜出，成为预选的非线性代表模型。进入 52 周测试集（4,108 行，Slide 49 & 52）后，Random Forest（`+0.01%`）与线性胜出者 PCR（`+0.02%`）几乎与零基准打平；尽管 Gradient Boosting 测试集 `OOS R²` 略高（`+0.04%`，MSE `21.88`），也绝不能在看到测试结果后替换验证选出的 Random Forest。",
          "在横截面排序上（Slide 53，未扣成本），Random Forest（`+0.36%/周`, `t = 1.04`）与 Gradient Boosting（`+0.34%/周`, `t = 0.87`）均优于单棵决策树（`−0.01%`, `t = −0.06`），但 t 统计量偏小，经济证据依然偏弱。"
        ],
        "paragraphsEn": [
          "On the HSI stock panel (candidate min leaf sizes 30, 60, 120 stock-weeks—always check distinct supporting weeks too), the tuned single tree splits centered dollar-volume-trend rank at ~0.150 (≤0.150: −0.01%; >0.150: +0.43%), yielding test OOS R² = −0.1%.",
          "Validation barely separates the three nonlinear families (Slide 47), selecting Random Forest (26.25). On the 52-week test (Slide 52), Random Forest (+0.01%) virtually ties PCR (+0.02%) and zero; never switch to Gradient Boosting (+0.04%) after observing test MSE. Equal-weight top–bottom spreads (Slide 53) are positive for ensembles (+0.36% RF, +0.34% GB) but statistically weak (t ≤ 1.04)."
        ],
        "table": {
          "headers": [
            "Model (Slides 47, 49, 52, 53)",
            "Role / Tuned Settings",
            "Val MSE×10⁴",
            "Test MSE×10⁴",
            "Test OOS R²",
            "Weekly Q5−Q1 (t)"
          ],
          "rows": [
            [
              "PCR",
              "Linear selection (5 comp)",
              "26.20",
              "21.89",
              "+0.02%",
              "+0.46% (1.41)"
            ],
            [
              "Random Forest",
              "Nonlinear selection (d=2, leaf=60, 300→500)",
              "26.25",
              "21.89",
              "+0.01%",
              "+0.36% (1.04)"
            ],
            [
              "Gradient Boosting",
              "Candidate (d=1, leaf=30, ν=0.01, 150)",
              "26.64",
              "21.88",
              "+0.04%",
              "+0.34% (0.87)"
            ],
            [
              "Decision Tree",
              "Candidate (d=1, leaf=30)",
              "26.30",
              "21.92",
              "−0.1%",
              "−0.01% (−0.06)"
            ]
          ]
        },
        "slideStart": 45,
        "slideEnd": 51,
        "slidePins": [
          {
            "p": 47,
            "lbl": "Slide 47 · Validation Selection"
          },
          {
            "p": 48,
            "lbl": "Slide 48 · MCQ"
          },
          {
            "p": 50,
            "lbl": "Slide 50 · Spread Table"
          },
          {
            "p": 51,
            "lbl": "Slide 51 · Single-Week Miss"
          }
        ],
        "takeawaysEn": [
          "On the HSI 80 weekly panel, validation selects Random Forest (Val MSE 26.25; Test OOS R² +0.01%; Spread +0.36%, t = 1.04)—gaps across families are tiny."
        ],
        "zhSummary": "恒指个股面板验证集选出随机森林，但各非线性家族误差非常接近（测试 OOS R² +0.01%），绝不能仅凭微小差异做过度推断。",
        "keepInMind": [
          "Slide 47: Validation selects Random forest, but all three losses are close—treat small differences cautiously.",
          "Slide 51: The selected model misses both sign and magnitude on one stock-week; evaluate over all 52 test weeks."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec04-q1",
            "badge": "Slide 48 · MCQ",
            "title": "Which Nonlinear Model Was Selected?"
          }
        ]
      },
      {
        "heading": "8. 为何非线性增益有限：信息集瓶颈与目标对齐",
        "headingEn": "8. Why Flexibility Gains Are Limited: Information Set & Objective",
        "paragraphs": [
          "Slide 56 点出了全讲最核心的实证启示：在恒指个股面板中，更复杂的非线性算法并未带来显著更大的测试期增益，原因有三：(1) 30 个技术指标本身信息高度重叠；(2) 拟合出的阈值可能只刻画了短暂的局部行情；(3) 算法再灵活，也无法弥补核心预测变量的缺失（more flexibility cannot compensate for a missing predictive variable）。",
          "因此，必须先在开发与验证阶段明确预测用途（Slide 54）：若目标是数值点预测，看 MSE 与 `OOS R²`；若目标是股票排序，看五分位价差；若目标是纯多头组合，则必须结合收益、风险、仓位约束与交易成本综合评估。"
        ],
        "paragraphsEn": [
          "Slide 56 summarizes why extra flexibility yields limited test gains: the 30 technical indicators overlap heavily, fitted thresholds may reflect short-lived episodes, and algorithmic flexibility cannot compensate for a missing predictive variable.",
          "Align evaluation with the investment mandate before testing (Slide 54): MSE/OOS R² for numerical expected returns, quintile spreads for ranking, and constrained return/risk/cost metrics for long-only portfolios."
        ],
        "slideStart": 52,
        "slideEnd": 56,
        "slidePins": [
          {
            "p": 53,
            "lbl": "Slide 53 · Information Bottleneck"
          },
          {
            "p": 55,
            "lbl": "Slide 55 · Takeaways"
          }
        ],
        "takeawaysEn": [
          "When linear and nonlinear models all cluster near zero OOS R² on the same 30 OHLCV features, the bottleneck is the information set, not model complexity."
        ],
        "zhSummary": "当线性与非线性模型在同一套 30 个量价特征上样本外表现都接近零时，真正的瓶颈是信息集（新数据与经济学特征），而非盲目堆叠更复杂的模型。"
      }
    ],
    "examTraps": [
      "仅含加性项的线性回归无法捕捉随另一变量改变正负号的交互效应（如低波动时动量正收益、高波动时动量负收益）；树模型通过连续分裂自然捕捉此类交互。",
      "直观、可解释的树分裂阈值（如通胀 2.5%）不自动等于稳定可投资的规律，必须核验叶节点支撑样本数、最小叶敏感性与跨期稳定性。",
      "Random Forest 在每次分裂随机抽取特征子集，目的不是提高单棵树的精度，而是降低树与树之间的相关性 ρ，使集成平均更有效地降低方差。",
      "Bagging 是并行在 bootstrap 样本上拟合后取平均（降方差），Gradient Boosting 是序列拟合残差并乘以学习率累加（降偏差）；二者都可使用树或线性回归作为基学习器。",
      "神经网络必须使用非线性激活函数；若仅堆叠线性层而不加非线性激活，多层网络仍等价于单一线性模型。",
      "Neural network 正则化（weight shrinkage）仅惩罚连接权重 W，不惩罚偏置项（biases）；Early stopping 依据验证集损失而非训练集损失决定停止轮数。",
      "股票面板 12,281 行只来自 156 个独立交易周，同周股票共享市场冲击，因此必须按日期整周切分，不可按行随机切分；检查树叶规模时也要关注独立周数。",
      "预选评估模型必须严格由验证集决定（如个股面板选 Random Forest），严禁在看到测试集 MSE 后改报 Gradient Boosting 或事后把两模型平均。",
      "算法灵活性无法替代有效的新信息源：当 30 个技术指标高度重叠或遭遇突发政策冲击时，复杂非线性模型同样会跑输简单基准。"
    ],
    "nextBridge": "完成线性与非线性收益预测的对比后，Class 5 将解决最后两道关键关卡：如何用通用可解释方法（Drop-to-Zero 重要性与响应曲线）打开黑箱，并将冻结的样本外预测转化为受约束、扣费后的组合权重、择时规则与 CAPM Alpha/Beta 检验。",
    "classroomContext": [
      "【课堂直觉示例】老师解释为何同一美国通胀阈值（约 2.5%）在港股呈现明显状态分化、而在内地 A 股失效：香港实行联系汇率制（HKD–USD peg），美联储利率与美国通胀周期直接传导至金管局政策与港股流动性；而中国内地处于不同宏观周期，套用美国通胀因子存在周期错配。",
      "【课堂直觉示例】关于模型与样本量匹配：老师提醒神经网络参数众多，只适合拥有上万条观测的个股面板，不应用于仅有 200 余个月观测的宏观大盘预测；且突发性重大政策转向（如 2024 年 9 月政策公告）超出纯统计模型边界，不可迷信“学了统计和 AI 就能直接稳赢市场”。"
    ],
    "pdfPath": "resources/slides/Lec04_Nonlinear_Machine_Learning.pdf",
    "totalSlides": 56
  },
  {
    "id": "lec05",
    "classNum": 5,
    "block": "Block 1",
    "priority": true,
    "titleEn": "Interpretable ML & Portfolio Decisions",
    "titleZh": "可解释机器学习与投资组合决策",
    "slidesRef": "Lec05 · 54 slides",
    "lectureQuestion": "如何向投资者透明解释线性与非线性模型的特征驱动逻辑，并将样本外预测转化为受约束、扣费后的组合权重、市场择时规则与 CAPM 风险调整绩效？",
    "lectureQuestionEn": "How do we transparently explain feature drivers across linear and nonlinear models, and translate frozen OOS forecasts into constrained, cost-adjusted portfolio weights, timing rules, and CAPM risk-adjusted performance?",
    "knowledgeChain": [
      "线性解读（OLS 显著性 vs. LASSO 筛选）与通用可解释工具（Drop-to-Zero / Response Curves）",
      "横截面组合：Top–Bottom 价差、Long-Only 与 Long-Short 授权约束",
      "三种权重映射规则、总/净敞口与波动率目标缩放",
      "复利财富、年化夏普比率、双边交易成本与最大回撤",
      "时间序列择时：二元择时 vs. Buy-and-Hold 与均值-方差连续仓位",
      "CAPM Alpha 与 Beta：分离市场敞口与真实超额能力"
    ],
    "sections": [
      {
        "heading": "1. 线性模型解释：OLS 统计显著性 vs. LASSO 预测筛选",
        "headingEn": "1. Interpreting Linear Models: OLS Significance vs. LASSO Selection",
        "paragraphs": [
          "在线性模型中，标准化系数直接给出每个特征变动一个训练集标准差时对预测收益的边际贡献（Slide 3–4）。以 `r̂^e = 0.10% + 0.30% z_mom − 0.20% z_vol` 为例，当 `z_mom = 1, z_vol = 0.5` 时，截距贡献 `+0.10%`、动量贡献 `+0.30%`、波动率贡献 `−0.10%`，总预测 `+0.30%`。即使波动率斜率在 5% 水平上不显著（`p = 0.42`），OLS 依然将其纳入预测。",
          "对比之下，LASSO 在验证选定惩罚下将波动率斜率精确置零、把动量收缩至 `+0.24%`（Slide 5）。核心区分在于：LASSO 筛选服务于预测误差控制，不等于统计显著性检验（p-value）。此外，周度动量排名（Slide 6）本身只是预测前的输入特征，既不是预测值，也不是特征重要性分数。"
        ],
        "paragraphsEn": [
          "In OLS, standardized slopes decompose each forecast into additive contributions (Slide 3–4); OLS still uses volatility (−0.20 pp, p = 0.42) even though it is statistically insignificant.",
          "By contrast, LASSO sets volatility to zero and shrinks momentum to +0.24 pp (Slide 5). Remember: LASSO selection concerns prediction, not statistical significance. Likewise, pre-week characteristic ranks (Slide 6) describe an input, not a forecast or importance score."
        ],
        "slideStart": 2,
        "slideEnd": 6,
        "slidePins": [
          {
            "p": 3,
            "lbl": "Slide 3 · OLS vs LASSO"
          },
          {
            "p": 5,
            "lbl": "Slide 5 · Prediction vs Inference"
          }
        ],
        "takeawaysEn": [
          "OLS p-values test in-sample coefficient significance; LASSO selects sparse predictors for out-of-sample prediction—a zero LASSO slope does NOT mean zero economic relevance."
        ],
        "zhSummary": "OLS p 值检验样本内统计显著性，LASSO 面向样本外预测做稀疏筛选；LASSO 将某变量系数压为零只说明它未进入当前稀疏规则，不代表它没有经济意义。"
      },
      {
        "heading": "2. 通用特征解释：Drop-to-Zero 重要性与响应曲线（Response Curves）",
        "headingEn": "2. Universal Interpretability: Drop-to-Zero Importance & Response Curves",
        "paragraphs": [
          "对于树集成与神经网络等非线性模型，无法直接读取单一斜率。课程采用 Gu, Kelly, and Xiu (2020 RFS) 的两套通用解释工具：",
          "第一，Drop-to-Zero Importance（置零法，Slides 7–9）：保持已拟合模型和观测数据完全不变（严禁重新拟合 refit！），将第 `j` 个中心化特征排名整列置零，计算拟合 `R²` 的下降幅度 `ΔR²_j = (SSE_{j=0} − SSE_full) / ∑(r_{i,t}^e)²`。以 Slide 8 为例：零基准平方误差为 `20`，完整模型 `SSE = 9.6`（`R² = 0.52`），动量置零后 `SSE = 11.2`（`R² = 0.44`），则 `ΔR²_mom = 0.08`（8 个百分点）。若出现负值，说明置零反而改善了拟合。须牢记四点限制：它是原始重要度分数而非占总重要度的比例；不含正负方向；高度相关的替代特征会分流并压低单个得分；它是训练集拟合诊断，不等于样本外精度。课程拟合模型中得分最高的三项特征为 market beta、dollar-volume trend 与 short-to-long volatility ratio。",
          "第二，Response Curves（响应曲线，Slides 10–12）：将所有其他中心化特征固定在参考值 `0`，仅连续变动目标特征 `j`，绘制模型预测值的变化轨迹。与重要性分数不同，响应曲线直观呈现方向与阈值（如 Slide 11 演示 `r̂^e = 0.10% + 0.40% max(0, m − v)` 在 `v = 0` 时，对 `m ≤ 0` 呈水平段 `0.10%`，`m > 0` 向上倾斜至 `0.30%`）。它刻画的是拟合规则本身，不代表因果关系。"
        ],
        "paragraphsEn": [
          "To interpret both linear and nonlinear models uniformly, EF5560 adopts two Gu, Kelly, and Xiu (2020 RFS) diagnostics:",
          "1. Drop-to-Zero Importance (Slides 7–9): keep the fitted model and data fixed (never refit), set one centered characteristic rank to zero, and compute the drop in fitted R². Example (Slide 8): zero-benchmark SSE = 20, full SSE = 9.6 (R² = 0.52), drop-momentum SSE = 11.2 (R² = 0.44) → ΔR² = 0.08 (8 pp). Caveats: raw scores (not shares), no direction, depressed by correlated substitutes, and training-fit diagnostics rather than OOS accuracy. Top features in the course fit: market beta, dollar-volume trend, and short-to-long volatility ratio.",
          "2. Response Curves (Slides 10–12): hold all other centered ranks at 0 and sweep one input to inspect direction and thresholds (e.g., flat for m ≤ 0 then upward-sloping). Response curves describe the fitted rule, not causality."
        ],
        "formula": {
          "en": "ΔR<sub>j</sub><sup>2</sup> = R<sub>full</sub><sup>2</sup> − R<sub>j=0</sub><sup>2</sup> = <span class=\"math-frac\"><span class=\"num\">SSE<sub>j=0</sub> − SSE<sub>full</sub></span><span class=\"den\">∑<sub>i,t</sub> (r<sub>i,t</sub><sup>e</sup>)<sup>2</sup></span></span>",
          "zh": "置零法特征重要性：固定已拟合模型不重估，将特征 j 置零后导致的拟合 R² 下降量"
        },
        "slideStart": 7,
        "slideEnd": 11,
        "slidePins": [
          {
            "p": 7,
            "lbl": "Slide 7 · Drop-to-Zero"
          },
          {
            "p": 8,
            "lbl": "Slide 8 · Worked Calc"
          },
          {
            "p": 10,
            "lbl": "Slide 10 · Response Curves"
          },
          {
            "p": 26,
            "lbl": "Slide 26 · MCQ"
          }
        ],
        "takeawaysEn": [
          "GKX Drop-to-Zero sets predictor j to 0 in the FROZEN fitted model (no refit) and measures ΔR²_j = R²_full − R²_drop j.",
          "Response curves (PDP) show how the MODEL's prediction changes with x_j holding other features fixed—never equate PDP with real-world causality or realized returns."
        ],
        "zhSummary": "置零法特征重要性在不重新拟合的前提下把第 j 个特征置零看 R² 下降多少；响应曲线（PDP）只反映模型内部的预测映射，不等于真实因果或实现收益。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec05-w1",
            "badge": "Slide 8 · Worked Calc",
            "title": "Drop-to-Zero Feature Importance"
          },
          {
            "kind": "inclass",
            "id": "ic-lec05-q2",
            "badge": "Slide 26 · MCQ",
            "title": "Drop-to-Zero Importance"
          },
          {
            "kind": "examB",
            "id": "examB-A4",
            "badge": "Exam B · A4",
            "title": "Interpreting a Non-Monotonic Response Curve"
          }
        ]
      },
      {
        "heading": "3. 横截面排序与多空 / 纯多头投资授权（Mandates）",
        "headingEn": "3. Cross-Sectional Forecast Sorts & Investment Mandates",
        "paragraphs": [
          "用模型预测值替代单一特征对股票排序，构成了从“单因子排序”到“预测排序”的跃迁（Slide 15）。等权做多最高预测组 `H`、等权做空最低预测组 `L` 的顶底价差 `r_t^{H−L}` 具有多头敞口 `+1`、空头敞口 `−1`，因此净敞口 `N = 0`、总敞口 `G = 2`；若标准化为单位总敞口（`G = 1`），则收益减半为 `(1/2) r_t^{H−L}`。需注意 dollar neutrality 并不意味着 beta neutrality 或行业中性。",
          "同一套股票排序可以服务两种完全不同的投资授权（Slide 17）：纯多头（Long-Only：`w_i ≥ 0, ∑w_i = 1`，全额投资，以跑赢基准为目标，受集中度与单股上限约束）与美元中性多空（Long-Short：`∑w_i = 0`，允许卖空，受融券可得性、保证金、借券成本与强制召回约束）。"
        ],
        "paragraphsEn": [
          "Sorting stocks by model forecasts replaces a single characteristic with a combined prediction (Slide 15). An equal-weighted top-minus-bottom spread r_t^{H−L} has net exposure N = 0 and gross exposure G = 2 (or 0.5 r_t^{H−L} at G = 1). Dollar neutrality does not imply beta or sector neutrality.",
          "The same ranking can serve a fully invested long-only mandate (w_i ≥ 0, ∑w_i = 1, judged vs. a benchmark under concentration limits) or a dollar-neutral long-short mandate (∑w_i = 0, facing borrow, margin, shorting costs, and recalls)."
        ],
        "formula": {
          "en": "r<sub>t</sub><sup>H−L</sup> = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">n<sub>H</sub></span></span> ∑<sub>i∈H</sub> r<sub>i,t</sub> − <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">n<sub>L</sub></span></span> ∑<sub>i∈L</sub> r<sub>i,t</sub> &nbsp;|&nbsp; r<sub>p,t</sub><sup>gross=1</sup> = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">2</span></span> r<sub>t</sub><sup>H−L</sup>",
          "zh": "顶底五分位多空价差（单位边际敞口 G=2，以及标准化至总敞口 G=1 的收益）"
        },
        "table": {
          "headers": [
            "Class 3 模型排序 (Slide 16, 52w Test)",
            "Mean Spread",
            "t-stat",
            "Hit Rate",
            "First Half / Second Half"
          ],
          "rows": [
            [
              "OLS",
              "+0.32%",
              "1.03",
              "55.8%",
              "−0.07% / +0.71%"
            ],
            [
              "Ridge",
              "+0.48%",
              "1.46",
              "53.8%",
              "+0.13% / +0.83%"
            ],
            [
              "LASSO / Elastic Net",
              "Constant forecast (all slopes = 0)",
              "—",
              "—",
              "无法排序"
            ],
            [
              "PCR (Val selected)",
              "+0.46%",
              "1.41",
              "55.8%",
              "−0.33% / +1.26%"
            ],
            [
              "PLS",
              "+0.42%",
              "1.26",
              "57.7%",
              "−0.35% / +1.19%"
            ]
          ]
        },
        "slideStart": 12,
        "slideEnd": 17,
        "slidePins": [
          {
            "p": 14,
            "lbl": "Slide 14 · Mandates"
          },
          {
            "p": 16,
            "lbl": "Slide 16 · Class 3 Sorted"
          }
        ],
        "takeawaysEn": [
          "Long-Only mandates track a benchmark with Net Exposure = 1; Long-Short dollar-neutral portfolios isolate cross-sectional spread with Net = 0 and Gross = 1 or 2.",
          "Constant forecasts (LASSO/EN on HSI) have zero dispersion and cannot be sorted into quintiles."
        ],
        "zhSummary": "多头组合（Long-Only）净敞口为 1，美元中性多空组合（Long-Short）净敞口为 0、聚焦横截面价差；常数预测无法形成有效多空排序。",
        "keepInMind": [
          "Slide 16: LASSO and Elastic Net are constant forecasts. PCR is the validation choice; Ridge has the highest observed spread."
        ],
        "tableEn": {
          "headers": [
            "Class 3 Model Sort (Slide 16, 52w Test)",
            "Mean Spread",
            "t-stat",
            "Hit Rate",
            "First Half / Second Half"
          ],
          "rows": [
            [
              "Ridge (Val-tuned)",
              "+0.48%",
              "1.46",
              "61.5%",
              "Positive in both halves (pre-cost)"
            ],
            [
              "PCR (Validation choice)",
              "+0.32%",
              "1.05",
              "55.8%",
              "Modest positive spread"
            ],
            [
              "PLS (1 component)",
              "+0.29%",
              "0.94",
              "53.8%",
              "Modest positive spread"
            ],
            [
              "LASSO / Elastic Net",
              "N/A",
              "N/A",
              "N/A",
              "Constant forecast (cannot rank)"
            ]
          ]
        }
      },
      {
        "heading": "4. 三种权重映射规则、敞口口径与波动率目标缩放",
        "headingEn": "4. Three Weighting Rules, Exposures & Volatility Targeting",
        "paragraphs": [
          "将每周截面预测值去均值 `s_i = r̂_i^e − r̄̂^e` 后，Slide 18 给出三种标准化至总敞口 `G = 1` 的权重构造方式。边界处理规则：若所有 `s_i = 0`（常数预测），多空规则必须直接设 `w_i = 0` 以避免 `0/0` 报错，纯多头偏离规则则保持基准权重 `w_i = b_i`。",
          "以 Slide 20 为例：四只股票去均值预测 `s = (0.3, 0.1, −0.1, −0.3)%`，`∑|s_j| = 0.8%`，按预测加权得 `w = (37.5%, 12.5%, −12.5%, −37.5%)`（`N = 0, G = 100%`），对应实现收益 `(2%, 1%, −1%, −2%)` 的组合收益为 `1.75%`。需注意总敞口 `G = ∑|w_i|` 相等并不等于风险相等；若允许波动率目标缩放（Volatility Targeting，Slide 19），可用滞后同频波动率估计 `k_{p,t−1} = σ_target / σ̂_{p,t−1}` 对权重缩放，但这会改变总敞口，必须满足杠杆与现金约束。"
        ],
        "paragraphsEn": [
          "After cross-sectionally demeaning forecasts s_i = r̂_i^e − r̄̂^e, Slide 18 defines three G = 1 weighting rules (if all s_i = 0, set w_i = 0 for long–short rules to avoid 0/0, and keep w_i = b_i for long-only tilt).",
          "Equal gross exposure G = ∑|w_i| does not equalize portfolio risk. Volatility targeting scales weights by k_{p,t−1} = σ_target / σ̂_{p,t−1} using lagged same-frequency volatility estimates, which alters gross exposure and must respect leverage and cash limits."
        ],
        "table": {
          "headers": [
            "权重规则 (Rule, G=1)",
            "权重公式 (Weights)",
            "利用的信息 (Uses)"
          ],
          "rows": [
            [
              "Quintile spread",
              "H 组 +1/(2n_H)，L 组 −1/(2n_L)，其余 0",
              "仅利用极端组的相对排序"
            ],
            [
              "Forecast weighted",
              "w_i = s_i / ∑_j |s_j|",
              "同时利用排序方向与预测幅度"
            ],
            [
              "Long-only tilt",
              "u_i = max(0, b_i + η s_i)；w_i = u_i / ∑_j u_j",
              "基准权重 b_i + 预测偏离强度 η（叠加仓位上限）"
            ]
          ]
        },
        "formula": {
          "en": "G = ∑<sub>i</sub> |w<sub>i</sub>|, &nbsp; N = ∑<sub>i</sub> w<sub>i</sub> &nbsp;|&nbsp; k<sub>p,t−1</sub> = <span class=\"math-frac\"><span class=\"num\">σ<sub>target</sub></span><span class=\"den\">σ̂<sub>p,t−1</sub></span></span>, &nbsp; w<sub>p,t−1</sub><sup>scaled</sup> = k<sub>p,t−1</sub> w<sub>p,t−1</sub>",
          "zh": "总敞口 G（绝对权重和）、净敞口 N（权重代数和）以及基于滞后波动率的仓位缩放因子"
        },
        "slideStart": 18,
        "slideEnd": 22,
        "slidePins": [
          {
            "p": 19,
            "lbl": "Slide 19 · Gross & Net"
          },
          {
            "p": 20,
            "lbl": "Slide 20 · Weights Calc"
          },
          {
            "p": 21,
            "lbl": "Slide 21 · Full Calc"
          }
        ],
        "takeawaysEn": [
          "Forecast-weighted rule sets w_i = s_i / ∑|s_j| so Gross Exposure G = ∑|w_i| = 1 and Net Exposure N = ∑w_i.",
          "Volatility targeting scales portfolio weights inversely with forecast volatility to stabilize realized risk."
        ],
        "zhSummary": "信号加权规则按 w_i = s_i / ∑|s_j| 归一化，总敞口 G=∑|w_i| 衡量杠杆规模，净敞口 N=∑w_i 衡量净多空方向；波动率目标法按预测波动反向缩放仓位。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec05-c1",
            "badge": "Slide 21 · Calc",
            "title": "Forecast-Weighted Positions"
          },
          {
            "kind": "inclass",
            "id": "ic-lec05-q3",
            "badge": "Slide 27 · MCQ",
            "title": "Portfolio Weights and Exposure"
          },
          {
            "kind": "examA",
            "id": "examA-A6",
            "badge": "Exam A · A6",
            "title": "Gross & Net Exposure"
          }
        ],
        "tableEn": {
          "headers": [
            "Weighting Rule (G = 1)",
            "Weight Formula",
            "Information Used"
          ],
          "rows": [
            [
              "Equal-weight quintiles",
              "±1/(2N_Q) in Q5 / Q1",
              "Top & bottom group membership only"
            ],
            [
              "Rank-weighted",
              "Proportional to centered rank",
              "Full cross-sectional order"
            ],
            [
              "Forecast-weighted",
              "w_i = s_i / ∑|s_j|",
              "Both sign and magnitude of signal s_i"
            ]
          ]
        }
      },
      {
        "heading": "5. 复利财富、年化风险收益指标与最大回撤",
        "headingEn": "5. Compounded Wealth, Annualized Metrics & Maximum Drawdown",
        "paragraphs": [
          "评价组合不能只看单期平均收益，还必须追踪复利财富路径 `W_T = ∏_{t=1}^T (1 + r_{p,t})`。Slide 24 的经典算例：首月 `+10%`、次月 `−10%`，算术平均收益为 `0%`，但复利终值 `W_2 = 1.10 × 0.90 = 0.99`（实际亏损 1%）。算术均值刻画单期平均回报并用于计算夏普比率，复利路径才反映真实资本增值。",
          "跨策略比较需统一折算至年化口径（月频 `K = 12`，周频 `K = 52`）。注意平方根年化（`√K`）假设忽略了收益序列相关性，且计算夏普比率必须用超额收益（扣除无风险利率）并乘以 `√K`（绝不可乘以 `K`）。最大回撤（Maximum Drawdown，Slide 44）衡量从历史最高点到谷底的最大累计跌幅，识别历史高点时必须包含初始财富 `1`。"
        ],
        "paragraphsEn": [
          "Always inspect compounded wealth W_T = ∏(1 + r_{p,t}) alongside mean return: +10% then −10% yields 0% arithmetic mean but W_2 = 0.99 (−1% loss). Arithmetic mean excess return enters the Sharpe ratio; compounded wealth measures actual capital growth.",
          "Annualize consistently with K = 12 (monthly) or K = 52 (weekly): scale Sharpe by √K (never K) using excess return (never total return), noting √K ignores serial dependence. Maximum drawdown measures the largest peak-to-trough drop, including initial wealth 1 when computing the running peak."
        ],
        "table": {
          "headers": [
            "指标 (Statistic, Slide 23 & 44)",
            "定义公式 (K=12 月频 / K=52 周频)",
            "关键注意事项"
          ],
          "rows": [
            [
              "Annualized arithmetic mean",
              "K · r̄_p",
              "不等于复利年化增长率"
            ],
            [
              "Annualized volatility",
              "√K · s(r_p)",
              "忽略序列相关性"
            ],
            [
              "Annualized Sharpe ratio",
              "√K · (r̄_p − r̄_f) / s(r_p − r_f)",
              "分子必用超额收益，乘 √K 而非 K"
            ],
            [
              "Compound annual return (CAGR)",
              "[∏_{t=1}^T (1 + r_{p,t})]^{K/T} − 1",
              "反映真实资本复利增速"
            ],
            [
              "Maximum drawdown",
              "min_t [ W_t / max(1, W_1, …, W_t) − 1 ]",
              "历史峰值必须包含初始本金 1"
            ]
          ]
        },
        "slideStart": 23,
        "slideEnd": 28,
        "slidePins": [
          {
            "p": 24,
            "lbl": "Slide 24 · Compounded Wealth"
          },
          {
            "p": 25,
            "lbl": "Slide 25 · Sharpe MCQ"
          }
        ],
        "takeawaysEn": [
          "Compounded wealth W_T = W_0 ∏(1+r_t) suffers volatility drag (+10% then −10% = 0.99 despite 0% arithmetic mean).",
          "Maximum Drawdown MDD = (Peak − Subsequent Trough) / Peak (include initial wealth = 1 as a candidate peak); annualize weekly Sharpe by × √52."
        ],
        "zhSummary": "波动会拖累复利财富（先涨 10% 再跌 10% 仅剩 0.99）；最大回撤必须把初始财富 1 纳入历史峰值候选；周度夏普年化乘 √52。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec05-w3",
            "badge": "Slide 24 · Worked Calc",
            "title": "Average Return vs. Compounded Wealth"
          },
          {
            "kind": "inclass",
            "id": "ic-lec05-q1",
            "badge": "Slide 25 · MCQ",
            "title": "Annualized Sharpe Ratio"
          },
          {
            "kind": "examB",
            "id": "examB-A5",
            "badge": "Exam B · A5",
            "title": "Maximum Drawdown Calculation"
          }
        ],
        "tableEn": {
          "headers": [
            "Statistic (Slides 23 & 44)",
            "Formula (K=12 Monthly / K=52 Weekly)",
            "Key Caveat"
          ],
          "rows": [
            [
              "Compounded wealth",
              "W_T = W_0 ∏(1 + r_t)",
              "Volatility drags compounded wealth below arithmetic mean"
            ],
            [
              "Annualized Sharpe",
              "SR_ann = (r̄^e / σ) × √K",
              "Weekly Sharpe multiplies by √52; evaluate net of costs"
            ],
            [
              "Maximum Drawdown",
              "MDD = (Peak − Subsequent Trough) / Peak",
              "Include initial wealth = 1 as a candidate peak"
            ]
          ]
        }
      },
      {
        "heading": "6. 交易成本与毛 / 净夏普比率",
        "headingEn": "6. Transaction Costs & Gross vs. Net Sharpe Ratio",
        "paragraphs": [
          "交易成本按每次买入与卖出的双边成交金额计算（Slides 41–42）。假设单边费率为 `10 bp = 0.10% = 0.001`，某组合从 `(50% A, 50% B)` 调仓至 `(70% A, 30% B)`，买入 20% + 卖出 20% = 40% 双边换手，成本为 `0.001 × (0.20 + 0.20) = 0.04%`（对 HK$100 万组合即 HK$400）。",
          "当每期扣除相同的固定比例交易成本时（如每周固定扣 `0.04%`），周均毛超额收益从 `0.20%` 降至净超额收益 `0.16%`，而减去常数不会改变收益波动率（仍为 `2.00%`）。结果年化夏普比率从毛夏普 `0.72` 直接下滑至净夏普 `0.58`。高换手策略在扣费后优势可能迅速消失。"
        ],
        "paragraphsEn": [
          "Transaction costs apply to both purchases and sales (two-sided traded value, Slides 41–42). At 10 bp (0.001) per side, buying 20% and selling 20% costs 0.001 × 0.40 = 0.04% (HK$400 on a HK$1M portfolio).",
          "Deducting a constant cost each week lowers mean excess return (0.20% → 0.16%) while leaving volatility unchanged (2.00%), dropping annualized Sharpe from 0.72 gross to 0.58 net."
        ],
        "formula": {
          "en": "Cost = c × (Buy% + Sell%) &nbsp;|&nbsp; SR<sub>net</sub> = <span class=\"math-frac\"><span class=\"num\">r̄<sub>gross</sub><sup>e</sup> − Cost</span><span class=\"den\">s(r<sup>e</sup>)</span></span> √K",
          "zh": "双边换手交易成本与扣费后年化净夏普比率（固定每期成本只压低分子，不改变分母波动率）"
        },
        "slideStart": 40,
        "slideEnd": 44,
        "slidePins": [
          {
            "p": 41,
            "lbl": "Slide 41 · 10 bp Costs"
          },
          {
            "p": 43,
            "lbl": "Slide 43 · Net Sharpe Calc"
          }
        ],
        "takeawaysEn": [
          "Two-sided turnover cost = (Buy% + Sell%) × c (e.g. 10 bp = 0.001); high turnover can wipe out a positive gross spread.",
          "Always evaluate Net Sharpe (after costs) vs. Gross Sharpe (Slide 43: 0.72 → 0.58)."
        ],
        "zhSummary": "双边换手成本按（买入比例 + 卖出比例）× 单边费率计算；高换手会迅速吞噬毛收益，实盘必须看扣费后净夏普比率（0.72 → 0.58）。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec05-w5",
            "badge": "Slide 41 · Worked Calc",
            "title": "Transaction Costs (10 bp)"
          },
          {
            "kind": "inclass",
            "id": "ic-lec05-c2",
            "badge": "Slide 43 · Calc",
            "title": "Trading Costs and Net vs. Gross Sharpe"
          },
          {
            "kind": "examA",
            "id": "examA-A5",
            "badge": "Exam A · A5",
            "title": "Transaction Costs & Weekly Sharpe Ratio"
          }
        ]
      },
      {
        "heading": "7. 市场择时（Market Timing）：二元规则与 Buy-and-Hold 对比",
        "headingEn": "7. Market Timing: Binary Rule vs. Buy-and-Hold",
        "paragraphs": [
          "从横截面选股切换到时间序列择时，核心问题变为“当下应持有多少市场敞口”，投资基准随之变为全程满仓的 Buy-and-Hold（`w_{t−1}^{BH} = 1`）。课程先检验最简单的二元择时规则（Slides 30–31）：用 Class 2 的三因子 OLS 对数收益预测 `ℓ̂_{m,t}` 与训练集均值 `ℓ̄_train` 比较——高于均值则下月满仓市场（`w_{t−1} = 1`），否则持有零收益现金（`w_{t−1} = 0`）。注意：建模与 OOS 损失计算用对数收益，组合投资算术必须转换为简单收益 `exp(ℓ_{m,t}) − 1`；且择时阈值是 `ℓ̄_train`，不是 MA(12)。",
          "60 个月三市场实证（Slides 32 & 35）揭示了极其关键的教训：尽管三因子 OLS 在三个市场均击败了 MA(12) 的 MSE，但择时策略在美股与港股都明显跑输 Buy-and-Hold，仅在沪深 300 胜出。原因在于“选对了哪些月份持仓”远比“持仓频率”重要：CSI 300 空仓躲过了月均 `−0.6%` 的 10 个月，而港股持仓的 25 个月月均 `−0.9%`、空仓的 35 个月反而月均 `+0.4%`。"
        ],
        "paragraphsEn": [
          "Time-series market timing asks how much market exposure to hold, benchmarked against always-invested Buy-and-Hold. The binary rule holds the market (w_{t−1} = 1) when OLS log-return forecast ℓ̂_{m,t} exceeds the training mean ℓ̄_train (not MA(12)), else holds zero-return cash, converting log returns to simple returns for portfolio arithmetic.",
          "Across the 60-month test (Slides 32 & 35), OLS beats MA(12) on MSE everywhere yet binary timing trails Buy-and-Hold in the U.S. and HKSAR, winning only in CSI 300. Which months are held matters far more than how often."
        ],
        "formula": {
          "en": "w<sub>t−1</sub> = I{ ℓ̂<sub>m,t</sub> > ℓ̄<sub>train</sub> } ∈ {0, 1}, &nbsp; r<sub>p,t</sub><sup>timing</sup> = w<sub>t−1</sub> [ exp(ℓ<sub>m,t</sub>) − 1 ]",
          "zh": "二元择时规则：预测对数收益高于训练集均值则满仓，否则空仓；组合收益用简单收益核算"
        },
        "table": {
          "headers": [
            "Market (Slides 32 & 35, 60m Test)",
            "BH Ann. Mean (SR)",
            "Timing Ann. Mean (SR)",
            "Exposure",
            "Terminal Wealth (BH vs. Timing)"
          ],
          "rows": [
            [
              "U.S. (SPY)",
              "13.8% (0.87)",
              "7.1% (0.51)",
              "75.0%",
              "Timing trails BH"
            ],
            [
              "HKSAR (Hang Seng)",
              "−1.7% (−0.07)",
              "−4.7% (−0.24)",
              "41.7% (25m held avg −0.9%)",
              "0.79 vs. 0.72"
            ],
            [
              "Chinese Mainland (CSI 300)",
              "0.6% (0.03)",
              "1.8% (0.11)",
              "83.3% (10m cash avg −0.6%)",
              "0.95 vs. 1.02"
            ]
          ]
        },
        "slideStart": 29,
        "slideEnd": 35,
        "slidePins": [
          {
            "p": 32,
            "lbl": "Slide 32 · Timing vs B&H"
          },
          {
            "p": 33,
            "lbl": "Slide 33 · 3 Paths"
          },
          {
            "p": 35,
            "lbl": "Slide 35 · HSI vs CSI 300"
          }
        ],
        "takeawaysEn": [
          "Binary market timing (hold when r̂^e > 0) can beat MA(12) on MSE yet still trail Buy-and-Hold in rising markets (U.S. 7.1% vs. 13.8%).",
          "Which months are held vs. skipped decides whether timing helps (CSI 300) or hurts (HSI, U.S.)."
        ],
        "zhSummary": "样本外 MSE 赢基准不等于择时策略赢买入持有：美股与港股二元择时均跑输买入持有，而沪深 300 因避开下跌月跑赢。",
        "keepInMind": [
          "Slide 32: OLS beats MA(12) on MSE, but timing trails buy-and-hold in the U.S. and HKSAR.",
          "Slide 35: CSI 300 avoids months averaging −0.6% and finishes ahead; Hang Seng skips months averaging +0.4% and finishes behind."
        ]
      },
      {
        "heading": "8. 均值-方差连续仓位配置（Mean–Variance Position Sizing）",
        "headingEn": "8. Mean–Variance Continuous Position Sizing",
        "paragraphs": [
          "二元 0/1 切换过于生硬。均值-方差连续仓位规则在 `0 ≤ w ≤ 1` 约束下最大化期望超额收益减去风险惩罚，给出闭式最优权重 `w*_{t−1} = max(0, min(1, μ̂_t / (γ σ̂_t²)))`，未投资资金赚取同期美国 3 个月国债无风险收益（Slide 36）。对于正向预测，滞后波动率越大仓位越低；负向预测则仓位截断为 `0`。",
          "以 2023 年 8 月 SPY 为例（Slide 37）：Gradient Boosting 预测超额收益 `0.337%`，滞后年化波动率 `19.09%`（折算月方差 `(19.09%/√12)²`），风险厌恶系数 `γ = 5`，得最优仓位 `w ≈ 22.2%`。在 60 个月美股测试中（Slide 38，零成本），Gradient Boosting 连续仓位虽因平均敞口较低使复利年化收益（`11.1%`）低于 Buy-and-Hold（`13.3%`），但将年化波动率从 `15.9%` 压低至 `9.1%`，从而把夏普比率提升至 `0.81`（高于 BH 的 `0.65` 与 LASSO 的 `0.57`），代价是月均换手率升至 `23.2%`。"
        ],
        "paragraphsEn": [
          "Constrained mean–variance sizing (0 ≤ w ≤ 1) sets continuous market weight w*_{t−1} = max(0, min(1, μ̂_t / (γ σ̂_t²))), with uninvested cash earning the 3-month U.S. Treasury rate (Slide 36). Higher forecast variance scales down positive bets; negative forecasts yield zero equity weight.",
          "Worked Aug 2023 example (Slide 37): μ̂ = 0.337%, annualized vol = 19.09%, γ = 5 → monthly variance (19.09%/√12)² → w ≈ 22.2%. Over Jul 2021–Jun 2026 (Slide 38, zero costs), Gradient Boosting cuts volatility from 15.9% to 9.1% and raises Sharpe to 0.81 (vs. 0.65 BH and 0.57 LASSO), though with 23.2% turnover."
        ],
        "formula": {
          "en": "w<sub>t−1</sub>* = max( 0, min( 1, <span class=\"math-frac\"><span class=\"num\">μ̂<sub>t</sub></span><span class=\"den\">γ σ̂<sub>t</sub><sup>2</sup></span></span> ) )",
          "zh": "受约束均值-方差最优市场仓位（μ̂_t 为月度预期超额收益，σ̂_t² 为月度方差，γ > 0 为风险厌恶系数）"
        },
        "table": {
          "headers": [
            "U.S. Strategy (Slide 38, Jul 2021–Jun 2026)",
            "CAGR",
            "Ann. Vol.",
            "Sharpe Ratio",
            "Turnover"
          ],
          "rows": [
            [
              "Buy and hold",
              "13.3%",
              "15.9%",
              "0.65",
              "0.0%"
            ],
            [
              "LASSO",
              "4.9%",
              "2.3%",
              "0.57",
              "4.6%"
            ],
            [
              "Gradient boosting",
              "11.1%",
              "9.1%",
              "0.81",
              "23.2%"
            ]
          ]
        },
        "slideStart": 36,
        "slideEnd": 39,
        "slidePins": [
          {
            "p": 37,
            "lbl": "Slide 37 · MV Weight Calc"
          },
          {
            "p": 38,
            "lbl": "Slide 38 · Sizing Table"
          }
        ],
        "takeawaysEn": [
          "Constrained Mean–Variance sizing scales exposure continuously by w = r̂^e / (γ · σ²), clipped to [0, 1] (no leverage, no shorting).",
          "Higher risk aversion γ or higher variance σ² shrinks position size smoothly instead of jumping 0↔1."
        ],
        "zhSummary": "均值-方差择时将仓位连续缩放为预测超额收益除以（风险厌恶系数 γ × 月度方差），并截断在 [0, 1]，避免二元择时的剧烈跳变。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec05-w4",
            "badge": "Slide 37 · Worked Calc",
            "title": "Mean-Variance Market-Timing Weight"
          }
        ]
      },
      {
        "heading": "9. CAPM Alpha 与 Beta：分离市场敞口与真实超额能力",
        "headingEn": "9. CAPM Alpha & Beta: Separating Market Exposure from Skill",
        "paragraphs": [
          "沿用 1990 年诺贝尔经济学奖得主 Harry Markowitz（均值-方差组合与有效前沿）与 William Sharpe（CAPM 与 Beta；与 Merton Miller 共享）的经典框架，CAPM 回归 `r_{p,t} − r_{f,t} = α + β_M (r_{m,t} − r_{f,t}) + ε_t` 将组合超额收益拆分为两部分：Beta（`β_M`）衡量对本地市场超额收益的敏感度，Alpha（`α`）衡量扣除市场敞口贡献后的多期平均超额收益。",
          "务必区分单期异常收益（`abnormal return = R_p − R_CAPM`，包含随机残差 `ε_t`）与多期统计估计的截距 `α`：单周跑赢 CAPM 基准（如 Slide 49：`R_f = 0.10%, MKT−RF = 1.00%, β = 1.10 → R_CAPM = 1.20%`，实得 `1.40%` 即异常收益 `+0.20%`）绝不等于存在正 CAPM alpha。评估必须采用本地市场基准，且须看 t 统计量：三市场二元择时策略的年化 CAPM alpha 均在统计上无法与零区分（Slide 50）；而在恒指五大权重股的 156 周实证中（Slide 52，Newey–West(4)），Beta 差异悬殊（汇丰 `0.53`、阿里巴巴 `1.59`），汇丰（`α = +32.4%, t = 3.61`）与建行（`α = +20.3%, t = 2.19`）样本内 alpha 显著，而腾讯、阿里与友邦均不显著。"
        ],
        "paragraphsEn": [
          "Building on 1990 Nobel laureates Harry Markowitz and William Sharpe (shared with Merton Miller), the CAPM regression separates market exposure (β_M) from average risk-adjusted excess return (α) using the local market benchmark.",
          "Never confuse a single-period abnormal return (R_p − R_CAPM, which includes noise ε_t) with multi-period CAPM alpha. Across all three timing strategies (Slide 50), estimated CAPM alphas are statistically indistinguishable from zero. Among five large HSI constituents (Slide 52, 156 weeks, Newey–West(4)), betas vary sharply (0.53 for HSBC to 1.59 for Alibaba), and alpha depends heavily on the sample and benchmark."
        ],
        "formula": {
          "en": "r<sub>p,t</sub> − r<sub>f,t</sub> = α + β<sub>M</sub>(r<sub>m,t</sub> − r<sub>f,t</sub>) + ε<sub>t</sub> &nbsp;|&nbsp; R<sup>CAPM</sup> = R<sub>f</sub> + β<sub>M</sub>(MKT − RF)",
          "zh": "CAPM 绩效归因回归：Beta 反映随市场波动的敞口，Alpha 为扣除本地市场风险贡献后的平均超额收益"
        },
        "table": {
          "headers": [
            "本地市场二元择时 (Slide 50, 60m Test)",
            "Annualized α",
            "t(α)",
            "β_M",
            "R²"
          ],
          "rows": [
            [
              "U.S.: S&P 500 (adjusted SPY)",
              "−4.05%",
              "−1.23",
              "0.74",
              "72.6%"
            ],
            [
              "HKSAR: Hang Seng",
              "−4.77%",
              "−0.92",
              "0.67",
              "66.9%"
            ],
            [
              "Chinese Mainland: CSI 300",
              "+1.10%",
              "0.40",
              "0.87",
              "87.4%"
            ]
          ]
        },
        "slideStart": 45,
        "slideEnd": 54,
        "slidePins": [
          {
            "p": 48,
            "lbl": "Slide 48 · Alpha vs Beta"
          },
          {
            "p": 49,
            "lbl": "Slide 49 · CAPM Calc"
          },
          {
            "p": 50,
            "lbl": "Slide 50 · Local Benchmark"
          },
          {
            "p": 52,
            "lbl": "Slide 52 · HSI Constituents"
          }
        ],
        "takeawaysEn": [
          "CAPM separates market exposure (β) from average excess intercept (α); always regress against the matching local market benchmark.",
          "Alpha is a multi-period regression intercept (never a single-period residual); Slide 50 shows none of the 3 markets' timing alphas is statistically different from zero."
        ],
        "zhSummary": "CAPM 必须使用对应的本地市场基准；Beta 刻画随市场波动的敏感度，Alpha 是多期平均截距（不是单期残差），三市场择时 Alpha 均不显著异于零。",
        "keepInMind": [
          "Slide 48: Beta changes the response to market moves. Alpha is the intercept, estimated as an average across months—neither is a one-month residual.",
          "Slide 50: Chinese mainland has the only positive alpha estimate, but none is statistically distinguishable from zero."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec05-c3",
            "badge": "Slide 49 · Calc",
            "title": "What Is the CAPM Benchmark Return?"
          },
          {
            "kind": "examA",
            "id": "examA-A4",
            "badge": "Exam A · A4",
            "title": "CAPM Fitted Excess Return"
          },
          {
            "kind": "examB",
            "id": "examB-A6",
            "badge": "Exam B · A6",
            "title": "Local-Market CAPM Benchmark"
          }
        ],
        "tableEn": {
          "headers": [
            "Local-Market Binary Timing (Slide 50, 60m Test)",
            "Annualized α",
            "t(α)",
            "β_M",
            "R²"
          ],
          "rows": [
            [
              "U.S. (SPY)",
              "−2.1%",
              "−0.58",
              "0.67",
              "0.69"
            ],
            [
              "HKSAR (HSI)",
              "−2.6%",
              "−0.62",
              "0.52",
              "0.51"
            ],
            [
              "Chinese Mainland (CSI 300)",
              "+3.9%",
              "0.78",
              "0.46",
              "0.45"
            ]
          ]
        }
      }
    ],
    "examTraps": [
      "LASSO 将某个特征斜率置零属于预测筛选规则，不等于统计显著性检验；OLS 即使某因子 p-value 不显著仍会将其用于预测计算。",
      "Drop-to-Zero 特征重要性必须在固定已拟合模型、严禁 refit 的前提下计算；它输出的是原始 ΔR² 分数（非占比之和），不含方向，且属于训练拟合诊断而非样本外精度。",
      "响应曲线（Response Curves）刻画的是已拟合规则在固定其他特征为 0 时的预测形态，不能解读为因果效应。",
      "Dollar-neutral（净敞口 N = 0）不等于 Beta-neutral 或行业中性；等总敞口（G = 1）也不等于不同策略具有相同的组合风险。",
      "当模型给出常数预测（所有去均值信号 s_i = 0）时，多空加权规则必须设 w_i = 0（避免 0/0），纯多头偏离规则保留基准权重 w_i = b_i。",
      "年化夏普比率必须用超额收益（r̄_p − r̄_f，非总收益）除以波动率再乘以 √K（月频 √12、周频 √52，绝不可直接乘以 K）；且夏普分子用算术均值，非复利年化收益。",
      "交易成本按双边成交额（Buy% + Sell%）乘以单边费率计算；每期扣除相同固定成本只会拉低平均收益，不会改变收益波动率。",
      "计算最大回撤（Maximum Drawdown）时，追踪历史最高财富峰值必须包含初始本金 1（max(1, W_1, …, W_t)）。",
      "二元市场择时在建模与 OOS 损失计算中用对数收益，但组合收益必须先转为简单收益 exp(ℓ_m,t) − 1 再乘仓位；且击败 MA(12) 的 MSE 不代表能跑赢 Buy-and-Hold。",
      "单期正向异常收益（R_p − R_CAPM > 0）包含随机残差 ε_t，不能证明长期 CAPM alpha 为正；估计 CAPM alpha 必须匹配本地市场基准并检验 t 统计量。"
    ],
    "nextBridge": "至此 Block 1（ML in Finance：数据时钟 → 回归与样本外设计 → 线性 ML → 非线性 ML → 可解释性与组合决策）全部收官；Block 2（Classes 6–12）将转向 FinTech 基础设施、区块链与数字资产、支付、借贷、网络安全与监管科技，延续同样的“机制—风险—控制”分析框架。",
    "classroomContext": [
      "【课堂直觉示例】老师用房贷类比超额收益（excess return）与零成本组合的直觉：相当于借钱投资股票，扣除需支付的无风险借款利率后剩下的部分才是超额收益。",
      "【课堂直觉示例】关于最大回撤的机构实践背景：老师指出对许多资管产品而言，一旦出现超过 10%–12% 的大幅回撤，往往会触发投资人集中赎回甚至基金清盘，因此回撤控制是实盘生存底线。",
      "【课堂直觉示例】老师用杠杆与反向 ETF 帮助理解 Beta 与 Alpha：2 倍挂钩指数的杠杆 ETF 天生拥有约 2 的市场 Beta，但按构造其 Alpha 为零；主动基金经理收取管理费所追求的，正是扣除低成本市场 Beta 后依然显著为正的 Alpha。"
    ],
    "pdfPath": "resources/slides/Lec05_Interpretable_Machine_Learning_and_Portfolio_Decisions.pdf",
    "totalSlides": 54
  }
];
