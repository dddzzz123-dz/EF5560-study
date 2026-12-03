window.EF5560_LECTURES_BLOCK2 = [
  {
    "id": "lec06",
    "classNum": 6,
    "block": "Block 2",
    "priority": false,
    "titleEn": "FinTech Overview & Blockchain Mechanics",
    "titleZh": "金融科技概览与区块链机制",
    "slidesRef": "Lec06 · 54 slides",
    "lectureQuestion": "为什么传统金融服务在小额场景下成本高昂？Shared ledger（区块链）究竟能解决哪类跨机构痛点，又在什么边界上无法替代信用评估与商业现实？",
    "lectureQuestionEn": "Why are traditional financial services costly for small transactions, which multi-party frictions can a shared ledger actually reduce, and where does on-chain recording stop short of business reality?",
    "knowledgeChain": [
      "Financial frictions (information, processing, coordination)",
      "Volume vs. fee revenue & scale economics",
      "Money functions & Bitcoin status",
      "Blockchain primitives (hash, keys, blocks, consensus)",
      "Custody control & off-chain reality boundary",
      "Enterprise cases (SAFE, Kinexys, DLR, TradeLens) & policy boundaries"
    ],
    "sections": [
      {
        "heading": "1. 金融服务的三大核心需求与高成本来源",
        "headingEn": "1. Core Financial Services and Why They Are Costly",
        "paragraphs": [
          "从一家线上小零售商的日常经营出发，金融服务承担三项基础任务：Receive payments（收款与资金到账）、Finance purchases（在回款前垫付货款与营运资金）以及 Manage cash（管理工资备付金与闲置资金）。",
          "传统金融在小额交易上服务成本偏高，主要源于三类摩擦：Information（核实商户身份与销售现金流）、Processing（人工处理单据与支付异常）和 Coordination（商户、支付机构与银行之间的对账协调）。FinTech 的核心作用是用授权数据支持授信、用自动化减少人工对账、用互联系统消除重复核验；但技术投入本身存在成本，服务商必须依靠可持续收入覆盖。"
        ],
        "paragraphsEn": [
          "A small online retailer relies on three core financial services: receiving payments, financing inventory before customers pay, and managing cash for wages and spare funds.",
          "Serving small accounts is expensive because of information verification, manual processing, and cross-institution coordination. FinTech uses permissioned data, automation, and connected systems to cut these frictions, while providers must still cover technology and compliance costs."
        ],
        "bullets": [
          "Block 2 案例主线：Payments（Alipay, Stripe · Class 10）、Lending & Crowdfunding（WeBank, Kickstarter · Class 11）、Robo-advice（Betterment, AQUMON · Class 12）、Cybersecurity & RegTech（Darktrace · Class 12）、Digital Assets（Ledger, Aave · Classes 7–8；Circle USDC, Tether USDT · Class 9）。",
          "所有案例的统一分析锚点：谁支付费用、谁控制资产、谁承担违约或项目失败风险、以及扣除误报或运营成本后的净经济价值。"
        ],
        "bulletsEn": [
          "Block 2 roadmap: Payments (Alipay, Stripe · Class 10), Lending & Crowdfunding (WeBank, Kickstarter · Class 11), Robo-advice & Security/RegTech (Betterment, AQUMON, Darktrace · Class 12), and Digital Assets (Ledger, Aave, Circle, Tether · Classes 7–9).",
          "Common analytical lens: who pays the fee, who controls the assets, who bears losses, and whether net benefits exceed full technology and operating costs."
        ],
        "slideStart": 2,
        "slideEnd": 9,
        "slidePins": [
          {
            "p": 3,
            "lbl": "Slide 3 · Financial Functions"
          },
          {
            "p": 7,
            "lbl": "Slide 7 · Cost Drivers"
          }
        ],
        "takeawaysEn": [
          "FinTech targets real financial frictions: information asymmetry, manual verification, settlement delays, and high fixed compliance/branch costs.",
          "Digitization + automation lower marginal servicing cost, but credit risk and legal accountability do not vanish."
        ],
        "zhSummary": "金融科技解决的是信息不对称、人工核验、清算延迟和高固定成本等真实摩擦；自动化降低边际成本，但不消除信用风险与法律责任。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec06-w4",
            "badge": "Slide 53 · Worked Calc",
            "title": "Verification Cost and Loan Profit"
          }
        ]
      },
      {
        "heading": "2. 交易量、手续费收入与规模经济",
        "headingEn": "2. Transaction Volume, Fee Revenue, and Scale Economies",
        "paragraphs": [
          "评估支付或基础设施平台时，必须严格区分 Payment volume（经手资金规模）与 Fee revenue（平台实际收入）。在课件示例平台中，月处理 100,000 笔、均额 $40 的交易产生 $4,000,000 的 Payment volume；若费率为 0.5%，平台毛收入仅为 $20,000，且仍须从中扣除通道处理、客服、欺诈损失与合规支出。",
          "高固定成本与低边际成本决定了支付业务的规模经济特征。假设月固定成本为 $10,000、单笔可变成本为 $0.05，当月交易量从 10k 增至 50k 再增至 100k 时，单笔平均成本从 $1.05 降至 $0.25 再降至 $0.15。"
        ],
        "paragraphsEn": [
          "Payment volume measures money processed, whereas revenue is only the fee earned. At 100,000 monthly transactions averaging $40, volume is $4 million, but a 0.5% fee generates just $20,000 before processing, support, fraud, and compliance costs.",
          "With $10,000 in monthly fixed costs and $0.05 variable cost per transaction, average cost falls sharply from $1.05 at 10k transactions to $0.25 at 50k and $0.15 at 100k."
        ],
        "formula": {
          "en": "Average Cost = <span class=\"math-frac\"><span class=\"num\">Fixed Cost</span><span class=\"den\">Transactions</span></span> + Variable Cost",
          "zh": "单笔平均成本 = 固定成本 / 交易笔数 + 单笔可变成本（例：$10,000 / 100,000 + $0.05 = $0.15）"
        },
        "callout": "Volume ≠ Revenue ≠ Profit：高交易额只代表业务流量规模，不代表平台盈利能力；固定成本摊薄能力决定了小额支付的商业可行性。",
        "slideStart": 10,
        "slideEnd": 14,
        "slidePins": [
          {
            "p": 10,
            "lbl": "Slide 10 · Volume vs Revenue"
          },
          {
            "p": 12,
            "lbl": "Slide 12 · Scale Economies"
          }
        ],
        "takeawaysEn": [
          "Payment volume is NOT revenue: at 0.5% take rate, $1B volume generates $5M fee revenue; fixed platform costs spread over volume drive average cost down."
        ],
        "zhSummary": "交易流水绝不等于平台收入（0.5% 费率下 10 亿美元流水仅对应 500 万美元手续费）；固定研发/合规成本随规模摊薄形成规模经济。"
      },
      {
        "heading": "3. 货币三职能与 Bitcoin 的定位",
        "headingEn": "3. Three Functions of Money and Bitcoin’s Status",
        "paragraphs": [
          "经济学从三项职能界定货币：Medium of exchange（交易媒介）、Unit of account（计价单位）与 Store of value（价值储藏）。2009 年 1 月 12 日，Satoshi Nakamoto 向 Hal Finney 发送了首笔 10 BTC 测试转账，网络依托共享规则与独立节点验证运行，而非单一中心机构。",
          "对照传统货币标准，Bitcoin 仅在有限程度上履行部分职能，尚不具备成熟法定货币的价格稳定性与广泛接受度。"
        ],
        "paragraphsEn": [
          "Economists define money by three functions: medium of exchange, unit of account, and store of value. Bitcoin began with Satoshi Nakamoto’s 10 BTC test transfer to Hal Finney on 12 January 2009, relying on shared protocol rules and independent verification.",
          "Measured against established money, Bitcoin performs only parts of these functions and lacks broad daily acceptance and price stability."
        ],
        "table": {
          "headers": [
            "Function",
            "Bitcoin Status (Slides)",
            "Core Reason"
          ],
          "rows": [
            [
              "Medium of Exchange",
              "Partially",
              "部分线上平台与跨境场景接受，但日常支付采用率有限"
            ],
            [
              "Store of Value",
              "Contested",
              "支持者看重 21M 稀缺上限（digital gold）；批评者指出极端价格波动"
            ],
            [
              "Unit of Account",
              "Not yet",
              "商品与债务几乎仍以 USD 等法币计价，而非 BTC"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Function",
            "Bitcoin Status (Slides)",
            "Core Reason"
          ],
          "rows": [
            [
              "Medium of Exchange",
              "Partially",
              "部分线上平台与跨境场景接受，但日常支付采用率有限"
            ],
            [
              "Store of Value",
              "Contested",
              "支持者看重 21M 稀缺上限（digital gold）；批评者指出极端价格波动"
            ],
            [
              "Unit of Account",
              "Not yet",
              "商品与债务几乎仍以 USD 等法币计价，而非 BTC"
            ]
          ]
        },
        "slideStart": 15,
        "slideEnd": 19,
        "slidePins": [
          {
            "p": 16,
            "lbl": "Slide 16 · 3 Money Functions"
          },
          {
            "p": 18,
            "lbl": "Slide 18 · Bitcoin Status"
          }
        ],
        "takeawaysEn": [
          "Money requires 3 functions: medium of exchange, unit of account, and store of value—high volatility prevents Bitcoin from serving as a mainstream unit of account or routine payment medium."
        ],
        "zhSummary": "货币需具备交易媒介、记账单位与价值储藏三职能；剧烈价格波动使比特币难以成为日常记账单位和主流支付媒介。"
      },
      {
        "heading": "4. 区块链核心机制：账本、哈希、签名与共识",
        "headingEn": "4. Blockchain Mechanics: Ledgers, Hashing, Signatures, and Consensus",
        "paragraphs": [
          "三个基础概念必须分层理解：Ledger（账本）记录余额、所有权或债务，银行原本就维护账本；Blockchain（区块链）将记录分批链接并以共识规则维护共享历史；Token（代币）是账本上的数字单位——企业级共享发票账本完全可以不需要公开交易的代币。",
          "网络开放度分为 Public network（如 Bitcoin）与 Permissioned network（如银行贸易融资联盟链）。在密码学层面，Hash 充当记录的“数字指纹”，微小改动即改变哈希值；Private key 用于本地签署授权，Public key 用于公开验签。在无代码签名练习中，Alice 用私钥签署“支付 1 token”的哈希，若将 1 改为 10，旧签名立即失效。但有效签名只证明“指令由该私钥授权且未被篡改”，既不证明持有人真实法律身份，也不证明账户余额充足。",
          "由于每个新区块都引用前一区块哈希，篡改早期记录会破坏链条。为解决 Double-spending（双花，即同一笔 1 BTC 同时签给 Bob 和 Carol），网络通过 Consensus（共识）选出唯一有效历史。在 Bitcoin 中，后续确认区块越多，链重组（reorganization）风险越低，但等待确认不能消除汇率波动或托管风险。"
        ],
        "paragraphsEn": [
          "Distinguish ledger (records of balances/obligations), blockchain (linked batches under shared rules), and token (a digital unit; a shared invoice ledger need not issue a public token).",
          "Hashing creates a tamper-evident digital fingerprint. A private key signs an instruction and the public key verifies it, proving authorization and message integrity—not legal identity and not sufficient funds.",
          "Linked block hashes prevent silent alteration, while consensus resolves double-spending (two validly signed spends of the same 1 BTC). Waiting for more confirmations lowers reorganization risk, not exchange-rate or custody risk."
        ],
        "table": {
          "headers": [
            "Dimension",
            "Bitcoin: Proof of Work (PoW)",
            "Ethereum: Proof of Stake (PoS)"
          ],
          "rows": [
            [
              "Resource committed",
              "算力设备与电力（Computing & electricity）",
              "质押的 ETH 资本（ETH pledged as stake）"
            ],
            [
              "Participants",
              "Miners 提议区块",
              "Validators 提议并校验区块"
            ],
            [
              "Economic incentive",
              "区块奖励与手续费覆盖挖矿成本",
              "奖励与罚没（slashing）直接作用于质押资本"
            ],
            [
              "Rule enforcement",
              "其他节点独立校验规则；出块者无法让无效签名变有效",
              "其他节点独立校验规则；出块者无法让无效签名变有效"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Dimension",
            "Bitcoin: Proof of Work (PoW)",
            "Ethereum: Proof of Stake (PoS)"
          ],
          "rows": [
            [
              "Resource committed",
              "算力设备与电力（Computing & electricity）",
              "质押的 ETH 资本（ETH pledged as stake）"
            ],
            [
              "Participants",
              "Miners 提议区块",
              "Validators 提议并校验区块"
            ],
            [
              "Economic incentive",
              "区块奖励与手续费覆盖挖矿成本",
              "奖励与罚没（slashing）直接作用于质押资本"
            ],
            [
              "Rule enforcement",
              "其他节点独立校验规则；出块者无法让无效签名变有效",
              "其他节点独立校验规则；出块者无法让无效签名变有效"
            ]
          ]
        },
        "slideStart": 20,
        "slideEnd": 27,
        "slidePins": [
          {
            "p": 21,
            "lbl": "Slide 21 · Hash & Ledger"
          },
          {
            "p": 23,
            "lbl": "Slide 23 · Digital Signature"
          },
          {
            "p": 26,
            "lbl": "Slide 26 · PoW vs PoS"
          }
        ],
        "takeawaysEn": [
          "Cryptographic hashes link blocks for tamper evidence; private keys sign transactions and public keys verify them without exposing the private key.",
          "PoW secures Bitcoin via energy/hashrate cost; PoS secures Ethereum via staked capital & slashing."
        ],
        "zhSummary": "哈希链防篡改，私钥签名、公钥验证；PoW 靠算力能耗达成共识，PoS 靠质押资本与罚没机制维护安全。"
      },
      {
        "heading": "5. 托管授权失误与链上记录的商业边界",
        "headingEn": "5. Custody Failures and the Boundary of On-Chain Records",
        "paragraphs": [
          "密码学无法弥补操作权限与人因控制漏洞。2025 年 2 月 Bybit 失窃 US$1.46bn，源于欺骗性界面诱导员工批准了交出钱包控制权的交易；2022 年 3 月 Ronin Bridge 失窃约 US$620m，源于攻击者控制了 9 个授权密钥中的 5 个。两起事件的共同教训是：必须独立核验所签署指令的真实权限，并保持多签审批凭证彼此独立（如双人审批共用同一管理员密码无法降低未授权转账风险）。",
          "更根本的边界在于“系统可证明”与“商业仍须核实”的分离：区块链能证明发票文件上传后未被篡改、某私钥签署了付款、某笔贷款已登记，但无法自动证明货物真实发运、员工获得公司付款授权或借款人具备还款能力。若单一受信任机构已掌控全流程，传统中心化数据库往往更简单高效；共享账本仅在多独立机构共同读写、对账分歧成本高昂且能就准入与纠错达成治理共识时才具价值。"
        ],
        "paragraphsEn": [
          "Cryptography cannot fix authorization failures: Bybit’s US$1.46bn theft (Feb 2025) stemmed from a deceptive signing interface, and Ronin Bridge’s ~US$620m loss (Mar 2022) occurred after attackers compromised 5 of 9 authorizing keys. Approval credentials must remain independent and transaction payloads must be verified independently.",
          "A ledger can prove an invoice file is unchanged, a key signed a transfer, or a prior loan is recorded—it cannot prove goods shipped, employee authority, or borrower repayment capacity. When one trusted party runs the process, a conventional database is simpler."
        ],
        "table": {
          "headers": [
            "What the System May Establish",
            "What the Business Must Still Establish"
          ],
          "rows": [
            [
              "发票文件上传后未被篡改",
              "货物已真实发运且无交付纠纷"
            ],
            [
              "授权私钥签署了付款指令",
              "操作员工确实拥有内部付款审批权限"
            ],
            [
              "账本中已登记既有融资记录",
              "借款人及买方具备实际履约还款能力"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "What the System May Establish",
            "What the Business Must Still Establish"
          ],
          "rows": [
            [
              "发票文件上传后未被篡改",
              "货物已真实发运且无交付纠纷"
            ],
            [
              "授权私钥签署了付款指令",
              "操作员工确实拥有内部付款审批权限"
            ],
            [
              "账本中已登记既有融资记录",
              "借款人及买方具备实际履约还款能力"
            ]
          ]
        },
        "slideStart": 28,
        "slideEnd": 33,
        "slidePins": [
          {
            "p": 28,
            "lbl": "Slide 28 · Bybit & Ronin"
          },
          {
            "p": 29,
            "lbl": "Slide 29 · Custody MCQ"
          },
          {
            "p": 32,
            "lbl": "Slide 32 · Export Finance MCQ"
          }
        ],
        "takeawaysEn": [
          "Major crypto losses (Bybit US$1.46bn, Ronin ~US$620m) stem from key-management and custody failures, not broken cryptography.",
          "On-chain records prove who signed a message—they do NOT prove off-chain goods exist, legal title holds, or a borrower can repay."
        ],
        "zhSummary": "重大加密失窃多源于私钥托管与权限控制失效而非密码学被攻破；链上记录只能证明签名真实，不能证明链下货物存在或商业履约。",
        "keepInMind": [
          "A shared ledger can prevent duplicate financing claims across participating banks, but off-chain shipment and legal title still require verification."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec06-q1",
            "badge": "Slide 29 · MCQ",
            "title": "Custody and Access Control"
          },
          {
            "kind": "inclass",
            "id": "ic-lec06-q2",
            "badge": "Slide 32 · MCQ",
            "title": "Export Finance in China"
          },
          {
            "kind": "inclass",
            "id": "ic-lec06-q3",
            "badge": "Slide 33 · MCQ",
            "title": "A Shared Ledger for US Banks"
          }
        ]
      },
      {
        "heading": "6. 金融服务中的区块链案例与成本效益评估",
        "headingEn": "6. Enterprise Blockchain Cases and Adoption Economics",
        "paragraphs": [
          "在贸易与票据领域，中国内地形成了典型联盟链应用：SAFE（国家外汇管理局）跨境金融服务平台帮助银行核验报关单并查重出口应收账款融资；深圳电子发票平台（2018 年起）将开票与报销状态联动，通过共享 Invoice ID 拦截同一发票的重复报销（如 SZ-1048 的 RMB 800 重复提交，关键在于实时更新“已报销”状态而不仅是发票文件未变）；最高人民法院司法区块链用于存证防篡改，但法院仍独立审查证据来源与相关性。结合 LLM 提取发票字段后，仍须银行人工或规则核对原始单据再上链。",
          "在批发资金与回购领域：J.P. Morgan Kinexys（原 Onyx/JPM Coin）为企业提供跨时区近实时银行存款代币化划转（如 Siemens 2025 年 10 月扩展至链上 FX），支持基于最低余额规则的可编程财资划拨（子公司跌至 $0.7m 自动补足 $0.3m 回到 $1.0m）；若平均闲置现金从 $2.0m 降至 $1.2m，按 4% 替代收益率计年节省机会成本 $32,000。Broadridge Distributed Ledger Repo (DLR) 协调日内回购的现金与抵押品（2026 年 4 月日均回购量 $368bn——此为交易额而非 Broadridge 收入）。反之，Maersk 与 IBM 于 2018 年推出的 TradeLens 在 2022 年 11 月关停，主因是全球行业协作不足与商业可行性欠缺——各参与方自行承担集成成本，网络价值却高度依赖对手方加入。",
          "评估试点成效时，必须区分运营效率与信用风险：课件示例显示上线后单笔人工处理时间由 40 分钟降至 25 分钟、需对账比例由 12% 降至 4%，但一年期违约率由 2.0% 变为 2.1%（且无对照组不能断言因果）。即便违约损失不变（RMB 2,000），核验与服务成本由 RMB 1,500 降至 RMB 1,000 仍可使 RMB 100,000 贷款的预期利润从 RMB 500 翻倍至 RMB 1,000。"
        ],
        "paragraphsEn": [
          "Enterprise use cases in China include SAFE’s cross-border receivables financing platform (preventing duplicate financing against one receivable), Shenzhen’s blockchain invoice program (linking issuance with reimbursement status to block duplicate claims), and judicial evidence verification (authenticating post-registration integrity while courts still judge source and relevance).",
          "In wholesale finance, J.P. Morgan Kinexys enables programmable treasury transfers within bank money (reducing idle cash from $2.0m to $1.2m at 4% saves $32,000/yr), and Broadridge DLR handles intraday repo ($368bn average daily volume in Apr 2026—processed volume, not revenue). By contrast, Maersk/IBM’s TradeLens closed in Nov 2022 due to insufficient global industry collaboration and commercial viability.",
          "Pilot metrics show operational gains (handling time 40→25 min, reconciliation 12%→4%) do not automatically reduce credit risk (default rate 2.0%→2.1%), though lower verification costs still lift expected loan profit."
        ],
        "formula": {
          "en": "Simple Payback = <span class=\"math-frac\"><span class=\"num\">Setup Cost</span><span class=\"den\">Annual Savings &minus; Annual Running Cost</span></span> &nbsp; | &nbsp; Interest = Principal &times; Rate &times; <span class=\"math-frac\"><span class=\"num\">Days</span><span class=\"den\">360</span></span>",
          "zh": "简单回本周期（DLR 例：$300k / ($180k − $60k) = 2.5 年）｜应收账款融资利息（例：600,000 × 6% × 60/360 = RMB 6,000）"
        },
        "bullets": [
          "SAFE 重复融资算例（教学假设 80% 总上限）：RMB 100 万应收账款上限 RMB 80 万，银行 A 已贷 60 万 → 银行 B 最多再贷 20 万（共享账本仅在参与行如实上报时有效）。",
          "DLR 采用决策：$300k 一次性实施成本、$180k 年节省、$60k 年运维成本 → 净年节省 $120k，简单回本 2.5 年（不含贴现与税费，且高度依赖足够多的交易对手接入）。"
        ],
        "bulletsEn": [
          "Duplicate receivables example (80% illustrative cap): on an RMB 1m receivable (max RMB 800k), if Bank A already advanced RMB 600k, Bank B has at most RMB 200k remaining capacity—provided participating banks report loans.",
          "DLR adoption math: $300k setup / ($180k savings − $60k running cost) = 2.5-year simple payback (excluding discounting/taxes, contingent on counterparty participation)."
        ],
        "slideStart": 34,
        "slideEnd": 50,
        "slidePins": [
          {
            "p": 37,
            "lbl": "Slide 37 · Duplicate Financing"
          },
          {
            "p": 45,
            "lbl": "Slide 45 · Kinexys $32k"
          },
          {
            "p": 46,
            "lbl": "Slide 46 · TradeLens SA"
          },
          {
            "p": 48,
            "lbl": "Slide 48 · Broadridge DLR"
          }
        ],
        "takeawaysEn": [
          "SAFE cross-border receivables & Shenzhen e-invoices succeed by preventing duplicate claims; TradeLens shut down because competing shippers refused commercial adoption despite working tech.",
          "Evaluate enterprise pilots against a proper control group and payback economics (Kinexys $32k/yr = $0.8m × 4%; Broadridge DLR intraday repo)."
        ],
        "zhSummary": "企业链成败取决于商业激励与参与方协同（外管局应收账款平台防重复融资，TradeLens 技术可行却因竞品不愿加入而关停）；评估试点必须有对照组和投入产出比。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec06-w1",
            "badge": "Slide 37 · Worked Calc",
            "title": "Duplicate Receivables Financing"
          },
          {
            "kind": "inclass",
            "id": "ic-lec06-sa1",
            "badge": "Slide 46 · Short Answer",
            "title": "Evaluating a Trade-Finance Platform"
          },
          {
            "kind": "examA",
            "id": "examA-B4",
            "badge": "Exam A · B4 (10m)",
            "title": "Export Receivable Advance Cap & Off-Chain Verification"
          },
          {
            "kind": "examB",
            "id": "examB-A7",
            "badge": "Exam B · A7",
            "title": "Receivable Aggregate Advance Cap"
          },
          {
            "kind": "examB",
            "id": "examB-A8",
            "badge": "Exam B · A8",
            "title": "Preventing Duplicate Financing on a Shared Ledger"
          },
          {
            "kind": "examB",
            "id": "examB-A9",
            "badge": "Exam B · A9",
            "title": "Evaluating a Shared-Ledger Pilot without a Control Group"
          }
        ]
      },
      {
        "heading": "7. 同一技术的两条政策边界：中国内地与香港",
        "headingEn": "7. Two Policy Boundaries: Chinese Mainland vs. HKSAR",
        "paragraphs": [
          "相同底层技术在不同法域面对截然不同的监管边界。中国内地支持产业级区块链应用与独立的 e-CNY 探索，但明确禁止境内虚拟货币交易与 ICO 融资服务（依据 PBoC 等部门 Notice [2026] No. 42），Bitcoin 与 Ether 均非法定货币。",
          "香港特别行政区（HKSAR）则推行持牌监管与受控开放路径，包括 SFC 虚拟资产交易平台（VATP）牌照制度、2024 年 4 月 30 日在 HKEX 上市的现货虚拟资产 ETF，以及代币化存款与数字债券试点。"
        ],
        "paragraphsEn": [
          "Chinese Mainland supports enterprise blockchain applications and e-CNY initiatives while prohibiting domestic virtual-currency exchange and ICO services (PBoC et al., Notice [2026] No. 42); BTC and ETH are not legal tender.",
          "HKSAR licenses virtual-asset trading platforms (SFC VATP framework), permits regulated access including spot virtual-asset ETFs listed on HKEX in April 2024, and develops tokenized deposits and bonds."
        ],
        "slideStart": 51,
        "slideEnd": 54,
        "slidePins": [
          {
            "p": 51,
            "lbl": "Slide 51 · Mainland vs HKSAR"
          }
        ],
        "takeawaysEn": [
          "Mainland China separates enterprise/consortium blockchain (encouraged) from public crypto trading/mining (banned); HKSAR licenses regulated virtual-asset platforms, spot ETFs, and tokenized assets."
        ],
        "zhSummary": "两地监管边界清晰：内地鼓励联盟链/产业区块链但严禁加密货币交易与挖矿；香港在持牌合规框架下发展虚拟资产交易所、现货 ETF 与代币化。"
      }
    ],
    "examTraps": [
      "Payment volume ≠ Revenue：$4M 交易额在 0.5% 费率下仅产生 $20,000 毛收入；Broadridge DLR 的 $368bn 日均回购量同样是处理规模，不是公司营收。",
      "Shared ledger 不一定需要公链代币：企业联盟链（如 SAFE、深圳电子发票）可以没有公开交易的 token。",
      "数字签名的证明边界：有效签名只证明私钥授权与消息完整性，不证明法律身份，也不证明账户有足够余额。",
      "等待更多区块确认仅降低链重组（reorganization）风险，不能消除汇率风险、对手方违约或托管失误。",
      "多签共享同一管理员密码等于单点故障：提高审批人数无效，必须分离审批凭证并限制权限变更。",
      "区块链防篡改 ≠ 商业真实性：发票文件未变不等于货物已发运或买方能付款；电子发票防重报还需同步更新“已报销”状态。",
      "中心化数据库并非落后：当单一受信任主体控制全流程时，传统数据库比共享账本更高效；TradeLens 停运说明跨机构激励与集成成本往往决定成败。",
      "试点前后对比无对照组不能确立因果：处理时间缩短、对账减少可以提升单笔贷款利润，即使违约率未下降。"
    ],
    "nextBridge": "Class 6 建立了共享账本与商业边界的通用框架；Class 7 将深入两条最大的公链生态——Bitcoin 与 Ethereum，拆解减半供给、矿企与比特币财库公司、智能合约、AMM 定价以及合规交易平台的风险传导机制。",
    "classroomContext": [
      "（课堂说明性案例）讲师以香港的士长期偏好现金为例说明规模经济：本地电子支付渗透率偏低、手续费较高且 T+2/T+3 结算，导致小额高频场景下司机不愿接受，对比内地超高交易规模摊薄单笔成本。",
      "（课堂说明性观点）讲师强调“若存在受信任的中心化机构，传统数据库最高效”，并指出 LLM 自动化提取单据字段正大幅降低链下数据接入区块链的摩擦。"
    ],
    "pdfPath": "resources/slides/Lec06_FinTech_Overview_and_Blockchain.pdf",
    "totalSlides": 54
  },
  {
    "id": "lec07",
    "classNum": 7,
    "block": "Block 2",
    "priority": false,
    "titleEn": "Bitcoin, Ethereum & Crypto Trading Platforms",
    "titleZh": "比特币、以太坊与加密交易平台",
    "slidesRef": "Lec07 · 54 slides",
    "lectureQuestion": "Bitcoin 与 Ethereum 在发行规则、共识激励与可编程性上有何根本差异？当市场下行时，价格风险如何以截然不同的方式冲击矿企、比特币财库公司、质押者与交易平台？",
    "lectureQuestionEn": "How do Bitcoin and Ethereum differ in issuance, consensus incentives, and programmability, and how does a market downturn transmit differently across miners, treasury companies, stakers, and trading platforms?",
    "knowledgeChain": [
      "Bitcoin predetermined issuance, halving & fee market",
      "Self-custody vs. custodial platforms (Ledger, Coinbase)",
      "Bitcoin treasury companies & mining pivot (Strategy, IREN)",
      "Ethereum PoS, smart contracts, EIP-1559 burn & Layer 2",
      "AMM constant-product pricing & Hyperliquid fee flows",
      "Regulated access (HKSAR ETFs), ML AML review & downturn asymmetry"
    ],
    "sections": [
      {
        "heading": "1. Bitcoin 供给机制、减半周期与手续费市场",
        "headingEn": "1. Bitcoin Supply, Halving Schedule, and Fee Market",
        "paragraphs": [
          "在现行协议规则下，Bitcoin 总量趋近于 2,100 万枚（21M BTC），新币通过 Block subsidy（区块补贴）发行，每 210,000 个区块减半一次（按 10 分钟出块目标约四年一次），最终尾数预计约在 2140 年挖完。关键考点在于：减半由 Block height（区块高度）触发，而非日历日期；且供给稀缺只限制发行，绝不保证需求或价格必然上涨。",
          "由于单区块容纳的交易数据有限，网络拥堵时用户通过提高交易费竞争区块空间。手续费购买的是打包处理服务，而非网络股权。随着区块补贴减半，矿工收入愈发依赖手续费需求。2017 年 8 月 1 日，社区因区块容量分歧发生硬分叉，产生 BTC（保守基础层容量）与 BCH（扩容以链上处理更多交易），二者共享分叉前历史但随后遵循不同规则并形成独立价格。"
        ],
        "paragraphsEn": [
          "Bitcoin’s supply approaches 21 million BTC via a block subsidy that halves every 210,000 blocks—triggered by block height, not calendar date—with final fractions expected around 2140. Scarcity caps supply; it does not guarantee demand or rising prices.",
          "Limited block space creates a fee market where users pay for transaction processing (not equity in the network). On 1 August 2017, disagreement over block capacity split BTC and BCH onto separate rule sets and prices after a shared history."
        ],
        "table": {
          "headers": [
            "Milestone",
            "Subsidy (BTC/block)",
            "Date / Timing",
            "Block Height",
            "Approx. Daily Issuance"
          ],
          "rows": [
            [
              "Launch",
              "50",
              "3 Jan 2009",
              "0",
              "~7,200 / day"
            ],
            [
              "Halving 1",
              "25",
              "28 Nov 2012",
              "210,000",
              "~3,600 / day"
            ],
            [
              "Halving 2",
              "12.5",
              "9 Jul 2016",
              "420,000",
              "~1,800 / day"
            ],
            [
              "Halving 3",
              "6.25",
              "11 May 2020",
              "630,000",
              "~900 / day"
            ],
            [
              "Halving 4",
              "3.125",
              "20 Apr 2024",
              "840,000",
              "~450 / day"
            ],
            [
              "Next (Projected)",
              "1.5625",
              "Around 2028",
              "1,050,000",
              "~225 / day"
            ]
          ]
        },
        "callout": "减半对矿工总收入的算例：若减半前补贴占 80%、手续费占 20%，币价与手续费不变时补贴减半，矿工总收入下降 80% × 50% = 40%（而非 50%）。",
        "slideStart": 2,
        "slideEnd": 11,
        "slidePins": [
          {
            "p": 4,
            "lbl": "Slide 4 · 21M Cap & Halving"
          },
          {
            "p": 7,
            "lbl": "Slide 7 · BTC/BCH Fork"
          },
          {
            "p": 11,
            "lbl": "Slide 11 · Price & Supply"
          }
        ],
        "takeawaysEn": [
          "Bitcoin caps supply at 21M via block-height halvings every 210,000 blocks; circulating supply is lower due to permanently lost keys.",
          "The 2017 BTC/BCH hard fork split governance over block size—holders prior to the fork received both chains, proving software scarcity still depends on social consensus."
        ],
        "zhSummary": "比特币通过每 21 万区块减半锁定 2100 万上限；2017 年 BTC/BCH 硬分叉说明软件规则和社区共识同样决定账本演进。",
        "linkedQuestions": [
          {
            "kind": "examA",
            "id": "examA-A8",
            "badge": "Exam A · A8",
            "title": "BTC / BCH 2017 Hard Fork"
          },
          {
            "kind": "inclass",
            "id": "ic-lec07-q2",
            "badge": "Slide 28 · MCQ",
            "title": "A Halving and Miner Revenue"
          }
        ]
      },
      {
        "heading": "2. 托管模式、比特币财库公司与矿企转型",
        "headingEn": "2. Custody, Bitcoin Treasury Companies, and Miner Pivot",
        "paragraphs": [
          "加密资产始终记录在区块链上，钱包只管理授权转账的私钥。Custodial account（如 Coinbase）由服务商托管密钥并支持找回密码，但用户承担平台运营与托管风险；Self-custody（如 Ledger Nano / Flex / Stax 硬件钱包）将私钥离线签名以降低在线暴露，但用户自负助记词备份责任，且保护私钥无法撤销用户自己批准的诈骗交易。",
          "以 Strategy（原 MicroStrategy，代码 MSTR）为代表的比特币财库公司，通过发行普通股、优先股和债务融资购买 BTC。购买 MSTR 股票并不赋予股东提取公司 BTC 的权利。当股价高于每股净资产（NAV per share）时增发购币可推高每股 NAV；但 BTC 本身不产生利息或股息，未实现浮盈不是可支付优先股股息或利息的现金（如 2026 年 7 月 6 日 Strategy 披露出售 3,588 BTC 支付优先股股息，剩余 843,775 BTC）。若市场下行且溢价消失，即使 BTC 价格持平，股东仍可大幅亏损。",
          "挖矿本质上是算力与电费的成本军备竞赛：网络总算力扩张时，矿工必须追加设备才能维持原有收入份额。例：占全网 1% 算力的矿工在月全网奖励与手续费 $10M 时，预期月收入 $100,000，若月运营成本 $120,000，预期营业利润为 −$20,000。因此部分矿企转向 AI 算力基础设施——例如 IREN 于 2025 年 11 月宣布与 Microsoft 达成五年 US$9.7bn 的 AI 基础设施协议（合同总额不等于已实现收入，且面临 GPU 资本开支、交付与大客户集中风险）。"
        ],
        "paragraphsEn": [
          "Crypto assets stay on-chain while wallets control private keys. Custodial platforms (Coinbase) offer password recovery at the cost of intermediary risk; hardware self-custody (Ledger Nano/Flex/Stax) reduces online key exposure but shifts backup responsibility to the user and cannot reverse an authorized scam.",
          "Bitcoin treasury companies like Strategy (MSTR) issue equity, preferred stock, and debt to buy BTC; shareholders have no right to withdraw BTC. Because BTC pays no cash flow, financing obligations require reserves, operating cash, new funding, or asset sales (e.g., Strategy sold 3,588 BTC on 6 July 2026 for preferred dividends, leaving 843,775 BTC).",
          "Mining is a cost race where adding machines merely defends hash-rate share. Some miners pivot to AI infrastructure—such as IREN’s Nov 2025 five-year US$9.7bn agreement with Microsoft—which is contract value, not realized revenue, and carries capex and customer-concentration risks."
        ],
        "formula": {
          "en": "New NAV/share = <span class=\"math-frac\"><span class=\"num\">$100m + $15m</span><span class=\"den\">10m + 1m</span></span> = $10.45 &nbsp; | &nbsp; Return if 50% Premium Vanishes = <span class=\"math-frac\"><span class=\"num\">100</span><span class=\"den\">150</span></span> &minus; 1 = &minus;33.3%",
          "zh": "高于 NAV 增发可增厚每股净资产（$10 → $10.45）；但若 50% 股价溢价消失，即使 BTC 价格不变，股东仍亏损 33.3%"
        },
        "slideStart": 12,
        "slideEnd": 19,
        "slidePins": [
          {
            "p": 13,
            "lbl": "Slide 13 · Self vs Exchange Custody"
          },
          {
            "p": 14,
            "lbl": "Slide 14 · MSTR Premium"
          },
          {
            "p": 15,
            "lbl": "Slide 15 · Share Issue NAV"
          },
          {
            "p": 16,
            "lbl": "Slide 16 · Miner Economics"
          }
        ],
        "takeawaysEn": [
          "Self-custody (Ledger) eliminates exchange insolvency risk but creates irreversible key-loss risk; exchange custody requires checking legal asset segregation & creditor priority (on-chain wallet balance proves nothing about customer claims).",
          "Issuing shares ABOVE NAV/share is accretive to BTC/share; issuing BELOW NAV/share is dilutive; miners pivot to AI data centers (IREN/Microsoft US$9.7bn) when halving compresses margins."
        ],
        "zhSummary": "自托管防交易所破产但怕丢私钥，交易所托管看法律隔离与债权顺位；高于 NAV 增发增厚每股净值、低于 NAV 增发则稀释；矿企减半后转向 AI 算力中心。",
        "keepInMind": [
          "On-chain cold-wallet balances at an insolvent exchange do NOT tell customers whether they will recover assets—custody contracts and creditor priority govern."
        ],
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec07-q1",
            "badge": "Slide 27 · MCQ",
            "title": "A Bitcoin Holding Company's Premium"
          },
          {
            "kind": "examA",
            "id": "examA-A7",
            "badge": "Exam A · A7",
            "title": "Crypto Exchange Insolvency & Custody"
          },
          {
            "kind": "examB",
            "id": "examB-C2",
            "badge": "Exam B · C2 (10m)",
            "title": "Bitcoin Treasury Company: Accretive vs. Dilutive Share Issue"
          }
        ]
      },
      {
        "heading": "3. Ethereum：智能合约、PoS 质押与净供给动态",
        "headingEn": "3. Ethereum: Smart Contracts, PoS Staking, and Net Supply",
        "paragraphs": [
          "与定位为稀缺数字资产与支付网络的 Bitcoin 不同，Ethereum（由 Vitalik Buterin 于 2013 年提出）是可编程公链，运行 Smart contracts（智能合约）并采用 Proof of Stake（PoS）共识。智能合约按预设代码与输入自动更新账本，但必须由交易触发而非持续自动运行，且无法独立验证链下物理交付或法律主张，往往需要 Oracle（预言机）输入外部数据——错误输入将直接触发错误付款。",
          "ETH 没有 2,100 万式的固定供给上限，其流通量变化取决于“向验证者增发的新 ETH”与“被销毁的基础交易费（base fee burned）”之差；用户支付的手续费还包含验证者小费（tips），因此用户支付的费用不等于验证者全部收入。Rollups（Layer 2）通过批量处理交易并向 Ethereum 提交结果与数据来分摊主网结算成本，但存取体验与可用性取决于具体 L2 服务。",
          "质押（Staking）以 ETH 计价发放奖励，既不提供美元保本也不等于价格保险；此外固定美元金额的链上 gas 费对小额支付具有强累退性（$2 费用占 $20 转账的 10%，但仅占 $500 转账的 0.4%）。"
        ],
        "paragraphsEn": [
          "Ethereum (proposed by Vitalik Buterin in 2013) is a programmable Proof-of-Stake network. Smart contracts execute only when triggered by transactions and rely on oracles for off-chain data; correct code still misfires on bad inputs.",
          "ETH has no hard cap: net supply changes by new validator issuance minus burned base fees (validator tips are separate). Layer-2 rollups batch transactions to share Ethereum settlement costs, though bridging and availability vary by provider.",
          "Staking rewards are paid in ETH—a positive ETH yield can still produce a dollar loss—and fixed gas fees weigh far more heavily on small transfers ($2 is 10% of $20 vs. 0.4% of $500)."
        ],
        "formula": {
          "en": "&Delta;ETH Supply = New Issuance &minus; ETH Burned &nbsp; | &nbsp; Dollar Return = <span class=\"math-frac\"><span class=\"num\">10 &times; 1.04 &times; 1,600</span><span class=\"den\">20,000</span></span> &minus; 1 = &minus;16.8%",
          "zh": "ETH 供给净变化 = 新增发行 − 基础费销毁｜质押美元回报算例：10 ETH（$2,000/枚）获 4% 质押收益，币价跌 20% 至 $1,600，期末 $16,640，美元亏损 16.8%"
        },
        "table": {
          "headers": [
            "Instrument Sold (ICO / Offering)",
            "What the Buyer Must Establish"
          ],
          "rows": [
            [
              "Equity（股权）",
              "对公司的所有权与法定合同现金流权利"
            ],
            [
              "Service token（功能/服务代币）",
              "具体购买何种服务、由谁提供以及兑现条款"
            ],
            [
              "Governance token（治理代币）",
              "能影响哪些协议决策、以及是否存在任何现金流权利"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Instrument Sold (ICO / Offering)",
            "What the Buyer Must Establish"
          ],
          "rows": [
            [
              "Equity",
              "对公司的所有权与法定合同现金流权利"
            ],
            [
              "Service token",
              "具体购买何种服务、由谁提供以及兑现条款"
            ],
            [
              "Governance token",
              "能影响哪些协议决策、以及是否存在任何现金流权利"
            ]
          ]
        },
        "slideStart": 20,
        "slideEnd": 29,
        "slidePins": [
          {
            "p": 21,
            "lbl": "Slide 21 · Smart Contracts & Oracles"
          },
          {
            "p": 24,
            "lbl": "Slide 24 · EIP-1559 & L2"
          },
          {
            "p": 25,
            "lbl": "Slide 25 · Staking −16.8%"
          },
          {
            "p": 29,
            "lbl": "Slide 29 · Staking MCQ"
          }
        ],
        "takeawaysEn": [
          "Smart contracts execute deterministically on-chain, but external prices/events depend on oracles—wrong oracle data still triggers automated wrong payments.",
          "Positive ETH staking yield (+4% in ETH) does NOT protect against USD price drops (−20% ETH price → 1.04 × 0.80 − 1 = −16.8% USD return)."
        ],
        "zhSummary": "智能合约严格按代码执行，但外部数据依赖预言机（数据错仍会自动错误付款）；币本位质押正收益无法抵消法币价格大跌（+4% 币息配 -20% 币价 = -16.8% 美元亏损）。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec07-w4",
            "badge": "Slide 25 · Worked Calc",
            "title": "Staking Yield and Dollar Return"
          },
          {
            "kind": "inclass",
            "id": "ic-lec07-q3",
            "badge": "Slide 29 · MCQ",
            "title": "Staking Income and Investment Risk"
          },
          {
            "kind": "inclass",
            "id": "ic-lec07-sa1",
            "badge": "Slide 44 · Short Answer",
            "title": "Automated Payment and Incorrect Data"
          }
        ]
      },
      {
        "heading": "4. 去中心化交易：AMM 恒定乘积定价与 Hyperliquid",
        "headingEn": "4. Decentralized Trading: AMM Pricing and Hyperliquid",
        "paragraphs": [
          "Uniswap 等去中心化交易所采用 Automated Market Maker（AMM），由流动性提供者（LP）存入双币资金池，交易者直接与合约池兑换，而非撮合买卖挂单。Uniswap v2 风格全范围池采用恒定乘积公式 x · y = k。",
          "以初始池 x = 100 ETH、y = 200,000 USDC（k = 20,000,000，初始边际价 2,000 USDC/ETH）为例：买入 10 ETH 后池内剩 90 ETH，新 y = 20,000,000 / 90 = 222,222.22，买家需付 22,222.22 USDC，平均成交价 2,222.22 USDC/ETH，交易后边际价升至 2,469.14 USDC/ETH。若在 10 倍深度池（1,000 ETH / 2m USDC）执行相同 10 ETH 买单，仅需支付 20,202.02 USDC（均价 2,020.20）。当浅池价格高于外部 2,000 价格时，套利者会向浅池卖出 ETH 获利并拉平价差。",
          "LP 赚取手续费分成（例：$2m 日成交 × 0.3% = $6,000，占池 5% 的 LP 得 $300），但这是 Fee income 而非总投资利润，池内资产本身仍面临市值波动。Hyperliquid 案例则展示了极简团队（创始人 2025 年 10 月披露核心团队 11 人，年化收入规模 $1bn+）通过链上永续合约实现高吞吐，其交易费流向 HLP 流动性金库、Assistance fund（回购并销毁 HYPE）与市场创建者——必须区分成交量、毛手续费、返佣后留存收入（如 $1bn × 0.03% = $300k 减 $60k 返佣 = $240k）与经审计的公司净利润。"
        ],
        "paragraphsEn": [
          "Automated market makers (Uniswap) price swaps against pooled reserves using x · y = k instead of matching limit orders. In a 100 ETH / 200,000 USDC pool (k = 20,000,000), buying 10 ETH costs 22,222.22 USDC (avg 2,222.22, ending marginal price 2,469.14), versus 20,202.02 USDC (avg 2,020.20) in a 10x deeper pool; arbitrageurs sell ETH into the overpriced shallow pool.",
          "LP fee shares (e.g., 5% of $6,000 = $300) are fee income, not total investment profit. Hyperliquid (11-person core team, $1bn+ founder-described annual revenue scale in Oct 2025) runs on-chain perpetuals where fees flow to HLP, an assistance fund that buys and burns HYPE, and market deployers—protocol fee flows are not audited corporate net income."
        ],
        "formula": {
          "en": "x &middot; y = k &nbsp;&rArr;&nbsp; y<sub>after</sub> = <span class=\"math-frac\"><span class=\"num\">k</span><span class=\"den\">x &minus; &Delta;x</span></span> &nbsp; | &nbsp; Avg Price = <span class=\"math-frac\"><span class=\"num\">y<sub>after</sub> &minus; y</span><span class=\"den\">&Delta;x</span></span>",
          "zh": "恒定乘积 AMM 定价：池越深（k 越大），同额交易的价格滑点越小"
        },
        "slideStart": 30,
        "slideEnd": 44,
        "slidePins": [
          {
            "p": 36,
            "lbl": "Slide 36 · Uniswap x·y=k"
          },
          {
            "p": 40,
            "lbl": "Slide 40 · LP Fee Income"
          },
          {
            "p": 43,
            "lbl": "Slide 43 · Exchange Economics"
          }
        ],
        "takeawaysEn": [
          "Uniswap AMM prices pools via x · y = k; LPs earn Volume × Fee% × Pool Share but face impermanent loss when prices diverge.",
          "Trading volume ≠ exchange profit—evaluate net fee contribution after incentives and operating/compliance costs."
        ],
        "zhSummary": "AMM 按 x·y=k 自动做市，LP 赚取手续费分成但承担无常损失；交易所交易量不等于净利润。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec07-w5",
            "badge": "Slide 26 & 40 · Worked Calc",
            "title": "Network Fee & LP Fee Income"
          }
        ]
      },
      {
        "heading": "5. 合规接入渠道、非法资金流与 ML 合规筛查",
        "headingEn": "5. Regulated Access, Illicit Flows, and ML Compliance Review",
        "paragraphs": [
          "获取同一底层资产（如 ETH）有三种路径：自托管钱包、持牌交易平台托管账户、以及现货 ETF。香港 SFC 要求在港运营或积极推广的中心化虚拟资产平台持牌，HKEX 于 2024 年 4 月上线比特币与以太坊现货 ETF。托管与牌照改变了资产保管和行为监管要求，但绝不消除加密资产本身的价格波动；香港牌照也不授权机构面向中国内地客户展业（内地由 PBoC 与 CSRC 于 2026 年 2 月重申禁止虚拟货币交易与代币发行融资）。",
          "现货 ETF 免去私钥管理但带来多层成本：例 $10,000 投资、0.5% 年费、买卖各 $10 佣金，首年显性费用 $70（0.7%），另加买卖价差与折溢价。",
          "在合规监测上，Chainalysis 2026 报告估计 2025 年非法地址至少接收 $154bn，其中稳定币占已识别非法流量的 84%（注意：这是非法流量中稳定币的占比，绝不是“所有稳定币交易中有 84% 非法”）。交易平台本质上是金融中介，需承担托管、市场行为监控与反洗钱职责，常采用 ML 模型对交易评分排序供人工复核。若模型标记 100 笔转账中经核实 20 笔可疑、80 笔误报，则 Precision = 20%，且必须检查未被标记的样本才能评估漏报率。"
        ],
        "paragraphsEn": [
          "Investors can access Ether via self-custody, a licensed trading platform, or a spot ETF (launched on HKEX in April 2024 under SFC regulation). Licensing governs custody and conduct—it neither removes price risk nor authorizes serving Chinese Mainland customers (prohibited under the Feb 2026 PBoC/CSRC notice).",
          "Chainalysis estimated at least $154bn received by illicit addresses in 2025, with stablecoins representing 84% of identified illicit volume (not 84% of all stablecoin activity). Platforms act as financial intermediaries using ML to prioritize AML alerts; 20 confirmed out of 100 flagged gives 20% precision, while missed cases require checking unflagged transfers."
        ],
        "formula": {
          "en": "Precision = <span class=\"math-frac\"><span class=\"num\">Confirmed Suspicious</span><span class=\"den\">Total Flagged</span></span> = <span class=\"math-frac\"><span class=\"num\">20</span><span class=\"den\">100</span></span> = 20% &nbsp; | &nbsp; ETF 1Y Cost = <span class=\"math-frac\"><span class=\"num\">10,000 &times; 0.5% + 10 + 10</span><span class=\"den\">10,000</span></span> = 0.7%",
          "zh": "合规筛查精确率（仅衡量误报负担，不反映漏报）｜现货 ETF 年度显性费用占比示例"
        },
        "slideStart": 45,
        "slideEnd": 50,
        "slidePins": [
          {
            "p": 46,
            "lbl": "Slide 46 · HKSAR Spot ETFs"
          },
          {
            "p": 48,
            "lbl": "Slide 48 · Illicit Flows"
          },
          {
            "p": 52,
            "lbl": "Slide 52 · ML AML 20% Precision"
          }
        ],
        "takeawaysEn": [
          "Stablecoins represent 84% of identified illicit crypto volume (≥$154bn), NOT 84% of all stablecoin activity—always check the denominator.",
          "ML AML screening with 20% precision still requires human investigator capacity to triage false positives."
        ],
        "zhSummary": "稳定币占已识别非法流量的 84%（并非稳定币总流量的 84%，务必核查分母）；20% 精确率的 ML 反洗钱告警仍需人工合规复核。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec07-w6",
            "badge": "Slide 43 & 52 · Worked Calc",
            "title": "Exchange Contribution & AML Precision"
          }
        ]
      },
      {
        "heading": "6. 市场下行传导与非对称回本数学",
        "headingEn": "6. Crypto Downturn Transmission and Loss Asymmetry",
        "paragraphs": [
          "课件展示了 2025 Q4 至 2026 Q3 加密总市值连续三季下跌（−23.7%、−20.4%、−12.6%）后反弹 +39.6%（2026 年 10 月 20 日快照约 BTC $82,000、ETH $2,410）。大幅下跌后同等比例反弹无法回本：从 $100 跌 50% 再涨 50% 仅剩 $75（仍亏 25%），跌 50% 需要上涨 100% 才能回本。",
          "在压力情景下，比特币财库公司可能触发负反馈循环：现金需求叠加融资困难 → 被迫卖出 BTC → 流动性稀薄推低币价与股价溢价 → 融资更难。但课件强调“无自动触发器”：股价下跌本身并不自动强制卖币，真正决定是否抛售的是债务到期集中度、抵押条款、现金储备与管理层选择。"
        ],
        "paragraphsEn": [
          "Total crypto market cap fell three straight quarters (−23.7%, −20.4%, −12.6%) before a +39.6% rebound in 2026 Q3. Losses are asymmetric: $100 falling 50% then rising 50% ends at $75; recovering a 50% loss requires a 100% gain.",
          "Under stress, treasury companies face a potential selling loop amplified by clustered maturities, low cash, and thin markets—but falling share prices alone do not automatically force BTC sales."
        ],
        "table": {
          "headers": [
            "Participant",
            "Impact of a Crypto Price Decline"
          ],
          "rows": [
            [
              "Bitcoin miner",
              "同等 BTC 产出对应的美元收入下降，但电费与硬件成本刚性存在"
            ],
            [
              "Bitcoin treasury company",
              "资产市值缩水、股价相对 NAV 溢价收窄，但债务与优先股现金义务仍在"
            ],
            [
              "ETH staker",
              "ETH 数量增加仍可能录得美元亏损；质押不是价格保险"
            ],
            [
              "Trading platform",
              "收入取决于成交量与费率；剧烈抛售短期内反而可能推高成交量"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Participant",
            "Impact of a Crypto Price Decline"
          ],
          "rows": [
            [
              "Bitcoin miner",
              "同等 BTC 产出对应的美元收入下降，但电费与硬件成本刚性存在"
            ],
            [
              "Bitcoin treasury company",
              "资产市值缩水、股价相对 NAV 溢价收窄，但债务与优先股现金义务仍在"
            ],
            [
              "ETH staker",
              "ETH 数量增加仍可能录得美元亏损；质押不是价格保险"
            ],
            [
              "Trading platform",
              "收入取决于成交量与费率；剧烈抛售短期内反而可能推高成交量"
            ]
          ]
        },
        "slideStart": 51,
        "slideEnd": 54,
        "slidePins": [
          {
            "p": 53,
            "lbl": "Slide 53 · Downturn & Loss Asymmetry"
          }
        ],
        "takeawaysEn": [
          "Loss asymmetry: a −50% drawdown requires +100% gain just to break even; crypto downturns transmit simultaneously across exchanges, miners, treasury stocks, and DeFi vaults."
        ],
        "zhSummary": "亏损不对称性：跌 50% 需要涨 100% 才能回本；加密熊市会同时向交易所、矿企、财库股与 DeFi 借贷仓位传导。"
      }
    ],
    "examTraps": [
      "Bitcoin 减半由区块高度（每 210,000 块）触发，而非固定日历日期；若补贴占 80%、手续费占 20%，减半使总收入下降 40% 而非 50%。",
      "购买比特币财库公司（如 MSTR）股票不拥有提取公司 BTC 的权利；且股价溢价收窄可令股东在币价持平时大幅亏损（50% 溢价归零即亏 33.3%）。",
      "智能合约代码正确执行 ≠ 商业结果正确：若 Oracle 输入错误交货数据，合约仍会自动错误放款，且链上不可逆。",
      "ETH 质押收益以 ETH 计价：持有更多 ETH 不保证美元正收益（+4% ETH 与 −20% 币价合计 −16.8% 美元回报）。",
      "NFT 链上所有权不自动附带现实世界版权；ICO 标签不自动确立股权或现金流权利。",
      "AMM 浅池交易滑点远高于深池；LP 赚取的交易手续费不等于总投资利润（未计池内资产市值变动）。",
      "Chainalysis 84% 陷阱：84% 是“已识别非法加密流量中稳定币的占比”，绝不是“全部稳定币交易中有 84% 非法”或“稳定币占全市场成交量的 84%”。",
      "ML 合规模型 Precision = 20% 无法告诉你漏掉了多少真实可疑交易，评估漏报必须核查未标记样本。",
      "跌幅与涨幅非对称：亏损 50% 后反弹 50% 仅剩 75%，必须上涨 100% 才能回本。"
    ],
    "nextBridge": "Class 7 拆解了 Bitcoin、Ethereum 与交易基础设施；Class 8 将进一步进入链上金融协议与现实资产映射——系统评估 DeFi 借贷（Sky、Aave）、NFT 三层权利结构与 RWA 代币化（黄金、货币基金与香港数字绿色债券）。",
    "classroomContext": [
      "（课堂说明性视角）讲师将比特币比作不产生现金流的“数字黄金”，指出投资者配置逻辑之一是对冲法币 M2 扩张，但也提醒许多用户丢失私钥导致实际流通量低于 2,100 万。",
      "（课堂说明性视角）讲师结合 2017–2018 年 ICO 乱象提醒“如果你看不懂收益从哪来，你就是收益来源”，强调区分真实协议收入与代币补贴。"
    ],
    "pdfPath": "resources/slides/Lec07_Bitcoin_and_Ethereum.pdf",
    "totalSlides": 54
  },
  {
    "id": "lec08",
    "classNum": 8,
    "block": "Block 2",
    "priority": true,
    "titleEn": "DeFi, NFTs & Real-World Assets (RWA)",
    "titleZh": "去中心化金融、NFT 与现实世界资产代币化",
    "slidesRef": "Lec08 · 54 slides",
    "lectureQuestion": "当交易、借贷与现实资产（黄金、货币基金、政府绿债）搬上区块链后，代币究竟改变了哪一层（记录与结算），又绝不能替代哪一层（法律权利、托管验证与二级市场流动性）？",
    "lectureQuestionEn": "When trading, lending, and real-world assets move onto blockchains, which layer does tokenization actually change (recordkeeping and settlement), and which layers remain indispensable (legal claims, custody verification, and market liquidity)?",
    "knowledgeChain": [
      "DeFi swap mechanics & TVL double-counting trap",
      "NFT 3-layer stack (token, metadata, legal/platform rights)",
      "RWA attachment structures & cases (PAXG, ChinaAMC, HSBC Orion)",
      "DeFi lending redesigns: Sky (MakerDAO) & Aave",
      "Health Factor, partial liquidation & utilization-rate math",
      "Cross-chain lock-and-mint bridges & claim verification"
    ],
    "sections": [
      {
        "heading": "1. DeFi 运作逻辑、TVL 指标边界与三大核心风险",
        "headingEn": "1. DeFi Mechanics, TVL Boundaries, and Core Risks",
        "paragraphs": [
          "DeFi（Decentralized Finance）在公链上运行金融服务，允许钱包持有人在不经银行或中心化交易所的前提下直接兑换代币、抵押加密资产借入稳定币，并在兼容协议间共享同一资产与公开账本。",
          "Total Value Locked（TVL）衡量锁定在协议智能合约中的资产总值，可用于观察协议规模与回撤，但它绝不是协议股权、收入、活跃用户数或市场流动性。由于抵押借贷可跨协议循环存入，TVL 极易重复计算：例如用户在 Protocol A 锁定 $100 抵押品借出 $60 新稳定币，再存入 Protocol B，合并上报 TVL 为 $160，而用户原始外部资本仅 $100。",
          "评估任何 DeFi 协议须回答三个问题：① 交易能否安全执行（合约漏洞、拥堵延迟、审计与权限）；② 抵押品能否及时清算（暴跌与杠杆踩踏、价格预言机、买方深度、收益是否依赖补贴）；③ 谁能修改规则（治理投票集中度与紧急权限）。"
        ],
        "paragraphsEn": [
          "DeFi runs swaps and collateralized borrowing directly from blockchain wallets on public ledgers. Total Value Locked (TVL) tracks assets inside protocol contracts—it is not equity, revenue, user activity, or liquidity, and can double-count recycled capital ($100 collateral in A + $60 borrowed and deposited in B = $160 TVL from $100 outside capital).",
          "Key DeFi risks center on safe execution (exploits, congestion), timely liquidation (price drops, oracle failures, thin buyers), and governance control over parameters and treasuries."
        ],
        "slideStart": 2,
        "slideEnd": 12,
        "slidePins": [
          {
            "p": 6,
            "lbl": "Slide 6 · DeFi Risks"
          },
          {
            "p": 10,
            "lbl": "Slide 10 · TVL Double-Count"
          },
          {
            "p": 26,
            "lbl": "Slide 26 · TVL MCQ"
          }
        ],
        "takeawaysEn": [
          "Stacked/re-deposited collateral inflates reported Combined TVL ($100 deposited in A → $60 borrowed & deposited in B = $160 TVL from only $100 outside capital).",
          "Three core DeFi risks: smart-contract/oracle bugs, collateral/liquidation spirals, and governance/admin-key centralization."
        ],
        "zhSummary": "嵌套抵押借出再存入会虚增合并 TVL（100 美元外部资本可叠加出 160 美元 TVL）；DeFi 三大核心风险是合约/预言机漏洞、抵押清算螺旋与治理中心化。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec08-q2",
            "badge": "Slide 26 · MCQ",
            "title": "TVL and New Capital"
          }
        ]
      },
      {
        "heading": "2. NFT 的三层结构与持有者权利边界",
        "headingEn": "2. NFT Three-Layer Stack and Holder Rights",
        "paragraphs": [
          "2021 年数字藏品热潮在 2022–2023 年大幅回调，2024–2026 年的探索转向会员权益、票务、游戏、身份凭证与资产挂钩权益。理解任何 NFT 必须拆解三层结构：Token 层记录地址与转移历史，Metadata/Media 层指向外部图像或票据链接，Legal/Platform Rights 层才决定版权许可、入场权或兑付条款。",
          "核心原则：代币只标识一项主张（claim），发行方或生态系统才赋予其经济价值；拥有 NFT 并不自动获得版权或底层资产所有权（例如 The Sandbox LAND NFT 授予发布或出租虚拟空间的权利，但租户开发的游戏版权仍归创作者）。此外，挂牌价不等于可成交价，流动性取决于真实买盘与可执行报价。"
        ],
        "paragraphsEn": [
          "After the 2021 boom and 2022–23 correction, 2024–26 NFT experiments focus on ticketing, membership, gaming, identity, and asset-linked claims. Every NFT connects three layers: on-chain token ownership, off-chain metadata/media links, and legal or platform rights.",
          "Owning the token does not grant copyright or underlying title automatically (e.g., The Sandbox LAND NFT gives plot usage/rental rights while game copyright stays with creators). Value depends on issuer delivery and executable buyer bids."
        ],
        "table": {
          "headers": [
            "NFT Layer",
            "What Is Recorded",
            "What Can Fail"
          ],
          "rows": [
            [
              "Token",
              "持有人地址与链上转移历史",
              "私钥被盗、合约缺陷或转账受限"
            ],
            [
              "Metadata & Media",
              "指向图片、视频、票据或游戏道具的链接",
              "存储链接失效或元数据被篡改"
            ],
            [
              "Legal / Platform Rights",
              "版权许可、入场资格、权益或赎回条款",
              "合同含糊或发行平台拒绝履约"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "NFT Layer",
            "What Is Recorded",
            "What Can Fail"
          ],
          "rows": [
            [
              "Token",
              "持有人地址与链上转移历史",
              "私钥被盗、合约缺陷或转账受限"
            ],
            [
              "Metadata & Media",
              "指向图片、视频、票据或游戏道具的链接",
              "存储链接失效或元数据被篡改"
            ],
            [
              "Legal / Platform Rights",
              "版权许可、入场资格、权益或赎回条款",
              "合同含糊或发行平台拒绝履约"
            ]
          ]
        },
        "slideStart": 13,
        "slideEnd": 18,
        "slidePins": [
          {
            "p": 14,
            "lbl": "Slide 14 · NFT 3 Layers"
          },
          {
            "p": 16,
            "lbl": "Slide 16 · Holder Rights"
          }
        ],
        "takeawaysEn": [
          "NFTs separate three independent layers: (1) on-chain token ownership, (2) off-chain metadata/media persistence, and (3) legal IP/copyright license—verifying token ownership proves neither media access nor commercial rights."
        ],
        "zhSummary": "NFT 三权分离：链上代币所有权、链下媒体持久访问权、商业版权许可彼此独立，拥有代币不等于拥有版权或永久图片访问权。",
        "linkedQuestions": [
          {
            "kind": "examA",
            "id": "examA-A10",
            "badge": "Exam A · A10",
            "title": "NFT Rights Separation"
          }
        ]
      },
      {
        "heading": "3. RWA 代币化：三种挂钩结构与香港/国际实务案例",
        "headingEn": "3. RWA Tokenization: Structures and Real-World Cases",
        "paragraphs": [
          "代币化现实资产（RWA）用链上代币记录对现实资产的权利，但其现金流与违约风险仍由底层资产与法律合同决定。例如一张 $1,000、5% 票息的一年期债券，代币化前后发行人承诺的 $50 利息与 $1,000 本金完全不变，发行人依然可能违约。将代币与现实资产挂钩有三种法律结构：① Direct ownership（官方登记册或受认可托管行记录，链上转移须与登记一致）；② Company or trust ownership（实体持有资产，投资者持有实体债权/份额）；③ Price-linked contract（对手方承诺按参考价支付，不转移资产所有权）。",
          "三大代表案例精准揭示“可转让 ≠ 流动性、链上登记 ≠ 线下审计”：",
          "• Paxos PAXG（代币化黄金）：每枚代表伦敦金库中 1 盎司分配黄金，支持小额持有与零保管费（收铸造/赎回费），每月发布鉴证报告；但换取实物金条需另行满足资格、最低额与交割流程。若无独立审计，不可篡改的仓库代币依然无法阻止同一批货物被重复质押。",
          "• ChinaAMC 香港数字货币市场基金（HKD/USD）：2026 年 10 月 26 日起 Class F 代币化份额在 PantherTrade 实现 24/7 二级市场交易。但代币化不改变底层短债/存款生息方式，更关键的是 24/7 二级交易 ≠ 24/7 按 NAV 赎回——周末若参考 NAV 为 HK$100 而二级买价为 HK$99.80，卖出 1,000 份得 HK$99,800，较 NAV 折价 HK$200（20 bp，未计费用）。",
          "• HSBC Orion 与香港特区政府数字绿色债券：2023 年首期 HK$0.8bn（Goldman Sachs GS DAP，T+1）、2024 年 HK$6bn、2025 年 HK$10bn（HSBC Orion，涵盖 HKD/RMB/USD/EUR，HKD 与 RMB 档提供 e-HKD 与 e-CNY 的 DvP 结算选项）。以 2023 年 4.05% 票息计，HK$1m 面值年息 HK$40,500、本息 HK$1,040,500——还款责任方是香港特区政府，HSBC 仅提供平台，且“绿色”指资金用途而非赋予债券持有人绿色项目所有权。",
          "在政策层面，HKMA 于 2024 年 8 月启动 Project Ensemble 沙盒并于 2025 年 11 月进入 EnsembleTX 真实价值试点；中国证监会（CSRC）于 2026 年 2 月发布公告 [2026] No. 1，规定以中国境内资产支持的境外资产支持证券型代币须由境内控制主体向 CSRC 备案。"
        ],
        "paragraphsEn": [
          "RWA tokenization changes ownership recordkeeping and settlement, not promised cash flows or issuer default risk. Tokens attach to real assets via direct registry ownership, a company/trust claim, or a price-linked contract.",
          "Key cases: (1) Paxos PAXG (1 fine troy oz London vault gold; creation/redemption fees, no storage fee; physical redemption is separate; on-chain immutability cannot replace off-chain warehouse audits). (2) ChinaAMC HKD/USD Digital MMFs (24/7 PantherTrade secondary trading began 26 Oct 2026; 24/7 trading is not 24/7 redemption at NAV—selling 1,000 shares at HK$99.80 vs. HK$100 NAV loses HK$200 or 20 bp). (3) HKSAR Digital Green Bonds (HK$0.8bn in 2023 on GS DAP, HK$6bn in 2024, HK$10bn in 2025 on HSBC Orion with e-HKD/e-CNY DvP; HKSAR Government owes coupon/principal, not HSBC, and holders do not own the green projects).",
          "Regulatory milestones include HKMA’s Project Ensemble (Aug 2024) / EnsembleTX (Nov 2025) and CSRC Announcement [2026] No. 1 (Feb 2026) requiring domestic filing for offshore asset-backed security tokens backed by China assets."
        ],
        "callout": "24/7 可转账（transferability）≠ 市场流动性（exit liquidity）：拆分更多份额或换一条链都无法解决流动性短缺，唯有引入有资金的买方与报价做市商才能改善退出。",
        "slideStart": 19,
        "slideEnd": 33,
        "slidePins": [
          {
            "p": 20,
            "lbl": "Slide 20 · Paxos Gold MCQ"
          },
          {
            "p": 24,
            "lbl": "Slide 24 · ChinaAMC MMF"
          },
          {
            "p": 27,
            "lbl": "Slide 27 · 24/7 Liquidity MCQ"
          },
          {
            "p": 31,
            "lbl": "Slide 31 · Green Bond SA"
          }
        ],
        "takeawaysEn": [
          "Off-chain custody, legal enforceability, and independent audits still govern RWA backing (Paxos PAXG gold vault)—a token cannot verify a warehouse.",
          "Tokenized MMF yield comes from underlying deposits/T-bills net of fees (NOT token transfer volume); 24/7 technical transferability does NOT guarantee weekend exit liquidity at NAV."
        ],
        "zhSummary": "RWA 代币无法验证链下仓库（仍靠托管、法律与审计）；代币化货基收益来自底层资产而非转账次数；7×24 可转账不等于周末能按净值无折价变现。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec08-q1",
            "badge": "Slide 20 · MCQ",
            "title": "Can a Token Verify the Warehouse?"
          },
          {
            "kind": "inclass",
            "id": "ic-lec08-q3",
            "badge": "Slide 27 · MCQ",
            "title": "Transferability and Market Liquidity"
          },
          {
            "kind": "inclass",
            "id": "ic-lec08-sa1",
            "badge": "Slide 31 · Short Answer",
            "title": "Evaluating a Tokenized Green Bond"
          },
          {
            "kind": "examA",
            "id": "examA-A9",
            "badge": "Exam A · A9",
            "title": "Source of Return in Tokenized MMF"
          },
          {
            "kind": "examB",
            "id": "examB-A10",
            "badge": "Exam B · A10",
            "title": "ChinaAMC Tokenized MMF Income"
          },
          {
            "kind": "examB",
            "id": "examB-A11",
            "badge": "Exam B · A11",
            "title": "Tokenized Fund Weekend Sale & Discount"
          },
          {
            "kind": "examB",
            "id": "examB-A12",
            "badge": "Exam B · A12",
            "title": "Verifying Vaulted Gold Token Backing"
          }
        ]
      },
      {
        "heading": "4. DeFi 借贷案例一：Sky（原 MakerDAO）与收益溯源",
        "headingEn": "4. DeFi Lending Case 1: Sky (Formerly MakerDAO) and Yield Tracing",
        "paragraphs": [
          "MakerDAO 于 2024 年重塑为 Sky 生态：USDS 作为交易代币，sUSDS 作为可变储蓄凭证，Sky Agent Network 将协议资金配置到获批的链上与链下策略，SKY 治理决定利率、代理与限额。Sky Savings Rate 分配的是有风险的协议净收益，而非银行保本存款利率——分析时必须剥离真实赚取收入与拉新补贴。",
          "收益核算算例：若协议年赚储备收益 $6m、借款人费用 $4m、运营支出 $2m，储蓄余额 $200m，则可分配净收入 $8m，无补贴可持续储蓄收益率 = 8 / 200 = 4%；若对外承诺 5%（需 $10m），多出的 $2m 必须来自额外收益、动用储备或补贴。",
          "传统超额抵押金库（Vault）机制依然关键：若金库以 $150 抵押品借 $100 债务，清算门槛为抵押率 125%，当抵押品跌 20% 至 $120 时，抵押率降至 120% < 125%，即便抵押品仍高于债务，金库也已触发清算资格。此外，DAO 采用代币加权投票（1 名持有 60 票的大户可胜过 40 名各持 1 票的散户），存款/储蓄凭证本身不自动附带治理投票权或法定股权。"
        ],
        "paragraphsEn": [
          "MakerDAO rebranded as Sky in 2024 (USDS transaction token, sUSDS savings claim, Sky Agent Network deploying capital into approved on- and off-chain strategies, SKY governance). The Sky Savings Rate allocates risky protocol income—not a bank-guaranteed deposit rate.",
          "Yield math: $6m reserve earnings + $4m borrower fees − $2m expenses = $8m distributable on $200m savings = 4% yield; paying 5% ($10m) requires $2m from extra earnings, reserves, or subsidies. In legacy vaults ($150 collateral / $100 debt, 125% threshold), a 20% collateral drop to $120 (120%) triggers liquidation even while collateral still exceeds debt. Token-weighted DAO voting allows one 60-unit holder to outvote 40 one-unit holders."
        ],
        "formula": {
          "en": "Sustainable Savings Yield = <span class=\"math-frac\"><span class=\"num\">Reserve Earnings + Borrower Fees &minus; Expenses</span><span class=\"den\">Savings Balances</span></span> = <span class=\"math-frac\"><span class=\"num\">6 + 4 &minus; 2</span><span class=\"den\">200</span></span> = 4%",
          "zh": "协议无补贴可持续储蓄收益率：高于该水平的派息必须由储备或补贴填补"
        },
        "slideStart": 34,
        "slideEnd": 41,
        "slidePins": [
          {
            "p": 39,
            "lbl": "Slide 39 · Sky Yield"
          },
          {
            "p": 41,
            "lbl": "Slide 41 · Liquidation Ratio"
          }
        ],
        "takeawaysEn": [
          "Trace sustainable yield to real borrower/RWA cash flows (Sky stability fees + T-bills), not inflationary token emissions.",
          "Over-collateralized vaults trigger liquidation ABOVE 100% collateralization (e.g. 125%–150%) to buffer price gaps and auction slippage."
        ],
        "zhSummary": "可持续收益必须溯源到底层借款利息或国债现金流（如 Sky）；超额抵押金库在抵押率高于 100% 时即触发清算，以缓冲价格跳空与拍卖滑点。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec08-w1",
            "badge": "Slide 39 & 41 · Worked Calc",
            "title": "Sky Savings Yield & Liquidation Ratio"
          }
        ]
      },
      {
        "heading": "5. DeFi 借贷案例二：Aave 健康因子、清算与资金利用率",
        "headingEn": "5. DeFi Lending Case 2: Aave Health Factor, Liquidation, and Utilization",
        "paragraphs": [
          "以 Alice 持有 10 ETH（单价 $3,000，总值 $30,000）且需要 15,000 USDC 为例：直接卖掉 5 ETH 可零债务拿到 15,000 USDC，但失去一半 ETH 上行敞口；在 Aave 质押全部 10 ETH 借入 15,000 USDC 则保留全部 10 ETH 敞口、初始净资产同为 $30,000，但引入了利息支出与清算风险。",
          "Aave 用两个独立参数控制风险：Maximum LTV（例 60%，决定最多借 $18,000）与 Liquidation Threshold（例 80%，决定健康因子 HF）。当 ETH 跌至 $2,000 时，LTV 升至 75%（不可新增借款），但 HF = 20,000 × 80% / 15,000 = 1.067 > 1（尚未清算）；当 ETH 跌至 $1,800 时，HF = 18,000 × 80% / 15,000 = 0.96 < 1，触发清算。",
          "清算人按规则代偿部分债务并获得抵押品折扣奖励（5% bonus）：若清算人替 Alice 偿还 6,000 USDC，可取走 6,000 × 1.05 / 1,800 = 3.5 ETH；Alice 剩余 6.5 ETH（值 $11,700）与 9,000 USDC 债务，抵押权益从 $3,000 降至 $2,700（$300 差额即清算奖金），新 HF 回升至 6.5 × 1,800 × 80% / 9,000 = 1.04。",
          "存款端利率则由资金利用率（Utilization rate）与协议储备系数（Reserve factor）共同决定：若池内共存入 1m USDC、借出 600k（利用率 60%），借款利率 5%、储备系数 10%，则借款人付息 30,000、金库留存 3,000，存款人实际年化收益率仅 (30,000 − 3,000) / 1,000,000 = 2.7%，其余 400k 留作提现流动性。若 $100m 存款已借出 $90m，存款人立即申请提取 $30m 时，即使全部贷款安全可回收，当下也仅能提取池内可用的 $10m。"
        ],
        "paragraphsEn": [
          "Borrowing 15,000 USDC against 10 ETH ($30,000) keeps full ETH exposure versus selling 5 ETH, at the cost of interest and liquidation risk. With 60% max LTV and 80% liquidation threshold, HF = (Collateral × 80%) / Debt: at $3,000 HF = 1.60; at $2,000 HF = 1.067 (no new borrowing, no liquidation); at $1,800 HF = 0.96 < 1 (liquidatable).",
          "A liquidator repaying 6,000 USDC with a 5% bonus receives (6,000 × 1.05) / 1,800 = 3.5 ETH, leaving Alice 6.5 ETH, 9,000 debt, $2,700 equity ($300 bonus cost), and restored HF = 1.04.",
          "On the supply side, 60% utilization at a 5% borrow rate and 10% reserve factor yields 2.7% to suppliers. If $90m of $100m deposits is lent out, only $10m is immediately withdrawable even if all loans are fully recoverable."
        ],
        "formula": {
          "en": "HF = <span class=\"math-frac\"><span class=\"num\">Collateral &times; Liq. Threshold</span><span class=\"den\">Debt</span></span> &nbsp; | &nbsp; Supplier Rate = Borrow Rate &times; Utilization &times; (1 &minus; Reserve Factor)",
          "zh": "Aave 健康因子（HF < 1 触发清算）｜存款利率 = 借款利率 × 利用率 × (1 − 储备系数)（例：5% × 60% × 90% = 2.7%）"
        },
        "table": {
          "headers": [
            "ETH Price ($)",
            "Collateral ($)",
            "Debt (USDC)",
            "LTV",
            "Health Factor (80% LT)",
            "Status"
          ],
          "rows": [
            [
              "3,000",
              "30,000",
              "15,000",
              "50%",
              "1.60",
              "安全（未达 60% 借款上限）"
            ],
            [
              "2,000",
              "20,000",
              "15,000",
              "75%",
              "1.067",
              "超 60% 不可增借，但 HF > 1 不清算"
            ],
            [
              "1,800",
              "18,000",
              "15,000",
              "83.3%",
              "0.96",
              "HF < 1，触发部分清算"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "ETH Price ($)",
            "Collateral ($)",
            "Debt (USDC)",
            "LTV",
            "Health Factor (80% LT)",
            "Status"
          ],
          "rows": [
            [
              "3,000",
              "30,000",
              "15,000",
              "50%",
              "1.60",
              "安全"
            ],
            [
              "2,000",
              "20,000",
              "15,000",
              "75%",
              "1.067",
              "超 60% 不可增借，但 HF > 1 不清算"
            ],
            [
              "1,800",
              "18,000",
              "15,000",
              "83.3%",
              "0.96",
              "HF < 1，触发部分清算"
            ]
          ]
        },
        "slideStart": 42,
        "slideEnd": 50,
        "slidePins": [
          {
            "p": 44,
            "lbl": "Slide 44 · Collateral & Losses SA"
          },
          {
            "p": 46,
            "lbl": "Slide 46 · Health Factor"
          },
          {
            "p": 49,
            "lbl": "Slide 49 · Pool Liquidity MCQ"
          }
        ],
        "takeawaysEn": [
          "Aave liquidates when Health Factor = (Collateral × LT) / Debt < 1, paying liquidators a bonus (e.g. 5%).",
          "Pool liquidity shortage (Deposits $100m − Borrows $85m = $15m cash vs. $30m withdrawal) is an operational/liquidity delay, NOT an immediate credit default loss."
        ],
        "zhSummary": "Aave 健康因子跌破 1 即触发清算并给清算人奖励；借贷池高利用率导致暂时提不出钱是流动性短缺，不等于底层借款发生信用违约亏损。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec08-sa2",
            "badge": "Slide 44 · Short Answer",
            "title": "Collateral Value and Loan Losses"
          },
          {
            "kind": "inclass",
            "id": "ic-lec08-q4",
            "badge": "Slide 49 · MCQ",
            "title": "Withdrawals from a Lending Pool"
          }
        ]
      },
      {
        "heading": "6. 协议重构启示与跨链桥风险",
        "headingEn": "6. Protocol Redesign Lessons and Cross-Chain Bridges",
        "paragraphs": [
          "两大头部 DeFi 协议的演化共同证明：代码之外，流动性设计、风险限额与治理适配同样决定生死。Rune Christensen 将 MakerDAO 单一超额抵押金库重构为 Sky（引入 USDS、储蓄与链下资产），体现“治理必须适配资产负债表”；Stani Kulechov 将点对点撮合的 ETHLend 重构为资金池模式的 Aave，因为双边撮合无法规模化，体现“新市场需要可扩展的撮合设计”。Aave 还推出由协议治理的稳定币 GHO，但跨多链部署会引入新的预言机、跨链桥与清算监控风险。",
          "跨链桥常采用 Lock-and-mint 机制：在 Ethereum 锁定 5 ETH → 验证后在目标链铸造 5 个映射凭证 → 返回时销毁映射凭证并解锁原链 5 ETH。关键风险在于：若原链合约中锁定的 5 ETH 被盗，目标链钱包虽仍显示余额，但该映射代币已失去底层资产支撑。"
        ],
        "paragraphsEn": [
          "Both flagship DeFi protocols succeeded by redesigning their mechanisms: MakerDAO evolved into Sky (adapting governance to a broader balance sheet) and ETHLend rebuilt as Aave (replacing unscalable P2P matching with pooled liquidity).",
          "In a lock-and-mint bridge, 5 ETH locked on Ethereum backs 5 minted claim tokens on the destination chain. If the locked ETH is stolen, the bridged claim loses its backing even though the destination wallet still displays a balance."
        ],
        "slideStart": 51,
        "slideEnd": 54,
        "slidePins": [
          {
            "p": 52,
            "lbl": "Slide 52 · Cross-Chain Bridges"
          }
        ],
        "takeawaysEn": [
          "Lock-and-mint cross-chain bridges concentrate wrapped-asset backing in one bridge contract/multisig—compromising the bridge makes wrapped tokens on the destination chain unbacked."
        ],
        "zhSummary": "锁定-铸造跨链桥将全部底层资产集中于桥合约或多签，一旦桥被攻破，目标链上的封装代币即失去支撑。"
      }
    ],
    "examTraps": [
      "TVL 重复计算陷阱：在 A 锁 $100 借 $60 存入 B，TVL 为 $160 但原始外部资本仅 $100；TVL 不是收入、股权或市场流动性。",
      "NFT 三层分离：拥有链上 token 不等于拥有版权或底层实物所有权；元数据链接失效也会破坏使用价值。",
      "RWA 仓库/托管风险：区块链不可篡改无法自动核验线下仓库货物是否被重复质押，仍须独立审计与法律确权。",
      "24/7 二级市场交易 ≠ 24/7 按 NAV 赎回：周末在 PantherTrade 卖出代币化货币基金按市场买价成交，可能低于参考 NAV。",
      "香港数字绿债的偿付主体是香港特区政府，HSBC Orion 仅是发行结算平台；债券持有人不拥有所资助的绿色项目。",
      "清算可以在仍处于超额抵押时触发：125% 门槛下抵押率跌至 120% 即触发清算；Aave 中 LTV 超过 60% 但 HF > 1 时仅停止新增借款、尚未清算。",
      "5% 借款利率给存款人仅 2.7%：必须同时乘以资金利用率（60%）与（1 − 储备系数 10%）。",
      "流动性错配 ≠ 信用损失：$100m 存款借出 $90m 时，即时申请提取 $30m 仅能拿回 $10m，这证明的是池内流动性不足，不证明存在 $20m 坏账。",
      "跨链桥映射代币依赖原链托管与验证安全：原链锁定资产被盗后，目标链余额虽在却失去兑付支撑。"
    ],
    "nextBridge": "Class 8 反复出现了 USDC、USDS、GHO 等作为交易与借贷媒介的稳定币；Class 9 将全面剖析稳定币的四大端到端职能、商业盈利与脱锚风险，并与央行数字货币（CBDC / e-CNY）的制度边界进行系统对比。",
    "classroomContext": [
      "（课堂说明性类比）讲师用“内地投资者无香港本地收入，抵押内地资产以获取香港链上凭证”类比跨链桥的锁定与铸造逻辑，强调两端验证机构可信度的重要性。",
      "（课堂说明性洞察）讲师提醒“去中心化金融往往并不完全去中心化”，因为协议参数由治理代币大户决定，但其约束在于若做出损害用户的决策，大户手中代币市值也会同步暴跌。"
    ],
    "pdfPath": "resources/slides/Lec08_DeFi_NFT_and_RWA.pdf",
    "totalSlides": 54
  },
  {
    "id": "lec09",
    "classNum": 9,
    "block": "Block 2",
    "priority": true,
    "titleEn": "Stablecoins & Central Bank Digital Currencies (CBDCs)",
    "titleZh": "稳定币与央行数字货币（CBDC）",
    "slidesRef": "Lec09 · 54 slides",
    "lectureQuestion": "稳定币维持 1 美元锚定依赖哪四个端到端环节？为什么储备型稳定币高度受利率、分发成本与赎回通道制约，而 CBDC 又如何改变商业银行资产负债表与货币主权？",
    "lectureQuestionEn": "Which four end-to-end functions sustain a stablecoin’s $1 peg, why do interest rates, distribution costs, and redemption channels drive issuer risk, and how do CBDCs differ in central-bank liability and bank-funding impact?",
    "knowledgeChain": [
      "4-function chain & 3 stablecoin designs",
      "Algorithmic collapse (Terra/LUNA reflexive spiral)",
      "Issuer economics: Circle vs. Tether (reserve income vs. distribution)",
      "Banking, custody & duration risks (SVB, Binance, 10Y bonds)",
      "Regulation & HKSAR dual distribution (GENIUS Act, Anchorpoint, HSBC)",
      "CBDC two-tier model, bank balance-sheet mechanics & e-CNY 2.0"
    ],
    "sections": [
      {
        "heading": "1. 稳定币的承诺、四大端到端职能与三种设计",
        "headingEn": "1. Stablecoin Promise, Four Functions, and Three Designs",
        "paragraphs": [
          "稳定币旨在使链上代币紧贴参考价值（通常为 1 美元），让交易者在两笔链上交易之间无需反复提现回银行账户。但“瞄准 1 美元”绝不等于“银行存款”：确认链上代币到账与收到可用银行美元是两个独立步骤，最终变现仍依赖合规直接赎回（Direct redemption）或二级市场卖出（Market sale）。",
          "检验任何稳定币必须端到端追踪四大职能：① Issue / Redeem（谁铸造并负责兑回现金）；② Hold Backing（储备存放在何处、如何估值与隔离）；③ Transfer / Settle（哪条账本记录权属与何时终局）；④ Govern / Supervise（谁改规则、冻结地址或处理失败）。核心测试：承诺的强度取决于链条中最薄弱的一环。",
          "同时必须区分稳定币与代币化货币基金（如 ChinaAMC）：前者追求 1:1 稳定支付工具且储备收益通常不归持有人，后者是短债投资份额、净值与收益归投资者。"
        ],
        "paragraphsEn": [
          "A stablecoin targets a reference value (typically $1) so users need not return to bank accounts between on-chain trades, but a $1 target does not make a token a bank deposit. Confirming a token transfer is separate from receiving spendable bank funds.",
          "Trace four functions end to end: issue/redeem, hold backing, transfer/settle, and govern/supervise—the promise is only as strong as the weakest link. Unlike a tokenized money-market fund (where portfolio income accrues to investors), stablecoin reserve income need not pass to holders."
        ],
        "table": {
          "headers": [
            "Design Type",
            "Backing Mechanism",
            "Primary Risk",
            "Control"
          ],
          "rows": [
            [
              "Off-chain reserve (USDC, USDT)",
              "现金与短期安全资产（如国库券）",
              "储备损失、久期/流动性错配与赎回延迟",
              "发行方与监管机构"
            ],
            [
              "Crypto-collateral (DAI, LUSD)",
              "链上超额加密抵押品",
              "抵押品价格暴跌与清算延迟",
              "智能合约与治理"
            ],
            [
              "Algorithmic (TerraUSD/LUNA)",
              "供给调节与关联代币套利激励",
              "信心崩塌与死亡螺旋",
              "智能合约与治理"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Design Type",
            "Backing Mechanism",
            "Primary Risk",
            "Control"
          ],
          "rows": [
            [
              "Off-chain reserve (USDC, USDT)",
              "现金与短期安全资产",
              "储备损失、久期/流动性错配与赎回延迟",
              "发行方与监管机构"
            ],
            [
              "Crypto-collateral (DAI, LUSD)",
              "链上超额加密抵押品",
              "抵押品价格暴跌与清算延迟",
              "智能合约与治理"
            ],
            [
              "Algorithmic (TerraUSD/LUNA)",
              "供给调节与关联代币套利激励",
              "信心崩塌与死亡螺旋",
              "智能合约与治理"
            ]
          ]
        },
        "slideStart": 2,
        "slideEnd": 11,
        "slidePins": [
          {
            "p": 4,
            "lbl": "Slide 4 · 4 Functions"
          },
          {
            "p": 8,
            "lbl": "Slide 8 · 3 Designs"
          },
          {
            "p": 28,
            "lbl": "Slide 28 · Full Cost MCQ"
          }
        ],
        "takeawaysEn": [
          "Three designs: fiat-backed (custody/reserve risk), crypto-collateralized (volatility/liquidation risk), and algorithmic (reflexive confidence spiral).",
          "A stablecoin payment is only complete when funds are usable—full cost includes on-ramp, gas, FX spread, and off-ramp fees."
        ],
        "zhSummary": "稳定币分法币储备型、加密超额抵押型与算法型三类；稳定币支付必须算全链路成本（出入金、链上手续费、汇差），直到收款方真正可用才算完成。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec09-q2",
            "badge": "Slide 28 · MCQ",
            "title": "The Full Cost of a Stablecoin Payment"
          }
        ]
      },
      {
        "heading": "2. 算法稳定币的死亡螺旋：Terra/LUNA（2022）",
        "headingEn": "2. Algorithmic Failure: Terra/LUNA Reflexive Spiral",
        "paragraphs": [
          "TerraUSD（UST）试图通过“销毁 1 UST 铸造价值 $1 的 LUNA”维持 1 美元锚定，假设套利者会买入折价 UST 赎回 LUNA 获利从而拉回锚价。但其隐蔽前提是 LUNA 本身必须持续保有市值与流动性。",
          "2022 年 5 月信心动摇时，大量 UST 赎回导致 LUNA 在需求枯竭之际海量增发、价格暴跌，进一步摧毁 UST 赎回价值，形成自我强化的死亡螺旋，并通过共同抵押品、杠杆与借贷关联向外部基金与协议传染。核心教训：一项债权无法靠另一项依赖其自身信心的债权来稳定。"
        ],
        "paragraphsEn": [
          "TerraUSD (UST) relied on burning UST to mint $1 of LUNA, assuming LUNA would retain market value and liquidity. When confidence fell in May 2022, mass redemptions expanded LUNA supply into collapsing demand, triggering a reflexive death spiral that spread via shared collateral and leverage.",
          "Core lesson: a claim cannot be stabilized by another claim whose value depends on confidence in the first."
        ],
        "slideStart": 12,
        "slideEnd": 16,
        "slidePins": [
          {
            "p": 14,
            "lbl": "Slide 14 · Terra/LUNA Spiral"
          }
        ],
        "takeawaysEn": [
          "TerraUSD (UST) relied on reflexive mint/burn with LUNA—once confidence broke, minting LUNA to redeem UST hyperinflated LUNA and collapsed the peg."
        ],
        "zhSummary": "算法稳定币 TerraUSD/LUNA 依赖信心与内生代币套利；信心一旦动摇，增发 LUNA 赎回 UST 立刻引发死亡螺旋。"
      },
      {
        "heading": "3. 商业模式对比：Circle 与 Tether 的储备收益与分发成本",
        "headingEn": "3. Business Model Contrast: Circle vs. Tether",
        "paragraphs": [
          "稳定币市场高度集中于 USDT 与 USDC。两家发行商的核心盈利引擎均为储备资产利息，但分发渠道、信息披露与利益分配结构显著不同：Circle 2025 年 Form 10-K 披露储备收入 $2.637bn、其他收入 $0.110bn，但分发与交易成本高达 $1.662bn（约占储备收入的 63%，主要分给 Coinbase 等合作方）；Tether 2025 年发行规模超 $186bn、集团利润超 $10bn，2026 Q2 报告净营业利润 $1.5bn 与 6 月 30 日 $4.11bn 储备缓冲，并于 2026 年 8 月 13 日宣布 KPMG 2025 年财报审计。",
          "赎回门槛直接影响二级市场定价：Tether 公开的直接赎回最低门槛为 $100,000，手续费取 $1,000 或 0.1% 之较高者（且须核验身份）。小额持有人通常只能通过交易所卖给他人（代币并未退出流通）；若做市商无法快速低成本赎回，市价便会偏离 $1。",
          "商业模式对利率高度敏感：若发行商持 $100m 储备、分发与运营成本共 $2m 且不向持有人付息，4% 利率下获利 $2m，利率降至 2% 时利润即归零（即使流通量丝毫未减）。比较跨境支付成本时也必须算端到端全成本：若稳定币转账 $1 + 换汇 $8 + 赎回 $4 = $13，反而不如银行全包价 $10。"
        ],
        "paragraphsEn": [
          "Both Circle and Tether rely on reserve interest, but differ in distribution and disclosure: Circle’s 2025 Form 10-K reported $2.637bn reserve income and $1.662bn (~63%) distribution/transaction costs (plus $0.110bn other revenue); Tether reported >$186bn issued and >$10bn group profit in 2025 ($1.5bn Q2 2026 net operating profit, $4.11bn reserve buffer at 30 June 2026).",
          "Tether’s direct redemption minimum is $100,000 with a fee of max($1,000, 0.1%). Small holders exit via market sales, which transfer rather than retire tokens. Issuer profit is highly rate-sensitive: on $100m reserves with $2m costs, a yield drop from 4% to 2% erases profit from $2m to $0.",
          "End-to-end payment comparisons must include transfer, FX, and redemption fees ($1 + $8 + $4 = $13 vs. $10 bank quote)."
        ],
        "formula": {
          "en": "Issuer Profit = Reserves &times; Yield &times; (1 &minus; Partner Share) &minus; OpEx &nbsp; | &nbsp; Arb Profit = 1,000 &times; ($1.00 &minus; $0.98) &minus; $5 = $15",
          "zh": "发行商利润受利率与渠道分成双重挤压｜赎回套利算例：以 $0.98 买入 1,000 枚、按 $1 赎回并扣 $5 费用净赚 $15"
        },
        "table": {
          "headers": [
            "Dimension",
            "Tether / USDT",
            "Circle / USDC"
          ],
          "rows": [
            [
              "Distribution",
              "全球钱包、交易所与链上流动性网络",
              "交易所、机构、开发者与支付合作伙伴（如 Circle Mint）"
            ],
            [
              "2025 Reported Scale",
              "发行超 $186bn；集团利润超 $10bn",
              "储备收入 $2.637bn；分发+交易成本 $1.662bn（Form 10-K）"
            ],
            [
              "Disclosure",
              "季度储备鉴证；2026 年 8 月宣布 KPMG 2025 财报审计",
              "上市公司经审计财务报表与储备披露"
            ],
            [
              "Strategic Risk",
              "储备结构、赎回通道、监管与市场信心",
              "利率下行、合作方议价权、流通规模与监管"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Dimension",
            "Tether / USDT",
            "Circle / USDC"
          ],
          "rows": [
            [
              "Distribution",
              "全球钱包、交易所与链上流动性网络",
              "交易所、机构、开发者与支付合作伙伴"
            ],
            [
              "2025 Reported Scale",
              "发行超 $186bn；集团利润超 $10bn",
              "储备收入 $2.637bn；分发+交易成本 $1.662bn（Form 10-K）"
            ],
            [
              "Disclosure",
              "季度储备鉴证；2026 年 8 月宣布 KPMG 2025 财报审计",
              "上市公司经审计财务报表与储备披露"
            ],
            [
              "Strategic Risk",
              "储备结构、赎回通道、监管与市场信心",
              "利率下行、合作方议价权、流通规模与监管"
            ]
          ]
        },
        "slideStart": 17,
        "slideEnd": 27,
        "slidePins": [
          {
            "p": 18,
            "lbl": "Slide 18 · Circle vs Tether"
          },
          {
            "p": 27,
            "lbl": "Slide 27 · Distribution MCQ"
          },
          {
            "p": 30,
            "lbl": "Slide 30 · Rate Sensitivity"
          }
        ],
        "takeawaysEn": [
          "Fiat-backed issuers earn Reserve Base × Yield, making profits highly rate-sensitive; Circle shares substantial distribution fees (Coinbase) while Tether retains higher net margin with broader reserve assets."
        ],
        "zhSummary": "法币稳定币商业模式高度依赖利率（储备规模 × 收益率）；Circle 需支付高额分销分成，利润对降息与分成比例极敏感。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec09-q1",
            "badge": "Slide 27 · MCQ",
            "title": "Reserve Income after Distribution Costs"
          },
          {
            "kind": "inclass",
            "id": "ic-lec09-w1",
            "badge": "Slide 30 · Worked Calc",
            "title": "Reserve Income at Two Interest Rates"
          }
        ]
      },
      {
        "heading": "4. 银行通道风险、托管失窃与储备久期错配",
        "headingEn": "4. Banking Stress, Exchange Custody Risk, and Duration Mismatch",
        "paragraphs": [
          "2023 年 3 月 SVB 危机暴露了链下银行通道的脆弱性：Circle 有 $3.3bn（约占总储备 8%）存放在 SVB，导致 USDC 赎回预期承压。3 月 12 日美国监管机构宣布保护全部 SVB 存款人后，USDC 恢复锚定——但该举措保护的是银行存款人，绝未为 USDC 持有人创设政府存款保险。在课堂 CFO 决策中，手握 1m USDC 须周一支付 $800,000 时，若做市商报 $0.90 可立即到账，须权衡折价卖出、等待赎回或使用短期授信的综合成本。",
          "2026 年 10 月 30 日 Binance 热钱包被盗约 US$6.3bn 则清晰划出了“储备背书”与“交易所托管”的边界：Circle 与 Tether 的储备只背书其代币本身，不保护用户在交易所账户中的资产免遭盗窃。事后 Elliptic 报告被冻结资产几乎全为 USDT 与 USDC——因为中心化发行商可拉黑地址冻结转账（BTC 与原生 ETH 无此发行商冻结权），但“被冻结”不等于“已追回返还”，仍需法律程序。",
          "此外，100% 储备面值覆盖绝不等于无挤兑风险：若发行商将全部储备投入 10 年期国债并承诺按面值即时赎回，利率上升带来的久期损失与集中抛售的流动性折价仍会击穿兑付能力。"
        ],
        "paragraphsEn": [
          "During the March 2023 SVB crisis, Circle held $3.3bn (~8% of USDC reserves) at SVB; the 12 March US depositor backstop restored access to bank funds, but did not create deposit insurance for USDC holders.",
          "Binance’s 30 October 2026 ~US$6.3bn hot-wallet theft highlights that token reserves do not protect exchange accounts. Elliptic noted nearly all frozen funds were USDT/USDC because issuers can blacklist addresses—unlike BTC/native ETH—yet frozen does not mean returned.",
          "Even 100% backing in 10-year government bonds leaves run risk due to duration and liquidation losses under mass redemptions."
        ],
        "slideStart": 28,
        "slideEnd": 35,
        "slidePins": [
          {
            "p": 29,
            "lbl": "Slide 29 · SVB & Duration Risk"
          },
          {
            "p": 31,
            "lbl": "Slide 31 · Arbitrage MCQ"
          },
          {
            "p": 43,
            "lbl": "Slide 43 · 100% Backing MCQ"
          }
        ],
        "takeawaysEn": [
          "100% face-value backing in long-duration bonds STILL faces run risk (mark-to-market losses if rates rise); SVB ($3.3bn USDC cash) showed bank-deposit exposure lacks pass-through deposit insurance.",
          "Secondary-market discounts persist over weekends when primary redemption is restricted to approved institutional clients on banking hours (plus minimums/fees)."
        ],
        "zhSummary": "100% 面值储备若投长期债券仍有久期挤兑风险；受限于银行营业时间、机构准入门槛与赎回费用，二级市场周末折价无法被瞬间套利抹平。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec09-q3",
            "badge": "Slide 31 · MCQ",
            "title": "Redemption Arbitrage"
          },
          {
            "kind": "inclass",
            "id": "ic-lec09-q4",
            "badge": "Slide 43 · MCQ",
            "title": "Is 100% Backing Enough?"
          },
          {
            "kind": "examB",
            "id": "examB-A13",
            "badge": "Exam B · A13",
            "title": "Persistent Weekend Stablecoin Discount"
          },
          {
            "kind": "examB",
            "id": "examB-B4",
            "badge": "Exam B · B4 (10m)",
            "title": "Stablecoin Redemption Overstatement & Backup Isolation"
          }
        ]
      },
      {
        "heading": "5. 监管框架、美债需求与香港稳定币双轨分发",
        "headingEn": "5. Regulatory Frameworks, Treasury Demand, and HKSAR Distribution",
        "paragraphs": [
          "美国于 2025 年 7 月 18 日签署《GENIUS Act》（P.L. 119-27），要求支付型稳定币至少维持 1:1 合格流动储备，并由注册会计师事务所每月审验储备报告。庞大储备转化为显著的短期美债需求：Tether 披露截至 2026 年 3 月 31 日直接及间接美债敞口约 US$141bn，Circle 大部分 USDC 储备存放于政府货币市场基金。",
          "对中国等经济体而言，私人外币稳定币涉及四项政策考量：资本流动监测（绕开传统银行）、消费者保护（误将代币当存款）、货币主权（削弱本币需求、铸币税与货币政策传导）与支付创新。",
          "香港金管局（HKMA）于 2026 年 4 月 10 日批出首批两张稳定币发行人牌照，形成两种典型分发模式：Anchorpoint Financial（发行 HKDAP，依托授权分销商面向机构与专业投资者，由分销商负责开户与 KYC、发行方负责铸造/储备/赎回，托管则独立于储备）；HSBC Hong Kong（依托既有 PayMe 与 HSBC HK App 触达存量银行客户）。跨境人民币零售支付方面，BOCHK 通过 BoC Pay+ 为香港居民提供关联中国银行 e-CNY 钱包的换汇充值，但便利消费不自动等同于广泛的 RMB 储蓄或借贷需求。"
        ],
        "paragraphsEn": [
          "The US GENIUS Act (signed 18 July 2025) mandates at least 1:1 eligible liquid reserves and monthly reserve reports examined by a registered accounting firm. Tether reported ~$141bn direct/indirect T-bill exposure (31 Mar 2026), while Circle holds most reserves in a government money-market fund.",
          "In HKSAR, the first two issuer licences (10 April 2026) contrast partner distribution (Anchorpoint Financial’s HKDAP via authorized distributors) with existing bank-customer distribution (HSBC HK via PayMe and HSBC HK App)."
        ],
        "slideStart": 36,
        "slideEnd": 40,
        "slidePins": [
          {
            "p": 37,
            "lbl": "Slide 37 · GENIUS Act & HKSAR"
          }
        ],
        "takeawaysEn": [
          "U.S. GENIUS Act (Jul 2025) & HKSAR Stablecoin licensing (Anchorpoint HKDAP, HSBC HK) mandate 1:1 high-quality liquid reserves, segregated custody, and par redemption rights."
        ],
        "zhSummary": "美国 GENIUS 法案与香港稳定币发牌制度均要求 1:1 高流动性储备、资产隔离托管与按面值赎回保障。"
      },
      {
        "heading": "6. CBDC 架构、商业银行资产负债表冲击与 e-CNY 2.0",
        "headingEn": "6. CBDC Architecture, Bank Balance Sheets, and e-CNY 2.0",
        "paragraphs": [
          "CBDC（Central Bank Digital Currency）是中央银行的直接数字负债，分为 Retail CBDC（面向居民与企业）与 Wholesale CBDC（面向金融机构间及跨境结算），与私人稳定币存在根本法律属性差异。BIS 2025 调查覆盖 93 家央行，其中 91% 在 2024 年探索零售或批发 CBDC，批发项目进展领先（如包含中国内地与香港参与的 mBridge 于 2024 年进入 MVP 阶段）。多数零售方案采用 Two-tier model（双层运营）：央行发行公共货币，商业银行与支付机构负责钱包分发与客户服务。",
          "若客户将 $10m 商业银行存款转为直接央行负债（零售 CBDC），客户资产负债表表现为存款 −$10m、CBDC +$10m；商业银行资产端央行准备金 −$10m、负债端客户存款 −$10m。关键辨析：转换瞬间银行股东权益（Equity）不变——这是流动性/资金流出（funding outflow），而非即刻 $10m 经营亏损；但若持续流出，银行需寻找替代融资或缩表，因此常设持有上限。",
          "中国 e-CNY 历经 2014 年研究起步与双层现金式试点后，自 2026 年 1 月 1 日迈入“2.0”框架，使银行钱包余额更贴近存款货币属性，进而引发利息、准备金、存款保险与银行资金成本的新评估议题。截至 2025 年 10 月 29 日官方累计数据看似庞大，但评估采用度必须看分母与留存：一次性注册补贴令注册钱包翻倍，若月活与复购不变，并不能证明支付使用扩大。此外，即使央行绝对偿付无虞，若商业银行钱包 App 宕机，用户仍面临严重的运营可用性风险。"
        ],
        "paragraphsEn": [
          "A CBDC is a direct digital liability of the central bank (retail or wholesale). In the BIS 2025 survey of 93 central banks, 91% were exploring CBDCs in 2024, led by wholesale projects such as mBridge (MVP in 2024). Two-tier distribution keeps commercial banks and payment firms as customer-facing operators.",
          "Converting $10m of bank deposits into a direct retail CBDC shrinks both commercial-bank reserves and deposit liabilities by $10m, leaving bank equity unchanged at conversion—a funding outflow, not an immediate $10m loss.",
          "China’s e-CNY shifted on 1 Jan 2026 toward a “2.0” treatment linking bank-wallet balances more closely to deposit money. Official cumulative figures (29 Oct 2025) are large, yet adoption must be judged on repeat use, active balances, and system-level value rather than raw wallet counts."
        ],
        "table": {
          "headers": [
            "Official e-CNY Cumulative Measure (29 Oct 2025)",
            "Reported Scale",
            "What It Does NOT Reveal"
          ],
          "rows": [
            [
              "Transactions",
              "3.32 billion",
              "月活跃用户数或复购分布"
            ],
            [
              "Value",
              "RMB 14.2 trillion",
              "平均钱包余额或占全社会支付总量的比重"
            ],
            [
              "Personal wallets",
              "225 million",
              "实际活跃、有余额或作为主账户的钱包比例"
            ],
            [
              "Pilot coverage",
              "26 localities / 17 provincial regions",
              "商户接受深度或对微信/支付宝的替代程度"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Official e-CNY Cumulative Measure (29 Oct 2025)",
            "Reported Scale",
            "What It Does NOT Reveal"
          ],
          "rows": [
            [
              "Transactions",
              "3.32 billion",
              "月活跃用户数或复购分布"
            ],
            [
              "Value",
              "RMB 14.2 trillion",
              "平均钱包余额或占全社会支付总量的比重"
            ],
            [
              "Personal wallets",
              "225 million",
              "实际活跃、有余额或作为主账户的钱包比例"
            ],
            [
              "Pilot coverage",
              "26 localities / 17 provincial regions",
              "商户接受深度或对微信/支付宝的替代程度"
            ]
          ]
        },
        "slideStart": 41,
        "slideEnd": 54,
        "slidePins": [
          {
            "p": 41,
            "lbl": "Slide 41 · BIS 93 CBs"
          },
          {
            "p": 45,
            "lbl": "Slide 45 · Bank Balance Sheet"
          },
          {
            "p": 47,
            "lbl": "Slide 47 · Wallet Outage SA"
          },
          {
            "p": 49,
            "lbl": "Slide 49 · e-CNY Adoption SA"
          }
        ],
        "takeawaysEn": [
          "Retail CBDC is a direct liability of the central bank (unlike commercial bank deposits); deposit conversion into CBDC shrinks bank reserves & deposits equally (funding outflow, NOT immediate equity loss).",
          "Wallet app outage is operational availability risk (not loss of monetary claim); cumulative e-CNY registrations do NOT measure active repeat payment use."
        ],
        "zhSummary": "零售 CBDC 是央行直接负债；存款转为 CBDC 减少商业银行存款与准备金但不直接减损股东权益；钱包宕机属运营可用性风险；累计注册数不代表活跃复购采用。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec09-sa1",
            "badge": "Slide 47 · Short Answer",
            "title": "Who Bears the Wallet Outage?"
          },
          {
            "kind": "inclass",
            "id": "ic-lec09-sa2",
            "badge": "Slide 49 · Short Answer",
            "title": "Wallet Registrations and Payment Use"
          },
          {
            "kind": "examA",
            "id": "examA-A11",
            "badge": "Exam A · A11",
            "title": "Retail CBDC vs. Commercial Bank Deposits"
          },
          {
            "kind": "examA",
            "id": "examA-A12",
            "badge": "Exam A · A12",
            "title": "Measuring e-CNY Payment Adoption"
          },
          {
            "kind": "examA",
            "id": "examA-A13",
            "badge": "Exam A · A13",
            "title": "Wallet Outage vs. Underlying Monetary Claim"
          }
        ]
      }
    ],
    "examTraps": [
      "100% 储备面值 ≠ 无挤兑风险：若全部投向 10 年期国债，利率上升与集中抛售会导致久期与流动性损失，破坏按面值即时赎回。",
      "SVB 救助（2023 年 3 月 12 日）保护的是 SVB 银行存款人，并未给 USDC 持有人提供政府存款保险。",
      "交易所被盗（如 2026 年 10 月 Binance $6.3bn）属于托管风险，Circle/Tether 储备只背书代币本身，不赔付交易所失窃；被发行商冻结也不等于资产已追回。",
      "端到端支付成本比较：稳定币链上转账费低（$1），但加上换汇（$8）与赎回费（$4）总计 $13，可能高于银行全包报价（$10）。",
      "零售 CBDC 转换对商业银行的即时影响：准备金与存款同减 $10m，银行权益不变，属于资金外流（funding outflow）而非立即亏损 $10m。",
      "央行有偿付能力 ≠ 零运营风险：双层模式下若商业银行钱包宕机，客户仍无法支付，须明确发行方与运营商的故障恢复责任。",
      "e-CNY 累计数据陷阱：注册钱包数因一次性补贴翻倍但月活与商户复购未变，不能证明真实支付采纳提升。",
      "BIS 调查数据辨析：调查样本为 93 家央行，其中 91% 正在探索零售或批发 CBDC，切勿误记为全部 93 家均已上线。"
    ],
    "nextBridge": "Class 9 厘清了数字货币工具（稳定币与 CBDC）的资产负债表与赎回逻辑；Class 10 将转向承载日常与跨境资金流动的支付系统架构，拆解银行卡、快付系统、Stripe、Payment Connect、BNPL 与 AI Agent 支付。",
    "classroomContext": [
      "（课堂说明性类比）讲师将美元稳定币与香港联汇制度（7.75–7.85 区间、美元储备支持）类比，并指出稳定币市场因规模经济天然向 USDT/USDC 双寡头集中，类似内地支付宝与微信支付。",
      "（课堂说明性观点）讲师提到 e-CNY 在政府精准发放消费补贴与探索离线支付方面具有潜在制度优势，但在日常零售端仍面临微信支付与支付宝极强的使用习惯壁垒。"
    ],
    "pdfPath": "resources/slides/Lec09_Stablecoins_and_CBDCs.pdf",
    "totalSlides": 54
  },
  {
    "id": "lec10",
    "classNum": 10,
    "block": "Block 2",
    "priority": true,
    "titleEn": "Payment Systems & Embedded Finance",
    "titleZh": "支付系统与嵌入式金融",
    "slidesRef": "Lec10 · 54 slides",
    "lectureQuestion": "从顾客扫码/刷卡看到“批准”到商户真正拿到不可撤销资金，中间跨越哪几个层级？不同支付轨道、跨境互联与嵌入式 BNPL 如何在速度、成本、欺诈与信贷风险间平衡？",
    "lectureQuestionEn": "What happens between instant checkout approval and final merchant payout, and how do different payment rails, cross-border links, and embedded BNPL balance speed, fees, fraud, and credit risk?",
    "knowledgeChain": [
      "4-stage payment architecture (Authorization ≠ Settlement)",
      "Interface vs. underlying rail (QR, NFC, M-Pesa, UPI, Alipay)",
      "Stripe & payment unit economics (volume ≠ net revenue)",
      "Cross-border frictions, Payment Connect & late invoice distinction",
      "Open banking & BNPL unit economics (Affirm, JD Baitiao)",
      "Stablecoin payments, Open USD & AI agent commerce (x402, ACP)"
    ],
    "sections": [
      {
        "heading": "1. 支付四阶段架构与评估框架",
        "headingEn": "1. Four-Stage Payment Architecture and Evaluation",
        "paragraphs": [
          "一次看似瞬时的 HK$100 刷卡消费（假设 2% 商户服务费，商户次日净收 HK$98），后台必须依次完成四个环节：Initiation（发起授权指令）→ Authorization（发卡行/支付机构核验账户与风险）→ Clearing（按网络规则计算各机构应收应付）→ Settlement（机构间真实资金划转）。",
          "核心辨析：前端屏幕的即时批准（Authorization）绝不等于最终结算（Final settlement）——收单行往往次日净额结算且仍可因欺诈发起拒付（Chargeback）。判断支付系统不能只看速度，还需权衡四个问题：能否处处可用（网络覆盖）、钱能否可靠到达（风控与恢复）、全链条成本多少（过低费率可能削弱反欺诈投入）、以及出错怎么办（即时终局性反而降低可撤销性）。"
        ],
        "paragraphsEn": [
          "A HK$100 card purchase with a 2% fee (HK$98 merchant payout) passes through initiation, authorization, clearing, and settlement. Instant customer-facing approval is not final settlement; acquirers may settle the next day and charge back fraud.",
          "Adoption depends on network reach, reliability, transparent pricing, and dispute recovery—instant finality reduces reversibility, and speed alone never guarantees adoption."
        ],
        "slideStart": 2,
        "slideEnd": 12,
        "slidePins": [
          {
            "p": 5,
            "lbl": "Slide 5 · 4 Payment Stages"
          },
          {
            "p": 23,
            "lbl": "Slide 23 · Auth ≠ Settlement MCQ"
          }
        ],
        "takeawaysEn": [
          "Four stages: Authorization (instant approval) → Clearing (netting instructions) → Settlement (final funds transfer) → Post-settlement (disputes/chargebacks).",
          "Instant checkout approval is NEVER final settlement and does not eliminate fraud or chargeback risk."
        ],
        "zhSummary": "支付分授权、清算、结算与事后争议四阶段；收银台秒级授权成功绝不等于资金最终不可逆结算，也不消除欺诈与拒付风险。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec10-q1",
            "badge": "Slide 23 · MCQ",
            "title": "Is Instant Approval Final Payment?"
          }
        ]
      },
      {
        "heading": "2. 支付接口 vs. 底层轨道与全球典型模式",
        "headingEn": "2. Payment Interfaces vs. Rails and Global Models",
        "paragraphs": [
          "必须严格区分前端交互接口（QR 码、NFC）与底层清算轨道（银行账户直连 vs. 卡组织网络）。两家都用 QR 码收款的商店，若一笔走银行账户直连、另一笔扣 App 内绑定银行卡，其商户费率与结算规则完全取决于底层支付轨道，而非 QR 码本身。NFC（如 Apple Pay / Google Pay）本身只是近场通信协议，安全令牌化与人脸认证是支付服务的特性，清算与费率仍由卡组织与银行决定。",
          "全球典型模式的护城河均源于嵌入真实生活场景与解决信任摩擦：Kenya 的 M-Pesa（FY2025 约 299,000 名代理商，营收 KSh161.1bn）靠本地代理网点实现现金与电子余额互换；India 的 UPI 通过共享交换中心（Shared switch）让竞争性银行与非银行 App 互通商业银行货币；Alipay（Jack Ma 团队）以淘宝担保交易（Escrow）解决陌生买卖家信任起步；Weixin Pay（Allen Zhang 团队）以 2014 年春节红包将支付嵌入社交关系；香港则在 HKMA SVF（储值支付工具）与 FPS（转数快）共享轨道框架下形成 AlipayHK、WeChat Pay HK 与 Octopus 三类分发优势。"
        ],
        "paragraphsEn": [
          "Separate checkout interfaces (QR, NFC) from underlying payment rails (account-to-account vs. card networks). Two QR checkouts can carry different fees and settlement rules depending on whether they route over bank accounts or stored cards; NFC is only short-range communication, while Apple Pay’s tokenized credentials and card networks handle security and settlement.",
          "Global moats stem from human habits and distribution: M-Pesa’s ~299,000 cash-to-float agents (FY2025 KSh161.1bn revenue), UPI’s interoperable switch, Alipay’s escrow origin, Weixin’s 2014 Red Packet social hook, and HKSAR’s FPS + SVF framework (AlipayHK, WeChat Pay HK, Octopus)."
        ],
        "table": {
          "headers": [
            "Region / Model",
            "Core Mechanism",
            "Key Advantage",
            "Primary Test"
          ],
          "rows": [
            [
              "U.S.: API / Acquiring (Stripe)",
              "单一商户接口接入卡组织、借记与实时支付",
              "路由优化与反欺诈工具",
              "网络依赖、拒付（chargebacks）与集中度"
            ],
            [
              "Chinese Mainland: Platform",
              "持牌支付账户/处理 + 受监管清算",
              "QR 码 + 超级 App 高频分发",
              "客户备付金保障、AML、数据与集中度"
            ],
            [
              "HKSAR: Shared Rail + SVF",
              "FPS 互联银行账户与持牌 SVF 钱包",
              "跨机构互操作性与用户选择权",
              "防诈骗、系统韧性与商户受理碎片化"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Region / Model",
            "Core Mechanism",
            "Key Advantage",
            "Primary Test"
          ],
          "rows": [
            [
              "U.S.: API / Acquiring (Stripe)",
              "单一商户接口接入卡组织、借记与实时支付",
              "路由优化与反欺诈工具",
              "网络依赖、拒付（chargebacks）与集中度"
            ],
            [
              "Chinese Mainland: Platform",
              "持牌支付账户/处理 + 受监管清算",
              "QR 码 + 超级 App 高频分发",
              "客户备付金保障、AML、数据与集中度"
            ],
            [
              "HKSAR: Shared Rail + SVF",
              "FPS 互联银行账户与持牌 SVF 钱包",
              "跨机构互操作性与用户选择权",
              "防诈骗、系统韧性与商户受理碎片化"
            ]
          ]
        },
        "slideStart": 13,
        "slideEnd": 25,
        "slidePins": [
          {
            "p": 15,
            "lbl": "Slide 15 · Interface vs Rail"
          },
          {
            "p": 19,
            "lbl": "Slide 19 · Global Models"
          },
          {
            "p": 31,
            "lbl": "Slide 31 · Same QR MCQ"
          }
        ],
        "takeawaysEn": [
          "Front-end interface (QR code / NFC tap) is completely separate from the underlying payment rail (card network, FPS fast transfer, or SVF wallet balance)—the same QR code can settle on totally different rails."
        ],
        "zhSummary": "前端扫码/NFC 交互界面与后端清算通道完全独立，同一个二维码背后可能走卡组织、FPS 转数快或储值钱包（SVF）等截然不同的轨道。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec10-q3",
            "badge": "Slide 31 · MCQ",
            "title": "The Same QR Code, Different Payment Rails"
          }
        ]
      },
      {
        "heading": "3. Stripe、支付盈利瀑布与反欺诈阈值决策",
        "headingEn": "3. Stripe, Payment Unit Economics, and Fraud Thresholds",
        "paragraphs": [
          "Stripe 为线上商户提供一站式 Checkout、Radar 反欺诈与 Billing 订阅计费软件，但底层授权与资金划转仍由银行和卡组织完成。Stripe 2025 年总处理量达 $1.9 trillion（同比增长 34%）——此为客户商业交易额，绝非 Stripe 收入。",
          "支付机构的真实净留存需逐层扣减：毛手续费 → 通道与资金成本（Interchange 给发卡行、Scheme fee 给卡组织）→ 风险成本（欺诈、拒付、坏账、汇兑）→ 运营成本（集成、合规、客服与恢复）。在 $200 刷卡算例中，处理商向商户收 2.5%（$5.00），转付发卡行 1.6%（$3.20）与卡组织 0.3%（$0.60），运营成本前仅留存 0.6%（$1.20）。",
          "在欺诈风控中（衔接 Block 1 Classes 2–4 的样本外评估），模型基于金额、设备与历史行为预测欺诈概率；商户调整拦截阈值（如 Adyen 机制）面临经典权衡：更严格规则能拦截更多欺诈，但也会误拒更多真实交易，必须比较“减少的欺诈损失”与“流失的真实销售利润”。"
        ],
        "paragraphsEn": [
          "Stripe provides unified checkout, Radar fraud screening, and Billing software while banks and card networks still move funds. Its $1.9 trillion 2025 volume (+34%) is merchant business volume, not Stripe revenue.",
          "Processor economics leak across interchange, scheme fees, fraud/disputes, and operating costs: on a $200 card payment at 2.5%, passing 1.6% to the issuer and 0.3% to the network leaves $1.20 (0.6%) before operating expenses. Fraud-blocking thresholds (Adyen) trade lower fraud losses against lost genuine sales."
        ],
        "formula": {
          "en": "Processor Retention = Payment &times; (Merchant Fee &minus; Interchange &minus; Scheme Fee) = $200 &times; (2.5% &minus; 1.6% &minus; 0.3%) = $1.20",
          "zh": "支付处理商运营成本前净留存收入（$5.00 毛费中 $3.80 归发卡行与卡组织）"
        },
        "slideStart": 26,
        "slideEnd": 33,
        "slidePins": [
          {
            "p": 28,
            "lbl": "Slide 28 · Stripe $1.9T"
          },
          {
            "p": 30,
            "lbl": "Slide 30 · Processor Fee MCQ"
          }
        ],
        "takeawaysEn": [
          "Processor Retained Revenue = (MDR − Interchange Fee − Network Fee) × Volume; gross payment volume ($1.9T Stripe) is NOT net revenue."
        ],
        "zhSummary": "收单机构留存收入 = (商户扣率 MDR − 发卡行交换费 − 卡组织费) × 交易额；总处理流水（如 Stripe 1.9 万亿美元）绝不等于净收入。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec10-q2",
            "badge": "Slide 30 · MCQ",
            "title": "Payment Fees and Processor Revenue"
          },
          {
            "kind": "examB",
            "id": "examB-B3",
            "badge": "Exam B · B3 (10m)",
            "title": "Card Processor Retained Revenue & Payment Connect"
          }
        ]
      },
      {
        "heading": "4. 跨境支付摩擦、Payment Connect 与账期本质区分",
        "headingEn": "4. Cross-Border Frictions, Payment Connect, and Invoice Terms",
        "paragraphs": [
          "传统代理行（Correspondent banking）跨境汇款成本高、耗时长，源于转账费、中转行扣费、FX 价差以及跨时区多行合规筛查。2025 年 6 月 22 日上线的内地—香港“跨境支付通”（Payment Connect）打通了香港 FPS 与内地 IBPS，实现小额实时跨境汇款。核心定位：它互联的是既有公共快付基础设施，并未创造新钱包或新结算资产；银行仍负责身份核验、AML、换汇与额度检查。",
          "跨境故障排查原则：汇款 App 显示“已完成”不代表收款人已入账，卡点可能在代理行合规/流动性延迟或收款行账户信息错误，必须核查各行交易编号、时间戳及扣费/换汇后净到账额。",
          "商业金融的关键区分：更快的支付工具解决不了商业账期拖欠。若车企应付供应商 RMB 1m、合同 60 天到期却拖至第 180 天付款，即便银行秒级转账，多出的 120 天资金缺口仍需通过 renegotiate terms 或应收账款融资（Class 11）解决。"
        ],
        "paragraphsEn": [
          "Correspondent banking adds transfer fees, intermediary deductions, FX spreads, and multi-bank screening delays. Launched 22 June 2025, Mainland–HKSAR Payment Connect links FPS and IBPS for real-time small-value remittances without creating a new wallet or asset; banks retain KYC, AML, FX, and quota checks.",
          "A fast transfer cannot fix late commercial payment: if a carmaker pays RMB 1m on day 180 instead of day 60, a one-second transfer still leaves a 120-day working-capital gap requiring receivables finance (Class 11)."
        ],
        "slideStart": 34,
        "slideEnd": 42,
        "slidePins": [
          {
            "p": 37,
            "lbl": "Slide 37 · Payment Connect"
          },
          {
            "p": 41,
            "lbl": "Slide 41 · Correspondents SA"
          }
        ],
        "takeawaysEn": [
          "Mainland–HKSAR Payment Connect (22 Jun 2025) removes correspondent-bank hops, yet FX conversion spread, AML/sanctions screening, capital controls, and dispute resolution still remain."
        ],
        "zhSummary": "跨境支付通（2025 年 6 月上线）去掉了代理行中转，但汇兑点差、反洗钱/制裁筛查、资本管制与争议处理等跨境摩擦依然存在。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec10-sa1",
            "badge": "Slide 41 · Short Answer",
            "title": "What Remains after Removing Correspondents?"
          }
        ]
      },
      {
        "heading": "5. 开放银行与嵌入式金融（BNPL）单位经济",
        "headingEn": "5. Open Banking and BNPL Unit Economics",
        "paragraphs": [
          "Open Banking 允许经客户授权的支付发起服务商（PISP）绕开卡组织直接发起账户对账户（A2A）支付（如水电费与定期扣款），但账户资金仍由开户银行保管，且定期授权须设限额与撤销机制。",
          "BNPL（Buy Now, Pay Later）将信贷嵌入电商结账环节，如美国 Amazon + Affirm（单笔分期）与中国 JD 京东白条（循环额度）。无论界面多顺滑，结账设计本身不表明谁承担违约损失，必须识别真实放贷方与资金方。由于商户先收到货款、客户分期偿还，BNPL 业务增长持续消耗资金；提高审批通过率虽拉动 GMV，却可能纳入高风险借款人拉低单笔利润。",
          "“免息分期”绝不等于“零成本”：商户支付的折扣费必须覆盖资金成本、服务成本与预期信用损失。且年轻贷款组合在首期违约暴露前容易呈现虚假盈利，必须按同批次放款（vintage/cohort）在还款期充分到期后检验真实坏账率。"
        ],
        "paragraphsEn": [
          "Open banking enables permissioned account-to-account payment initiation without card networks, while the account-servicing bank continues holding deposits. BNPL embeds credit at checkout (Amazon + Affirm installments; JD Baitiao revolving limit), paying merchants upfront and funding repayments over time.",
          "Interest-free installments are not cost-free: merchant fees must cover funding, servicing, and credit losses. Young loan books can look profitable before defaults materialize, so losses must be tracked by origination cohort."
        ],
        "formula": {
          "en": "Expected Contribution = Merchant Fee &minus; Funding &minus; ECL &minus; Servicing = 40 &minus; 10 &minus; 20 &minus; 5 = HK$5",
          "zh": "HK$1,000 免息四期 BNPL 算例（商户实收 HK$960）：若预期信用损失由 HK$20 升至 HK$30，贡献即由 +HK$5 转为 −HK$5"
        },
        "slideStart": 43,
        "slideEnd": 49,
        "slidePins": [
          {
            "p": 45,
            "lbl": "Slide 45 · Open Banking"
          },
          {
            "p": 48,
            "lbl": "Slide 48 · BNPL Unit Econ"
          }
        ],
        "takeawaysEn": [
          "BNPL Unit Contribution = Merchant Fee − Funding − ECL − Servicing: because margins are razor-thin, a modest rise in credit losses or funding rates can flip profit negative even if purchase volume stays unchanged."
        ],
        "zhSummary": "BNPL 单笔利润极薄（商户费 − 资金 − 预期信用损失 − 服务费），即便交易量不变，违约率或资金利率小幅上升就会迅速转亏。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec10-w1",
            "badge": "Slide 48 · Worked Calc",
            "title": "BNPL One Checkout"
          },
          {
            "kind": "examA",
            "id": "examA-C2",
            "badge": "Exam A · C2 (10m)",
            "title": "BNPL Unit Economics & Credit-Loss Sensitivity"
          }
        ]
      },
      {
        "heading": "6. 稳定币跨境支付规模、Open USD 与 AI Agent 支付",
        "headingEn": "6. Stablecoin Payments, Open USD, and AI Agent Commerce",
        "paragraphs": [
          "重温 Class 9 CFO 案例：支付 US$800,000 发票时，通过 Circle Mint 按面值赎回需 800,000 USDC（前提是银行资金当天能到账）；若按 $0.90 市场买价紧急变现，则需卖出 888,888.89 USDC；若供应商需 HKD，两端均须额外换汇。即使去除了两跳代理行，本地法币出入金通道、FX 流动性与合规审查仍是主要摩擦。",
          "根据 BCG / Allium 2026 报告，2025 年观测到的稳定币真实支付规模约 US$350–550 billion，仅占 US$200 trillion 全球资金流基准的 0.18%–0.28%（并非全市场稳定币交易量）。支付构成中 B2B 占 40%（最大类别但未过半）、C2C 25%、C2B 25%、B2C 10%。",
          "生态演化方面，Bridge 于 2026 年 9 月 30 日推出 Open USD（OUSD），按合作伙伴带来的供给与活跃度分享收益。在假设年化算例中：$100m 储备、4% 收益率、50% 收益分成、$1m 运营成本 → 利润 $1m，盈亏平衡储备收益率 = 1m / (100m × 50%) = 2%。面向未来，AI Agent 支付正在构建 x402（基于 HTTP 402 按请求付费）与 OpenAI/Stripe 维护的 Agentic Commerce Protocol（测试版），但核心难题尚未解决：用户授权的消费边界是什么，以及 Agent 误购时由谁承担损失。"
        ],
        "paragraphsEn": [
          "BCG/Allium estimated 2025 observed stablecoin payments at US$350–550bn—roughly 0.18–0.28% of a US$200tn global-flow benchmark—split across B2B (40%, largest but not a majority), C2C (25%), C2B (25%), and B2C (10%). Removing correspondent banks still leaves local-currency on/off-ramps, FX, and compliance frictions.",
          "Open USD (launched 30 Sept 2026 by Bridge) shares reserve economics with partners; at 50% sharing and $1m operating cost on $100m reserves, break-even yield is 2%. Emerging AI-agent payment standards (x402, OpenAI/Stripe Agentic Commerce Protocol) still face unresolved authorization limits and liability for unwanted purchases."
        ],
        "formula": {
          "en": "Break-even Yield = <span class=\"math-frac\"><span class=\"num\">Operating Cost</span><span class=\"den\">Reserves &times; (1 &minus; Partner Share)</span></span> = <span class=\"math-frac\"><span class=\"num\">$1m</span><span class=\"den\">$100m &times; 50%</span></span> = 2%",
          "zh": "收益分成型稳定币发行商的盈亏平衡利率：若市场利率跌破 2%，发行商即录得营业亏损"
        },
        "slideStart": 50,
        "slideEnd": 54,
        "slidePins": [
          {
            "p": 51,
            "lbl": "Slide 51 · BCG $350–550B"
          },
          {
            "p": 53,
            "lbl": "Slide 53 · AI Agent x402/ACP"
          }
        ],
        "takeawaysEn": [
          "Real stablecoin payments (BCG/Allium: US$350–550bn = 0.18–0.28% of $200tn global payments; B2B 40%, C2C 25%, C2B 25%, B2C 10%) are still a tiny fraction of global volume; AI agent protocols (x402/ACP) still require spending limits and dispute accountability."
        ],
        "zhSummary": "稳定币真实支付仅占全球 200 万亿美元支付额的 0.18–0.28%；AI 代理自动支付协议（x402/ACP）仍需授权限额与争议追责机制。"
      }
    ],
    "examTraps": [
      "Authorization ≠ Settlement：屏幕上瞬间显示付款成功只是发卡行授权，收单行可能次日结算且事后仍可因欺诈发起拒付（chargeback）。",
      "QR 码与 NFC 只是前端接口，不决定费率与清算规则：同为 QR 扫码，账户直连与绑卡支付的费率和底层轨道完全不同。",
      "Stripe 的 $1.9 trillion 是客户交易总额，不是公司收入；$200 刷卡收 2.5% 扣掉 1.6% 发卡行与 0.3% 卡组织后，处理商仅留存 $1.20。",
      "Payment Connect（2025 年 6 月 22 日）互联的是 FPS 与 IBPS，既未创设新钱包/新币种，也不免除银行的 KYC、AML、换汇与额度检查。",
      "极速支付不能解决账期拖欠：60 天账期拖成 180 天是营运资金融资问题，不是支付速度问题。",
      "BNPL 免息 ≠ 无成本：商户折扣费须覆盖资金、服务与坏账；年轻贷款池在违约滞后暴露前容易虚高盈利。",
      "稳定币支付占比陷阱：2025 年 $350–550bn 仅占 $200tn 全球流量的 0.18%–0.28%（绝非 3%）；B2B 占 40% 是最大项但未过半。",
      "去除代理行 ≠ 去除全部跨境摩擦：本地法币出入金（on/off-ramps）、换汇价差、赎回时效与合规依然存在。"
    ],
    "nextBridge": "Class 10 指出支付工具无法填补 120 天账期缺口，也揭示了 BNPL 背后本质仍是信贷定价；Class 11 将全面进入数字借贷、供应链发票融资与众筹，剖析谁放贷、谁出资、谁承担坏账以及不同众筹模式的法律权利差异。",
    "classroomContext": [
      "（课堂说明性对比）讲师将 QR 码称为推动普惠金融的关键创新——街边小店仅需打印二维码即可低成本收款，无需购置昂贵的 NFC 刷卡终端。",
      "（课堂说明性洞察）讲师提醒“所谓免费的服务往往隐含其他环节的成本”，例如美国信用卡的高额返现本质上依赖高商户费与逾期循环利息补贴。"
    ],
    "pdfPath": "resources/slides/Lec10_Payment_Systems.pdf",
    "totalSlides": 54
  },
  {
    "id": "lec11",
    "classNum": 11,
    "block": "Block 2",
    "priority": true,
    "titleEn": "Digital Lending & Crowdfunding",
    "titleZh": "数字借贷与众筹融资",
    "slidesRef": "Lec11 · 54 slides",
    "lectureQuestion": "另类数据与 AI 审批能否改变小微贷款的根本盈亏方程？在助贷、市场化平台、数字银行与众筹模式中，如何准确识别出资方、风险承担方与合同权利？",
    "lectureQuestionEn": "Can alternative data and AI underwriting alter the fundamental economics of small-business lending, and how do we identify who funds the loan, who absorbs default losses, and what rights crowdfunding backers actually hold?",
    "knowledgeChain": [
      "Thin-file credit gap & alternative data limits",
      "Lending business models across US, Mainland & HKSAR",
      "Loan unit economics, sold-loan loss sharing & calibration",
      "4 crowdfunding claims & all-or-nothing rules (Kickstarter, Kiva)",
      "Invoice purchase (factoring) vs. receivable-backed loans",
      "Dual-regime regulation (HKMA OR-2/CDI vs. NFRA/PIPL) & stress tests"
    ],
    "sections": [
      {
        "heading": "1. 薄档案借贷痛点、另类数据与风控模型评估",
        "headingEn": "1. Thin-File Borrowing, Alternative Data, and Model Evaluation",
        "paragraphs": [
          "小微电商缺乏传统征信记录与抵押物，而银行网点人工 KYC 与尽调的固定成本导致小额贷款难以盈利。12 个月的平台与银行现金流数据能帮助评估销售额、季节性、还款与退款纠纷，但仍存在盲区：平台外隐性负债、数据失真以及违约后的实际回收率。",
          "将 Block 1 方法引入信贷场景：从商户销售与支付流构造增长率与现金流波动率特征（Class 1），必须严格使用审批前可得数据；在历史已知违约结果的旧贷款上训练调优，在完整度过 12 个月观察期的新贷款上做样本外评估（Classes 2–4），并与现有信用分基准对比盈利性；高变量重要性（Class 5）只说明模型依赖该特征，不证明其对违约存在因果效应。在香港实证中，HKMA 的 Commercial Data Interchange（CDI）说明经授权的商业数据可缩小信息缺口，但须注意银行层面的 CDI 接入并非贷款层面的严格因果处理指标。"
        ],
        "paragraphsEn": [
          "Small online sellers lack long credit histories, while fixed branch underwriting costs make small loans uneconomic. Platform cash-flow data reveal sales, seasonality, and disputes, but miss off-platform debts and default recoveries.",
          "Applying Block 1 discipline: build predictors strictly from pre-approval data, evaluate out-of-sample on later cohorts after full 12-month observation periods, and remember variable importance does not prove causality. HKMA’s CDI evidence shows consent-based commercial data help underwriting, with the caveat that bank-level CDI adoption is not a loan-level treatment indicator."
        ],
        "slideStart": 2,
        "slideEnd": 11,
        "slidePins": [
          {
            "p": 5,
            "lbl": "Slide 5 · Thin-File Data"
          },
          {
            "p": 21,
            "lbl": "Slide 21 · HKMA CDI"
          },
          {
            "p": 24,
            "lbl": "Slide 24 · Model Improve MCQ"
          }
        ],
        "takeawaysEn": [
          "Alternative data (payment flows, invoices, CDI) helps underwrite thin-file SMEs, but proving an AI credit model truly improved requires untouched out-of-sample / out-of-time tests (not just lower in-sample error)."
        ],
        "zhSummary": "替代数据帮助服务缺乏传统征信的小微企业，但要证明 AI 信用模型真正改进，必须看样本外与跨时间检验（与 Block 1 纪律一脉相承）。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec11-q1",
            "badge": "Slide 24 · MCQ",
            "title": "Did the AI Model Really Improve?"
          }
        ]
      },
      {
        "heading": "2. 数字借贷商业模式演变与跨市场对比",
        "headingEn": "2. Digital Lending Models and Cross-Market Comparison",
        "paragraphs": [
          "外观相似的借贷 App 背后可能隐藏完全不同的资金与风险归属。LendingClub 从早期 P2P 转型，2021 年收购银行并于 2026 年 6 月更名为 Happen Bank，兼营存款支持表内留存贷款与向外部投资者出售贷款。Upstart 依靠合作银行放款与 AI 风控赚取平台/引流/服务费——2025 年促成本金中 64% 由机构投资者持有、26% 由合作放贷机构持有、10% 留在 Upstart 资产负债表，面临外部资金供给波动与合作行集中度风险。",
          "中国内地市场中，WeBank（微众银行）通过“微业贷”提供线上无抵押小微营运资金贷款，Ant Group（花呗、借呗）依托生态分发与数据技术支持金融机构；自 2025 年 10 月 1 日生效的国家金融监督管理总局（NFRA）互联网助贷新规明确将助贷纳入商业银行总行风险管理，平台可提供技术与分发，但银行必须承担全生命周期信用风险与消费者保护责任。香港的 WeLab Bank 则是持牌数字银行，对表内贷款与外包合规负直接责任。"
        ],
        "paragraphsEn": [
          "Similar lending apps hide distinct funding and risk structures: LendingClub acquired a bank in 2021 and became Happen Bank in June 2026; Upstart’s 2025 facilitated principal was funded 64% by institutional investors, 26% by lending partners, and 10% on Upstart’s own balance sheet.",
          "In Chinese Mainland, WeBank’s Weiyedai offers unsecured digital SME loans and Ant Group supplies ecosystem distribution and technology, while NFRA’s Oct 2025 notice places internet-assisted lending under banks’ head-office risk management. In HKSAR, WeLab Bank operates as a licensed digital bank with direct balance-sheet accountability."
        ],
        "table": {
          "headers": [
            "Market & Case",
            "Origination & Funding",
            "Data / Distribution Edge",
            "Core Vulnerability"
          ],
          "rows": [
            [
              "U.S.: Upstart",
              "合作行放款；2025 本金 64% 机构、26% 合作行、10% 自持",
              "线上获客、合作 API 与 AI 风控",
              "外部资金周期与合作行集中度"
            ],
            [
              "Mainland: WeBank / Ant",
              "数字银行或合作行放款出资；平台提供分发、数据与技术",
              "超级 App 与小微生态降低获客与信息成本",
              "银行全周期信用风险与合作方集中度"
            ],
            [
              "HKSAR: WeLab Bank",
              "持牌数字银行，存款融资并承担表内责任",
              "移动开户、账户/征信数据与 CDI 接入",
              "偿付能力审查、合规行为与运营韧性"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Market & Case",
            "Origination & Funding",
            "Data / Distribution Edge",
            "Core Vulnerability"
          ],
          "rows": [
            [
              "U.S.: Upstart",
              "合作行放款；2025 本金 64% 机构、26% 合作行、10% 自持",
              "线上获客、合作 API 与 AI 风控",
              "外部资金周期与合作行集中度"
            ],
            [
              "Mainland: WeBank / Ant",
              "数字银行或合作行放款出资；平台提供分发、数据与技术",
              "超级 App 与小微生态降低获客与信息成本",
              "银行全周期信用风险与合作方集中度"
            ],
            [
              "HKSAR: WeLab Bank",
              "持牌数字银行，存款融资并承担表内责任",
              "移动开户、账户/征信数据与 CDI 接入",
              "偿付能力审查、合规行为与运营韧性"
            ]
          ]
        },
        "slideStart": 12,
        "slideEnd": 20,
        "slidePins": [
          {
            "p": 15,
            "lbl": "Slide 15 · Upstart / WeBank"
          },
          {
            "p": 19,
            "lbl": "Slide 19 · WeBank +$10 Calc"
          }
        ],
        "takeawaysEn": [
          "Compare balance-sheet digital banks (WeBank, WeLab) vs. marketplace originators (Upstart/LendingClub): marketplace lenders face severe funding-concentration risk if a major partner pulls out."
        ],
        "zhSummary": "区分表内数字银行与助贷/撮合平台：撮合平台高度依赖外部资金方，一旦大资金方撤出将面临断贷危机。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec11-w1",
            "badge": "Slide 19 · Worked Calc",
            "title": "WeBank Small-Loan Unit Contribution"
          },
          {
            "kind": "inclass",
            "id": "ic-lec11-sa2",
            "badge": "Slide 52 · Short Answer",
            "title": "A Lending Platform Loses a Funder"
          }
        ]
      },
      {
        "heading": "3. 贷款单位经济、损失分担与模型校准",
        "headingEn": "3. Loan Unit Economics, Loss Allocation, and Calibration",
        "paragraphs": [
          "数字审批可以压低单笔操作成本，但只要定价覆盖不了资金、服务与预期违约损失，放款越快亏得越快。以课件 WeBank 教学算例（$1,000 一年期贷款）为例：利息与放款收入 +$120、预期信用损失 −$55、资金成本 −$25、获客/核验/服务 −$30，分摊固定费用前预期贡献仅 +$10——预期坏账只要多出 $10（升至 $65），整笔利润即归零。",
          "若贷款被出售给外部投资者，违约损失归属完全由合同条款决定：以 $1,000 贷款违约回收 $600（净损 $400）为例，银行留存则银行亏 $400；无担保出售则投资者亏 $400；附带 $100 首损担保（first-loss guarantee）出售则银行亏 $100、投资者亏 $300。平台即便不出资，只要签署了首损兜底协议就依然保留信用敞口。",
          "上线后的模型监控必须区分排序能力（Ranking）与概率校准（Calibration）：若 A 组预测违约 2% 实际 4%、B 组预测 5% 实际 8%，模型依然正确排出“B 比 A 更危险”，但系统性低估了绝对违约率，必然导致预期损失低估与定价不足，必须立即排查偏差并重估损失、利率与准入规则。"
        ],
        "paragraphsEn": [
          "Fast digital underwriting only creates value if pricing covers funding, servicing, and expected credit losses. In the illustrative $1,000 SME loan (+$120 revenue − $55 ECL − $25 funding − $30 operating = +$10 contribution), just $10 of extra credit loss wipes out the entire margin.",
          "For a defaulted $1,000 loan recovering $600 ($400 loss): bank retention = bank loses $400; sale without guarantee = investor loses $400; sale with $100 first-loss guarantee = bank loses $100, investor loses $300. Post-launch monitoring must separate ranking from calibration: if Group A defaults at 4% vs. 2% predicted and Group B at 8% vs. 5% predicted, ranking holds but probabilities are too low and pricing must be reassessed."
        ],
        "formula": {
          "en": "Expected Profit = Interest &minus; Funding &minus; Operating &minus; (PD &times; LGD &times; Principal)",
          "zh": "单笔贷款税前预期利润（例：$80 − $30 − $15 − 4% × 50% × $1,000 = $15）"
        },
        "callout": "Aave vs. WeBank 借贷本质对比：Aave（Class 8）靠链上超额加密抵押品决定额度，ETH 暴跌会在借款人尚未逾期前触发自动清算；WeBank 微业贷靠企业现金流评估无抵押信用，风险爆发于销售下滑导致的逾期坏账。",
        "slideStart": 21,
        "slideEnd": 29,
        "slidePins": [
          {
            "p": 26,
            "lbl": "Slide 26 · Expected Profit MCQ"
          },
          {
            "p": 27,
            "lbl": "Slide 27 · First-Loss MCQ"
          },
          {
            "p": 47,
            "lbl": "Slide 47 · Calibration MCQ"
          }
        ],
        "takeawaysEn": [
          "Expected Profit = Interest − Funding − OpEx − ECL (where ECL = PD × LGD × Principal); a partner bank supplying funding does NOT mean the platform bears zero credit risk if a first-loss guarantee exists.",
          "Ranking (AUC) and Calibration (predicted PD vs. realized default rate) are separate: good ranking with over-predicted PD still misprices loans and rejects profitable borrowers."
        ],
        "zhSummary": "单笔预期利润需扣除 ECL=PD×LGD×本金；合作银行出资不等于平台零信用风险（首损兜底会保留信用风险）；排序能力（AUC）与概率校准是两回事。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec11-q2",
            "badge": "Slide 26 · MCQ",
            "title": "Expected Profit on One Loan"
          },
          {
            "kind": "inclass",
            "id": "ic-lec11-q3",
            "badge": "Slide 27 · MCQ",
            "title": "Funding and Retained Credit Risk"
          },
          {
            "kind": "inclass",
            "id": "ic-lec11-q4",
            "badge": "Slide 47 · MCQ",
            "title": "A Credit Model after Launch"
          },
          {
            "kind": "examA",
            "id": "examA-B3",
            "badge": "Exam A · B3 (10m)",
            "title": "Credit Model Ranking vs. Calibration & Loan Pricing"
          },
          {
            "kind": "examB",
            "id": "examB-A14",
            "badge": "Exam B · A14",
            "title": "Credit Model Over-Predicting Default Rates"
          },
          {
            "kind": "examB",
            "id": "examB-A15",
            "badge": "Exam B · A15",
            "title": "First-Loss Guarantee Loss Allocation"
          }
        ]
      },
      {
        "heading": "4. 众筹的四类权利结构：Kickstarter、Kiva 与 Affirm",
        "headingEn": "4. Four Crowdfunding Claims: Kickstarter, Kiva, and Affirm",
        "paragraphs": [
          "比较任何众筹平台前必须先界定出资人获得的法律权利：Donation（无财务回报）、Reward（产品或体验回报）、Equity（股权或证券主张）、Debt / P2P（本息偿还主张）。",
          "Kickstarter（Perry Chen 等创立）采用 All-or-nothing（全有或全无）规则：仅当截止前达到筹资目标才扣款，平台收取已筹资金的 5%（支付处理费另计）。例如 500 名支持者每人出资 $40 达标 $20,000，Kickstarter 收 $1,000，创作者得 $19,000（未扣通道费）。但达标只证明“承诺需求”，绝不保证创作者能按预算生产与按期交付，平台也不担保履约。Kiva 则属于社会影响力借贷：个人出借人预期收回本金但不赚利息（且可能亏损），但当地合作机构仍可能向借款人收取利息。对比 Affirm（Max Levchin）在结账端实时授信并披露还款表，两种产品规则本质上是不同的风险与信任分配机制。"
        ],
        "paragraphsEn": [
          "Identify the contributor’s claim before comparing crowdfunding platforms: donation (no financial return), reward (product/experience), equity (ownership/security), or debt/P2P (principal and interest).",
          "Kickstarter’s all-or-nothing rule collects pledges only if the target is met, charging a 5% platform fee ($1,000 on a $20,000 campaign, leaving $19,000 before processing fees); crossing the threshold proves pledged demand, not production or delivery capability. On Kiva, individual lenders expect principal repayment with zero interest (while local partners may charge borrowers interest)."
        ],
        "table": {
          "headers": [
            "Crowdfunding Type",
            "Contributor Receives",
            "Primary Risk & Control"
          ],
          "rows": [
            [
              "Donation",
              "无财务回报",
              "真实性、资金用途与支付完整性"
            ],
            [
              "Reward (Kickstarter)",
              "产品、体验或鸣谢",
              "生产能力、交付延迟、质量与退款条款"
            ],
            [
              "Equity",
              "公司股权或证券权益",
              "估值、稀释、信息披露、托管与证券法规"
            ],
            [
              "Debt / P2P",
              "本金与利息偿还请求权",
              "信用审查、资金匹配、贷后服务、违约与放贷牌照"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Crowdfunding Type",
            "Contributor Receives",
            "Primary Risk & Control"
          ],
          "rows": [
            [
              "Donation",
              "无财务回报",
              "真实性、资金用途与支付完整性"
            ],
            [
              "Reward (Kickstarter)",
              "产品、体验或鸣谢",
              "生产能力、交付延迟、质量与退款条款"
            ],
            [
              "Equity",
              "公司股权或证券权益",
              "估值、稀释、信息披露、托管与证券法规"
            ],
            [
              "Debt / P2P",
              "本金与利息偿还请求权",
              "信用审查、资金匹配、贷后服务、违约与放贷牌照"
            ]
          ]
        },
        "slideStart": 30,
        "slideEnd": 39,
        "slidePins": [
          {
            "p": 32,
            "lbl": "Slide 32 · Kickstarter 5% Fee"
          },
          {
            "p": 38,
            "lbl": "Slide 38 · Threshold SA"
          }
        ],
        "takeawaysEn": [
          "Four crowdfunding claims: donation, reward (Kickstarter), debt (Kiva), equity; an all-or-nothing threshold only proves minimum pledged demand—it NEVER guarantees manufacturing quality or delivery."
        ],
        "zhSummary": "众筹分捐赠、回报、债权、股权四类；全有或全无门槛只证明达到最低认捐需求，绝不保证项目能按时生产交付。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec11-sa1",
            "badge": "Slide 38 · Short Answer",
            "title": "What Did the Funding Threshold Prove?"
          }
        ]
      },
      {
        "heading": "5. 发票买断融资与应收账款质押的区别",
        "headingEn": "5. Invoice Purchase (Factoring) vs. Receivable-Backed Lending",
        "paragraphs": [
          "课件将两种供应链金融合同明确区分：一种是发票买断（Invoice finance / factoring），如 Alice 持有 60 天后到期的 HK$1m 零售商发票 R-104，银行 A 按约定折价直接买断整个收款请求权，共享登记册用于核查 Alice 是否仍拥有该债权以防一票多卖；另一种是 Class 6 的应收账款质押贷款，银行在 80% 综合融资上限内放贷（RMB 1m 应收账款、A 行已贷 60 万，B 行最多再贷 20 万）。",
          "两种合同的共同底线：共享登记册能防止重复转让或重复融资，但绝不替代对最终付款买方（零售商/海外买家）还款能力的独立信用评估。"
        ],
        "paragraphsEn": [
          "Distinguish invoice purchase (Bank A buys the entire HK$1m claim on Invoice R-104 at a discount; a shared registry verifies Alice still owns it) from receivable-backed lending (Class 6’s 80% cap leaving Bank B at most RMB 200k after Bank A’s RMB 600k loan).",
          "In both contracts, a shared registry helps prevent duplicate financing or double sale, but never replaces credit assessment of whether the underlying buyer can pay."
        ],
        "slideStart": 40,
        "slideEnd": 46,
        "slidePins": [
          {
            "p": 42,
            "lbl": "Slide 42 · Factoring vs Lending"
          }
        ],
        "takeawaysEn": [
          "Invoice purchase (factoring) transfers ownership of the receivable (often without recourse); receivable-backed lending keeps the borrower primarily liable with the invoice as collateral."
        ],
        "zhSummary": "保理买断转让应收账款所有权，而应收账款质押贷款仍以借款人为主债务人、发票仅作抵押担保。"
      },
      {
        "heading": "6. 跨辖区监管边界、运营韧性与压力测试",
        "headingEn": "6. Regulatory Perimeters, Operational Resilience, and Stress Testing",
        "paragraphs": [
          "一个顺滑的数字借贷界面并不会将放贷牌照、线上分发、数据隐私与模型治理合并为一张牌照。无论是香港（HKMA 审慎牌照、OR-2 运营韧性、CDI 同意机制，且外包云/分析商不转移监管责任）还是中国内地（NFRA 2025 助贷新规、PIPL 个人信息保护法的合法正当必要原则），监管均追问三个核心问题：受监管放贷主体是谁、数据合法依据是什么、最终承担违约损失的是谁。",
          "30 秒极速批贷若未让客户清晰理解数据授权与总还款额，即构成监管失败（须留存同意记录、公平决策与拒贷原因通知 adverse-action notice、可负担性评估与完整费用披露）。若身份或云服务在高峰期宕机，应暂停或排队新审批，同时保障既有客户的正常还款服务。最后，任何借贷增长预测在上线前必须通过四类压力测试：借款人违约上升、核心资金方撤出（如占 70% 新贷款资金的投资者退出将重创放款量与放款费，但既有已出资贷款的服务费仍继续收取）、获客成本通胀以及欺诈/偏差/网络控制失效。"
        ],
        "paragraphsEn": [
          "Both HKSAR (prudential licensing, OR-2 resilience, consent-based CDI; outsourcing does not transfer accountability) and Chinese Mainland (NFRA 2025 notice, PIPL) require identifying the regulated lender, lawful data basis, and ultimate loss bearer.",
          "A 30-second approval without clear consent, affordability checks, or adverse-action reasons is a regulatory failure. During outages, pause or queue new approvals while keeping repayments running. Stress-test growth against borrower defaults, funding withdrawal, acquisition-cost inflation, and control failures."
        ],
        "slideStart": 47,
        "slideEnd": 54,
        "slidePins": [
          {
            "p": 49,
            "lbl": "Slide 49 · HKMA vs NFRA"
          },
          {
            "p": 51,
            "lbl": "Slide 51 · Stress Shocks"
          }
        ],
        "takeawaysEn": [
          "Dual-regime oversight: HKSAR (HKMA OR-2 operational resilience & CDI consent) vs. Mainland (NFRA co-lending rules Oct 2025 & PIPL); stress-test PD spikes, funding rate jumps, and partner exits."
        ],
        "zhSummary": "香港侧重 HKMA 运营韧性与 CDI 数据授权，内地侧重金融监管总局助贷新规与个人信息保护；压力测试须覆盖违约率飙升、资金成本跳升与资金方撤出。"
      }
    ],
    "examTraps": [
      "放款主体 ≠ 最终出资方 ≠ 风险承担方：Upstart 2025 年促成贷款由合作行发起，但 64% 由机构投资者持有；若平台签署首损担保，不出资也承担信用风险。",
      "AI 模型改善的证据陷阱：新模型上线后通过率升、违约降，若客群与政策同步变动，不能证明模型变好；必须看可比政策与风险下的样本外队列（cohort）校准与真实损失。",
      "排序准确 ≠ 概率校准准确：模型仍能区分高/低风险组，但实际违约率持续高于预测值（如 4% vs. 2%、8% vs. 5%）会导致严重低估坏账与定价过低。",
      "单笔小微贷款利润极其脆弱：$1,000 贷款净贡献仅 $10 时，预期信用损失多出 $10（从 $55 升至 $65）即可抹平全部利润。",
      "Kickstarter 支持者不是股东也不是债权人：达标只证明有承诺需求，不代表创作者能按成本交付；平台收 5% 服务费且不担保交付。",
      "Kiva 个人出借人无利息但仍有本金损失风险，且当地合作机构仍可向借款人收取利息。",
      "资金方退出（占新贷款 70%）的影响区分：会大幅压缩新增放款与放款费（origination fees），但只要存量贷款已足额出资且正常履约，存量服务费（servicing fees）短期不受影响。",
      "发票买断（转移债权所有权）与应收账款质押贷款（80% 融资上限）是不同合同，但共享账本均无法保证买方不违约。"
    ],
    "nextBridge": "Class 11 完成了支付与信贷两大核心金融业务的分析；Class 12 将收官全课程，覆盖财富管理（智能投顾）、金融系统防护（网络安全与运营韧性）、合规科技（RegTech 与 LLM 文本提取）以及整合 Block 1 与 Block 2 的六维分析画布。",
    "classroomContext": [
      "（课堂说明性洞察）讲师指出传统银行不愿服务年轻客群与小微商户，根本原因在于无论贷款金额大小，KYC 与人工尽调成本相近；金融科技靠替代数据与自动化填补了这一普惠缺口。",
      "（课堂说明性视角）讲师结合“双十一”高并发宕机案例提醒：贷款机构遇到系统故障时，首要原则是暂停新授信但必须维持正常还款通道，避免引发无辜逾期争议。"
    ],
    "pdfPath": "resources/slides/Lec11_Lending_and_Crowdfunding.pdf",
    "totalSlides": 54
  },
  {
    "id": "lec12",
    "classNum": 12,
    "block": "Block 2",
    "priority": true,
    "titleEn": "Robo-Advising, Cybersecurity & RegTech",
    "titleZh": "智能投顾、网络安全与合规科技",
    "slidesRef": "Lec12 · 40 slides",
    "lectureQuestion": "在智能投顾、网络安全与 RegTech/LLM 金融文本应用中，自动化究竟能可靠接管哪些标准化任务，哪些关键判断必须由人类与制度控制把关？如何用六维画布整合全课程分析任何一家 FinTech 公司？",
    "lectureQuestionEn": "Across robo-advice, cybersecurity, and RegTech/LLM workflows, which standardized tasks can automation handle reliably, where must human judgment and controls intervene, and how does the six-row canvas synthesize the entire course?",
    "knowledgeChain": [
      "Robo-advice economics, willingness vs. capacity & rebalancing costs",
      "Distribution vs. advice (Betterment vs. Yu’e Bao)",
      "Cybersecurity CIA triad, Binance breach & HKMA OR-2 resilience",
      "RegTech KYC/AML/Sanctions screening & alert capacity triage",
      "LLM financial-text extraction & point-in-time pitfalls",
      "Six-row FinTech Canvas & Block 1 + Block 2 integration"
    ],
    "sections": [
      {
        "heading": "1. 智能投顾经济学、适当性冲突与再平衡成本",
        "headingEn": "1. Robo-Advice Economics, Suitability Conflicts, and Rebalancing",
        "paragraphs": [
          "零售投资者面临高顾问费、高起投门槛、追涨杀跌以及“千人一面”组合的障碍。传统人工投顾难以服务小额账户：按 0.25% 年管理费计算，US$1,000 账户年费仅 US$2.50，远不足以覆盖 KYC、客服与合规固定成本。智能投顾通过标准化问卷、组合构建与自动再平衡压低边际服务成本，但它是一套包含执行、托管与持续监控的完整投资服务，而不仅是算法。",
          "智能投顾遵循“Goal → Risk → Assumptions → Portfolio → Monitor”流程，其输出并非“绝对最优组合”，而是基于客户信息与既定假设的 Conditional recommendation（条件性建议）。自动化适合开户信息采集、按目标权重自动再平衡与日常提醒；但遇到三类情形必须转交人工顾问复核：① 问卷答案自相矛盾；② 客户处境突变（如失业改变流动性与风险承受力）；③ 例外决策。",
          "经典适当性考点——区分 Risk willingness（主观风险意愿）与 Risk capacity（客观风险承受能力）：若客户自选“可承受 20% 下跌”，却在一年后急需该笔资金付购房首付，高风险问卷得分绝不能覆盖短期刚性现金需求，必须将购房首付款与长期投资资金隔离。",
          "再平衡（Rebalancing）旨在维持目标风险敞口，并不依赖预测哪只股票会涨。衔接 Class 5 交易成本公式：若目标 40% 股票 / 60% 债券因股市上涨偏离为 50% / 50%，需卖出组合 10% 股票并买入 10% 债券；按单边 10 bp（0.001）交易成本计，一次再平衡成本为 0.001 × (0.10 + 0.10) = 0.02%（2 bp），频率过高会推升摩擦成本。"
        ],
        "paragraphsEn": [
          "At 0.25% annually, a $1,000 account yields just $2.50/year—too little for human advisory overhead. Robo-advisors automate onboarding, rebalancing, and routine service, but human advisers remain essential for conflicting questionnaire answers, life changes (e.g., job loss), and exceptional decisions.",
          "Crucial suitability distinction: risk willingness does not override risk capacity. A client accepting a 20% drawdown who needs the cash for a house deposit in one year cannot be placed in an equity-heavy portfolio—near-term cash must be separated.",
          "Rebalancing maintains target risk without forecasting returns: restoring a 50/50 portfolio to 40/60 requires selling 10% stocks and buying 10% bonds, costing 0.001 × (0.10 + 0.10) = 0.02% (2 bp) at 10 bp per side."
        ],
        "formula": {
          "en": "Rebalancing Cost = c &times; (|% Sold| + |% Bought|) = 0.001 &times; (0.10 + 0.10) = 0.02% (2 bp)",
          "zh": "组合再平衡交易成本（衔接 Class 5 换手成本计算；频率越高累计摩擦越大）"
        },
        "slideStart": 2,
        "slideEnd": 10,
        "slidePins": [
          {
            "p": 4,
            "lbl": "Slide 4 · Small Account $2.50"
          },
          {
            "p": 7,
            "lbl": "Slide 7 · Willingness vs Capacity"
          },
          {
            "p": 10,
            "lbl": "Slide 10 · Rebalancing 2 bp"
          }
        ],
        "takeawaysEn": [
          "Willingness to take risk (questionnaire) ≠ Capacity for loss (objective near-term cash obligation like home purchase or loan repayment)—near-term cash needs strictly constrain portfolio risk.",
          "Break-Even AUM* = Annual Fixed Costs / (Advisory Fee Rate − Variable Servicing Rate)."
        ],
        "zhSummary": "主观风险偏好（问卷）不等于客观亏损承受能力（短期买房/还贷刚性支出严格限制风险敞口）；智能投顾盈亏平衡规模 = 固定成本 / (管理费率 − 可变费率)。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec12-q1",
            "badge": "Slide 16 · MCQ",
            "title": "Risk Preference and Capacity for Loss"
          },
          {
            "kind": "inclass",
            "id": "ic-lec12-w1",
            "badge": "Slide 16 · Worked Calc",
            "title": "Robo-Adviser Break-Even AUM"
          },
          {
            "kind": "examA",
            "id": "examA-A14",
            "badge": "Exam A · A14",
            "title": "Robo-Adviser: Willingness vs. Capacity for Loss"
          },
          {
            "kind": "examA",
            "id": "examA-A16",
            "badge": "Exam A · A16",
            "title": "Robo-Adviser Break-Even AUM"
          },
          {
            "kind": "examB",
            "id": "examB-A16",
            "badge": "Exam B · A16",
            "title": "Robo-Adviser Near-Term Repayment Constraint"
          }
        ]
      },
      {
        "heading": "2. 智能投顾商业模式：Betterment 与余额宝（Yu’e Bao）",
        "headingEn": "2. Robo-Advice Business Models: Betterment vs. Yu’e Bao",
        "paragraphs": [
          "Betterment（2026 年 6 月费率）采用分层定价：Digital 自动化投顾对满足条件账户（家庭余额 ≥ $24,000 或每月定期存入 ≥ $200）收 0.25%/年，未达标收 $5/月（小额账户须比较固定月费占本金比例）；Premium 需 $100,000 门槛、首 $1m 收 0.65%/年，提供注册理财师（CFP）人工咨询。税收亏损收割（Tax-loss harvesting）的价值因人而异，平台长期挑战在于留存适配客户并证明持续价值高于收费。",
          "2013 年 6 月支付宝与天弘基金推出的余额宝（Yu’e Bao）则揭示“分发渠道与支付习惯往往压倒组合创新”：1 元起投、内嵌高频支付入口极大拓展了参与度，但平台与持牌基金经理职责分离，且熟悉的支付界面绝不把货币市场基金变成受保障的银行存款。"
        ],
        "paragraphsEn": [
          "Betterment tiers pricing between Digital (0.25%/yr for ≥$24k balance or ≥$200/month recurring deposits, else $5/month) and Premium ($100k minimum, 0.65% on first $1m with CFP access).",
          "Yu’e Bao (Alipay + Tianhong Asset Management, June 2013) shows distribution and 1-yuan convenience can dominate portfolio novelty, while reminding users that an in-app money-market fund is not a bank deposit."
        ],
        "slideStart": 11,
        "slideEnd": 17,
        "slidePins": [
          {
            "p": 12,
            "lbl": "Slide 12 · Betterment Fees"
          },
          {
            "p": 14,
            "lbl": "Slide 14 · Yu'e Bao Distribution"
          }
        ],
        "takeawaysEn": [
          "Standalone robo-advisers (Betterment 0.25%/yr or $5/mo; Premium 0.65%) face high customer acquisition costs; embedded distribution (Yu'e Bao inside Alipay) solves acquisition at massive scale."
        ],
        "zhSummary": "独立智能投顾获客成本高、单客收费低；余额宝依托支付宝场景嵌入解决了获客与规模瓶颈。"
      },
      {
        "heading": "3. 金融网络安全：CIA 三要素、事件响应与运营韧性",
        "headingEn": "3. Financial Cybersecurity: CIA Triad, Incident Response, and Resilience",
        "paragraphs": [
          "金融网络安全围绕三项核心目标（CIA Triad）：Confidentiality（机密性：谁能看到数据）、Integrity（完整性：谁能修改数据或指令）与 Availability（可用性：服务能否持续运转）。由于资金、身份、API 与外部供应商高度互联，单点失守会迅速扩散。2026 年 10 月 30 日 Binance 热钱包被盗约 US$6.3bn 即为典型：钱包基础设施遭攻破 → 未授权流出 → 暂停提现 → 承诺以 SAFU 与自有资金赔付（但财务赔付与恢复提现服务是两项独立任务），其响应遵循“Contain（撤销权限、隔离系统）→ Trace & Freeze（追踪地址、冻结可冻结代币）→ Restore（核查后于 11 月 1 日分阶段重启）”。",
          "2025 年香港网络事件创历史新高，钓鱼（Phishing）仍主导账户与支付欺诈，恶意软件占比上升加剧终端与凭证风险。Darktrace 等异常检测软件通过学习正常行为基线发现未知威胁（如员工账号异常大批量下载客户资料），但“异常模式只是待查线索而非攻击定论”；试用评估须综合漏报、误报、人工耗时与业务中断——将每日 100 条警报降至 20 条，仅在严重攻击仍被捕获时才具商业价值。",
          "网络安全风险的三大来源：凭证被盗（员工遭钓鱼）、软件漏洞（如 2017 年 Equifax 未及时修补 Web 应用漏洞）与供应商故障（如 2024 年 7 月 CrowdStrike 更新导致 Windows 大面积宕机——即便没有黑客攻击也需要恢复演练）。依据 HKMA 监管政策手册 OR-2（Operational Resilience），机构须识别核心服务、设定最大可容忍中断时长并联合外部关键供应商实测恢复——“文件备份成功”不等于“恢复演练通过”，且备份若与生产库共用同一管理员账号，勒索软件会同时加密两份副本，必须独立隔离保护备份并定期测试恢复。"
        ],
        "paragraphsEn": [
          "Financial cybersecurity rests on Confidentiality, Integrity, and Availability. Binance’s 30 October 2026 ~US$6.3bn hot-wallet breach illustrates rapid spillover and three-stage response (contain, trace/freeze, phased restore on 1 Nov), noting that financial compensation (SAFU) is separate from restoring withdrawals.",
          "Anomaly detection (Darktrace) flags unusual patterns for review rather than proving an attack; cutting daily alerts from 100 to 20 saves work only if serious incidents are still detected. Risk stems from stolen credentials, software flaws (Equifax 2017), and vendor failures (CrowdStrike July 2024). Under HKMA OR-2, operational resilience requires separately protected backups and tested service restoration—a file copy is not a recovery test."
        ],
        "table": {
          "headers": [
            "Cyber Risk Source",
            "Course Example",
            "Core Control Lesson"
          ],
          "rows": [
            [
              "Stolen credentials",
              "员工登录凭证遭钓鱼泄露客户记录",
              "最小权限限制 + 多因素认证 + 异常监测"
            ],
            [
              "Software flaws",
              "Equifax 2017 年未修补 Web 应用漏洞",
              "及时补丁管理与暴露面收敛"
            ],
            [
              "Vendor failure",
              "CrowdStrike 2024 年 7 月更新致 Windows 中断",
              "无黑客攻击也会停服；需外部供应商协同恢复演练"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Cyber Risk Source",
            "Course Example",
            "Core Control Lesson"
          ],
          "rows": [
            [
              "Stolen credentials",
              "员工登录凭证遭钓鱼泄露客户记录",
              "最小权限限制 + 多因素认证 + 异常监测"
            ],
            [
              "Software flaws",
              "Equifax 2017 年未修补 Web 应用漏洞",
              "及时补丁管理与暴露面收敛"
            ],
            [
              "Vendor failure",
              "CrowdStrike 2024 年 7 月更新致 Windows 中断",
              "无黑客攻击也会停服；需外部供应商协同恢复演练"
            ]
          ]
        },
        "slideStart": 18,
        "slideEnd": 28,
        "slidePins": [
          {
            "p": 19,
            "lbl": "Slide 19 · CIA Triad"
          },
          {
            "p": 24,
            "lbl": "Slide 24 · Darktrace Alerts"
          },
          {
            "p": 27,
            "lbl": "Slide 27 · Ransomware MCQ"
          }
        ],
        "takeawaysEn": [
          "CIA Triad (Confidentiality, Integrity, Availability) + 3 risk sources: stolen credentials, unpatched software (Equifax 2017), and third-party vendor updates (CrowdStrike Jul 2024).",
          "Shared-credential backups get encrypted alongside production during ransomware—require immutable/segregated backups + regular restore drills; alert reduction is meaningless without checking missed incidents."
        ],
        "zhSummary": "网络安全围绕 CIA 三要素与三类风险源；同权限备份会被勒索软件一并加密，必须用权限分离的不可变隔离备份并定期演练；减少告警不能以漏报真实攻击为代价。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec12-q2",
            "badge": "Slide 27 · MCQ",
            "title": "Recovery after Ransomware"
          },
          {
            "kind": "inclass",
            "id": "ic-lec12-w2",
            "badge": "Slide 24 · Worked Calc",
            "title": "Darktrace Alert Reduction Evaluation"
          }
        ]
      },
      {
        "heading": "4. RegTech 合规科技：KYC、AML 与制裁筛查",
        "headingEn": "4. RegTech: KYC, AML, and Sanctions Screening",
        "paragraphs": [
          "RegTech 聚焦三大高频合规任务：KYC（核实身份与实际受益控制人）、AML 监控（标记可疑交易供调查）与 Sanctions screening（比对制裁名单并复核疑似命中）。银行采购合规软件旨在减少重复核对、随名单与客户信息更新保持核查时效，并保留可追溯的审计证据链（评估指标包括审核耗时、漏报案件与误报工作量）。",
          "以 WeLab Bank 移动开户（搭配 Persona 等身份核验软件的教学流程）为例：软件负责采集证件、核验与比对，但决策规则由银行设定且最终开户责任归银行。当系统标记“申请人姓名与制裁名单一致、但出生日期不符且护照号未核验”时，既不能自动拒绝，也不能因单字段不同就自动关闭警报，正确做法是核实缺失证件、记录审查依据并对未解疑点升级处理。在算力与人力瓶颈下（如积压 40 条警报而团队当日仅能审 10 条），剩余 30 条必须制定优先级与临时风控措施；AI 摘要可辅助审阅，但不能代替人工裁决身份。"
        ],
        "paragraphsEn": [
          "RegTech automates KYC, AML monitoring, and sanctions screening to cut repetitive work, stay current with list updates, and preserve audit trails. Even when using external verification software (e.g., Persona in an illustrative WeLab Bank onboarding flow), the bank sets decision rules and retains accountability.",
          "When a sanctions alert matches on name but differs on date of birth with an unverified ID, neither auto-reject nor auto-close: verify identity evidence, document the review, and escalate unresolved doubt. When 40 alerts exceed 10 daily reviews, the remaining 30 require triage and interim controls."
        ],
        "slideStart": 29,
        "slideEnd": 35,
        "slidePins": [
          {
            "p": 31,
            "lbl": "Slide 31 · KYC/AML Pipeline"
          },
          {
            "p": 34,
            "lbl": "Slide 34 · 40 vs 10 Queue"
          },
          {
            "p": 35,
            "lbl": "Slide 35 · Sanctions MCQ"
          }
        ],
        "takeawaysEn": [
          "Partial sanctions match (same name, differing DOB) must NOT be auto-cleared or blindly rejected—escalate to documented manual review using secondary identifiers.",
          "Vendor software or automation never transfers legal & compliance accountability away from the licensed financial institution."
        ],
        "zhSummary": "制裁筛查遇到同名不同出生日期时，不可自动放行也不可盲目拒单，须升级人工复核次级身份信息；外包软件绝不转移持牌机构的法律合规责任。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec12-q3",
            "badge": "Slide 35 · MCQ",
            "title": "A Possible Sanctions Match"
          },
          {
            "kind": "examA",
            "id": "examA-A15",
            "badge": "Exam A · A15",
            "title": "RegTech Sanctions Screening Alert"
          }
        ]
      },
      {
        "heading": "5. LLM 金融文本提取与时间点（Point-in-Time）防泄漏",
        "headingEn": "5. LLM Financial-Text Extraction and Point-in-Time Discipline",
        "paragraphs": [
          "LLM 可高效从财报、公告与合同条款中提取结构化预测变量，但未经人工与规则核验的草稿极易引入致命偏差：",
          "• 财报提取与时间点陷阱（衔接 Class 1）：假设公司于 2026 年 3 月 15 日首次发布 2025 财年（截至 2025 年 12 月 31 日）财报，营收由 HK$100 million 增至 HK$120 million（增速 120/100 − 1 = 20%）。若 LLM 草稿漏掉单位“million”，且将信息可用日误标为会计期末“2025 年 12 月 31 日”而非发布日“2026 年 3 月 15 日”，直接用于收益预测会造成严重的 Look-ahead bias（前视偏差）。提取后的特征仍须通过样本外测试（Classes 2–4）验证相对基准模型是否真正改善预测。",
          "• 赎回条款提取陷阱（衔接 Classes 9–10）：若原文写明“仅获批商业账户持有人可申请直接美元赎回；15:00 HKSAR 后收到的完整申请于下一工作日处理”，而 LLM 草稿错写成“任何代币持有人均可申请”且“下一工作日银行资金即可到账”，就会直接误导企业财资流动性决策（“开始处理”不等于“银行资金到账”）。"
        ],
        "paragraphsEn": [
          "LLMs accelerate extracting structured fields from filings and policies, but unchecked drafts create severe errors. For a filing published 15 March 2026 reporting FY2025 revenue of HK$120m vs. HK$100m (growth = 120/100 − 1 = 20%), omitting the “million” unit or dating availability to fiscal year-end (31 Dec 2025) instead of publication date (15 Mar 2026) introduces Class 1 look-ahead bias.",
          "Similarly, misreading a redemption policy as open to “any token holder” or promising “cash in the bank next business day” (when the text only says approved business accounts and “processed next business day”) undermines treasury decisions. Extracted predictors still require out-of-sample testing (Classes 2–4)."
        ],
        "formula": {
          "en": "Revenue Growth = <span class=\"math-frac\"><span class=\"num\">120</span><span class=\"den\">100</span></span> &minus; 1 = 20% &nbsp; (Point-in-Time Available: 15 Mar 2026, NOT 31 Dec 2025)",
          "zh": "LLM 提取指标必须核对单位、保留原文溯源并严格以“首次发布日”为可用时点"
        },
        "slideStart": 36,
        "slideEnd": 38,
        "slidePins": [
          {
            "p": 36,
            "lbl": "Slide 36 · LLM Data Audit SA"
          },
          {
            "p": 38,
            "lbl": "Slide 38 · LLM Terms Audit SA"
          }
        ],
        "takeawaysEn": [
          "Audit LLM financial extractions for point-in-time filing dates, units, and hallucinations; audit LLM redemption summaries against exact legal clauses (cut-off times, institutional-only gates, fee caps)."
        ],
        "zhSummary": "审计 LLM 财报提取重点查公告日期、单位与幻觉；审计 LLM 赎回条款摘要必须核对原始法律条文中的截单时间、机构准入门槛与费用上限。",
        "linkedQuestions": [
          {
            "kind": "inclass",
            "id": "ic-lec12-sa1",
            "badge": "Slide 36 · Short Answer",
            "title": "LLM Audit: Financial-Data Extraction"
          },
          {
            "kind": "inclass",
            "id": "ic-lec12-sa2",
            "badge": "Slide 38 · Short Answer",
            "title": "LLM Audit: Reading of Redemption Terms"
          }
        ]
      },
      {
        "heading": "6. FinTech 公司分析六维画布与全课程综合",
        "headingEn": "6. Six-Row FinTech Case Canvas and Course Synthesis",
        "paragraphs": [
          "Slide 39 将整门课程的商业分析沉淀为一张六维画布：一份扎实的 FinTech 案例分析必须打通全部六行之间的逻辑闭环，而不能停留在公司发展史或技术名词罗列。",
          "回看全课程两部分：Block 1（Classes 1–5，AI in Finance）聚焦用严格无泄漏的机器学习流程预测收益，并结合波动、回撤与交易成本评估组合绩效；Block 2（Classes 6–12，FinTech）聚焦拆解金融产品流程、收入成本结构、法律权利归属与风控监管边界。两者在欺诈检测、信用评分校准、AML 警报排序与 LLM 金融文本因子提取中深度汇合。"
        ],
        "paragraphsEn": [
          "The six-row FinTech canvas connects customer friction, workflow, genuine technology need, unit economics, risk/regulation, and competitive moat—moving beyond company history or buzzword lists.",
          "Course synthesis: Block 1 (Classes 1–5) covers AI return prediction and portfolio evaluation; Block 2 (Classes 6–12) covers FinTech products, revenues, costs, and financial claims. Both blocks converge in fraud screening, credit calibration, AML prioritization, and LLM-extracted predictors."
        ],
        "table": {
          "headers": [
            "Canvas Row",
            "Core Evidence Required"
          ],
          "rows": [
            [
              "1. Customer problem",
              "降低了谁的何种摩擦或损失，量化幅度如何？"
            ],
            [
              "2. Product workflow",
              "从首次点击到最终结算或服务履约全流程如何运转？"
            ],
            [
              "3. Technology",
              "哪一步真正离不开数据、AI、API、云或区块链？"
            ],
            [
              "4. Economics",
              "谁付费、谁出资、哪些因素驱动边际贡献（contribution margin）？"
            ],
            [
              "5. Risk & regulation",
              "谁可能受损、哪项控制负责防范、谁承担最终监管责任？"
            ],
            [
              "6. Competitive advantage",
              "哪些壁垒是传统银行、大平台或新进入者难以复制的？"
            ]
          ]
        },
        "tableEn": {
          "headers": [
            "Canvas Row",
            "Core Evidence Required"
          ],
          "rows": [
            [
              "1. Customer problem",
              "降低了谁的何种摩擦或损失，量化幅度如何？"
            ],
            [
              "2. Product workflow",
              "从首次点击到最终结算或服务履约全流程如何运转？"
            ],
            [
              "3. Technology",
              "哪一步真正离不开数据、AI、API、云或区块链？"
            ],
            [
              "4. Economics",
              "谁付费、谁出资、哪些因素驱动边际贡献（contribution margin）？"
            ],
            [
              "5. Risk & regulation",
              "谁可能受损、哪项控制负责防范、谁承担最终监管责任？"
            ],
            [
              "6. Competitive advantage",
              "哪些壁垒是传统银行、大平台或新进入者难以复制的？"
            ]
          ]
        },
        "slideStart": 39,
        "slideEnd": 40,
        "slidePins": [
          {
            "p": 39,
            "lbl": "Slide 39 · 6-Row FinTech Canvas"
          }
        ],
        "takeawaysEn": [
          "Apply the 6-Row FinTech Case Canvas across any exam case: Economic Function → Architecture/Rails → Unit Economics → Key Risks → Controls & Regulation → Measurable Evidence."
        ],
        "zhSummary": "用六行金融科技案例画布（金融功能 → 技术架构 → 单位经济 → 核心风险 → 控制与监管 → 可量化证据）统领全课程案例分析题。"
      }
    ],
    "examTraps": [
      "风险意愿（Willingness）≠ 风险承受能力（Capacity）：一年后付购房首付的短期刚性资金即使客户自选高风险偏好，也绝不能配置高股票权重。",
      "再平衡成本算例（衔接 Class 5）：40/60 偏离至 50/50 需卖 10% + 买 10% = 20% 双向换手，按单边 10 bp 计成本为 2 bp（0.02%），切勿漏算买或卖的一边。",
      "余额宝等内嵌支付 App 的货币市场基金不是受保障银行存款，平台分发与持牌基金经理角色独立。",
      "网络中断不一定源于黑客攻击：CrowdStrike 2024 年 7 月更新故障证明外部供应商升级失败同样构成重大运营韧性风险。",
      "勒索软件与备份隔离：生产库与备份共用同一管理员账号时，加密攻击会同时锁死两份副本；文件拷贝成功不等于通过恢复测试（HKMA OR-2）。",
      "制裁名单部分命中（姓名同、生日异、证件未验）：绝不能自动拒客，也绝不能自动关单，必须核验缺失证件、留痕并升级未解疑点。",
      "Darktrace 警报缩减陷阱：日警报从 100 降到 20 只有在“未漏掉严重攻击”的前提下才算有效，单看警报数下降毫无意义。",
      "LLM 财报提取两大高频错误：漏掉数量级单位（million），以及将信息可用日误标为财年末（31 Dec）而非首次发布日（15 Mar）导致前视偏差。",
      "LLM 条款解读陷阱：“下一工作日处理（processed）”不等于“下一工作日银行资金到账（cash available in bank）”。"
    ],
    "nextBridge": "全课程 12 讲至此闭环：期末备考应将 Block 1（Classes 1–5：防时间泄漏、样本外验证、偏差-方差权衡、排序与点预测分离、净收益与交易成本）与 Block 2（Classes 6–12：交易量 ≠ 收入、授权 ≠ 结算、链上记录 ≠ 法律确权、风险与资金归属识别、六维画布）贯通运用。",
    "classroomContext": [
      "（课堂说明性视角）讲师指出 AI 同时降低了黑客攻击门槛与初级编程门槛，使得网络安全与金融合规（因规则高频更新且需人类担责）成为难以被完全替代的核心能力领域。",
      "（课堂说明性演进）讲师回顾了金融文本分析的三代演进——从早期词典计数、LDA 主题模型到当代 LLM 信息提取，强调 LLM 极大降低了非结构化财报与新闻转化为预测因子的门槛，但仍须严格把关数据准确度与发布时点。"
    ],
    "pdfPath": "resources/slides/Lec12_Robo_Cybersecurity_and_RegTech.pdf",
    "totalSlides": 40
  }
];
