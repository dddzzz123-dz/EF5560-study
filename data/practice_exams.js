/* =====================================================================
   EF5560_Study_OS.exe — Official Practice Exams A & B (44 Questions)
   Concise Exam-Ready Model Answers · Aligned with practice_exam_A/B.pdf
   ===================================================================== */

window.EF5560_PRACTICE_EXAMS = {
  "A": [
    {
      "id": "examA-A1",
      "section": "A",
      "shortLabel": "A1",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "Ridge Regression Penalty",
      "titleZh": "岭回归平方惩罚的作用",
      "stemEn": "1. Several correlated market predictors produce unstable OLS coefficients across nearby samples. An analyst uses Ridge while retaining the same original inputs. Which change is most consistent with the purpose of its squared-coefficient penalty?",
      "stemZh": "多个相关性较高的市场预测变量导致 OLS 系数在相近样本间剧烈波动。分析师保留相同原始输入并改用岭回归（Ridge）。哪项变化最符合其平方系数惩罚的目的？",
      "hint": "回忆 L2 惩罚在偏差-方差权衡（bias-variance trade-off）中的作用：牺牲少量训练集拟合度换取系数稳定性。",
      "options": [
        {
          "key": "A",
          "en": "Unchanged slopes with a smaller reported standard error, because the penalty affects only inference.",
          "zh": "斜率不变仅标准误变小，因为惩罚只影响统计推断。"
        },
        {
          "key": "B",
          "en": "Smaller, more stable slopes, at the possible cost of a worse fit to the training observations.",
          "zh": "斜率收缩得更小、更稳定，可能以训练集拟合度略有下降为代价。"
        },
        {
          "key": "C",
          "en": "A separate forecast for every training observation, eliminating the need to estimate common coefficients.",
          "zh": "为每个训练样本生成独立预测，无需估计公共系数。"
        },
        {
          "key": "D",
          "en": "Larger slopes on every predictor, because retaining all inputs requires increasing their individual contributions.",
          "zh": "每个预测变量的斜率都变大，因为保留全部输入需要放大各自贡献。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Ridge adds an L2 penalty (λ∑β_j²) that shrinks correlated coefficients toward zero, stabilizing estimates across samples at the cost of slightly higher training SSE.",
      "whyCorrectZh": "岭回归加入 L2 平方惩罚项，将相关变量的系数向零收缩，从而提高跨样本稳定性，代价是训练集拟合误差可能略微上升。",
      "distractors": [
        {
          "key": "A",
          "en": "Ridge directly alters the estimated slopes, not just standard errors.",
          "zh": "岭回归会直接改变系数估计值本身，并非只影响标准误。"
        },
        {
          "key": "C",
          "en": "Ridge still estimates a single shared linear coefficient vector.",
          "zh": "岭回归依然估计一组共享的线性系数向量。"
        },
        {
          "key": "D",
          "en": "The penalty shrinks coefficients rather than enlarging them.",
          "zh": "惩罚项的作用是压缩而非放大斜率。"
        }
      ]
    },
    {
      "id": "examA-A2",
      "section": "A",
      "shortLabel": "A2",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "Nested OLS Fitting Errors",
      "titleZh": "嵌套 OLS 回归的样本内与样本外误差",
      "stemEn": "2. A researcher adds several predictors to an OLS return regression using exactly the same observations. The larger model contains the smaller one. Which statement about their fitting errors is correct?",
      "stemZh": "研究员在完全相同的样本上向 OLS 收益回归中添加了若干预测变量（大模型包含小模型）。关于两者拟合误差的表述哪项正确？",
      "hint": "区分训练集 SSE（机械单调非增）与样本外预测误差（可能因过拟合而恶化）。",
      "options": [
        {
          "key": "A",
          "en": "The larger model must have lower forecast error on later observations.",
          "zh": "大模型在后续样本上的预测误差必然更低。"
        },
        {
          "key": "B",
          "en": "The larger model's training SSE must fall strictly for every additional predictor.",
          "zh": "每增加一个变量，大模型的训练集 SSE 必然严格下降。"
        },
        {
          "key": "C",
          "en": "The larger model's training SSE cannot rise, but later forecast error can rise.",
          "zh": "大模型的训练集 SSE 不会上升，但后续样本外预测误差可能上升。"
        },
        {
          "key": "D",
          "en": "The smaller model must have the higher in-sample R-squared.",
          "zh": "小模型的样本内 R² 必然更高。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Because the larger model nests the smaller one (setting extra slopes to zero reproduces the smaller model), training SSE can never increase; however, fitting noise can worsen out-of-sample forecast error.",
      "whyCorrectZh": "大模型包含小模型（将新增系数设为 0 即可退化为小模型），因此训练集 SSE 绝不会上升；但拟合噪声可能导致样本外预测误差上升。",
      "distractors": [
        {
          "key": "A",
          "en": "More predictors can overfit and increase out-of-sample error.",
          "zh": "增加变量容易过拟合，样本外误差可能反而更高。"
        },
        {
          "key": "B",
          "en": "Training SSE can stay unchanged (not strictly fall) if an added predictor has zero sample correlation with residuals.",
          "zh": "若新增变量与残差无关，训练集 SSE 可能持平，未必“严格”下降。"
        },
        {
          "key": "D",
          "en": "In-sample R² cannot be higher for the smaller nested model.",
          "zh": "小模型的样本内 R² 不可能高于包含它的更大模型。"
        }
      ]
    },
    {
      "id": "examA-A3",
      "section": "A",
      "shortLabel": "A3",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "PCR vs. PLS",
      "titleZh": "主成分回归（PCR）与偏最小二乘（PLS）辨析",
      "stemEn": "3. An analyst wants components that summarize correlated predictors before fitting a return equation. Another analyst wants training returns to influence component construction. Which distinction between PCR and PLS addresses these two objectives?",
      "stemZh": "一位分析师希望先用成分概括相关预测变量再拟合收益方程；另一位希望训练集收益能参与成分构造。PCR 与 PLS 的哪项区别对应这两个目标？",
      "hint": "关键区别：构造降维成分时是否使用训练集的目标变量 y（注意严禁使用测试集 y）。",
      "options": [
        {
          "key": "A",
          "en": "Both use training returns to construct components, but only PCR retains the original predictors.",
          "zh": "两者都用训练收益构造成分，但只有 PCR 保留原始变量。"
        },
        {
          "key": "B",
          "en": "PCR selects original predictors by significance, whereas PLS groups observations by tree thresholds.",
          "zh": "PCR 按显著性选原始变量，PLS 按树阈值分组。"
        },
        {
          "key": "C",
          "en": "PCR forms components from predictors alone; PLS also uses training returns when constructing components.",
          "zh": "PCR 仅用预测变量构造成分；PLS 在构造成分时同时利用训练集收益。"
        },
        {
          "key": "D",
          "en": "PLS uses final test returns to construct components, whereas PCR must use validation returns.",
          "zh": "PLS 使用最终测试集收益构造成分，PCR 必须使用验证集收益。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "PCR is unsupervised in its dimension-reduction step (extracting variance from X alone), whereas PLS is supervised and uses training-sample returns y alongside X to form predictive components.",
      "whyCorrectZh": "PCR 的降维步骤仅依赖预测变量 X 本身的方差；PLS 则在构造因子时结合训练集收益 y 与 X 的协方差，使成分直接服务于预测目标。",
      "distractors": [
        {
          "key": "A",
          "en": "PCR does not use training returns to form its principal components.",
          "zh": "PCR 构造主成分时不使用训练集收益。"
        },
        {
          "key": "B",
          "en": "Neither PCR nor PLS is significance selection or regression trees.",
          "zh": "PCR 不是显著性筛选，PLS 也不是回归树。"
        },
        {
          "key": "D",
          "en": "Using final test returns in model construction would be severe data leakage.",
          "zh": "在构造成分时使用测试集收益属于严重数据泄漏。"
        }
      ]
    },
    {
      "id": "examA-A4",
      "section": "A",
      "shortLabel": "A4",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "CAPM Fitted Excess Return",
      "titleZh": "CAPM 拟合超额收益计算",
      "stemEn": "4. A fitted monthly performance regression has alpha 0.20% and market beta 1.50. Market excess return changes from zero to 2.00%. What happens to the fitted portfolio excess return?",
      "stemZh": "某月度绩效回归的拟合结果为 alpha = 0.20%，市场 beta = 1.50。当市场超额收益从 0 变为 2.00% 时，拟合组合超额收益如何变化？",
      "hint": "代入 r̂_p^e = α + β(r_m − r_f)，分别算市场超额收益为 0 与 2.00% 时的值。",
      "options": [
        {
          "key": "A",
          "en": "It rises from 1.50% to 1.70%.",
          "zh": "从 1.50% 升至 1.70%。"
        },
        {
          "key": "B",
          "en": "It rises from zero to 3.00%.",
          "zh": "从 0 升至 3.00%。"
        },
        {
          "key": "C",
          "en": "It rises from 0.20% to 3.20%.",
          "zh": "从 0.20% 升至 3.20%。"
        },
        {
          "key": "D",
          "en": "It rises from 0.20% to 2.20%.",
          "zh": "从 0.20% 升至 2.20%。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "At 0% market excess return, fitted return = 0.20% + 1.50(0%) = 0.20%. At 2.00%, fitted return = 0.20% + 1.50(2.00%) = 0.20% + 3.00% = 3.20%.",
      "whyCorrectZh": "当市场超额收益为 0 时，拟合值为 α = 0.20%；升至 2.00% 时，拟合值为 0.20% + 1.50 × 2.00% = 3.20%。",
      "distractors": [
        {
          "key": "A",
          "en": "Confuses alpha with beta as the intercept.",
          "zh": "把 beta 当成了截距项。"
        },
        {
          "key": "B",
          "en": "Omits the alpha intercept of 0.20%.",
          "zh": "漏加了 0.20% 的截距 alpha。"
        },
        {
          "key": "D",
          "en": "Uses beta = 1.00 instead of 1.50.",
          "zh": "误按 beta = 1.00 计算增量。"
        }
      ]
    },
    {
      "id": "examA-A5",
      "section": "A",
      "shortLabel": "A5",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "Transaction Costs & Weekly Sharpe Ratio",
      "titleZh": "双边换手成本与周度夏普比率",
      "stemEn": "5. Each week a portfolio buys 30% and sells 30% of its value at 10 bp per trade. Gross mean excess return is 0.30% and volatility 3.00%. What are net mean and weekly Sharpe ratio?",
      "stemZh": "某组合每周买入 30% 并卖出 30% 的组合市值，单边交易成本 10 bp。毛平均超额收益为 0.30%，波动率为 3.00%。净平均超额收益与周度夏普比率是多少？",
      "hint": "先算双边换手率 (30%+30%) × 0.10%，注意固定成本不影响波动率 σ。",
      "options": [
        {
          "key": "A",
          "en": "0.24% and 0.10, because a constant cost leaves both risk and risk-adjusted performance unchanged.",
          "zh": "0.24% 与 0.10，因为固定成本不改变风险和风险调整绩效。"
        },
        {
          "key": "B",
          "en": "0.24% and 0.08, because a constant cost lowers the mean but not the volatility.",
          "zh": "0.24% 与 0.08，因为固定成本降低均值但不改变波动率。"
        },
        {
          "key": "C",
          "en": "0.30% and 0.08, because transaction costs affect the Sharpe ratio without changing mean return.",
          "zh": "0.30% 与 0.08，因为交易成本影响夏普但不改变平均收益。"
        },
        {
          "key": "D",
          "en": "0.24% and 0.24, because the mean return itself is the weekly Sharpe ratio.",
          "zh": "0.24% 与 0.24，因为平均收益本身就是周夏普比率。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Weekly cost = (30% + 30%) × 10 bp = 60% × 0.10% = 0.06%. Net mean = 0.30% − 0.06% = 0.24%. Volatility stays 3.00%, so weekly Sharpe = 0.24% / 3.00% = 0.08.",
      "whyCorrectZh": "每周双边换手 60%，成本 = 60% × 0.10% = 0.06%；净均值 = 0.30% − 0.06% = 0.24%；固定扣除不改变波动率 3.00%，故周夏普 = 0.24% / 3.00% = 0.08。",
      "distractors": [
        {
          "key": "A",
          "en": "0.10 is the gross Sharpe ratio (0.30/3.00); lowering the mean lowers Sharpe.",
          "zh": "0.10 是扣费前的毛夏普比率。"
        },
        {
          "key": "C",
          "en": "Transaction costs directly reduce net mean return from 0.30% to 0.24%.",
          "zh": "交易成本会直接拉低净平均收益。"
        },
        {
          "key": "D",
          "en": "Sharpe ratio divides mean excess return by volatility, not just mean return.",
          "zh": "夏普比率必须除以波动率。"
        }
      ]
    },
    {
      "id": "examA-A6",
      "section": "A",
      "shortLabel": "A6",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "Gross & Net Exposure",
      "titleZh": "总敞口与净敞口计算",
      "stemEn": "6. A portfolio invests 60 percent of initial capital in long positions and sells short 40 percent. The manager reports both gross and net exposure. Which pair correctly describes this position before market movements?",
      "stemZh": "某组合将初始资本的 60% 投入多头仓位，并做空 40%。在市场变动前，该组合的总敞口（Gross）与净敞口（Net）分别是多少？",
      "hint": "Gross = ∑|w_i|（多空绝对值相加），Net = ∑w_i（多头减空头）。",
      "options": [
        {
          "key": "A",
          "en": "Gross 20 percent and net 100 percent.",
          "zh": "总敞口 20%，净敞口 100%。"
        },
        {
          "key": "B",
          "en": "Gross 60 percent and net minus 40 percent.",
          "zh": "总敞口 60%，净敞口 −40%。"
        },
        {
          "key": "C",
          "en": "Gross 100 percent and net zero.",
          "zh": "总敞口 100%，净敞口 0。"
        },
        {
          "key": "D",
          "en": "Gross 100 percent and net 20 percent.",
          "zh": "总敞口 100%，净敞口 20%。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "Gross exposure = |+60%| + |−40%| = 100%. Net exposure = +60% − 40% = +20%.",
      "whyCorrectZh": "总敞口 = |+60%| + |−40%| = 100%；净敞口 = +60% − 40% = +20%。",
      "distractors": [
        {
          "key": "A",
          "en": "Swaps the definitions of gross and net exposure.",
          "zh": "把总敞口与净敞口颠倒了。"
        },
        {
          "key": "B",
          "en": "Reports long and short legs separately instead of summing them.",
          "zh": "未正确汇总多空两腿。"
        },
        {
          "key": "C",
          "en": "Net exposure would be zero only if long and short legs were equal (e.g., 50%/50%).",
          "zh": "只有多空等额时净敞口才为 0。"
        }
      ]
    },
    {
      "id": "examA-A7",
      "section": "A",
      "shortLabel": "A7",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Crypto Exchange Insolvency & Custody",
      "titleZh": "加密交易平台破产与客户托管追偿",
      "stemEn": "7. A family office leaves crypto assets with a trading platform. The platform reports large holdings on the blockchain but suspends withdrawals during financial distress. Which evidence best informs the office's prospects of recovering its assets?",
      "stemZh": "某家族办公室将加密资产存放在交易平台。平台在链上显示有巨额持仓，但在财务困境期间暂停提币。哪项证据最能判断该家办追回资产的前景？",
      "hint": "区分“平台链上总余额”与“客户法律权属和破产受偿顺位”。",
      "options": [
        {
          "key": "A",
          "en": "Its custody contract, client-asset segregation and the claims that other creditors have against the assets.",
          "zh": "托管合同、客户资产隔离情况以及其他债权人对这些资产的求偿权。"
        },
        {
          "key": "B",
          "en": "The platform's visible wallet balance alone, treating every recorded asset as available to this client.",
          "zh": "仅看平台公开可见的钱包余额，将其全部视为可供该客户提取。"
        },
        {
          "key": "C",
          "en": "The speed of withdrawals before the suspension, used as evidence of legal priority in insolvency.",
          "zh": "暂停提币前的提现速度，作为破产时法律受偿优先级的证据。"
        },
        {
          "key": "D",
          "en": "The proportion held offline, treated as a substitute for verifying the office's ownership rights.",
          "zh": "离线冷钱包存储比例，用于替代核实家办的资产所有权。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "On-chain balances do not identify legal ownership or priority in bankruptcy. Recovery depends on the custody agreement, whether client assets are legally segregated, and competing creditor claims.",
      "whyCorrectZh": "链上余额不能证明单个客户的法律所有权与破产优先权；能否追回取决于托管合同条款、客户资产是否依法隔离以及竞争债权人的求偿顺位。",
      "distractors": [
        {
          "key": "B",
          "en": "Visible platform wallets commingle funds and may be subject to other creditors.",
          "zh": "平台钱包可能是混同资产，并非全部归该客户所有。"
        },
        {
          "key": "C",
          "en": "Past withdrawal speed has no bearing on legal insolvency priority.",
          "zh": "过往提现速度与破产法下的受偿顺位无关。"
        },
        {
          "key": "D",
          "en": "Cold storage protects against hacks, not legal ownership disputes in bankruptcy.",
          "zh": "冷钱包解决的是防盗安全，而非破产所有权归属。"
        }
      ]
    },
    {
      "id": "examA-A8",
      "section": "A",
      "shortLabel": "A8",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "BTC / BCH 2017 Hard Fork",
      "titleZh": "2017 年 BTC 与 BCH 硬分叉机制",
      "stemEn": "8. BTC and BCH shared transaction history before their 2017 split but followed different rules afterwards. An investor compares their subsequent prices and transfers. Which interpretation of the fork is consistent with the class discussion?",
      "stemZh": "BTC 与 BCH 在 2017 年分叉前共享交易历史，分叉后遵循不同规则。投资者比较两者的后续价格与转账，哪项理解符合课堂讨论？",
      "hint": "硬分叉后两条链独立演化，共享历史不代表共享后续价格或账本状态。",
      "options": [
        {
          "key": "A",
          "en": "The shared history requires both assets to retain the same market price.",
          "zh": "共享历史要求两种资产保持相同的市场价格。"
        },
        {
          "key": "B",
          "en": "The networks can develop separate transactions and prices despite sharing the earlier history.",
          "zh": "尽管共享早期历史，两个网络可以发展出各自独立的交易与价格。"
        },
        {
          "key": "C",
          "en": "A later transaction on one network must automatically update balances on the other.",
          "zh": "分叉后一条链上的交易会自动更新另一条链上的余额。"
        },
        {
          "key": "D",
          "en": "The larger block capacity gives BCH a contractual claim on Bitcoin mining revenue.",
          "zh": "更大的区块容量赋予 BCH 对 Bitcoin 挖矿收入的合同索取权。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "After a hard fork, the two chains operate independently under different consensus rules, producing separate subsequent transactions, adoption, and market prices.",
      "whyCorrectZh": "硬分叉后两条链按各自规则独立运行，后续交易记录互不相通，市场价格也各自独立形成。",
      "distractors": [
        {
          "key": "A",
          "en": "Market prices diverge based on separate demand, security, and network adoption.",
          "zh": "价格由各自市场供需与共识决定，并不相同。"
        },
        {
          "key": "C",
          "en": "Post-fork ledgers are completely independent; transactions do not sync across chains.",
          "zh": "分叉后余额各自独立更新。"
        },
        {
          "key": "D",
          "en": "Block size changes create no contractual claim on another chain's mining rewards.",
          "zh": "区块容量大小与另一条链的挖矿收入毫无合同关系。"
        }
      ]
    },
    {
      "id": "examA-A9",
      "section": "A",
      "shortLabel": "A9",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Source of Return in Tokenized MMF",
      "titleZh": "代币化货币市场基金的收益来源",
      "stemEn": "9. A tokenized money-market fund distributes income to investors while allowing its units to move on a digital platform. A student attributes the income to token transfers. Which explanation correctly identifies the source of that return?",
      "stemZh": "某代币化货币市场基金向投资者分配收益并允许份额在数字平台上流转。有学生把收益归因于代币转账。哪项解释正确指出了收益来源？",
      "hint": "代币化改变的是登记与流转层，不创造无中生有的利息。",
      "options": [
        {
          "key": "A",
          "en": "Every transfer creates new interest because ownership is recorded on a shared ledger.",
          "zh": "每次转账都在共享账本上创造新利息。"
        },
        {
          "key": "B",
          "en": "The fund manager's management fee is an extra investment return credited to each unit holder.",
          "zh": "基金管理人的管理费作为额外投资收益计入持有人账户。"
        },
        {
          "key": "C",
          "en": "The underlying deposits or securities generate income, which accrues to investors after fund expenses.",
          "zh": "底层存款或证券产生收益，扣除基金费用后归属投资者。"
        },
        {
          "key": "D",
          "en": "Issuing more units raises income per existing unit even if the additional cash is not invested.",
          "zh": "增发更多份额即使不投资也能提高现有每份收益。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Economic return comes strictly from the fund's underlying short-term deposits and securities, net of management and operating expenses—not from token transfers.",
      "whyCorrectZh": "基金收益完全来源于底层短期存款或货币市场证券产生的利息，扣除管理费等开支后分配给持有人，与代币转账频率无关。",
      "distractors": [
        {
          "key": "A",
          "en": "Transfers merely change who holds the claim; they generate zero economic yield.",
          "zh": "转账只是权属变更，本身不生息。"
        },
        {
          "key": "B",
          "en": "Management fees are expenses deducted from investor return, not extra income.",
          "zh": "管理费是扣除项而非收益来源。"
        },
        {
          "key": "D",
          "en": "Uninvested cash earns nothing and cannot increase income per unit.",
          "zh": "未投资的现金不会凭空提高单位收益。"
        }
      ]
    },
    {
      "id": "examA-A10",
      "section": "A",
      "shortLabel": "A10",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "NFT Rights Separation",
      "titleZh": "NFT 代币所有权、媒体访问与版权三权分离",
      "stemEn": "10. An investor buys an NFT associated with a digital artwork. The token's ownership history is verifiable, but the metadata link stops working and no copyright licence is stated. Which assessment best separates the relevant issues?",
      "stemZh": "投资者购买了一件数字艺术品关联的 NFT。代币所有权历史可验证，但元数据链接失效且未声明版权许可。哪项评估最准确地分离了相关问题？",
      "hint": "检查三个独立层面：链上代币权属、链下媒体文件可访问性、法律版权许可。",
      "options": [
        {
          "key": "A",
          "en": "Token ownership, access to the media and legal usage rights require separate checks.",
          "zh": "代币所有权、媒体文件访问权与法律使用权需要分别核查。"
        },
        {
          "key": "B",
          "en": "The broken link cancels every past token transfer automatically.",
          "zh": "链接失效会自动撤销历史上所有的代币转账。"
        },
        {
          "key": "C",
          "en": "Verifiable token ownership establishes permanent access to the image and full copyright.",
          "zh": "可验证的代币所有权自动确立对图片的永久访问权与完整版权。"
        },
        {
          "key": "D",
          "en": "The purchase price determines which copyright rights accompany the token.",
          "zh": "购买价格高低决定了代币附带哪些版权权利。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "An NFT connects three distinct elements—on-chain token ownership, off-chain metadata/media hosting, and legal intellectual-property licensing—which must each be verified separately.",
      "whyCorrectZh": "NFT 涉及链上代币所有权、链下媒体托管访问权以及法律版权许可三个彼此独立的层面，买方必须逐一核查。",
      "distractors": [
        {
          "key": "B",
          "en": "Off-chain link failures do not alter immutable on-chain transfer history.",
          "zh": "链下链接失效不会撤销链上历史记录。"
        },
        {
          "key": "C",
          "en": "Owning a token does not automatically grant copyright or permanent off-chain hosting.",
          "zh": "拥有代币不自动附带版权或永久图床访问。"
        },
        {
          "key": "D",
          "en": "Copyright rights are governed by explicit licence contracts, not purchase price.",
          "zh": "版权归属由许可合同而非成交价决定。"
        }
      ]
    },
    {
      "id": "examA-A11",
      "section": "A",
      "shortLabel": "A11",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Retail CBDC vs. Commercial Bank Deposits",
      "titleZh": "零售 CBDC 与商业银行存款的负债本质",
      "stemEn": "11. A central bank issues a retail CBDC, while a commercial bank offers ordinary deposits through a similar mobile interface. Which distinction matters when comparing the financial claims rather than the appearance of the applications?",
      "stemZh": "央行发行零售型 CBDC，商业银行则通过相似的手机 App 提供普通存款。比较两者的金融债权（而非界面外观）时，哪项区别最核心？",
      "hint": "看清谁是债务人（Issuer Liability）：中央银行 vs 商业银行。",
      "options": [
        {
          "key": "A",
          "en": "Both are central-bank liabilities whenever customers access them through a licensed banking application.",
          "zh": "只要通过持牌银行 App 访问，两者都是央行负债。"
        },
        {
          "key": "B",
          "en": "The deposit becomes a central-bank liability as soon as its payment instructions are processed digitally.",
          "zh": "只要支付指令数字化处理，存款就变成央行负债。"
        },
        {
          "key": "C",
          "en": "Neither has an issuer liability because digital balances are only entries on an electronic ledger.",
          "zh": "两者都没有发行人负债，因为数字余额只是电子账目。"
        },
        {
          "key": "D",
          "en": "The CBDC is a central-bank liability; the deposit is a claim on the commercial bank.",
          "zh": "CBDC 是中央银行的直接负债；普通存款是对商业银行的债权。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "Despite similar mobile interfaces, a retail CBDC is a direct liability of the central bank, whereas a bank deposit is a liability of the commercial bank.",
      "whyCorrectZh": "尽管前端界面相似，零售 CBDC 是中央银行的直接负债，而银行存款是商业银行的负债（对商业银行的债权）。",
      "distractors": [
        {
          "key": "A",
          "en": "The app interface does not turn commercial bank deposits into central-bank liabilities.",
          "zh": "前端 App 不改变底层负债主体。"
        },
        {
          "key": "B",
          "en": "Digital processing does not convert commercial-bank money into central-bank money.",
          "zh": "电子化清算不会把商业银行存款转为央行负债。"
        },
        {
          "key": "C",
          "en": "Both represent enforceable financial liabilities of their respective issuers.",
          "zh": "两者都是明确的金融负债。"
        }
      ]
    },
    {
      "id": "examA-A12",
      "section": "A",
      "shortLabel": "A12",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Measuring e-CNY Payment Adoption",
      "titleZh": "评估 e-CNY 真实支付采用率的证据",
      "stemEn": "12. A bank reports rapid growth in e-CNY wallet registrations, but an evaluation team wants to know whether customers actually use the payment service. Which additional evidence most directly addresses adoption beyond account opening?",
      "stemZh": "某银行报告 e-CNY 钱包注册量高速增长，但评估团队想知道客户是否真正使用该支付服务。哪项补充证据最直接衡量开户之外的真实采用？",
      "hint": "回忆 e-CNY 评估准则：注册数 ≠ 活跃支付，必须看同周期复购与清晰分母。",
      "options": [
        {
          "key": "A",
          "en": "Active wallets and repeat payments, compared over the same period and against a clear transaction denominator.",
          "zh": "同一周期内的活跃钱包数与复购支付量，并与清晰的交易总量分母对比。"
        },
        {
          "key": "B",
          "en": "Cumulative wallet registrations alone, because each registration represents continuing use of the service.",
          "zh": "仅看累计注册钱包数，因为每个注册都代表持续使用。"
        },
        {
          "key": "C",
          "en": "The largest wallet balance, treated as the typical customer's daily payment activity.",
          "zh": "单户最大钱包余额，将其视为普通客户的日常支付活跃度。"
        },
        {
          "key": "D",
          "en": "The number of application downloads, without distinguishing inactive wallets or repeat users.",
          "zh": "App 下载次数，不区分休眠钱包与复购用户。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "Sustained payment adoption requires measuring active wallets, repeat transactions over the same period, and comparing them against a clear total-payment denominator.",
      "whyCorrectZh": "衡量真实支付采用需要观察同周期内的活跃钱包、复购支付频次，并置于清晰的交易分母下对比，才能排除一次性开户补贴造成的虚高。",
      "distractors": [
        {
          "key": "B",
          "en": "Cumulative registrations include dormant accounts opened for one-off rewards.",
          "zh": "累计注册包含大量领完补贴即休眠的账户。"
        },
        {
          "key": "C",
          "en": "An extreme maximum balance says nothing about typical or frequent payment use.",
          "zh": "极值余额不能代表普遍日常支付习惯。"
        },
        {
          "key": "D",
          "en": "Downloads do not distinguish active repeat payers from unused installs.",
          "zh": "下载量无法区分活跃用户与闲置安装。"
        }
      ]
    },
    {
      "id": "examA-A13",
      "section": "A",
      "shortLabel": "A13",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Wallet Outage vs. Underlying Monetary Claim",
      "titleZh": "钱包 App 宕机与底层货币债权的区别",
      "stemEn": "13. Customers access a public digital-money system through a bank-operated wallet. The wallet service goes offline while the underlying ledger continues running. Which response best distinguishes the outage from failure of the monetary claim?",
      "stemZh": "客户通过商业银行运营的钱包访问公共数字货币系统。钱包服务离线，但底层账本正常运行。哪项回应最恰当地将渠道宕机与货币债权失效区分开？",
      "hint": "分离“运营可用性/访问渠道故障”与“底层央行/账本偿付能力”。",
      "options": [
        {
          "key": "A",
          "en": "Treat every wallet balance as a realized credit loss because the application cannot currently display it.",
          "zh": "因 App 当前无法显示余额，将所有钱包余额视为已实现的信用损失。"
        },
        {
          "key": "B",
          "en": "Assume all customers can spend normally because the underlying ledger has not stopped.",
          "zh": "假定底层账本未停机，所有客户就能正常消费。"
        },
        {
          "key": "C",
          "en": "Conclude that the bank no longer has operational responsibilities once the monetary system is publicly operated.",
          "zh": "认为只要底层由公共部门运营，银行就不再负有运营责任。"
        },
        {
          "key": "D",
          "en": "Check the access and recovery arrangements; a wallet outage alone does not show that the underlying balances have disappeared.",
          "zh": "检查访问与恢复安排；单纯的钱包宕机并不表明底层余额已消失。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "An app outage is an operational access failure, not insolvency of the underlying monetary claim. The right response is to verify backup access and recovery procedures.",
      "whyCorrectZh": "钱包宕机属于前端访问渠道的运营故障，不意味着底层货币债权灭失；应核查应急访问与恢复安排，并落实钱包运营方的韧性责任。",
      "distractors": [
        {
          "key": "A",
          "en": "Display unavailability is not a realized credit loss.",
          "zh": "界面无法显示不等于资产发生信用违约。"
        },
        {
          "key": "B",
          "en": "Customers still lose practical payment access while their wallet interface is down.",
          "zh": "前端宕机确实会导致客户暂时无法发起支付。"
        },
        {
          "key": "C",
          "en": "The bank remains accountable for operational availability of its customer access channel.",
          "zh": "银行对自身运营的钱包服务可用性仍负有明确责任。"
        }
      ]
    },
    {
      "id": "examA-A14",
      "section": "A",
      "shortLabel": "A14",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Robo-Adviser: Willingness vs. Capacity for Loss",
      "titleZh": "智能投顾：主观风险意愿 vs 客观亏损承受能力",
      "stemEn": "14. Two clients express high willingness to accept investment losses. One needs most of the funds for a house purchase next year; the other has a twenty-year horizon and no near-term cash need. Which response is appropriate?",
      "stemZh": "两位客户都表示非常愿意承受投资亏损。第一位明年需要大部分资金买房；第二位有 20 年投资期限且无近期现金需求。哪项配置回应恰当？",
      "hint": "区分主观意愿（Willingness）与客观亏损承受能力（Capacity for Loss）。",
      "options": [
        {
          "key": "A",
          "en": "Distinguish willingness from capacity; the near-term liability can justify lower portfolio risk.",
          "zh": "区分风险意愿与亏损承受能力；近期刚性支出要求降低组合风险。"
        },
        {
          "key": "B",
          "en": "Use the same allocation but rebalance the first client's portfolio more frequently.",
          "zh": "给予相同资产配置，仅提高第一位客户的再平衡频率。"
        },
        {
          "key": "C",
          "en": "Give the same allocation because willingness is the measured risk preference.",
          "zh": "给予相同配置，因为风险意愿就是测得的风险偏好。"
        },
        {
          "key": "D",
          "en": "Use the lower-fee equity fund for the first client to compensate for the short horizon.",
          "zh": "给第一位客户配置更低费率的股票基金以弥补短期限。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "Suitability requires both willingness and capacity for loss. A 1-year house-purchase obligation severely limits capacity for loss, warranting a lower-risk allocation.",
      "whyCorrectZh": "投资适当性须同时评估主观意愿与客观承受力；明年买房的刚性资金需求限制了亏损承受能力，应降低其组合风险。",
      "distractors": [
        {
          "key": "B",
          "en": "More frequent rebalancing cannot prevent a major equity drawdown over a 1-year horizon.",
          "zh": "高频再平衡无法消除短期限内的股票大幅回撤风险。"
        },
        {
          "key": "C",
          "en": "Ignoring liquidity horizon and capacity violates suitability principles.",
          "zh": "忽略刚性支出期限违背投资适当性原则。"
        },
        {
          "key": "D",
          "en": "Lower fees do not eliminate equity market risk over one year.",
          "zh": "低费率无法改变股票资产在 1 年期内的下跌风险。"
        }
      ]
    },
    {
      "id": "examA-A15",
      "section": "A",
      "shortLabel": "A15",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "RegTech Sanctions Screening Alert",
      "titleZh": "RegTech 制裁名单同名警报核验流程",
      "stemEn": "15. A sanctions-screening tool finds an applicant with the same name as a listed person, but the dates of birth differ. The bank has not yet verified identification documents. What is the most appropriate next step?",
      "stemZh": "制裁筛查工具发现一名申请人与名单人员同名，但出生日期不同，且银行尚未核验身份证件。最恰当的下一步是什么？",
      "hint": "既不能仅凭同名自动拒单，也不能仅凭单一字段冲突自动放行。",
      "options": [
        {
          "key": "A",
          "en": "Reject automatically because name similarity establishes that both records refer to the same person.",
          "zh": "因姓名相同直接自动拒绝。"
        },
        {
          "key": "B",
          "en": "Approve automatically because one conflicting field proves the match is false.",
          "zh": "因一个字段不一致直接自动批准。"
        },
        {
          "key": "C",
          "en": "Replace the missing identification field with the listed person's document number to complete the record.",
          "zh": "用名单人员的证件号填补缺失字段。"
        },
        {
          "key": "D",
          "en": "Verify additional identifiers and resolve the conflicting evidence before reaching or escalating the screening decision.",
          "zh": "核验更多身份识别信息并澄清冲突证据，再作出决定或上报升级。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "A partial match with unverified ID documents requires gathering additional identifiers (passport/ID number, nationality), documenting the resolution, and escalating if doubt remains.",
      "whyCorrectZh": "在证件未核验、信息存在冲突时，必须核验护照号等补充识别要素、记录核查依据，无法消除疑点时按规程升级上报。",
      "distractors": [
        {
          "key": "A",
          "en": "Common names create false positives; auto-rejection harms legitimate customers without review.",
          "zh": "同名极易产生误报，不应未经核验直接拒单。"
        },
        {
          "key": "B",
          "en": "A differing DOB could be an alias or data error; auto-approval risks a sanctions breach.",
          "zh": "单一字段不同可能是录入误差或伪造，直接放行存在严重合规风险。"
        },
        {
          "key": "C",
          "en": "Fabricating or copying a sanctioned person's ID into an applicant's record corrupts compliance data.",
          "zh": "张冠李戴填补证件号会污染合规记录。"
        }
      ]
    },
    {
      "id": "examA-A16",
      "section": "A",
      "shortLabel": "A16",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Robo-Adviser Break-Even AUM",
      "titleZh": "智能投顾盈亏平衡管理规模计算",
      "stemEn": "16. A robo-adviser charges 0.4 percent of constant assets under management each year. Annual fixed costs are US$600,000 and variable servicing costs are 0.1 percent of assets. With no other revenue or costs, what asset level breaks even?",
      "stemZh": "某智能投顾每年收取管理规模（AUM）0.4% 的管理费，年度固定成本 60 万美元，可变服务成本为资产的 0.1%。无其他收支，盈亏平衡的资产规模是多少？",
      "hint": "AUM* = 固定成本 / (管理费率 − 可变服务费率)，注意 0.3% = 0.003。",
      "options": [
        {
          "key": "A",
          "en": "US$150 million.",
          "zh": "1.5 亿美元。"
        },
        {
          "key": "B",
          "en": "US$200 million.",
          "zh": "2 亿美元。"
        },
        {
          "key": "C",
          "en": "US$120 million.",
          "zh": "1.2 亿美元。"
        },
        {
          "key": "D",
          "en": "US$600 million.",
          "zh": "6 亿美元。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Net fee margin = 0.4% − 0.1% = 0.3% = 0.003. Break-even AUM = $600,000 / 0.003 = $200,000,000 = US$200 million.",
      "whyCorrectZh": "净边际费率 = 0.4% − 0.1% = 0.3% (0.003)；盈亏平衡规模 = 600,000 / 0.003 = 200,000,000 美元（2 亿美元）。",
      "distractors": [
        {
          "key": "A",
          "en": "$600,000 / 0.004 = $150M forgets to subtract the 0.1% variable servicing cost.",
          "zh": "1.5 亿美元是忘记扣除 0.1% 可变服务成本的结果。"
        },
        {
          "key": "C",
          "en": "$600,000 / 0.005 = $120M mistakenly adds 0.4% + 0.1% instead of subtracting.",
          "zh": "1.2 亿美元是把两个费率相加而非相减。"
        },
        {
          "key": "D",
          "en": "$600,000 / 0.001 = $600M divides only by the variable cost rate.",
          "zh": "6 亿美元是误用可变费率 0.1% 作分母。"
        }
      ]
    },
    {
      "id": "examA-B1",
      "section": "B",
      "shortLabel": "B1",
      "marks": 10,
      "block": "Block 1",
      "type": "short_answer",
      "titleEn": "PDD-JD Relative-Value Trade & Causal Evidence",
      "titleZh": "PDD-JD 相对价值交易与历史回测因果辨析",
      "stemEn": "1. A student considers the Class 1 long-PDD, short-JD trade after discussing JD's food-delivery expansion. The historical illustration starts before that expansion. The student must separate the investment thesis from what the backtest establishes.",
      "stemZh": "某学生在讨论京东进军外卖业务后，考察第 1 讲的“做多拼多多（PDD）、做空京东（JD）”交易。历史回测区间早于该外卖扩张事件。学生必须将投资逻辑与历史回测能证明的结论区分开。",
      "hint": "第 (a) 问从相对价值逻辑（竞争拖累 JD 利润 vs PDD 受益）和未对冲风险（个股特质风险/做空成本）作答；第 (b) 问从时间窗口错位与混杂因素作答。",
      "parts": [
        {
          "key": "a",
          "labelEn": "Explain why the business hypothesis suggests buying PDD and selling JD, and identify one risk that the short leg does not eliminate.",
          "labelZh": "解释为何该商业假设指向做多 PDD、做空 JD，并指出空头腿无法消除的一项风险。",
          "marks": 5
        },
        {
          "key": "b",
          "labelEn": "Explain why a positive return over the full historical window does not establish that food-delivery competition caused the result.",
          "labelZh": "解释为何整个历史窗口上的正收益不能证明是外卖竞争导致了该结果。",
          "marks": 5
        }
      ],
      "modelAnswerEn": "(a) Hypothesis: If JD's food-delivery expansion requires heavy subsidies and squeezes margins while PDD stays focused on core e-commerce, PDD should outperform JD; going long PDD and short JD targets this spread while partly hedging common market shocks.\nUneliminated risk: Firm-specific shocks (e.g., PDD regulatory/tariff risk or JD succeeding), residual beta mismatch, and short-selling costs/margin calls.\n(b) The historical window starts before JD's food-delivery expansion, so much of the return occurred prior to the event. Without isolating the post-announcement window and controlling for confounding fundamentals or macro shifts, a full-window gain does not establish causality.",
      "modelAnswerZh": "(a) 逻辑：若 JD 外卖扩张带来补贴与利润压力而 PDD 专注主业，则预期 PDD 跑赢 JD；多空配对旨在赚取相对价差并部分对冲行业共同波动。未消除风险：个股特质冲击（如 PDD 自身监管/关税风险）、Beta 错配及融券/保证金成本。\n(b) 回测窗口早于外卖扩张启动，大部分收益发生在事件之前；未隔离事件后窗口且未排除基本面与宏观混杂因素，不能证明外卖竞争导致了正收益。",
      "rubric": [
        {
          "points": 3,
          "text": "阐明相对价值商业逻辑：JD 外卖扩张带来补贴/利润压力，做多 PDD + 做空 JD 旨在获取相对表现并部分对冲行业共同风险",
          "keywords": [
            "subsid",
            "margin",
            "outperform",
            "relative",
            "spread",
            "hedge",
            "补贴",
            "利润",
            "相对",
            "对冲"
          ]
        },
        {
          "points": 2,
          "text": "准确指出一项空头腿无法消除的风险（个股特质风险/PDD 自身利空/融券借券成本/保证金风险/Beta 不匹配）",
          "keywords": [
            "idiosyncratic",
            "borrow",
            "margin",
            "short",
            "specific",
            "beta",
            "特质",
            "融券",
            "保证金",
            "个股"
          ]
        },
        {
          "points": 3,
          "text": "指出时间错位：回测窗口早于外卖扩张开始，事件前的收益不可能由后来的外卖竞争引起",
          "keywords": [
            "before",
            "prior",
            "window",
            "timing",
            "earlier",
            "早于",
            "之前",
            "时间窗口"
          ]
        },
        {
          "points": 2,
          "text": "指出混杂因素与相关性≠因果性（其他基本面、估值、宏观政策变化驱动了历史收益）",
          "keywords": [
            "confound",
            "causal",
            "fundamental",
            "macro",
            "association",
            "混杂",
            "因果",
            "基本面",
            "相关性"
          ]
        }
      ]
    },
    {
      "id": "examA-B2",
      "section": "B",
      "shortLabel": "B2",
      "marks": 10,
      "block": "Block 1",
      "type": "short_answer",
      "titleEn": "Neural Network Early Stopping & Tree Split Semantics",
      "titleZh": "神经网络早停准则与时序树/截面树分裂含义",
      "stemEn": "2. A research team applies nonlinear models to return prediction. It must choose how long to train a neural network and explain why a tree applied to monthly market data differs from one applied to stocks.",
      "stemZh": "研究团队将非线性模型用于收益预测，需要决定神经网络的训练轮数，并解释应用于月度市场数据的回归树与应用于个股面板的回归树有何不同。",
      "hint": "第 (a) 问盯住验证集损失最低点；第 (b) 问对比“按时间划宏观状态”与“在同一月内按特征划股票组”。",
      "parts": [
        {
          "key": "a",
          "labelEn": "Training losses at epochs 10, 30 and 60 are 0.0030, 0.0020 and 0.0015; validation losses are 0.0032, 0.0024 and 0.0028. Select a duration and explain the criterion.",
          "labelZh": "第 10、30、60 轮的训练损失为 0.0030、0.0020、0.0015，验证损失为 0.0032、0.0024、0.0028。选择训练轮数并解释准则。",
          "marks": 5
        },
        {
          "key": "b",
          "labelEn": "One tree splits months by lagged inflation; another splits firms within each month by size. Explain the different economic groupings produced by these splits.",
          "labelZh": "一棵树按滞后通胀分裂月份；另一棵树在每月内按公司市值分裂股票。解释这两种分裂产生的不同经济分组含义。",
          "marks": 5
        }
      ],
      "modelAnswerEn": "(a) Select 30 epochs, where validation loss is lowest (0.0024). Epoch 10 underfits, while epoch 60 overfits (training loss falls to 0.0015, but validation loss rises to 0.0028); the frozen test set must not be used for selection.\n(b) Splitting months by lagged inflation is a time-series split: each leaf groups calendar months under a similar macro regime to forecast aggregate market returns. Splitting firms within each month by size is a cross-sectional split: it groups firms by a characteristic (small vs. large cap) to compare or rank stocks in the same period.",
      "modelAnswerZh": "(a) 选 30 epochs（验证损失 0.0024 最低）。第 10 轮欠拟合，第 60 轮训练损失虽降至 0.0015 但验证损失反弹至 0.0028（过拟合）；严禁看测试集选轮数。\n(b) 按滞后通胀分裂月份属时序分裂，将月份划入不同宏观状态预测大盘；同月内按市值分裂公司属截面分裂，按公司特征分组用于个股比较或排序。",
      "rubric": [
        {
          "points": 2,
          "text": "明确选择 30 epochs（验证损失 0.0024 最低）",
          "keywords": [
            "30",
            "0.0024",
            "epoch"
          ]
        },
        {
          "points": 3,
          "text": "解释早停准则：第 60 轮训练损失虽降但验证损失上升（过拟合），第 10 轮欠拟合，且不能用测试集选轮数",
          "keywords": [
            "overfit",
            "validation",
            "early stopping",
            "underfit",
            "过拟合",
            "验证",
            "早停"
          ]
        },
        {
          "points": 2.5,
          "text": "解释通胀分裂（时序分裂）：将不同月份归入不同宏观状态机制（macro regimes），用于大盘择时/预测",
          "keywords": [
            "time-series",
            "regime",
            "macro",
            "months",
            "时序",
            "宏观",
            "状态",
            "机制"
          ]
        },
        {
          "points": 2.5,
          "text": "解释市值分裂（截面分裂）：在同月内按公司特征划分不同股票群体（如大盘/小盘），用于个股截面比较或排序",
          "keywords": [
            "cross-section",
            "firm",
            "size",
            "small",
            "large",
            "rank",
            "截面",
            "公司",
            "市值",
            "大盘",
            "小盘"
          ]
        }
      ]
    },
    {
      "id": "examA-B3",
      "section": "B",
      "shortLabel": "B3",
      "marks": 10,
      "block": "Block 2",
      "type": "short_answer",
      "titleEn": "Credit Model Ranking vs. Calibration & Loan Pricing",
      "titleZh": "信贷模型风险排序、概率校准与定价影响",
      "stemEn": "3. A credit model predicts default rates of 1% and 4% for two borrower groups. Their realized rates over the same complete horizon are 3% and 7%. Pricing used the original predicted losses.",
      "stemZh": "某信用模型对两组借款人预测违约率为 1% 和 4%，但在相同完整观察期内实际违约率为 3% 和 7%。贷款定价沿用了原始预测损失。",
      "hint": "第 (a) 问分别评估 Ranking（4%>1% vs 7%>3%）和 Calibration（系统性低估）；第 (b) 问分析定价偏低对预期利润的冲击，并补充 ECL = PD × LGD × Principal 中的其他维度（如 LGD/回收率、借款人结构变化等）。",
      "parts": [
        {
          "key": "a",
          "labelEn": "Assess the model's risk ranking and its calibration. Explain why these are separate assessments.",
          "labelZh": "评估该模型的风险排序与概率校准度，并解释为何两者是相互独立的评估。",
          "marks": 4
        },
        {
          "key": "b",
          "labelEn": "Explain how the results affect loan pricing and expected profit. Identify one further outcome that the lender should check before revising expected credit losses.",
          "labelZh": "解释该结果如何影响贷款定价与预期利润，并指出机构在修订预期信用损失前还应核查的一项结果。",
          "marks": 6
        }
      ],
      "modelAnswerEn": "(a) Ranking is correct (4% > 1% matches realized 7% > 3%), but calibration is poor because both default rates are systematically under-predicted (1% vs. 3%, 4% vs. 7%). They are separate assessments because relative ordering does not guarantee accurate probability levels.\n(b) Understating default probabilities leaves loans underpriced, so interest fails to cover realized credit losses and compresses or turns profit negative. Before revising ECL, check realized LGD (recovery rates, since ECL = PD × LGD × Principal) or changes in borrower mix and macro conditions.",
      "modelAnswerZh": "(a) 排序正确（4%>1% 对应实际 7%>3%），但校准较差（两组均系统性低估实际违约率）；两者独立因为相对排序正确不保证绝对概率数值准确。\n(b) 低估违约率导致贷款定价偏低，利息不足以覆盖实际信用损失、侵蚀利润甚至亏损。修订 ECL 前还应核查实际 LGD（回收率）或客群与宏观变化。",
      "rubric": [
        {
          "points": 2,
          "text": "指出风险排序（Ranking）正确（4%>1% 对应 7%>3%），但概率校准（Calibration）失效（系统性低估实际违约率）",
          "keywords": [
            "rank",
            "calibrat",
            "under",
            "排序",
            "校准",
            "低估"
          ]
        },
        {
          "points": 2,
          "text": "解释两者独立：相对排序准确不保证绝对违约概率数值准确",
          "keywords": [
            "separate",
            "relative",
            "level",
            "order",
            "相对",
            "绝对",
            "独立"
          ]
        },
        {
          "points": 3,
          "text": "指出定价偏低（underpriced），利息收入不足以覆盖真实信用损失，侵蚀预期利润甚至造成亏损",
          "keywords": [
            "underpric",
            "profit",
            "loss",
            "interest",
            "定价",
            "利润",
            "亏损"
          ]
        },
        {
          "points": 3,
          "text": "提出修订 ECL 前的一项合理核查（如实际 LGD/回收率、借款人结构或宏观/政策变化、完整账龄表现）",
          "keywords": [
            "lgd",
            "recovery",
            "mix",
            "macro",
            "policy",
            "回收",
            "违约损失率",
            "结构",
            "宏观"
          ]
        }
      ]
    },
    {
      "id": "examA-B4",
      "section": "B",
      "shortLabel": "B4",
      "marks": 10,
      "block": "Block 2",
      "type": "short_answer",
      "titleEn": "Export Receivable Advance Cap & Off-Chain Verification",
      "titleZh": "出口应收账款融资上限计算与链下核验",
      "stemEn": "4. An exporter uses the same receivable when approaching two banks. A shared platform records verified documents and outstanding financing, but only participating banks can update their loans. Bank B must decide whether to lend.",
      "stemZh": "某出口商使用同一笔应收账款向两家银行申请融资。共享平台记录已核验单据与存量融资，但只有参与银行可更新贷款记录。Bank B 需决定是否放贷。",
      "hint": "第 (a) 问：RMB 200 万 × 80% − RMB 130 万 = RMB 30 万（0.3 million），并说明需要全部参与行更新的存量融资记录；第 (b) 问：哈希未改 ≠ 真实交货/还款能力。",
      "parts": [
        {
          "key": "a",
          "labelEn": "The receivable is RMB2 million, Bank A has lent RMB1.3 million and the aggregate advance cap is 80%. Calculate Bank B's remaining capacity and state what record it needs.",
          "labelZh": "应收账款面额 RMB 200 万，Bank A 已贷 RMB 130 万，累计融资上限 80%。计算 Bank B 剩余可融额度并说明需要查阅什么记录。",
          "marks": 5
        },
        {
          "key": "b",
          "labelEn": "Explain why an unchanged invoice file does not prove that goods were delivered or that the borrower can repay. What should Bank B verify before approving the loan?",
          "labelZh": "解释为何未篡改的发票文件不能证明货物已交付或借款人有能力还款；Bank B 放贷前应核查什么？",
          "marks": 5
        }
      ],
      "modelAnswerEn": "(a) Aggregate cap = 80% × RMB 2m = RMB 1.6m; remaining capacity for Bank B = RMB 1.6m − RMB 1.3m = RMB 0.3m (RMB 300,000). Bank B needs an up-to-date shared record of all outstanding loans linked to that receivable across participating banks.\n(b) An unchanged file hash proves only that the uploaded file was not altered—not that goods were delivered or that the buyer/exporter can repay. Bank B should verify independent trade/logistics documents (customs, bills of lading) and conduct standard buyer and borrower credit assessment.",
      "modelAnswerZh": "(a) 总上限 = 200万 × 80% = 160万，Bank B 剩余额度 = 160万 − 130万 = RMB 30万（0.3m）；需查阅各参与行最新更新的该应收账款存量融资共享记录。\n(b) 文件哈希未改仅证上传后未被篡改，不证货物已交付或具备还款能力；放贷前须核验报关单/提单等独立物流单证，并完成买方与借款人信用评估。",
      "rubric": [
        {
          "points": 3,
          "text": "正确计算：总上限 200万×80% = 160万，扣除 Bank A 130万，剩余额度 = RMB 30 万（RMB 0.3 million）",
          "keywords": [
            "300,000",
            "300000",
            "0.3",
            "30万",
            "1.6",
            "160"
          ]
        },
        {
          "points": 2,
          "text": "说明所需记录：所有参与银行最新更新的关联存量融资记录（并考虑未接入行风险）",
          "keywords": [
            "outstanding",
            "shared",
            "participating",
            "存量",
            "共享",
            "参与银行",
            "融资记录"
          ]
        },
        {
          "points": 2.5,
          "text": "阐明哈希/文件未改仅证明上传后未篡改，无法证明真实交货、无贸易纠纷或买方/借款人偿付能力",
          "keywords": [
            "hash",
            "upload",
            "deliver",
            "repay",
            "solven",
            "哈希",
            "上传",
            "交货",
            "还款"
          ]
        },
        {
          "points": 2.5,
          "text": "列出 Bank B 应核查的链下证据：报关单/提单等物流单证，以及对买方和借款人的信用评估",
          "keywords": [
            "customs",
            "bill of lading",
            "credit",
            "buyer",
            "logistics",
            "报关",
            "提单",
            "信用",
            "物流"
          ]
        }
      ]
    },
    {
      "id": "examA-C1",
      "section": "C",
      "shortLabel": "C1",
      "marks": 10,
      "block": "Block 1",
      "type": "calculation",
      "titleEn": "Out-of-Sample R² vs. Lagged MA(12)",
      "titleZh": "样本外 R² 计算与投资盈利性解读",
      "stemEn": "1. A monthly market-return model is tested over four months. Forecasts use only prior information; MA12 averages the preceding twelve monthly returns. Using the decimal returns below, compare squared forecast errors and assess the model's performance.\n(a) Calculate the model and MA12 sums of squared errors. (4 marks)\n(b) Calculate OOS R-squared relative to MA12 and interpret it. Does the result establish investment profitability? An exact fraction is acceptable. (6 marks)",
      "stemZh": "某月度大盘收益模型在 4 个月内进行样本外测试，预测仅使用历史信息，MA12 为前 12 个月收益率均值。根据下表小数收益率：\n(a) 计算模型与 MA12 基准的误差平方和（SSE）。(4分)\n(b) 计算相对于 MA12 的样本外 R² 并加以解释；该结果能否确立投资盈利能力？接受精确分数。(6分)",
      "tableHtml": "<table class=\"ep-table\"><thead><tr><th>Month</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><td><b>Realized return</b></td><td>0.03</td><td>-0.01</td><td>0.02</td><td>-0.02</td></tr><tr><td><b>Model forecast</b></td><td>0.02</td><td>0.00</td><td>0.01</td><td>-0.01</td></tr><tr><td><b>MA12 forecast</b></td><td>0.01</td><td>0.01</td><td>0.01</td><td>0.01</td></tr></tbody></table>",
      "hint": "逐月算 (Realized − Forecast)² 再相加，最后代入 R²_OOS = 1 − SSE_model / SSE_MA12。分数 7/9 或 14/18 均完全接受！",
      "fields": [
        {
          "key": "sse_model",
          "label": "Model SSE（模型误差平方和）",
          "expected": 0.0004,
          "unitType": "number",
          "relTol": 0.01,
          "absTol": 0.00001,
          "display": "0.0004 (或 4/10000)",
          "placeholder": "例如 0.0004"
        },
        {
          "key": "sse_ma12",
          "label": "MA12 SSE（基准误差平方和）",
          "expected": 0.0018,
          "unitType": "number",
          "relTol": 0.01,
          "absTol": 0.00001,
          "display": "0.0018 (或 18/10000)",
          "placeholder": "例如 0.0018"
        },
        {
          "key": "oos_r2",
          "label": "OOS R²（可填分数如 7/9 或小数 0.778）",
          "expected": 0.7777777777777778,
          "unitType": "number",
          "relTol": 0.01,
          "absTol": 0.005,
          "display": "7/9 (≈ 0.7778 或 77.8%)",
          "placeholder": "例如 7/9 或 0.778"
        }
      ],
      "stepsEn": "Step 1 (Model SSE): Errors = (0.03−0.02)=0.01, (−0.01−0.00)=−0.01, (0.02−0.01)=0.01, (−0.02−(−0.01))=−0.01. Squared errors = 0.0001 × 4 = 0.0004.\nStep 2 (MA12 SSE): Errors = (0.03−0.01)=0.02, (−0.01−0.01)=−0.02, (0.02−0.01)=0.01, (−0.02−0.01)=−0.03. Squared errors = 0.0004 + 0.0004 + 0.0001 + 0.0009 = 0.0018.\nStep 3 (OOS R²): R²_OOS = 1 − (0.0004 / 0.0018) = 1 − 2/9 = 7/9 ≈ 0.7778 (77.8%).\nStep 4 (Interpretation): The model reduces squared forecast error by 7/9 (77.8%) relative to lagged MA(12) in this 4-month sample. However, it does NOT establish investment profitability: four months is a tiny sample, and statistical forecast accuracy ignores portfolio sizing rules, transaction costs, risk/volatility, and drawdown.",
      "stepsZh": "Step 1（模型 SSE）：各月误差依次为 +0.01、−0.01、+0.01、−0.01，平方均为 0.0001，合计 SSE_model = 0.0004。\nStep 2（MA12 SSE）：各月误差依次为 +0.02、−0.02、+0.01、−0.03，平方依次为 0.0004、0.0004、0.0001、0.0009，合计 SSE_MA12 = 0.0018。\nStep 3（样本外 R²）：R²_OOS = 1 − 0.0004 / 0.0018 = 1 − 2/9 = 7/9 ≈ 0.7778（77.8%）。\nStep 4（经济解读）：正的 OOS R² 说明模型在这 4 个月内将平方误差相对 MA(12) 降低了 77.8%，但并不能确立投资盈利能力——样本仅 4 个月极短，且预测误差指标未考虑仓位规则、交易成本、风险波动与回撤。",
      "commonTrap": "注意第 4 个月 (−0.02) − (−0.01) = −0.01，切勿算成 −0.03；同时别忘了回答“能否确立盈利能力”这一必得分问！",
      "rubric": [
        {
          "points": 2,
          "text": "正确解读 OOS R² = 7/9：样本外平方误差显著低于滞后 MA(12) 基准",
          "keywords": [
            "lower",
            "beat",
            "ma12",
            "低于",
            "优于"
          ]
        },
        {
          "points": 2,
          "text": "明确指出不能确立投资盈利能力：4 个月样本太短，且未考虑交易成本、仓位规则与风险/回撤",
          "keywords": [
            "not",
            "profit",
            "cost",
            "sample",
            "不能",
            "成本",
            "样本"
          ]
        }
      ]
    },
    {
      "id": "examA-C2",
      "section": "C",
      "shortLabel": "C2",
      "marks": 10,
      "block": "Block 2",
      "type": "calculation",
      "titleEn": "BNPL Unit Economics & Credit-Loss Sensitivity",
      "titleZh": "BNPL 单笔贡献利润与违约敏感性分析",
      "stemEn": "2. A hypothetical BNPL provider finances a HK$2,000 purchase and deducts a 4% merchant fee. The customer repays principal without interest. Funding, expected credit losses and servicing cost HK$18, HK$30 and HK$12 respectively. Ignore overhead and tax.\n(a) Calculate the merchant fee, the merchant's net payout and the provider's expected contribution after the stated costs. (5 marks)\n(b) Expected credit losses rise to HK$55; all other amounts stay unchanged. Recalculate contribution and explain why unchanged purchase volume does not preserve profitability. (5 marks)",
      "stemZh": "某假想 BNPL 机构为一笔 HK$2,000 的消费提供免息分期并扣除 4% 商户费。资金成本、预期信用损失与服务成本分别为 HK$18、HK$30 与 HK$12（忽略固定管理费与税费）。\n(a) 计算商户费、商户净收款以及扣除上述成本后的预期贡献利润。(5分)\n(b) 若预期信用损失升至 HK$55，其余不变，重算贡献利润并解释为何消费交易额不变并不能保住盈利。(5分)",
      "hint": "商户费 = 2000 × 4%，商户净收款 = 2000 − 商户费，贡献利润 = 商户费 − 资金 − ECL − 服务。",
      "fields": [
        {
          "key": "fee",
          "label": "(a) 商户费 Merchant Fee (HK$)",
          "expected": 80,
          "unitType": "currency",
          "display": "HK$80",
          "placeholder": "例如 80"
        },
        {
          "key": "payout",
          "label": "(a) 商户净收款 Net Payout (HK$)",
          "expected": 1920,
          "unitType": "currency",
          "display": "HK$1,920",
          "placeholder": "例如 1920"
        },
        {
          "key": "contrib1",
          "label": "(a) 初始预期贡献利润 (HK$)",
          "expected": 20,
          "unitType": "currency",
          "display": "HK$20",
          "placeholder": "例如 20"
        },
        {
          "key": "contrib2",
          "label": "(b) ECL 升至 55 后的贡献利润 (HK$)",
          "expected": -5,
          "unitType": "currency",
          "display": "-HK$5",
          "placeholder": "例如 -5"
        }
      ],
      "stepsEn": "Step 1 (a): Merchant fee = 4% × HK$2,000 = HK$80. Merchant net payout = HK$2,000 − HK$80 = HK$1,920.\nStep 2 (a): Expected contribution = HK$80 − HK$18 (funding) − HK$30 (ECL) − HK$12 (servicing) = HK$20.\nStep 3 (b): New contribution = HK$80 − HK$18 − HK$55 − HK$12 = −HK$5 (a loss of HK$5 per checkout before overhead).\nStep 4 (Interpretation): Because customers pay zero interest, revenue is fixed at the 4% merchant fee (HK$80). Even if gross purchase volume stays unchanged, a moderate rise in credit losses (from HK$30 to HK$55, just +1.25% of principal) wipes out the entire thin margin and turns unit contribution negative.",
      "stepsZh": "Step 1 (a)：商户费 = 2,000 × 4% = HK$80；商户净收款 = 2,000 − 80 = HK$1,920。\nStep 2 (a)：预期贡献利润 = 80 − 18（资金）− 30（信用损失）− 12（服务）= HK$20。\nStep 3 (b)：ECL 升至 55 后，新贡献利润 = 80 − 18 − 55 − 12 = −HK$5（单笔净亏 5 港元）。\nStep 4（商业解读）：由于客户免息，机构单笔收入被锁定在固定的 4% 商户费（HK$80），单位利润空间很薄；即使交易额（GMV）保持不变，违约损失的小幅上升就会迅速吞噬全部毛利，使交易量越多反而亏得越多。",
      "commonTrap": "第 (b) 问结果是负值 −HK$5，务必写明负号，并清晰说明“收入锁定在商户费、单笔边际利润极薄”。",
      "rubric": [
        {
          "points": 2,
          "text": "解释为何交易额不变不能保住盈利：免息模式下收入固定为商户费，单笔利润很薄，信用损失上升会直接把单位贡献打成负数",
          "keywords": [
            "fixed",
            "margin",
            "negative",
            "volume",
            "固定",
            "利润薄",
            "亏损"
          ]
        }
      ]
    }
  ],
  "B": [
    {
      "id": "examB-A1",
      "section": "A",
      "shortLabel": "A1",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "Coefficient Significance vs. Test Forecast Error",
      "titleZh": "系数统计显著性与样本外预测表现的分离",
      "stemEn": "1. An estimated market-return slope has p = 0.12, but its forecasts have lower test-sample squared error than MA12. Which conclusion correctly separates coefficient evidence from forecasting performance at the 5% significance level?",
      "stemZh": "某大盘收益回归的估计斜率 p = 0.12，但其预测在测试集上的平方误差低于 MA12。在 5% 显著性水平下，哪项结论正确区分了系数证据与预测表现？",
      "hint": "p = 0.12 > 0.05 说明 5% 水平不显著；但这与测试集平方误差较低并不矛盾。",
      "options": [
        {
          "key": "A",
          "en": "The coefficient is not significant at 5%, while the model forecasts more accurately in this test sample.",
          "zh": "该系数在 5% 水平下不显著，但模型在此测试样本中预测更准确。"
        },
        {
          "key": "B",
          "en": "The coefficient is significant because the model has beaten MA12 on the test sample.",
          "zh": "因为测试集跑赢了 MA12，所以系数必然显著。"
        },
        {
          "key": "C",
          "en": "The p-value implies an 88% probability that the model will beat MA12 in future periods.",
          "zh": "p 值意味着模型未来有 88% 的概率跑赢 MA12。"
        },
        {
          "key": "D",
          "en": "The coefficient is insignificant, so the model's reported forecast improvement must be a calculation error.",
          "zh": "系数不显著，因此报告的预测改善必然是计算错误。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "p = 0.12 exceeds 0.05 (not statistically significant at 5%), yet in-sample coefficient inference and out-of-sample test squared error are distinct assessments and can point in different directions.",
      "whyCorrectZh": "p = 0.12 > 0.05 说明在 5% 水平下系数不显著；但系数的样本内假设检验与测试集样本外预测误差是两个独立问题，可以同时出现不显著与测试集误差更低。",
      "distractors": [
        {
          "key": "B",
          "en": "Test-sample accuracy does not override a p-value of 0.12.",
          "zh": "样本外误差低不会改变 p = 0.12 的检验结果。"
        },
        {
          "key": "C",
          "en": "1 − p is not the probability of beating a benchmark in future periods.",
          "zh": "1 − p 绝不是未来跑赢基准的概率。"
        },
        {
          "key": "D",
          "en": "An insignificant slope can still yield lower test MSE in a given test window.",
          "zh": "不显著的斜率在特定测试窗口完全可能产生更低 MSE。"
        }
      ]
    },
    {
      "id": "examB-A2",
      "section": "A",
      "shortLabel": "A2",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "Individual-Stock Excess Return Target",
      "titleZh": "个股超额收益目标变量计算",
      "stemEn": "2. A stock returns minus 0.60 percent, its market minus 0.80 percent and the matched risk-free asset plus 0.04 percent. What target enters the course's individual-stock excess-return evaluation?",
      "stemZh": "某股票收益 −0.60%，大盘收益 −0.80%，同期匹配的无风险资产收益 +0.04%。进入本课程个股超额收益评估的目标值是多少？",
      "hint": "超额收益定义为 r^e = r_i − r_f，不是减去大盘收益 r_m！",
      "options": [
        {
          "key": "A",
          "en": "Plus 0.20 percent.",
          "zh": "+0.20%。"
        },
        {
          "key": "B",
          "en": "Minus 0.64 percent.",
          "zh": "−0.64%。"
        },
        {
          "key": "C",
          "en": "Minus 0.60 percent.",
          "zh": "−0.60%。"
        },
        {
          "key": "D",
          "en": "Minus 0.56 percent.",
          "zh": "−0.56%。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Excess return = stock return minus risk-free return = (−0.60%) − (+0.04%) = −0.64%.",
      "whyCorrectZh": "个股超额收益 = 个股收益 − 无风险利率 = (−0.60%) − (+0.04%) = −0.64%。",
      "distractors": [
        {
          "key": "A",
          "en": "+0.20% subtracts market return (−0.60% − (−0.80%)), which is active/market-adjusted return, not excess return.",
          "zh": "+0.20% 是减去大盘收益得到的相对收益，而非超额收益。"
        },
        {
          "key": "C",
          "en": "−0.60% is raw total return without subtracting risk-free rate.",
          "zh": "−0.60% 未扣除无风险利率。"
        },
        {
          "key": "D",
          "en": "−0.56% mistakenly adds +0.04% instead of subtracting it.",
          "zh": "−0.56% 把无风险利率加了上去。"
        }
      ]
    },
    {
      "id": "examB-A3",
      "section": "A",
      "shortLabel": "A3",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "In-Sample R² Comparison",
      "titleZh": "样本内 R² 高低能推出什么结论",
      "stemEn": "3. Two return regressions use the same observations and dependent variable. Model X explains 6 percent of in-sample variation and model Y explains 2 percent. Which conclusion follows from these figures alone?",
      "stemZh": "两个收益回归使用完全相同的样本与因变量。模型 X 解释了 6% 的样本内方差，模型 Y 解释了 2%。仅凭这两个数字能得出哪项结论？",
      "hint": "R² = 1 − SSE/SST，相同样本下 SST 相同，因此只能推出样本内残差平方和更小。",
      "options": [
        {
          "key": "A",
          "en": "X's predictors have three times the statistical significance of Y's predictors.",
          "zh": "X 的预测变量显著性是 Y 的三倍。"
        },
        {
          "key": "B",
          "en": "X has smaller in-sample squared residuals, but its future forecast advantage is not established.",
          "zh": "X 的样本内残差平方和更小，但其未来预测优势尚未确立。"
        },
        {
          "key": "C",
          "en": "X will earn three times Y's investment return under any trading rule.",
          "zh": "在任何交易规则下，X 的投资收益都将是 Y 的三倍。"
        },
        {
          "key": "D",
          "en": "Y must forecast later returns better because it has the lower R-squared.",
          "zh": "Y 的 R² 更低，所以未来预测必然更好。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "With identical observations and dependent variable (same SST), higher in-sample R² mathematically guarantees smaller in-sample SSE, but says nothing definitive about out-of-sample forecasting.",
      "whyCorrectZh": "在样本和因变量完全相同时（SST 相同），更高的样本内 R² 数学上必然对应更小的样本内残差平方和，但不能推导出样本外预测优势。",
      "distractors": [
        {
          "key": "A",
          "en": "R² does not translate linearly into predictor t-statistics or significance.",
          "zh": "R² 与单个变量显著性不成线性倍数关系。"
        },
        {
          "key": "C",
          "en": "In-sample R² does not determine realized investment returns.",
          "zh": "样本内 R² 不能决定实际交易收益倍数。"
        },
        {
          "key": "D",
          "en": "Lower in-sample R² does not guarantee better out-of-sample forecasts either.",
          "zh": "样本内 R² 低也不必然样本外更好。"
        }
      ]
    },
    {
      "id": "examB-A4",
      "section": "A",
      "shortLabel": "A4",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "Interpreting a Non-Monotonic Response Curve",
      "titleZh": "解读先升后降的模型响应曲线（PDP）",
      "stemEn": "4. A manager plots a fitted model's return predictions while changing momentum and holding the other inputs fixed. The curve rises and then falls. What interpretation is supported by this model output?",
      "stemZh": "基金经理固定其他输入变量、仅改变动量因子绘制已拟合模型的预测收益曲线，曲线先上升后下降。该输出支持哪项解读？",
      "hint": "响应曲线展示的是已拟合模型的非线性预测关系，而非因果或实际收益。",
      "options": [
        {
          "key": "A",
          "en": "Momentum must have a constant positive coefficient because part of the curve slopes upward.",
          "zh": "因为部分区间向上倾斜，动量必有恒定的正线性系数。"
        },
        {
          "key": "B",
          "en": "The highest point identifies a guaranteed profitable trading signal in every subsequent period.",
          "zh": "曲线最高点标志着在未来每期都保证盈利的交易信号。"
        },
        {
          "key": "C",
          "en": "Holding the other inputs fixed makes the curve a measure of actual realized returns.",
          "zh": "固定其他输入使该曲线成为实际实现收益的度量。"
        },
        {
          "key": "D",
          "en": "The fitted effect changes with momentum's level; the curve does not by itself establish a causal effect.",
          "zh": "拟合效应随动量水平而变化；该曲线本身不能确立因果关系。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "A rising-then-falling response curve reveals a nonlinear fitted relationship across momentum levels, but it reflects model predictions—not realized returns or causal proof.",
      "whyCorrectZh": "先升后降的响应曲线表明模型拟合出的动量效应是非线性的（随水平变化），但响应曲线仅反映相关性与模型输出，不能单独确立因果关系。",
      "distractors": [
        {
          "key": "A",
          "en": "A constant linear slope would produce a straight line, not a rising-then-falling curve.",
          "zh": "恒定线性系数对应直线而非先升后降曲线。"
        },
        {
          "key": "B",
          "en": "No model curve guarantees future trading profits.",
          "zh": "拟合峰值绝不保证未来每期盈利。"
        },
        {
          "key": "C",
          "en": "It plots fitted model predictions, not actual realized returns.",
          "zh": "纵轴是模型拟合预测值，而非实际实现收益。"
        }
      ]
    },
    {
      "id": "examB-A5",
      "section": "A",
      "shortLabel": "A5",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "Maximum Drawdown Calculation",
      "titleZh": "最大回撤（MDD）计算",
      "stemEn": "5. A portfolio's wealth rises from 100 to 120, falls to 90 and then recovers to 110. An investor asks about the largest loss from an earlier peak. What maximum drawdown occurred along this path?",
      "stemZh": "某组合财富从 100 涨至 120，跌至 90，随后回升至 110。沿该路径发生的最大回撤是多少？",
      "hint": "MDD = (Peak − Subsequent Trough) / Peak，分母是此前高点 120！",
      "options": [
        {
          "key": "A",
          "en": "10%, measured from the initial wealth of 100 to the lowest later value.",
          "zh": "10%，从初始财富 100 到最低点 90。"
        },
        {
          "key": "B",
          "en": "8.33%, measured from the peak of 120 to the ending wealth of 110.",
          "zh": "8.33%，从高点 120 到期末 110。"
        },
        {
          "key": "C",
          "en": "30%, obtained by dividing the peak-to-trough decline by initial wealth rather than peak wealth.",
          "zh": "30%，用高点到谷底跌幅除以初始财富 100。"
        },
        {
          "key": "D",
          "en": "25%, measured from the peak of 120 to the subsequent trough of 90.",
          "zh": "25%，从高点 120 到随后谷底 90。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "Peak = 120, subsequent trough = 90. MDD = (120 − 90) / 120 = 30 / 120 = 25%.",
      "whyCorrectZh": "此前高点 Peak = 120，随后谷底 Trough = 90，最大回撤 = (120 − 90) / 120 = 25%。",
      "distractors": [
        {
          "key": "A",
          "en": "Ignores the intermediate peak of 120.",
          "zh": "忽略了中间高点 120。"
        },
        {
          "key": "B",
          "en": "Uses ending wealth (110) instead of the trough (90).",
          "zh": "误用期末值 110 而非最低谷 90。"
        },
        {
          "key": "C",
          "en": "Divides by initial wealth (100) instead of peak wealth (120).",
          "zh": "分母误用了初始财富 100 而非峰值 120。"
        }
      ]
    },
    {
      "id": "examB-A6",
      "section": "A",
      "shortLabel": "A6",
      "marks": 2.5,
      "block": "Block 1",
      "type": "mcq",
      "titleEn": "Local-Market CAPM Benchmark",
      "titleZh": "港股组合的 CAPM 本地市场基准选择",
      "stemEn": "6. An analyst evaluates a portfolio of HKSAR stocks with a CAPM regression and wants alpha to represent performance beyond its relevant market exposure. Which benchmark choice best follows the course's local-market comparison?",
      "stemZh": "分析师用 CAPM 回归评估一个香港股票组合，希望 alpha 反映扣除相关市场敞口后的超额表现。哪种基准选择符合本课程的本地市场比较原则？",
      "hint": "组合持仓在香港市场，市场基准与无风险利率约定必须与本地市场和频率匹配。",
      "options": [
        {
          "key": "A",
          "en": "Use the S&P 500 regardless of the assets held, because every CAPM regression requires a US market.",
          "zh": "无论持仓如何一律使用标普 500。"
        },
        {
          "key": "B",
          "en": "Use the Hang Seng market excess return, matched to the portfolio's return frequency and risk-free convention.",
          "zh": "使用恒生指数市场超额收益，并匹配组合收益频率与无风险利率口径。"
        },
        {
          "key": "C",
          "en": "Use the portfolio's own return as the market factor so its fitted beta is exactly one.",
          "zh": "用组合自身收益作为市场因子使 beta 恰好为 1。"
        },
        {
          "key": "D",
          "en": "Subtract the portfolio's sample mean and interpret the remaining average as market-adjusted alpha.",
          "zh": "减去组合样本均值并将剩余均值解释为市场调整 alpha。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "CAPM alpha must be evaluated against the relevant local equity market benchmark (Hang Seng excess return) matched in frequency and risk-free convention.",
      "whyCorrectZh": "评估港股组合须使用恒生指数市场超额收益作为本地市场基准，并确保收益频率与无风险利率口径一致。",
      "distractors": [
        {
          "key": "A",
          "en": "Using a US benchmark for HKSAR stocks mismatches local market risk.",
          "zh": "用美股基准评估港股会导致市场敞口错配。"
        },
        {
          "key": "C",
          "en": "Regressing a portfolio on itself trivially forces beta = 1 and alpha = 0.",
          "zh": "对自己回归必然得到 beta=1、alpha=0，毫无意义。"
        },
        {
          "key": "D",
          "en": "Subtracting the sample mean always yields zero and does not adjust for market beta.",
          "zh": "减去自身均值结果恒为 0，未扣除市场敞口。"
        }
      ]
    },
    {
      "id": "examB-A7",
      "section": "A",
      "shortLabel": "A7",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Receivable Aggregate Advance Cap",
      "titleZh": "应收账款累计融资上限与信用审查",
      "stemEn": "7. A verified RMB1 million export receivable has RMB600,000 financing recorded by Bank A. Bank B applies an aggregate 80 percent advance cap. What can Bank B conclude, assuming all existing financing is recorded?",
      "stemZh": "一笔已核验的 RMB 100 万出口应收账款已记录 Bank A 融资 RMB 60 万。Bank B 执行 80% 累计融资上限。假设所有存量融资均已记录，Bank B 可得出什么结论？",
      "hint": "100 万 × 80% − 60 万 = 20 万；同时记住“额度上限 ≠ 自动放款”。",
      "options": [
        {
          "key": "A",
          "en": "RMB800,000 is available to Bank B because the cap applies separately to each lender.",
          "zh": "Bank B 可贷 80 万，因为上限对每家银行单独适用。"
        },
        {
          "key": "B",
          "en": "RMB400,000 is available because the unpaid portion of the receivable sets the limit.",
          "zh": "可贷 40 万，因为未融资余额决定上限。"
        },
        {
          "key": "C",
          "en": "At most RMB200,000 remains under the cap; repayment still requires credit assessment.",
          "zh": "上限下最多剩余 20 万额度；是否放贷仍需进行信用评估。"
        },
        {
          "key": "D",
          "en": "RMB200,000 should be advanced because verification establishes recoverability.",
          "zh": "应直接放款 20 万，因为核验已确立可回收性。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Aggregate cap = 80% × RMB 1,000,000 = RMB 800,000. Remaining capacity = RMB 800,000 − RMB 600,000 = RMB 200,000. Even within the cap, Bank B must still assess repayment/credit risk.",
      "whyCorrectZh": "累计上限 = 100 万 × 80% = 80 万，减去 Bank A 已贷 60 万，最多剩余 20 万；且单据核验不替代信用与还款能力评估。",
      "distractors": [
        {
          "key": "A",
          "en": "The cap is aggregate across all banks, not per bank.",
          "zh": "上限是所有银行合计上限，不是每家银行各自 80%。"
        },
        {
          "key": "B",
          "en": "Ignores the 80% advance cap (treats it as 100%).",
          "zh": "忽略了 80% 的总融资比例限制。"
        },
        {
          "key": "D",
          "en": "Document verification does not guarantee borrower or buyer repayment.",
          "zh": "核验文件不保证最终一定能收回贷款。"
        }
      ]
    },
    {
      "id": "examB-A8",
      "section": "A",
      "shortLabel": "A8",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Preventing Duplicate Financing on a Shared Ledger",
      "titleZh": "共享账本防止重复融资的关键信息",
      "stemEn": "8. A bank checks a shared ledger and confirms that an invoice file has not changed since submission. Before lending against the receivable, what additional information most directly helps the bank identify duplicate financing?",
      "stemZh": "银行检查共享账本确认发票文件自提交后未曾修改。在放贷前，哪项补充信息最直接帮助银行识别重复融资？",
      "hint": "光看文件哈希看不出别家银行贷了多少钱，必须看什么共享记录？",
      "options": [
        {
          "key": "A",
          "en": "A longer history of hashes for that same file.",
          "zh": "该文件的更长哈希历史。"
        },
        {
          "key": "B",
          "en": "A higher count of institutions able to view the file.",
          "zh": "更多能查看该文件的机构数量。"
        },
        {
          "key": "C",
          "en": "A common record of outstanding financing against its receivable, updated by participating lenders.",
          "zh": "由各参与放贷机构更新的、针对该应收账款的存量融资共享记录。"
        },
        {
          "key": "D",
          "en": "A second digital signature on the unchanged invoice.",
          "zh": "在未修改发票上增加第二个数字签名。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Detecting duplicate pledges requires a shared, continuously updated registry of outstanding loans already granted against the receivable by all participating lenders.",
      "whyCorrectZh": "防止重复融资的核心是由参与银行共同维护并及时更新“该笔应收账款已发生多少融资”的共享状态记录，而非重复验证文件本身未变。",
      "distractors": [
        {
          "key": "A",
          "en": "More hashes of the same file still do not reveal whether another bank lent against it.",
          "zh": "更多哈希仍无法显示其他银行是否已放贷。"
        },
        {
          "key": "B",
          "en": "View count does not record actual lending commitments.",
          "zh": "查看机构多不代表记录了已放款金额。"
        },
        {
          "key": "D",
          "en": "Another signature confirms file authorization, not absence of prior loans.",
          "zh": "额外签名不能证明无先前融资。"
        }
      ]
    },
    {
      "id": "examB-A9",
      "section": "A",
      "shortLabel": "A9",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Evaluating a Shared-Ledger Pilot without a Control Group",
      "titleZh": "无对照组共享账本试点的证据边界",
      "stemEn": "9. A shared-ledger pilot reduces handling time from 40 to 25 minutes and reconciliation cases from 12 to 4 percent. Defaults change from 2.0 to 2.1 percent. There is no control group. Which conclusion is supported?",
      "stemZh": "某共享账本试点将处理时间从 40 分钟降至 25 分钟，对账异常从 12% 降至 4%，违约率从 2.0% 变为 2.1%，且没有对照组。哪项结论有证据支持？",
      "hint": "前后对比观察到流程指标改善，但无对照组不能确立因果，且违约率未下降。",
      "options": [
        {
          "key": "A",
          "en": "Observed processing measures improved; lower credit risk and causal effects are not established.",
          "zh": "观察到的流程处理指标有所改善；但未确立信用风险下降或因果效应。"
        },
        {
          "key": "B",
          "en": "The ledger caused a 0.1-percentage-point increase in default risk.",
          "zh": "账本导致违约风险上升了 0.1 个百分点。"
        },
        {
          "key": "C",
          "en": "The default increase offsets all processing savings regardless of loan sizes and costs.",
          "zh": "无论贷款规模和成本如何，违约率微升抵消了全部流程节省。"
        },
        {
          "key": "D",
          "en": "The fall in reconciliation cases establishes an equal fall in expected credit losses.",
          "zh": "对账异常下降确立了预期信用损失等幅下降。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "The data show observed operational improvements (time and reconciliation), while default rates slightly rose and the lack of a control group prevents causal claims.",
      "whyCorrectZh": "数据仅显示观察到的处理时长与对账异常改善；违约率未降反微升，且缺乏对照组无法得出因果结论。",
      "distractors": [
        {
          "key": "B",
          "en": "Without a control group, the 0.1 pp default shift cannot be attributed causally to the ledger.",
          "zh": "没有对照组不能把 0.1% 违约波动归因于账本。"
        },
        {
          "key": "C",
          "en": "Comparing cost savings against credit losses requires loan sizes, LGD, and operating cost figures.",
          "zh": "缺乏金额与成本数据，无法断言必然抵消。"
        },
        {
          "key": "D",
          "en": "Operational reconciliation gains do not mechanically reduce credit default losses.",
          "zh": "对账效率提升与信用违约率下降没有必然等价关系。"
        }
      ]
    },
    {
      "id": "examB-A10",
      "section": "A",
      "shortLabel": "A10",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "ChinaAMC Tokenized Money-Market Fund Income",
      "titleZh": "华夏基金代币化货币基金的收益决定因素",
      "stemEn": "10. An investor holds shares in a tokenized money-market fund managed by ChinaAMC. Token transfers increase sharply, while the underlying portfolio is unchanged. What determines the investment income accruing through the fund?",
      "stemZh": "投资者持有华夏基金（ChinaAMC）管理的代币化货币市场基金份额。代币转账量激增，但底层资产组合不变。决定该基金累积投资收益的因素是什么？",
      "hint": "与 Paper A A9 同源考点：底层资产收益扣费后归属持有人。",
      "options": [
        {
          "key": "A",
          "en": "The number of token transfers multiplied by the token's quoted price.",
          "zh": "代币转账次数乘以报价。"
        },
        {
          "key": "B",
          "en": "The manager's fee revenue distributed equally to all holders as interest.",
          "zh": "管理人手续费收入均分给持有人。"
        },
        {
          "key": "C",
          "en": "Income from the underlying short-term assets, after the fund's expenses.",
          "zh": "底层短期资产产生的收益扣除基金费用后的净收益。"
        },
        {
          "key": "D",
          "en": "New token issuance, regardless of the assets acquired with subscription money.",
          "zh": "新代币发行量，无论申购资金买了什么资产。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Fund return comes from interest/yield on the underlying short-term deposits and money-market instruments minus fund expenses; token transfer volume adds zero investment yield.",
      "whyCorrectZh": "基金收益由底层短期存款和货币市场工具的利息扣除基金费用后决定，与代币二级转账活跃度无关。",
      "distractors": [
        {
          "key": "A",
          "en": "Transfer volume does not generate interest inside the fund.",
          "zh": "转账量本身不产生利息。"
        },
        {
          "key": "B",
          "en": "Management fees are deducted from, not paid to, investors.",
          "zh": "管理费是基金费用扣除项。"
        },
        {
          "key": "D",
          "en": "Issuance only creates income if subscription cash is invested in yielding assets.",
          "zh": "单纯增发不产生收益，取决于底层资产投资回报。"
        }
      ]
    },
    {
      "id": "examB-A11",
      "section": "A",
      "shortLabel": "A11",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Tokenized Fund Weekend Sale & Discount",
      "titleZh": "代币化基金周末二级市场变现与折价计算",
      "stemEn": "11. In a hypothetical ChinaAMC tokenized-fund trade, reference NAV is HK$100 and the executable weekend bid is HK$99.70. A holder sells 500 shares, with no fees. What are the proceeds and discount relative to reference NAV?",
      "stemZh": "某假想华夏代币化基金交易中，参考净值（NAV）为 HK$100，周末可成交买价为 HK$99.70。持有人免手续费卖出 500 份，所得款项及相对参考净值的折价是多少？",
      "hint": "所得 = 500 × 99.70；折价 = (100 − 99.70) / 100，注意小数转百分比！",
      "options": [
        {
          "key": "A",
          "en": "HK$49,850; 0.30 percent discount.",
          "zh": "HK$49,850；折价 0.30%。"
        },
        {
          "key": "B",
          "en": "HK$50,000; zero discount.",
          "zh": "HK$50,000；零折价。"
        },
        {
          "key": "C",
          "en": "HK$49,850; 0.03 percent discount.",
          "zh": "HK$49,850；折价 0.03%。"
        },
        {
          "key": "D",
          "en": "HK$49,850; 3.0 percent discount.",
          "zh": "HK$49,850；折价 3.0%。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "Proceeds = 500 × HK$99.70 = HK$49,850. Discount = (100 − 99.70) / 100 = 0.30 / 100 = 0.003 = 0.30%.",
      "whyCorrectZh": "成交金额 = 500 × 99.70 = HK$49,850；折价率 = (100 − 99.70) / 100 = 0.003 = 0.30%。",
      "distractors": [
        {
          "key": "B",
          "en": "Uses reference NAV instead of the executable bid.",
          "zh": "误按参考净值而非实际可成交买价计算。"
        },
        {
          "key": "C",
          "en": "Decimal-place error (off by a factor of 10).",
          "zh": "小数位错算小了 10 倍。"
        },
        {
          "key": "D",
          "en": "Decimal-place error (off by a factor of 10).",
          "zh": "小数位错算大了 10 倍。"
        }
      ]
    },
    {
      "id": "examB-A12",
      "section": "A",
      "shortLabel": "A12",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Verifying Vaulted Gold Token Backing",
      "titleZh": "黄金代币实物托管核验",
      "stemEn": "12. An investor buys a token advertised as representing vaulted gold. The ledger confirms the token balance, but the investor wants to verify the physical backing. Which additional review is most relevant?",
      "stemZh": "投资者购买声称代表金库实物黄金的代币。账本确认了代币余额，但投资者想核实实物背书。哪项补充核查最相关？",
      "hint": "链上只能验证代币余额，物理金库背书必须核查托管记录、独立审计与赎回权。",
      "options": [
        {
          "key": "A",
          "en": "Use the number of past token transfers as the measure of how much physical gold is in the vault.",
          "zh": "用历史转账次数衡量金库黄金储量。"
        },
        {
          "key": "B",
          "en": "Check only whether the token can move between wallets, treating transferability as proof of physical backing.",
          "zh": "仅检查代币能否在钱包间转账，将可转移性视为实物背书证明。"
        },
        {
          "key": "C",
          "en": "Review custody records, independent evidence of the gold holdings and the token holder's contractual redemption rights.",
          "zh": "审查托管记录、黄金持仓的独立审计证据以及持有人的合同赎回权利。"
        },
        {
          "key": "D",
          "en": "Compare the token price with Bitcoin, without examining the custodian or the claim on the stored metal.",
          "zh": "将代币价格与比特币对比，不核查托管方与实物求偿权。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Confirming physical RWA backing requires off-chain custody records, independent audit/attestation of vault holdings, and enforceable legal redemption rights.",
      "whyCorrectZh": "核实实物资产背书必须依靠链下托管记录、独立第三方持仓审计/鉴证报告以及可依法执行的合同赎回权。",
      "distractors": [
        {
          "key": "A",
          "en": "Transfer count does not verify physical vault inventory.",
          "zh": "转账次数无法验证金库实物库存。"
        },
        {
          "key": "B",
          "en": "Technical transferability says nothing about off-chain gold custody.",
          "zh": "能转账不等于金库里真有黄金。"
        },
        {
          "key": "D",
          "en": "Bitcoin price comparison is irrelevant to physical gold custody.",
          "zh": "与比特币比价与黄金托管毫无关系。"
        }
      ]
    },
    {
      "id": "examB-A13",
      "section": "A",
      "shortLabel": "A13",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Persistent Weekend Stablecoin Discount",
      "titleZh": "稳定币周末折价持续的原因（套利摩擦）",
      "stemEn": "13. An institution can request stablecoin redemption but faces bank settlement cutoffs. The token trades below its target price on an exchange during the weekend. Which statement best explains why the discount may persist temporarily?",
      "stemZh": "某机构可申请稳定币赎回但受银行结算截单时间限制。周末该稳定币在交易所低于锚定价交易。哪项最准确解释为何折价可能暂时持续？",
      "hint": "储备充足 ≠ 零摩擦即时套利：考虑赎回资格、周末银行截单与资金成本。",
      "options": [
        {
          "key": "A",
          "en": "Every price below the target proves that the issuer has lost all of its reserve assets.",
          "zh": "任何低于锚定价的交易都证明发行商已损失全部储备。"
        },
        {
          "key": "B",
          "en": "An on-chain transfer necessarily credits bank cash immediately, so no settlement friction can matter.",
          "zh": "链上转账必然立即入账银行现金，不存在结算摩擦。"
        },
        {
          "key": "C",
          "en": "The exchange price is legally fixed by the reserve balance and cannot differ from it.",
          "zh": "交易所价格由储备余额法定固定，不可能偏离。"
        },
        {
          "key": "D",
          "en": "Redemption access, timing and funding costs can prevent an immediate arbitrage even when reserves remain adequate.",
          "zh": "即使储备充足，赎回准入、时间截单与资金成本也会阻碍即时套利。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "When bank rails are closed over the weekend, arbitrageurs face settlement delays, funding costs, and access limits, allowing a temporary market discount even with adequate reserves.",
      "whyCorrectZh": "周末银行清算关闭期间，套利者面临赎回准入限制、时间延迟与资金占用成本，因此即便底层储备充足，二级市场折价也可能暂时存在。",
      "distractors": [
        {
          "key": "A",
          "en": "A temporary discount can stem from liquidity/settlement friction, not total reserve loss.",
          "zh": "短期折价可能源于流动性与清算摩擦，并非储备归零。"
        },
        {
          "key": "B",
          "en": "On-chain token movement does not bypass off-chain bank settlement hours.",
          "zh": "链上转账不能绕过银行营业与清算时间。"
        },
        {
          "key": "C",
          "en": "Secondary exchange prices fluctuate with market supply and demand.",
          "zh": "二级市场价格由实时买卖供需决定，并非法定锁定。"
        }
      ]
    },
    {
      "id": "examB-A14",
      "section": "A",
      "shortLabel": "A14",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Credit Model Over-Predicting Default Rates",
      "titleZh": "信用模型高估违约率时的校准复核",
      "stemEn": "14. A credit model predicts 12-month default rates of 2% and 6% for two comparable borrower groups. After complete observation periods, actual rates are 1% and 3%. What assessment should inform the lender's pricing review?",
      "stemZh": "某信用模型预测两组可比借款人的 12 个月违约率为 2% 和 6%，完整观察期后实际违约率为 1% 和 3%。哪项评估应指导机构的定价复核？",
      "hint": "排序依然正确（6%>2% 对应 3%>1%），但预测概率系统性偏高（校准偏差）。",
      "options": [
        {
          "key": "A",
          "en": "Keep expected-loss estimates unchanged because both forecasts correctly rank the two groups.",
          "zh": "因排序正确，保持预期损失估计不变。"
        },
        {
          "key": "B",
          "en": "Reverse the risk ordering because actual default rates are below their predictions in both groups.",
          "zh": "因实际违约率都低于预测，颠倒两组风险排序。"
        },
        {
          "key": "C",
          "en": "Set expected credit losses to zero because both groups performed better than the model predicted.",
          "zh": "因表现好于预测，将预期信用损失设为零。"
        },
        {
          "key": "D",
          "en": "The ordering is correct, but predicted default probabilities are too high; investigate calibration and reassess expected losses.",
          "zh": "风险排序正确，但预测违约概率过高；应排查校准问题并重新评估预期损失。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "Ranking holds (6% > 2% aligns with 3% > 1%), but calibration is biased upward (predicted defaults are double realized levels), requiring calibration review and revised ECL/pricing.",
      "whyCorrectZh": "模型风险排序正确，但预测概率是实际值的两倍（向上校准偏差），可能导致过度定价错失优质客户，应排查校准并重估预期损失。",
      "distractors": [
        {
          "key": "A",
          "en": "Correct ranking does not fix miscalibrated probability levels.",
          "zh": "排序正确不能掩盖概率校准偏差。"
        },
        {
          "key": "B",
          "en": "Actual ordering (3% > 1%) matches predicted ordering, so reversing it is wrong.",
          "zh": "实际排序与预测一致，绝不能颠倒。"
        },
        {
          "key": "C",
          "en": "Realized defaults are still positive (1% and 3%), so ECL cannot be zero.",
          "zh": "实际仍有 1% 和 3% 违约，ECL 不可能为零。"
        }
      ]
    },
    {
      "id": "examB-A15",
      "section": "A",
      "shortLabel": "A15",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "First-Loss Guarantee Loss Allocation",
      "titleZh": "首损担保下的违约损失分摊计算",
      "stemEn": "15. A US$1,000 loan defaults and US$600 is recovered. An investor owns the loan, but the selling platform guarantees the first US$100 of principal losses and honours the guarantee. How is the loss allocated?",
      "stemZh": "一笔 1,000 美元贷款违约后回收 600 美元。投资人持有该贷款，但销售平台承诺赔付前 100 美元本金损失并履约。损失如何分摊？",
      "hint": "先算总本金损失 = 1,000 − 600 = 400 美元，再按首损顺序先扣平台 100 美元。",
      "options": [
        {
          "key": "A",
          "en": "Platform US$100; investor US$300.",
          "zh": "平台承担 100 美元；投资人承担 300 美元。"
        },
        {
          "key": "B",
          "en": "Platform US$400; investor zero.",
          "zh": "平台承担 400 美元；投资人承担 0。"
        },
        {
          "key": "C",
          "en": "Platform zero; investor US$400.",
          "zh": "平台承担 0；投资人承担 400 美元。"
        },
        {
          "key": "D",
          "en": "Platform US$100; investor US$400.",
          "zh": "平台承担 100 美元；投资人承担 400 美元。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "Total principal loss = $1,000 − $600 = $400. The platform absorbs the first $100 under its guarantee; the investor absorbs the remaining $400 − $100 = $300.",
      "whyCorrectZh": "总本金损失 = 1,000 − 600 = 400 美元；平台按首损担保赔付前 100 美元，投资人承担剩余 300 美元。",
      "distractors": [
        {
          "key": "B",
          "en": "Platform liability is capped at the $100 first-loss guarantee.",
          "zh": "平台赔付上限为 100 美元。"
        },
        {
          "key": "C",
          "en": "Ignores the honoured $100 first-loss guarantee.",
          "zh": "忽略了平台履约的首损担保。"
        },
        {
          "key": "D",
          "en": "$100 + $400 = $500 exceeds the total $400 principal loss.",
          "zh": "两者相加 500 美元超过了总损失 400 美元。"
        }
      ]
    },
    {
      "id": "examB-A16",
      "section": "A",
      "shortLabel": "A16",
      "marks": 2.5,
      "block": "Block 2",
      "type": "mcq",
      "titleEn": "Robo-Adviser Near-Term Repayment Constraint",
      "titleZh": "智能投顾：近期还贷刚性需求与亏损承受力",
      "stemEn": "16. A client tells a robo-adviser that large losses would not worry her, but she must use most of the investment to repay a loan in six months. Which recommendation best uses both pieces of information?",
      "stemZh": "某客户告知智能投顾大幅亏损不会令她担忧，但她必须在 6 个月后用大部分投资资金偿还一笔贷款。哪项建议最合理地结合了这两条信息？",
      "hint": "6 个月后刚性还贷大幅限制了客观亏损承受能力（Capacity for Loss）。",
      "options": [
        {
          "key": "A",
          "en": "Use only stated willingness because a known payment date does not affect investment suitability.",
          "zh": "仅依据口头风险意愿，因为已知付款日期不影响适当性。"
        },
        {
          "key": "B",
          "en": "Review the near-term cash requirement and capacity for loss before assigning a high-risk allocation.",
          "zh": "在分配高风险组合前，先审视近期现金需求与客观亏损承受能力。"
        },
        {
          "key": "C",
          "en": "Keep the high-risk allocation and rely on automatic rebalancing to guarantee the required cash.",
          "zh": "维持高风险配置，依靠自动再平衡来保证所需现金。"
        },
        {
          "key": "D",
          "en": "Increase equity exposure so the portfolio has more opportunity to cover the repayment.",
          "zh": "提高股票仓位以争取更高收益来覆盖还款。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "A mandatory loan repayment in 6 months severely restricts capacity for loss, overriding high stated willingness and requiring careful liquidity/risk review before assigning high risk.",
      "whyCorrectZh": "6 个月后的刚性还贷义务严重制约了客观亏损承受能力，不能盲从客户的主观意愿，须先核查现金需求与承受力。",
      "distractors": [
        {
          "key": "A",
          "en": "Known near-term liabilities are central to suitability assessment.",
          "zh": "近期刚性负债是适当性评估的核心约束。"
        },
        {
          "key": "C",
          "en": "Automatic rebalancing does not guarantee principal preservation.",
          "zh": "自动再平衡绝不能保本或保证现金足额。"
        },
        {
          "key": "D",
          "en": "Gambling with higher equity exposure jeopardizes mandatory loan repayment.",
          "zh": "加大股票敞口反而放大 6 个月内违约风险。"
        }
      ]
    },
    {
      "id": "examB-B1",
      "section": "B",
      "shortLabel": "B1",
      "marks": 10,
      "block": "Block 1",
      "type": "short_answer",
      "titleEn": "Financial Statement Filing Date & Data Audits",
      "titleZh": "财报公告日防前视偏差与数据核查",
      "stemEn": "1. An AI coding assistant downloads a firm's 2024 annual financial statement and dates every observation 31 December 2024. An analyst plans to use these variables to predict subsequent weekly stock returns.",
      "stemZh": "某 AI 编程助手下载了公司 2024 年年度财务报表，并将每条数据日期标为 2024 年 12 月 31 日。分析师计划用这些变量预测随后的周度股票收益。",
      "hint": "第 (a) 问区分报告期末日与实际公告日（Filing Date）；第 (b) 问列举两项数据体检（如复权价检查、缺失值/单位与量级核查、三行滞后检查、固定成分股池防幸存者偏差）。",
      "parts": [
        {
          "key": "a",
          "labelEn": "Explain why the assigned date may be unsuitable. How should the analyst determine when a predictor can first enter the trading decision?",
          "labelZh": "解释为何标为 12 月 31 日可能不合适；分析师应如何确定预测变量最早何时能进入交易决策？",
          "marks": 4
        },
        {
          "key": "b",
          "labelEn": "Describe two other checks on the extracted data and explain why each matters for the return-prediction exercise.",
          "labelZh": "描述对提取数据的另外两项核查，并解释每项核查为何对收益预测至关重要。",
          "marks": 6
        }
      ],
      "modelAnswerEn": "(a) 31 December 2024 is the fiscal period end, not when the audited report became public (usually months later); using it injects look-ahead bias into early-2025 forecasts. Match each variable to its actual public filing date and allow it to enter trading decisions only on or after that date.\n(b) Two checks: (1) Adjusted vs. unadjusted stock prices—confirm splits and dividends are adjusted so corporate actions do not create artificial return jumps; (2) Units, missing values, and three-row lag alignment—verify accounting units/outliers and hand-check consecutive rows to confirm predictors strictly lag the target week.",
      "modelAnswerZh": "(a) 2024-12-31 是会计期末日而非实际公开披露日，直接使用会引入前视偏差；须按实际公告日（Filing Date）对齐，仅在公告日之后纳入预测。\n(b) 两项核查：① 复权价格核查，防止拆股/分红造成虚假收益跳动；② 单位/缺失值与三行滞后对齐核查，确保金额口径一致且预测变量严格滞后于目标周。",
      "rubric": [
        {
          "points": 2,
          "text": "指出 2024-12-31 是会计期末而非公开披露日，直接使用会引入前视偏差/数据泄漏",
          "keywords": [
            "filing",
            "release",
            "look-ahead",
            "leakage",
            "period end",
            "披露",
            "公告",
            "前视偏差",
            "泄漏"
          ]
        },
        {
          "points": 2,
          "text": "说明正确做法：以实际公开披露日（Filing Date）为准，且仅在信息公开后的下一周进入交易决策",
          "keywords": [
            "filing date",
            "publication",
            "after",
            "observable",
            "公告日",
            "披露日",
            "之后"
          ]
        },
        {
          "points": 3,
          "text": "描述第一项额外数据核查（如复权价、单位/货币与异常值、三行滞后对齐、固定股池）并解释对预测的影响",
          "keywords": [
            "adjust",
            "split",
            "unit",
            "missing",
            "lag",
            "outlier",
            "复权",
            "单位",
            "缺失",
            "滞后",
            "异常"
          ]
        },
        {
          "points": 3,
          "text": "描述第二项额外数据核查并解释对收益预测的重要性",
          "keywords": [
            "adjust",
            "unit",
            "missing",
            "lag",
            "universe",
            "survivor",
            "复权",
            "单位",
            "缺失",
            "滞后",
            "成分股"
          ]
        }
      ]
    },
    {
      "id": "examB-B2",
      "section": "B",
      "shortLabel": "B2",
      "marks": 10,
      "block": "Block 1",
      "type": "short_answer",
      "titleEn": "Interaction Effects in Trees & Neural Networks",
      "titleZh": "回归树与神经网络刻画“动量×波动率”交互效应",
      "stemEn": "2. A stock-return model finds that momentum predicts gains in calm markets but losses in volatile markets. A single additive regression cannot reproduce this pattern. The analyst considers a tree or a small neural network.",
      "stemZh": "某选股模型发现：动量在平稳市场预测上涨，但在高波动市场预测下跌。单一可加线性回归无法复现这一模式。分析师考虑使用回归树或小型神经网络。",
      "hint": "第 (a) 问说明树先按波动率分裂、再在分支内按动量分裂，并解释“只改截距不改斜率方向”；第 (b) 问说明隐藏单元的非线性激活组合与过拟合风险。",
      "parts": [
        {
          "key": "a",
          "labelEn": "Explain how a tree using volatility and momentum could represent the pattern. Why is changing only the intercept insufficient?",
          "labelZh": "解释使用波动率与动量的回归树如何表达该模式，为何仅改变截距项不足以表达？",
          "marks": 5
        },
        {
          "key": "b",
          "labelEn": "Explain how nonlinear hidden units can combine the two inputs. Does adding more hidden units guarantee better future forecasts? Give a reason.",
          "labelZh": "解释非线性隐藏单元如何组合两个输入；增加更多隐藏单元是否保证更好的未来预测？给出理由。",
          "marks": 5
        }
      ],
      "modelAnswerEn": "(a) The tree splits first on volatility (calm vs. volatile regime), then on momentum within each branch—assigning higher forecasts to high momentum in the calm branch and lower/negative forecasts in the volatile branch. Changing only the intercept shifts all forecasts by a constant while keeping the momentum slope identical, so it cannot capture a sign reversal.\n(b) Each hidden unit forms a weighted sum of volatility and momentum through a nonlinear activation (e.g., ReLU), activating only in specific joint regions to reproduce interactions. Adding more hidden units does NOT guarantee better future forecasts: extra parameters easily overfit noisy, limited financial dates and worsen OOS error.",
      "modelAnswerZh": "(a) 回归树先按波动率分裂（平稳 vs 高波动），再在各分支内按动量分裂以给出正反不同预测；仅改截距只是整体平移，无法改变动量斜率正负号。\n(b) 隐藏单元对两输入加权并经非线性激活（如 ReLU）仅在特定联合区间触发以表达交互；增加隐藏单元不保证更好预测，因金融样本少、噪声大，参数过多极易过拟合。",
      "rubric": [
        {
          "points": 2.5,
          "text": "说明回归树先按波动率分裂、再在各分支内按动量分裂，给出相反方向的叶节点预测",
          "keywords": [
            "split",
            "volatility",
            "branch",
            "momentum",
            "leaf",
            "分裂",
            "波动率",
            "分支",
            "动量"
          ]
        },
        {
          "points": 2.5,
          "text": "解释仅改截距只是整体平移，无法改变动量斜率的正负号（需要交互项）",
          "keywords": [
            "intercept",
            "shift",
            "slope",
            "sign",
            "interaction",
            "截距",
            "平移",
            "斜率",
            "反转",
            "交互"
          ]
        },
        {
          "points": 2.5,
          "text": "说明隐藏单元对两个输入加权组合并经非线性激活（如 ReLU）以捕获联合区域与交互效应",
          "keywords": [
            "weight",
            "nonlinear",
            "activation",
            "relu",
            "combine",
            "加权",
            "非线性",
            "激活",
            "组合"
          ]
        },
        {
          "points": 2.5,
          "text": "明确回答“不保证”：增加隐藏单元增加参数复杂度，在强噪声有限样本下易过拟合、恶化样本外预测",
          "keywords": [
            "no",
            "not",
            "overfit",
            "noise",
            "out-of-sample",
            "不保证",
            "过拟合",
            "噪声"
          ]
        }
      ]
    },
    {
      "id": "examB-B3",
      "section": "B",
      "shortLabel": "B3",
      "marks": 10,
      "block": "Block 2",
      "type": "short_answer",
      "titleEn": "Card Processor Retained Revenue & Payment Connect Comparison",
      "titleZh": "刷卡收单留存收入计算与跨境支付通报价比较",
      "stemEn": "3. A merchant compares card processing with a cross-border account-transfer service. Both advertise fast payments, but they charge differently and may deliver funds at different times. The merchant evaluates the financial service rather than the checkout screen.",
      "stemZh": "某商户比较银行卡收单与跨境账户转账服务。两者都宣传快速支付，但收费方式与资金到账时间不同。商户需从金融服务本质而非结账界面来评估。",
      "hint": "第 (a) 问：(3% − 1.8% − 0.4%) × $1,000 = $8，区分留存收入与利润；第 (b) 问：对比相同收款外币金额下的全包汇款成本（汇率+手续费）与资金最终到账/异常处理。",
      "parts": [
        {
          "key": "a",
          "labelEn": "A processor charges 3% on a US$1,000 payment and passes 1.8% to the issuer and 0.4% to the network. Calculate retained revenue and distinguish it from profit.",
          "labelZh": "收单机构对 1,000 美元交易收取 3%，向发卡行支付 1.8%、向卡组织支付 0.4%。计算留存收入并区分其与利润。",
          "marks": 5
        },
        {
          "key": "b",
          "labelEn": "For a Payment Connect transfer, explain how to compare two banks' quotations for the same recipient-currency amount. Include both cost and completion of the payment.",
          "labelZh": "对于“跨境支付通（Payment Connect）”转账，解释如何比较两家银行就相同收款币种金额给出的报价（需同时涵盖成本与支付完成情况）。",
          "marks": 5
        }
      ],
      "modelAnswerEn": "(a) Retained rate = 3% − 1.8% − 0.4% = 0.8%; retained revenue = 0.8% × US$1,000 = US$8. Retained revenue is not profit because the processor must still deduct its own operating, tech, fraud-screening, compliance, and chargeback costs.\n(b) Fix the same recipient-currency amount, then compare: (1) All-in cost—total sender-currency amount paid, combining FX spread and explicit transfer fees; (2) Completion—end-to-end posting time, limits, status confirmation, and refund/exception handling for failed transfers.",
      "modelAnswerZh": "(a) 留存费率 = 3% − 1.8% − 0.4% = 0.8%，留存收入 = $8；它不是利润，还需扣除自身运维、技术、反欺诈、合规与拒付成本。\n(b) 锁定相同收款外币金额，比较两项：① 全包总成本（汇款端实付总额 = 汇率点差 + 手续费）；② 完成情况（最终入账耗时、限额、状态确认与失败退汇异常处理）。",
      "rubric": [
        {
          "points": 2.5,
          "text": "正确计算留存收入：(3% − 1.8% − 0.4%) × $1,000 = 0.8% × $1,000 = US$8",
          "keywords": [
            "8",
            "0.8%",
            "8美元",
            "$8"
          ]
        },
        {
          "points": 2.5,
          "text": "区分留存收入与利润：还需扣除运营、技术、反欺诈、合规及拒付（chargeback）成本",
          "keywords": [
            "operating",
            "fraud",
            "chargeback",
            "compliance",
            "cost",
            "运营",
            "风控",
            "拒付",
            "合规"
          ]
        },
        {
          "points": 2.5,
          "text": "成本比较：固定相同收款外币金额，比较汇款端实际扣款总额（同时包含汇率点差 + 显性手续费）",
          "keywords": [
            "fx",
            "exchange rate",
            "fee",
            "total",
            "sender",
            "汇率",
            "手续费",
            "总成本"
          ]
        },
        {
          "points": 2.5,
          "text": "完成情况比较：比较资金最终到账时间、限额、状态确认与失败退款/异常处理安排",
          "keywords": [
            "time",
            "posting",
            "limit",
            "refund",
            "exception",
            "final",
            "到账",
            "限额",
            "退款",
            "异常"
          ]
        }
      ]
    },
    {
      "id": "examB-B4",
      "section": "B",
      "shortLabel": "B4",
      "marks": 10,
      "block": "Block 2",
      "type": "short_answer",
      "titleEn": "Stablecoin Redemption Overstatement & Ransomware Backup Isolation",
      "titleZh": "稳定币赎回条款审计与勒索软件备份隔离",
      "stemEn": "4. A financial firm reviews two operational problems: a stablecoin redemption summary that overstates the issuer's service, and a recovery plan whose backup records share access credentials with the live system. Evaluate each separately.",
      "stemZh": "某金融机构审查两项运营问题：一份夸大发行商服务的稳定币赎回摘要，以及一份备份与生产系统共用访问凭证的恢复计划。请分别评估。",
      "hint": "第 (a) 问对照 Lec12 Slide 38：区分“获批企业客户”与“所有持币人”，区分“下一工作日开始处理”与“次日银行现金到账”；第 (b) 问对照 Lec12 Slide 27：同权限备份会被一并加密。",
      "parts": [
        {
          "key": "a",
          "labelEn": "The terms permit approved business customers to request redemption, with next-business-day processing after the cutoff. Explain why this does not promise every token holder next-day cash in a bank account.",
          "labelZh": "条款允许获批企业客户申请赎回，截单后下一工作日处理。解释为何这并不承诺每位持币人次日即可在银行账户收到现金。",
          "marks": 5
        },
        {
          "key": "b",
          "labelEn": "Explain why backups controlled by the same administrator account as live records may fail during ransomware, and recommend a recovery arrangement that addresses the weakness.",
          "labelZh": "解释为何与生产记录共用同一管理员账号的备份可能在勒索软件攻击中失效，并推荐一项针对性恢复安排。",
          "marks": 5
        }
      ],
      "modelAnswerEn": "(a) Two gaps: (1) Eligibility—only approved business customers may request direct redemption, not every token holder; (2) Timing—\"next-business-day processing\" after cutoff states when processing starts (excluding weekends/holidays), not that bank cash is guaranteed to settle into the customer's account the next calendar day.\n(b) If live records and backups share one administrator account, an attacker who compromises it can encrypt or delete both copies at once. Use logically/physically segregated, immutable or offline backups under separate credentials and run regular restoration drills.",
      "modelAnswerZh": "(a) 两处夸大：① 仅获批企业客户可申请直接赎回，并非所有持币人；② 截单后“下一工作日处理”指处理启动时间（顺延周末节假日），不保证资金次日即到达银行账户。\n(b) 同管理员账号一旦沦陷，攻击者可同时加密或删除生产库与备份；应采用独立凭证的权限隔离/不可变/离线备份，并定期开展恢复演练。",
      "rubric": [
        {
          "points": 2.5,
          "text": "指出准入限制：仅“获批企业客户”可申请直接赎回，并非所有代币持有人",
          "keywords": [
            "approved",
            "business",
            "eligib",
            "retail",
            "获批",
            "企业",
            "资格"
          ]
        },
        {
          "points": 2.5,
          "text": "指出处理≠到账与工作日≠自然日：下一工作日开始处理不保证次日银行现金到账（含周末/清算延迟）",
          "keywords": [
            "business day",
            "process",
            "bank",
            "settlement",
            "weekend",
            "工作日",
            "处理",
            "到账",
            "清算"
          ]
        },
        {
          "points": 2.5,
          "text": "解释同管理员账号风险：攻击者拿下该账号即可同时加密或删除生产系统与备份",
          "keywords": [
            "encrypt",
            "same",
            "account",
            "compromise",
            "both",
            "同时",
            "加密",
            "删除",
            "同一账号"
          ]
        },
        {
          "points": 2.5,
          "text": "推荐隔离/不可变/离线备份（独立凭证权限）并定期开展恢复演练测试",
          "keywords": [
            "segregat",
            "separate",
            "immutable",
            "offline",
            "test",
            "drill",
            "隔离",
            "不可变",
            "离线",
            "演练",
            "测试"
          ]
        }
      ]
    },
    {
      "id": "examB-C1",
      "section": "C",
      "shortLabel": "C1",
      "marks": 10,
      "block": "Block 1",
      "type": "calculation",
      "titleEn": "LASSO Training Standardization & Return Forecast",
      "titleZh": "LASSO 训练集标准化与预测值计算",
      "stemEn": "1. A fitted LASSO model uses standardized momentum and volatility. Development-sample means are 2 and 4, and standard deviations are 2 and 2, respectively. A new stock has raw inputs 4 and 5.\n(a) Calculate the standardized momentum and volatility. Explain why later observations use these stored development-sample quantities rather than their own sample means and standard deviations. (5 marks)\n(b) The fitted excess-return rule is 0.10% plus 0.20% times standardized momentum, with the volatility coefficient equal to zero. Calculate the forecast and interpret the zero coefficient. (5 marks)",
      "stemZh": "某已拟合 LASSO 模型使用标准化后的动量与波动率。开发集（训练集）均值分别为 2 和 4，标准差均为 2。某新股票原始输入为 4 和 5。\n(a) 计算标准化后的动量与波动率，并解释为何后续样本必须使用已存储的开发集均值与标准差。(5分)\n(b) 拟合超额收益规则为 0.10% + 0.20% × 标准化动量，波动率系数为 0。计算预测值并解释系数为 0 的含义。(5分)",
      "hint": "z = (x − x̄_train) / s_train；再代入 0.10% + 0.20% × z_mom。",
      "fields": [
        {
          "key": "z_mom",
          "label": "(a) 标准化动量 z_momentum",
          "expected": 1,
          "unitType": "number",
          "display": "1.0",
          "placeholder": "例如 1"
        },
        {
          "key": "z_vol",
          "label": "(a) 标准化波动率 z_volatility",
          "expected": 0.5,
          "unitType": "number",
          "display": "0.5 (或 1/2)",
          "placeholder": "例如 0.5"
        },
        {
          "key": "forecast",
          "label": "(b) 超额收益预测值 Forecast (%)",
          "expected": 0.003,
          "unitType": "percent",
          "relTol": 0.01,
          "absTol": 0.0001,
          "display": "0.30% (或 0.003)",
          "placeholder": "例如 0.30%"
        }
      ],
      "stepsEn": "Step 1 (a): z_momentum = (4 − 2) / 2 = 1.0; z_volatility = (5 − 4) / 2 = 0.5.\nStep 2 (a - Why stored training stats): Using stored development-sample means and SDs prevents look-ahead leakage from future samples and keeps predictor units consistent with the scale on which the LASSO penalty and slopes were estimated.\nStep 3 (b): Forecast = 0.10% + 0.20% × (1.0) + 0 × (0.5) = 0.30%.\nStep 4 (b - Zero coefficient): Under LASSO's L1 penalty, volatility was shrunk strictly to zero—meaning it does not enter this selected forecast rule (dropped for sparsity/regularization), not that volatility has zero economic importance or zero correlation with returns in general.",
      "stepsZh": "Step 1 (a)：z_动量 = (4 − 2) / 2 = 1.0；z_波动率 = (5 − 4) / 2 = 0.5。\nStep 2 (a 原因)：后续样本必须沿用开发集存储的均值与标准差，一方面防止引入未来样本信息造成前视偏差，另一方面确保输入尺度与估计 LASSO 惩罚及系数时的基准完全一致。\nStep 3 (b)：超额收益预测值 = 0.10% + 0.20% × 1.0 + 0 × 0.5 = 0.30%。\nStep 4 (b 零系数含义)：在 L1 惩罚下，LASSO 将波动率系数精确压缩为 0，即在该精简预测规则中剔除了波动率（并不代表波动率在经济学上与收益毫无关联，可能因与动量相关或增量预测力不足而被压缩）。",
      "commonTrap": "注意 0.30% 写成小数是 0.003（不要错写成 0.30）；零系数解读不要说成“证明波动率毫无经济作用”。",
      "rubric": [
        {
          "points": 2,
          "text": "解释沿用开发集均值/标准差的原因：防止测试集信息泄漏（前视偏差），并保持与训练时 LASSO 惩罚尺度一致",
          "keywords": [
            "leak",
            "look-ahead",
            "scale",
            "consistent",
            "泄漏",
            "前视",
            "尺度",
            "一致"
          ]
        },
        {
          "points": 2,
          "text": "正确解读 LASSO 零系数：L1 惩罚将该变量压缩剔除以简化模型，不代表波动率本身毫无经济关联",
          "keywords": [
            "l1",
            "shrink",
            "drop",
            "spars",
            "not",
            "压缩",
            "剔除",
            "稀疏"
          ]
        }
      ]
    },
    {
      "id": "examB-C2",
      "section": "C",
      "shortLabel": "C2",
      "marks": 10,
      "block": "Block 2",
      "type": "calculation",
      "titleEn": "Bitcoin Treasury Company: Accretive vs. Dilutive Share Issue",
      "titleZh": "比特币财库公司溢价/折价增发对每股 NAV 的影响",
      "stemEn": "2. A company holds US$80 million of Bitcoin, has eight million common shares and no liabilities. It issues two million new shares at US$12 and invests all proceeds in Bitcoin. Ignore costs and Bitcoin price changes.\n(a) Calculate NAV per share before and after the issue. Explain whether existing shareholders' NAV per share rises or falls. (5 marks)\n(b) Instead, suppose the same two million shares are issued at US$8, with all other assumptions unchanged. Recalculate NAV per share and explain the difference. (5 marks)",
      "stemZh": "某公司持有 8,000 万美元比特币，总股本 800 万股且无负债。公司以每股 12 美元增发 200 万股新股，并将全部募资买入比特币（忽略发行费用与币价变动）。\n(a) 计算增发前后的每股净资产（NAV/share），并解释原股东每股 NAV 上升还是下降。(5分)\n(b) 若改为以每股 8 美元增发同样 200 万股，其余假设不变，重算每股 NAV 并解释差异。(5分)",
      "hint": "NAV/share = 总比特币资产 / 总股本；溢价发行（12 > 10）增厚，折价发行（8 < 10）摊薄。",
      "fields": [
        {
          "key": "nav0",
          "label": "(a) 增发前 NAV/share (US$)",
          "expected": 10,
          "unitType": "currency",
          "display": "US$10.00",
          "placeholder": "例如 10"
        },
        {
          "key": "nav1",
          "label": "(a) 以 $12 增发后 NAV/share (US$)",
          "expected": 10.4,
          "unitType": "currency",
          "display": "US$10.40",
          "placeholder": "例如 10.40"
        },
        {
          "key": "nav2",
          "label": "(b) 以 $8 增发后 NAV/share (US$)",
          "expected": 9.6,
          "unitType": "currency",
          "display": "US$9.60",
          "placeholder": "例如 9.60"
        }
      ],
      "stepsEn": "Step 1 (a - Before): NAV/share = US$80M / 8M shares = US$10.00 per share.\nStep 2 (a - Issue at $12): New proceeds = 2M × $12 = $24M. New Bitcoin assets = $80M + $24M = $104M. New shares = 8M + 2M = 10M. New NAV/share = $104M / 10M = US$10.40. Because the issue price ($12) exceeds pre-issue NAV ($10), each new share adds more Bitcoin than existing shares held, so existing shareholders' NAV per share rises (accretive, +$0.40).\nStep 3 (b - Issue at $8): New proceeds = 2M × $8 = $16M. New Bitcoin assets = $80M + $16M = $96M. New NAV/share = $96M / 10M = US$9.60. Because shares are issued at a discount below NAV ($8 < $10), new investors buy claims to $10 of Bitcoin for only $8, diluting existing shareholders' NAV per share (−$0.40).",
      "stepsZh": "Step 1 (a 增发前)：每股 NAV = $80M / 8M 股 = US$10.00。\nStep 2 (a 以 $12 溢价增发)：募资 = 2M × $12 = $24M；总资产 = $80M + $24M = $104M；总股本 = 8M + 2M = 10M 股；新每股 NAV = $104M / 10M = US$10.40。因发行价（$12）高于原 NAV（$10），增发增厚了原股东每股比特币净资产（+$0.40）。\nStep 3 (b 以 $8 折价增发)：募资 = 2M × $8 = $16M；总资产 = $80M + $16M = $96M；新每股 NAV = $96M / 10M = US$9.60。因发行价（$8）低于原 NAV（$10），折价增发摊薄了原股东每股净资产（−$0.40）。",
      "commonTrap": "两问总股本均变为 10M 股（8M + 2M），切勿忘记把新发行的 2M 股加进分母！",
      "rubric": [
        {
          "points": 2,
          "text": "解释溢价增发（发行价 $12 > 原 NAV $10）增厚原股东每股 NAV，因为新股带入的比特币多于原每股均值",
          "keywords": [
            "above",
            "premium",
            "rise",
            "accret",
            "溢价",
            "高于",
            "增厚",
            "上升"
          ]
        },
        {
          "points": 2,
          "text": "解释折价增发（发行价 $8 < 原 NAV $10）摊薄原股东每股 NAV，说明溢价消失后财库模式反向受压",
          "keywords": [
            "below",
            "discount",
            "fall",
            "dilut",
            "折价",
            "低于",
            "摊薄",
            "下降"
          ]
        }
      ]
    }
  ]
};
