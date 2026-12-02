window.EF5560_REF_DATA = {
  "formulas": [
    {
      "block": "Block 1",
      "lec": "Lec01 / Lec05",
      "name": "Simple Return & Compounded Wealth (单期简单收益与复利财富)",
      "formulaHtml": "r<sub>t</sub> = <span class=\"math-frac\"><span class=\"num\">P<sub>t</sub> − P<sub>t−1</sub></span><span class=\"den\">P<sub>t−1</sub></span></span> &nbsp;|&nbsp; W<sub>T</sub> = W<sub>0</sub> ∏(1 + r<sub>t</sub>)",
      "vars": "P_t 为第 t 期复权收盘价；r_t 为单期简单收益率；W_T 为 T 期后的复利累计财富。",
      "example": "首月 +10%、次月 −10%：算术平均收益 = 0%，但复利终值 W_2 = 1.10 × 0.90 = 0.99（净亏 1%）。",
      "trap": "算术均值用于计算夏普比率，复利路径才反映真实资本增值；拆股/分红必须使用复权价（Adjusted Price）。",
      "formulaHtmlEn": "r<sub>t</sub> = <span class=\"math-frac\"><span class=\"num\">P<sub>t</sub> − P<sub>t−1</sub></span><span class=\"den\">P<sub>t−1</sub></span></span> &nbsp;|&nbsp; W<sub>T</sub> = W<sub>0</sub> ∏(1 + r<sub>t</sub>)",
      "formulaHtmlZh": "单期简单收益 = (当期价 − 上期价) / 上期价 ； 复利财富 = 初始本金 × ∏(1 + 各期收益)"
    },
    {
      "block": "Block 1",
      "lec": "Lec02 / Lec03",
      "name": "Individual-Stock Excess Return (个股超额收益)",
      "formulaHtml": "r<sub>i,t</sub><sup>e</sup> = r<sub>i,t</sub> − r<sub>f,t</sub>",
      "vars": "r_{i,t} 为股票 i 在 t 期的总收益；r_{f,t} 为同期匹配的无风险利率。",
      "example": "个股收益 −0.60%，市场收益 −0.80%，无风险利率 +0.04% → 个股超额收益 = −0.60% − 0.04% = −0.64%。",
      "trap": "超额收益是减去无风险利率 r_f，不是减去市场收益 r_m！（Practice Exam B A2 高频考点）",
      "formulaHtmlEn": "r<sub>i,t</sub><sup>e</sup> = r<sub>i,t</sub> − r<sub>f,t</sub>",
      "formulaHtmlZh": "个股超额收益 = 个股收益率 − 无风险利率"
    },
    {
      "block": "Block 1",
      "lec": "Lec02 / Lec03",
      "name": "Training-Sample Z-Score Standardization (训练集标准化)",
      "formulaHtml": "z<sub>t</sub> = <span class=\"math-frac\"><span class=\"num\">x<sub>t</sub> − x̄<sub>train</sub></span><span class=\"den\">s<sub>train</sub></span></span>",
      "vars": "x̄_train 与 s_train 必须仅使用开发集/训练集计算并固定存储，随后代入验证集与测试集新样本。",
      "example": "开发集均值 2、标准差 2；新样本原始值 4 → z = (4 − 2) / 2 = 1.0。",
      "trap": "严禁使用全样本或测试集自身的均值/标准差进行标准化，否则引入前视偏差并破坏正则化惩罚的尺度一致性。",
      "formulaHtmlEn": "z<sub>t</sub> = <span class=\"math-frac\"><span class=\"num\">x<sub>t</sub> − x̄<sub>train</sub></span><span class=\"den\">s<sub>train</sub></span></span>",
      "formulaHtmlZh": "训练集 Z-Score 标准化 = (观测值 − 训练集均值) / 训练集标准差"
    },
    {
      "block": "Block 1",
      "lec": "Lec02 / Lec03",
      "name": "Out-of-Sample R² vs. Benchmark (样本外决定系数)",
      "formulaHtml": "R<sub>OOS</sub><sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">SSE<sub>model</sub></span><span class=\"den\">SSE<sub>benchmark</sub></span></span>",
      "vars": "SSE_model = ∑(r_t − r̂_t)²；大盘预测基准用滞后 12 个月均值 MA(12)，个股超额收益基准用 0。",
      "example": "SSE_model = 0.0004，SSE_MA12 = 0.0018 → R²_OOS = 1 − 4/18 = 14/18 = 7/9 ≈ 77.8%。",
      "trap": "R²_OOS > 0 仅表示样本外平方误差小于基准，并不自动证明扣费后投资盈利；MA(12) 必须滞后防泄漏。",
      "formulaHtmlEn": "R<sub>OOS</sub><sup>2</sup> = 1 − <span class=\"math-frac\"><span class=\"num\">SSE<sub>model</sub></span><span class=\"den\">SSE<sub>benchmark</sub></span></span>",
      "formulaHtmlZh": "样本外 R² = 1 − (模型预测平方误差和 / 基准模型平方误差和)"
    },
    {
      "block": "Block 1",
      "lec": "Lec05",
      "name": "Drop-to-Zero Feature Importance (置零法特征重要性)",
      "formulaHtml": "ΔR<sub>j</sub><sup>2</sup> = R<sub>full</sub><sup>2</sup> − R<sub>drop j</sub><sup>2</sup> = <span class=\"math-frac\"><span class=\"num\">SSE<sub>drop j</sub> − SSE<sub>full</sub></span><span class=\"den\">SSE<sub>0</sub></span></span>",
      "vars": "SSE_0 为零预测基准的平方误差；不重新拟合模型，仅将第 j 个中心化特征置零后重新计算预测误差。",
      "example": "SSE_0 = 200，原模型 SSE = 80（R²=0.60），置零后 SSE = 100（R²=0.50） → ΔR² = 0.10（10 个百分点）。",
      "trap": "这是原始重要度分数，不是占总重要度的百分比，且不能直接解读为因果效应。",
      "formulaHtmlEn": "ΔR<sub>j</sub><sup>2</sup> = R<sub>full</sub><sup>2</sup> − R<sub>drop j</sub><sup>2</sup> = <span class=\"math-frac\"><span class=\"num\">SSE<sub>drop j</sub> − SSE<sub>full</sub></span><span class=\"den\">SSE<sub>0</sub></span></span>",
      "formulaHtmlZh": "置零法特征重要性 ΔR² = 完整模型 R² − 置零特征 j 后的 R² = (置零后 SSE − 完整 SSE) / 基准 SSE"
    },
    {
      "block": "Block 1",
      "lec": "Lec05",
      "name": "Gross & Net Portfolio Exposure (组合总敞口与净敞口)",
      "formulaHtml": "<span class=\"math-tag\">Gross Exposure</span> = ∑|w<sub>i</sub>| &nbsp;|&nbsp; <span class=\"math-tag\">Net Exposure</span> = ∑w<sub>i</sub>",
      "vars": "w_i 为各资产权重（多头为正、空头为负）。",
      "example": "多头 60% + 空头 40%（w = +0.60, −0.40）→ Gross = |0.60| + |−0.40| = 100%，Net = 0.60 − 0.40 = +20%。",
      "trap": "空头仓位计入总敞口时必须取绝对值；美元中性组合 Net = 0，但 Beta 未必等于 0。",
      "formulaHtmlEn": "<span class=\"math-tag\">Gross Exposure</span> = ∑|w<sub>i</sub>| &nbsp;|&nbsp; <span class=\"math-tag\">Net Exposure</span> = ∑w<sub>i</sub>",
      "formulaHtmlZh": "总敞口 = 各权重绝对值之和（杠杆规模）； 净敞口 = 各权重代数和（多空净方向）"
    },
    {
      "block": "Block 1",
      "lec": "Lec05",
      "name": "Two-Sided Turnover Cost & Net Sharpe Ratio (双边换手与净夏普)",
      "formulaHtml": "<span class=\"math-tag\">Cost</span> = (Buy% + Sell%) × c &nbsp;|&nbsp; SR = <span class=\"math-frac\"><span class=\"num\">r̄<sub>net</sub><sup>e</sup></span><span class=\"den\">σ</span></span> &nbsp;|&nbsp; SR<sub>annual</sub> = SR<sub>weekly</sub> × √52",
      "vars": "c 为单边费率（10 bp = 0.10% = 0.001）；固定每期成本只降低平均收益，不改变收益波动率 σ。",
      "example": "每周买 30%+卖 30%（双边 60%），单边 10bp → 成本 0.06%；毛超额 0.30% → 净超额 0.24%；σ=3% → 周夏普 0.08。",
      "trap": "双边换手率须将买入与卖出相加；周夏普年化乘 √52（月夏普乘 √12），切勿直接乘 52！",
      "formulaHtmlEn": "<span class=\"math-tag\">Cost</span> = (Buy% + Sell%) × c &nbsp;|&nbsp; SR = <span class=\"math-frac\"><span class=\"num\">r̄<sub>net</sub><sup>e</sup></span><span class=\"den\">σ</span></span> &nbsp;|&nbsp; SR<sub>annual</sub> = SR<sub>weekly</sub> × √52",
      "formulaHtmlZh": "换手交易成本 = (买入% + 卖出%) × 单边费率 ； 夏普比率 = 净超额均收益 / 波动率 ； 年化 = 周度 × √52"
    },
    {
      "block": "Block 1",
      "lec": "Lec05",
      "name": "Maximum Drawdown, MDD (最大回撤)",
      "formulaHtml": "MDD = <span class=\"math-frac\"><span class=\"num\">Peak − Subsequent Trough</span><span class=\"den\">Peak</span></span>",
      "vars": "Peak 为此前到达的累计财富高点；Subsequent Trough 为该高点之后的最低点。",
      "example": "财富路径 100 → 120 → 90 → 110：Peak = 120，Trough = 90 → MDD = (120 − 90) / 120 = 25%。",
      "trap": "分母必须是此前高点 Peak（120），绝不能用初始本金（100），也不能用期末值（110）替代最低点。",
      "formulaHtmlEn": "MDD = <span class=\"math-frac\"><span class=\"num\">Peak − Subsequent Trough</span><span class=\"den\">Peak</span></span>",
      "formulaHtmlZh": "最大回撤 MDD = (历史峰值 − 后续谷底) / 历史峰值"
    },
    {
      "block": "Block 1",
      "lec": "Lec05",
      "name": "CAPM Performance Regression & Abnormal Return (CAPM 绩效回归)",
      "formulaHtml": "r̂<sub>p</sub><sup>e</sup> = α + β(r<sub>m</sub> − r<sub>f</sub>) &nbsp;|&nbsp; R<sub>CAPM</sub> = r<sub>f</sub> + β(MKT − RF)",
      "vars": "α 为超额绩效截距，β 为市场风险敞口；必须使用与组合资产匹配的本地市场基准（如港股用恒生指数）。",
      "example": "α = 0.20%，β = 1.50；市场超额收益从 0 升至 2.00% → 拟合组合超额收益从 0.20% 升至 0.20% + 1.50×2.00% = 3.20%。",
      "trap": "当市场超额收益为 0 时，拟合组合超额收益等于 α（而非 0）；单周正异常收益不能确立长期正 α。",
      "formulaHtmlEn": "r̂<sub>p</sub><sup>e</sup> = α + β(r<sub>m</sub> − r<sub>f</sub>) &nbsp;|&nbsp; R<sub>CAPM</sub> = r<sub>f</sub> + β(MKT − RF)",
      "formulaHtmlZh": "CAPM 绩效回归：组合超额收益 = α（超额择股）+ β × 市场超额收益 ； 预期收益 = 无风险利率 + β × 市场风险溢价"
    },
    {
      "block": "Block 2",
      "lec": "Lec06",
      "name": "Receivable Aggregate Advance Cap (应收账款累计融资上限)",
      "formulaHtml": "<span class=\"math-tag\">Remaining Capacity</span> = (Receivable × Cap%) − Recorded Bank Financing",
      "vars": "总上限比例（如 80%）针对同一笔应收账款在所有参与银行的累计融资总额，而非单家银行分别享有。",
      "example": "面额 RMB 200 万，上限 80%（总额度 160 万），Bank A 已贷 130 万 → Bank B 最多再贷 30 万。",
      "trap": "剩余额度仅为风控上限，不能替代信用审查；文件哈希未篡改不等于货物已交付或买方必付款。",
      "formulaHtmlEn": "<span class=\"math-tag\">Remaining Capacity</span> = (Receivable × Cap%) − Recorded Bank Financing",
      "formulaHtmlZh": "剩余可融额度 = (应收账款面额 × 总上限比例) − 共享账本已记录的全部银行融资"
    },
    {
      "block": "Block 2",
      "lec": "Lec07",
      "name": "Bitcoin Treasury NAV per Share (财库公司每股净资产)",
      "formulaHtml": "<span class=\"math-tag\">NAV / Share</span> = <span class=\"math-frac\"><span class=\"num\">Digital Asset Holdings − Debt &amp; Preferred</span><span class=\"den\">Total Shares</span></span>",
      "vars": "溢价增发（发行价 > 原 NAV）会增厚原股东每股 NAV；折价增发（发行价 < 原 NAV）会摊薄每股 NAV。",
      "example": "原 $80M / 8M 股 = $10/股。以 $12 增发 2M 股购币 → ($80M+$24M)/10M = $10.40（增厚）；以 $8 增发 → $9.60（摊薄）。",
      "trap": "即使比特币现货价格不变，若公司股价对 NAV 的溢价收窄或消失，二级市场股东仍会承受巨额亏损。",
      "formulaHtmlEn": "<span class=\"math-tag\">NAV / Share</span> = <span class=\"math-frac\"><span class=\"num\">Digital Asset Holdings − Debt &amp; Preferred</span><span class=\"den\">Total Shares</span></span>",
      "formulaHtmlZh": "每股净资产 NAV/Share = (持有数字资产价值 − 负债与优先股) / 总股本"
    },
    {
      "block": "Block 2",
      "lec": "Lec07",
      "name": "Staking Dollar Return / AMM LP Fee / Halving Revenue (质押/LP/减半)",
      "formulaHtml": "<span class=\"math-tag\">Ending USD</span> = Q<sub>0</sub>(1 + y<sub>stake</sub>)P<sub>new</sub> &nbsp;|&nbsp; <span class=\"math-tag\">LP Fee</span> = Volume × Fee% × Pool Share",
      "vars": "币本位质押收益与美元计价涨跌相互独立；减半仅削减区块补贴部分，不直接改变交易手续费部分。",
      "example": "质押 10 ETH（$2,000）得 4% 币息，币价跌 20% 至 $1,600 → 终值 $16,640，美元回报 −16.8%；补贴占 80% 减半后总收入降 40%。",
      "trap": "LP 手续费收入不是总投资利润（池中资产价格波动与无常损失可抵消手续费）。",
      "formulaHtmlEn": "<span class=\"math-tag\">Ending USD</span> = Q<sub>0</sub>(1 + y<sub>stake</sub>)P<sub>new</sub> &nbsp;|&nbsp; <span class=\"math-tag\">LP Fee</span> = Volume × Fee% × Pool Share",
      "formulaHtmlZh": "美元终值 = 原币数 × (1 + 质押率) × 新币价 ； LP 手续费 = 池交易量 × 费率 × 池份额"
    },
    {
      "block": "Block 2",
      "lec": "Lec08",
      "name": "Tokenized Fund Discount to Reference NAV (代币化基金二级折价)",
      "formulaHtml": "<span class=\"math-tag\">Discount</span> = <span class=\"math-frac\"><span class=\"num\">Reference NAV − Executable Bid</span><span class=\"den\">Reference NAV</span></span>",
      "vars": "Reference NAV 为参考净值；Executable Bid 为二级市场（如周末）实际可成交买价。",
      "example": "参考净值 HK$100，周末可成交买价 HK$99.70，卖出 500 份 → 变现 HK$49,850，折价 (100−99.70)/100 = 0.30%。",
      "trap": "注意小数位别错算成 0.03% 或 3.0%；代币可 24/7 转账不等于随时能按净值零折价变现。",
      "formulaHtmlEn": "<span class=\"math-tag\">Discount</span> = <span class=\"math-frac\"><span class=\"num\">Reference NAV − Executable Bid</span><span class=\"den\">Reference NAV</span></span>",
      "formulaHtmlZh": "二级市场折价率 = (参考净值 NAV − 可成交买价) / 参考净值 NAV"
    },
    {
      "block": "Block 2",
      "lec": "Lec08",
      "name": "DeFi Collateral Ratio & Pool Liquidity (抵押率与借贷池流动性)",
      "formulaHtml": "<span class=\"math-tag\">Collateral Ratio</span> = <span class=\"math-frac\"><span class=\"num\">Collateral Value</span><span class=\"den\">Debt</span></span> &nbsp;|&nbsp; <span class=\"math-tag\">Available Cash</span> = Deposits − Borrows",
      "vars": "抵押率低于清算阈值（如 125%）即触发清算，即使抵押品价值仍高于债务；存款人利率受利用率与协议抽成影响。",
      "example": "$150 抵押 / $100 债务，抵押品跌 20% 至 $120 → 抵押率 120% < 125% 触发清算；池中存 $100M 贷出 $90M，即时可提仅 $10M。",
      "trap": "流动性不足（无法即时取款）≠ 信用违约损失；TVL 会因抵押借出再存入而被重复计算。",
      "formulaHtmlEn": "<span class=\"math-tag\">Collateral Ratio</span> = <span class=\"math-frac\"><span class=\"num\">Collateral Value</span><span class=\"den\">Debt</span></span> &nbsp;|&nbsp; <span class=\"math-tag\">Available Cash</span> = Deposits − Borrows",
      "formulaHtmlZh": "抵押率 = 抵押品实时价值 / 债务总额 ； 借贷池即时可提现金 = 总存款 − 已借出资金"
    },
    {
      "block": "Block 2",
      "lec": "Lec09",
      "name": "Stablecoin Retained Reserve Income & Arbitrage (稳定币留存收入与套利)",
      "formulaHtml": "<span class=\"math-tag\">Retained Income</span> = Reserves × Yield × (1 − Dist%) &nbsp;|&nbsp; <span class=\"math-tag\">Arb Profit</span> = Q($1 − P<sub>mkt</sub>) − Fees",
      "vars": "发行商盈利高度依赖利率环境与渠道分成；套利需扣除交易与赎回费，并受限于机构准入资格与银行截单时间。",
      "example": "$1B 储备 × 3% = $30M，分销占 60% → 留存 $12M；$0.98 买 1,000 枚赎回 $1,000，扣费 $5 → 净利 $15。",
      "trap": "即使 100% 足额储备，若底层为长期债券（久期风险）或遇银行截单/周末，二级市场仍可能脱锚折价。",
      "formulaHtmlEn": "<span class=\"math-tag\">Retained Income</span> = Reserves × Yield × (1 − Dist%) &nbsp;|&nbsp; <span class=\"math-tag\">Arb Profit</span> = Q($1 − P<sub>mkt</sub>) − Fees",
      "formulaHtmlZh": "稳定币留存储备收入 = 储备规模 × 收益率 × (1 − 分销分成) ； 套利净利 = 数量 × ($1 − 市价) − 费用"
    },
    {
      "block": "Block 2",
      "lec": "Lec10",
      "name": "Card Processor Retained Revenue (刷卡收单留存收入)",
      "formulaHtml": "<span class=\"math-tag\">Retained Revenue</span> = (MDR − Interchange Fee − Network Fee) × Volume",
      "vars": "MDR 为商户总费率；Interchange 付给发卡行；Network Fee 付给卡组织。",
      "example": "交易 $1,000，MDR 3%，发卡行 1.8%，卡组织 0.4% → 留存费率 0.8%，留存收入 $8（≠ 利润）。",
      "trap": "留存收入绝非利润！收单机构还需从中支付技术运维、风控反欺诈、合规客服与拒付（chargeback）损失。",
      "formulaHtmlEn": "<span class=\"math-tag\">Retained Revenue</span> = (MDR − Interchange Fee − Network Fee) × Volume",
      "formulaHtmlZh": "刷卡收单留存收入 = (商户扣率 MDR − 发卡行交换费 − 卡组织费) × 交易额"
    },
    {
      "block": "Block 2",
      "lec": "Lec10 / Lec11",
      "name": "BNPL Unit Contribution & Loan Expected Profit / ECL (BNPL 与贷款预期利润)",
      "formulaHtml": "ECL = PD × LGD × Principal &nbsp;|&nbsp; <span class=\"math-tag\">Expected Profit</span> = Revenue − Funding − OpEx − ECL",
      "vars": "BNPL 商户净收款 = 交易额 × (1 − 商户费率)；贷款 ECL = 违约概率 × 违约损失率 × 本金。",
      "example": "BNPL HK$2,000×4%=HK$80，扣资金 18、ECL 30、服务 12 → 贡献 HK$20（若 ECL 升至 55 则亏 HK$5）；贷款 $1,000、PD 4%、LGD 50% → ECL=$20。",
      "trap": "切勿漏扣 ECL，也不要把总成本误当利润；首损担保下按合同先由平台赔付首损上限，超出部分由投资方承担。",
      "formulaHtmlEn": "ECL = PD × LGD × Principal &nbsp;|&nbsp; <span class=\"math-tag\">Expected Profit</span> = Revenue − Funding − OpEx − ECL",
      "formulaHtmlZh": "预期信用损失 ECL = 违约概率 × 违约损失率 × 本金 ； 预期利润 = 收入 − 资金 − 运营/服务 − ECL"
    },
    {
      "block": "Block 2",
      "lec": "Lec12",
      "name": "Robo-Adviser Break-Even AUM (智能投顾盈亏平衡管理规模)",
      "formulaHtml": "AUM<sup>*</sup> = <span class=\"math-frac\"><span class=\"num\">Annual Fixed Costs</span><span class=\"den\">Advisory Fee Rate − Variable Servicing Rate</span></span>",
      "vars": "分子为年度固定成本；分母为净边际费率（管理费率减去随 AUM 变动的可变服务费率）。",
      "example": "固定成本 $600,000，管理费 0.4%，可变成本 0.1% → 净费率 0.3% (0.003) → AUM* = 600,000 / 0.003 = $200 million。",
      "trap": "务必先从管理费率中减去可变服务费率再做除法；注意百分比转小数（0.3% = 0.003）防止差 10 倍。",
      "formulaHtmlEn": "AUM<sup>*</sup> = <span class=\"math-frac\"><span class=\"num\">Annual Fixed Costs</span><span class=\"den\">Advisory Fee Rate − Variable Servicing Rate</span></span>",
      "formulaHtmlZh": "智能投顾盈亏平衡规模 AUM* = 年度固定成本 / (管理费率 − 可变服务费率)"
    }
  ],
  "distinctions": [
    {
      "lec": "Lec01 · Exam B B1",
      "left": "Fiscal Period End (财报期末日)",
      "right": "Public Filing Date (公告日)",
      "pattern": "AI 脚本把 2024 年报数据直接标为 2024-12-31 并用于预测 2025 年 1 月周收益。",
      "rule": "财报实际在次年数月后才公告，使用期末日会引入严重前视偏差（Look-ahead Bias）；必须按 Filing Date 对齐。"
    },
    {
      "lec": "Lec02 · Exam A A2 / B A3",
      "left": "In-Sample R² / Training SSE (样本内拟合)",
      "right": "Out-of-Sample Forecast Error (样本外预测)",
      "pattern": "向 OLS 回归增加更多变量使样本内 R² 从 2% 升至 6%，断言未来预测一定更好。",
      "rule": "增加预测变量使训练集 SSE 只降不升，但可能过拟合噪声，导致样本外预测误差上升。"
    },
    {
      "lec": "Lec02 · Exam B A1",
      "left": "Coefficient p-Value (系数显著性)",
      "right": "OOS Accuracy / Profit (预测改善与盈利)",
      "pattern": "某斜率 p = 0.12（5% 水平不显著），但测试集 MSE 低于 MA12，问两者是否矛盾。",
      "rule": "系数显著性检验与样本外预测准确度是独立维度：不显著不等于预测算错，显著也不保证样本外盈利。"
    },
    {
      "lec": "Lec03 · Exam A A3",
      "left": "PCR (Predictors X Alone)",
      "right": "PLS (X + Training Returns y)",
      "pattern": "比较两种维度压缩方法在构造主成分时是否利用了目标收益 y。",
      "rule": "PCR 仅根据预测变量 X 的方差提取主成分；PLS 同时利用 X 与训练集收益 y 的协方差构造因子（严禁使用测试集 y）。"
    },
    {
      "lec": "Lec05 · Exam B A4",
      "left": "Response Curve / PDP (响应曲线)",
      "right": "Causal Effect (因果关系)",
      "pattern": "固定其他变量画出动量响应曲线先升后降，声称最高点对应保证盈利的因果信号。",
      "rule": "响应曲线只展示已拟合模型的非线性预测关系，既不是实际实现收益，也不能单独确立因果效应。"
    },
    {
      "lec": "Lec11 · Exam A B3 / B A14",
      "left": "Risk Ranking / AUC (风险排序)",
      "right": "Probability Calibration (概率校准)",
      "pattern": "模型预测两组违约率 1% 和 4%，实际为 3% 和 7%（或预测 2%/6%，实际 1%/3%）。",
      "rule": "排序正确（高风险排在前）≠ 概率校准准确；低估违约率会导致贷款定价不足、预期利润虚高。"
    },
    {
      "lec": "Lec11 · Exam B A15",
      "left": "Funding Supplier (资金提供方)",
      "right": "Credit Loss Bearer (风险承担方)",
      "pattern": "合作银行或投资人出资放贷，但平台签署了首损赔付担保合同。",
      "rule": "出资与风险归属由合同分开界定：即使平台未出资，首损担保仍使平台在担保限额内承担第一顺位信用损失。"
    },
    {
      "lec": "Lec06 · Exam A B4 / B A8",
      "left": "Unchanged File Hash (哈希未篡改)",
      "right": "Delivery / No Duplicate Loans (交货/无重复融资)",
      "pattern": "共享账本确认发票上传后未被修改，银行据此直接放款。",
      "rule": "哈希只证明文件自上传后未变；防重复融资需参与银行共享已融资余额，防违约仍需核验物流与信用。"
    },
    {
      "lec": "Lec07 · Exam A A7",
      "left": "Exchange On-Chain Balance (链上余额)",
      "right": "Custody Segregation & Priority (托管隔离与顺位)",
      "pattern": "交易所暂停提币，但链上显示巨额冷钱包余额，问客户追回资产的关键依据。",
      "rule": "链上余额无法说明资产权属与债权顺位；核心依据是托管合同、客户资产隔离安排及其他债权人求偿权。"
    },
    {
      "lec": "Lec08 · Exam A A10",
      "left": "NFT Token Ownership (代币所有权)",
      "right": "Media Access & Copyright (媒体访问与版权)",
      "pattern": "NFT 链上流转记录可查，但图片外链失效且未注明版权许可。",
      "rule": "代币所有权、元数据/媒体持久访问权、商业版权许可三者彼此独立，必须分别核查。"
    },
    {
      "lec": "Lec08 · Exam A A9 / B A10",
      "left": "Token Transfers / Stacked TVL (转账/叠加TVL)",
      "right": "Underlying Yield / Outside Capital (底层生息/新资本)",
      "pattern": "代币化货币基金转账激增或抵押借出再存入推高 TVL，误认为创造了额外收益或新资本。",
      "rule": "基金收益来自底层存款/证券扣费后的利息，与转手次数无关；嵌套锁仓会导致 TVL 重复计算。"
    },
    {
      "lec": "Lec09 · Exam B A13 / B B4a",
      "left": "100% Reserves (储备充足)",
      "right": "Frictionless Instant Arbitrage (即时无折价套利)",
      "pattern": "周末二级市场折价交易，或条款仅限获批企业客户在截单后下一工作日处理赎回。",
      "rule": "赎回准入资格、银行营业与截单时间、资金成本及久期流动性会阻碍即时套利，导致短期折价持续。"
    },
    {
      "lec": "Lec09 · Exam A A11",
      "left": "Retail CBDC (央行直接负债)",
      "right": "Commercial-Bank Deposit (商业银行负债)",
      "pattern": "两者在手机 App 界面上极为相似，问金融债权本质区别。",
      "rule": "无论前端 App 长什么样，零售 CBDC 是中央银行的直接负债，而普通电子存款是对商业银行的债权。"
    },
    {
      "lec": "Lec09 · Exam A A13",
      "left": "Wallet App Outage (渠道宕机)",
      "right": "Loss of Monetary Claim (货币债权灭失)",
      "pattern": "银行运营的数字货币钱包服务宕机一天，但底层公共账本正常运行。",
      "rule": "渠道中断是运营可用性风险，不代表底层余额消失或发生信用违约，须核查应急访问与恢复机制。"
    },
    {
      "lec": "Lec09 · Exam A A12",
      "left": "Cumulative Registrations (累计注册数)",
      "right": "Active & Repeat Payment Use (活跃复购使用)",
      "pattern": "一次性补贴后钱包注册量翻倍，但月活与商户复购无变化。",
      "rule": "评估支付真实采用必须看同周期内的活跃钱包数、复购频次及清晰交易分母，而非累计注册量。"
    },
    {
      "lec": "Lec10 · Lec10 Slide 23",
      "left": "Instant Authorization (即时授权)",
      "right": "Final Settlement / No Chargeback (最终结算)",
      "pattern": "收银台秒级显示支付成功，但次日才净额入账且可能被发起欺诈拒付。",
      "rule": "前端授权速度与后端清算结算终局性属于不同层级；快速结账不消除信用、欺诈与拒付风险。"
    },
    {
      "lec": "Lec12 · Exam A A14 / B A16",
      "left": "Willingness to Take Risk (主观意愿)",
      "right": "Capacity for Loss (客观承受能力)",
      "pattern": "客户问卷称不怕亏损，但大部分资金明年/半年后要用于买房或还贷。",
      "rule": "短期刚性现金需求严格限制了客观亏损承受能力，即使主观意愿很高也应降低组合风险。"
    },
    {
      "lec": "Lec12 · Exam B B4b",
      "left": "Shared-Credential Backup (同权限备份)",
      "right": "Segregated Backup & Drills (隔离备份与演练)",
      "pattern": "支付公司将生产库与备份置于同一管理员账号下，遭勒索软件同时加密。",
      "rule": "同权限备份在账号沦陷时会同步失效；须采用权限分离的不可变/离线隔离备份，并定期演练恢复流程。"
    }
  ],
  "glossary": [
    {
      "en": "Look-ahead bias / Data leakage",
      "zh": "前视偏差 / 数据泄漏",
      "lec": "Lec01",
      "ctx": "Using fiscal period end instead of filing date introduces look-ahead bias into return prediction."
    },
    {
      "en": "Adjusted price",
      "zh": "复权价格",
      "lec": "Lec01",
      "ctx": "Adjusted prices account for stock splits and cash dividends on a comparable economic basis."
    },
    {
      "en": "Frozen universe",
      "zh": "固定成分股池",
      "lec": "Lec01",
      "ctx": "Replacing a delisted stock with a later index entrant leaks future membership information."
    },
    {
      "en": "Filing / Publication date",
      "zh": "财报公告日 / 披露日",
      "lec": "Lec01",
      "ctx": "Predictors from financial statements can only enter trading decisions after the filing date."
    },
    {
      "en": "Relative-value trade",
      "zh": "相对价值交易（多空配对）",
      "lec": "Lec01",
      "ctx": "Long PDD / Short JD expresses a relative business hypothesis but does not remove all idiosyncratic risks."
    },
    {
      "en": "Multicollinearity",
      "zh": "多重共线性",
      "lec": "Lec02",
      "ctx": "Correlated predictors make individual OLS slope estimates unstable across samples."
    },
    {
      "en": "Out-of-sample (OOS) R-squared",
      "zh": "样本外决定系数",
      "lec": "Lec02",
      "ctx": "OOS R² compares the model test SSE against the lagged MA(12) benchmark SSE."
    },
    {
      "en": "Lagged MA(12) benchmark",
      "zh": "滞后 12 期移动平均基准",
      "lec": "Lec02",
      "ctx": "For forecast month t, lagged MA(12) averages returns from t−12 through t−1 only."
    },
    {
      "en": "Standardization (Z-score)",
      "zh": "标准化",
      "lec": "Lec02/03",
      "ctx": "Standardize using development-sample means and standard deviations before applying penalties."
    },
    {
      "en": "Ridge regression (L2 penalty)",
      "zh": "岭回归（L2 平方惩罚）",
      "lec": "Lec03",
      "ctx": "Ridge shrinks correlated slopes toward zero for stability without setting them strictly to zero."
    },
    {
      "en": "LASSO (L1 penalty)",
      "zh": "套索回归（L1 绝对值惩罚）",
      "lec": "Lec03",
      "ctx": "LASSO performs variable selection by shrinking some predictor coefficients exactly to zero."
    },
    {
      "en": "Elastic Net",
      "zh": "弹性网络",
      "lec": "Lec03",
      "ctx": "Elastic Net combines L1 and L2 penalties to balance sparsity and grouped retention of correlated signals."
    },
    {
      "en": "Forward selection",
      "zh": "前向逐步选择",
      "lec": "Lec03",
      "ctx": "Forward selection adds predictors one by one and stops when validation MSE rises."
    },
    {
      "en": "Principal Component Regression (PCR)",
      "zh": "主成分回归",
      "lec": "Lec03",
      "ctx": "PCR forms unsupervised components from predictors alone before fitting the return equation."
    },
    {
      "en": "Partial Least Squares (PLS)",
      "zh": "偏最小二乘回归",
      "lec": "Lec03",
      "ctx": "PLS uses both predictors and training returns when constructing components."
    },
    {
      "en": "Cross-sectional ranking",
      "zh": "截面排序",
      "lec": "Lec03/04",
      "ctx": "A model can have weak point-forecast accuracy yet still rank stocks usefully for a long-short spread."
    },
    {
      "en": "Regression tree / Regime split",
      "zh": "回归树 / 状态分裂",
      "lec": "Lec04",
      "ctx": "A time-series tree splits months into macro regimes; a cross-sectional tree splits firms within each month."
    },
    {
      "en": "Minimum leaf size",
      "zh": "最小叶节点样本量",
      "lec": "Lec04",
      "ctx": "Small leaf support (e.g. 4 months) signals an unstable threshold that is not investable."
    },
    {
      "en": "Interaction effect",
      "zh": "交互效应",
      "lec": "Lec04",
      "ctx": "Momentum predicting gains in calm markets and losses in volatile markets requires an interaction."
    },
    {
      "en": "Bagging / Random Forest",
      "zh": "装袋法 / 随机森林",
      "lec": "Lec04",
      "ctx": "Random Forests average trees trained on bootstrap samples with random predictor subsets."
    },
    {
      "en": "Gradient Boosting",
      "zh": "梯度提升树",
      "lec": "Lec04",
      "ctx": "Gradient boosting fits trees sequentially to correct prior forecast residuals; tune learning rate and tree count together."
    },
    {
      "en": "Hidden unit (Neural Network)",
      "zh": "隐藏神经元 / 隐藏单元",
      "lec": "Lec04",
      "ctx": "Nonlinear hidden units combine inputs to capture interactions, but more units risk overfitting."
    },
    {
      "en": "Early stopping",
      "zh": "早停法",
      "lec": "Lec04",
      "ctx": "Select training epochs where validation loss reaches its minimum, even if training loss keeps falling."
    },
    {
      "en": "Drop-to-zero importance",
      "zh": "置零法特征重要性",
      "lec": "Lec05",
      "ctx": "Measures the drop in fitted R² when one centered predictor is set to zero without refitting."
    },
    {
      "en": "Response curve (PDP)",
      "zh": "响应曲线 / 部分依赖图",
      "lec": "Lec05",
      "ctx": "Plots fitted predictions as one input varies while holding others fixed; does not prove causality."
    },
    {
      "en": "Gross vs. Net exposure",
      "zh": "总敞口 vs 净敞口",
      "lec": "Lec05",
      "ctx": "60% long and 40% short yields 100% gross exposure and +20% net exposure."
    },
    {
      "en": "Turnover & Transaction costs",
      "zh": "换手率与交易成本",
      "lec": "Lec05",
      "ctx": "Buying 30% and selling 30% at 10 bp per trade deducts 0.06% from mean return without changing volatility."
    },
    {
      "en": "Sharpe ratio (Weekly / Annualized)",
      "zh": "夏普比率（周度/年化）",
      "lec": "Lec05",
      "ctx": "Weekly Sharpe = mean excess return / volatility; multiply by √52 to annualize."
    },
    {
      "en": "Maximum drawdown (MDD)",
      "zh": "最大回撤",
      "lec": "Lec05",
      "ctx": "Largest percentage decline from a prior peak to a subsequent trough, divided by the peak."
    },
    {
      "en": "CAPM Alpha & Beta",
      "zh": "CAPM 阿尔法与贝塔",
      "lec": "Lec05",
      "ctx": "Evaluate HKSAR stocks using the Hang Seng market excess return as the local benchmark."
    },
    {
      "en": "Cryptographic hash",
      "zh": "加密哈希（数字指纹）",
      "lec": "Lec06",
      "ctx": "Confirms a document has not changed since upload, but cannot prove physical delivery."
    },
    {
      "en": "Public / Private key & Signature",
      "zh": "公私钥与数字签名",
      "lec": "Lec06",
      "ctx": "Signed with private key, verified with public key; proves authorization and message integrity."
    },
    {
      "en": "Double-spending problem",
      "zh": "双花问题",
      "lec": "Lec06",
      "ctx": "Consensus rules prevent the same digital asset from being spent twice without a central operator."
    },
    {
      "en": "Duplicate receivables financing",
      "zh": "应收账款重复融资",
      "lec": "Lec06",
      "ctx": "Requires a shared record of outstanding loans updated by all participating banks."
    },
    {
      "en": "Aggregate advance cap",
      "zh": "累计融资上限比例",
      "lec": "Lec06",
      "ctx": "An 80% cap on an RMB 2M receivable limits total financing across all lenders to RMB 1.6M."
    },
    {
      "en": "Reconciliation",
      "zh": "对账 / 账目核对",
      "lec": "Lec06/08",
      "ctx": "Shared ledgers reduce manual reconciliation discrepancies across institutions."
    },
    {
      "en": "Bitcoin halving",
      "zh": "比特币减半",
      "lec": "Lec07",
      "ctx": "Cuts the block subsidy in half while leaving transaction fee revenue unchanged."
    },
    {
      "en": "Hard fork (BTC / BCH)",
      "zh": "硬分叉",
      "lec": "Lec07",
      "ctx": "BTC and BCH share pre-split history but follow separate rules, transactions, and market prices afterward."
    },
    {
      "en": "Hardware wallet",
      "zh": "硬件钱包（冷签名）",
      "lec": "Lec07",
      "ctx": "Improves security by isolating private-key signing from internet-connected devices."
    },
    {
      "en": "Net Asset Value (NAV) per share",
      "zh": "每股净资产",
      "lec": "Lec07",
      "ctx": "Issuing shares above NAV is accretive to existing holders; issuing below NAV is dilutive."
    },
    {
      "en": "Smart contract & Oracle",
      "zh": "智能合约与预言机",
      "lec": "Lec07",
      "ctx": "Correct code execution cannot protect against incorrect off-chain data supplied by an oracle."
    },
    {
      "en": "Staking yield",
      "zh": "质押收益率",
      "lec": "Lec07",
      "ctx": "Earning more ETH via staking does not guarantee a positive US-dollar return if ETH price falls."
    },
    {
      "en": "Automated Market Maker (AMM)",
      "zh": "自动做市商（流动性池）",
      "lec": "Lec07",
      "ctx": "Deeper pools reduce price impact; LP fee income is not total profit due to asset price changes."
    },
    {
      "en": "Client-asset segregation",
      "zh": "客户资产隔离",
      "lec": "Lec07",
      "ctx": "Crucial in trading-platform insolvency alongside custody contracts and competing creditor claims."
    },
    {
      "en": "Total Value Locked (TVL)",
      "zh": "总锁仓价值",
      "lec": "Lec08",
      "ctx": "Locking $100 in Protocol A, borrowing $60, and depositing in B reports $160 TVL from $100 original capital."
    },
    {
      "en": "Non-Fungible Token (NFT)",
      "zh": "非同质化代币",
      "lec": "Lec08",
      "ctx": "Token ownership, off-chain media accessibility, and legal copyright license require separate verification."
    },
    {
      "en": "Real-World Assets (RWA)",
      "zh": "现实世界资产代币化",
      "lec": "Lec08",
      "ctx": "Tokenized gold or bonds still depend on off-chain custody, audits, and enforceable legal redemption rights."
    },
    {
      "en": "Delivery versus Payment (DvP)",
      "zh": "券款对付",
      "lec": "Lec08",
      "ctx": "HSBC Orion links bond delivery to payment to reduce settlement and reconciliation friction."
    },
    {
      "en": "Reference NAV & Executable bid",
      "zh": "参考净值与可成交买价",
      "lec": "Lec08",
      "ctx": "Transferability does not guarantee exit liquidity near reference NAV during weekend trading."
    },
    {
      "en": "Collateralization & Liquidation threshold",
      "zh": "抵押率与清算阈值",
      "lec": "Lec08",
      "ctx": "Liquidation can trigger while collateral still exceeds debt (e.g., ratio drops below 125%)."
    },
    {
      "en": "Liquidity pool utilization",
      "zh": "借贷池资金利用率",
      "lec": "Lec08",
      "ctx": "High utilization limits immediate withdrawals even when all loans remain fully collateralized."
    },
    {
      "en": "Algorithmic stablecoin & Death spiral",
      "zh": "算法稳定币与死亡螺旋",
      "lec": "Lec09",
      "ctx": "UST-LUNA relied on reflexive mint/burn incentives that collapsed when confidence fell."
    },
    {
      "en": "Reserve income & Distribution split",
      "zh": "储备利息收入与分销分成",
      "lec": "Lec09",
      "ctx": "Issuer retained revenue depends on reserve yield minus partner distribution share and operating costs."
    },
    {
      "en": "Redemption cutoff & Arbitrage friction",
      "zh": "赎回截单时间与套利摩擦",
      "lec": "Lec09",
      "ctx": "Restricted eligibility, weekend bank cutoffs, and funding costs allow temporary stablecoin discounts."
    },
    {
      "en": "Duration risk",
      "zh": "久期风险",
      "lec": "Lec09",
      "ctx": "Backing instant-par stablecoins with 10-year bonds exposes reserves to market-value and liquidity losses."
    },
    {
      "en": "Retail vs. Wholesale CBDC",
      "zh": "零售型与批发型央行数字货币",
      "lec": "Lec09",
      "ctx": "A retail CBDC is a direct central-bank liability, distinct from commercial-bank deposits."
    },
    {
      "en": "Active wallets & Denominator",
      "zh": "活跃钱包数与评估分母",
      "lec": "Lec09",
      "ctx": "Cumulative wallet registrations do not prove sustained payment adoption without active/repeat usage."
    },
    {
      "en": "Authorization vs. Final settlement",
      "zh": "支付授权 vs 最终结算",
      "lec": "Lec10",
      "ctx": "Instant checkout approval does not eliminate next-day settlement delay or fraud chargebacks."
    },
    {
      "en": "Merchant Discount Rate (MDR)",
      "zh": "商户扣率",
      "lec": "Lec10",
      "ctx": "Retained processor revenue = MDR minus issuing-bank interchange fee and card-network fee."
    },
    {
      "en": "Interchange fee",
      "zh": "发卡行交换费",
      "lec": "Lec10",
      "ctx": "The largest pass-through component of card processing fees, paid to the issuing bank."
    },
    {
      "en": "Chargeback",
      "zh": "拒付 / 退单",
      "lec": "Lec10",
      "ctx": "Fraudulent or disputed card transactions can be reversed against the merchant after authorization."
    },
    {
      "en": "Stored-Value Facility (SVF)",
      "zh": "储值支付工具",
      "lec": "Lec10",
      "ctx": "Regulated by HKMA focusing on licensing, float safeguarding, AML/CFT, and complaint handling."
    },
    {
      "en": "Payment Connect (跨境支付通)",
      "zh": "内地-香港跨境支付通",
      "lec": "Lec10",
      "ctx": "Links Hong Kong FPS and Mainland IBPS; compare banks on total cost (FX+fees) and completion/delivery time."
    },
    {
      "en": "On-ramp / Off-ramp",
      "zh": "法币出入金通道",
      "lec": "Lec10",
      "ctx": "Removing correspondent hops with stablecoins still leaves FX, compliance, and local cash conversion frictions."
    },
    {
      "en": "Buy Now, Pay Later (BNPL)",
      "zh": "先买后付",
      "lec": "Lec10",
      "ctx": "Merchant fees must cover funding, servicing, and expected credit losses; unchanged volume does not protect profit if defaults rise."
    },
    {
      "en": "Expected Credit Loss (ECL)",
      "zh": "预期信用损失",
      "lec": "Lec11",
      "ctx": "ECL = PD × LGD × Principal; must be deducted alongside funding and operating costs."
    },
    {
      "en": "Probability of Default (PD) & LGD",
      "zh": "违约概率与违约损失率",
      "lec": "Lec11",
      "ctx": "LGD is the share of principal lost if default occurs (1 − recovery rate)."
    },
    {
      "en": "Ranking vs. Calibration",
      "zh": "风险排序 vs 概率校准",
      "lec": "Lec11",
      "ctx": "A model can rank riskier borrowers correctly while systematically under- or over-predicting actual default rates."
    },
    {
      "en": "First-loss guarantee",
      "zh": "首损赔付担保",
      "lec": "Lec11",
      "ctx": "Keeps credit risk on the platform up to the contractual cap even when an external bank funds the loans."
    },
    {
      "en": "All-or-nothing crowdfunding",
      "zh": "全有或全无众筹",
      "lec": "Lec11",
      "ctx": "Crossing the funding threshold proves pledged demand, not production capability or delivery assurance."
    },
    {
      "en": "Funding concentration risk",
      "zh": "资金来源集中度风险",
      "lec": "Lec11",
      "ctx": "Losing a 70% new-loan funder immediately hits origination fees while existing servicing fees decline gradually."
    },
    {
      "en": "Willingness vs. Capacity for loss",
      "zh": "风险意愿 vs 亏损承受能力",
      "lec": "Lec12",
      "ctx": "A near-term house purchase or loan repayment restricts capacity for loss regardless of high stated willingness."
    },
    {
      "en": "Break-even AUM",
      "zh": "盈亏平衡管理规模",
      "lec": "Lec12",
      "ctx": "Annual fixed costs divided by net fee rate (management fee minus variable servicing fee)."
    },
    {
      "en": "Operational resilience",
      "zh": "运营韧性",
      "lec": "Lec12",
      "ctx": "Ability to maintain or rapidly restore critical client services during cyberattacks or vendor outages."
    },
    {
      "en": "Segregated / Immutable backup",
      "zh": "权限隔离 / 不可变备份",
      "lec": "Lec12",
      "ctx": "Prevents ransomware from encrypting backups alongside live records; must be paired with restoration drills."
    },
    {
      "en": "Sanctions screening & False positive",
      "zh": "制裁名单筛查与误报核验",
      "lec": "Lec12",
      "ctx": "Same name with differing DOB requires verifying additional IDs and documenting/escalating unresolved doubt."
    },
    {
      "en": "LLM hallucination / Overstatement",
      "zh": "大模型幻觉 / 过度概括",
      "lec": "Lec12",
      "ctx": "LLM drafts must be audited for units (HK$ million), filing dates, customer eligibility, and bank cash timing."
    }
  ],
  "a4Blueprint": {
    "side1": [
      {
        "id": "s1-hdr",
        "title": "顶角预留：Seat Number & Student ID",
        "space": "顶部 5%",
        "items": "考场必写信息，务必留出清晰空白格，考后随试卷上交。"
      },
      {
        "id": "s1-b1-data",
        "title": "Class 1–2：数据防泄漏与 OOS 框架",
        "space": "约 20%",
        "items": "复权价、固定成分股池、Filing Date ≠ Period End；Train/Val/Test 划分、仅用训练集标准化、MA(12) 滞后基准。"
      },
      {
        "id": "s1-b1-ml",
        "title": "Class 3–4：线性与非线性 ML 对比",
        "space": "约 25%",
        "items": "Forward Selection / Ridge / LASSO / Elastic Net；PCR(仅X) vs PLS(用X与训练y)；树深度与最小叶节点；Bagging/RF/Boosting；Early Stopping 看验证集。"
      },
      {
        "id": "s1-f1",
        "title": "Block 1 核心公式（#1–#9）",
        "space": "约 30%",
        "items": "单期/复利收益、超额收益(r−rf)、Z-Score、OOS R²、Drop-to-Zero ΔR²、Gross/Net 敞口、双边换手与净夏普(×√52)、MDD(分母为Peak)、CAPM。"
      },
      {
        "id": "s1-f2",
        "title": "Block 2 核心公式（#10–#18）",
        "space": "约 20%",
        "items": "应收账款 80% 上限、每股 NAV、质押美元回报/减半/LP费、二级折价、抵押率、稳定币净收入/套利、刷卡留存收入、BNPL/贷款 ECL、盈亏平衡 AUM。"
      }
    ],
    "side2": [
      {
        "id": "s2-b2-chain",
        "title": "Class 6–8：区块链、加密与 RWA/DeFi",
        "space": "约 25%",
        "items": "哈希/签名/双花、SAFE 共享已融资记录、Strategy 溢价/折价增发、Oracle 数据风险、NFT 三权分离、TVL 重复计算、ChinaAMC/Orion、Aave 流动性池挤兑。"
      },
      {
        "id": "s2-b2-pay",
        "title": "Class 9–10：稳定币、CBDC 与支付",
        "space": "约 25%",
        "items": "UST-LUNA 螺旋、Circle vs Tether、赎回截单与套利摩擦、CBDC vs 商业银行存款、e-CNY 活跃度与分母、授权≠结算、Stripe 费率拆解、Payment Connect 报价与到账、BNPL。"
      },
      {
        "id": "s2-b2-lend",
        "title": "Class 11–12：信贷、众筹、投顾与风控",
        "space": "约 20%",
        "items": "排序 vs 校准、资金方 vs 首损担保、全有或全无众筹交付风险、失去资金方影响、Willingness vs Capacity、隔离备份与恢复演练、制裁核验流程、LLM 提取审计要点。"
      },
      {
        "id": "s2-dist",
        "title": "18 组高频易混辨析（A ≠ B 速查表）",
        "space": "约 30%",
        "items": "直接抄写左侧「术语与公式 → 易混辨析」中的 18 组关键对立词（每组 1 行精简口诀），覆盖 Section A 与 Section B 绝大部分陷阱。"
      }
    ]
  },
  "prepChecklist": [
    {
      "id": "ck-canvas",
      "title": "核对 Canvas 最终考试公告",
      "desc": "确认最终考试日期、时间、考场座位号，以及是否允许携带非编程计算器。"
    },
    {
      "id": "ck-ta",
      "title": "回看 12 月 6 日 TA Tutorial 录屏",
      "desc": "对照 TA 讲解的模拟卷思路，查漏补缺简答题英文表述规范。"
    },
    {
      "id": "ck-a4",
      "title": "亲手抄写完成 1 张双面 A4 笔记纸",
      "desc": "确保 100% 手写（严禁打印），并在正面顶角预留 Seat Number 与 Student ID 填写处。"
    },
    {
      "id": "ck-exams",
      "title": "完成 Practice Exam A 与 B 限时自测",
      "desc": "至少完成一套 2 小时全真限时模考，熟悉英文题干阅读节奏与手算速度。"
    },
    {
      "id": "ck-dist",
      "title": "过一遍全部 18 条公式与 18 组易混辨析",
      "desc": "重点复习 r_e = r − r_f、MDD 分母为 Peak、Ranking ≠ Calibration、留存收入 ≠ 利润。"
    },
    {
      "id": "ck-mistakes",
      "title": "清空或复盘「错题日志」中的全部记录",
      "desc": "考前导出一次 AI 复盘报告 (.md) 做最后冲刺回顾。"
    }
  ],
  "resources": [
    {
      "cat": "exams",
      "ext": "PDF",
      "name": "syllabus_EF5560_2026.pdf",
      "desc": "EF5560 官方课程大纲（评分结构、教学大纲、考试说明）",
      "meta": "159 KB · 3 页",
      "path": "resources/admin/syllabus_EF5560_2026.pdf"
    },
    {
      "cat": "exams",
      "ext": "PDF",
      "name": "practice_exam_A.pdf",
      "desc": "官方期末模拟卷 A（14 页原卷，22 题 / 100 分）",
      "meta": "171 KB · 14 页",
      "path": "resources/exams/practice_exam_A.pdf"
    },
    {
      "cat": "exams",
      "ext": "PDF",
      "name": "practice_exam_B.pdf",
      "desc": "官方期末模拟卷 B（14 页原卷，22 题 / 100 分）",
      "meta": "160 KB · 14 页",
      "path": "resources/exams/practice_exam_B.pdf"
    },
    {
      "cat": "guides",
      "ext": "PDF",
      "name": "EF5560_Lec11_Bilingual_QA_Slides.pdf",
      "desc": "Class 11 双语随堂题精解参考（上行 EN / 下行 CN 排版）",
      "meta": "1.0 MB · 6 页",
      "path": "resources/guides/EF5560_Lec11_Bilingual_QA_Slides.pdf"
    },
    {
      "cat": "guides",
      "ext": "PDF",
      "name": "EF5560_Lec12_Bilingual_QA_Slides.pdf",
      "desc": "Class 12 双语随堂题精解参考（投顾、网络安全、RegTech 与 LLM 审计）",
      "meta": "1.0 MB · 5 页",
      "path": "resources/guides/EF5560_Lec12_Bilingual_QA_Slides.pdf"
    },
    {
      "cat": "b1",
      "ext": "PDF",
      "name": "Lec01_Data_and_Vibe_Coding.pdf",
      "desc": "Class 01：金融数据、PDD-JD 案例、时间对齐与前视偏差",
      "meta": "4.4 MB · 58 页",
      "path": "resources/slides/Lec01_Data_and_Vibe_Coding.pdf"
    },
    {
      "cat": "b1",
      "ext": "PDF",
      "name": "Lec02_Regression_Vibe_Coding.pdf",
      "desc": "Class 02：回归分析、收益可预测性与样本外设计",
      "meta": "3.4 MB · 56 页",
      "path": "resources/slides/Lec02_Regression_Vibe_Coding.pdf"
    },
    {
      "cat": "b1",
      "ext": "PDF",
      "name": "Lec03_Linear_Machine_Learning.pdf",
      "desc": "Class 03：线性机器学习（Ridge/LASSO/Elastic Net/PCR/PLS）",
      "meta": "3.9 MB · 54 页",
      "path": "resources/slides/Lec03_Linear_Machine_Learning.pdf"
    },
    {
      "cat": "b1",
      "ext": "PDF",
      "name": "Lec04_Nonlinear_Machine_Learning.pdf",
      "desc": "Class 04：非线性机器学习（回归树、随机森林、提升树、神经网络）",
      "meta": "6.3 MB · 56 页",
      "path": "resources/slides/Lec04_Nonlinear_Machine_Learning.pdf"
    },
    {
      "cat": "b1",
      "ext": "PDF",
      "name": "Lec05_Interpretable_Machine_Learning_and_Portfolio_Decisions.pdf",
      "desc": "Class 05：可解释 ML、组合权重、交易成本、回撤与 CAPM",
      "meta": "5.5 MB · 54 页",
      "path": "resources/slides/Lec05_Interpretable_Machine_Learning_and_Portfolio_Decisions.pdf"
    },
    {
      "cat": "b2",
      "ext": "PDF",
      "name": "Lec06_FinTech_Overview_and_Blockchain.pdf",
      "desc": "Class 06：FinTech 概览、区块链机制与贸易融资案例",
      "meta": "5.5 MB · 54 页",
      "path": "resources/slides/Lec06_FinTech_Overview_and_Blockchain.pdf"
    },
    {
      "cat": "b2",
      "ext": "PDF",
      "name": "Lec07_Bitcoin_and_Ethereum.pdf",
      "desc": "Class 07：比特币、以太坊、智能合约、AMM 与托管风险",
      "meta": "6.0 MB · 54 页",
      "path": "resources/slides/Lec07_Bitcoin_and_Ethereum.pdf"
    },
    {
      "cat": "b2",
      "ext": "PDF",
      "name": "Lec08_DeFi_NFT_and_RWA.pdf",
      "desc": "Class 08：DeFi（Sky/Aave）、NFT 三权分离与 RWA 代币化",
      "meta": "10.1 MB · 54 页",
      "path": "resources/slides/Lec08_DeFi_NFT_and_RWA.pdf"
    },
    {
      "cat": "b2",
      "ext": "PDF",
      "name": "Lec09_Stablecoins_and_CBDCs.pdf",
      "desc": "Class 09：稳定币商业模式与脱锚、CBDC 与 e-CNY 2.0",
      "meta": "9.4 MB · 54 页",
      "path": "resources/slides/Lec09_Stablecoins_and_CBDCs.pdf"
    },
    {
      "cat": "b2",
      "ext": "PDF",
      "name": "Lec10_Payment_Systems.pdf",
      "desc": "Class 10：支付系统、Stripe 费率、跨境支付通与 BNPL",
      "meta": "14.3 MB · 54 页",
      "path": "resources/slides/Lec10_Payment_Systems.pdf"
    },
    {
      "cat": "b2",
      "ext": "PDF",
      "name": "Lec11_Lending_and_Crowdfunding.pdf",
      "desc": "Class 11：数字信贷（微众/蚂蚁/WeLab）、信用校准与众筹",
      "meta": "15.9 MB · 54 页",
      "path": "resources/slides/Lec11_Lending_and_Crowdfunding.pdf"
    },
    {
      "cat": "b2",
      "ext": "PDF",
      "name": "Lec12_Robo_Cybersecurity_and_RegTech.pdf",
      "desc": "Class 12：智能投顾、网络安全韧性、RegTech 与 LLM 文本核查",
      "meta": "3.5 MB · 40 页",
      "path": "resources/slides/Lec12_Robo_Cybersecurity_and_RegTech.pdf"
    }
  ]
};
