window.EF5560_LESSONS_BLOCK2 = [
  {
    "id": "c06-1",
    "block": "Block 2",
    "classNum": 6,
    "classTitle": "FinTech Overview & Blockchain",
    "priority": true,
    "shortTitle": "6.1 FinTech Layers & Cost Structure",
    "title": "金融服务职能、成本来源与 FinTech 商业分层",
    "slidesRef": "Lec06 · Slides 02–14",
    "concepts": [
      {
        "headEn": "Why Financial Services Are Costly",
        "bodyEn": "Three core frictions: Information (verifying ownership and repayment capacity), Processing (handling documents and exceptions even for small accounts), and Coordination (reconciling separate records across firms).",
        "bodyZh": "三大成本来源：信息核验、单据与异常处理、以及跨机构对账协调。"
      },
      {
        "headEn": "Transaction Volume ≠ Fee Revenue ≠ Profit",
        "bodyEn": "Payment volume measures money processed; revenue is the fee earned. Processing, customer support, fraud losses, and compliance must still be paid.",
        "bodyZh": "交易量不是收入，收入也不是利润；须扣除处理、客服、欺诈与合规成本。"
      },
      {
        "headEn": "Three Functions of Money",
        "bodyEn": "Medium of exchange (accepted in payment), unit of account (prices and debts stated in it), and store of value (carries purchasing power forward).",
        "bodyZh": "货币三职能：交易媒介、计价单位、价值储藏。"
      }
    ],
    "workedExample": {
      "title": "验证成本下降对单笔贷款预期利润的影响（Lec06 Slide 53）",
      "formulaHtml": "<span class=\"math-tag\">Expected Profit</span> = Interest Income − Funding &amp; Credit Loss − Verification &amp; Servicing Cost",
      "given": "1 年期贷款 RMB 100,000，年利率 8%（利息 RMB 8,000）；资金与预期信用损失合计 RMB 6,000；引入共享验证前后的核验与服务成本分别为 RMB 1,500 与 RMB 1,000。",
      "steps": "引入前预期利润 = 8,000 − 6,000 − 1,500 = RMB 500；引入后预期利润 = 8,000 − 6,000 − 1,000 = RMB 1,000。结论：即使借款人违约风险不变，降低核验与处理成本也能直接提升单笔利润。",
      "titleZh": "验证成本下降对单笔贷款预期利润的影响（Lec06 Slide 53）",
      "givenZh": "1 年期贷款 RMB 100,000，年利率 8%（利息 RMB 8,000）；资金与预期信用损失合计 RMB 6,000；引入共享验证前后的核验与服务成本分别为 RMB 1,500 与 RMB 1,000。",
      "stepsZh": "引入前预期利润 = 8,000 − 6,000 − 1,500 = RMB 500；引入后预期利润 = 8,000 − 6,000 − 1,000 = RMB 1,000。结论：即使借款人违约风险不变，降低核验与处理成本也能直接提升单笔利润。",
      "titleEn": "Verification Cost Reduction and Loan Profit (Lec06 Slide 53)",
      "givenEn": "One-year RMB 100,000 loan at 8% interest (RMB 8,000). Funding + ECL = RMB 6,000. Verification & servicing cost drops from RMB 1,500 to RMB 1,000.",
      "stepsEn": "Before: 8,000 − 6,000 − 1,500 = RMB 500. After: 8,000 − 6,000 − 1,000 = RMB 1,000. Lower processing cost lifts profit even when default risk stays unchanged.",
      "formulaHtmlEn": "<span class=\"math-tag\">Expected Profit</span> = Interest Income − Funding &amp; Credit Loss − Verification &amp; Servicing Cost",
      "formulaHtmlZh": "预期利润 = 利息收入 − 资金与信用损失 − 验证与服务成本"
    },
    "distinction": {
      "titleEn": "Lower Processing Cost ≠ Lower Borrower Default Risk",
      "bodyEn": "Faster digital verification can lift expected loan profit (e.g., RMB 500 → RMB 1,000 when verification cost drops from 1,500 to 1,000) even when underlying default risk stays unchanged.",
      "bodyZh": "流程提速与降本可提升单笔利润，但本身不改变借款人的底层信用违约风险。"
    },
    "cases": [
      {
        "nameEn": "Shared Interbank Ledger (U.S. Banks)",
        "pointEn": "When contracts and funding stay unchanged, consistent shared records primarily cut staff time spent reconciling inconsistent records.",
        "pointZh": "合同与资金不变时，共享一致账本的核心收益是减少跨行对账与排错成本。"
      }
    ],
    "check": {
      "id": "chk-c06-1",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "共享账本对美国银行间支付的预期收益",
      "titleEn": "A Shared Ledger for US Banks",
      "stemEn": "Several US banks consider a shared ledger to replace separate records of the same interbank payments. The payment contracts and funding arrangements stay unchanged. Which benefit should they expect from consistent shared records?",
      "stemZh": "几家美国银行考虑用共享账本替代各自独立的银行间支付记录，支付合同与资金安排不变。他们最应预期获得哪项收益？",
      "hint": "合同和资金安排未变，共享一致记录最直接减少的是哪类运营摩擦？",
      "options": [
        {
          "key": "A",
          "en": "Each bank needs less funding because payment obligations disappear.",
          "zh": "因支付义务消失，各银行所需资金减少。"
        },
        {
          "key": "B",
          "en": "Counterparty default losses become the platform operator's responsibility.",
          "zh": "对手方违约损失转移给平台运营方。"
        },
        {
          "key": "C",
          "en": "Staff spend less time comparing inconsistent records and resolving discrepancies.",
          "zh": "员工花在比对不一致账目和解决对账差异上的时间减少。"
        },
        {
          "key": "D",
          "en": "Every customer payment becomes an insured bank deposit.",
          "zh": "每笔客户支付都自动变为受保险的银行存款。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Shared, consistent records directly reduce manual reconciliation work and discrepancy resolution across participating banks without altering underlying funding or credit obligations.",
      "whyCorrectZh": "共享一致账本最直接的收益是减少多机构间重复对账和排查差异的人力与时间成本，而不会消除支付义务或转移违约责任。",
      "distractors": [
        {
          "key": "A",
          "en": "Payment obligations and funding needs remain unchanged.",
          "zh": "底层支付义务并未消失。"
        },
        {
          "key": "B",
          "en": "Shared software does not absorb counterparty credit losses.",
          "zh": "账本平台不替银行承担对手方违约损失。"
        },
        {
          "key": "D",
          "en": "Deposit insurance depends on legal banking rules, not ledger technology.",
          "zh": "存款保险由法律制度决定。"
        }
      ]
    },
    "titleEn": "Financial Services, Cost Drivers & FinTech Economics",
    "titleZh": "金融服务职能、成本来源与 FinTech 商业分层"
  },
  {
    "id": "c06-2",
    "block": "Block 2",
    "classNum": 6,
    "classTitle": "FinTech Overview & Blockchain",
    "priority": true,
    "shortTitle": "6.2 Hashing, Signatures & Access Control",
    "title": "区块链核心机制：哈希、数字签名、双花与访问控制",
    "slidesRef": "Lec06 · Slides 15–31",
    "concepts": [
      {
        "headEn": "Ledgers, Blockchains & Tokens",
        "bodyEn": "A ledger records balances or obligations; a blockchain links record batches using hashes and agreed consensus rules; a token is a digital unit on that ledger (a shared invoice ledger need not have a token).",
        "bodyZh": "账本记录权属义务，区块链用哈希与共识维护共享历史，共享发票账本无需发币。"
      },
      {
        "headEn": "Private Keys, Public Keys & Digital Signatures",
        "bodyEn": "A private key signs the message hash; the public key lets others verify authorization and message integrity without learning the private key. Changing \"1 token\" to \"10 tokens\" changes the hash and invalidates the signature.",
        "bodyZh": "私钥签名、公钥验签，证明授权来源与消息完整，但不能证明账户余额充足。"
      },
      {
        "headEn": "Confirmations & Access-Control Failures",
        "bodyEn": "Waiting for more blocks reduces reorganization risk but never removes FX or custody risk. Dual approval fails if two approvers share one administrator password—separate credentials and restrict permission changes.",
        "bodyZh": "多区块确认降回滚风险但不除汇率/托管风险；双人审批必须独立凭证并限制权限变更。"
      }
    ],
    "workedExample": {
      "title": "无代码数字签名验证演示（Lec06 Slide 22）",
      "formulaHtml": "Signature = Sign(Hash(Message A), PrivateKey<sub>Alice</sub>) &nbsp;→&nbsp; Verify(PublicKey<sub>Alice</sub>)",
      "given": "Message A 为 \"Alice pays Bob 1 token\"，Message B 被篡改为 \"Alice pays Bob 10 tokens\"。",
      "steps": "Step 1：Alice 用私钥对 Message A 的哈希签名；Step 2：Bob 用 Alice 公钥验签通过；Step 3：若金额从 1 改为 10，消息哈希完全变化，旧签名在验签时立即失败。",
      "titleZh": "无代码数字签名验证演示（Lec06 Slide 22）",
      "givenZh": "Message A 为 \"Alice pays Bob 1 token\"，Message B 被篡改为 \"Alice pays Bob 10 tokens\"。",
      "stepsZh": "Step 1：Alice 用私钥对 Message A 的哈希签名；Step 2：Bob 用 Alice 公钥验签通过；Step 3：若金额从 1 改为 10，消息哈希完全变化，旧签名在验签时立即失败。",
      "titleEn": "A Signature Exercise Without Code (Lec06 Slide 22)",
      "givenEn": "Message A: \"Alice pays Bob 1 token.\" Message B: \"Alice pays Bob 10 tokens.\"",
      "stepsEn": "Step 1: Alice signs Hash(Message A) with her private key. Step 2: Bob verifies with Alice's public key. Step 3: Changing 1 to 10 alters the hash so the old signature fails immediately.",
      "formulaHtmlEn": "Signature = Sign(Hash(Message A), PrivateKey<sub>Alice</sub>) &nbsp;→&nbsp; Verify(PublicKey<sub>Alice</sub>)",
      "formulaHtmlZh": "数字签名 = 用发送方私钥对消息哈希加密签名 → 接收方用公钥验证真实性与完整性"
    },
    "distinction": {
      "titleEn": "Unchanged File Hash ≠ Physical Delivery or Creditworthiness",
      "bodyEn": "A hash confirms a file has not changed since registration; it does not prove goods were shipped or that the buyer/borrower can repay.",
      "bodyZh": "文件哈希未改仅证上传后未篡改，不证货物真实交付或借款人有还款能力。"
    },
    "cases": [
      {
        "nameEn": "When a Shared Ledger Is Useful",
        "pointEn": "Useful when multiple independent organizations update the same records, disagreements create costly delays, and they can agree on governance and correction rules.",
        "pointZh": "仅在多方共享权威状态、对账痛点大且治理规则达成一致时才有价值。"
      }
    ],
    "check": {
      "id": "chk-c06-2",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "托管审批与访问权限隔离",
      "titleEn": "Custody and Access Control",
      "stemEn": "A US asset manager requires two employees to approve a crypto transfer, but both approval accounts share one administrator password. Which change most directly improves control over unauthorized transfers?",
      "stemZh": "某美国资管公司要求两名员工共同审批加密资产转账，但两个审批账号共用同一管理员密码。哪项改进最直接提升防未授权转账控制？",
      "hint": "共用凭证会让双人审批失效，核心是分离凭证与限制权限变更。",
      "options": [
        {
          "key": "A",
          "en": "Increase the number of approvers using the same administrator account.",
          "zh": "在共用同一管理员账号的前提下增加审批人数。"
        },
        {
          "key": "B",
          "en": "Separate approval credentials and restrict who can change access permissions.",
          "zh": "分离各自独立的审批凭证，并严格限制权限修改人。"
        },
        {
          "key": "C",
          "en": "Move the assets to a blockchain with lower transaction fees.",
          "zh": "将资产转移至手续费更低的区块链。"
        },
        {
          "key": "D",
          "en": "Produce a more detailed monthly report after transfers have occurred.",
          "zh": "在转账发生后生成更详尽的月度报告。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "True dual control requires independent credentials for each approver and strict separation of administrative privilege changes.",
      "whyCorrectZh": "真正的双人复核必须保证审批人凭证相互独立，并对权限配置实行最小权限隔离。",
      "distractors": [
        {
          "key": "A",
          "en": "Adding approvers under one shared password still leaves a single point of compromise.",
          "zh": "共用密码下增加人数仍是单点失陷风险。"
        },
        {
          "key": "C",
          "en": "Lower network fees do not fix internal access-control flaws.",
          "zh": "手续费高低与内部授权控制无关。"
        },
        {
          "key": "D",
          "en": "Post-transfer reports detect losses too late; crypto transfers are irreversible.",
          "zh": "事后月报无法阻止不可逆的链上盗转。"
        }
      ]
    },
    "titleEn": "Hashing, Public/Private Keys, Consensus & Access Control",
    "titleZh": "区块链核心机制：哈希、数字签名、共识与访问控制"
  },
  {
    "id": "c06-3",
    "block": "Block 2",
    "classNum": 6,
    "classTitle": "FinTech Overview & Blockchain",
    "priority": true,
    "shortTitle": "6.3 Trade Finance, Kinexys & TradeLens",
    "title": "SAFE 应收账款重复融资、JPMorgan、Broadridge 与 TradeLens",
    "slidesRef": "Lec06 · Slides 32–54",
    "concepts": [
      {
        "headEn": "SAFE Export Receivables Financing",
        "bodyEn": "Preventing duplicate financing requires a common, up-to-date record of outstanding loans across participating banks alongside verified trade documents—not just an unchanged invoice hash.",
        "bodyZh": "防重复融资须由参与银行共同维护并更新存量融资记录，并执行累计融资上限（如 80%）。"
      },
      {
        "headEn": "Shenzhen Electronic Invoices",
        "bodyEn": "Blocking duplicate expense claims requires an up-to-date reimbursement status linked to the invoice ID, not merely an immutable PDF file.",
        "bodyZh": "防重复报销依赖实时更新的“已报销状态”，而非单纯的文件未篡改。"
      },
      {
        "headEn": "Why TradeLens Discontinued",
        "bodyEn": "Maersk cited insufficient global industry collaboration and commercial viability: each participant bears integration costs, and competitors hesitate to share sensitive data under a rival-led operator.",
        "bodyZh": "竞争对手担忧商业数据敏感性与治理中立性，接入不足导致网络效应无法成立而停运。"
      }
    ],
    "workedExample": {
      "title": "应收账款累计 80% 融资上限计算（Lec06 Slide 37）",
      "formulaHtml": "<span class=\"math-tag\">Remaining Capacity</span> = (Receivable Face Value × 80%) − Total Recorded Bank Financing",
      "given": "出口应收账款面额 RMB 1,000,000，累计融资上限 80%，Bank A 已在共享平台登记放款 RMB 600,000。",
      "steps": "总上限 = 1,000,000 × 80% = RMB 800,000；Bank B 最多可再放款 = 800,000 − 600,000 = RMB 200,000（且仍须独立审核信用与回款风险）。",
      "titleZh": "应收账款累计 80% 融资上限计算（Lec06 Slide 37）",
      "givenZh": "出口应收账款面额 RMB 1,000,000，累计融资上限 80%，Bank A 已在共享平台登记放款 RMB 600,000。",
      "stepsZh": "总上限 = 1,000,000 × 80% = RMB 800,000；Bank B 最多可再放款 = 800,000 − 600,000 = RMB 200,000（且仍须独立审核信用与回款风险）。",
      "titleEn": "Duplicate Receivables Financing: 80% Advance Cap (Lec06 Slide 37)",
      "givenEn": "One verified export receivable of RMB 1,000,000, aggregate 80% advance cap, Bank A has already lent RMB 600,000.",
      "stepsEn": "Total aggregate cap = 80% × RMB 1,000,000 = RMB 800,000. Remaining capacity for Bank B = 800,000 − 600,000 = RMB 200,000 (credit assessment still required).",
      "formulaHtmlEn": "<span class=\"math-tag\">Remaining Capacity</span> = (Receivable Face Value × 80%) − Total Recorded Bank Financing",
      "formulaHtmlZh": "剩余可融额度 = (应收账款面额 × 80% 上限) − 共享账本已记录的全部银行融资"
    },
    "distinction": {
      "titleEn": "Observed Pilot Speedup (No Control Group) ≠ Proven Causal Credit Gain",
      "bodyEn": "Cutting handling time (40 → 25 min) and reconciliation cases (12% → 4%) while defaults move 2.0% → 2.1% without a control group shows operational improvement, not lower credit risk or causal proof.",
      "bodyZh": "无对照组试点观察到流程改善，但未确立信用风险下降或因果效应。"
    },
    "cases": [
      {
        "nameEn": "J.P. Morgan Kinexys & Broadridge DLR",
        "pointEn": "Kinexys cuts idle corporate cash ($2.0m → $1.2m at 4% saves $32k/yr); Broadridge DLR settles intraday repo ($300k setup / $120k net annual saving = 2.5-yr payback).",
        "pointZh": "Kinexys 减少跨时区闲置现金；Broadridge DLR 用于日内回购结算。"
      }
    ],
    "check": {
      "id": "chk-c06-3",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "中国出口贸易融资放贷前核心核查",
      "titleEn": "Export Finance in China",
      "stemEn": "A Chinese exporter submits an invoice recorded on a shared blockchain platform. A bank is considering a loan against the unpaid invoice. Which check is most important before the bank lends?",
      "stemZh": "某中国出口商提交了记录在共享区块链平台上的发票，银行考虑据此放贷。放贷前最重要的核查是哪项？",
      "hint": "既要核验真实贸易背景单证，也要查清该应收账款上是否已有其他银行登记融资。",
      "options": [
        {
          "key": "A",
          "en": "Confirm only that the uploaded file has remained unchanged.",
          "zh": "仅确认上传的文件未发生修改。"
        },
        {
          "key": "B",
          "en": "Use the platform's user count as evidence of the exporter's credit quality.",
          "zh": "用平台用户数作为出口商信用质量的证据。"
        },
        {
          "key": "C",
          "en": "Accept the invoice because all participating banks use the same software.",
          "zh": "因所有参与银行使用同一软件而直接接受发票。"
        },
        {
          "key": "D",
          "en": "Verify the trade documents and check financing already linked to the receivable.",
          "zh": "核验贸易单证真实性并查询该应收账款已关联的存量融资。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "Preventing fraud and duplicate financing requires verifying underlying trade documentation alongside checking all existing loans already linked to that receivable.",
      "whyCorrectZh": "防骗贷与防重复融资必须双管齐下：核验底层真实贸易单据，并查询该应收账款名下已登记的全部融资记录。",
      "distractors": [
        {
          "key": "A",
          "en": "File immutability alone does not stop duplicate pledging or fake invoices.",
          "zh": "仅文件未改防不了虚假贸易或重复质押。"
        },
        {
          "key": "B",
          "en": "Platform scale says nothing about an individual exporter's creditworthiness.",
          "zh": "平台规模不代表单个企业的还款能力。"
        },
        {
          "key": "C",
          "en": "Shared software is a tool, not a substitute for underwriting checks.",
          "zh": "统一软件不能替代银行授信尽调。"
        }
      ]
    },
    "titleEn": "SAFE Receivables, Shenzhen e-Invoices, Kinexys, DLR & TradeLens",
    "titleZh": "SAFE 应收账款、深圳电子发票与机构账本案例"
  },
  {
    "id": "c07-1",
    "block": "Block 2",
    "classNum": 7,
    "classTitle": "Bitcoin and Ethereum",
    "priority": false,
    "shortTitle": "7.1 Bitcoin Supply, Forks & Treasury Cos",
    "title": "比特币发行机制、减半、硬分叉与 Strategy 财库模式",
    "slidesRef": "Lec07 · Slides 02–18",
    "concepts": [
      {
        "headEn": "Predetermined Issuance & Halving",
        "bodyEn": "Total supply approaches 21 million BTC; block subsidy halves every 210,000 blocks (~4 years). Scarcity limits supply—it does not guarantee demand or price. Limited block space creates a fee market.",
        "bodyZh": "总量逼近 2,100 万枚，每 21 万块补贴减半；稀缺性限制供给但不保证价格上涨。"
      },
      {
        "headEn": "2017 Hard Fork (BTC vs. BCH)",
        "bodyEn": "BTC and BCH shared transaction history before August 2017, then followed separate rules, transactions, and market prices afterward.",
        "bodyZh": "分叉前共享历史，分叉后两条链的规则、后续交易与市场价格完全独立。"
      },
      {
        "headEn": "Hardware Wallets (Ledger) & Self-Custody",
        "bodyEn": "Assets stay on the blockchain while the device isolates private-key signing from internet-connected computers. Customers still bear recovery responsibility and must verify what they sign.",
        "bodyZh": "硬件钱包通过隔离签名提升防盗安全，但持有人自负助记词恢复与防钓鱼责任。"
      },
      {
        "headEn": "Bitcoin Treasury Companies (Strategy)",
        "bodyEn": "Issuing shares above NAV raises NAV per share (accretive); issuing below NAV dilutes it. Even if BTC price stays flat, a collapsing equity premium (e.g., $150m → $100m) inflicts a −33.3% shareholder loss.",
        "bodyZh": "溢价增发增厚每股 NAV，折价增发摊薄；币价横盘但溢价消失仍致股东巨亏。"
      }
    ],
    "workedExample": {
      "title": "溢价增发新股购币对每股 NAV 的增厚效应（Lec07 Slide 15）",
      "formulaHtml": "<span class=\"math-tag\">New NAV / Share</span> = <span class=\"math-frac\"><span class=\"num\">Existing BTC Holdings + New Equity Raised</span><span class=\"den\">Existing Shares + New Shares Issued</span></span>",
      "given": "公司原持 $100M 比特币，10M 股，无负债（原 NAV = $10/股）。以每股 $15 增发 1M 股募资 $15M 全部买币。",
      "steps": "新资产 = $115M，新股本 = 11M 股 → 新 NAV/股 = $115M / 11M = $10.45（高于原 $10，增厚原股东资产）；若低于 $10 增发则会摊薄。",
      "titleZh": "溢价增发新股购币对每股 NAV 的增厚效应（Lec07 Slide 15）",
      "givenZh": "公司原持 $100M 比特币，10M 股，无负债（原 NAV = $10/股）。以每股 $15 增发 1M 股募资 $15M 全部买币。",
      "stepsZh": "新资产 = $115M，新股本 = 11M 股 → 新 NAV/股 = $115M / 11M = $10.45（高于原 $10，增厚原股东资产）；若低于 $10 增发则会摊薄。",
      "titleEn": "Issuing Shares Above NAV per Share (Lec07 Slide 15)",
      "givenEn": "Company holds $100m of Bitcoin, 10m shares, no liabilities (NAV = $10/share). Issues 1m new shares at $15 each to buy $15m of Bitcoin.",
      "stepsEn": "New assets = $115m, new shares = 11m → new NAV/share = $115m / 11m = $10.45 (accretive; issuing below $10 would dilute existing holders).",
      "formulaHtmlEn": "<span class=\"math-tag\">New NAV / Share</span> = <span class=\"math-frac\"><span class=\"num\">Existing BTC Holdings + New Equity Raised</span><span class=\"den\">Existing Shares + New Shares Issued</span></span>",
      "formulaHtmlZh": "增发后每股净资产 = (原有比特币资产 + 增发募资) / (原有股本 + 新发行股本)"
    },
    "distinction": {
      "titleEn": "Block Subsidy Halving ≠ 50% Drop in Total Miner Revenue",
      "bodyEn": "Halving cuts only the block subsidy, not transaction fees. If subsidies are 80% of revenue and fees 20%, total revenue falls 40% (not 50%).",
      "bodyZh": "减半只砍区块补贴不砍交易费；补贴占 80% 时总收入下降 40%。"
    },
    "cases": [
      {
        "nameEn": "IREN: Mining to AI Infrastructure",
        "pointEn": "Shifts from volatile Bitcoin mining rewards toward contracted AI computing services, leveraging power and data-center sites while taking on heavy capex.",
        "pointZh": "矿企依托电力与机房资源向合约制 AI 算力基础设施转型。"
      }
    ],
    "check": {
      "id": "chk-c07-1",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "减半对矿工总收入的百分比影响",
      "titleEn": "A Halving and Miner Revenue",
      "stemEn": "Before a hypothetical halving, block subsidies provide 80% of a miner's revenue and transaction fees provide 20%. The subsidy halves. The coin price, fee revenue, and number of blocks mined stay unchanged. By what percentage does total revenue fall?",
      "stemZh": "某假想减半前，区块补贴占矿工收入的 80%，交易手续费占 20%。补贴减半后，币价、手续费收入与出块数不变。矿工总收入下降多少百分比？",
      "hint": "只有占 80% 的区块补贴减半（降为 40%），占 20% 的手续费保持不变。",
      "options": [
        {
          "key": "A",
          "en": "20%",
          "zh": "20%"
        },
        {
          "key": "B",
          "en": "40%",
          "zh": "40%"
        },
        {
          "key": "C",
          "en": "50%",
          "zh": "50%"
        },
        {
          "key": "D",
          "en": "80%",
          "zh": "80%"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Subsidy falls from 80% to 40% while fees stay at 20%, so total revenue falls from 100% to 60%—a 40% drop.",
      "whyCorrectZh": "区块补贴从 80% 减半为 40%，手续费仍为 20%，总收入从 100% 降至 60%，总降幅为 40%。",
      "distractors": [
        {
          "key": "A",
          "en": "20% is the unchanged fee share, not the revenue drop.",
          "zh": "20% 是手续费占比。"
        },
        {
          "key": "C",
          "en": "50% would only happen if 100% of revenue came from block subsidies.",
          "zh": "只有全部收入都是补贴时总收入才会降 50%。"
        },
        {
          "key": "D",
          "en": "80% is the pre-halving subsidy share, not the drop.",
          "zh": "80% 是减半前补贴占比。"
        }
      ]
    },
    "titleEn": "Bitcoin Issuance, 2017 Fork, Self-Custody & Treasury Companies",
    "titleZh": "比特币减半、硬分叉、硬件钱包与财库公司"
  },
  {
    "id": "c07-2",
    "block": "Block 2",
    "classNum": 7,
    "classTitle": "Bitcoin and Ethereum",
    "priority": false,
    "shortTitle": "7.2 Smart Contracts, Oracles & Staking",
    "title": "智能合约执行、预言机数据风险与 ETH 质押回报",
    "slidesRef": "Lec07 · Slides 19–34",
    "concepts": [
      {
        "headEn": "Smart Contracts & Oracle Risk",
        "bodyEn": "A smart contract executes code faithfully based on submitted inputs; it cannot independently verify physical delivery or off-chain reality. An incorrect oracle entry triggers payment automatically.",
        "bodyZh": "智能合约严格按输入执行，无法核验线下事实；预言机数据出错会直接触发错误付款。"
      },
      {
        "headEn": "ETH Staking & Dollar Return",
        "bodyEn": "Validators commit ETH and earn ETH rewards (subject to penalties and withdrawal delays). Earning more ETH does NOT guarantee a positive US-dollar return if ETH's price falls.",
        "bodyZh": "质押奖励以 ETH 发放，若币价跌幅超过质押率，美元计价依然亏损。"
      },
      {
        "headEn": "ETH Supply & Layer-2 Rollups",
        "bodyEn": "ETH supply reflects both issuance and fee burning (supply need not fall every period). Rollups batch transactions to share Ethereum settlement costs, while introducing separate bridge/operator availability dependencies.",
        "bodyZh": "ETH 供给同时受增发与销毁影响；Rollups 批量分摊主网结算费，但依赖二层运营可用性。"
      }
    ],
    "workedExample": {
      "title": "ETH 质押收益与美元总回报（Lec07 Slide 25）",
      "formulaHtml": "<span class=\"math-tag\">Ending USD</span> = ETH<sub>0</sub> × (1 + Staking Yield) × P<sub>new</sub> &nbsp;|&nbsp; <span class=\"math-tag\">USD Return</span> = <span class=\"math-frac\"><span class=\"num\">Ending USD</span><span class=\"den\">Initial USD</span></span> − 1",
      "given": "质押 10 ETH（单价 $2,000，初始本金 $20,000），一年净质押收益 4%（得 10.4 ETH），同期 ETH 价格跌 20% 至 $1,600。",
      "steps": "期末美元价值 = 10 × 1.04 × 1,600 = $16,640；美元回报率 = 16,640 / 20,000 − 1 = −16.8%。可见币数增加并不保证美元正收益。",
      "titleZh": "ETH 质押收益与美元总回报（Lec07 Slide 25）",
      "givenZh": "质押 10 ETH（单价 $2,000，初始本金 $20,000），一年净质押收益 4%（得 10.4 ETH），同期 ETH 价格跌 20% 至 $1,600。",
      "stepsZh": "期末美元价值 = 10 × 1.04 × 1,600 = $16,640；美元回报率 = 16,640 / 20,000 − 1 = −16.8%。可见币数增加并不保证美元正收益。",
      "titleEn": "Staking Yield vs. US-Dollar Return (Lec07 Slide 25)",
      "givenEn": "Stake 10 ETH worth $2,000 each ($20,000 initial). Net staking adds 4% ETH (10.4 ETH), while ETH price drops 20% to $1,600.",
      "stepsEn": "Ending value = 10 × 1.04 × $1,600 = $16,640; Dollar return = 16,640 / 20,000 − 1 = −16.8%. Positive ETH yield can still accompany a dollar loss.",
      "formulaHtmlEn": "<span class=\"math-tag\">Ending USD</span> = ETH<sub>0</sub> × (1 + Staking Yield) × P<sub>new</sub> &nbsp;|&nbsp; <span class=\"math-tag\">USD Return</span> = <span class=\"math-frac\"><span class=\"num\">Ending USD</span><span class=\"den\">Initial USD</span></span> − 1",
      "formulaHtmlZh": "美元终值 = 原 ETH 数量 × (1 + 质押率) × 新币价 &nbsp;|&nbsp; 美元回报 = 终值 / 初始美元 − 1"
    },
    "distinction": {
      "titleEn": "Token Sale ≠ Equity Share Issue",
      "bodyEn": "Protocol token sales do not automatically grant corporate equity, dividends, or legal claims on company net income.",
      "bodyZh": "发币不等同于发行股票，不自动赋予公司股权、分红权或破产剩余索取权。"
    },
    "cases": [
      {
        "nameEn": "Conditional Supplier Payment (Lec07 Slide 44)",
        "pointEn": "Preventing erroneous auto-payouts requires multi-source/buyer confirmation plus off-chain contractual dispute and clawback procedures.",
        "pointZh": "防范自动误付须加双签/多源核验，并保留线下合同争议追索条款。"
      }
    ],
    "check": {
      "id": "chk-c07-2",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "质押收入与美元投资风险",
      "titleEn": "Staking Income and Investment Risk",
      "stemEn": "An investor receives staking rewards in Ether but measures investment performance in US dollars. The number of Ether held increases during the year. Which statement about the investment is correct?",
      "stemZh": "投资者获得 ETH 计价的质押奖励，但以美元衡量投资表现。年内持有的 ETH 数量增加。哪项表述正确？",
      "hint": "比较“币数增加”与“币价下跌”对美元总价值的共同影响。",
      "options": [
        {
          "key": "A",
          "en": "More Ether guarantees a positive dollar return.",
          "zh": "持有更多 ETH 保证获得正美元回报。"
        },
        {
          "key": "B",
          "en": "Staking rewards compensate the investor for any fall in Ether's price.",
          "zh": "质押奖励能弥补 ETH 价格的任何跌幅。"
        },
        {
          "key": "C",
          "en": "Reinvesting rewards removes exposure to the token's market price.",
          "zh": "将奖励复投可消除代币价格波动敞口。"
        },
        {
          "key": "D",
          "en": "The dollar value can fall even though the investor holds more Ether.",
          "zh": "尽管持有的 ETH 数量增加，其美元总价值仍可能下跌。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "Dollar value equals token quantity times USD price; a sharp drop in ETH price easily outweighs a modest staking yield.",
      "whyCorrectZh": "美元价值等于币数乘以美元币价，若币价下跌幅度超过质押收益率，美元总资产依然亏损。",
      "distractors": [
        {
          "key": "A",
          "en": "Quantity growth does not guarantee positive fiat return.",
          "zh": "币数增长不保法币正收益。"
        },
        {
          "key": "B",
          "en": "Staking yields (typically single-digit %) do not hedge large price declines.",
          "zh": "个位数的质押率无法对冲大幅币价暴跌。"
        },
        {
          "key": "C",
          "en": "Reinvesting in ETH actually increases token price exposure.",
          "zh": "复投 ETH 反而增加币价敞口。"
        }
      ]
    },
    "titleEn": "Ethereum Smart Contracts, Oracles, Staking & Layer-2 Rollups",
    "titleZh": "以太坊智能合约、预言机、质押与 Rollups"
  },
  {
    "id": "c07-3",
    "block": "Block 2",
    "classNum": 7,
    "classTitle": "Bitcoin and Ethereum",
    "priority": false,
    "shortTitle": "7.3 AMM Pools, Custody & HKSAR Access",
    "title": "Uniswap AMM 流动性池、中心化交易所托管与香港合规接入",
    "slidesRef": "Lec07 · Slides 35–54",
    "concepts": [
      {
        "headEn": "Uniswap AMM & Liquidity Pools",
        "bodyEn": "Traders swap against a shared pool using an automated pricing rule; deeper pools reduce price impact. LP fee income (= volume × fee × pool share) is NOT total profit because pooled asset values fluctuate.",
        "bodyZh": "池越深滑点越小；LP 手续费收入不是总利润，池内资产价格波动可造成亏损。"
      },
      {
        "headEn": "Distinguish Volume, Gross Fees, Retained Revenue & Profit",
        "bodyEn": "A $1bn daily-volume exchange at 0.03% earns $300k gross fees and $240k after $60k rebates—technology, staff, and compliance costs must still be deducted.",
        "bodyZh": "评估交易平台须严格区分交易量、毛手续费、返佣后留存与净利润。"
      },
      {
        "headEn": "Trading Platform Insolvency & Client Custody",
        "bodyEn": "A platform's visible on-chain wallet balance does not tell a client what it will recover in bankruptcy; recovery depends on the custody contract, client-asset segregation, and competing creditor claims.",
        "bodyZh": "交易所停提破产时，追偿取决于托管合同、客户资产隔离与债权受偿顺位，而非链上总余额。"
      }
    ],
    "workedExample": {
      "title": "AMM 流动性提供者（LP）手续费收入（Lec07 Slide 40）",
      "formulaHtml": "<span class=\"math-tag\">LP Fee Income</span> = Pool Daily Volume × Fee Rate × LP Pool Share",
      "given": "某流动性池日交易量 $2,000,000，手续费率 0.3%，投资者占池子份额 5%。",
      "steps": "全池日手续费 = $2,000,000 × 0.3% = $6,000；投资者分成 = 5% × $6,000 = $300（注意：这是手续费毛收入，并非总投资利润，池内资产本身仍有涨跌与无常损失风险）。",
      "titleZh": "AMM 流动性提供者（LP）手续费收入（Lec07 Slide 40）",
      "givenZh": "某流动性池日交易量 $2,000,000，手续费率 0.3%，投资者占池子份额 5%。",
      "stepsZh": "全池日手续费 = $2,000,000 × 0.3% = $6,000；投资者分成 = 5% × $6,000 = $300（注意：这是手续费毛收入，并非总投资利润，池内资产本身仍有涨跌与无常损失风险）。",
      "titleEn": "AMM Liquidity-Provider Fee Income (Lec07 Slide 40)",
      "givenEn": "Daily pool trading volume = $2,000,000, fee rate = 0.3%, investor supplies 5% of the pool.",
      "stepsEn": "Total daily fees = $2,000,000 × 0.3% = $6,000; Investor's fee share = 5% × $6,000 = $300 (fee income only, not total investment profit).",
      "formulaHtmlEn": "<span class=\"math-tag\">LP Fee Income</span> = Pool Daily Volume × Fee Rate × LP Pool Share",
      "formulaHtmlZh": "流动性提供者 (LP) 手续费收入 = 池日交易量 × 费率 × 个人资金池份额"
    },
    "distinction": {
      "titleEn": "On-Chain Platform Wallet Balance ≠ Client Insolvency Recovery",
      "bodyEn": "Commingled platform wallets may be subject to general creditors; cold storage protects against theft, not legal ownership disputes in bankruptcy.",
      "bodyZh": "平台链上余额可能混同并面临其他债权人求偿；冷钱包防盗不解决破产确权。"
    },
    "cases": [
      {
        "nameEn": "HKSAR VATP Licensing & Spot ETFs",
        "pointEn": "Spot BTC/ETH ETFs on HKEX remove private-key custody work in exchange for annual fund fees and brokerage; licensing improves custody conduct but does not remove crypto price risk.",
        "pointZh": "香港持牌平台与现货 ETF 规范托管行为，但不消除加密资产价格波动。"
      }
    ],
    "check": {
      "id": "chk-c07-3",
      "type": "calculation",
      "block": "Block 2",
      "titleZh": "现货加密 ETF 持有成本计算",
      "titleEn": "The Cost of ETF Access",
      "stemEn": "An investor puts $10,000 into a spot crypto ETF. Assume a constant asset value, a 0.5% annual fund management fee, and $10 brokerage commission at purchase and $10 at sale. Calculate (1) total one-year dollar fees and (2) fees as a percentage of the $10,000 investment.",
      "stemZh": "投资者向现货加密 ETF 投入 10,000 美元。假设资产净值不变，年度基金管理费率 0.5%，买入和卖出佣金各 10 美元。计算：(1) 一年总费用（美元）；(2) 费用占投资额的百分比。",
      "hint": "总费用 = 10,000 × 0.5% + 买入 10 + 卖出 10。",
      "marks": 6,
      "fields": [
        {
          "key": "fee_usd",
          "label": "一年总费用 (US$)",
          "expected": 70,
          "unitType": "currency",
          "display": "$70",
          "placeholder": "例如 70"
        },
        {
          "key": "fee_pct",
          "label": "总费用占比 (%)",
          "expected": 0.007,
          "unitType": "percent",
          "relTol": 0.01,
          "absTol": 0.0005,
          "display": "0.70%",
          "placeholder": "例如 0.7%"
        }
      ],
      "stepsEn": "Step 1: Annual fund fee = $10,000 × 0.5% = $50. Round-trip brokerage = $10 + $10 = $20. Total one-year fees = $50 + $20 = $70.\nStep 2: Fee share = $70 / $10,000 = 0.007 = 0.70%.",
      "stepsZh": "Step 1：年度管理费 = 10,000 × 0.5% = $50，买卖双边佣金 = $10 + $10 = $20，总费用 = $70。\nStep 2：费用占比 = 70 / 10,000 = 0.70%。",
      "commonTrap": "切勿漏掉卖出时的第二次 $10 佣金。"
    },
    "titleEn": "Uniswap AMM, Exchange Custody Insolvency & Regulated Access",
    "titleZh": "Uniswap AMM、交易所托管破产与香港合规接入"
  },
  {
    "id": "c08-1",
    "block": "Block 2",
    "classNum": 8,
    "classTitle": "DeFi, NFTs, and RWA",
    "priority": true,
    "shortTitle": "8.1 DeFi TVL Traps & NFT Rights",
    "title": "去中心化金融（DeFi）价值边界、TVL 重复计算与 NFT 权利核查",
    "slidesRef": "Lec08 · Slides 02–14",
    "concepts": [
      {
        "headEn": "TVL Double-Counting vs. Outside Capital",
        "bodyEn": "Locking $100 collateral in Protocol A, borrowing $60 of newly minted stablecoins, and depositing them in Protocol B reports $160 combined TVL from only $100 of original outside capital.",
        "bodyZh": "抵押借出再存入会推高合并 TVL（$160），但原始外部投入资本仍仅 $100。"
      },
      {
        "headEn": "Three Core DeFi Risks",
        "bodyEn": "Smart-contract exploits (moving or locking assets), liquidation cascades when collateral falls faster than markets can sell, and concentrated DAO governance / emergency admin powers.",
        "bodyZh": "三大风险：合约漏洞、极端行情清算不及、以及治理投票权集中。"
      },
      {
        "headEn": "NFT Connects Token, Metadata & Legal Claim",
        "bodyEn": "Token ownership on-chain, persistent access to off-chain media/metadata, and legal copyright/commercial licence are three separate issues that each require independent verification.",
        "bodyZh": "链上代币所有权、链下媒体访问权与法律版权许可三者相互独立，须分别核查。"
      }
    ],
    "workedExample": {
      "title": "TVL 叠加锁仓与外部净资本对比（Lec08 Slide 26）",
      "formulaHtml": "<span class=\"math-tag\">Reported Combined TVL</span> = TVL<sub>Protocol A</sub> + TVL<sub>Protocol B</sub> &nbsp;|&nbsp; <span class=\"math-tag\">Outside Capital</span> = Initial Net Deposit",
      "given": "用户在协议 A 锁入 $100 抵押品，借出 $60 稳定币后全部存入协议 B。",
      "steps": "合并上报 TVL = $100 + $60 = $160；但真正进入生态的原始外部资本仍仅为 $100，多出的 $60 属于协议内杠杆循环创造的重复计数。",
      "titleZh": "TVL 叠加锁仓与外部净资本对比（Lec08 Slide 26）",
      "givenZh": "用户在协议 A 锁入 $100 抵押品，借出 $60 稳定币后全部存入协议 B。",
      "stepsZh": "合并上报 TVL = $100 + $60 = $160；但真正进入生态的原始外部资本仍仅为 $100，多出的 $60 属于协议内杠杆循环创造的重复计数。",
      "titleEn": "Combined Reported TVL vs. Original Outside Capital (Lec08 Slide 26)",
      "givenEn": "User locks $100 collateral in Protocol A, borrows $60 of newly minted stablecoins, and deposits them in Protocol B.",
      "stepsEn": "Combined reported TVL = $100 + $60 = $160, while original outside capital brought in is only $100.",
      "formulaHtmlEn": "<span class=\"math-tag\">Reported Combined TVL</span> = TVL<sub>Protocol A</sub> + TVL<sub>Protocol B</sub> &nbsp;|&nbsp; <span class=\"math-tag\">Outside Capital</span> = Initial Net Deposit",
      "formulaHtmlZh": "上报合并 TVL = 协议 A 锁仓 + 协议 B 锁仓（含重复计数）&nbsp;|&nbsp; 原始外部资本 = 初始净投入"
    },
    "distinction": {
      "titleEn": "Verifiable On-Chain Token Ownership ≠ Media Access or Copyright",
      "bodyEn": "A broken metadata link does not cancel past on-chain transfers, nor does buying an NFT automatically grant copyright unless stated in a licence.",
      "bodyZh": "外链失效不撤销链上历史，拥有代币也不自动授予版权或永久托管。"
    },
    "cases": [
      {
        "nameEn": "NFT Market & Holder Rights (2024–26)",
        "pointEn": "Beyond collectibles, value in ticketing, membership, or gaming depends strictly on what benefit the token grants and whether the issuer can deliver it.",
        "pointZh": "NFT 的实用价值取决于代币赋予的实际权益与发行方履约能力。"
      }
    ],
    "check": {
      "id": "chk-c08-1",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "TVL 统计与原始外部资本辨析",
      "titleEn": "TVL and New Capital",
      "stemEn": "A user locks $100 of collateral in Protocol A and borrows $60 of newly issued stablecoins against it. The user deposits those coins in Protocol B. Both the collateral in A and the deposit in B count as TVL. What are the combined reported TVL and the user's original outside capital?",
      "stemZh": "用户在协议 A 锁入 $100 抵押品并借出 $60 新发行稳定币，随后存入协议 B。两笔都计入 TVL。合并上报 TVL 与原始外部资本分别是多少？",
      "hint": "合并上报把两处锁仓相加，而原始外部投入只来自最初的一笔本金。",
      "options": [
        {
          "key": "A",
          "en": "TVL of $160 and original outside capital of $100.",
          "zh": "TVL 为 $160，原始外部资本为 $100。"
        },
        {
          "key": "B",
          "en": "TVL of $160 and original outside capital of $160.",
          "zh": "TVL 为 $160，原始外部资本为 $160。"
        },
        {
          "key": "C",
          "en": "TVL of $100 and original outside capital of $160.",
          "zh": "TVL 为 $100，原始外部资本为 $160。"
        },
        {
          "key": "D",
          "en": "TVL of $60 and original outside capital of $100.",
          "zh": "TVL 为 $60，原始外部资本为 $100。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "Protocol A reports $100 and Protocol B reports $60 (combined TVL = $160), while the user only brought $100 of fresh outside capital.",
      "whyCorrectZh": "协议 A 与 B 合计上报 TVL $160，但用户实际投入的外部新资本只有最初的 $100。",
      "distractors": [
        {
          "key": "B",
          "en": "Borrowed stablecoins created against existing collateral are not new outside capital.",
          "zh": "抵押借出的 $60 不是新增外部资本。"
        },
        {
          "key": "C",
          "en": "Reverses the two numbers.",
          "zh": "把两个数字颠倒了。"
        },
        {
          "key": "D",
          "en": "Omits Protocol A's $100 locked collateral from combined TVL.",
          "zh": "漏算了协议 A 中的 $100。"
        }
      ]
    },
    "titleEn": "DeFi Mechanics, TVL Double-Counting & NFT Rights Separation",
    "titleZh": "DeFi 价值与风险、TVL 重复计算与 NFT 三权分离"
  },
  {
    "id": "c08-2",
    "block": "Block 2",
    "classNum": 8,
    "classTitle": "DeFi, NFTs, and RWA",
    "priority": true,
    "shortTitle": "8.2 Tokenized RWAs: Gold, Funds & Bonds",
    "title": "现实世界资产（RWA）代币化：Paxos、ChinaAMC 与 HSBC Orion",
    "slidesRef": "Lec08 · Slides 15–34",
    "concepts": [
      {
        "headEn": "Off-Chain Custody Still Governs Physical Backing (Paxos)",
        "bodyEn": "An immutable token cannot inspect a warehouse or vault automatically. Verifying physical backing requires custody records, independent audits, and contractual redemption rights.",
        "bodyZh": "代币无法自动核查实物金库；须审查托管记录、独立审计证据与合同赎回权。"
      },
      {
        "headEn": "ChinaAMC Tokenized Money-Market Fund",
        "bodyEn": "Investment income comes solely from the underlying short-term deposits and securities after fund expenses—never from token transfers. Weekend sales can trade at a discount to reference NAV.",
        "bodyZh": "基金收益来自底层短期资产扣费后利息，与转账无关；周末二级卖出可能对参考净值折价。"
      },
      {
        "headEn": "HKSAR Digital Green Bonds (HSBC Orion)",
        "bodyEn": "Delivery versus payment (DvP) and shared records cut settlement and reconciliation friction. The HKSAR Government still owes coupon and principal; bondholders hold government debt, not ownership of the green projects.",
        "bodyZh": "Orion 通过券款对付降结算对账摩擦；本息仍由特区政府偿付，持有人不拥有绿色项目所有权。"
      }
    ],
    "workedExample": {
      "title": "代币化基金周末卖出折价计算（Practice Exam B A11）",
      "formulaHtml": "<span class=\"math-tag\">Discount</span> = <span class=\"math-frac\"><span class=\"num\">Reference NAV − Executable Bid</span><span class=\"den\">Reference NAV</span></span>",
      "given": "参考净值 HK$100，周末可成交买价 HK$99.70，免手续费卖出 500 份。",
      "steps": "卖出所得 = 500 × 99.70 = HK$49,850；相对参考净值折价 = (100 − 99.70) / 100 = 0.30%。",
      "titleZh": "代币化基金周末卖出折价计算（Practice Exam B A11）",
      "givenZh": "参考净值 HK$100，周末可成交买价 HK$99.70，免手续费卖出 500 份。",
      "stepsZh": "卖出所得 = 500 × 99.70 = HK$49,850；相对参考净值折价 = (100 − 99.70) / 100 = 0.30%。",
      "titleEn": "Tokenized Fund Weekend Sale & Discount (Practice Exam B A11)",
      "givenEn": "Reference NAV = HK$100, executable weekend bid = HK$99.70; holder sells 500 shares with no fees.",
      "stepsEn": "Proceeds = 500 × HK$99.70 = HK$49,850; Discount = (100 − 99.70) / 100 = 0.30%.",
      "formulaHtmlEn": "<span class=\"math-tag\">Discount</span> = <span class=\"math-frac\"><span class=\"num\">Reference NAV − Executable Bid</span><span class=\"den\">Reference NAV</span></span>",
      "formulaHtmlZh": "二级市场折价率 = (参考净值 NAV − 可成交买价) / 参考净值 NAV"
    },
    "distinction": {
      "titleEn": "24/7 Technical Transferability ≠ Executable Exit Liquidity",
      "bodyEn": "Splitting tokens into smaller units or adding blockchains does not create buyers; exit liquidity near quoted value requires funded buyers and market makers quoting executable bids.",
      "bodyZh": "随时可转账不等于随时能按净值卖出；退出流动性依赖有资金的买方与做市商报价。"
    },
    "cases": [
      {
        "nameEn": "Three Ways to Attach a Token to a Real Asset",
        "pointEn": "(1) Direct ownership on an official register, (2) Claim on a company/trust holding the asset, or (3) Price-linked counterparty contract with no physical claim.",
        "pointZh": "三类法律挂钩：官方直接登记、信托/SPV 间接求偿、纯价格挂钩衍生合约。"
      }
    ],
    "check": {
      "id": "chk-c08-2",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "代币可转移性与二级退出流动性",
      "titleEn": "Transferability and Market Liquidity",
      "stemEn": "A platform allows transfers of tokenized private assets at any time, but investors cannot find buyers near the quoted price. Which change most directly addresses the exit-liquidity problem?",
      "stemZh": "某平台允许随时转账代币化私募资产，但投资者无法按接近报价的价格找到买家。哪项改进最直接解决退出流动性问题？",
      "hint": "流动性取决于真实买方资金与做市报价，而非发更多碎片或换一条链。",
      "options": [
        {
          "key": "A",
          "en": "Divide each token into more units while leaving demand unchanged.",
          "zh": "在需求不变下把每个代币拆分成更多份。"
        },
        {
          "key": "B",
          "en": "Record the same ownership information on an additional blockchain.",
          "zh": "在另一条区块链上重复记录相同所有权。"
        },
        {
          "key": "C",
          "en": "Attract funded buyers and market makers willing to quote executable prices.",
          "zh": "吸引有资金的买方以及愿意提供可成交报价的做市商。"
        },
        {
          "key": "D",
          "en": "Replace the trading interface without changing the available counterparties.",
          "zh": "在不改变交易对手的情况下更换交易界面。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Exit liquidity requires funded buyers and market makers quoting firm executable prices near fair value.",
      "whyCorrectZh": "退出流动性的本质是充足的买方资金与连续提供可成交报价的做市商。",
      "distractors": [
        {
          "key": "A",
          "en": "Fractionalization without new demand does not create buyers.",
          "zh": "无新增需求下的拆分不创造流动性。"
        },
        {
          "key": "B",
          "en": "Duplicating records on another chain does not add market depth.",
          "zh": "多链记录不增加交易对手。"
        },
        {
          "key": "D",
          "en": "UI changes do not solve a shortage of counterparties.",
          "zh": "换界面解决不了缺买家问题。"
        }
      ]
    },
    "titleEn": "Tokenized Real-World Assets: Paxos, ChinaAMC & HSBC Orion",
    "titleZh": "RWA 代币化：Paxos 黄金、华夏基金与香港数字绿债"
  },
  {
    "id": "c08-3",
    "block": "Block 2",
    "classNum": 8,
    "classTitle": "DeFi, NFTs, and RWA",
    "priority": true,
    "shortTitle": "8.3 DeFi Lending: Sky & Aave",
    "title": "Sky (原 MakerDAO) 收益来源、Aave 抵押清算与流动性池挤兑",
    "slidesRef": "Lec08 · Slides 35–54",
    "concepts": [
      {
        "headEn": "Where Sky's Yield Comes From",
        "bodyEn": "USDS serves transfers; sUSDS pays a variable savings yield funded by reserve-asset income and borrower fees minus expenses. Payouts above net distributable income require reserves or subsidies.",
        "bodyZh": "储蓄收益率须由储备与借款收入扣开支覆盖，超出部分只能靠储备或补贴。"
      },
      {
        "headEn": "Liquidation Begins Above 100% Collateralization",
        "bodyEn": "A vault with $150 collateral and $100 debt (125% threshold) becomes eligible for liquidation after a 20% collateral drop ($120 / $100 = 120% < 125%)—even though collateral still exceeds debt.",
        "bodyZh": "抵押率跌破清算阈值（如 125%）即触发清算，即使抵押品价值仍高于债务。"
      },
      {
        "headEn": "Aave Lending Pool Withdrawals & Utilization",
        "bodyEn": "Suppliers earn less than borrowers pay due to utilization below 100% and protocol reserve factors (e.g., 5% borrow → 2.7% supply). If $90m of $100m deposits is lent out, only $10m is immediately withdrawable.",
        "bodyZh": "资金利用率与协议抽成造成存借利差；高利用率下池内可用现金决定即时提款上限。"
      }
    ],
    "workedExample": {
      "title": "抵押品下跌触发清算阈值（Lec08 Slide 41）",
      "formulaHtml": "<span class=\"math-tag\">Collateral Ratio</span> = <span class=\"math-frac\"><span class=\"num\">Collateral Value</span><span class=\"den\">Debt</span></span>",
      "given": "金库持有 $150 抵押品对应 $100 债务，清算阈值为 125%。若抵押品价格下跌 20% 而债务不变。",
      "steps": "新抵押品价值 = $150 × (1 − 0.20) = $120；新抵押率 = $120 / $100 = 120% < 125%，因此金库立即进入可清算状态（即便抵押品仍比债务多 $20）。",
      "titleZh": "抵押品下跌触发清算阈值（Lec08 Slide 41）",
      "givenZh": "金库持有 $150 抵押品对应 $100 债务，清算阈值为 125%。若抵押品价格下跌 20% 而债务不变。",
      "stepsZh": "新抵押品价值 = $150 × (1 − 0.20) = $120；新抵押率 = $120 / $100 = 120% < 125%，因此金库立即进入可清算状态（即便抵押品仍比债务多 $20）。",
      "titleEn": "Vault Liquidation Threshold (Lec08 Slide 41)",
      "givenEn": "Vault holds $150 collateral against $100 debt; liquidation threshold = 125%. Collateral price drops 20% while debt stays fixed.",
      "stepsEn": "New collateral = $150 × 0.80 = $120; New ratio = $120 / $100 = 120% < 125% → eligible for liquidation even though collateral still exceeds debt.",
      "formulaHtmlEn": "<span class=\"math-tag\">Collateral Ratio</span> = <span class=\"math-frac\"><span class=\"num\">Collateral Value</span><span class=\"den\">Debt</span></span>",
      "formulaHtmlZh": "抵押率 = 抵押品实时市值 / 借出债务总额（跌破清算线即触发清算）"
    },
    "distinction": {
      "titleEn": "Pool Liquidity Shortage ≠ Realized Credit Default Loss",
      "bodyEn": "When suppliers request $30m from a pool with only $10m unlent cash, only $10m is available immediately—even if all $90m of loans remain fully collateralized and recoverable.",
      "bodyZh": "借贷池即时可提现金不足属于流动性错配，不证明发生了信用违约损失。"
    },
    "cases": [
      {
        "nameEn": "Selling 5 ETH vs. Borrowing 15,000 USDC on Aave",
        "pointEn": "Initial net wealth is identical ($30,000), but borrowing retains full price exposure to all 10 ETH while adding interest and liquidation risk.",
        "pointZh": "抵押借款保留全部 ETH 价格敞口，同时引入利息与清算风险。"
      }
    ],
    "check": {
      "id": "chk-c08-3",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "DeFi 借贷池集中提款时的流动性边界",
      "titleEn": "Withdrawals from a Lending Pool",
      "stemEn": "A pool has $100m of deposits, of which $90m is lent out and $10m remains available. Suppliers request $30m immediately. There are no new deposits or loan repayments. Which conclusion follows?",
      "stemZh": "某借贷池共有 1 亿美元存款，其中 9,000 万已借出，仅剩 1,000 万可用现金。存款人要求立即提取 3,000 万，且无新增存款或还款。哪项结论成立？",
      "hint": "区分池内可用现金（流动性）与贷款是否发生违约（偿付能力）。",
      "options": [
        {
          "key": "A",
          "en": "Adequate borrower collateral makes all $30m immediately available.",
          "zh": "借款人抵押品充足，故 3,000 万全部可立即提取。"
        },
        {
          "key": "B",
          "en": "Only $10m is available, even if the loans remain fully recoverable.",
          "zh": "即使贷款完全可收回，当下也只有 1,000 万可供立即提取。"
        },
        {
          "key": "C",
          "en": "The withdrawal request proves the pool has a $20m credit loss.",
          "zh": "提款请求证明借贷池发生了 2,000 万信用损失。"
        },
        {
          "key": "D",
          "en": "Raising borrowing rates instantly supplies the missing $20m.",
          "zh": "提高借款利率会立即凭空产生缺少的 2,000 万。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Immediate withdrawals are constrained by unlent liquid cash ($10m), separate from whether the $90m of loans are well-collateralized and recoverable.",
      "whyCorrectZh": "即时取款受限于池内尚未贷出的可用流动性（$10M），与存量贷款是否安全可收回是两回事。",
      "distractors": [
        {
          "key": "A",
          "en": "Collateral backs loan repayment, not instant cash liquidity before loans are repaid.",
          "zh": "抵押品在借款人未还款前不会变成池内可用现金。"
        },
        {
          "key": "C",
          "en": "A liquidity crunch does not equate to a realized credit default loss.",
          "zh": "流动性紧张不等于信用违约亏损。"
        },
        {
          "key": "D",
          "en": "Higher interest rates incentivize future repayments/deposits but do not instantly create cash.",
          "zh": "加息只能逐步引导还款或新存款，无法瞬间变出现金。"
        }
      ]
    },
    "titleEn": "DeFi Lending: Sky (MakerDAO), Aave Liquidations & Pool Liquidity",
    "titleZh": "DeFi 借贷：Sky 收益来源、Aave 清算与流动性池限制"
  },
  {
    "id": "c09-1",
    "block": "Block 2",
    "classNum": 9,
    "classTitle": "Stablecoins and CBDCs",
    "priority": true,
    "shortTitle": "9.1 Stablecoin Designs & Reserve Economics",
    "title": "稳定币三类设计、UST-LUNA 死亡螺旋与 Circle / Tether 商业模式",
    "slidesRef": "Lec09 · Slides 02–27",
    "concepts": [
      {
        "headEn": "Three Stablecoin Designs",
        "bodyEn": "(1) Off-chain fiat reserves (USDC, USDT): risk of reserve losses or bank conversion delays; (2) Crypto collateral (DAI/USDS): risk of collateral drops and liquidation delays; (3) Algorithmic (UST/LUNA): relies on reflexive incentives rather than full fiat reserves.",
        "bodyZh": "法币储备型面临银行与储备风险，加密抵押型面临清算风险，算法型易发生信心崩盘。"
      },
      {
        "headEn": "Circle vs. Tether Business Model",
        "bodyEn": "Reserve interest rises with circulation and short-term rates, while distribution partners (exchanges/platforms) take a large share. Lower interest rates can wipe out operating profit even with unchanged token circulation.",
        "bodyZh": "发行商利润取决于储备规模、短期利率与渠道分销分成，对降息高度敏感。"
      },
      {
        "headEn": "USDC & SVB (March 2023)",
        "bodyEn": "Circle held $3.3bn (~8% of reserves) at SVB. Weekend bank closures halted redemptions and drove USDC below $1 until U.S. authorities guaranteed all SVB depositors on 12 March 2023.",
        "bodyZh": "储备滞留 SVB 加周末休市导致脱锚，直至监管保障全额存款后恢复锚定。"
      }
    ],
    "workedExample": {
      "title": "利率变动对稳定币发行商利润的冲击（Lec09 Slide 30）",
      "formulaHtml": "<span class=\"math-tag\">Pre-Tax Operating Profit</span> = Reserve Base × Reserve Yield − Distribution &amp; Operating Costs",
      "given": "稳定币储备恒为 US$100M，分销与运营成本合计 US$2M，不向持币人付息。比较收益率 4% 与 2%。",
      "steps": "4% 收益率时：收入 $4M − 成本 $2M = 利润 $2M；2% 收益率时：收入 $2M − 成本 $2M = 利润 $0。结论：流通量不变，降息即可抹平全部营业利润。",
      "titleZh": "利率变动对稳定币发行商利润的冲击（Lec09 Slide 30）",
      "givenZh": "稳定币储备恒为 US$100M，分销与运营成本合计 US$2M，不向持币人付息。比较收益率 4% 与 2%。",
      "stepsZh": "4% 收益率时：收入 $4M − 成本 $2M = 利润 $2M；2% 收益率时：收入 $2M − 成本 $2M = 利润 $0。结论：流通量不变，降息即可抹平全部营业利润。",
      "titleEn": "Stablecoin Reserve Income at 4% vs. 2% Interest Rates (Lec09 Slide 30)",
      "givenEn": "Reserves fixed at US$100m, distribution + operating costs = US$2m, holders earn 0% interest.",
      "stepsEn": "At 4% yield: $4m − $2m = $2m profit. At 2% yield: $2m − $2m = $0 profit. Lower rates erase profit even with unchanged circulation.",
      "formulaHtmlEn": "<span class=\"math-tag\">Pre-Tax Operating Profit</span> = Reserve Base × Reserve Yield − Distribution &amp; Operating Costs",
      "formulaHtmlZh": "税前营业利润 = 储备规模 × 储备收益率 − 分销分成与运营成本"
    },
    "distinction": {
      "titleEn": "100% Face-Value Backing (Long Bonds) ≠ Zero Run Risk",
      "bodyEn": "Holding 100% reserves in 10-year government bonds while promising instant par redemption exposes the issuer to duration and liquidity losses under mass redemptions.",
      "bodyZh": "10 年期国债存在久期与变现损失风险，短债长投仍会破坏按面值即时赎回。"
    },
    "cases": [
      {
        "nameEn": "TerraUSD (UST) / LUNA Contagion",
        "pointEn": "Loss spread across stablecoin holders, LUNA holders as supply inflated, DeFi protocols accepting UST collateral, and leveraged funds facing margin calls.",
        "pointZh": "算法稳定币死亡螺旋迅速通过抵押品与杠杆基金跨资产负债表传导。"
      }
    ],
    "check": {
      "id": "chk-c09-1",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "扣除分销分成后的稳定币储备留存收入",
      "titleEn": "Reserve Income after Distribution Costs",
      "stemEn": "Suppose a stablecoin issuer holds $1 billion of reserves earning 3% annually. It pays distribution partners 60% of that reserve income. How much annual reserve income remains before the issuer's other expenses?",
      "stemZh": "假设某稳定币发行商持有 10 亿美元储备，年化收益率 3%，并将储备收入的 60% 支付给分销合作伙伴。扣除分销分成后、计入自身其他费用前，发行商留存多少年收入？",
      "hint": "先算总储备收入 $1B × 3%，再乘以发行商留存比例 (1 − 60%) = 40%。",
      "options": [
        {
          "key": "A",
          "en": "$18 million",
          "zh": "1,800 万美元"
        },
        {
          "key": "B",
          "en": "$30 million",
          "zh": "3,000 万美元"
        },
        {
          "key": "C",
          "en": "$12 million",
          "zh": "1,200 万美元"
        },
        {
          "key": "D",
          "en": "$60 million",
          "zh": "6,000 万美元"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Gross reserve income = $1B × 3% = $30M. Distribution partners take 60% ($18M), leaving 40% × $30M = $12M for the issuer.",
      "whyCorrectZh": "总储备利息 = 10 亿 × 3% = 3,000 万美元；支付 60%（1,800 万）给分销方后，发行商留存 40% 即 1,200 万美元。",
      "distractors": [
        {
          "key": "A",
          "en": "$18M is the share paid out to distribution partners, not retained by the issuer.",
          "zh": "1,800 万是付给分销方的分成。"
        },
        {
          "key": "B",
          "en": "$30M is gross reserve income before paying distribution partners.",
          "zh": "3,000 万未扣除分销分成。"
        },
        {
          "key": "D",
          "en": "$60M confuses 60% with $60M.",
          "zh": "把 60% 误算成 6,000 万。"
        }
      ]
    },
    "titleEn": "Three Stablecoin Designs, UST-LUNA Failure & Issuer Economics",
    "titleZh": "稳定币三类设计、UST-LUNA 崩盘与发行商盈利结构"
  },
  {
    "id": "c09-2",
    "block": "Block 2",
    "classNum": 9,
    "classTitle": "Stablecoins and CBDCs",
    "priority": true,
    "shortTitle": "9.2 Redemption Arbitrage & Full Cost",
    "title": "赎回套利机制、截单摩擦、端到端成本与香港稳定币监管",
    "slidesRef": "Lec09 · Slides 28–36, 43",
    "concepts": [
      {
        "headEn": "Why Secondary-Market Discounts Persist",
        "bodyEn": "Direct redemption is often restricted to approved institutions (e.g., Tether $100k minimum) and subject to bank settlement cutoffs. Weekend closures and funding costs prevent immediate arbitrage even when reserves remain adequate.",
        "bodyZh": "赎回准入限制、银行截单/周末休市与资金成本会阻碍即时套利，使折价暂时持续。"
      },
      {
        "headEn": "A Stablecoin Payment Ends When Funds Are Usable",
        "bodyEn": "Compare routes end-to-end for the same local amount received: on-chain transfer ($1) + FX conversion ($8) + redemption ($4) = $13 is $3 costlier than a $10 all-in bank quote.",
        "bodyZh": "评估跨境支付必须比较含换汇与出入金赎回在内的端到端全包成本。"
      },
      {
        "headEn": "Policy Boundaries & Monetary Sovereignty",
        "bodyEn": "Regulators focus on capital-flow monitoring, consumer protection (tokens are NOT insured bank deposits), full liquid reserves, and preventing foreign-currency tokens from eroding local monetary sovereignty.",
        "bodyZh": "监管聚焦跨境资本监控、消费者保护（非受保存款）与维护本币货币主权。"
      }
    ],
    "workedExample": {
      "title": "稳定币赎回套利净利润计算（Lec09 Slide 31）",
      "formulaHtml": "<span class=\"math-tag\">Arbitrage Net Profit</span> = Quantity × ($1 − Secondary Price) − Total Trading &amp; Redemption Fees",
      "given": "稳定币市价 $0.98，合资格交易员买入 1,000 枚并按 $1 赎回，交易与赎回总费用 $5。",
      "steps": "毛价差 = 1,000 × ($1.00 − $0.98) = $20；扣除费用 $5 → 净利润 = $20 − $5 = $15。",
      "titleZh": "稳定币赎回套利净利润计算（Lec09 Slide 31）",
      "givenZh": "稳定币市价 $0.98，合资格交易员买入 1,000 枚并按 $1 赎回，交易与赎回总费用 $5。",
      "stepsZh": "毛价差 = 1,000 × ($1.00 − $0.98) = $20；扣除费用 $5 → 净利润 = $20 − $5 = $15。",
      "titleEn": "Stablecoin Redemption Arbitrage Profit (Lec09 Slide 31)",
      "givenEn": "Stablecoin trades at $0.98. Eligible trader buys 1,000 coins and redeems for $1 each; total trading & redemption fees = $5.",
      "stepsEn": "Gross spread = 1,000 × ($1.00 − $0.98) = $20; Net arbitrage profit = $20 − $5 = $15.",
      "formulaHtmlEn": "<span class=\"math-tag\">Arbitrage Net Profit</span> = Quantity × ($1 − Secondary Price) − Total Trading &amp; Redemption Fees",
      "formulaHtmlZh": "套利净利 = 买入数量 × ($1 面值 − 二级市价) − 交易与赎回总费用"
    },
    "distinction": {
      "titleEn": "Reserve Backing ≠ Protection of an Exchange Account",
      "bodyEn": "Circle and Tether reserves back the token itself; they do not protect customers if a centralized crypto exchange is hacked or insolvent.",
      "bodyZh": "稳定币储备背书的是代币本身，不保障中心化交易所账户的托管安全。"
    },
    "cases": [
      {
        "nameEn": "HKSAR Stablecoin Licensing & Anchorpoint",
        "pointEn": "Separates issuer (maintains reserves & processes distributor redemptions), distributor (KYC/onboarding/FX), and customer custody wallet.",
        "pointZh": "香港持牌框架清晰切分发行商、分销商与客户托管职责。"
      }
    ],
    "check": {
      "id": "chk-c09-2",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "100% 长期国债储备是否消除挤兑风险",
      "titleEn": "Is 100% Backing Enough?",
      "stemEn": "A stablecoin issuer holds reserves equal to 100% of tokens, entirely in ten-year government bonds, while promising instant redemption at par. Which conclusion is best?",
      "stemZh": "某稳定币发行商持有与代币等额的 100% 储备，全部投资于 10 年期国债，同时承诺按面值即时赎回。哪项结论最准确？",
      "hint": "区分“面值 100%”与“面对利率上升及集中赎回时的市值与变现流动性”。",
      "options": [
        {
          "key": "A",
          "en": "Full backing removes run risk.",
          "zh": "100% 足额背书彻底消除了挤兑风险。"
        },
        {
          "key": "B",
          "en": "Duration and liquidity losses can still impair redemption.",
          "zh": "久期风险与变现流动性损失仍可能损害按面值赎回能力。"
        },
        {
          "key": "C",
          "en": "The market price must remain exactly at par.",
          "zh": "二级市场价格必然严格维持在面值。"
        },
        {
          "key": "D",
          "en": "Token holders directly own the bonds.",
          "zh": "代币持有人直接拥有这些国债。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Ten-year bonds carry significant interest-rate (duration) risk; forced liquidation during mass redemptions can realize market losses below par.",
      "whyCorrectZh": "10 年期国债对利率高度敏感（久期风险），遭遇集中赎回被迫抛售时可能出现市值亏损，导致无法按面值足额兑付。",
      "distractors": [
        {
          "key": "A",
          "en": "Asset-liability maturity mismatch still creates run risk.",
          "zh": "短债长投的期限错配依然诱发挤兑。"
        },
        {
          "key": "C",
          "en": "Market price can de-peg if investors doubt reserve market value.",
          "zh": "若市场担忧储备市值不足，代币会迅速脱锚。"
        },
        {
          "key": "D",
          "en": "Holders have a claim on the issuer, not direct legal ownership of individual bonds.",
          "zh": "持币人对发行商享有债权，而非直接持有国债。"
        }
      ]
    },
    "titleEn": "Redemption Access, Arbitrage Frictions & End-to-End Payment Cost",
    "titleZh": "赎回套利摩擦、端到端成本与稳定币监管"
  },
  {
    "id": "c09-3",
    "block": "Block 2",
    "classNum": 9,
    "classTitle": "Stablecoins and CBDCs",
    "priority": true,
    "shortTitle": "9.3 Retail/Wholesale CBDC & e-CNY 2.0",
    "title": "零售/批发 CBDC、商业银行存款区别与 e-CNY 2.0 评估",
    "slidesRef": "Lec09 · Slides 37–54",
    "concepts": [
      {
        "headEn": "CBDC Is a Central-Bank Liability",
        "bodyEn": "A retail CBDC is a direct liability of the central bank; an ordinary digital bank deposit is a claim on the commercial bank—regardless of how similar their mobile apps appear.",
        "bodyZh": "零售 CBDC 是中央银行直接负债，普通电子存款是对商业银行的债权。"
      },
      {
        "headEn": "Two-Tier Architecture & Wallet Outages",
        "bodyEn": "In a two-tier CBDC, the central bank issues the claim while commercial banks operate customer wallets. A wallet outage is an operational access failure, not a credit loss on the underlying central-bank balance.",
        "bodyZh": "双层架构下，钱包宕机是前端运营可用性故障，底层央行余额并未消失。"
      },
      {
        "headEn": "e-CNY 2.0 & Adoption Evidence",
        "bodyEn": "From Jan 2026, e-CNY 2.0 links bank-wallet balances more closely to deposit money. Judge adoption by active wallets, repeat payments, and a clear transaction denominator—wallet registrations alone say very little.",
        "bodyZh": "评估 e-CNY 采用率须看同周期活跃钱包、复购支付及清晰分母，而非累计注册数。"
      }
    ],
    "workedExample": null,
    "distinction": {
      "titleEn": "Deposit Outflow into Retail CBDC ≠ Immediate Bank Equity Loss",
      "bodyEn": "When customers move $10m of bank deposits into retail CBDC, bank equity is unchanged at conversion—it is a funding outflow that may require replacement funding or smaller asset balances if persistent.",
      "bodyZh": "存款迁往零售 CBDC 属于负债端资金外流，而非转换瞬间的银行资本亏损。"
    },
    "cases": [
      {
        "nameEn": "Wholesale vs. Retail CBDC Pilots",
        "pointEn": "Globally, wholesale CBDC projects lead (interbank and cross-border settlement), while retail pilots test inclusion, resilience, and interoperability.",
        "pointZh": "全球以银行间批发型 CBDC 项目为主导，零售型侧重普惠与韧性。"
      }
    ],
    "check": {
      "id": "chk-c09-3",
      "type": "short_answer",
      "block": "Block 2",
      "titleZh": "零售 CBDC 钱包宕机的责任与风险分离",
      "titleEn": "Who Bears the Wallet Outage?",
      "stemEn": "A retail CBDC is accessed through a commercial-bank wallet. The app fails for a day, but the central bank remains solvent.",
      "stemZh": "某零售型 CBDC 通过商业银行运营的钱包访问。该 App 宕机了一天，但中央银行依然偿付能力完好。",
      "hint": "分别答清：① 债权发行方 vs 前端接入运营方；② 央行偿付无虞但仍存什么风险；③ 事前应明确哪项控制或恢复责任。",
      "parts": [
        {
          "key": "1",
          "labelEn": "Identify the issuer of the monetary claim and the operator of customer access.",
          "labelZh": "指出货币债权的发行方以及客户访问渠道的运营方。",
          "marks": 3
        },
        {
          "key": "2",
          "labelEn": "Explain which risk remains even though the central bank is solvent.",
          "labelZh": "解释尽管央行偿付能力完好，仍然存在什么风险。",
          "marks": 3
        },
        {
          "key": "3",
          "labelEn": "Name one responsibility or control that should be assigned before an outage occurs.",
          "labelZh": "列举一项应在宕机发生前明确分配的责任或控制措施。",
          "marks": 4
        }
      ],
      "modelAnswerEn": "1. The central bank is the issuer of the monetary claim (direct liability), while the commercial bank is the operator of customer access (the wallet app).\n2. Operational availability/access risk remains: although balances have not disappeared and there is no credit loss, customers cannot view or spend their funds during the outage.\n3. Pre-assigned controls include clear uptime/SLA accountability for the wallet operator, backup access or wallet portability/recovery procedures, incident communication rules, and regular resilience testing.",
      "modelAnswerZh": "1. 货币债权的发行方是中央银行（央行直接负债），客户接入渠道的运营方是该商业银行（钱包 App）。\n2. 仍然存在运营可用性与支付中断风险：尽管底层余额未消失、无信用违约，但客户在宕机期间无法正常支付或支取资金。\n3. 事前应明确的责任或控制：界定钱包运营方的可用性指标与应急恢复 SLA、建立备用访问通道或余额迁移恢复机制、制定客户通知与赔付预案并定期开展韧性演练。",
      "rubric": [
        {
          "points": 3,
          "text": "正确区分：央行是货币债权发行方，商业银行是客户访问/钱包运营方",
          "keywords": [
            "central bank",
            "commercial bank",
            "issuer",
            "operator",
            "央行",
            "商业银行",
            "发行",
            "运营"
          ]
        },
        {
          "points": 3,
          "text": "指出仍存在运营/访问可用性风险（客户暂时无法支付，但余额未消失）",
          "keywords": [
            "operational",
            "availability",
            "access",
            "spend",
            "运营",
            "可用",
            "访问",
            "支付"
          ]
        },
        {
          "points": 4,
          "text": "提出事前控制/恢复责任（备用通道、恢复演练、SLA、客户通知与应急预案）",
          "keywords": [
            "backup",
            "recovery",
            "sla",
            "resilience",
            "portability",
            "恢复",
            "备用",
            "演练",
            "预案"
          ]
        }
      ]
    },
    "titleEn": "CBDCs, Commercial-Bank Funding & e-CNY 2.0 Evaluation",
    "titleZh": "CBDC、商业银行负债区别与 e-CNY 2.0 评估"
  },
  {
    "id": "c10-1",
    "block": "Block 2",
    "classNum": 10,
    "classTitle": "Payment Systems",
    "priority": true,
    "shortTitle": "10.1 Payment Layers, Rails & SVF",
    "title": "支付系统参与方、QR vs NFC、授权不等于最终结算",
    "slidesRef": "Lec10 · Slides 02–23",
    "concepts": [
      {
        "headEn": "Four Payment Layers",
        "bodyEn": "Initiation → Authorization (checking account/fraud) → Clearing (calculating net amounts owed) → Final Settlement (moving funds between institutions). Customer-facing speed and settlement finality are separate layers.",
        "bodyZh": "发起 → 授权 → 清算 → 最终结算；前端秒过不等于资金不可逆最终入账。"
      },
      {
        "headEn": "Same Checkout Screen, Different Underlying Rails",
        "bodyEn": "Two shops using QR codes can run on completely different rails (account-to-account fast payment vs. stored credit card). Fees, settlement timing, and chargeback rules depend on the underlying rail.",
        "bodyZh": "相同二维码背后可能走账户直连或卡组织，费率与结算规则由底层轨道决定。"
      },
      {
        "headEn": "Shared Rails & Stored-Value Models",
        "bodyEn": "UPI scales rapidly via shared open infrastructure; Alipay built trust via escrow and low-cost merchant QR; HKSAR SVFs (AlipayHK, WeChat Pay HK, Octopus) are regulated by HKMA on licensing, float safeguarding, AML/CFT, and complaints.",
        "bodyZh": "UPI 靠共享基建放量，支付宝靠担保与低成本 QR，香港 SVF 受 HKMA 备付金与合规监管。"
      }
    ],
    "workedExample": null,
    "distinction": {
      "titleEn": "Instant Payment Authorization ≠ Final Irreversible Settlement",
      "bodyEn": "A merchant seeing instant approval may wait until next day for net acquirer payout and still face fraud chargebacks.",
      "bodyZh": "即时授权不消除次日结算延迟与欺诈拒付（Chargeback）风险。"
    },
    "cases": [
      {
        "nameEn": "QR Code vs. NFC (Apple Pay / Octopus)",
        "pointEn": "Printed QR lowers merchant terminal cost; NFC adds device-specific card tokenization and fast tap UX, while card payments still settle over card networks.",
        "pointZh": "QR 降小微硬件门槛，NFC 提升体验与令牌安全，但绑卡支付仍走卡组织。"
      }
    ],
    "check": {
      "id": "chk-c10-1",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "即时支付授权是否等于最终不可逆结算",
      "titleEn": "Is Instant Approval Final Payment?",
      "stemEn": "A merchant sees instant payment approval, but its acquirer settles net proceeds the next day and may charge back fraud. Which statement is correct?",
      "stemZh": "商户看到即时支付批准，但收单机构次日才净额结算且可能因欺诈发起拒付。哪项表述正确？",
      "hint": "分离前端结账体验与后端资金清算、拒付层级。",
      "options": [
        {
          "key": "A",
          "en": "Authorization is final settlement.",
          "zh": "授权即等于最终结算。"
        },
        {
          "key": "B",
          "en": "Faster checkout removes credit and fraud risk.",
          "zh": "更快结账消除了信用与欺诈风险。"
        },
        {
          "key": "C",
          "en": "Customer-facing speed and settlement finality are different layers.",
          "zh": "面向客户的结账速度与资金结算终局性属于不同层级。"
        },
        {
          "key": "D",
          "en": "The merchant immediately receives central-bank money.",
          "zh": "商户立即收到了央行货币。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Instant authorization only confirms payment approval at checkout; clearing, net settlement, and fraud chargebacks occur in separate downstream layers.",
      "whyCorrectZh": "前端即时授权只完成交易核准，后端的清算入账与欺诈拒付属于不同层级。",
      "distractors": [
        {
          "key": "A",
          "en": "Next-day net settlement proves authorization is not final settlement.",
          "zh": "次日入账本身就说明授权不是最终结算。"
        },
        {
          "key": "B",
          "en": "Chargeback risk remains even with instant checkout.",
          "zh": "欺诈拒付风险并未消失。"
        },
        {
          "key": "D",
          "en": "Merchants receive commercial-bank settlement funds from their acquirer, not instant central-bank money.",
          "zh": "商户收到的是收单行划转的商业银行资金。"
        }
      ]
    },
    "titleEn": "Payment Architecture: Authorization vs. Final Settlement & Rails",
    "titleZh": "支付系统四层级、授权不等于结算与底层轨道"
  },
  {
    "id": "c10-2",
    "block": "Block 2",
    "classNum": 10,
    "classTitle": "Payment Systems",
    "priority": true,
    "shortTitle": "10.2 Stripe Fees & Payment Connect",
    "title": "Stripe 收单留存收入拆分与内地-香港「跨境支付通 Payment Connect」",
    "slidesRef": "Lec10 · Slides 24–41",
    "concepts": [
      {
        "headEn": "Card Fee Split & Retained Processor Revenue",
        "bodyEn": "Merchant Discount Rate (MDR) splits into issuing-bank interchange fee + card-network fee + retained processor revenue. Retained revenue is NOT profit: tech, fraud screening (e.g., Radar), compliance, and chargebacks must still be paid.",
        "bodyZh": "留存收入 = MDR − 发卡行交换费 − 卡组织费；留存收入不是利润，还须扣运维、风控与拒付。"
      },
      {
        "headEn": "Mainland–HKSAR Payment Connect (22 June 2025)",
        "bodyEn": "Links Hong Kong FPS directly with Chinese Mainland IBPS for real-time small-value remittances; it makes existing public rails interoperable without creating a new wallet or settlement asset.",
        "bodyZh": "直连香港 FPS 与内地 IBPS 实现实时小额跨境汇款，未创造新钱包或新结算资产。"
      },
      {
        "headEn": "Comparing Two Banks' Cross-Border Quotations",
        "bodyEn": "Fix the same recipient-currency amount, then compare (1) total sender cost (FX spread + transfer fees) and (2) payment completion (arrival/posting time, limits, status confirmation, and failed-transfer refunds).",
        "bodyZh": "锁定相同收款外币金额，综合对比总扣款成本（汇率+手续费）与到账/退汇异常处理。"
      }
    ],
    "workedExample": {
      "title": "刷卡收单留存收入拆分（Lec10 Slide 30）",
      "formulaHtml": "<span class=\"math-tag\">Retained Revenue</span> = (MDR − Interchange Fee − Network Fee) × Payment Volume",
      "given": "一笔 $200 刷卡交易，商户费率 MDR = 2.5%，付给发卡行 1.6%，付给卡组织 0.3%。",
      "steps": "收单留存费率 = 2.5% − 1.6% − 0.3% = 0.6%；留存收入 = $200 × 0.6% = $1.20（注意：留存收入并非净利润，还须扣运维、反欺诈与拒付损失）。",
      "titleZh": "刷卡收单留存收入拆分（Lec10 Slide 30）",
      "givenZh": "一笔 $200 刷卡交易，商户费率 MDR = 2.5%，付给发卡行 1.6%，付给卡组织 0.3%。",
      "stepsZh": "收单留存费率 = 2.5% − 1.6% − 0.3% = 0.6%；留存收入 = $200 × 0.6% = $1.20（注意：留存收入并非净利润，还须扣运维、反欺诈与拒付损失）。",
      "titleEn": "Card Processor Retained Revenue Split (Lec10 Slide 30)",
      "givenEn": "$200 card payment: merchant pays 2.5% MDR; processor passes 1.6% to issuing bank and 0.3% to card network.",
      "stepsEn": "Retained rate = 2.5% − 1.6% − 0.3% = 0.6%; Retained revenue = 0.6% × $200 = $1.20 (before operating, fraud, and chargeback costs).",
      "formulaHtmlEn": "<span class=\"math-tag\">Retained Revenue</span> = (MDR − Interchange Fee − Network Fee) × Payment Volume",
      "formulaHtmlZh": "收单机构留存收入 = (商户扣率 MDR − 发卡行交换费 − 卡组织费) × 交易额"
    },
    "distinction": {
      "titleEn": "Removing Correspondent Banks ≠ Removing All Cross-Border Frictions",
      "bodyEn": "Even if a stablecoin removes two correspondent hops, FX spreads, on/off-ramp liquidity, AML/KYC screening, and local bank conversion still remain.",
      "bodyZh": "省去代理行中转后，出入金、换汇、合规与本地法币变现摩擦依然存在。"
    },
    "cases": [
      {
        "nameEn": "Stripe Scale ($1.9T Volume in 2025)",
        "pointEn": "Customer payment volume is not Stripe's revenue; competition compresses processing margins, driving expansion into billing, tax, and fraud software.",
        "pointZh": "1.9 万亿是客户交易量非平台营收，软件增值服务决定长期盈利。"
      }
    ],
    "check": {
      "id": "chk-c10-2",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "刷卡收单留存收入计算",
      "titleEn": "Payment Fees and Processor Revenue",
      "stemEn": "For a $200 card payment, a processor charges the merchant 2.5%. It passes 1.6% of the payment value to the issuing bank and 0.3% to the network. How much does the processor retain before its own operating costs?",
      "stemZh": "一笔 200 美元的刷卡支付中，收单处理商向商户收取 2.5%，向发卡行支付 1.6%，向卡组织支付 0.3%。在扣除自身运营成本前，处理商留存多少美元？",
      "hint": "(2.5% − 1.6% − 0.3%) × $200。",
      "options": [
        {
          "key": "A",
          "en": "$0.60",
          "zh": "$0.60"
        },
        {
          "key": "B",
          "en": "$1.20",
          "zh": "$1.20"
        },
        {
          "key": "C",
          "en": "$3.20",
          "zh": "$3.20"
        },
        {
          "key": "D",
          "en": "$5.00",
          "zh": "$5.00"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Retained rate = 2.5% − 1.6% − 0.3% = 0.6%. Retained revenue = 0.6% × $200 = $1.20.",
      "whyCorrectZh": "留存费率 = 2.5% − 1.6% − 0.3% = 0.6%，留存金额 = $200 × 0.6% = $1.20。",
      "distractors": [
        {
          "key": "A",
          "en": "$0.60 is the 0.3% network fee alone.",
          "zh": "$0.60 只是 0.3% 的卡组织费。"
        },
        {
          "key": "C",
          "en": "$3.20 is the 1.6% interchange fee paid to the issuing bank.",
          "zh": "$3.20 是付给发卡行的交换费。"
        },
        {
          "key": "D",
          "en": "$5.00 is total gross MDR before pass-through fees.",
          "zh": "$5.00 是未扣除过路费的总商户费。"
        }
      ]
    },
    "titleEn": "Card Processing Fee Split (Stripe) & Mainland–HKSAR Payment Connect",
    "titleZh": "Stripe 刷卡费率拆分与内地-香港跨境支付通"
  },
  {
    "id": "c10-3",
    "block": "Block 2",
    "classNum": 10,
    "classTitle": "Payment Systems",
    "priority": true,
    "shortTitle": "10.3 BNPL Economics & AI Agent Payments",
    "title": "嵌入式金融、BNPL 单笔贡献利润与 AI Agent 发起支付",
    "slidesRef": "Lec10 · Slides 42–54",
    "concepts": [
      {
        "headEn": "BNPL Unit Contribution & Thin Margins",
        "bodyEn": "Because customers pay zero interest, the fixed merchant fee (e.g., 4%) must cover funding, servicing, and expected credit losses. A modest rise in ECL quickly wipes out contribution even when purchase volume is unchanged.",
        "bodyZh": "免息模式下收入锁定在商户费，单笔毛利极薄，信用损失小幅上升即由盈转亏。"
      },
      {
        "headEn": "BNPL Funding & Credit Supervision",
        "bodyEn": "Merchants are paid upfront before customers finish repaying instalments—rapid growth creates funding/liquidity needs and risks when borrowers stack multiple plans.",
        "bodyZh": "先付商户后收分期带来资金垫付压力，且面临多头借贷与再融资风险。"
      },
      {
        "headEn": "Payments Initiated by AI Agents (x402 / ACP)",
        "bodyEn": "Automated agentic commerce raises governance questions: which purchases and spending limits did the user authorize, how is consent verified, and who bears the loss on an erroneous or unauthorized purchase?",
        "bodyZh": "AI 代理自动支付须界定用户授权范围、限额控制与错误/盗刷损失责任归属。"
      }
    ],
    "workedExample": {
      "title": "BNPL 单笔结账贡献利润与违约冲击（Lec10 Slide 48）",
      "formulaHtml": "<span class=\"math-tag\">Unit Contribution</span> = Merchant Fee − Funding Cost − Expected Credit Loss (ECL) − Servicing Cost",
      "given": "HK$1,000 消费，商户实收 HK$960（BNPL 商户费 HK$40）；资金成本 HK$10，ECL HK$20，服务成本 HK$5。",
      "steps": "基准情形：贡献 = 40 − 10 − 20 − 5 = +HK$5；若 ECL 从 HK$20 升至 HK$30，新贡献 = 40 − 10 − 30 − 5 = −HK$5（立即由盈转亏）。",
      "titleZh": "BNPL 单笔结账贡献利润与违约冲击（Lec10 Slide 48）",
      "givenZh": "HK$1,000 消费，商户实收 HK$960（BNPL 商户费 HK$40）；资金成本 HK$10，ECL HK$20，服务成本 HK$5。",
      "stepsZh": "基准情形：贡献 = 40 − 10 − 20 − 5 = +HK$5；若 ECL 从 HK$20 升至 HK$30，新贡献 = 40 − 10 − 30 − 5 = −HK$5（立即由盈转亏）。",
      "titleEn": "BNPL One Checkout Contribution & ECL Shock (Lec10 Slide 48)",
      "givenEn": "HK$1,000 purchase: merchant receives HK$960 (HK$40 BNPL fee); funding = HK$10, ECL = HK$20, servicing = HK$5.",
      "stepsEn": "Base case: 40 − 10 − 20 − 5 = +HK$5. If ECL rises to HK$30: 40 − 10 − 30 − 5 = −HK$5 (immediately turns negative).",
      "formulaHtmlEn": "<span class=\"math-tag\">Unit Contribution</span> = Merchant Fee − Funding Cost − Expected Credit Loss (ECL) − Servicing Cost",
      "formulaHtmlZh": "单笔预期贡献 = 商户费 − 资金成本 − 预期信用损失 (ECL) − 服务成本"
    },
    "distinction": {
      "titleEn": "Unchanged BNPL Purchase Volume ≠ Preserved Profitability",
      "bodyEn": "When unit contribution turns negative (e.g., HK$20 → −HK$5 as ECL rises from HK$30 to HK$55 on a HK$2,000 checkout), maintaining or growing volume magnifies total losses.",
      "bodyZh": "单笔贡献转负后，保持或扩大交易额反而放大亏损。"
    },
    "cases": [
      {
        "nameEn": "Open Banking Payment Initiation",
        "pointEn": "Moves bank money directly without card networks under customer consent; recurring payments require explicit limits and revocation controls.",
        "pointZh": "开放银行在授权下直连账户支付，定期扣款须设限额与撤销机制。"
      }
    ],
    "check": {
      "id": "chk-c10-3",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "相同二维码背后的不同底层支付轨道",
      "titleEn": "The Same QR Code, Different Payment Rails",
      "stemEn": "Two shops accept payments through QR codes. One payment routes directly between bank accounts. The other charges a card stored in the customer's app. Which conclusion follows?",
      "stemZh": "两家商铺都通过二维码收款。一笔直接在银行账户间划转，另一笔扣款来自客户 App 中绑定的银行卡。哪项结论成立？",
      "hint": "扫码只是前端交互方式，费率与清算规则由底层轨道决定。",
      "options": [
        {
          "key": "A",
          "en": "Both payments must have the same merchant fee because both use QR codes.",
          "zh": "因都使用二维码，两笔交易的商户费率必然相同。"
        },
        {
          "key": "B",
          "en": "Both payments must settle through the card network.",
          "zh": "两笔交易都必须通过卡组织清算。"
        },
        {
          "key": "C",
          "en": "Neither payment involves a financial intermediary because customers scan a code.",
          "zh": "因客户只是扫码，两笔交易都不涉及金融中介。"
        },
        {
          "key": "D",
          "en": "The checkout technology is similar, but fees and settlement rules depend on the underlying payment rail.",
          "zh": "前端结账技术相似，但费率与结算规则取决于底层支付轨道。"
        }
      ],
      "answer": "D",
      "whyCorrectEn": "QR codes are only a front-end initiation interface; pricing, settlement timing, and dispute rules are governed by the underlying rail (bank-to-bank vs. card network).",
      "whyCorrectZh": "二维码只是前端交互入口，真正的费率、清算速度与争议规则由底层银行账户直连或卡组织轨道决定。",
      "distractors": [
        {
          "key": "A",
          "en": "Card-funded QR payments carry interchange and network fees that bank-to-bank rails avoid.",
          "zh": "绑卡扫码涉及发卡行交换费与卡组织费，费率通常更高。"
        },
        {
          "key": "B",
          "en": "Account-to-account transfers bypass card networks.",
          "zh": "账户直连不走卡组织。"
        },
        {
          "key": "C",
          "en": "Banks, acquirers, and wallet operators remain financial intermediaries.",
          "zh": "银行与支付机构依然是核心金融中介。"
        }
      ]
    },
    "titleEn": "Embedded Credit (BNPL) Unit Economics & AI-Agent Payments",
    "titleZh": "BNPL 单笔经济模型与 AI Agent 发起支付"
  },
  {
    "id": "c11-1",
    "block": "Block 2",
    "classNum": 11,
    "classTitle": "Lending and Crowdfunding",
    "priority": true,
    "shortTitle": "11.1 Digital Lending & First-Loss Risk",
    "title": "数字信贷流程、微众/蚂蚁/WeLab 案例与单笔贷款预期利润",
    "slidesRef": "Lec11 · Slides 02–27",
    "concepts": [
      {
        "headEn": "Why Small Firms Struggle & How FinTech Helps",
        "bodyEn": "Limited credit history and high manual underwriting cost per small loan make branch lending uneconomical. Ecosystem lenders (Ant, WeBank, WeLab Bank) use consented transaction/cash-flow data and digital KYC to lower servicing costs.",
        "bodyZh": "薄信用与高尽调成本制约传统小微贷；数字信贷依托授权经营数据与自动化降本。"
      },
      {
        "headEn": "Expected Profit on One Loan",
        "bodyEn": "ECL = PD × LGD × Principal. Expected profit before tax = Interest income − Funding cost − Operating cost − ECL. Faster approval helps only if pricing covers all four items.",
        "bodyZh": "税前预期利润 = 利息收入 − 资金 − 运营 − ECL；快速审批须以定价覆盖全成本为前提。"
      },
      {
        "headEn": "Funding Source vs. Retained Credit Risk",
        "bodyEn": "Who supplies loan funding and who absorbs default losses are contractually separate. A first-loss guarantee keeps credit exposure on the platform up to the contractual cap even when a partner bank funds the loans.",
        "bodyZh": "资金提供方与信用风险承担方由合同分开界定，首损担保将首损风险留在平台。"
      }
    ],
    "workedExample": {
      "title": "单笔贷款税前预期利润计算（Lec11 Slide 26）",
      "formulaHtml": "ECL = PD × LGD × Principal &nbsp;|&nbsp; <span class=\"math-tag\">Pre-Tax Profit</span> = Interest Income − Funding − OpEx − ECL",
      "given": "1 年期 $1,000 贷款，预期利息收入 $80，资金成本 $30，运营成本 $15；PD = 4%，LGD = 50%。",
      "steps": "Step 1：ECL = 4% × 50% × $1,000 = $20；Step 2：总成本 = $30 + $15 + $20 = $65；Step 3：税前预期利润 = $80 − $65 = $15。",
      "titleZh": "单笔贷款税前预期利润计算（Lec11 Slide 26）",
      "givenZh": "1 年期 $1,000 贷款，预期利息收入 $80，资金成本 $30，运营成本 $15；PD = 4%，LGD = 50%。",
      "stepsZh": "Step 1：ECL = 4% × 50% × $1,000 = $20；Step 2：总成本 = $30 + $15 + $20 = $65；Step 3：税前预期利润 = $80 − $65 = $15。",
      "titleEn": "Expected Profit Before Tax on One Loan (Lec11 Slide 26)",
      "givenEn": "One-year $1,000 loan: expected interest = $80, funding = $30, operating = $15, PD = 4%, LGD = 50%.",
      "stepsEn": "Step 1: ECL = 4% × 50% × $1,000 = $20. Step 2: Total costs = $30 + $15 + $20 = $65. Step 3: Expected profit = $80 − $65 = $15.",
      "formulaHtmlEn": "ECL = PD × LGD × Principal &nbsp;|&nbsp; <span class=\"math-tag\">Pre-Tax Profit</span> = Interest Income − Funding − OpEx − ECL",
      "formulaHtmlZh": "预期信用损失 ECL = 违约概率 × 违约损失率 × 本金 &nbsp;|&nbsp; 税前利润 = 利息 − 资金 − 运营 − ECL"
    },
    "distinction": {
      "titleEn": "Partner Bank Supplies Funding ≠ Platform Bears Zero Credit Risk",
      "bodyEn": "Under a $100 first-loss guarantee on a $1,000 loan with $600 recovery ($400 total loss), the platform absorbs $100 and the investor absorbs $300.",
      "bodyZh": "银行或投资人出资不免除平台的首损赔付担保敞口。"
    },
    "cases": [
      {
        "nameEn": "Two Regulatory Regimes (HKSAR vs. Chinese Mainland)",
        "pointEn": "Both HKMA (OR-2 / CDI) and Mainland NFRA (2025 internet-assisted lending notice) ask three common questions: who is the regulated lender, what is the lawful basis for data, and who absorbs default losses?",
        "pointZh": "两地监管共同追问：持牌主体、数据合法授权基础、最终违约损失兜底方。"
      }
    ],
    "check": {
      "id": "chk-c11-1",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "出资来源与平台首损担保风险",
      "titleEn": "Funding and Retained Credit Risk",
      "stemEn": "A platform arranges loans funded by a partner bank. Under their contract, the platform reimburses the bank for the first $2 million of credit losses. Which statement best describes the platform's risk?",
      "stemZh": "某平台撮合并由合作银行出资放贷，但合同约定平台向银行赔付前 200 万美元的信用损失。哪项最准确描述该平台的风险？",
      "hint": "分离“资金由谁提供”与“首损担保合同下的损失兜底责任”。",
      "options": [
        {
          "key": "A",
          "en": "It bears no credit risk because the loans do not use its funding.",
          "zh": "因未使用自有资金，平台不承担信用风险。"
        },
        {
          "key": "B",
          "en": "It retains credit exposure through the guarantee even though the bank supplies the loan funding.",
          "zh": "尽管由银行出资，平台仍通过首损担保保留了信用风险敞口。"
        },
        {
          "key": "C",
          "en": "Its maximum credit loss must equal the origination fees it receives.",
          "zh": "其最大信用损失必然等于收取的放贷手续费。"
        },
        {
          "key": "D",
          "en": "Its credit exposure disappears when underwriting uses an AI model.",
          "zh": "采用 AI 模型审批后信用风险敞口即消失。"
        }
      ],
      "answer": "B",
      "whyCorrectEn": "Contractual first-loss guarantees retain up to $2 million of credit exposure on the platform regardless of who funded the loans.",
      "whyCorrectZh": "首损担保合同将最高 200 万美元的第一顺位信用风险留在平台身上，与资金由银行提供无关。",
      "distractors": [
        {
          "key": "A",
          "en": "Confuses funding source with contractual loss allocation.",
          "zh": "混淆了出资方与风险承担方。"
        },
        {
          "key": "C",
          "en": "Maximum loss is capped by the $2M guarantee, unrelated to origination fees.",
          "zh": "最大损失由 200 万担保上限决定，与手续费无关。"
        },
        {
          "key": "D",
          "en": "AI underwriting does not eliminate contractual credit exposure.",
          "zh": "AI 审批无法消除合同担保敞口。"
        }
      ]
    },
    "titleEn": "Digital Lending Models, Loan Unit Profit & First-Loss Guarantees",
    "titleZh": "数字信贷模式、单笔贷款预期利润与首损担保"
  },
  {
    "id": "c11-2",
    "block": "Block 2",
    "classNum": 11,
    "classTitle": "Lending and Crowdfunding",
    "priority": true,
    "shortTitle": "11.2 Credit Calibration & Funder Loss",
    "title": "风险排序 vs 概率校准、模型漂移监控与平台失去核心资金方",
    "slidesRef": "Lec11 · Slides 11–16, 46–54",
    "concepts": [
      {
        "headEn": "Ranking vs. Calibration Are Separate Assessments",
        "bodyEn": "A model can rank riskier borrowers above safer ones (4% > 1% vs. realized 7% > 3%) while systematically under-predicting actual default levels. Good ranking never justifies keeping miscalibrated loss pricing.",
        "bodyZh": "风险排序正确不等于概率校准准确；系统性低估违约率会导致定价不足与亏损。"
      },
      {
        "headEn": "Proving an AI Credit Model Truly Improved",
        "bodyEn": "If borrower mix and credit policy changed at the same time, lower defaults may reflect stricter selection. True gain requires out-of-sample cohort evidence under comparable policy/risk, checking calibration and realized losses.",
        "bodyZh": "须在可比政策与客群条件下用样本外同期群的校准度与实际损失验证改进。"
      },
      {
        "headEn": "Marketplace Lender Losing a 70% Funder",
        "bodyEn": "New lending and upfront origination fees drop sharply immediately; servicing fees on existing funded loans stay stable short-term, then decline gradually as old loans mature without replacements.",
        "bodyZh": "失去大资金方使放贷手续费立跌，存量服务费短期平稳、随旧贷到期逐步衰减。"
      }
    ],
    "workedExample": null,
    "distinction": {
      "titleEn": "Good Risk Ranking (AUC) ≠ Accurate Default Calibration",
      "bodyEn": "Investigate calibration drift and check realized LGD/recoveries, macro shifts, or borrower-mix changes before revising ECL and pricing.",
      "bodyZh": "发现预测与实际违约率持续偏离须立即排查校准与回收率并调整定价。"
    },
    "cases": [
      {
        "nameEn": "Diversifying Funding vs. Bank Charter (LendingClub / Upstart)",
        "pointEn": "Multi-funder diversification raises negotiation/compliance costs; obtaining a bank licence for deposit funding adds balance-sheet credit risk, capital rules, and heavier prudential supervision.",
        "pointZh": "多资金方增加谈判合规成本，拿银行牌照吸储则引入表内风险与资本约束。"
      }
    ],
    "check": {
      "id": "chk-c11-2",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "信用模型上线后出现校准偏差的处置",
      "titleEn": "A Credit Model after Launch",
      "stemEn": "A lender's model still ranks riskier borrowers above safer ones. Across several completed loan cohorts, actual default rates exceed its predicted rates. The recorded borrower mix is similar. What is the most appropriate next step?",
      "stemZh": "某机构模型仍能正确排序高低风险借款人，但在多个已完成观察期的贷款同期群中，实际违约率持续高于预测值，且客群结构相似。最恰当的下一步是什么？",
      "hint": "排序没坏但校准偏低，放任不管或盲目扩量都会放大亏损。",
      "options": [
        {
          "key": "A",
          "en": "Keep loss estimates unchanged because the risk ranking still works.",
          "zh": "因风险排序仍有效，保持损失估计不变。"
        },
        {
          "key": "B",
          "en": "Increase approvals to spread the observed losses over more loans.",
          "zh": "扩大放贷规模以分摊损失。"
        },
        {
          "key": "C",
          "en": "Investigate the forecast gap and reassess expected losses and pricing.",
          "zh": "排查预测偏差成因，并重新评估预期损失与贷款定价。"
        },
        {
          "key": "D",
          "en": "Remove default outcomes from monitoring until the model is retrained.",
          "zh": "在重训前将违约结果移出监控。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Persistent under-prediction signals a calibration drift that leaves loans underpriced; the lender must diagnose the gap and update ECL and pricing promptly.",
      "whyCorrectZh": "持续低估实际违约率表明存在校准漂移与定价不足，必须立即排查原因并修订预期损失与定价规则。",
      "distractors": [
        {
          "key": "A",
          "en": "Good ranking does not fix understated loss pricing.",
          "zh": "排序正确不能解决定价偏低问题。"
        },
        {
          "key": "B",
          "en": "Scaling up underpriced loans magnifies losses.",
          "zh": "定价不足时扩量只会亏得更多。"
        },
        {
          "key": "D",
          "en": "Disabling monitoring blinds risk governance during active drift.",
          "zh": "漂移期关闭监控极度危险。"
        }
      ]
    },
    "titleEn": "Model Ranking vs. Calibration, Post-Launch Drift & Funding Concentration",
    "titleZh": "风险排序 vs 概率校准、模型监控与资金断供风险"
  },
  {
    "id": "c11-3",
    "block": "Block 2",
    "classNum": 11,
    "classTitle": "Lending and Crowdfunding",
    "priority": true,
    "shortTitle": "11.3 Crowdfunding Threshold & Risks",
    "title": "众筹模式分类、Kickstarter 费用结构与全有或全无门槛边界",
    "slidesRef": "Lec11 · Slides 28–38",
    "concepts": [
      {
        "headEn": "Four Crowdfunding Models",
        "bodyEn": "Donation, Reward-based (Kickstarter: backers get a promised product, not equity or interest), Debt/Marketplace lending (Kiva/LendingClub), and Equity crowdfunding.",
        "bodyZh": "捐赠、奖励、借贷与股权四类众筹赋予出资人的权利截然不同。"
      },
      {
        "headEn": "What an All-or-Nothing Threshold Proves",
        "bodyEn": "Crossing the funding target proves sufficient pledged demand to collect funds—NOT that the creator can manufacture or deliver the promised reward within budget.",
        "bodyZh": "跨越目标门槛仅证明有足够认捐需求，不证明发起人能按预算生产并履约交付。"
      },
      {
        "headEn": "Remaining Risks & Backer Checks",
        "bodyEn": "After fees (e.g., 5% Kickstarter fee + payment processing), production/cost-overrun risk and delivery/quality/refund risk remain. Backers should verify creator track record, realistic production plans, and refund terms.",
        "bodyZh": "扣平台费与支付费后仍存生产超支与延期/质量/退款风险，出资前须核查履约记录与条款。"
      }
    ],
    "workedExample": {
      "title": "Kickstarter 桌游项目筹资拆解（Lec11 Slide 32）",
      "formulaHtml": "<span class=\"math-tag\">Gross Platform Payout</span> = Total Pledged × (1 − 5% Platform Fee)",
      "given": "500 名支持者每人认捐 US$40（总额 US$20,000），Kickstarter 收取 5% 平台费。",
      "steps": "平台费 = $20,000 × 5% = $1,000；发起人实收 $19,000（扣除支付通道费前），还须用这笔资金覆盖全部生产制造与履约寄送。",
      "titleZh": "Kickstarter 桌游项目筹资拆解（Lec11 Slide 32）",
      "givenZh": "500 名支持者每人认捐 US$40（总额 US$20,000），Kickstarter 收取 5% 平台费。",
      "stepsZh": "平台费 = $20,000 × 5% = $1,000；发起人实收 $19,000（扣除支付通道费前），还须用这笔资金覆盖全部生产制造与履约寄送。",
      "titleEn": "Kickstarter Board Game Campaign Proceeds (Lec11 Slide 32)",
      "givenEn": "500 backers pledge US$40 each (US$20,000 total); Kickstarter charges a 5% platform fee.",
      "stepsEn": "Platform fee = 5% × $20,000 = $1,000; Creator receives $19,000 before separate payment-processing, manufacturing, and shipping costs.",
      "formulaHtmlEn": "<span class=\"math-tag\">Gross Platform Payout</span> = Total Pledged × (1 − 5% Platform Fee)",
      "formulaHtmlZh": "发起人初收款 = 总认捐额 × (1 − 5% 平台费)（尚未扣除支付处理费与生产物流成本）"
    },
    "distinction": {
      "titleEn": "Pledged Demand Reached ≠ Guaranteed Production & Delivery",
      "bodyEn": "Reward crowdfunding platforms connect creators and backers for a fee; they do not guarantee product delivery or quality.",
      "bodyZh": "众筹平台收取撮合费，不替发起人担保交付与成品质量。"
    },
    "cases": [
      {
        "nameEn": "Kickstarter Board Game ($20,000 Goal)",
        "pointEn": "500 backers × $40 = $20,000; 5% platform fee = $1,000; creator receives $19,000 before separate payment-processing, manufacturing, and shipping costs.",
        "pointZh": "平台扣 5%（$1,000），发起人初收 $19,000 仍须覆盖支付费、生产与物流。"
      }
    ],
    "check": {
      "id": "chk-c11-3",
      "type": "calculation",
      "block": "Block 2",
      "titleZh": "Kickstarter 筹资平台费与发起人初收款",
      "titleEn": "Kickstarter Board Game Proceeds",
      "stemEn": "A reward-based crowdfunding campaign on Kickstarter receives pledges from 500 backers at US$40 each, reaching its US$20,000 goal. Kickstarter charges a 5% platform fee (ignore separate payment-processing fees). Calculate (1) Kickstarter's platform fee and (2) the creator's proceeds before processing fees.",
      "stemZh": "某 Kickstarter 奖励型众筹项目获得 500 名支持者每人认捐 40 美元，达成 20,000 美元目标。平台收取 5% 平台费（暂不计另收的支付处理费）。计算：(1) 平台费；(2) 扣除支付处理费前发起人所得金额（美元）。",
      "hint": "总额 = 500 × $40 = $20,000；平台费 = 5%。",
      "marks": 6,
      "fields": [
        {
          "key": "fee",
          "label": "Kickstarter 平台费 (US$)",
          "expected": 1000,
          "unitType": "currency",
          "display": "US$1,000",
          "placeholder": "例如 1000"
        },
        {
          "key": "creator",
          "label": "发起人所得金额 (US$)",
          "expected": 19000,
          "unitType": "currency",
          "display": "US$19,000",
          "placeholder": "例如 19000"
        }
      ],
      "stepsEn": "Total pledges = 500 × $40 = $20,000. Platform fee = 5% × $20,000 = $1,000. Creator proceeds = $20,000 − $1,000 = $19,000 (before payment-processing, production, and shipping costs).",
      "stepsZh": "总认捐额 = 500 × 40 = $20,000；平台费 = 20,000 × 5% = $1,000；发起人所得 = 20,000 − 1,000 = $19,000。"
    },
    "titleEn": "Crowdfunding Types, All-or-Nothing Thresholds & Fulfillment Risk",
    "titleZh": "众筹分类、全有或全无门槛与履约交付风险"
  },
  {
    "id": "c12-1",
    "block": "Block 2",
    "classNum": 12,
    "classTitle": "Robo-Advising, Cyber, RegTech & AI Text",
    "priority": false,
    "shortTitle": "12.1 Robo-Advising & Break-Even AUM",
    "title": "智能投顾商业模式：意愿 vs 承受力、再平衡与盈亏平衡 AUM",
    "slidesRef": "Lec12 · Slides 02–16",
    "concepts": [
      {
        "headEn": "Why Small Accounts Are Hard to Serve",
        "bodyEn": "At 0.25%/year, a $1,000 account generates only $2.50 in annual fees while KYC, compliance, and support cost money. Automation standardizes portfolios and rebalancing to lower per-account servicing costs.",
        "bodyZh": "小额账户年管理费极低却有固定合规与客服成本，智能投顾靠标准化与自动化降本。"
      },
      {
        "headEn": "Willingness vs. Capacity for Loss",
        "bodyEn": "When a questionnaire conflicts—high stated willingness to accept losses, but funds are needed for a house deposit in 1 year or loan repayment in 6 months—objective capacity for loss overrides stated willingness.",
        "bodyZh": "近期刚性现金需求严格限制客观亏损承受能力，优先级高于客户主观意愿。"
      },
      {
        "headEn": "Break-Even AUM Formula",
        "bodyEn": "Break-even AUM* = Annual Fixed Costs / (Management Fee Rate − Variable Servicing Rate). E.g., $600,000 / (0.4% − 0.1%) = $200 million.",
        "bodyZh": "盈亏平衡规模 = 年度固定成本 ÷ (管理费率 − 可变服务费率)。"
      }
    ],
    "workedExample": {
      "title": "智能投顾盈亏平衡管理规模 AUM*（Practice Exam A A16）",
      "formulaHtml": "AUM<sup>*</sup> = <span class=\"math-frac\"><span class=\"num\">Annual Fixed Costs</span><span class=\"den\">Advisory Fee Rate − Variable Servicing Rate</span></span>",
      "given": "年管理费率 0.4%，可变服务成本 0.1%，年度固定成本 US$600,000。",
      "steps": "净边际费率 = 0.4% − 0.1% = 0.3% = 0.003；盈亏平衡规模 AUM* = $600,000 / 0.003 = $200,000,000（US$200 million）。",
      "titleZh": "智能投顾盈亏平衡管理规模 AUM*（Practice Exam A A16）",
      "givenZh": "年管理费率 0.4%，可变服务成本 0.1%，年度固定成本 US$600,000。",
      "stepsZh": "净边际费率 = 0.4% − 0.1% = 0.3% = 0.003；盈亏平衡规模 AUM* = $600,000 / 0.003 = $200,000,000（US$200 million）。",
      "titleEn": "Robo-Adviser Break-Even AUM (Practice Exam A A16)",
      "givenEn": "Management fee = 0.4%/year, variable servicing cost = 0.1%/year, annual fixed costs = US$600,000.",
      "stepsEn": "Net fee margin = 0.4% − 0.1% = 0.3% (0.003). Break-even AUM* = $600,000 / 0.003 = US$200 million.",
      "formulaHtmlEn": "AUM<sup>*</sup> = <span class=\"math-frac\"><span class=\"num\">Annual Fixed Costs</span><span class=\"den\">Advisory Fee Rate − Variable Servicing Rate</span></span>",
      "formulaHtmlZh": "盈亏平衡管理规模 AUM* = 年度固定成本 / (管理费率 − 可变服务费率)"
    },
    "distinction": {
      "titleEn": "Automated Questionnaire / Low Fees ≠ Suitable Short-Horizon Allocation",
      "bodyEn": "Neither automatic rebalancing nor cheaper equity ETFs remove 1-year downside risk when a client faces a near-term cash obligation.",
      "bodyZh": "自动再平衡或低费率股票基金都无法消除短期刚性支出面临的本金下跌风险。"
    },
    "cases": [
      {
        "nameEn": "Betterment & Yu'e Bao Distribution",
        "pointEn": "Betterment separates 0.25% digital advice from 0.65% human CFP premium ($100k min); Yu'e Bao shows embedded payment distribution can dominate standalone advice.",
        "pointZh": "Betterment 分层定价；余额宝印证高频支付分发入口的决定性作用。"
      }
    ],
    "check": {
      "id": "chk-c12-1",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "智能投顾问卷冲突时的首要审视点",
      "titleEn": "Risk Preference and Capacity for Loss",
      "stemEn": "A client selects high risk tolerance in an app, but needs most of the invested money for a house purchase in one year. The robo-adviser recommends an equity-heavy portfolio based only on that answer. What should the adviser reconsider first?",
      "stemZh": "客户在 App 中选择了高风险偏好，但一年后需要大部分资金买房。智能投顾仅凭问卷推荐了高股票仓位组合。顾问首要应重新考虑什么？",
      "hint": "一年内买房这一刚性现金需求直接限制了客观亏损承受能力。",
      "options": [
        {
          "key": "A",
          "en": "Whether a higher expected equity return is enough to offset the cash requirement.",
          "zh": "更高的预期股票收益是否足以抵消现金需求。"
        },
        {
          "key": "B",
          "en": "Whether a cheaper fund removes the need to assess the client's time horizon.",
          "zh": "更低费率的基金是否免除了评估投资期限的必要。"
        },
        {
          "key": "C",
          "en": "The short horizon and cash requirement limit the client's capacity to bear losses, regardless of stated preference.",
          "zh": "无论口头偏好如何，短期限与近期现金需求都严格限制了客户的亏损承受能力。"
        },
        {
          "key": "D",
          "en": "Whether using an automated questionnaire makes the recommendation suitable by itself.",
          "zh": "使用自动化问卷本身是否就让推荐自动合规适当。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "A one-year house purchase tightly constrains capacity for loss, overriding high stated willingness to take risk.",
      "whyCorrectZh": "1 年期买房刚性需求严格制约了客观亏损承受能力，优先级高于客户的主观风险意愿。",
      "distractors": [
        {
          "key": "A",
          "en": "Higher expected return comes with downside crash risk over 1 year.",
          "zh": "高预期收益伴随短期大幅下跌风险。"
        },
        {
          "key": "B",
          "en": "Lower fees never substitute for horizon suitability.",
          "zh": "低费率不能替代期限匹配。"
        },
        {
          "key": "D",
          "en": "Automation does not excuse ignoring conflicting suitability facts.",
          "zh": "自动化问卷不免除适当性把关责任。"
        }
      ]
    },
    "titleEn": "Robo-Advising: Willingness vs. Capacity for Loss & Break-Even AUM",
    "titleZh": "智能投顾：意愿 vs 承受力、再平衡与盈亏平衡规模"
  },
  {
    "id": "c12-2",
    "block": "Block 2",
    "classNum": 12,
    "classTitle": "Robo-Advising, Cyber, RegTech & AI Text",
    "priority": false,
    "shortTitle": "12.2 Cybersecurity & Resilience",
    "title": "金融网络安全来源、Darktrace 异常响应与勒索软件备份隔离",
    "slidesRef": "Lec12 · Slides 17–27",
    "concepts": [
      {
        "headEn": "CIA Triad & Three Sources of Cyber Risk",
        "bodyEn": "Confidentiality, Integrity, Availability. Main risk sources: (1) Stolen credentials (phishing), (2) Unpatched software flaws (Equifax 2017), and (3) Critical vendor failure (CrowdStrike July 2024 update).",
        "bodyZh": "三大目标（机密/完整/可用）与三大风险源（凭证窃取、软件漏洞、第三方供应商故障）。"
      },
      {
        "headEn": "Operational Resilience",
        "bodyEn": "Identify critical customer services, set explicit disruption tolerances, contain suspicious sessions while keeping unaffected payments running, and test restoration regularly with external vendors.",
        "bodyZh": "明确关键业务中断容忍度，隔离异常会话保核心业务，并定期联合外部供应商做恢复演练。"
      },
      {
        "headEn": "Ransomware & Segregated Backups",
        "bodyEn": "If live records and backups share one administrator account, an attacker encrypts both copies at once. Recovery requires separately protected (immutable/offline) backups and regular restoration tests.",
        "bodyZh": "同管理员账号下的备份会与生产库一同被加密；须建立权限隔离的不可变/离线备份并演练恢复。"
      }
    ],
    "workedExample": null,
    "distinction": {
      "titleEn": "Alert Volume Reduction ≠ Security Value Without Checking Missed Incidents",
      "bodyEn": "Cutting daily alerts from 100 to 20 saves review labor only if serious attacks are still detected; evaluate false negatives, false alarms, staff time, and business disruption together.",
      "bodyZh": "警报压降只有在未漏报严重安全事件的前提下才创造净价值。"
    },
    "cases": [
      {
        "nameEn": "Darktrace & Binance Cyber Response",
        "pointEn": "An unusual download is evidence to investigate, not automatic proof of attack; contain narrowly, preserve logs, and verify integrity before restoring withdrawals.",
        "pointZh": "异常行为须先局部隔离与留痕核查，确认安全后再分阶段恢复业务。"
      }
    ],
    "check": {
      "id": "chk-c12-2",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "勒索软件攻击后的有效恢复机制",
      "titleEn": "Recovery after Ransomware",
      "stemEn": "A payment firm keeps live records and backups under the same administrator account. An attacker takes over that account and encrypts both copies. Which change most directly improves the firm's ability to recover?",
      "stemZh": "某支付公司将生产记录与备份置于同一管理员账号下，攻击者控制该账号并加密了两份数据。哪项改进最直接提升公司恢复能力？",
      "hint": "核心是把备份从同一管理员权限中隔离出来，并定期测试能否真的恢复。",
      "options": [
        {
          "key": "A",
          "en": "Maintain separately protected backups and test restoration regularly.",
          "zh": "维护权限独立保护的隔离备份，并定期演练数据恢复。"
        },
        {
          "key": "B",
          "en": "Replicate records more often under the same administrator account.",
          "zh": "在同一管理员账号下提高备份频率。"
        },
        {
          "key": "C",
          "en": "Encrypt the live database more strongly under the same access rules.",
          "zh": "在相同访问规则下加强生产库加密。"
        },
        {
          "key": "D",
          "en": "Retain more login alerts without changing how backups are protected.",
          "zh": "保留更多登录日志但不改变备份保护方式。"
        }
      ],
      "answer": "A",
      "whyCorrectEn": "Separately protected (segregated/immutable) backups cannot be encrypted via the compromised live admin account, and regular restoration drills verify recovery actually works.",
      "whyCorrectZh": "权限独立保护的隔离备份可防止生产账号沦陷波及备份，配合定期恢复演练确保危机时能真正还原数据。",
      "distractors": [
        {
          "key": "B",
          "en": "More frequent copies under the same compromised account still get encrypted together.",
          "zh": "同一账号下复制再勤也会一起被加密。"
        },
        {
          "key": "C",
          "en": "Stronger live encryption does not stop an attacker who already holds admin credentials.",
          "zh": "攻击者已掌握管理员权限时，加强生产库加密无济于事。"
        },
        {
          "key": "D",
          "en": "Logs aid forensics but cannot restore encrypted data.",
          "zh": "日志只能事后追查，无法还原被加密的数据。"
        }
      ]
    },
    "titleEn": "Cybersecurity Sources, Operational Resilience & Ransomware Backups",
    "titleZh": "网络安全风险源、运营韧性与勒索软件备份隔离"
  },
  {
    "id": "c12-3",
    "block": "Block 2",
    "classNum": 12,
    "classTitle": "Robo-Advising, Cyber, RegTech & AI Text",
    "priority": false,
    "shortTitle": "12.3 RegTech Screening & LLM Audits",
    "title": "WeLab 制裁误报核验流程与 LLM 提取财报/赎回条款的审计要点",
    "slidesRef": "Lec12 · Slides 28–40",
    "concepts": [
      {
        "headEn": "Sanctions Screening: Name Match, Differing DOB",
        "bodyEn": "When an applicant matches a listed name but DOB differs and ID is unverified: do NOT auto-reject or auto-approve. Verify additional identifiers (passport/ID), document the resolution, and escalate unresolved doubt.",
        "bodyZh": "同名不同生日且未核验证件时，严禁自动拒单或放行；须核验补充证件、留痕记录并升级疑点。"
      },
      {
        "headEn": "Auditing LLM Financial-Data Extraction",
        "bodyEn": "Always check (1) currency and scaling units (e.g., \"HK$120 million\", not \"120 HK dollars\") and (2) information availability date (actual publication/filing date 15 March 2026, not fiscal year-end 31 December 2025).",
        "bodyZh": "核查 LLM 提取财报的两大高频错：漏掉百万单位（million）、把可用日期错标为期末日。"
      },
      {
        "headEn": "Auditing LLM Summaries of Redemption Terms",
        "bodyEn": "Check (1) customer eligibility (\"approved business account holders\", NOT \"any token holder\") and (2) settlement timing (\"processed on the next business day\" after cutoff, NOT guaranteed \"next-day bank cash\").",
        "bodyZh": "核查 LLM 赎回摘要两大过度概括：把获批企业夸大为所有持币人、把下一工作日处理夸大为次日到账。"
      }
    ],
    "workedExample": null,
    "distinction": {
      "titleEn": "Vendor Software / LLM Draft ≠ Bank's Legal & Compliance Accountability",
      "bodyEn": "Identity vendors and LLMs assist review, but the licensed financial institution sets decision rules and remains fully accountable for onboarding, sanctions, and disclosure accuracy.",
      "bodyZh": "外部合规软件与大模型仅作辅助，持牌机构始终承担最终决策与合规责任。"
    },
    "cases": [
      {
        "nameEn": "Six-Row FinTech Case Canvas (Lec12 Slide 39)",
        "pointEn": "Connect (1) Customer problem, (2) Product workflow, (3) Technology necessity, (4) Unit economics, (5) Risk & regulation, and (6) Competitive advantage.",
        "pointZh": "六维商业分析画布贯通全课程 FinTech 案例分析。"
      }
    ],
    "check": {
      "id": "chk-c12-3",
      "type": "mcq",
      "block": "Block 2",
      "titleZh": "制裁筛查同名不同生日警报处理",
      "titleEn": "A Possible Sanctions Match",
      "stemEn": "A screening system flags a customer whose name matches a sanctions entry. The date of birth differs, and the record has no verified passport number. What is the best next step?",
      "stemZh": "筛查系统标记一名客户与制裁名单同名，出生日期不同且记录中无已核验护照号。最佳下一步是什么？",
      "hint": "切勿自动拒单或自动放行，应核验证据、留痕记录并按规程升级疑点。",
      "options": [
        {
          "key": "A",
          "en": "Reject the customer automatically because the name matches exactly.",
          "zh": "因姓名完全匹配直接自动拒绝。"
        },
        {
          "key": "B",
          "en": "Close the alert automatically because one field differs.",
          "zh": "因一个字段不同直接自动关闭警报。"
        },
        {
          "key": "C",
          "en": "Verify identity evidence, document the review, and escalate unresolved doubt.",
          "zh": "核验身份证件证据、记录审查过程，并将未消除的疑点升级上报。"
        },
        {
          "key": "D",
          "en": "Raise the screening threshold for all customers to reduce similar alerts.",
          "zh": "提高全部客户的筛查阈值以减少类似警报。"
        }
      ],
      "answer": "C",
      "whyCorrectEn": "Sound sanctions compliance requires verifying missing identity documents, recording the evidentiary rationale, and escalating any unresolved ambiguity.",
      "whyCorrectZh": "合规做法是核验缺失的身份证明文件、完整记录审查依据，若仍有疑点则上报合规团队升级处理。",
      "distractors": [
        {
          "key": "A",
          "en": "Auto-rejection causes high false-positive harm for common names.",
          "zh": "自动拒单会导致大量误伤。"
        },
        {
          "key": "B",
          "en": "Auto-closing without ID verification risks severe sanctions breaches.",
          "zh": "未核验证件即放行存在重大违规风险。"
        },
        {
          "key": "D",
          "en": "Loosening thresholds globally undermines AML/sanctions controls.",
          "zh": "盲目放宽阈值会漏掉真正的高风险对象。"
        }
      ]
    },
    "titleEn": "RegTech Sanctions Screening & Auditing LLM Financial Text Outputs",
    "titleZh": "RegTech 制裁筛查流程与 LLM 文本提取审计"
  }
];
