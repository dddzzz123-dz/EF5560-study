window.EF5560_LESSONS_BLOCK1 = [
  {
    "id": "c01-1",
    "block": "Block 1",
    "classNum": 1,
    "classTitle": "Financial Data & AI-Assisted Analysis",
    "priority": false,
    "shortTitle": "1.1 Relative-Value Trade & Data Alignment",
    "title": "PDD-JD 相对价值案例、复权价格与固定样本池",
    "slidesRef": "Lec01 · Slides 08–25",
    "concepts": [
      {
        "headEn": "A Financial AI Product Needs More Than a Model",
        "bodyEn": "Financial value comes from the full system: data, model, decision process, distribution, and controls. Which layer a firm controls decides what it can charge for.",
        "bodyZh": "金融 AI 的价值来自完整系统（数据、模型、决策、分发与控制）；企业掌控哪一层决定了收费能力。"
      },
      {
        "headEn": "Relative-Value Trade (Long PDD / Short JD)",
        "bodyEn": "The position direction comes from a business hypothesis, not a price z-score. It is dollar neutral, but it does not neutralize all China-consumer, currency, or firm-specific risks.",
        "bodyZh": "多空方向源自商业假设而非价格偏离；美元中性并不消除个股特质、汇率或行业残留风险。"
      },
      {
        "headEn": "Adjusted vs. Unadjusted Prices",
        "bodyEn": "A stock split changes the quoted price without creating an investor loss. A cash dividend creates a return even though the ex-dividend price falls. An adjusted series places prices on a comparable economic basis.",
        "bodyZh": "拆股改变报价但不造成亏损，分红除息价下跌但产生收益；复权价用于统一经济口径。"
      },
      {
        "headEn": "Common Calendar & Four Pre-Calculation Checks",
        "bodyEn": "Month-end labels create a common calendar across markets with different holidays. Before computing returns, inspect (1) table shape, (2) column names/types, (3) first and last three rows, and (4) missing values and summary stats.",
        "bodyZh": "月末标签可对齐不同市场日历；算收益前必查维度、列名类型、首尾三行及缺失/描述统计。"
      }
    ],
    "workedExample": {
      "title": "2-for-1 拆股下的未复权与复权收益率对比",
      "formulaHtml": "<span class=\"math-tag\">Raw Return</span> = <span class=\"math-frac\"><span class=\"num\">P<sub>t</sub> − P<sub>t−1</sub></span><span class=\"den\">P<sub>t−1</sub></span></span> &nbsp;|&nbsp; <span class=\"math-tag\">Adjusted Return</span> = <span class=\"math-frac\"><span class=\"num\">P<sub>t</sub><sup>adj</sup> − P<sub>t−1</sub><sup>adj</sup></span><span class=\"den\">P<sub>t−1</sub><sup>adj</sup></span></span>",
      "given": "某股票前一日收盘价为 $100，次日实施 2 拆 1 拆股，拆股后收盘价为 $51（无分红）。复权因子将前一日复权价调整为 $50。",
      "steps": "Step 1: 未复权收益率 = 51 / 100 − 1 = −49.0%（错误制造了巨额“暴跌”假象）。\nStep 2: 复权收益率 = 51 / 50 − 1 = +2.0%（真实反映投资者经济回报）。\n结论：分析历史收益与建模前必须确认使用复权口径。",
      "titleZh": "2-for-1 拆股下的未复权与复权收益率对比",
      "givenZh": "某股票前一日收盘价为 $100，次日实施 2 拆 1 拆股，拆股后收盘价为 $51（无分红）。复权因子将前一日复权价调整为 $50。",
      "stepsZh": "Step 1: 未复权收益率 = 51 / 100 − 1 = −49.0%（错误制造了巨额“暴跌”假象）。\nStep 2: 复权收益率 = 51 / 50 − 1 = +2.0%（真实反映投资者经济回报）。\n结论：分析历史收益与建模前必须确认使用复权口径。",
      "titleEn": "Unadjusted vs. Adjusted Return under a 2-for-1 Stock Split",
      "givenEn": "A stock closes at $100 yesterday, executes a 2-for-1 split today, and closes at $51 (no dividend). The split adjustment scales yesterday's adjusted price to $50.",
      "stepsEn": "Step 1 (Unadjusted): 51 / 100 − 1 = −49.0% (creates a false crash).\nStep 2 (Adjusted): 51 / 50 − 1 = +2.0% (true economic return). Always verify adjusted prices before modeling.",
      "formulaHtmlEn": "<span class=\"math-tag\">Raw Return</span> = <span class=\"math-frac\"><span class=\"num\">P<sub>t</sub> − P<sub>t−1</sub></span><span class=\"den\">P<sub>t−1</sub></span></span> &nbsp;|&nbsp; <span class=\"math-tag\">Adjusted Return</span> = <span class=\"math-frac\"><span class=\"num\">P<sub>t</sub><sup>adj</sup> − P<sub>t−1</sub><sup>adj</sup></span><span class=\"den\">P<sub>t−1</sub><sup>adj</sup></span></span>",
      "formulaHtmlZh": "未复权收益 = (当日收盘价 − 前日收盘价) / 前日收盘价 &nbsp;|&nbsp; 复权收益 = (当日复权价 − 前日复权价) / 前日复权价"
    },
    "distinction": {
      "titleEn": "Historical Window Gain ≠ Causal Proof of a Later Event",
      "bodyEn": "The PDD-JD window starts before JD Food Delivery launched. Positive full-window returns illustrate long-short return calculation; they do not prove food-delivery competition caused the outcome.",
      "bodyZh": "历史回测早于京东外卖启动，全区间正收益仅演示多空收益计算，不能证明外卖竞争是因果原因。"
    },
    "cases": [
      {
        "nameEn": "Long PDD / Short JD (156 Weeks)",
        "pointEn": "Starts 30 June 2023 (both indexed to 100); by 26 June 2026 PDD reaches 110.7 vs. JD. Illustrates relative-value thesis vs. backtest scope.",
        "pointZh": "2023-06-30 基期 100，演示相对价值逻辑与回测证据边界。"
      },
      {
        "nameEn": "240-Month Cross-Market Calendar",
        "pointEn": "SPY, Hang Seng, and CSI 300 share 240 month-end dates (2006-07 to 2026-06), but holidays, trading hours, and index rules still differ.",
        "pointZh": "美/港/A 股对齐 240 个月末，但休市、交易时段与指数规则仍有差异。"
      }
    ],
    "check": {
      "id": "chk-c01-1",
      "type": "mcq",
      "block": "Block 1",
      "titleZh": "固定样本池防止什么偏差",
      "titleEn": "What Does a Frozen Universe Protect?",
      "stemEn": "A researcher starts with the July 2023 HSTECH 30 constituents. When one stock delists, it is replaced by a company that joined the index in 2025 so that every week still has 30 stocks. What is the main problem?",
      "stemZh": "一名研究员以 2023 年 7 月恒生科技指数（HSTECH 30）成分股为起点。当其中一只股票退市时，研究员用一家 2025 年才纳入该指数的公司将其替换，以确保每周都有 30 只股票。这种做法的主要问题是什么？",
      "hint": "思考 2023 年的投资者是否可能知道哪家公司会在 2025 年入选指数。",
      "options": [
        {
          "key": "A",
          "en": "Future membership information changes the historical investment universe.",
          "zh": "未来的成分股信息改变了历史可投资样本池（引入前视与幸存者偏差）。"
        },
        {
          "key": "B",
          "en": "Weekly returns can no longer be computed for any surviving stock.",
          "zh": "其他存续股票将无法再计算周度收益率。"
        },
        {
          "key": "C",
          "en": "The replacement automatically removes all extreme returns.",
          "zh": "替换操作会自动消除样本中的所有极端收益率。"
        },
        {
          "key": "D",
          "en": "The market index must become equally weighted.",
          "zh": "市场指数因此被迫变成等权重编制。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "Using a 2025 index entrant to backfill an earlier delisting injects future information into historical dates, creating look-ahead and survivorship bias.",
      "whyCorrectZh": "用 2025 年才入选的公司回填早期退市空缺，相当于把未来才知道的成分股资格提前用于历史回测，破坏了历史可投资样本的真实性。",
      "distractors": [
        {
          "key": "B",
          "en": "Surviving stocks still have valid price series and weekly returns.",
          "zh": "存续股票本身的价格与周度收益率计算不受影响。"
        },
        {
          "key": "C",
          "en": "Replacing a delisted stock with a future winner actually biases returns upward rather than removing all extremes.",
          "zh": "替换并不会自动消除极端收益，反而往往人为抬高历史表现。"
        },
        {
          "key": "D",
          "en": "Constituent replacement is unrelated to index weighting methodology.",
          "zh": "样本替换与指数是否采用等权重编制无关。"
        }
      ]
    },
    "titleEn": "PDD-JD Relative-Value Trade & Calendar Alignment",
    "titleZh": "PDD-JD 相对价值案例与金融数据时间对齐"
  },
  {
    "id": "c01-2",
    "block": "Block 1",
    "classNum": 1,
    "classTitle": "Financial Data & AI-Assisted Analysis",
    "priority": false,
    "shortTitle": "1.2 Filing Dates & Frozen Universe",
    "title": "观察日与发布日、财报披露日与可比比率转化",
    "slidesRef": "Lec01 · Slides 26–41",
    "concepts": [
      {
        "headEn": "Observation Date ≠ Release Date",
        "bodyEn": "A date in a file is not automatically a date when investors could have known the value. Monthly macro series (e.g., UNRATE) are released after the reference month and may later be revised.",
        "bodyZh": "数据表中的观察日期不等于投资者实际看到数值的发布日；宏观指标存在发布滞后与事后修订。"
      },
      {
        "headEn": "Use the Filing Date, Not the Quarter End",
        "bodyEn": "Investors cannot use March-quarter statement fields in March if they were filed in May. The predictor must remain missing until its filing date, then persist until the next filing.",
        "bodyZh": "财报数据在公告日（Filing Date）前必须为空，公告日当天及之后方可进入交易决策。"
      },
      {
        "headEn": "Frozen Investment Universe",
        "bodyEn": "The July 2023 HSTECH 30 membership stays fixed across all 156 weeks. Replacing a delisted stock with a 2025 entrant leaks future membership information into historical returns.",
        "bodyZh": "成分股池须在起始日冻结；退市股保留缺失，严禁用后来新入选的股票回填替代。"
      }
    ],
    "workedExample": {
      "title": "宏观与财报数据发布滞后对齐示例",
      "formulaHtml": "t<sub>available</sub> = max(t<sub>obs</sub> + lag<sub>release</sub>, t<sub>filing</sub>) &lt; t<sub>forecast</sub>",
      "given": "某公司 2025 年 Q1 财报截止日为 2025-03-31，实际公告披露日为 2025-04-28；某国 3 月失业率观察月为 2025-03，官方发布日为 2025-04-04。现预测 2025-04-14 至 2025-04-18 一周的股票收益。",
      "steps": "Step 1: 检查 3 月失业率：发布日 2025-04-04 早于预测周起始日 2025-04-14，可以使用。\nStep 2: 检查 2025 Q1 财报：披露日 2025-04-28 晚于 2025-04-14，该周预测严禁使用 Q1 数据，必须沿用已披露的 2024 Q4 财报。\n结论：所有外部特征必须按发布日/披露日而非观察期/会计期末对齐。",
      "titleZh": "宏观与财报数据发布滞后对齐示例",
      "givenZh": "某公司 2025 年 Q1 财报截止日为 2025-03-31，实际公告披露日为 2025-04-28；某国 3 月失业率观察月为 2025-03，官方发布日为 2025-04-04。现预测 2025-04-14 至 2025-04-18 一周的股票收益。",
      "stepsZh": "Step 1: 检查 3 月失业率：发布日 2025-04-04 早于预测周起始日 2025-04-14，可以使用。\nStep 2: 检查 2025 Q1 财报：披露日 2025-04-28 晚于 2025-04-14，该周预测严禁使用 Q1 数据，必须沿用已披露的 2024 Q4 财报。\n结论：所有外部特征必须按发布日/披露日而非观察期/会计期末对齐。",
      "titleEn": "Aligning Macro Release Dates and Filing Dates",
      "givenEn": "A firm's 2025 Q1 quarter ends 2025-03-31 but is filed 2025-04-28; March unemployment (2025-03) is released 2025-04-04. Forecast week is 2025-04-14 to 2025-04-18.",
      "stepsEn": "Step 1 (Unemployment): Released 2025-04-04 < 2025-04-14 → usable.\nStep 2 (Q1 Filing): Filed 2025-04-28 > 2025-04-14 → NOT yet available; must carry forward 2024 Q4 figures.",
      "formulaHtmlEn": "t<sub>available</sub> = max(t<sub>obs</sub> + lag<sub>release</sub>, t<sub>filing</sub>) &lt; t<sub>forecast</sub>",
      "formulaHtmlZh": "数据可用时点 = max(观测期 + 发布滞后, 财报公告日) &lt; 预测起算时点（严防前视偏差）"
    },
    "distinction": {
      "titleEn": "Fiscal Period End ≠ Public Filing / Release Date",
      "bodyEn": "Before a filing date, the new statement must not appear; on or after the filing date, it may appear. Dating an annual report as 31 December injects look-ahead bias into early next-year forecasts.",
      "bodyZh": "报告期末日仅代表会计区间结束，公开披露日才决定信息何时可用于预测。"
    },
    "cases": [
      {
        "nameEn": "FRED Macro Timing (UNRATE, DGS10, DFF, CPI)",
        "pointEn": "Daily rates are aggregated to monthly means; macro reference months require an explicit release lag before entering forecasts.",
        "pointZh": "日频利率取月均值，宏观指标须按实际发布滞后对齐。"
      },
      {
        "nameEn": "HSTECH 30 / HSI 80 Fixed Universe",
        "pointEn": "Freezing constituents at the start date prevents survivorship and look-ahead bias.",
        "pointZh": "起始日固定股池防止幸存者偏差与未来信息泄漏。"
      }
    ],
    "check": {
      "id": "chk-c01-2",
      "type": "short_answer",
      "block": "Block 1",
      "titleZh": "财报与宏观数据的时点对齐诊断",
      "titleEn": "Point-in-Time Alignment of Macro and Accounting Data",
      "stemEn": "An analyst merges quarterly net income onto weekly stock returns using the fiscal quarter-end date (e.g., March 31) and uses raw net income in dollars as a cross-sectional predictor across large-cap and small-cap firms. (a) Identify the timing error and state the correct date-matching rule. (b) Explain why raw accounting levels should be transformed before cross-sectional comparison.",
      "stemZh": "一名分析师按会计季度末日期（如 3 月 31 日）将季度净利润合并到周度股票收益率表中，并直接以美元计价的净利润绝对额作为大盘股与小盘股的横截面预测变量。(a) 指出其中的时间对齐错误并给出正确匹配规则；(b) 解释为何在横截面比较前需转化会计绝对额。",
      "hint": "分别从“信息何时公开（披露日）”和“不同规模公司的可比性（比率/增长率）”两个维度作答。",
      "parts": [
        {
          "key": "a",
          "labelEn": "Timing error and correct date-matching rule",
          "labelZh": "时间对齐错误与正确匹配规则",
          "marks": 3
        },
        {
          "key": "b",
          "labelEn": "Why raw accounting levels must be transformed",
          "labelZh": "为何需转化会计绝对额",
          "marks": 2
        }
      ],
      "modelAnswerEn": "(a) Matching on quarter-end dates introduces look-ahead bias because financial statements are not publicly released until weeks later. The correct rule is to match each statement using its official filing/release date so a value is used only for forecast weeks starting strictly after disclosure. (b) Raw dollar net income reflects firm scale rather than relative profitability or valuation; scaling into comparable ratios (such as earnings-to-price or ROE) or growth rates allows meaningful cross-sectional comparison across firms of different sizes.",
      "modelAnswerZh": "(a) 按会计季度末日期合并会引入前视偏差（数据泄露），因为财报通常在季末数周后才正式披露。正确规则是按公告披露日（Filing Date）向后匹配，确保某期财报数据仅用于披露日之后开始的预测周。(b) 美元计价的净利润绝对额主要反映公司规模而非相对盈利能力或估值水平，需转化为比率（如盈利市值比、ROE）或增长率，才能在不同规模公司间进行有效横截面比较。",
      "rubric": [
        {
          "points": 1.5,
          "text": "指出按季末日对齐会导致前视偏差/未来信息泄露",
          "keywords": [
            "look-ahead",
            "leakage",
            "前视",
            "泄露",
            "未公开"
          ]
        },
        {
          "points": 1.5,
          "text": "明确提出应使用公告披露日（Filing Date）向后对齐",
          "keywords": [
            "filing date",
            "release date",
            "披露日",
            "发布日"
          ]
        },
        {
          "points": 2,
          "text": "说明绝对额混杂公司规模效应，需转化为比率或增长率以实现跨公司可比",
          "keywords": [
            "scale",
            "ratio",
            "comparable",
            "规模",
            "比率",
            "增长率",
            "可比"
          ]
        }
      ]
    },
    "titleEn": "Macro Release Lags, Filing Dates & Frozen Stock Universe",
    "titleZh": "宏观发布滞后、财报公告日与固定成分股池"
  },
  {
    "id": "c01-3",
    "block": "Block 1",
    "classNum": 1,
    "classTitle": "Financial Data & AI-Assisted Analysis",
    "priority": false,
    "shortTitle": "1.3 Forecast Clock & Leakage Checks",
    "title": "周度预测时钟、三行手工核验与五类泄露渠道",
    "slidesRef": "Lec01 · Slides 42–58",
    "concepts": [
      {
        "headEn": "Fix the Forecast Clock Before Coding",
        "bodyEn": "A predictor formula is not complete until its information date is specified. Every row is labelled by forecast week t; every predictor must be observable no later than week t−1.",
        "bodyZh": "未写明信息可用日期的预测公式是不完整的；预测第 t 周收益，特征最晚只能用到 t−1 周。"
      },
      {
        "headEn": "Three Weekly Stock Predictors",
        "bodyEn": "4-week momentum: P_{t−1}/P_{t−5} − 1; 4-week annualized volatility: √52 · sd(r_{t−4},…,r_{t−1}); 4-week MA gap: P_{t−1}/MA_4(t−1) − 1. Target is r_t = P_t/P_{t−1} − 1.",
        "bodyZh": "4 周动量、4 周波动率（×√52 年化）与 4 周均线偏离均严格滞后 1 周以预测第 t 周收益。"
      },
      {
        "headEn": "Three-Row Hand Check",
        "bodyEn": "Never trust a lead or lag without inspecting three consecutive rows by hand. An AI assistant can write syntactically valid code with the target shifted in the wrong direction.",
        "bodyZh": "AI 生成的代码语法正确但移位方向可能写反，必须手工抽查连续三行核对特征与目标日期。"
      }
    ],
    "workedExample": {
      "title": "三行周度预测时钟对齐核验",
      "formulaHtml": "Mom<sub>4,t</sub> = <span class=\"math-frac\"><span class=\"num\">P<sub>t−1</sub></span><span class=\"den\">P<sub>t−5</sub></span></span> − 1 &nbsp;|&nbsp; Target<sub>t</sub> = <span class=\"math-frac\"><span class=\"num\">P<sub>t</sub></span><span class=\"den\">P<sub>t−1</sub></span></span> − 1",
      "given": "某股票周五复权收盘价：第 1 周 $100，第 5 周 $110，第 6 周 $115.5，第 7 周 $112.035。构建第 6 周（t=6）的预测样本行。",
      "steps": "Step 1: 第 6 周目标收益率 Target_6 = P_6 / P_5 − 1 = 115.5 / 110 − 1 = +5.0%。\nStep 2: 第 6 周允许使用的 4 周动量特征 Mom_{4,6} = P_5 / P_1 − 1 = 110 / 100 − 1 = +10.0%（仅用至第 5 周收盘价）。\nStep 3: 核验第 7 周（t=7）：Target_7 = 112.035 / 115.5 − 1 = −3.0%，其动量特征才首次用到 P_6 = 115.5。\n结论：特征与目标之间严格错开一期，无时间重叠。",
      "titleZh": "三行周度预测时钟对齐核验",
      "givenZh": "某股票周五复权收盘价：第 1 周 $100，第 5 周 $110，第 6 周 $115.5，第 7 周 $112.035。构建第 6 周（t=6）的预测样本行。",
      "stepsZh": "Step 1: 第 6 周目标收益率 Target_6 = P_6 / P_5 − 1 = 115.5 / 110 − 1 = +5.0%。\nStep 2: 第 6 周允许使用的 4 周动量特征 Mom_{4,6} = P_5 / P_1 − 1 = 110 / 100 − 1 = +10.0%（仅用至第 5 周收盘价）。\nStep 3: 核验第 7 周（t=7）：Target_7 = 112.035 / 115.5 − 1 = −3.0%，其动量特征才首次用到 P_6 = 115.5。\n结论：特征与目标之间严格错开一期，无时间重叠。",
      "titleEn": "Three-Row Weekly Forecast Clock Verification",
      "givenEn": "Friday adjusted closes: Week 1 = $100, Week 5 = $110, Week 6 = $115.5, Week 7 = $112.035. Build the forecast row for Week 6 (t = 6).",
      "stepsEn": "Step 1: Target_6 = P_6 / P_5 − 1 = 115.5 / 110 − 1 = +5.0%.\nStep 2: Lagged 4-week momentum Mom_{4,6} = P_5 / P_1 − 1 = 110 / 100 − 1 = +10.0% (uses prices through Week 5 only).\nStep 3: Week 7 target (−3.0%) is the first row allowed to use P_6 = $115.5.",
      "formulaHtmlEn": "Mom<sub>4,t</sub> = <span class=\"math-frac\"><span class=\"num\">P<sub>t−1</sub></span><span class=\"den\">P<sub>t−5</sub></span></span> − 1 &nbsp;|&nbsp; Target<sub>t</sub> = <span class=\"math-frac\"><span class=\"num\">P<sub>t</sub></span><span class=\"den\">P<sub>t−1</sub></span></span> − 1",
      "formulaHtmlZh": "4 周滞后动量 = (第 t−1 周价 / 第 t−5 周价) − 1 &nbsp;|&nbsp; 预测目标 = 第 t 周收益"
    },
    "distinction": {
      "titleEn": "Cumulative Price Growth ≠ Investor Path Risk (Drawdown)",
      "bodyEn": "Two markets can reach the same cumulative return along very different paths. Price charts alone hide severe intermediate drawdowns.",
      "bodyZh": "相同累计涨幅可能伴随截然不同的中途回撤路径，必须单独评估回撤与波动。"
    },
    "cases": [
      {
        "nameEn": "Four Diagnostic Plots",
        "pointEn": "(1) Price through time (adjustments), (2) Returns (gaps/outliers), (3) Rolling volatility (time-varying risk), (4) Predictor vs. target (linearity/weakness).",
        "pointZh": "四类诊断图分别核查复权、极端值、时变波动与预测关系。"
      }
    ],
    "check": {
      "id": "chk-c01-3",
      "type": "mcq",
      "block": "Block 1",
      "titleZh": "识别特征构建中的数据泄露",
      "titleEn": "Identifying Data Leakage in Feature Construction",
      "stemEn": "To forecast weekly stock return r_t = P_t / P_{t-1} − 1, an analyst computes a 4-week momentum feature for row t. Which implementation introduces look-ahead data leakage?",
      "stemZh": "为了预测第 t 周股票收益率 r_t = P_t / P_{t-1} − 1，分析师为第 t 行样本计算 4 周动量特征。以下哪种做法会引入前视数据泄露？",
      "hint": "检查计算第 t 行特征时，是否用到了第 t 周收盘价 P_t 或未来的价格信息。",
      "options": [
        {
          "key": "A",
          "en": "Computing P_{t-1} / P_{t-5} − 1 using adjusted Friday closing prices.",
          "zh": "使用复权周五收盘价计算 P_{t-1} / P_{t-5} − 1。"
        },
        {
          "key": "B",
          "en": "Computing P_t / P_{t-4} − 1 without lagging the feature by one week.",
          "zh": "直接计算 P_t / P_{t-4} − 1 而未将特征滞后一周。"
        },
        {
          "key": "C",
          "en": "Checking three consecutive rows by hand to confirm predictors precede the target.",
          "zh": "手工核验连续三行数据，确认预测特征严格早于目标收益。"
        },
        {
          "key": "D",
          "en": "Computing 4-week rolling volatility from r_{t-4} through r_{t-1}.",
          "zh": "使用 r_{t-4} 至 r_{t-1} 计算 4 周滚动波动率。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "P_t / P_{t-4} − 1 includes the current week closing price P_t, which is also the numerator of the target r_t, directly leaking future outcome information into the predictor.",
      "whyCorrectZh": "P_t / P_{t-4} − 1 包含第 t 周的收盘价 P_t，而 P_t 正是目标收益率 r_t 的分子，导致当周尚未发生的未来结果直接泄露进特征。",
      "distractors": [
        {
          "key": "A",
          "en": "P_{t-1} / P_{t-5} − 1 uses only prices observable by the end of week t−1, so it has no leakage.",
          "zh": "P_{t-1} / P_{t-5} − 1 仅用到第 t−1 周及之前的已知价格，无泄露。"
        },
        {
          "key": "C",
          "en": "A three-row manual check is a safeguard that prevents leakage.",
          "zh": "三行手工核验正是防止泄露的有效检查手段。"
        },
        {
          "key": "D",
          "en": "Using returns r_{t-4} through r_{t-1} relies strictly on past realized returns before week t begins.",
          "zh": "仅用 r_{t-4} 至 r_{t-1} 完全基于预测周开始前的历史收益，无泄露。"
        }
      ]
    },
    "titleEn": "Weekly Forecast Clock, Predictors & Three-Row Leakage Check",
    "titleZh": "周度预测时钟、技术特征与防泄漏核查"
  },
  {
    "id": "c02-1",
    "block": "Block 1",
    "classNum": 2,
    "classTitle": "Regression & Return Predictability",
    "priority": false,
    "shortTitle": "2.1 Simple Regression & Uncertainty",
    "title": "分箱均值、斜率经济含义、显著性与残差诊断",
    "slidesRef": "Lec02 · Slides 01–27",
    "concepts": [
      {
        "headEn": "Reading a Regression in Units",
        "bodyEn": "α is the fitted return when x_{t−1} = 0; β is the fitted change in next-month return for a one-unit change in x_{t−1}. The line summarizes conditional association in this sample, not guaranteed future stability.",
        "bodyZh": "解读斜率必须带清单位（小数 vs 百分点）；回归描述的是样本内条件相关性。"
      },
      {
        "headEn": "Standard Error & p-Value Discipline",
        "bodyEn": "A standard error measures sampling variation across repeated samples. A large p-value does not prove the true slope is zero; a small p-value does not prove stability, causality, or economic profit.",
        "bodyZh": "大 p 值不证明真实效应为零；小 p 值不证明跨期稳定、因果成立或实盘盈利。"
      },
      {
        "headEn": "Low R² Is Normal in Short-Horizon Returns",
        "bodyEn": "R² summarizes the share of variance explained. Low in-sample R² is normal for monthly/weekly returns—it reflects that signal is weak relative to noise.",
        "bodyZh": "短周期收益回归中低 R² 属常态，反映金融市场信噪比极低。"
      },
      {
        "headEn": "Equal-Count Bins & Outliers",
        "bodyEn": "Equal-count binned plots reveal monotonicity, curvature, and influential tails, while a few crisis months can dominate squared-error OLS fits.",
        "bodyZh": "等频分箱图用于检查单调性与尾部异常值；极端危机月份易主导最小二乘拟合。"
      }
    ],
    "workedExample": {
      "title": "斜率经济单位与 t 统计量解读",
      "formulaHtml": "r̂ = β̂<sub>0</sub> + β̂<sub>1</sub> · x &nbsp;|&nbsp; t = <span class=\"math-frac\"><span class=\"num\">β̂<sub>1</sub></span><span class=\"den\">SE(β̂<sub>1</sub>)</span></span>",
      "given": "动量回归估计为 r̂ = 0.20 + 0.30m（r 与 m 均以百分点计），斜率标准误 SE = 0.10，样本内 R² = 0.03。",
      "steps": "Step 1: 计算 t 值 = 0.30 / 0.10 = 3.00（大于 1.96，在 5% 水平显著）。\nStep 2: 经济幅度：动量 m 每上升 1 个百分点，预测收益上升 0.30 个百分点。\nStep 3: 拟合度：R² = 0.03 说明仍有 97% 的收益波动未被该单因子解释。\n结论：显著性衡量估计精度，R² 衡量波动解释比例，二者回答不同问题。",
      "titleZh": "斜率经济单位与 t 统计量解读",
      "givenZh": "动量回归估计为 r̂ = 0.20 + 0.30m（r 与 m 均以百分点计），斜率标准误 SE = 0.10，样本内 R² = 0.03。",
      "stepsZh": "Step 1: 计算 t 值 = 0.30 / 0.10 = 3.00（大于 1.96，在 5% 水平显著）。\nStep 2: 经济幅度：动量 m 每上升 1 个百分点，预测收益上升 0.30 个百分点。\nStep 3: 拟合度：R² = 0.03 说明仍有 97% 的收益波动未被该单因子解释。\n结论：显著性衡量估计精度，R² 衡量波动解释比例，二者回答不同问题。",
      "titleEn": "Interpreting Regression Slope in Units & t-Statistic",
      "givenEn": "Fitted regression r̂ = 0.20 + 0.30m (both in percentage points), slope SE = 0.10, in-sample R² = 0.03.",
      "stepsEn": "Step 1: t = 0.30 / 0.10 = 3.00 (> 1.96, significant at 5%).\nStep 2: A 1-percentage-point rise in momentum raises forecast return by 0.30 percentage points.\nStep 3: R² = 0.03 means 97% of return variance remains unexplained—precision and R² answer different questions.",
      "formulaHtmlEn": "r̂ = β̂<sub>0</sub> + β̂<sub>1</sub> · x &nbsp;|&nbsp; t = <span class=\"math-frac\"><span class=\"num\">β̂<sub>1</sub></span><span class=\"den\">SE(β̂<sub>1</sub>)</span></span>",
      "formulaHtmlZh": "预测收益 = 截距 + 斜率 × 预测因子 &nbsp;|&nbsp; t 统计量 = 估计斜率 / 标准误"
    },
    "distinction": {
      "titleEn": "Statistical Significance (p < 0.05) ≠ High R² or OOS Forecast Power",
      "bodyEn": "A slope can be statistically significant (p < 0.05) while explaining only 3% of return variance; conversely, an insignificant slope (p = 0.12) can still beat MA(12) on a specific test sample.",
      "bodyZh": "显著性与拟合度、样本外误差分属不同维度：显著不代表 R² 高或样本外一定盈利。"
    },
    "cases": [
      {
        "nameEn": "Cross-Market Momentum Scatter (SPY / HSI / CSI 300)",
        "pointEn": "The same lagged-momentum regression produces three noisy clouds; a fitted slope in one market does not travel automatically across markets.",
        "pointZh": "相同动量回归在美/港/A 股表现各异，斜率不可直接跨市场套用。"
      }
    ],
    "check": {
      "id": "chk-c02-1",
      "type": "mcq",
      "block": "Block 1",
      "titleZh": "统计精度与模型拟合度的辨析",
      "titleEn": "Statistical Precision and Model Fit",
      "stemEn": "A return regression has a slope of 0.40, a standard error of 0.10, and an in-sample R² of 0.03. The reported p-value is below 0.05. Which interpretation is justified?",
      "stemZh": "某收益率回归的斜率为 0.40，标准误为 0.10，样本内 R² 为 0.03，报告的 p 值小于 0.05。以下哪项解释是合理的？",
      "hint": "区分 t 统计量 / p 值所衡量的“斜率精度”与 R² 所衡量的“总方差解释比例”。",
      "options": [
        {
          "key": "A",
          "en": "The positive association is statistically significant, but the model explains only a small share of return variation.",
          "zh": "正向关联具有统计显著性，但模型仅解释了收益率总波动的很小一部分。"
        },
        {
          "key": "B",
          "en": "The model must explain at least 40% of return variation.",
          "zh": "因为斜率为 0.40，模型必然解释了至少 40% 的收益波动。"
        },
        {
          "key": "C",
          "en": "The low R² means the slope cannot be statistically significant.",
          "zh": "R² 很低意味着斜率不可能统计显著。"
        },
        {
          "key": "D",
          "en": "The significant slope establishes that the model will forecast future returns accurately.",
          "zh": "显著的斜率足以证明该模型能够准确预测未来收益。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "With t = 0.40 / 0.10 = 4.0 (p < 0.05), the slope is precisely estimated as positive, yet R² = 0.03 indicates only 3% of in-sample return variance is explained.",
      "whyCorrectZh": "t = 0.40 / 0.10 = 4.0（p < 0.05）表明正向关系在统计上显著；同时 R² = 0.03 表明模型仅解释了 3% 的样本内收益方差。",
      "distractors": [
        {
          "key": "B",
          "en": "The slope (0.40) is a marginal effect in units, not the share of variance explained (R² = 3%).",
          "zh": "斜率 0.40 是边际变化幅度，不是解释方差比例（R² 仅为 3%）。"
        },
        {
          "key": "C",
          "en": "With large enough samples, a small R² can coexist with a highly significant slope.",
          "zh": "样本量足够大时，低 R² 完全可以与高统计显著性并存。"
        },
        {
          "key": "D",
          "en": "In-sample statistical significance does not guarantee out-of-sample forecasting accuracy.",
          "zh": "样本内显著并不保证样本外预测准确。"
        }
      ]
    },
    "titleEn": "Simple Regression: Units, Standard Errors & In-Sample R²",
    "titleZh": "简单回归：经济单位、标准误与样本内 R²"
  },
  {
    "id": "c02-2",
    "block": "Block 1",
    "classNum": 2,
    "classTitle": "Regression & Return Predictability",
    "priority": false,
    "shortTitle": "2.2 Multiple Regression & Scaling",
    "title": "多重共线性、仅用训练集标准化与沪深 300 宏观案例",
    "slidesRef": "Lec02 · Slides 28–36",
    "concepts": [
      {
        "headEn": "Holding Other Predictors Fixed",
        "bodyEn": "Multiple regression asks how returns vary with one predictor holding others fixed. Adding correlated controls can flip a slope's sign and size while increasing estimation noise.",
        "bodyZh": "多元回归控制其他变量不变；引入相关变量会改变单变量斜率方向并增大估计方差。"
      },
      {
        "headEn": "Correlated Predictors Make Slopes Unstable",
        "bodyEn": "Momentum and the 10-month MA gap have a 0.74 pre-test correlation. When predictors move together, individual slopes become unstable—report the combined forecast rather than over-interpreting one slope.",
        "bodyZh": "共线性导致单个斜率跨样本不稳定；此时应关注整体预测值而非过度解读单个系数。"
      },
      {
        "headEn": "Standardize Using Training Data Only",
        "bodyEn": "One unit becomes one training-sample standard deviation, making slopes comparable across units. Apply the stored training mean and SD to validation and test rows; recomputing on the full sample leaks future distribution data.",
        "bodyZh": "仅用训练集均值与标准差做标准化并固定代入验证/测试集，防止未来分布泄漏。"
      }
    ],
    "workedExample": {
      "title": "仅用训练集统计量标准化测试样本",
      "formulaHtml": "z<sub>test</sub> = <span class=\"math-frac\"><span class=\"num\">x<sub>test</sub> − μ<sub>train</sub></span><span class=\"den\">σ<sub>train</sub></span></span>",
      "given": "训练集某宏观指标均值为 2.0%、标准差为 1.0%。测试集某月该指标观测值为 3.5%（测试集自身均值为 2.5%）。",
      "steps": "Step 1: 锁死训练集参数 μ_train = 2.0%，σ_train = 1.0%。\nStep 2: 代入测试集观测值：z_test = (3.5% − 2.0%) / 1.0% = +1.50。\n结论：严禁使用测试集均值 2.5% 重新居中，以保持预测时的实时信息边界。",
      "titleZh": "仅用训练集统计量标准化测试样本",
      "givenZh": "训练集某宏观指标均值为 2.0%、标准差为 1.0%。测试集某月该指标观测值为 3.5%（测试集自身均值为 2.5%）。",
      "stepsZh": "Step 1: 锁死训练集参数 μ_train = 2.0%，σ_train = 1.0%。\nStep 2: 代入测试集观测值：z_test = (3.5% − 2.0%) / 1.0% = +1.50。\n结论：严禁使用测试集均值 2.5% 重新居中，以保持预测时的实时信息边界。",
      "titleEn": "Standardizing Test Observations Using Training Statistics Only",
      "givenEn": "Training-sample mean = 2.0%, SD = 1.0%. A test-period observation is 3.5% (test-sample mean is 2.5%).",
      "stepsEn": "Step 1: Fix stored training parameters μ_train = 2.0%, σ_train = 1.0%.\nStep 2: z_test = (3.5% − 2.0%) / 1.0% = +1.50. Never re-center using the test-sample mean (2.5%).",
      "formulaHtmlEn": "z<sub>test</sub> = <span class=\"math-frac\"><span class=\"num\">x<sub>test</sub> − μ<sub>train</sub></span><span class=\"den\">σ<sub>train</sub></span></span>",
      "formulaHtmlZh": "测试集标准化值 = (测试集原始值 − 训练集均值) / 训练集标准差（仅用训练集参数）"
    },
    "distinction": {
      "titleEn": "Nested Training SSE (Never Rises) ≠ Out-of-Sample Error",
      "bodyEn": "Adding predictors to a nested OLS regression can never raise training SSE (and never lowers in-sample R²), but fitting noise can worsen later out-of-sample forecast error.",
      "bodyZh": "向嵌套模型加变量使训练 SSE 只降不升，但过拟合噪声可能导致样本外误差上升。"
    },
    "cases": [
      {
        "nameEn": "CSI 300 China Macro Case",
        "pointEn": "In-sample joint F-test p = 0.026 and R² = 6.1% (2006–2021), yet on the untouched 2021–2026 test period OOS R² = −13.2% vs. lagged MA(12).",
        "pointZh": "样本内显著且 R²=6.1%，但样本外相对 MA(12) 的 OOS R² 为 −13.2%。"
      }
    ],
    "check": {
      "id": "chk-c02-2",
      "type": "calculation",
      "block": "Block 1",
      "titleZh": "回归斜率的边际预测变化计算",
      "titleEn": "Calculating Forecast Change from a Regression Slope",
      "stemEn": "A fitted return regression is r̂ = 0.20 + 0.30m, where both next-month return r̂ and lagged momentum m are measured in percentage points. If momentum m rises from 2 to 4 percentage points, calculate: (1) the change in forecast return Δr̂ (in percentage points), and (2) the new forecast return r̂ at m = 4 (in percentage points).",
      "stemZh": "某收益率回归方程为 r̂ = 0.20 + 0.30m，其中预测收益率 r̂ 与滞后动量 m 均以百分点（percentage points）为单位。若动量 m 从 2 个百分点上升至 4 个百分点，请计算：(1) 预测收益率的变化量 Δr̂（单位：百分点）；(2) m = 4 时的最新预测收益率 r̂（单位：百分点）。",
      "hint": "变化量仅取决于斜率乘以 Δm（不需要加截距）；最新预测值则需代入完整回归方程。",
      "fields": [
        {
          "key": "delta",
          "label": "预测收益率变化量 Δr̂ (百分点，填数字如 0.60)",
          "expected": 0.6,
          "unitType": "number",
          "display": "0.60 百分点"
        },
        {
          "key": "newForecast",
          "label": "m = 4 时的预测收益率 r̂ (百分点，填数字如 1.40)",
          "expected": 1.4,
          "unitType": "number",
          "display": "1.40 百分点"
        }
      ],
      "stepsEn": "Step 1: Δm = 4 − 2 = 2 percentage points. Δr̂ = 0.30 × 2 = 0.60 percentage points.\nStep 2: At m = 4, r̂ = 0.20 + 0.30 × 4 = 0.20 + 1.20 = 1.40 percentage points.",
      "stepsZh": "第一步：Δm = 4 − 2 = 2 个百分点，因此 Δr̂ = 0.30 × 2 = 0.60 个百分点。\n第二步：代入 m = 4，得 r̂ = 0.20 + 0.30 × 4 = 0.20 + 1.20 = 1.40 个百分点。",
      "commonTrap": "常见误区是在计算变化量 Δr̂ 时错误地把截距 0.20 也加上（误算为 0.80），或直接把 m = 4 时的预测值 1.40 当作变化量。"
    },
    "titleEn": "Multiple Regression, Multicollinearity & Training-Only Scaling",
    "titleZh": "多元回归、多重共线性与仅用训练集标准化"
  },
  {
    "id": "c02-3",
    "block": "Block 1",
    "classNum": 2,
    "classTitle": "Regression & Return Predictability",
    "priority": false,
    "shortTitle": "2.3 Chronological Split & OOS R²",
    "title": "时间顺序切分、三大样本外准则与 MA(12) 基准",
    "slidesRef": "Lec02 · Slides 37–56",
    "concepts": [
      {
        "headEn": "Chronological Split: Develop / Validate / Test",
        "bodyEn": "Keep financial time series in strict date order: develop (144 months) to estimate, validate (36 months) to choose the design, refit on all 180 pre-test months, and evaluate once on the untouched 60-month test set.",
        "bodyZh": "严格按时间先后切分：开发集估计、验证集选模、合并重训后仅在冻结测试集评估一次。"
      },
      {
        "headEn": "OOS R² Benchmark Must Match the Target",
        "bodyEn": "OOS R² = 1 − SSE_model / SSE_benchmark has no target-free meaning. Always state the target, benchmark (lagged MA(12) for monthly market returns; zero for individual-stock excess returns), and test window.",
        "bodyZh": "OOS R² 必须指明目标与基准：大盘用滞后 MA(12)，个股超额收益用 0。"
      },
      {
        "headEn": "Directional Accuracy Needs a Base Rate",
        "bodyEn": "MA(12) benchmarks MSE; directional hit rate instead competes against the market's own positive-return base rate, not an automatic 50%.",
        "bodyZh": "方向正确率须与市场自身上涨比例（基准率）对比，不能机械与 50% 对比。"
      }
    ],
    "workedExample": {
      "title": "样本外 R² 与滞后 MA(12) 基准对比",
      "formulaHtml": "R<sub>OOS</sub><sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">SSE<sub>model</sub></span><span class=\"den\">SSE<sub>MA(12)</sub></span></span>",
      "given": "某市场月度回归在 60 个月测试集上的残差平方和 SSE_model = 0.024，同期滞后 MA(12) 基准的残差平方和 SSE_MA(12) = 0.025。",
      "steps": "Step 1: 计算误差比值 = 0.024 / 0.025 = 0.96。\nStep 2: R²_OOS = 1 − 0.96 = +0.04（即 +4.0%）。\n结论：R²_OOS > 0 说明模型样本外均方误差低于滞后 MA(12) 基准；若 SSE_model > SSE_benchmark，则 R²_OOS 为负，意味着模型不如简单历史均值。",
      "titleZh": "样本外 R² 与滞后 MA(12) 基准对比",
      "givenZh": "某市场月度回归在 60 个月测试集上的残差平方和 SSE_model = 0.024，同期滞后 MA(12) 基准的残差平方和 SSE_MA(12) = 0.025。",
      "stepsZh": "Step 1: 计算误差比值 = 0.024 / 0.025 = 0.96。\nStep 2: R²_OOS = 1 − 0.96 = +0.04（即 +4.0%）。\n结论：R²_OOS > 0 说明模型样本外均方误差低于滞后 MA(12) 基准；若 SSE_model > SSE_benchmark，则 R²_OOS 为负，意味着模型不如简单历史均值。",
      "titleEn": "OOS R² Relative to Lagged MA(12)",
      "givenEn": "Over 60 test months, SSE_model = 0.024 and lagged MA(12) benchmark SSE_MA(12) = 0.025.",
      "stepsEn": "Step 1: Ratio = 0.024 / 0.025 = 0.96.\nStep 2: R²_OOS = 1 − 0.96 = +0.04 (+4.0%). Positive OOS R² means lower squared error than lagged MA(12).",
      "formulaHtmlEn": "R<sub>OOS</sub><sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">SSE<sub>model</sub></span><span class=\"den\">SSE<sub>MA(12)</sub></span></span>",
      "formulaHtmlZh": "样本外 R² = 1 − (模型预测平方误差和 / 滞后 12 期均值基准平方误差和)"
    },
    "distinction": {
      "titleEn": "Lagged MA(12) (t−12 to t−1) ≠ Full-Sample Mean",
      "bodyEn": "For forecast month t, lagged MA(12) averages only r_{t−12},…,r_{t−1}. Using future returns in the benchmark would leak future information.",
      "bodyZh": "MA(12) 必须严格滞后，仅平均过去 12 个月已知收益，绝不能包含当期或未来收益。"
    },
    "cases": [
      {
        "nameEn": "Fixed vs. Expanding vs. Rolling Windows",
        "pointEn": "A fixed holdout is the simplest check; expanding and rolling designs generate more test forecasts while preserving chronological order.",
        "pointZh": "固定留出最简明，扩展/滚动窗口产生更多预测点，前提均是严格保序。"
      }
    ],
    "check": {
      "id": "chk-c02-3",
      "type": "mcq",
      "block": "Block 1",
      "titleZh": "是否应采纳高样本内 R² 的预测模型",
      "titleEn": "Would You Use This Forecast?",
      "stemEn": "A volatility regression has the highest in-sample R² among three predictors and a plausible economic story. Which evidence most directly supports using it for real-time market-return prediction?",
      "stemZh": "在三个候选变量中，某波动率回归拥有最高的样本内 R²，且具备合理的经济学解释。以下哪项证据最直接支持将其用于实时市场收益预测？",
      "hint": "真实投资决策发生在样本之外，模型必须在实时可得信息下跑赢合理历史基准。",
      "options": [
        {
          "key": "A",
          "en": "Its in-sample coefficient is positive.",
          "zh": "其样本内回归系数为正。"
        },
        {
          "key": "B",
          "en": "Its residuals average to approximately zero in the fitted sample.",
          "zh": "其拟合样本内的残差均值约等于零。"
        },
        {
          "key": "C",
          "en": "Its later forecasts deliver positive OOS R² relative to the lagged MA(12) benchmark using information available at each forecast date.",
          "zh": "在仅使用各预测时点可得信息的前提下，其后续样本外预测相对于滞后 MA(12) 基准取得正的 OOS R²。"
        },
        {
          "key": "D",
          "en": "Its predictor has the largest numerical scale.",
          "zh": "该预测变量具有最大的数值量级。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Real-time usability requires out-of-sample evidence: beating a lagged, leakage-free benchmark (positive OOS R²) using only information available at each forecast date.",
      "whyCorrectZh": "实时预测价值必须由样本外证据确立：在严格仅用当时可得信息的前提下，模型须跑赢无泄露的历史基准（取得正的 OOS R²）。",
      "distractors": [
        {
          "key": "A",
          "en": "The sign of an in-sample coefficient does not prove out-of-sample accuracy.",
          "zh": "样本内系数符号不能证明样本外预测准确。"
        },
        {
          "key": "B",
          "en": "Any OLS regression with an intercept mathematically has zero mean in-sample residuals.",
          "zh": "任何含截距的 OLS 回归在样本内残差均值在数学上都恒为零，不提供额外证据。"
        },
        {
          "key": "D",
          "en": "Numerical scale depends on units and says nothing about predictive power.",
          "zh": "数值量级仅取决于计量单位，与预测能力无关。"
        }
      ]
    },
    "titleEn": "Chronological Train/Val/Test Split & OOS R² vs. Lagged MA(12)",
    "titleZh": "时序划分、样本外 R² 与滞后 MA(12) 基准"
  },
  {
    "id": "c03-1",
    "block": "Block 1",
    "classNum": 3,
    "classTitle": "Linear Machine Learning",
    "priority": true,
    "shortTitle": "3.1 Forward Selection, Ridge & LASSO",
    "title": "Forward Selection、Ridge、LASSO 与 Elastic Net",
    "slidesRef": "Lec03 · Slides 01–27",
    "concepts": [
      {
        "headEn": "Forward Selection Stops When Validation Error Rises",
        "bodyEn": "Start from an intercept-only model and add predictors one by one. Stop as soon as adding the next predictor raises validation MSE, even if training fit improves.",
        "bodyZh": "从仅含截距起步逐个加变量，一旦验证集 MSE 开始上升即刻停止并冻结模型。"
      },
      {
        "headEn": "Ridge Regression (L2 Squared Penalty)",
        "bodyEn": "Shrinks correlated coefficients toward zero without setting them strictly to zero—producing smaller, more stable slopes across samples at the cost of a slightly worse training fit.",
        "bodyZh": "L2 平方惩罚收缩相关系数提高稳定性，保留全部输入但可能略微牺牲训练集拟合度。"
      },
      {
        "headEn": "LASSO (L1 Penalty) & Elastic Net",
        "bodyEn": "LASSO shrinks some slopes strictly to zero for sparsity (variable selection). Elastic Net blends L1 and L2 penalties to balance sparsity with grouped retention of correlated signal families.",
        "bodyZh": "LASSO 通过 L1 惩罚实现变量稀疏置零；Elastic Net 结合 L1/L2 兼顾精简与相关因子分组保留。"
      },
      {
        "headEn": "Standardize & Tune λ on Validation Data",
        "bodyEn": "Standardize predictors using development-sample mean/SD so the penalty treats units fairly; leave the intercept unpenalized; select λ strictly on validation MSE before opening the test set.",
        "bodyZh": "先用开发集标准化（截距不惩罚），仅在验证集选 λ，严禁看测试集反选。"
      }
    ],
    "workedExample": {
      "title": "前向选择停止点与验证集选模",
      "formulaHtml": "min<sub>β</sub> [ ∑(r<sub>t</sub> − β<sub>0</sub> − x<sub>t</sub>′β)<sup>2</sup> + λ<sub>1</sub>∑|β<sub>j</sub>| + λ<sub>2</sub>∑β<sub>j</sub><sup>2</sup> ]",
      "given": "前向选择在验证集上的 MSE (×10⁴) 依次为：Step 0（仅截距）= 30.00；Step 1（加期限利差）= 28.70；Step 2（加通胀）= 28.20；Step 3（加失业率）= 28.40。",
      "steps": "Step 1: 加入期限利差，验证误差从 30.00 降至 28.70（保留）。\nStep 2: 加入通胀，验证误差进一步降至 28.20（保留）。\nStep 3: 加入失业率，开发集拟合虽上升，但验证误差反弹至 28.40（停止）。\n结论：冻结“期限利差 + 通胀”双因子模型，再合并开发与验证集重估后进入测试集。",
      "titleZh": "前向选择停止点与验证集选模",
      "givenZh": "前向选择在验证集上的 MSE (×10⁴) 依次为：Step 0（仅截距）= 30.00；Step 1（加期限利差）= 28.70；Step 2（加通胀）= 28.20；Step 3（加失业率）= 28.40。",
      "stepsZh": "Step 1: 加入期限利差，验证误差从 30.00 降至 28.70（保留）。\nStep 2: 加入通胀，验证误差进一步降至 28.20（保留）。\nStep 3: 加入失业率，开发集拟合虽上升，但验证误差反弹至 28.40（停止）。\n结论：冻结“期限利差 + 通胀”双因子模型，再合并开发与验证集重估后进入测试集。",
      "titleEn": "Forward Selection Stops When Validation Error Rises",
      "givenEn": "Validation MSE (×10⁴): Step 0 (intercept) = 30.00; Step 1 (+ term spread) = 28.70; Step 2 (+ inflation) = 28.20; Step 3 (+ unemployment) = 28.40.",
      "stepsEn": "Step 1: Add term spread (30.00 → 28.70, keep). Step 2: Add inflation (28.70 → 28.20, keep). Step 3: Adding unemployment raises validation MSE to 28.40 → stop and freeze the 2-predictor model.",
      "formulaHtmlEn": "min<sub>β</sub> [ ∑(r<sub>t</sub> − β<sub>0</sub> − x<sub>t</sub>′β)<sup>2</sup> + λ<sub>1</sub>∑|β<sub>j</sub>| + λ<sub>2</sub>∑β<sub>j</sub><sup>2</sup> ]",
      "formulaHtmlZh": "最小化：残差平方和 + L1 绝对值惩罚（LASSO 压缩至零）+ L2 平方惩罚（Ridge 收缩）"
    },
    "distinction": {
      "titleEn": "LASSO Zero Coefficient ≠ Zero Economic Importance",
      "bodyEn": "A zero LASSO slope means the L1 penalty dropped the predictor from that sparse forecast rule (often because correlated signals overlap), not that the variable is economically irrelevant.",
      "bodyZh": "LASSO 将系数置零表示正则化将其剔除以精简规则，不代表该变量在经济学上毫无关联。"
    },
    "cases": [
      {
        "nameEn": "Validation Selection Across Three Markets",
        "pointEn": "Using identical macro predictors and chronological splits, validation selects LASSO (U.S. & Mainland) and Elastic Net (HKSAR); test gains remain modest in all three.",
        "pointZh": "三市场按同一验证流程选模，最终样本外预测提升均较温和。"
      }
    ],
    "check": {
      "id": "chk-c03-1",
      "type": "calculation",
      "block": "Block 1",
      "titleZh": "计算市场超额收益预测的样本外 R²",
      "titleEn": "Evaluate the Market Excess-Return Forecast",
      "stemEn": "For a market excess-return forecast, the test-period sum of squared errors is SSE_model = 0.018. The lagged MA(12) benchmark has a sum of squared errors of SSE_benchmark = 0.015. Using R²_OOS = 1 − SSE_model / SSE_benchmark, calculate R²_OOS (as a decimal or percentage, e.g., -20%).",
      "stemZh": "某市场超额收益预测模型在测试期的误差平方和 SSE_model = 0.018，同期滞后 MA(12) 基准的误差平方和 SSE_benchmark = 0.015。请根据公式 R²_OOS = 1 − SSE_model / SSE_benchmark 计算样本外 R²_OOS。",
      "hint": "先计算 0.018 / 0.015，再用 1 减去该比值；注意正负号。",
      "fields": [
        {
          "key": "oosR2",
          "label": "样本外 R²_OOS (百分比，如 -20%)",
          "expected": -0.2,
          "unitType": "percent",
          "display": "-20%"
        }
      ],
      "stepsEn": "Step 1: SSE_model / SSE_benchmark = 0.018 / 0.015 = 1.20.\nStep 2: R²_OOS = 1 − 1.20 = −0.20 (or −20%).\nConclusion: Because R²_OOS < 0, the model performs worse than the lagged MA(12) benchmark out of sample.",
      "stepsZh": "第一步：计算误差比值 0.018 / 0.015 = 1.20。\n第二步：R²_OOS = 1 − 1.20 = −0.20（即 −20%）。\n结论：R²_OOS 为负，说明该模型在样本外不如滞后 MA(12) 历史均值基准。",
      "commonTrap": "常见误区是把分子与分母写反（误算为 1 − 0.015/0.018 = +16.7%），或误以为 R² 不可能为负。"
    },
    "titleEn": "Forward Selection, Ridge (L2), LASSO (L1) & Elastic Net",
    "titleZh": "前向选择、岭回归、LASSO 与弹性网络"
  },
  {
    "id": "c03-2",
    "block": "Block 1",
    "classNum": 3,
    "classTitle": "Linear Machine Learning",
    "priority": true,
    "shortTitle": "3.2 Dimension Reduction: PCR vs. PLS",
    "title": "个股周度面板、六大特征族与工具匹配",
    "slidesRef": "Lec03 · Slides 28–36",
    "concepts": [
      {
        "headEn": "Thirty Characteristics Are Not Thirty Independent Signals",
        "bodyEn": "Stock characteristics across valuation, trend, and liquidity families overlap heavily. Dimension reduction summarizes many correlated inputs into a few composite factors.",
        "bodyZh": "30 个股票技术特征高度重叠，降维将其压缩为少数综合因子以减少噪声。"
      },
      {
        "headEn": "Principal Component Regression (PCR)",
        "bodyEn": "Forms components from the predictors X alone (unsupervised variance summary), then fits a return regression on the top components. PC1 in class combines positive trend loadings with negative volatility loadings.",
        "bodyZh": "PCR 仅用预测变量 X 自身的方差提取主成分，再用主成分对收益做回归。"
      },
      {
        "headEn": "Partial Least Squares (PLS)",
        "bodyEn": "Uses both predictors X and training-sample returns y when constructing components so components directly align with return covariance. Never use test returns to build components.",
        "bodyZh": "PLS 在构造因子时同时利用 X 与训练集收益 y（严禁使用测试集 y）。"
      }
    ],
    "workedExample": null,
    "distinction": {
      "titleEn": "PCR (Predictors X Alone) ≠ PLS (Predictors X + Training Returns y)",
      "bodyEn": "Use PCR to summarize predictor co-movement before looking at returns; use PLS when you want training-sample returns to guide component construction.",
      "bodyZh": "PCR 降维不看 y，PLS 降维结合训练集 y；这是模拟卷 A3 直接考查的核心辨析。"
    },
    "cases": [
      {
        "nameEn": "HSI 80 Fixed Weekly Stock Panel",
        "pointEn": "156 weeks × 80 fixed July-2023 constituents (12,480 rows); 30 characteristics ranked cross-sectionally each week; zero-forecast benchmark.",
        "pointZh": "固定 2023 年 7 月恒指 80 成分股周度面板，基准为零预测。"
      }
    ],
    "check": {
      "id": "chk-c03-2",
      "type": "mcq",
      "block": "Block 1",
      "titleZh": "根据相关特征族与实施目标选择线性模型",
      "titleEn": "Which Linear Tool Fits the Job?",
      "stemEn": "A desk has 20 predictors across correlated valuation, trend, and liquidity families. It wants a compact rule that retains related signals together. All three models are within one standard error of the lowest validation MSE: Ridge (Val MSE 0.0102, 20 nonzero), LASSO (Val MSE 0.0100, 4 nonzero, some families represented once), Elastic Net (Val MSE 0.0101, 9 nonzero, several signals per family). Which choice best matches the stated financial job?",
      "stemZh": "某投研团队拥有 20 个预测变量，分布在高度相关的估值、趋势与流动性三大族中。团队希望得到一个较精简的规则，同时能将相关信号成组保留。三个模型的验证集 MSE 均在最低值的一个标准误内：Ridge（0.0102，20 个非零）、LASSO（0.0100，4 个非零，部分族仅留 1 个）、Elastic Net（0.0101，9 个非零，每族保留多个相关信号）。哪项选择最符合该业务目标？",
      "hint": "在验证误差统计上难分伯仲时，结合“精简”与“相关信号成组保留”两项要求进行判断。",
      "options": [
        {
          "key": "A",
          "en": "Ridge, because retaining every signal is always safest.",
          "zh": "Ridge，因为保留所有信号永远最稳妥。"
        },
        {
          "key": "B",
          "en": "LASSO, because the smallest validation MSE must dominate.",
          "zh": "LASSO，因为验证集 MSE 最小就必须优先选择。"
        },
        {
          "key": "C",
          "en": "Elastic Net, because it balances sparsity and grouped retention.",
          "zh": "Elastic Net，因为它在精简变量与成组保留相关信号之间取得平衡。"
        },
        {
          "key": "D",
          "en": "Choose whichever model has the lowest frozen-test MSE.",
          "zh": "先看冻结测试集，谁的测试集 MSE 最低就选谁。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "All three models are statistically tied on validation MSE; Elastic Net achieves a compact 9-signal rule while retaining correlated signals together within each family.",
      "whyCorrectZh": "三者验证集误差在统计上几乎持平，而 Elastic Net 用 9 个非零变量同时满足了“规则精简”与“组内相关信号共同保留”的业务要求。",
      "distractors": [
        {
          "key": "A",
          "en": "Ridge keeps all 20 signals and fails the compactness goal.",
          "zh": "Ridge 保留全部 20 个变量，未实现规则精简目标。"
        },
        {
          "key": "B",
          "en": "A 0.0001 validation-MSE difference within one standard error should not override grouped retention.",
          "zh": "在一个标准误内的 0.0001 误差微差不应压倒组内保留的业务目标。"
        },
        {
          "key": "D",
          "en": "Using frozen-test MSE to select the model invalidates the out-of-sample test.",
          "zh": "看测试集结果来选模会彻底破坏样本外检验的独立性。"
        }
      ]
    },
    "titleEn": "Dimension Reduction: Principal Component Regression vs. PLS",
    "titleZh": "维度压缩：主成分回归（PCR）与偏最小二乘（PLS）"
  },
  {
    "id": "c03-3",
    "block": "Block 1",
    "classNum": 3,
    "classTitle": "Linear Machine Learning",
    "priority": true,
    "shortTitle": "3.3 Forecast Accuracy vs. Stock Ranking",
    "title": "PCR 与 PLS 降维机制、点预测精度与横截面排序分离",
    "slidesRef": "Lec03 · Slides 37–54",
    "concepts": [
      {
        "headEn": "A Constant Forecast Cannot Rank Stocks",
        "bodyEn": "Predicting near the training mean (e.g., heavily penalized LASSO/Elastic Net) can be competitive under MSE, yet identical forecasts provide zero cross-sectional ranking.",
        "bodyZh": "接近常数的预测在 MSE 上可能表现不错，但无法区分股票高低，不能用于排序选股。"
      },
      {
        "headEn": "Weak Point Accuracy, Positive Realized Spread",
        "bodyEn": "Individual-stock weekly returns are extremely noisy, so linear OOS R² vs. zero stays tiny or slightly negative. Even so, sorting stocks by Ridge forecasts can still produce a positive top-minus-bottom spread.",
        "bodyZh": "个股周收益噪声大，OOS R² 常接近零甚至微负，但截面排序仍可能产生正向多空价差。"
      },
      {
        "headEn": "Never Break Ties Arbitrarily",
        "bodyEn": "Breaking identical-forecast ties by ticker or row order creates an arbitrary, uninformative portfolio signal.",
        "bodyZh": "预测值相同时按股票代码或行序打破平局毫无经济意义。"
      }
    ],
    "workedExample": {
      "title": "PCR 与 PLS 的预测构造对比",
      "formulaHtml": "z<sub>k</sub> = X w<sub>k</sub> &nbsp;→&nbsp; r̂<sub>i,t</sub><sup>e</sup> = β̂<sub>0</sub> + ∑<sub>k=1..K</sub> β̂<sub>k</sub> z<sub>i,k,t−1</sub>",
      "given": "某周两只股票的单一主成分得分分别为 z_A = +1.5、z_B = −1.0，拟合规则为 r̂ = 0.10% + 0.20% · z。",
      "steps": "Step 1: 股票 A 预测超额收益 = 0.10% + 0.20% × 1.5 = +0.40%。\nStep 2: 股票 B 预测超额收益 = 0.10% + 0.20% × (−1.0) = −0.10%。\nStep 3: 若改为常数预测（斜率 = 0），两只股票均为 +0.10%，无法排序；只要斜率非零且方向正确，即便预测幅度偏小，排序仍能指导做多 A、做空 B。",
      "titleZh": "PCR 与 PLS 的预测构造对比",
      "givenZh": "某周两只股票的单一主成分得分分别为 z_A = +1.5、z_B = −1.0，拟合规则为 r̂ = 0.10% + 0.20% · z。",
      "stepsZh": "Step 1: 股票 A 预测超额收益 = 0.10% + 0.20% × 1.5 = +0.40%。\nStep 2: 股票 B 预测超额收益 = 0.10% + 0.20% × (−1.0) = −0.10%。\nStep 3: 若改为常数预测（斜率 = 0），两只股票均为 +0.10%，无法排序；只要斜率非零且方向正确，即便预测幅度偏小，排序仍能指导做多 A、做空 B。",
      "titleEn": "Component Forecast vs. Constant Forecast Ranking",
      "givenEn": "Two stocks have component scores z_A = +1.5 and z_B = −1.0 under fitted rule r̂ = 0.10% + 0.20% · z.",
      "stepsEn": "Step 1: r̂_A = 0.10% + 0.20%(1.5) = +0.40%; r̂_B = 0.10% + 0.20%(−1.0) = −0.10%.\nStep 2: A constant forecast (slope = 0) gives +0.10% for both and cannot rank stocks; a nonzero slope ranks A above B.",
      "formulaHtmlEn": "z<sub>k</sub> = X w<sub>k</sub> &nbsp;→&nbsp; r̂<sub>i,t</sub><sup>e</sup> = β̂<sub>0</sub> + ∑<sub>k=1..K</sub> β̂<sub>k</sub> z<sub>i,k,t−1</sub>",
      "formulaHtmlZh": "降维成分 = 特征加权组合 → 预测超额收益 = 截距 + 各主成分/偏最小二乘成分加权和"
    },
    "distinction": {
      "titleEn": "OOS R² (Numerical Squared Error) ≠ Cross-Sectional Spread Return",
      "bodyEn": "OOS R² penalizes squared forecast-magnitude errors, whereas a long-short spread depends only on relative ordering across stocks in the same week.",
      "bodyZh": "OOS R² 衡量点预测绝对误差，多空组合价差仅依赖同一周内个股的相对排序。"
    },
    "cases": [
      {
        "nameEn": "Six Linear Models on HSI Weekly Panel",
        "pointEn": "OLS, Forward Selection, Ridge, LASSO, Elastic Net, PCR, and PLS compared on the same frozen 52-week test window.",
        "pointZh": "六类线性模型在同一冻结测试窗上对比点预测误差与排序价差。"
      }
    ],
    "check": {
      "id": "chk-c03-3",
      "type": "mcq",
      "block": "Block 1",
      "titleZh": "基于验证集冻结模型后再进入测试期",
      "titleEn": "Choosing a Market Excess-Return Rule",
      "stemEn": "Candidate models use the same macro predictors and chronological split. Their validation MSEs are: OLS = 0.0025, Ridge = 0.0020, LASSO = 0.0018, Elastic Net = 0.0019. Under selection by validation MSE, what should happen next?",
      "stemZh": "四个候选模型使用相同宏观特征与时间切分，验证集 MSE 分别为：OLS = 0.0025，Ridge = 0.0020，LASSO = 0.0018，Elastic Net = 0.0019。按验证集 MSE 选模规则，下一步应当如何操作？",
      "hint": "回想标准流程：验证集选定配置后，先合并样本重估再做一次冻结测试，严禁反查测试集调参。",
      "options": [
        {
          "key": "A",
          "en": "Freeze the LASSO settings, refit on development plus validation data, and evaluate on the test period.",
          "zh": "冻结 LASSO 的超参数配置，在开发集与验证集合并样本上重新拟合，并在测试期评估。"
        },
        {
          "key": "B",
          "en": "Choose OLS because an unrestricted model uses the most information.",
          "zh": "选择 OLS，因为无约束模型使用了最多的信息。"
        },
        {
          "key": "C",
          "en": "Compare all test errors first, then decide which model to report as selected.",
          "zh": "先对比全部模型在测试集上的误差，再决定报告哪个模型为入选模型。"
        },
        {
          "key": "D",
          "en": "Increase the LASSO penalty until the test-period forecast error falls.",
          "zh": "继续调大 LASSO 惩罚系数，直到测试期预测误差下降。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "LASSO achieved the lowest validation MSE (0.0018). The disciplined protocol freezes its settings, refits on all pre-test data (development + validation), and evaluates once on the untouched test period.",
      "whyCorrectZh": "LASSO 验证集 MSE 最低（0.0018）。规范流程是冻结其超参数设置，合并开发集与验证集重估参数，随后在未触碰的测试集上一次性评估。",
      "distractors": [
        {
          "key": "B",
          "en": "Unrestricted OLS has the worst validation MSE (0.0025) due to higher variance.",
          "zh": "无约束 OLS 方差更大，验证集 MSE 最高（0.0025）。"
        },
        {
          "key": "C",
          "en": "Peeking at test errors to pick the winner turns the test set into a validation set and biases reported performance.",
          "zh": "看测试集误差再挑赢家相当于把测试集当验证集用，导致样本外结果虚高。"
        },
        {
          "key": "D",
          "en": "Tuning the penalty on the test period directly leaks test information into model selection.",
          "zh": "依据测试期表现继续调参属于直接的数据泄露。"
        }
      ]
    },
    "titleEn": "Point-Forecast Accuracy vs. Cross-Sectional Stock Ranking",
    "titleZh": "点预测准确度与个股截面排序的分离"
  },
  {
    "id": "c04-1",
    "block": "Block 1",
    "classNum": 4,
    "classTitle": "Nonlinear Machine Learning",
    "priority": true,
    "shortTitle": "4.1 Regression Trees & Regime Splits",
    "title": "回归树阈值状态、叶节点样本支持与特征交互",
    "slidesRef": "Lec04 · Slides 01–17, 28–29",
    "concepts": [
      {
        "headEn": "Forecasts by Discrete Regime",
        "bodyEn": "A linear model applies one constant slope everywhere; a regression tree splits observations at observable thresholds and predicts the training-leaf mean return in each leaf.",
        "bodyZh": "线性模型全局共用单一斜率，回归树按阈值划分状态机制并以叶节点训练均值作为预测。"
      },
      {
        "headEn": "Time-Series Splits vs. Cross-Sectional Splits",
        "bodyEn": "Splitting months by lagged inflation groups calendar periods into macro regimes; splitting firms within each month by size groups stocks cross-sectionally by firm characteristics.",
        "bodyZh": "时序分裂按宏观指标划分月份状态；截面分裂在同一月份内按公司特征划分股票组。"
      },
      {
        "headEn": "Depth & Minimum Leaf Size",
        "bodyEn": "Depth 1 gives two regimes; Depth 2 captures interactions (e.g., splitting first on volatility, then on momentum within each branch). Small leaves (e.g., 4 months) are noisy and unstable—check leaf support and distinct weeks.",
        "bodyZh": "深度 2 可刻画交互效应；叶节点样本过少（如仅 4 个月）噪声大、不可投资。"
      }
    ],
    "workedExample": {
      "title": "双叶回归树与波动率-动量条件树读数",
      "formulaHtml": "r̂<sub>leaf</sub> = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">N<sub>leaf</sub></span></span> ∑<sub>i ∈ leaf</sub> r<sub>i</sub>",
      "given": "某拟合周度树规则：若波动率 > 2%，预测 −0.8%；若波动率 ≤ 2% 且动量 > 0，预测 +0.6%；若波动率 ≤ 2% 且动量 ≤ 0，预测 −0.2%。现有某股票波动率 = 1.5%，动量 = −0.4%。",
      "steps": "Step 1: 第一层判断波动率：1.5% ≤ 2%，进入低波动分支。\nStep 2: 第二层判断动量：−0.4% ≤ 0，落入非正动量叶节点。\nStep 3: 读出叶节点训练均值作为预测值：r̂ = −0.2%。\n注意：输入值 −0.4% 是用来走分支的条件，而不是预测收益本身。",
      "titleZh": "双叶回归树与波动率-动量条件树读数",
      "givenZh": "某拟合周度树规则：若波动率 > 2%，预测 −0.8%；若波动率 ≤ 2% 且动量 > 0，预测 +0.6%；若波动率 ≤ 2% 且动量 ≤ 0，预测 −0.2%。现有某股票波动率 = 1.5%，动量 = −0.4%。",
      "stepsZh": "Step 1: 第一层判断波动率：1.5% ≤ 2%，进入低波动分支。\nStep 2: 第二层判断动量：−0.4% ≤ 0，落入非正动量叶节点。\nStep 3: 读出叶节点训练均值作为预测值：r̂ = −0.2%。\n注意：输入值 −0.4% 是用来走分支的条件，而不是预测收益本身。",
      "titleEn": "Reading a Regression Tree with Volatility & Momentum",
      "givenEn": "Tree rule: Vol > 2% → −0.8%; Vol ≤ 2% & Mom > 0 → +0.6%; Vol ≤ 2% & Mom ≤ 0 → −0.2%. New stock: Vol = 1.5%, Mom = −0.4%.",
      "stepsEn": "Step 1: Vol 1.5% ≤ 2% → enter low-volatility branch.\nStep 2: Mom −0.4% ≤ 0 → enter non-positive-momentum leaf → forecast r̂ = −0.2% (note: −0.4% is an input, not the forecast).",
      "formulaHtmlEn": "r̂<sub>leaf</sub> = <span class=\"math-frac\"><span class=\"num\">1</span><span class=\"den\">N<sub>leaf</sub></span></span> ∑<sub>i ∈ leaf</sub> r<sub>i</sub>",
      "formulaHtmlZh": "回归树叶节点预测值 = 该叶节点内所有训练样本收益率的平均值"
    },
    "distinction": {
      "titleEn": "Changing Only the Intercept ≠ Sign-Reversing Interaction",
      "bodyEn": "If momentum predicts gains in calm markets (+0.6%) and losses in volatile markets (−0.2%), an additive intercept shift cannot reproduce the sign reversal—an interaction (tree or hidden unit) is required.",
      "bodyZh": "仅改截距只能整体平移预测值，无法表达动量斜率随波动率正负反转的交互效应。"
    },
    "cases": [
      {
        "nameEn": "Inflation Threshold Diagnostics (Lec04 Slide 28)",
        "pointEn": "An interpretable 2.5% inflation split supported by only 4 months—which vanishes at min leaf size 12 and shifts on refit—is NOT credible enough to trade.",
        "pointZh": "仅 4 个月支撑且对最小叶节点敏感的阈值，即便易解释也不可直接投资。"
      }
    ],
    "check": {
      "id": "chk-c04-1",
      "type": "short_answer",
      "block": "Block 1",
      "titleZh": "诊断回归树阈值是否具备可投资性",
      "titleEn": "Is This Threshold Investable?",
      "stemEn": "A regression tree splits at lagged inflation = 2.5%. Pre-test diagnostics show: (i) only 4 training months support the high-inflation leaf; (ii) setting minimum leaf size to 12 removes the split; (iii) a later pre-test refit produces a different split threshold. (a) Identify two warning signs and explain whether the threshold is credible enough to guide an investment decision. (b) Propose one additional validation check without looking at the frozen test set.",
      "stemZh": "一棵回归树在滞后通胀 = 2.5% 处分裂。测试前诊断显示：(i) 高通胀叶节点仅有 4 个训练月支撑；(ii) 将最小叶样本量设为 12 后该分裂消失；(iii) 稍后重估测试前样本时给出了不同的分裂阈值。(a) 指出两个预警信号并判断该阈值是否足够可信以指导投资决策；(b) 在不触碰冻结测试集的前提下提出一项额外验证检查。",
      "hint": "从样本支持不足、对超参数敏感、跨期不稳定三个角度提炼，并提出测试前稳健性检验（如滚动/扩展验证或集成方法）。",
      "parts": [
        {
          "key": "a",
          "labelEn": "Two warning signs & credibility assessment",
          "labelZh": "两个预警信号与可信度判断",
          "marks": 3
        },
        {
          "key": "b",
          "labelEn": "One pre-test validation check",
          "labelZh": "一项测试前额外验证检查",
          "marks": 2
        }
      ],
      "modelAnswerEn": "(a) Warning signs include extremely thin leaf support (only 4 months), fragility to minimum leaf-size constraints (disappearing at 12), and temporal instability across pre-test refits. Together, these indicate the 2.5% threshold is likely sample noise rather than a durable economic regime, so it is not credible enough to guide an investment decision. (b) Without touching the frozen test set, one could run rolling/expanding pre-test validation splits or bootstrap resampling (bagging) to test whether the split threshold and out-of-sample validation MSE improvement persist across sub-periods.",
      "modelAnswerZh": "(a) 预警信号包括：叶节点样本支持极度薄弱（仅 4 个月）、对最小叶样本量约束高度敏感（设为 12 即消失）以及不同测试前子期重估时阈值漂移。这表明 2.5% 的阈值大概率是样本噪音而非稳健的经济状态规律，不足以作为可信的投资决策依据。(b) 在不查看冻结测试集的前提下，可在测试前样本上实施滚动/扩展时间窗口验证或自助重抽样（Bootstrap），检验该分裂阈值及其验证集 MSE 改善是否在各子期内持续稳定。",
      "rubric": [
        {
          "points": 2,
          "text": "准确指出至少两个预警信号（样本过少/最小叶约束敏感/时间不稳定）",
          "keywords": [
            "4 months",
            "leaf size",
            "instability",
            "样本少",
            "敏感",
            "不稳定",
            "漂移"
          ]
        },
        {
          "points": 1,
          "text": "明确得出不可信/不宜直接用于投资决策的结论",
          "keywords": [
            "not credible",
            "noise",
            "不可信",
            "噪音",
            "不宜"
          ]
        },
        {
          "points": 2,
          "text": "提出不触碰测试集的合理测试前检查（滚动验证、扩展验证、Bootstrap 或验证集集成对比）",
          "keywords": [
            "rolling",
            "expanding",
            "bootstrap",
            "validation",
            "滚动",
            "扩展",
            "验证集"
          ]
        }
      ]
    },
    "titleEn": "Regression Trees: Regime Splits, Depth, Leaf Size & Interactions",
    "titleZh": "回归树：状态分裂、树深度、最小叶节点与交互效应"
  },
  {
    "id": "c04-2",
    "block": "Block 1",
    "classNum": 4,
    "classTitle": "Nonlinear Machine Learning",
    "priority": true,
    "shortTitle": "4.2 Bagging, Random Forests & Boosting",
    "title": "Bagging、Random Forest 去相关与 Gradient Boosting 迭代纠偏",
    "slidesRef": "Lec04 · Slides 18–27, 30, 47–48",
    "concepts": [
      {
        "headEn": "Bagging & Random Forests",
        "bodyEn": "Bagging averages trees fitted on bootstrap samples to cut variance. Random Forests add random predictor subsets at each split so different trees discover different signals and lower forecast correlation makes averaging more effective.",
        "bodyZh": "装袋法对自助重采样树取平均降方差；随机森林在每次分裂随机抽特征降低树间相关性。"
      },
      {
        "headEn": "Gradient Boosting: Sequential Corrections",
        "bodyEn": "Fits small trees sequentially, each correcting the previous ensemble's residual errors. Tune learning rate and tree count together on chronological validation data and prefer a stable plateau over one isolated minimum.",
        "bodyZh": "梯度提升树顺序拟合残差逐步修正；须在验证集上联合调节学习率与树数，偏好稳定区域。"
      },
      {
        "headEn": "Separate Validation Selection from Test Evaluation",
        "bodyEn": "Report the model preselected by lowest validation MSE—never replace the frozen winner with whichever model happened to score lowest on the test set.",
        "bodyZh": "必须忠实汇报验证集预选模型，严禁看到测试集结果后改口汇报测试集最低者。"
      }
    ],
    "workedExample": {
      "title": "梯度提升单步残差更新计算",
      "formulaHtml": "F<sub>m</sub>(x) = F<sub>m−1</sub>(x) + η · h<sub>m</sub>(x)",
      "given": "某股票当前累积预测 F_0 = +0.20%，真实训练收益为 +0.80%（残差 = +0.60%）。新一棵浅树对该股票所在叶节点的残差拟合值为 h_1 = +0.50%，学习率 η = 0.10。",
      "steps": "Step 1: 计算本轮收缩后的修正量 = η × h_1 = 0.10 × 0.50% = +0.05%。\nStep 2: 更新总预测值 F_1 = 0.20% + 0.05% = +0.25%。\n结论：小学习率使每一步温和逼近真实信号，配合验证集早停/树数选择可防止过拟合噪音。",
      "titleZh": "梯度提升单步残差更新计算",
      "givenZh": "某股票当前累积预测 F_0 = +0.20%，真实训练收益为 +0.80%（残差 = +0.60%）。新一棵浅树对该股票所在叶节点的残差拟合值为 h_1 = +0.50%，学习率 η = 0.10。",
      "stepsZh": "Step 1: 计算本轮收缩后的修正量 = η × h_1 = 0.10 × 0.50% = +0.05%。\nStep 2: 更新总预测值 F_1 = 0.20% + 0.05% = +0.25%。\n结论：小学习率使每一步温和逼近真实信号，配合验证集早停/树数选择可防止过拟合噪音。",
      "titleEn": "Gradient Boosting: One Sequential Update",
      "givenEn": "Current ensemble forecast F_0 = +0.20%, realized return = +0.80% (residual = +0.60%). New shallow tree predicts residual h_1 = +0.50% with learning rate η = 0.10.",
      "stepsEn": "Step 1: Shrunk update = η × h_1 = 0.10 × 0.50% = +0.05%.\nStep 2: Updated forecast F_1 = 0.20% + 0.05% = +0.25%.",
      "formulaHtmlEn": "F<sub>m</sub>(x) = F<sub>m−1</sub>(x) + η · h<sub>m</sub>(x)",
      "formulaHtmlZh": "梯度提升更新：第 m 轮预测 = 上一轮预测 + 学习率 η × 拟合残差的新弱树 h<sub>m</sub>(x)"
    },
    "distinction": {
      "titleEn": "Validation-Selected Model ≠ Post-Hoc Test-Period Winner",
      "bodyEn": "If Random Forest has the lowest validation MSE (0.0021) while Boosting has the lowest test MSE (0.0018), Random Forest MUST be reported as the preselected evaluation model.",
      "bodyZh": "测试集仅用于一次性客观评估，绝不能用来反选或事后混合模型。"
    },
    "cases": [
      {
        "nameEn": "Weekly Stock Nonlinear Comparison",
        "pointEn": "Random Forest wins validation by a tiny margin and is essentially tied with zero on the 52-week test—more flexibility cannot compensate for a missing predictive signal.",
        "pointZh": "非线性模型在强噪声周度个股上仍较温和，复杂度不能弥补缺失的真实信号。"
      }
    ],
    "check": {
      "id": "chk-c04-2",
      "type": "mcq",
      "block": "Block 1",
      "titleZh": "区分验证集预选模型与测试集事后赢家",
      "titleEn": "Which Nonlinear Model Was Selected?",
      "stemEn": "Three nonlinear models are tuned before the frozen test period. Their mean squared errors are: Shallow tree (Val 0.0024, Test 0.0019), Random forest (Val 0.0021, Test 0.0023), Boosting (Val 0.0022, Test 0.0018). Which model should be reported as the preselected evaluation model?",
      "stemZh": "三个非线性模型在进入冻结测试期前完成了调参，其均方误差如下：浅树（验证 0.0024，测试 0.0019）、随机森林（验证 0.0021，测试 0.0023）、梯度提升（验证 0.0022，测试 0.0018）。应当将哪个模型作为预选评估模型进行报告？",
      "hint": "测试集只能用于评估“在进入测试期前已经锁定”的那一个模型。",
      "options": [
        {
          "key": "A",
          "en": "Shallow tree, because it has the lowest test MSE among the trees.",
          "zh": "浅树，因为它在树模型中测试集 MSE 较低。"
        },
        {
          "key": "B",
          "en": "Random forest, because it has the lowest validation MSE.",
          "zh": "随机森林，因为它在测试前验证集上的 MSE 最低。"
        },
        {
          "key": "C",
          "en": "Boosting, because it has the lowest test MSE.",
          "zh": "梯度提升，因为它在测试集上的 MSE 最低。"
        },
        {
          "key": "D",
          "en": "Average the tree and boosting after observing the test results.",
          "zh": "观察测试集结果后，将浅树与梯度提升做平均。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Model selection must be frozen using validation performance alone. Random forest had the lowest validation MSE (0.0021), so its test MSE (0.0023) is the honest out-of-sample evaluation.",
      "whyCorrectZh": "模型选择必须完全在验证集上冻结。随机森林的验证集 MSE 最低（0.0021），因此必须如实报告随机森林及其测试集结果（0.0023），不能事后换马。",
      "distractors": [
        {
          "key": "A",
          "en": "Using test MSE to choose Shallow tree constitutes look-ahead selection bias.",
          "zh": "根据测试集误差选浅树属于事后挑选偏差。"
        },
        {
          "key": "C",
          "en": "Replacing the validation winner with the test winner invalidates the out-of-sample test.",
          "zh": "用测试集赢家替换验证集赢家会使样本外检验失去客观性。"
        },
        {
          "key": "D",
          "en": "Ensembling models based on observed test performance leaks test information.",
          "zh": "看到测试结果后再组合表现好的模型属于直接的信息泄露。"
        }
      ]
    },
    "titleEn": "Tree Ensembles: Bagging, Random Forests & Gradient Boosting",
    "titleZh": "集成树：装袋法、随机森林与梯度提升树"
  },
  {
    "id": "c04-3",
    "block": "Block 1",
    "classNum": 4,
    "classTitle": "Nonlinear Machine Learning",
    "priority": true,
    "shortTitle": "4.3 Neural Networks & Early Stopping",
    "title": "前馈神经网络、早停机制、日期切分与排名分化",
    "slidesRef": "Lec04 · Slides 31–46, 49–56",
    "concepts": [
      {
        "headEn": "How Hidden Units Capture Interactions",
        "bodyEn": "Each nonlinear hidden unit takes a weighted combination of inputs (e.g., momentum and volatility) through an activation function such as ReLU, activating only in joint input regions to learn interactions.",
        "bodyZh": "隐藏单元对输入加权组合并施加非线性激活（如 ReLU），从而捕获多变量联合交互效应。"
      },
      {
        "headEn": "Early Stopping Criterion",
        "bodyEn": "Monitor validation loss across epochs and stop where validation loss reaches its minimum. Continuing while training loss falls and validation loss rises overfits training noise.",
        "bodyZh": "早停法以验证集损失最低点为准；训练损失继续下降而验证损失反弹即为过拟合。"
      },
      {
        "headEn": "Why Stock Panels Need Date-Based Splits",
        "bodyEn": "Stocks in the same week share market news and funding shocks—4,680 stock-week rows are NOT 4,680 independent observations. Random row splits leak contemporaneous market shocks across train and test.",
        "bodyZh": "同周股票共享市场冲击，随机按行切分会把同一周信息泄漏进训练集，必须按日期整周切分。"
      }
    ],
    "workedExample": {
      "title": "读取单隐藏单元 ReLU 神经网络预测",
      "formulaHtml": "h = max(0, w<sub>m</sub>m + w<sub>v</sub>v) &nbsp;→&nbsp; r̂<sup>e</sup> = b<sub>0</sub> + w<sub>h</sub>h",
      "given": "某极简网络设 h = max(0, 1.0·m − 1.0·v)，输出 r̂^e = 0.10% + 0.40%·h（m、v 为标准化动量与波动率）。股票 A：(m=1.0, v=0.5)；股票 B：(m=1.0, v=1.5)。",
      "steps": "Step 1: 股票 A：z_A = 1.0 − 0.5 = 0.5 → h_A = max(0, 0.5) = 0.5 → r̂^e_A = 0.10% + 0.40% × 0.5 = 0.30%。\nStep 2: 股票 B：z_B = 1.0 − 1.5 = −0.5 → h_B = max(0, −0.5) = 0.0 → r̂^e_B = 0.10% + 0.40% × 0.0 = 0.10%。\n结论：固定动量不变时，较高波动率使隐藏单元截断归零，从而压低预测收益。",
      "titleZh": "读取单隐藏单元 ReLU 神经网络预测",
      "givenZh": "某极简网络设 h = max(0, 1.0·m − 1.0·v)，输出 r̂^e = 0.10% + 0.40%·h（m、v 为标准化动量与波动率）。股票 A：(m=1.0, v=0.5)；股票 B：(m=1.0, v=1.5)。",
      "stepsZh": "Step 1: 股票 A：z_A = 1.0 − 0.5 = 0.5 → h_A = max(0, 0.5) = 0.5 → r̂^e_A = 0.10% + 0.40% × 0.5 = 0.30%。\nStep 2: 股票 B：z_B = 1.0 − 1.5 = −0.5 → h_B = max(0, −0.5) = 0.0 → r̂^e_B = 0.10% + 0.40% × 0.0 = 0.10%。\n结论：固定动量不变时，较高波动率使隐藏单元截断归零，从而压低预测收益。",
      "titleEn": "Reading a Single ReLU Hidden Unit",
      "givenEn": "Hidden unit h = max(0, 1.0·m − 1.0·v), output r̂^e = 0.10% + 0.40%·h. Stock A: (m=1.0, v=0.5); Stock B: (m=1.0, v=1.5).",
      "stepsEn": "Step 1 (Stock A): h_A = max(0, 0.5) = 0.5 → r̂^e_A = 0.10% + 0.40%(0.5) = 0.30%.\nStep 2 (Stock B): h_B = max(0, −0.5) = 0.0 → r̂^e_B = 0.10%. Higher volatility lowers the forecast holding momentum fixed.",
      "formulaHtmlEn": "h = max(0, w<sub>m</sub>m + w<sub>v</sub>v) &nbsp;→&nbsp; r̂<sup>e</sup> = b<sub>0</sub> + w<sub>h</sub>h",
      "formulaHtmlZh": "ReLU 隐藏单元输出 h = max(0, 线性组合) → 最终预测超额收益 = 偏置 + 权重 × h"
    },
    "distinction": {
      "titleEn": "More Hidden Units ≠ Better Future Forecasts",
      "bodyEn": "Extra hidden units add parameters that easily fit noise in limited financial time-series dates, worsening out-of-sample error.",
      "bodyZh": "在有限独立日期与高噪声的金融数据中，增加隐藏单元会放大过拟合风险。"
    },
    "cases": [
      {
        "nameEn": "Epoch 10 / 30 / 60 Early Stopping (Exam A B2a)",
        "pointEn": "Training loss falls 0.0030 → 0.0020 → 0.0015, while validation loss moves 0.0032 → 0.0024 → 0.0028 → select 30 epochs.",
        "pointZh": "验证损失在第 30 轮达到最低 0.0024，第 60 轮反弹至 0.0028，故应选 30 轮。"
      }
    ],
    "check": {
      "id": "chk-c04-3",
      "type": "mcq",
      "block": "Block 1",
      "titleZh": "个股面板为何必须按日期切分",
      "titleEn": "Why Stock Panels Need Date-Based Splits",
      "stemEn": "A weekly stock panel contains 30 stocks over 156 weeks (4,680 stock-week rows). Why must training, validation, and test sets be split by date rather than by randomly sampling rows across the full panel?",
      "stemZh": "某周度个股面板包含 30 只股票、156 周（共 4,680 条个股-周记录）。为何必须按日期切分训练、验证与测试集，而不能在全部记录中随机抽行切分？",
      "hint": "思考同一周内不同股票的收益受什么共同因素驱动，随机抽行会让测试周的什么信息泄露到训练集。",
      "options": [
        {
          "key": "A",
          "en": "Random row splits leak same-week market shocks from training stocks into test stocks and violate real-time forecasting order.",
          "zh": "随机抽行会把同一周的共同市场冲击从训练股泄露给测试股，并违背实时预测的时间顺序。"
        },
        {
          "key": "B",
          "en": "Neural networks cannot compute gradients when rows are ordered chronologically.",
          "zh": "样本按时间排列时神经网络无法计算梯度。"
        },
        {
          "key": "C",
          "en": "Date-based splits guarantee positive out-of-sample R² for nonlinear models.",
          "zh": "按日期切分可以保证非线性模型取得正的样本外 R²。"
        },
        {
          "key": "D",
          "en": "Random row splits reduce the total number of stock-week observations.",
          "zh": "随机抽行会减少面板中的总观测行数。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "Stocks in the same week share common market and sector shocks. Randomly assigning some stocks from week t to training and others to test leaks contemporaneous market information and breaks chronological causality.",
      "whyCorrectZh": "同一周内的股票共享共同的市场与行业冲击。若将第 t 周部分股票分入训练集、部分分入测试集，会直接泄露当期市场环境信息，破坏真实世界“用过去预测未来”的因果顺序。",
      "distractors": [
        {
          "key": "B",
          "en": "Gradient computation does not require mixing future and past dates across splits.",
          "zh": "梯度计算无需跨时间混洗训练与测试集。"
        },
        {
          "key": "C",
          "en": "Honest chronological splits often reveal weak or negative OOS R² rather than guaranteeing positive values.",
          "zh": "诚实的时间切分是为了客观检验，并不会保证正的样本外 R²。"
        },
        {
          "key": "D",
          "en": "Row count stays 4,680 under either split method.",
          "zh": "两种切分方式下的总行数均为 4,680 行。"
        }
      ]
    },
    "titleEn": "Feed-Forward Neural Networks, Early Stopping & Date-Based Splits",
    "titleZh": "前馈神经网络、早停准则与按日期切分面板"
  },
  {
    "id": "c05-1",
    "block": "Block 1",
    "classNum": 5,
    "classTitle": "Interpretable ML & Portfolio Decisions",
    "priority": true,
    "shortTitle": "5.1 Drop-to-Zero & Response Curves",
    "title": "线性贡献分解、置零重要性与响应曲线",
    "slidesRef": "Lec05 · Slides 01–12, 26",
    "concepts": [
      {
        "headEn": "Drop-to-Zero Feature Importance",
        "bodyEn": "Set one centered predictor to zero without refitting the model and measure ΔR² = R²_full − R²_drop = (SSE_drop − SSE_full) / SSE_0. Larger score means greater model reliance, but the score has no sign/direction and correlated substitutes can shrink it.",
        "bodyZh": "不重训模型将某中心化特征置零，测算拟合 R² 降幅；分数无正负方向，且受共线替代变量影响。"
      },
      {
        "headEn": "Response Curves (Partial Dependence)",
        "bodyEn": "Plot fitted predictions while varying one input (e.g., momentum) and holding other inputs fixed. A rising-then-falling curve shows the fitted effect changes nonlinearly with the predictor's level.",
        "bodyZh": "固定其他变量观察单变量变化时的拟合预测曲线，可直观识别非线性关系。"
      },
      {
        "headEn": "Limits of Interpretability",
        "bodyEn": "Feature importance and response curves describe how the fitted model behaves on training inputs—they do not measure realized returns or establish a causal effect.",
        "bodyZh": "特征重要度与响应曲线仅反映拟合模型内部结构，不等于实际实现收益或因果关系。"
      }
    ],
    "workedExample": {
      "title": "置零特征重要性 ΔR² 计算示例",
      "formulaHtml": "R<sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">SSE</span><span class=\"den\">∑(r<sub>i,t</sub><sup>e</sup>)<sup>2</sup></span></span> &nbsp;|&nbsp; ΔR<sub>j</sub><sup>2</sup> = R<sub>full</sub><sup>2</sup> − R<sub>drop j</sub><sup>2</sup>",
      "given": "同一训练样本上，零预测基准平方和 ∑(r^e)² = 20。原拟合模型误差平方和 SSE_orig = 9.6；不重新拟合模型，仅将已居中的动量秩特征全部置零后，误差平方和升至 SSE_zero = 11.2。",
      "steps": "Step 1: 原拟合 R²_orig = 1 − 9.6 / 20 = 0.52。\nStep 2: 动量置零后 R²_zero = 1 − 11.2 / 20 = 0.44。\nStep 3: ΔR²_momentum = 0.52 − 0.44 = 0.08（即 8 个百分点）。\n结论：在不重估模型的前提下，去掉动量信息使拟合 R² 下降 8 个百分点。",
      "titleZh": "置零特征重要性 ΔR² 计算示例",
      "givenZh": "同一训练样本上，零预测基准平方和 ∑(r^e)² = 20。原拟合模型误差平方和 SSE_orig = 9.6；不重新拟合模型，仅将已居中的动量秩特征全部置零后，误差平方和升至 SSE_zero = 11.2。",
      "stepsZh": "Step 1: 原拟合 R²_orig = 1 − 9.6 / 20 = 0.52。\nStep 2: 动量置零后 R²_zero = 1 − 11.2 / 20 = 0.44。\nStep 3: ΔR²_momentum = 0.52 − 0.44 = 0.08（即 8 个百分点）。\n结论：在不重估模型的前提下，去掉动量信息使拟合 R² 下降 8 个百分点。",
      "titleEn": "Drop-to-Zero Feature Importance Calculation (Lec05 Slide 8)",
      "givenEn": "Zero-forecast benchmark ∑(r^e)² = 20. Original model SSE = 9.6; setting centered momentum rank to zero without refitting raises SSE to 11.2.",
      "stepsEn": "Step 1: R²_full = 1 − 9.6 / 20 = 0.52. Step 2: R²_drop = 1 − 11.2 / 20 = 0.44.\nStep 3: ΔR²_momentum = 0.52 − 0.44 = 0.08 (8 percentage points).",
      "formulaHtmlEn": "R<sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">SSE</span><span class=\"den\">∑(r<sub>i,t</sub><sup>e</sup>)<sup>2</sup></span></span> &nbsp;|&nbsp; ΔR<sub>j</sub><sup>2</sup> = R<sub>full</sub><sup>2</sup> − R<sub>drop j</sub><sup>2</sup>",
      "formulaHtmlZh": "置零法特征重要性 ΔR² = 完整模型 R² − 将第 j 个特征置零后的 R²"
    },
    "distinction": {
      "titleEn": "Model Response Curve (PDP) ≠ Realized Return or Causal Proof",
      "bodyEn": "Holding other inputs fixed creates a model diagnostic, not a controlled experiment; the curve peak does not identify a guaranteed profitable trading signal.",
      "bodyZh": "固定其他输入画出的曲线是模型诊断工具，绝非受控因果实验或保底盈利信号。"
    },
    "cases": [
      {
        "nameEn": "Drop-to-Zero Calculation (Lec05 Slides 8 & 26)",
        "pointEn": "If zero-benchmark SSE_0 = 200, full model SSE = 80 (R²=0.60), and dropping one feature raises SSE to 100 (R²=0.50), then ΔR² = 0.10 (10 percentage points).",
        "pointZh": "SSE_0=200、原 SSE=80、置零后 SSE=100 → ΔR² = 0.10（10 个百分点）。"
      }
    ],
    "check": {
      "id": "chk-c05-1",
      "type": "mcq",
      "block": "Block 1",
      "titleZh": "置零特征重要性 ΔR² 计算",
      "titleEn": "Drop-to-Zero Importance",
      "stemEn": "On the same observations, the zero-forecast benchmark has squared error 200. A fitted model has squared error 80. Setting one centered characteristic to zero raises the squared error to 100, with the model otherwise unchanged. What is the reduction in fitted R²?",
      "stemZh": "在同一批样本上，零预测基准的误差平方和为 200。某拟合模型的误差平方和为 80；保持模型参数不变，将某一居中特征置零后误差平方和升至 100。该特征引起的拟合 R² 下降幅度是多少？",
      "hint": "分别计算原模型 R² = 1 − 80/200 与置零后 R² = 1 − 100/200，再求差值。",
      "options": [
        {
          "key": "A",
          "en": "0.10, or 10 percentage points.",
          "zh": "0.10，即 10 个百分点。"
        },
        {
          "key": "B",
          "en": "0.20, or 20 percentage points.",
          "zh": "0.20，即 20 个百分点。"
        },
        {
          "key": "C",
          "en": "0.40, or 40 percentage points.",
          "zh": "0.40，即 40 个百分点。"
        },
        {
          "key": "D",
          "en": "0.50, or 50 percentage points.",
          "zh": "0.50，即 50 个百分点。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "Original fitted R² = 1 − 80/200 = 0.60. After dropping the feature to zero, R² = 1 − 100/200 = 0.50. The reduction is 0.60 − 0.50 = 0.10 (10 percentage points).",
      "whyCorrectZh": "原拟合 R² = 1 − 80/200 = 0.60；置零后 R² = 1 − 100/200 = 0.50；两者之差 ΔR² = 0.60 − 0.50 = 0.10（10 个百分点）。",
      "distractors": [
        {
          "key": "B",
          "en": "20 is the raw SSE increase (100 − 80), which must be divided by the benchmark SSE (200) to get 0.10.",
          "zh": "20 是误差平方和的绝对增量，除以基准 200 后才得 0.10。"
        },
        {
          "key": "C",
          "en": "0.40 is 80/200 (the original SSE ratio), not the change in R².",
          "zh": "0.40 是原误差占比 80/200，而非 R² 降幅。"
        },
        {
          "key": "D",
          "en": "0.50 is the new R² level after dropping the feature, not the reduction.",
          "zh": "0.50 是置零后的新 R² 水平，而非下降幅度。"
        }
      ]
    },
    "titleEn": "Interpretable ML: Drop-to-Zero Importance & Response Curves (PDP)",
    "titleZh": "可解释 ML：置零法特征重要性与响应曲线（PDP）"
  },
  {
    "id": "c05-2",
    "block": "Block 1",
    "classNum": 5,
    "classTitle": "Interpretable ML & Portfolio Decisions",
    "priority": true,
    "shortTitle": "5.2 Portfolio Weights, Costs & Sharpe",
    "title": "多头与多空授权、预测加权、复利路径与年化夏普比率",
    "slidesRef": "Lec05 · Slides 13–25, 27, 43",
    "concepts": [
      {
        "headEn": "Long-Only vs. Dollar-Neutral Long-Short",
        "bodyEn": "Long-only: w_i ≥ 0, ∑w_i = 1. Dollar-neutral long-short: ∑w_i = 0 (zero net dollars, though market beta can still be nonzero), adding borrow, margin, and short-recall constraints.",
        "bodyZh": "多头组合满仓受基准约束；美元中性多空净敞口为 0 但 Beta 未必为 0，且引入融券与保证金约束。"
      },
      {
        "headEn": "Gross & Net Exposure",
        "bodyEn": "Gross exposure = ∑|w_i| (total capital at risk across longs and shorts); Net exposure = ∑w_i (directional tilt). E.g., 60% long + 40% short → 100% gross, +20% net.",
        "bodyZh": "总敞口取多空权重绝对值之和，净敞口为权重代数和。"
      },
      {
        "headEn": "Transaction Costs & Net Sharpe Ratio",
        "bodyEn": "Two-sided turnover cost = (Buy% + Sell%) × one-way cost rate. A constant periodic cost lowers mean excess return without changing volatility σ. Annualize weekly Sharpe by √52 (monthly by √12), never by 52.",
        "bodyZh": "双边换手成本降低净均值但不改波动率；周夏普年化乘 √52，切勿直接乘 52。"
      },
      {
        "headEn": "Arithmetic Mean vs. Compounded Wealth",
        "bodyEn": "+10% then −10% gives 0% arithmetic mean, yet compounded wealth is 1.10 × 0.90 = 0.99 (−1%). Sharpe uses arithmetic mean excess return; cumulative wealth shows actual capital growth.",
        "bodyZh": "夏普比率用算术平均超额收益，复利路径才反映真实资本增值。"
      }
    ],
    "workedExample": {
      "title": "去均值预测加权组合与总/净敞口计算",
      "formulaHtml": "w<sub>i</sub> = <span class=\"math-frac\"><span class=\"num\">s<sub>i</sub></span><span class=\"den\">∑|s<sub>j</sub>|</span></span> &nbsp;|&nbsp; r<sub>p</sub> = ∑ w<sub>i</sub> r<sub>i</sub>",
      "given": "四只股票去均值预测 s = (0.3%, 0.1%, −0.1%, −0.3%)，次周实现收益 r = (2%, 1%, −1%, −2%)。",
      "steps": "Step 1: 计算 ∑|s_j| = 0.3 + 0.1 + 0.1 + 0.3 = 0.8%。\nStep 2: 权重 w = (37.5%, 12.5%, −12.5%, −37.5%)。\nStep 3: 净敞口 ∑w_i = 0%；总敞口 ∑|w_i| = 100%。\nStep 4: 组合收益 r_p = 0.375(2%) + 0.125(1%) − 0.125(−1%) − 0.375(−2%) = 1.75%。",
      "titleZh": "去均值预测加权组合与总/净敞口计算",
      "givenZh": "四只股票去均值预测 s = (0.3%, 0.1%, −0.1%, −0.3%)，次周实现收益 r = (2%, 1%, −1%, −2%)。",
      "stepsZh": "Step 1: 计算 ∑|s_j| = 0.3 + 0.1 + 0.1 + 0.3 = 0.8%。\nStep 2: 权重 w = (37.5%, 12.5%, −12.5%, −37.5%)。\nStep 3: 净敞口 ∑w_i = 0%；总敞口 ∑|w_i| = 100%。\nStep 4: 组合收益 r_p = 0.375(2%) + 0.125(1%) − 0.125(−1%) − 0.375(−2%) = 1.75%。",
      "titleEn": "Forecast-Weighted Long-Short Positions (Lec05 Slide 20)",
      "givenEn": "Four demeaned forecasts s = (0.3%, 0.1%, −0.1%, −0.3%) and next-week returns r = (2%, 1%, −1%, −2%).",
      "stepsEn": "Step 1: ∑|s_j| = 0.8% → weights w = (37.5%, 12.5%, −12.5%, −37.5%).\nStep 2: Gross = 100%, Net = 0%; r_p = 0.375(2%) + 0.125(1%) − 0.125(−1%) − 0.375(−2%) = 1.75%.",
      "formulaHtmlEn": "w<sub>i</sub> = <span class=\"math-frac\"><span class=\"num\">s<sub>i</sub></span><span class=\"den\">∑|s<sub>j</sub>|</span></span> &nbsp;|&nbsp; r<sub>p</sub> = ∑ w<sub>i</sub> r<sub>i</sub>",
      "formulaHtmlZh": "个股权重 = 信号强度 / 所有信号绝对值之和（总敞口 = 1）&nbsp;|&nbsp; 组合收益 = 权重 × 收益之和"
    },
    "distinction": {
      "titleEn": "Gross Return / Arithmetic Mean ≠ Net Risk-Adjusted Performance",
      "bodyEn": "High turnover can turn a positive gross signal into a weak or negative net Sharpe after deducting realistic trading costs.",
      "bodyZh": "高频调仓的双边交易成本会显著拉低净均值与净夏普比率。"
    },
    "cases": [
      {
        "nameEn": "Forecast-Weighted Long-Short Rule",
        "pointEn": "Demean forecasts s_i = r̂_i − r̄, then scale w_i = s_i / ∑|s_j| to fix Gross = 100% and Net = 0%.",
        "pointZh": "去均值预测按绝对值之和归一化，自动实现 Gross=100%、Net=0%。"
      }
    ],
    "check": {
      "id": "chk-c05-2",
      "type": "calculation",
      "block": "Block 1",
      "titleZh": "交易成本与扣费前后年化夏普比率计算",
      "titleEn": "Trading Costs and Gross vs. Net Annualized Sharpe Ratios",
      "stemEn": "A weekly strategy buys 30% and sells 30% of portfolio value each week, at a cost of 10 bp (0.10%) per purchase or sale. Its gross weekly return has mean 0.30% and standard deviation 1.80%. The weekly risk-free rate is 0.05% (constant, so volatility is unchanged after deducting fixed weekly costs). Using SR_annual = √52 × (r̄_p − r_f) / s(r_p), calculate: (1) weekly trading cost as % of portfolio value; (2) gross annualized Sharpe ratio (2 decimals); (3) net annualized Sharpe ratio (2 decimals).",
      "stemZh": "某周度策略每周买入 30% 并卖出 30% 的组合市值，每笔买入或卖出的交易成本为成交额的 10 bp（0.10%）。其扣费前周均收益率为 0.30%，周度标准差为 1.80%，周无风险利率恒为 0.05%（固定扣费不改变波动率）。使用 SR_annual = √52 × (r̄_p − r_f) / s(r_p)，请计算：(1) 每周交易成本占组合市值的百分比；(2) 扣费前年化夏普比率（保留两位小数）；(3) 扣费后年化夏普比率（保留两位小数）。",
      "hint": "周成交总比例 = 30% + 30% = 60%；注意 10 bp = 0.001；√52 ≈ 7.2111。",
      "fields": [
        {
          "key": "cost",
          "label": "每周交易成本 (百分比，如 0.06%)",
          "expected": 0.0006,
          "unitType": "percent",
          "display": "0.06%"
        },
        {
          "key": "grossSR",
          "label": "扣费前年化夏普比率 (保留两位小数)",
          "expected": 1,
          "unitType": "number",
          "display": "1.00"
        },
        {
          "key": "netSR",
          "label": "扣费后年化夏普比率 (保留两位小数)",
          "expected": 0.76,
          "unitType": "number",
          "display": "0.76"
        }
      ],
      "stepsEn": "Step 1: Weekly cost = 0.001 × (0.30 + 0.30) = 0.0006 = 0.06%.\nStep 2: Gross excess return = 0.30% − 0.05% = 0.25%. Gross SR_annual = (0.25 / 1.80) × √52 ≈ 0.1389 × 7.2111 ≈ 1.00.\nStep 3: Net mean return = 0.30% − 0.06% = 0.24%; net excess return = 0.24% − 0.05% = 0.19%. Net SR_annual = (0.19 / 1.80) × √52 ≈ 0.1056 × 7.2111 ≈ 0.76.",
      "stepsZh": "第一步：每周交易成本 = 0.001 × (0.30 + 0.30) = 0.0006 = 0.06%。\n第二步：扣费前周超额收益 = 0.30% − 0.05% = 0.25%，扣费前年化夏普 = (0.25 / 1.80) × √52 ≈ 1.00。\n第三步：扣费后周净收益 = 0.30% − 0.06% = 0.24%，净超额收益 = 0.19%，扣费后年化夏普 = (0.19 / 1.80) × √52 ≈ 0.76。",
      "commonTrap": "常见错误：(1) 只按单边 30% 算成本而忽略双边换手 60%；(2) 分子忘记减去 0.05% 无风险利率；(3) 用 52 而非 √52 进行年化。"
    },
    "titleEn": "Portfolio Construction: Exposure, Turnover Costs, Compounding & Sharpe",
    "titleZh": "组合权重、敞口、交易成本、复利与夏普比率"
  },
  {
    "id": "c05-3",
    "block": "Block 1",
    "classNum": 5,
    "classTitle": "Interpretable ML & Portfolio Decisions",
    "priority": true,
    "shortTitle": "5.3 Drawdown, Timing & CAPM Alpha",
    "title": "均值-方差择时仓位、最大回撤与本土基准 CAPM 归因",
    "slidesRef": "Lec05 · Slides 28–54",
    "concepts": [
      {
        "headEn": "Maximum Drawdown (MDD)",
        "bodyEn": "MDD = (Peak − Subsequent Trough) / Peak. Always divide by the prior peak wealth—never by initial wealth—and use the lowest subsequent trough, not ending wealth.",
        "bodyZh": "最大回撤分母必须是此前高点 Peak，绝不能用初始本金或期末值替代。"
      },
      {
        "headEn": "Forecast Accuracy ≠ Timing Beats Buy-and-Hold",
        "bodyEn": "Class 2 OLS beats MA(12) on MSE in all three markets, yet a simple long-or-cash timing rule trails buy-and-hold in the U.S. (7.1% vs. 13.8%) and HKSAR while helping in CSI 300.",
        "bodyZh": "样本外 MSE 跑赢 MA(12) 不保证择时策略跑赢买入持有基准。"
      },
      {
        "headEn": "CAPM Alpha Requires a Local Market Benchmark",
        "bodyEn": "r̂_p^e = α + β(r_m − r_f). Evaluate HKSAR portfolios against the Hang Seng market excess return matched in frequency and risk-free convention—not S&P 500. One positive week does not establish persistent CAPM alpha.",
        "bodyZh": "港股组合必须使用恒生指数超额收益作本地基准；单周正异常收益不确立长期正 alpha。"
      }
    ],
    "workedExample": {
      "title": "择时风险仓位计算（年化波动率转月度方差）",
      "formulaHtml": "w<sub>t−1</sub> = min(1, max(0, <span class=\"math-frac\"><span class=\"num\">r̂<sub>m,t</sub><sup>e</sup></span><span class=\"den\">γ · (σ<sub>annual</sub> / √12)<sup>2</sup></span></span>))",
      "given": "某月模型预测 SPY 超额收益 r̂^e = 0.337%，滞后年化波动率 σ_annual = 19.09%，风险厌恶系数 γ = 5，仓位限制 0 ≤ w ≤ 1。",
      "steps": "Step 1: 将年化波动率换算为月度方差：σ²_monthly = (0.1909 / √12)² = 0.03644 / 12 ≈ 0.003037。\nStep 2: 代入仓位公式：w = 0.00337 / (5 × 0.003037) ≈ 0.222 = 22.2%。\nStep 3: 若当月无风险收益 0.45%、SPY 跌 −1.63%，则组合收益 = 0.222×(−1.63%) + 0.778×0.45% ≈ −0.01%。",
      "titleZh": "择时风险仓位计算（年化波动率转月度方差）",
      "givenZh": "某月模型预测 SPY 超额收益 r̂^e = 0.337%，滞后年化波动率 σ_annual = 19.09%，风险厌恶系数 γ = 5，仓位限制 0 ≤ w ≤ 1。",
      "stepsZh": "Step 1: 将年化波动率换算为月度方差：σ²_monthly = (0.1909 / √12)² = 0.03644 / 12 ≈ 0.003037。\nStep 2: 代入仓位公式：w = 0.00337 / (5 × 0.003037) ≈ 0.222 = 22.2%。\nStep 3: 若当月无风险收益 0.45%、SPY 跌 −1.63%，则组合收益 = 0.222×(−1.63%) + 0.778×0.45% ≈ −0.01%。",
      "titleEn": "Forecast-and-Risk Position Sizing (Lec05 Slide 37)",
      "givenEn": "SPY forecast excess return r̂^e = 0.337%, lagged annualized volatility = 19.09%, risk aversion γ = 5, weight cap 0 ≤ w ≤ 1.",
      "stepsEn": "Step 1: Monthly variance σ²_monthly = (0.1909 / √12)² ≈ 0.003037.\nStep 2: w = 0.00337 / (5 × 0.003037) ≈ 22.2%. With r_f = 0.45% and SPY = −1.63%, portfolio return ≈ −0.01%.",
      "formulaHtmlEn": "w<sub>t−1</sub> = min(1, max(0, <span class=\"math-frac\"><span class=\"num\">r̂<sub>m,t</sub><sup>e</sup></span><span class=\"den\">γ · (σ<sub>annual</sub> / √12)<sup>2</sup></span></span>))",
      "formulaHtmlZh": "择时仓位 = 截断在 [0, 1] 内的「预测月度超额收益 / (风险厌恶系数 γ × 月度方差)」"
    },
    "distinction": {
      "titleEn": "One-Week Abnormal Return ≠ Statistically Significant CAPM Alpha",
      "bodyEn": "CAPM alpha is the multi-period regression intercept evaluated against its standard error; one positive week can simply be idiosyncratic noise.",
      "bodyZh": "CAPM alpha 需跨多期样本检验统计显著性，单周正超额收益不足以证明选股能力。"
    },
    "cases": [
      {
        "nameEn": "Wealth Path 100 → 120 → 90 → 110 (Exam B A5)",
        "pointEn": "Peak = 120, subsequent trough = 90 → MDD = (120 − 90) / 120 = 25%.",
        "pointZh": "此前高点 120、随后谷底 90 → MDD = 25%。"
      }
    ],
    "check": {
      "id": "chk-c05-3",
      "type": "calculation",
      "block": "Block 1",
      "titleZh": "CAPM 基准收益与单周异常收益计算",
      "titleEn": "What Is the CAPM Benchmark Return?",
      "stemEn": "In one week, the risk-free return is R_f = 0.10% and the market excess return is MKT − R_F = 1.00%. A portfolio has a market beta of β_M = 1.10 and a realized return of R_p = 1.40%. Using R_CAPM = R_f + β_M(MKT − R_F) and Abnormal Return = R_p − R_CAPM, calculate: (1) the CAPM benchmark return R_CAPM; (2) the portfolio one-week abnormal return.",
      "stemZh": "在某一周内，无风险收益率 R_f = 0.10%，市场超额收益率 MKT − R_F = 1.00%。某投资组合的市场贝塔 β_M = 1.10，当周实现收益率 R_p = 1.40%。请根据 R_CAPM = R_f + β_M(MKT − R_F) 及异常收益 = R_p − R_CAPM，计算：(1) CAPM 基准收益率；(2) 该组合当周的异常收益率。",
      "hint": "注意题目给出的 1.00% 已经是市场超额收益 (MKT − R_F)，不要再额外减去 R_f。",
      "fields": [
        {
          "key": "capm",
          "label": "CAPM 基准收益率 R_CAPM (百分比，如 1.20%)",
          "expected": 0.012,
          "unitType": "percent",
          "display": "1.20%"
        },
        {
          "key": "abnormal",
          "label": "单周异常收益率 (百分比，如 0.20%)",
          "expected": 0.002,
          "unitType": "percent",
          "display": "0.20%"
        }
      ],
      "stepsEn": "Step 1: R_CAPM = 0.10% + 1.10 × 1.00% = 0.10% + 1.10% = 1.20%.\nStep 2: One-week abnormal return = R_p − R_CAPM = 1.40% − 1.20% = 0.20%.\nNote: A single positive week reflects one noisy realization and does not establish statistically significant CAPM alpha.",
      "stepsZh": "第一步：R_CAPM = 0.10% + 1.10 × 1.00% = 0.10% + 1.10% = 1.20%。\n第二步：单周异常收益 = 1.40% − 1.20% = 0.20%。\n说明：单周跑赢基准不能证明存在显著的 CAPM Alpha，需多期回归与显著性检验。",
      "commonTrap": "常见误区是把 MKT − R_F 误当成市场总收益 MKT，重复减去 0.10%（误算 R_CAPM 为 1.09%）。"
    },
    "titleEn": "Maximum Drawdown, Market Timing & Local-Benchmark CAPM Alpha",
    "titleZh": "最大回撤、市场择时与本地基准 CAPM Alpha"
  }
];
