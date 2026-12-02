/* =====================================================================
   EF5560_Study_OS.exe — Official In-Class Question Bank (75 Questions)
   Covers Lec01–Lec12:
   - 35 Official In-Class MCQs
   - 12 Official In-Class Short-Answer & LLM Audit Questions
   - 4 Official In-Class Calculation Questions
   - 24 Classroom Worked Examples (Interactive Calculation Exercises)
   ===================================================================== */

window.EF5560_INCLASS_BANK = [
  /* ======================= LEC 01 ======================= */
  {
    id: 'ic-lec01-q1',
    block: 'Block 1',
    lecTag: 'Lec01',
    source: 'Lec01 · Slide 25 · What Does a Frozen Universe Protect?',
    type: 'mcq',
    titleEn: 'What Does a Frozen Universe Protect?',
    titleZh: '固定成分股样本池（Frozen Universe）防范什么偏差？',
    stemEn: 'A researcher starts with the July 2023 HSTECH 30 constituents. When one stock delists, it is replaced by a company that joined the index in 2025 so that every week still has 30 stocks. What is the main problem?',
    stemZh: '一名研究者以 2023 年 7 月的恒生科技指数（HSTECH）30 只成分股作为起始样本。当其中一只股票退市时，研究者用一家在 2025 年才加入指数的公司将其替换，以保持每周都有 30 只股票。这种做法的主要问题是什么？',
    hint: '思考 2023 年或 2024 年的投资决策者当时是否可能知道某家公司会在 2025 年才被纳入指数。',
    options: [
      { key: 'A', en: 'Future membership information changes the historical investment universe.', zh: '未来的成分股调整信息改变了历史时期的可投资标的池（引入前视/幸存者偏差）。' },
      { key: 'B', en: 'Weekly returns can no longer be computed for any surviving stock.', zh: '所有存续股票都将无法再计算周收益率。' },
      { key: 'C', en: 'The replacement automatically removes all extreme returns.', zh: '替换操作会自动消除所有极端收益率。' },
      { key: 'D', en: 'The market index must become equally weighted.', zh: '市场指数必须随之变为等权加权。' }
    ],
    answer: 'A',
    whyCorrectEn: 'Inserting a 2025 entrant back into earlier years uses future index-membership information that was unavailable at the historical decision dates, introducing look-ahead and survivorship bias. After a delisting, a frozen panel should record missing/delisting returns for that stock rather than backfilling a future winner.',
    whyCorrectZh: '将 2025 年才入选指数的公司回填到更早的历史窗口，使用了历史时点尚未公开的未来成分股信息，会引入前视偏差（look-ahead bias）与幸存者偏差。股票退市后，固定面板应如实记录其退市收益或此后缺失值，而不应用未来成分股替换。',
    distractors: [
      { key: 'B', en: 'Surviving stocks still have valid prices and weekly returns regardless of one constituent delisting.', zh: '单只股票退市并不影响其他存续股票正常计算周收益率。' },
      { key: 'C', en: 'Adding a newer constituent does not eliminate extreme returns; it biases sample composition.', zh: '引入新成分股不会消除极端收益，反而会扭曲历史样本构成。' },
      { key: 'D', en: 'Constituent replacement is a sample-selection issue, unrelated to index weighting methodology.', zh: '样本替换属于样本筛选与时间对齐问题，与指数采用市值加权还是等权无关。' }
    ]
  },

  /* ======================= LEC 02 ======================= */
  {
    id: 'ic-lec02-q1',
    block: 'Block 1',
    lecTag: 'Lec02',
    source: 'Lec02 · Slide 26 · Interpreting a Regression Slope',
    type: 'mcq',
    titleEn: 'Interpreting a Regression Slope',
    titleZh: '回归斜率的经济含义解读',
    stemEn: 'A fitted regression is r̂ = 0.20 + 0.30m, where both the return r and momentum m are measured in percentage points. If momentum rises from 2 to 4, how much does the forecast return change?',
    stemZh: '已知拟合回归方程为 r̂ = 0.20 + 0.30m，其中收益率 r 与动量 m 均以百分点计量。若动量 m 从 2 上升至 4，预测收益率会变化多少？',
    hint: '注意区分“预测收益率的水平值（r̂）”与“预测收益率的变化量（Δr̂ = β₁ · Δm）”。',
    options: [
      { key: 'A', en: 'It rises by 0.30 percentage points.', zh: '上升 0.30 个百分点。' },
      { key: 'B', en: 'It rises by 0.80 percentage points.', zh: '上升 0.80 个百分点。' },
      { key: 'C', en: 'It rises by 1.40 percentage points.', zh: '上升 1.40 个百分点。' },
      { key: 'D', en: 'It rises by 0.60 percentage points.', zh: '上升 0.60 个百分点。' }
    ],
    answer: 'D',
    whyCorrectEn: 'The slope is 0.30 percentage points of forecast return per 1-percentage-point increase in momentum. When momentum rises from 2 to 4 (Δm = 2), the forecast return increases by 0.30 × 2 = 0.60 percentage points (from 0.80 to 1.40).',
    whyCorrectZh: '斜率 0.30 表示动量每增加 1 个百分点，预测收益率上升 0.30 个百分点。当动量从 2 升至 4（Δm = 2）时，预测收益率变化 Δr̂ = 0.30 × 2 = 0.60 个百分点（从 0.80% 升至 1.40%）。',
    distractors: [
      { key: 'A', en: '0.30 is the change for a 1-unit increase in m, not a 2-unit increase.', zh: '0.30 对应的是动量上升 1 个单位时的变化，而非上升 2 个单位。' },
      { key: 'B', en: '0.80 is the predicted return level when m = 2 (0.20 + 0.30 × 2), not the change.', zh: '0.80 是 m = 2 时的预测收益率水平值（0.20 + 0.30 × 2），并非变化量。' },
      { key: 'C', en: '1.40 is the predicted return level when m = 4 (0.20 + 0.30 × 4), not the change.', zh: '1.40 是 m = 4 时的预测收益率水平值（0.20 + 0.30 × 4），并非变化量。' }
    ]
  },
  {
    id: 'ic-lec02-q2',
    block: 'Block 1',
    lecTag: 'Lec02',
    source: 'Lec02 · Slide 27 · Statistical Precision and Model Fit',
    type: 'mcq',
    titleEn: 'Statistical Precision and Model Fit',
    titleZh: '统计显著性与样本内拟合度（R²）的区分',
    stemEn: 'A return regression has a slope of 0.40, a standard error of 0.10, and an in-sample R² of 0.03. The reported p-value is below 0.05. Which interpretation is justified?',
    stemZh: '某收益回归的估计斜率为 0.40，标准误为 0.10，样本内 R² 为 0.03，且报告的 p 值小于 0.05。以下哪项解读是合理的？',
    hint: '分别看 t 统计量 / p 值回答的问题（斜率是否显著异于 0）与 R² 回答的问题（解释了多少总波动）。',
    options: [
      { key: 'A', en: 'The positive association is statistically significant, but the model explains only a small share of return variation.', zh: '正向关联具有统计显著性，但模型仅解释了收益率总波动的一小部分（3%）。' },
      { key: 'B', en: 'The model must explain at least 40% of return variation.', zh: '该模型必然解释了至少 40% 的收益率波动。' },
      { key: 'C', en: 'The low R² means the slope cannot be statistically significant.', zh: '较低的 R² 意味着斜率不可能具有统计显著性。' },
      { key: 'D', en: 'The significant slope establishes that the model will forecast future returns accurately.', zh: '斜率显著即可证明该模型能够准确预测未来收益。' }
    ],
    answer: 'A',
    whyCorrectEn: 'With t = 0.40 / 0.10 = 4.0 and p < 0.05, the positive slope is precisely estimated and statistically different from zero. Meanwhile, R² = 0.03 means the model explains only 3% of in-sample return variance—a common pattern in noisy financial return regressions.',
    whyCorrectZh: '斜率与标准误之比 t = 0.40 / 0.10 = 4.0（p < 0.05），说明正向关系在统计上显著异于零；同时 R² = 0.03 表明模型仅解释了 3% 的样本内收益方差，这在噪声较大的金融收益回归中十分常见。',
    distractors: [
      { key: 'B', en: 'Confuses the slope magnitude (0.40) with R² (0.03 = 3%).', zh: '将斜率数值（0.40）与拟合优度 R²（0.03 即 3%）混为一谈。' },
      { key: 'C', en: 'A slope can be highly statistically significant even when R² is small, especially with large samples.', zh: '在样本量充足时，即使 R² 很小，回归斜率依然可以高度显著。' },
      { key: 'D', en: 'In-sample statistical significance does not guarantee out-of-sample forecasting accuracy.', zh: '样本内显著性不能保证样本外预测准确，仍需经过严格的时间顺序样本外检验。' }
    ]
  },
  {
    id: 'ic-lec02-q3',
    block: 'Block 1',
    lecTag: 'Lec02',
    source: 'Lec02 · Slide 54 · Would You Use This Forecast?',
    type: 'mcq',
    titleEn: 'Would You Use This Forecast?',
    titleZh: '是否采纳该预测模型？样本外证据判断',
    stemEn: 'A volatility regression has the highest in-sample R² among three predictors and a plausible economic story. Which evidence most directly supports using it for real-time market-return prediction?',
    stemZh: '在三个候选预测变量中，某波动率回归拥有最高的样本内 R²，且具备合理的经济学解释。哪项证据最直接支持将其用于实时市场收益预测？',
    hint: '评估实时预测能力时，最核心的是“在预测时点仅使用当时可得信息”并在样本外击败合理基准。',
    options: [
      { key: 'A', en: 'Its in-sample coefficient is positive.', zh: '其样本内回归系数为正。' },
      { key: 'B', en: 'Its residuals average to approximately zero in the fitted sample.', zh: '其拟合样本中的残差均值近似为零。' },
      { key: 'C', en: 'Its later forecasts deliver positive OOS R² relative to the lagged MA(12) benchmark using information available at each forecast date.', zh: '在各预测时点仅使用当时可得信息的前提下，其后续预测相对于滞后 MA(12) 基准取得正的样本外 R²（OOS R²）。' },
      { key: 'D', en: 'Its predictor has the largest numerical scale.', zh: '其预测变量具有最大的数值量级。' }
    ],
    answer: 'C',
    whyCorrectEn: 'Real-time forecasting usefulness is evaluated out of sample: the model must beat a simple real-time benchmark (such as lagged MA(12)) on subsequent unseen dates using only information available at each forecast date, yielding a positive OOS R².',
    whyCorrectZh: '实时预测价值必须由样本外表现来检验：在每个预测时点严格使用当时已公开的信息，在后续未见样本上击败简单基准（如滞后 MA(12)）并获得正的 OOS R²。',
    distractors: [
      { key: 'A', en: 'A positive in-sample slope does not prove out-of-sample forecasting power.', zh: '样本内系数符号为正并不能证明模型在未来具备预测力。' },
      { key: 'B', en: 'OLS residuals with an intercept always sum/average to zero by algebraic construction—this is not forecast evidence.', zh: '带截距项的 OLS 回归残差均值在代数上恒为零，不能作为预测有效的证据。' },
      { key: 'D', en: 'Numerical scale depends on units and says nothing about predictive accuracy.', zh: '变量数值量级取决于计量单位，与预测准确性毫无关系。' }
    ]
  },

  /* ======================= LEC 03 ======================= */
  {
    id: 'ic-lec03-w1',
    block: 'Block 1',
    lecTag: 'Lec03',
    source: 'Lec03 · Slide 11 · Worked Example: Forward Selection',
    type: 'calculation',
    titleEn: 'Worked Example: Forward Selection & Validation MSE',
    titleZh: '课堂例题：前向选择（Forward Selection）何时停止',
    stemEn: 'In a forward-selection exercise, candidate models are evaluated by validation MSE (×10⁴):\n• Step 0 (intercept only): 30.00\n• Step 1 (add term spread): 28.70\n• Step 2 (add inflation): 28.20\n• Step 3 (add unemployment): 28.40\n\nCalculate: (1) the total validation MSE reduction (in ×10⁴ units) from Step 0 to the best model, and (2) the number of predictors in the frozen model.',
    stemZh: '在某前向选择（Forward Selection）流程中，各步骤的验证集均方误差（Validation MSE ×10⁴）如下：\n• 第 0 步（仅截距项）：30.00\n• 第 1 步（加入期限利差 term spread）：28.70\n• 第 2 步（再加入通胀 inflation）：28.20\n• 第 3 步（再加入失业率 unemployment）：28.40\n\n请计算：(1) 从第 0 步到最优模型，验证集 MSE（×10⁴ 单位）累计下降了多少？(2) 最终冻结的模型包含几个预测变量？',
    tableHtml: '<table class="ep-table"><thead><tr><th>Step</th><th>Candidate Model</th><th>Validation MSE (×10⁴)</th><th>Decision</th></tr></thead><tbody><tr><td>0</td><td>Intercept only</td><td>30.00</td><td>Starting point</td></tr><tr><td>1</td><td>+ Term spread</td><td>28.70</td><td>Keep</td></tr><tr><td>2</td><td>+ Inflation</td><td>28.20</td><td>Keep</td></tr><tr><td>3</td><td>+ Unemployment</td><td>28.40</td><td>Stop</td></tr></tbody></table>',
    hint: '前向选择在验证集 MSE 首次回升时停止，并保留回升前的最优子集。',
    marks: 6,
    fields: [
      { key: 'mse_drop', label: '验证集 MSE 累计下降量 (×10⁴ 单位)', expected: 1.80, unitType: 'number', display: '1.80', placeholder: '例如 1.80' },
      { key: 'num_pred', label: '最终冻结模型的预测变量个数', expected: 2, unitType: 'number', display: '2 个（term spread 与 inflation）', placeholder: '例如 2' }
    ],
    stepsEn: 'Step 1: Compare validation MSE across steps: 30.00 → 28.70 (down 1.30, keep) → 28.20 (down 0.50, keep) → 28.40 (rises by 0.20, stop).\nStep 2: Total MSE reduction from Step 0 to Step 2 = 30.00 − 28.20 = 1.80 (×10⁴).\nStep 3: Freeze the 2-predictor model (term spread + inflation); adding unemployment improves training fit but worsens validation error.',
    stepsZh: 'Step 1：逐 step 比较验证集 MSE：30.00 → 28.70（下降 1.30，保留）→ 28.20（再降 0.50，保留）→ 28.40（回升 0.20，停止）。\nStep 2：从第 0 步到第 2 步，验证集 MSE 累计下降 30.00 − 28.20 = 1.80（×10⁴ 单位）。\nStep 3：冻结包含 2 个预测变量（term spread 与 inflation）的模型；第 3 个变量虽能改善训练集拟合，但恶化了验证集误差。',
    commonTrap: '切勿因为第 3 步的训练集误差更低就继续加入失业率，也不要把截距项算作预测变量。'
  },
  {
    id: 'ic-lec03-c1',
    block: 'Block 1',
    lecTag: 'Lec03',
    source: 'Lec03 · Slide 22 · Calculation Question: Evaluate Market Excess-Return Forecast',
    type: 'calculation',
    titleEn: 'Evaluate the Market Excess-Return Forecast (OOS R²)',
    titleZh: '市场超额收益预测评估（样本外 OOS R² 计算）',
    stemEn: 'For a market excess-return forecast, the test-period sum of squared errors (SSE_model) is 0.018. The lagged MA(12) benchmark has a sum of squared errors (SSE_benchmark) of 0.015. Use R²_OOS = 1 − (SSE_model / SSE_benchmark).\n1. Calculate R²_OOS and show the substitution.\n2. State whether the model improves on the MA(12) benchmark.\n3. Explain why MA(12) must be lagged rather than computed with future returns.',
    stemZh: '某市场超额收益预测模型在测试期的误差平方和（SSE_model）为 0.018，滞后 MA(12) 基准的误差平方和（SSE_benchmark）为 0.015。使用公式 R²_OOS = 1 − (SSE_model / SSE_benchmark)：\n1. 计算 R²_OOS 并写出代入过程；\n2. 说明该模型是否优于 MA(12) 基准；\n3. 解释为何 MA(12) 基准必须滞后计算，而不能包含未来收益。',
    hint: '直接代入 R²_OOS = 1 − SSE_model / SSE_benchmark，注意正负号及负值代表模型不如基准。',
    marks: 10,
    fields: [
      { key: 'oos_r2', label: '样本外 R² (OOS R²)', expected: -0.20, unitType: 'number', display: '-0.20（或 -20% / -1/5）', placeholder: '例如 -0.20 或 -20%' }
    ],
    stepsEn: 'Step 1: Substitute into R²_OOS = 1 − (0.018 / 0.015) = 1 − 1.20 = −0.20 (or −20%).\nStep 2: Because R²_OOS < 0 (the model has 20% larger squared forecast errors than the benchmark), the model does NOT improve on the lagged MA(12) benchmark.\nStep 3: MA(12) must be lagged (using only r_{t−12}, …, r_{t−1}) so the benchmark uses strictly real-time information available before month t; including month t or future returns would introduce look-ahead bias.',
    stepsZh: 'Step 1：代入公式得 R²_OOS = 1 − (0.018 / 0.015) = 1 − 1.20 = −0.20（即 −20%）。\nStep 2：由于 R²_OOS < 0（模型平方预测误差比基准高出 20%），该模型未能改进滞后 MA(12) 基准。\nStep 3：MA(12) 必须使用滞后窗口（仅用 r_{t−12}, …, r_{t−1}），确保基准在预测 t 月之前仅使用当时可得信息；若混入当期或未来收益则会引入前视偏差。',
    commonTrap: '分子必须是 SSE_model（0.018）、分母是 SSE_benchmark（0.015）；分子分母颠倒会误算出 +0.167。',
    rubric: [
      { points: 4, text: '正确列出公式并算得 OOS R² = 1 − 0.018/0.015 = −0.20（−20%）' },
      { points: 3, text: '明确指出 R²_OOS < 0 表示模型未击败 MA(12) 基准（预测误差更大）' },
      { points: 3, text: '解释滞后 MA(12) 确保预测时点仅用历史可得信息，防止前视偏差（look-ahead bias）' }
    ]
  },
  {
    id: 'ic-lec03-q1',
    block: 'Block 1',
    lecTag: 'Lec03',
    source: 'Lec03 · Slide 26 · Choosing a Market Excess-Return Rule',
    type: 'mcq',
    titleEn: 'Choosing a Market Excess-Return Rule',
    titleZh: '基于验证集 MSE 选择模型后的规范流程',
    stemEn: 'Candidate models use the same macro predictors and chronological split. Their validation MSEs are: OLS = 0.0025, Ridge = 0.0020, LASSO = 0.0018, Elastic Net = 0.0019. Under selection by validation MSE, what should happen next?',
    stemZh: '四个候选模型采用相同的宏观预测变量与时间顺序划分，其验证集 MSE 分别为：OLS = 0.0025，Ridge = 0.0020，LASSO = 0.0018，Elastic Net = 0.0019。若按验证集 MSE 进行模型选择，下一步应当怎么做？',
    tableHtml: '<table class="ep-table"><thead><tr><th>Model</th><th>OLS</th><th>Ridge</th><th>LASSO</th><th>Elastic Net</th></tr></thead><tbody><tr><td>Validation MSE</td><td>0.0025</td><td>0.0020</td><td><b>0.0018</b></td><td>0.0019</td></tr></tbody></table>',
    hint: '模型选择必须在测试期之前完成；选定超参数后，利用测试前全部数据重新拟合，再对冻结测试期评估一次。',
    options: [
      { key: 'A', en: 'Freeze the LASSO settings, refit on development plus validation data, and evaluate on the test period.', zh: '冻结 LASSO 模型配置，用开发集加验证集全部测试前数据重新拟合，并在测试期进行评估。' },
      { key: 'B', en: 'Choose OLS because an unrestricted model uses the most information.', zh: '选择 OLS，因为无约束模型使用了最多的信息。' },
      { key: 'C', en: 'Compare all test errors first, then decide which model to report as selected.', zh: '先比较所有模型在测试期上的误差，再决定将哪个模型报告为入选模型。' },
      { key: 'D', en: 'Increase the LASSO penalty until the test-period forecast error falls.', zh: '不断增大 LASSO 惩罚系数，直到测试期预测误差下降。' }
    ],
    answer: 'A',
    whyCorrectEn: 'LASSO achieves the lowest validation MSE (0.0018). The disciplined workflow is to freeze LASSO’s selected specification/penalty, refit it on all pre-test data (development + validation), and evaluate it once on the held-out test period.',
    whyCorrectZh: 'LASSO 的验证集 MSE 最低（0.0018）。规范流程是冻结 LASSO 的惩罚参数配置，合并开发集与验证集（所有测试前数据）重新拟合，随后在冻结的测试期上做一次性评估。',
    distractors: [
      { key: 'B', en: 'OLS has the highest validation MSE (0.0025) due to overfitting/variance.', zh: 'OLS 的验证集 MSE 最高（0.0025），无约束估计在样本外容易过拟合。' },
      { key: 'C', en: 'Selecting models after seeing test-period errors leaks test data into model selection.', zh: '看过测试期结果再挑选模型，等同于测试集泄露，使样本外评估失效。' },
      { key: 'D', en: 'Tuning the penalty on the test period violates the frozen-test discipline.', zh: '在测试期上调节惩罚系数违背了测试集冻结原则，会导致过度乐观的评估结果。' }
    ]
  },
  {
    id: 'ic-lec03-q2',
    block: 'Block 1',
    lecTag: 'Lec03',
    source: 'Lec03 · Slide 27 · Predictor Units and Penalties',
    type: 'mcq',
    titleEn: 'Predictor Units and Penalties',
    titleZh: '正则化惩罚中的预测变量标准化与防泄露',
    stemEn: 'An analyst changes inflation from decimal units (0.03) to percentage units (3), but otherwise keeps the observations unchanged. A LASSO model uses the same penalty. Which procedure makes the penalty comparison meaningful across predictor units?',
    stemZh: '一名分析师将通胀率从小数单位（0.03）改为百分比单位（3），其余观测数据保持不变，且 LASSO 模型使用相同的惩罚系数。以下哪项处理能让正则化惩罚在不同变量量纲间具有可比性？',
    hint: '正则化惩罚对系数大小敏感，因此必须标准化；同时标准化所需的均值和标准差只能从开发集计算，避免信息泄露。',
    options: [
      { key: 'A', en: 'Use means and standard deviations calculated from all dates, including the test period.', zh: '使用包含测试期在内的全样本均值与标准差进行标准化。' },
      { key: 'B', en: 'Leave predictors unscaled because the same penalty automatically removes unit effects.', zh: '不做标准化处理，因为相同的惩罚系数会自动抵消量纲影响。' },
      { key: 'C', en: 'Re-estimate the scaling separately on the validation sample before comparing forecasts.', zh: '在验证集上单独重新估计均值和标准差，再比较预测结果。' },
      { key: 'D', en: 'Standardize using development-sample means and standard deviations, then apply those values to validation data.', zh: '使用开发集（development sample）的均值和标准差进行标准化，并将同一套参数应用于验证集数据。' }
    ],
    answer: 'D',
    whyCorrectEn: 'Penalized regressions (Ridge, LASSO, Elastic Net) shrink coefficient magnitudes, so changing predictor units alters the effective penalty. Standardizing predictors with development-sample means and standard deviations—and applying those exact parameters to validation data—removes unit dependence without data leakage.',
    whyCorrectZh: '正则化回归（Ridge、LASSO、Elastic Net）直接惩罚系数大小，变量量纲改变会影响实际惩罚力度。使用开发集的均值与标准差进行标准化，并将同一组参数直接套用到验证集，既消除了量纲影响，又防止了未来数据泄露。',
    distractors: [
      { key: 'A', en: 'Computing scaling parameters across the test period leaks future distributional information.', zh: '纳入测试期计算均值和标准差会泄露未来样本的分布信息。' },
      { key: 'B', en: 'Penalties are NOT scale-invariant: scaling x by 100 shrinks its OLS slope by 100×, changing its L1/L2 penalty.', zh: '正则化惩罚不具备量纲不变性：自变量放大 100 倍会使对应系数缩小 100 倍，从而改变受惩罚程度。' },
      { key: 'C', en: 'Re-estimating scaling on validation data uses future validation-period distribution and creates inconsistent feature definitions.', zh: '在验证集上重新估计标准化参数既引入了验证集分布信息，又破坏了训练集与验证集的特征尺度一致性。' }
    ]
  },
  {
    id: 'ic-lec03-q3',
    block: 'Block 1',
    lecTag: 'Lec03',
    source: 'Lec03 · Slide 36 · Which Linear Tool Fits the Job?',
    type: 'mcq',
    titleEn: 'Which Linear Tool Fits the Job?',
    titleZh: '多重共线性与分组保留目标下的线性模型选择',
    stemEn: 'A desk has 20 predictors in correlated valuation, trend, and liquidity families. It wants a compact rule that retains related signals together. All three models are within one standard error of the lowest validation MSE: Ridge (MSE 0.0102, 20 nonzero), LASSO (MSE 0.0100, 4 nonzero, some families represented once), Elastic Net (MSE 0.0101, 9 nonzero, several signals per family). Which choice best matches the stated financial job?',
    stemZh: '某投研团队拥有 20 个预测变量，分属相关性较高的估值、趋势与流动性三大因子族。团队希望得到一个较精简的规则，同时将同族相关信号成组保留。三个候选模型的验证集 MSE 彼此差距都在一个标准误以内：Ridge（MSE 0.0102，20 个非零）、LASSO（MSE 0.0100，4 个非零，部分因子族仅留 1 个）、Elastic Net（MSE 0.0101，9 个非零，每族保留数个信号）。哪项选择最契合上述业务目标？',
    tableHtml: '<table class="ep-table"><thead><tr><th>Model</th><th>Validation MSE</th><th>Nonzero</th><th>Pattern</th></tr></thead><tbody><tr><td>Ridge</td><td>0.0102</td><td>20</td><td>All signals retained</td></tr><tr><td>LASSO</td><td>0.0100</td><td>4</td><td>Some families represented once</td></tr><tr><td><b>Elastic Net</b></td><td><b>0.0101</b></td><td><b>9</b></td><td><b>Several signals per family</b></td></tr></tbody></table>',
    hint: '当候选模型的验证集误差统计上几乎无差异（在一个标准误内）时，应结合模型的稀疏性与分组保留特性来匹配业务需求。',
    options: [
      { key: 'A', en: 'Ridge, because retaining every signal is always safest.', zh: '选择 Ridge，因为保留所有信号总是最稳妥的。' },
      { key: 'B', en: 'LASSO, because the smallest validation MSE must dominate.', zh: '选择 LASSO，因为最低的验证集 MSE 必须压倒一切考虑。' },
      { key: 'C', en: 'Elastic Net, because it balances sparsity and grouped retention.', zh: '选择 Elastic Net，因为它在稀疏性与相关信号成组保留之间取得平衡。' },
      { key: 'D', en: 'Choose whichever model has the lowest frozen-test MSE.', zh: '选择在冻结测试集上 MSE 最低的模型。' }
    ],
    answer: 'C',
    whyCorrectEn: 'All three models have statistically indistinguishable validation MSEs (within one standard error). Elastic Net combines L1 sparsity (trimming 20 predictors to 9) with L2 grouping (retaining correlated signals together within each family), directly matching the desk’s stated objective.',
    whyCorrectZh: '三个模型的验证集 MSE 差距在统计上难以区分（均在一个标准误范围内）。Elastic Net 结合了 L1 稀疏性（从 20 个缩减至 9 个）与 L2 分组效应（在每个相关因子族内保留多个信号），最契合团队的业务目标。',
    distractors: [
      { key: 'A', en: 'Ridge keeps all 20 predictors and does not deliver the requested compact rule.', zh: 'Ridge 保留全部 20 个变量，无法满足“精简规则”的要求。' },
      { key: 'B', en: 'A 0.0001 MSE difference within one standard error is noise; LASSO arbitrarily drops correlated signals within a family.', zh: '处于一个标准误以内的 0.0001 误差差异属于统计噪声；LASSO 会在高度相关的同族变量中随机仅保留一个。' },
      { key: 'D', en: 'Using frozen-test MSE to select the model causes test-set data leakage.', zh: '依据冻结测试集 MSE 选模型属于测试集泄露，违反样本外检验规范。' }
    ]
  },

  /* ======================= LEC 04 ======================= */
  {
    id: 'ic-lec04-w1',
    block: 'Block 1',
    lecTag: 'Lec04',
    source: 'Lec04 · Slide 15 · Worked Example: Predicting with Two Leaves',
    type: 'calculation',
    titleEn: 'Worked Example: Predicting with Two Leaves',
    titleZh: '课堂例题：两叶回归树（Regression Tree）预测计算',
    stemEn: 'Six training months are split by a regression tree at lagged inflation = 2.5%:\n• Low-inflation leaf (inflation ≤ 2.5%): (1.0%, +3%), (1.8%, +1%), (2.2%, +2%)\n• High-inflation leaf (inflation > 2.5%): (3.0%, 0%), (3.6%, −1%), (4.4%, −2%)\n\nCalculate the tree’s next-month return forecast for: (1) a new month with lagged inflation of 2.0%, and (2) a new month with lagged inflation of 3.5%.',
    stemZh: '某回归树在滞后通胀率 = 2.5% 处将 6 个训练月份划分为两个叶节点：\n• 低通胀叶节点（通胀 ≤ 2.5%）：(1.0%, +3%)、(1.8%, +1%)、(2.2%, +2%)\n• 高通胀叶节点（通胀 > 2.5%）：(3.0%, 0%)、(3.6%, −1%)、(4.4%, −2%)\n\n请计算该回归树对以下两个新月份的次月收益预测值：(1) 滞后通胀为 2.0%；(2) 滞后通胀为 3.5%。',
    tableHtml: '<table class="ep-table"><thead><tr><th>Lagged Inflation</th><th>1.0%</th><th>1.8%</th><th>2.2%</th><th>3.0%</th><th>3.6%</th><th>4.4%</th></tr></thead><tbody><tr><td>Next-Month Return</td><td>3%</td><td>1%</td><td>2%</td><td>0%</td><td>−1%</td><td>−2%</td></tr></tbody></table>',
    hint: '回归树的每个叶节点预测值等于落入该叶节点的所有训练观测目标值的算术平均数。',
    marks: 6,
    fields: [
      { key: 'r_low', label: '通胀 2.0% 时的预测收益 (r̂_low)', expected: 0.02, unitType: 'percent', display: '2%', placeholder: '例如 2% 或 0.02' },
      { key: 'r_high', label: '通胀 3.5% 时的预测收益 (r̂_high)', expected: -0.01, unitType: 'percent', display: '-1%', placeholder: '例如 -1% 或 -0.01' }
    ],
    stepsEn: 'Step 1: Low-inflation leaf (≤ 2.5%) contains returns {3%, 1%, 2%}. Leaf mean = (3% + 1% + 2%) / 3 = 2%. Since 2.0% ≤ 2.5%, forecast = 2%.\nStep 2: High-inflation leaf (> 2.5%) contains returns {0%, −1%, −2%}. Leaf mean = (0% − 1% − 2%) / 3 = −1%. Since 3.5% > 2.5%, forecast = −1%.',
    stepsZh: 'Step 1：低通胀叶节点（≤ 2.5%）包含训练收益 {3%, 1%, 2%}，叶节点均值 = (3% + 1% + 2%) / 3 = 2%。因 2.0% ≤ 2.5%，预测值为 2%。\nStep 2：高通胀叶节点（> 2.5%）包含训练收益 {0%, −1%, −2%}，叶节点均值 = (0% − 1% − 2%) / 3 = −1%。因 3.5% > 2.5%，预测值为 −1%。',
    commonTrap: '输入特征值（2.0% 或 3.5%）只用于决定走哪条分支，本身不是预测收益率；预测值来自叶节点内训练样本的均值。'
  },
  {
    id: 'ic-lec04-s1',
    block: 'Block 1',
    lecTag: 'Lec04',
    source: 'Lec04 · Slide 28 · Short-Answer Question: Is This Threshold Investable?',
    type: 'short_answer',
    titleEn: 'Is This Threshold Investable?',
    titleZh: '该回归树分裂阈值是否具备可投资性？',
    stemEn: 'A regression tree splits at inflation = 2.5%. Pre-test diagnostics show:\n• Leaf support: Only 4 months support the high-inflation leaf.\n• Leaf-size sensitivity: Setting minimum leaf size to 12 removes the split.\n• Time stability: A later pre-test refit gives a different split.\n\n1. Identify two warning signs in the diagnostics.\n2. Explain whether the threshold is credible enough to guide a financial decision.\n3. Propose one additional validation check without looking at the frozen test.',
    stemZh: '某回归树在通胀率 = 2.5% 处进行分裂，测试前诊断信息如下：\n• 叶节点样本量（Leaf support）：高通胀叶节点仅由 4 个月的数据支撑。\n• 最小叶节点敏感性（Leaf-size sensitivity）：将最小叶节点样本数设为 12 后，该分裂消失。\n• 时间稳定性（Time stability）：在更晚的测试前窗口重新拟合时，分裂阈值发生改变。\n\n1. 指出诊断结果中的两项警示信号；\n2. 说明该阈值是否足够可信以指导金融投资决策；\n3. 在不查看冻结测试集的前提下，提出一项额外的验证检验方法。',
    tableHtml: '<table class="ep-table"><thead><tr><th>Diagnostic</th><th>Evidence</th></tr></thead><tbody><tr><td>Leaf support</td><td>Only four months support the high-inflation leaf.</td></tr><tr><td>Leaf-size sensitivity</td><td>Minimum leaf size 12 removes the split.</td></tr><tr><td>Time stability</td><td>A later pre-test refit gives a different split.</td></tr></tbody></table>',
    hint: '从样本量过少、超参数敏感性与跨期不稳定三个角度作答，并提出仅使用测试前数据的稳健性检验（如滚动/扩展窗口验证或子样本检验）。',
    marks: 10,
    parts: [
      { key: '1', labelEn: 'Identify two warning signs in the diagnostics.', labelZh: '指出诊断中的两项警示信号。', marks: 3 },
      { key: '2', labelEn: 'Explain whether the threshold is credible enough for a financial decision.', labelZh: '说明该阈值是否足够可信以指导金融决策。', marks: 4 },
      { key: '3', labelEn: 'Propose one additional pre-test validation check.', labelZh: '提出一项不触碰冻结测试集的额外验证检验。', marks: 3 }
    ],
    modelAnswerEn: '1. Warning signs (any two): (a) Very small leaf support—only 4 months populate the high-inflation leaf, making the leaf average highly sensitive to noise; (b) Sensitivity to regularization—imposing a minimum leaf size of 12 eliminates the split; (c) Lack of time stability—a later pre-test refit chooses a different split threshold.\n2. Credibility: No. Although a 2.5% inflation cutoff sounds interpretable, interpretability alone does not establish a durable economic regime. With only 4 observations and unstable splits across time and leaf-size settings, the rule likely reflects sample noise rather than an investable regime.\n3. Additional pre-test check: Run expanding-window or rolling-window pre-test cross-validation (or compare an ensemble like random forest / check bootstrap split stability across pre-test subperiods) to test whether the split persists and improves validation MSE.',
    modelAnswerZh: '1. 警示信号（任答两项）：① 叶节点样本过少——高通胀叶节点仅有 4 个月样本，均值极易受单月噪声影响；② 对最小叶节点约束高度敏感——最小叶样本数设为 12 即消除该分裂；③ 时间不稳定——在后续测试前窗口重拟合时分裂点发生变化。\n2. 可信度判断：不足以指导金融决策。虽然 2.5% 的通胀阈值表面上“直观可解释”，但可解释性本身并不等同于稳健的市场机制（regime）；仅有 4 个观测且随时间与约束条件剧烈变动，高度疑似过拟合噪声。\n3. 额外测试前验证（任答一项）：在测试前数据上开展滚动或扩展窗口验证（检验分裂点与验证集 MSE 的跨期稳定性），或采用自助抽样（bootstrap）/随机森林检验分裂频率与特征重要性稳定性，全程不触碰冻结测试集。',
    rubric: [
      { points: 3, text: '准确指出至少两项警示信号（4个月样本过少 / 最小叶12消失 / 跨期重拟合分裂点变化）', keywords: ['4 months', 'four', 'minimum leaf', 'stability', '4个月', '样本', '最小叶', '不稳定'] },
      { points: 4, text: '明确判断不可信/不足以指导投资，并指出“可解释性 ≠ 稳健机制”，存在过拟合风险', keywords: ['not credible', 'noise', 'overfit', 'interpretability', '不可信', '过拟合', '噪声', '可解释'] },
      { points: 3, text: '提出不触碰测试集的预检验方案（如滚动/扩展窗口验证、bootstrap 稳定性检验或集成模型对照）', keywords: ['rolling', 'expanding', 'bootstrap', 'ensemble', 'pre-test', '滚动', '扩展', '验证', '随机森林'] }
    ]
  },
  {
    id: 'ic-lec04-w2',
    block: 'Block 1',
    lecTag: 'Lec04',
    source: 'Lec04 · Slide 29 · Worked Example: Reading a Regression Tree',
    type: 'calculation',
    titleEn: 'Worked Example: Reading a Regression Tree',
    titleZh: '课堂例题：按条件分支读取回归树预测值',
    stemEn: 'Suppose a fitted regression tree uses the following weekly forecasting rule:\n• If Volatility > 2% → Forecast = −0.8%\n• If Volatility ≤ 2% and Momentum > 0 → Forecast = +0.6%\n• If Volatility ≤ 2% and Momentum ≤ 0 → Forecast = −0.2%\n\nA stock has Volatility = 1.5% and Momentum = −0.4%. Another stock has Volatility = 2.8% and Momentum = +1.2%. What are the tree’s weekly return forecasts for Stock 1 and Stock 2?',
    stemZh: '假设某拟合回归树的周度收益预测规则如下：\n• 若 波动率 > 2% → 预测收益 = −0.8%\n• 若 波动率 ≤ 2% 且 动量 > 0 → 预测收益 = +0.6%\n• 若 波动率 ≤ 2% 且 动量 ≤ 0 → 预测收益 = −0.2%\n\n现有股票 1（波动率 1.5%，动量 −0.4%）与股票 2（波动率 2.8%，动量 +1.2%）。请分别给出回归树对两只股票的周收益预测值。',
    tableHtml: '<table class="ep-table"><thead><tr><th>Condition</th><th>Forecast Return</th></tr></thead><tbody><tr><td>Volatility &gt; 2%</td><td>−0.8%</td></tr><tr><td>Volatility ≤ 2%, Momentum &gt; 0</td><td>+0.6%</td></tr><tr><td>Volatility ≤ 2%, Momentum ≤ 0</td><td>−0.2%</td></tr></tbody></table>',
    hint: '自顶向下先判断波动率条件，再在低波动分支内判断动量符号；切勿把输入的动量值 −0.4% 当作预测值。',
    marks: 6,
    fields: [
      { key: 's1', label: '股票 1 预测收益 (Vol 1.5%, Mom -0.4%)', expected: -0.002, unitType: 'percent', display: '-0.2%', placeholder: '例如 -0.2%' },
      { key: 's2', label: '股票 2 预测收益 (Vol 2.8%, Mom +1.2%)', expected: -0.008, unitType: 'percent', display: '-0.8%', placeholder: '例如 -0.8%' }
    ],
    stepsEn: 'Step 1 (Stock 1): Volatility = 1.5% ≤ 2% (enters low-volatility branch); Momentum = −0.4% ≤ 0 (enters non-positive-momentum leaf) → Forecast = −0.2%.\nStep 2 (Stock 2): Volatility = 2.8% > 2% (immediately enters high-volatility leaf regardless of positive momentum) → Forecast = −0.8%.',
    stepsZh: 'Step 1（股票 1）：波动率 1.5% ≤ 2%（进入低波动分支）；动量 −0.4% ≤ 0（进入非正动量叶节点）→ 预测收益 = −0.2%。\nStep 2（股票 2）：波动率 2.8% > 2%（直接落入高波动叶节点，不受正动量影响）→ 预测收益 = −0.8%。',
    commonTrap: '特征输入值（如动量 −0.4%）仅用于路径判断，不是预测结果本身。'
  },
  {
    id: 'ic-lec04-w3',
    block: 'Block 1',
    lecTag: 'Lec04',
    source: 'Lec04 · Slide 35 · Worked Example: Reading a Hidden Unit',
    type: 'calculation',
    titleEn: 'Worked Example: Reading a Hidden Unit (ReLU)',
    titleZh: '课堂例题：读取神经网络隐藏单元（ReLU 激活）',
    stemEn: 'Consider a single-hidden-unit neural network with standardized momentum m and volatility v:\n• Hidden unit (ReLU): h = max(0, m − v)\n• Output forecast: r̂ᵉ = 0.10% + 0.40% × h\n\nTwo stocks have the same momentum m = 1.0, but Stock A has v = 0.5 while Stock B has v = 1.5. Calculate (1) Stock A’s hidden activation h_A and forecast r̂ᵉ_A, and (2) Stock B’s hidden activation h_B and forecast r̂ᵉ_B.',
    stemZh: '考虑一个包含单个隐藏单元的神经网络，输入为标准化动量 m 与波动率 v：\n• 隐藏单元（ReLU 激活）：h = max(0, m − v)\n• 输出预测超额收益：r̂ᵉ = 0.10% + 0.40% × h\n\n两只股票具有相同动量 m = 1.0，但股票 A 的波动率 v = 0.5，股票 B 的波动率 v = 1.5。请计算：(1) 股票 A 的隐藏单元输出 h_A 与预测收益 r̂ᵉ_A；(2) 股票 B 的 h_B 与预测收益 r̂ᵉ_B。',
    tableHtml: '<table class="ep-table"><thead><tr><th>Stock</th><th>m</th><th>v</th><th>h = max(0, m−v)</th><th>r̂ᵉ</th></tr></thead><tbody><tr><td>A</td><td>1.0</td><td>0.5</td><td>?</td><td>?</td></tr><tr><td>B</td><td>1.0</td><td>1.5</td><td>?</td><td>?</td></tr></tbody></table>',
    hint: 'ReLU 函数 max(0, z) 会将负数截断为 0；因此当 v > m 时，隐藏单元关闭（h = 0）。',
    marks: 8,
    fields: [
      { key: 'h_a', label: '股票 A 隐藏单元 h_A', expected: 0.5, unitType: 'number', display: '0.5', placeholder: '例如 0.5' },
      { key: 'r_a', label: '股票 A 预测收益 r̂ᵉ_A', expected: 0.003, unitType: 'percent', display: '0.30%', placeholder: '例如 0.30%' },
      { key: 'h_b', label: '股票 B 隐藏单元 h_B', expected: 0, unitType: 'number', display: '0.0', placeholder: '例如 0' },
      { key: 'r_b', label: '股票 B 预测收益 r̂ᵉ_B', expected: 0.001, unitType: 'percent', display: '0.10%', placeholder: '例如 0.10%' }
    ],
    stepsEn: 'Step 1 (Stock A): h_A = max(0, 1.0 − 0.5) = 0.5 → r̂ᵉ_A = 0.10% + 0.40% × 0.5 = 0.30%.\nStep 2 (Stock B): h_B = max(0, 1.0 − 1.5) = max(0, −0.5) = 0.0 → r̂ᵉ_B = 0.10% + 0.40% × 0 = 0.10%.\nStep 3 (Interpretation): Holding momentum fixed, higher volatility lowers the forecast and eventually saturates the ReLU unit at zero.',
    stepsZh: 'Step 1（股票 A）：h_A = max(0, 1.0 − 0.5) = 0.5 → r̂ᵉ_A = 0.10% + 0.40% × 0.5 = 0.30%。\nStep 2（股票 B）：h_B = max(0, 1.0 − 1.5) = max(0, −0.5) = 0.0 → r̂ᵉ_B = 0.10% + 0.40% × 0 = 0.10%。\nStep 3（含义）：在动量不变时，更高波动率压低预测收益，并在超过阈值后通过 ReLU 截断为 0。',
    commonTrap: '股票 B 的 m − v = −0.5，经 ReLU 激活后 h_B = 0 而非 −0.5，因此 r̂ᵉ_B 为 0.10% 而非 −0.10%。'
  },
  {
    id: 'ic-lec04-q1',
    block: 'Block 1',
    lecTag: 'Lec04',
    source: 'Lec04 · Slide 48 · Which Nonlinear Model Was Selected?',
    type: 'mcq',
    titleEn: 'Which Nonlinear Model Was Selected?',
    titleZh: '非线性模型选择：验证集与测试集职责分离',
    stemEn: 'Three nonlinear models are tuned before the frozen test period. Their MSEs are:\n• Shallow tree: Validation MSE = 0.0024, Test MSE = 0.0019\n• Random forest: Validation MSE = 0.0021, Test MSE = 0.0023\n• Boosting: Validation MSE = 0.0022, Test MSE = 0.0018\n\nWhich model should be reported as the preselected evaluation model?',
    stemZh: '三个非线性模型在冻结测试期之前完成调参，其均方误差（MSE）如下：\n• 浅层树（Shallow tree）：验证集 MSE = 0.0024，测试集 MSE = 0.0019\n• 随机森林（Random forest）：验证集 MSE = 0.0021，测试集 MSE = 0.0023\n• 梯度提升树（Boosting）：验证集 MSE = 0.0022，测试集 MSE = 0.0018\n\n应当将哪个模型报告为“预先选定的评估模型”？',
    tableHtml: '<table class="ep-table"><thead><tr><th>Model</th><th>Validation MSE</th><th>Test MSE</th></tr></thead><tbody><tr><td>Shallow tree</td><td>0.0024</td><td>0.0019</td></tr><tr><td><b>Random forest</b></td><td><b>0.0021</b></td><td>0.0023</td></tr><tr><td>Boosting</td><td>0.0022</td><td>0.0018</td></tr></tbody></table>',
    hint: '模型选择只能依据验证集表现完成，事后看到测试集结果不能反悔更换入选模型。',
    options: [
      { key: 'A', en: 'Shallow tree, because it has the lowest test MSE among the trees.', zh: '浅层树，因为它在树模型中测试集 MSE 较低。' },
      { key: 'B', en: 'Random forest, because it has the lowest validation MSE.', zh: '随机森林，因为它的验证集 MSE 最低（0.0021）。' },
      { key: 'C', en: 'Boosting, because it has the lowest test MSE.', zh: '梯度提升树，因为它的测试集 MSE 最低（0.0018）。' },
      { key: 'D', en: 'Average the tree and boosting after observing the test results.', zh: '在观察测试结果后，将浅层树与梯度提升树取平均。' }
    ],
    answer: 'B',
    whyCorrectEn: 'Model selection must be separated from final evaluation. Before the frozen test period is opened, Random Forest has the lowest validation MSE (0.0021), so it is the preselected evaluation model—even though Boosting happened to score lower on the test set ex post.',
    whyCorrectZh: '模型选择必须与最终样本外评估严格分离。在打开冻结测试集之前，随机森林的验证集 MSE 最低（0.0021），因此它就是预先选定的评估模型——即使事后发现 Boosting 在测试集上表现更好，也不能事后改选。',
    distractors: [
      { key: 'A', en: 'Uses test-period performance to pick a model, violating out-of-sample discipline.', zh: '依据测试期结果挑选模型，违反了样本外评估纪律。' },
      { key: 'C', en: 'Replacing the preselected winner with the ex-post test winner is test-set cherry-picking (data snooping).', zh: '用测试集上的事后胜出者替换预选模型，属于典型的数据窥探（data snooping）。' },
      { key: 'D', en: 'Forming an ensemble after viewing test results leaks test information into model design.', zh: '看到测试集后再构造组合模型，已将测试集信息泄露进模型决策。' }
    ]
  },

  /* ======================= LEC 05 ======================= */
  {
    id: 'ic-lec05-w1',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 8 · Worked Example: Drop-to-Zero Importance',
    type: 'calculation',
    titleEn: 'Worked Example: Drop-to-Zero Feature Importance',
    titleZh: '课堂例题：归零法（Drop-to-Zero）特征重要性计算',
    stemEn: 'On the same training observations, the zero-forecast benchmark has sum of squared errors Σ(rᵉ_{i,t})² = 20. The original fitted model has SSE = 9.6. Setting the centered momentum rank to zero—without refitting the model—raises SSE to 11.2.\n\nCalculate: (1) original fitted R², (2) fitted R² after setting momentum rank to zero, and (3) momentum’s drop-to-zero importance score ΔR².',
    stemZh: '在同一批训练观测样本上，零预测基准的误差平方和 Σ(rᵉ_{i,t})² = 20。原拟合模型的误差平方和 SSE = 9.6；在不重新拟合模型的前提下，将中心化后的动量排名特征置零后，误差平方和上升至 11.2。\n\n请计算：(1) 原拟合模型的 R²；(2) 动量特征置零后的 R²；(3) 动量特征的归零法重要性得分 ΔR²。',
    tableHtml: '<table class="ep-table"><thead><tr><th>Predictions</th><th>Sum of Squared Errors</th><th>Fitted R²</th></tr></thead><tbody><tr><td>Zero-forecast benchmark</td><td>20.0</td><td>0.00</td></tr><tr><td>Original fitted model</td><td>9.6</td><td>?</td></tr><tr><td>Set momentum rank to zero</td><td>11.2</td><td>?</td></tr></tbody></table>',
    hint: '使用 R² = 1 − SSE / SSE_zero 分别计算置零前后的 R²，再求差值 ΔR²。',
    marks: 6,
    fields: [
      { key: 'r2_orig', label: '原模型拟合 R²', expected: 0.52, unitType: 'number', display: '0.52（52%）', placeholder: '例如 0.52' },
      { key: 'r2_drop', label: '动量置零后 R²', expected: 0.44, unitType: 'number', display: '0.44（44%）', placeholder: '例如 0.44' },
      { key: 'delta_r2', label: '重要性得分 ΔR²', expected: 0.08, unitType: 'number', display: '0.08（8 个百分点）', placeholder: '例如 0.08' }
    ],
    stepsEn: 'Step 1: Original fitted R² = 1 − (9.6 / 20) = 1 − 0.48 = 0.52.\nStep 2: Dropped fitted R² = 1 − (11.2 / 20) = 1 − 0.56 = 0.44.\nStep 3: ΔR²_momentum = 0.52 − 0.44 = 0.08 (8 percentage points). Note that this is a raw importance score, not a normalized share of total importance, and the model is NOT refitted.',
    stepsZh: 'Step 1：原模型 R² = 1 − (9.6 / 20) = 1 − 0.48 = 0.52。\nStep 2：动量置零后 R² = 1 − (11.2 / 20) = 1 − 0.56 = 0.44。\nStep 3：ΔR²_momentum = 0.52 − 0.44 = 0.08（即 8 个百分点）。注意这是原始重要性得分而非归一化占比，且全程不重新拟合模型。',
    commonTrap: 'ΔR² 也可以直接由 (11.2 − 9.6) / 20 = 1.6 / 20 = 0.08 算出；切勿用 11.2 / 9.6 − 1。'
  },
  {
    id: 'ic-lec05-w2',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 20 · Worked Example: Forecast-Weighted Positions',
    type: 'calculation',
    titleEn: 'Worked Example: Forecast-Weighted Positions',
    titleZh: '课堂例题：预测加权多空组合权重与收益计算',
    stemEn: 'Four stocks have demeaned forecasts s = (0.3%, 0.1%, −0.1%, −0.3%) and realized returns (2%, 1%, −1%, −2%). Using gross exposure = 1, weights are w_i = s_i / Σ|s_j|.\n\nCalculate: (1) Stock A’s weight w_A, (2) Stock D’s weight w_D, and (3) the portfolio spread return r_p = Σ w_i r_i.',
    stemZh: '四只股票的去均值预测值为 s = (0.3%, 0.1%, −0.1%, −0.3%)，随后实现的收益率为 (2%, 1%, −1%, −2%)。在总敞口（gross exposure）为 1 的约束下，权重公式为 w_i = s_i / Σ|s_j|。\n\n请计算：(1) 股票 A 的权重 w_A；(2) 股票 D 的权重 w_D；(3) 组合多空价差收益 r_p = Σ w_i r_i。',
    tableHtml: '<table class="ep-table"><thead><tr><th>Stock</th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody><tr><td>Demeaned Forecast s_i</td><td>+0.3%</td><td>+0.1%</td><td>−0.1%</td><td>−0.3%</td></tr><tr><td>Realized Return r_i</td><td>2%</td><td>1%</td><td>−1%</td><td>−2%</td></tr></tbody></table>',
    hint: '先求绝对值之和 Σ|s_j|，再用每个 s_i 除以该和得到各股权重，最后加权求和。',
    marks: 8,
    fields: [
      { key: 'w_a', label: '股票 A 权重 w_A', expected: 0.375, unitType: 'percent', display: '37.5%（0.375）', placeholder: '例如 37.5% 或 0.375' },
      { key: 'w_d', label: '股票 D 权重 w_D', expected: -0.375, unitType: 'percent', display: '-37.5%（-0.375）', placeholder: '例如 -37.5% 或 -0.375' },
      { key: 'rp', label: '组合价差收益 r_p', expected: 0.0175, unitType: 'percent', display: '1.75%', placeholder: '例如 1.75%' }
    ],
    stepsEn: 'Step 1: Σ|s_j| = 0.3% + 0.1% + 0.1% + 0.3% = 0.8%.\nStep 2: Weights: w_A = 0.3/0.8 = 37.5%, w_B = 12.5%, w_C = −12.5%, w_D = −37.5%. (Net exposure = 0; gross exposure = 100%.)\nStep 3: r_p = 0.375(2%) + 0.125(1%) + (−0.125)(−1%) + (−0.375)(−2%) = 0.75% + 0.125% + 0.125% + 0.75% = 1.75%.',
    stepsZh: 'Step 1：绝对值之和 Σ|s_j| = 0.3% + 0.1% + 0.1% + 0.3% = 0.8%。\nStep 2：各股权重为 w_A = 37.5%，w_B = 12.5%，w_C = −12.5%，w_D = −37.5%（净敞口为 0，总敞口为 100%）。\nStep 3：r_p = 0.375×2% + 0.125×1% + (−0.125)×(−1%) + (−0.375)×(−2%) = 0.75% + 0.125% + 0.125% + 0.75% = 1.75%。',
    commonTrap: '做空头寸（负权重）遇到负收益时，负负得正，贡献正收益。'
  },
  {
    id: 'ic-lec05-c1',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 21 · Calculation Question: Forecast-Weighted Positions',
    type: 'calculation',
    titleEn: 'Forecast-Weighted Positions (Full Calculation)',
    titleZh: '随堂计算题：去均值预测权重、敞口与多空收益',
    stemEn: 'Suppose four stocks have the following forecast excess returns and next-week realized returns:\n• Stock A: Forecast = +0.8%, Realized = +2%\n• Stock B: Forecast = +0.4%, Realized = −1%\n• Stock C: Forecast = −0.2%, Realized = +1%\n• Stock D: Forecast = −0.6%, Realized = −3%\n\nUse s_i = r̂ᵉ_i − mean(r̂ᵉ) and w_i = s_i / Σ|s_j|.\n1. Calculate the mean forecast, demeaned forecasts, and weights (w_A, w_B, w_C, w_D).\n2. Calculate gross exposure and net exposure.\n3. Calculate the spread return Σ w_i r_i, ignoring transaction costs.',
    stemZh: '假设四只股票的预测超额收益与下周实际收益如下：\n• 股票 A：预测 +0.8%，实际 +2%\n• 股票 B：预测 +0.4%，实际 −1%\n• 股票 C：预测 −0.2%，实际 +1%\n• 股票 D：预测 −0.6%，实际 −3%\n\n按公式 s_i = r̂ᵉ_i − r̄̂ᵉ 与 w_i = s_i / Σ|s_j| 计算：\n1. 平均预测值、各股去均值预测值与权重（w_A, w_B, w_C, w_D）；\n2. 组合总敞口（gross exposure）与净敞口（net exposure）；\n3. 忽略交易成本时的多空价差收益 Σ w_i r_i。',
    tableHtml: '<table class="ep-table"><thead><tr><th>Stock</th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody><tr><td>Forecast excess return</td><td>0.8%</td><td>0.4%</td><td>−0.2%</td><td>−0.6%</td></tr><tr><td>Next-week realized return</td><td>2%</td><td>−1%</td><td>1%</td><td>−3%</td></tr></tbody></table>',
    hint: '第一步务必先求四个预测值的平均数 r̄̂ᵉ，不要跳过“去均值”直接拿原预测值算权重。',
    marks: 10,
    fields: [
      { key: 'mean_f', label: '平均预测收益 mean(r̂ᵉ)', expected: 0.001, unitType: 'percent', display: '0.1%', placeholder: '例如 0.1%' },
      { key: 'w_a', label: '股票 A 权重 w_A', expected: 0.35, unitType: 'percent', display: '35%（0.35）', placeholder: '例如 35% 或 0.35' },
      { key: 'w_b', label: '股票 B 权重 w_B', expected: 0.15, unitType: 'percent', display: '15%（0.15）', placeholder: '例如 15% 或 0.15' },
      { key: 'gross', label: '总敞口 Gross Exposure (Σ|w_i|)', expected: 1.0, unitType: 'number', display: '1.00（100%）', placeholder: '例如 1 或 100%' },
      { key: 'spread', label: '多空价差收益 Σ w_i r_i', expected: 0.0145, unitType: 'percent', display: '1.45%', placeholder: '例如 1.45%' }
    ],
    stepsEn: 'Step 1 (Mean & Demean): Mean forecast = (0.8% + 0.4% − 0.2% − 0.6%) / 4 = 0.4% / 4 = 0.1%. Demeaned forecasts: s_A = +0.7%, s_B = +0.3%, s_C = −0.3%, s_D = −0.7%.\nStep 2 (Weights & Exposure): Σ|s_j| = 0.7% + 0.3% + 0.3% + 0.7% = 2.0%. Weights: w_A = +35%, w_B = +15%, w_C = −15%, w_D = −35%. Gross exposure = Σ|w_i| = 1.00 (100%); Net exposure = Σw_i = 0.\nStep 3 (Spread Return): r_p = 0.35(2%) + 0.15(−1%) + (−0.15)(1%) + (−0.35)(−3%) = 0.70% − 0.15% − 0.15% + 1.05% = 1.45%.',
    stepsZh: 'Step 1（均值与去均值）：平均预测 = (0.8% + 0.4% − 0.2% − 0.6%) / 4 = 0.1%。去均值后 s = (+0.7%, +0.3%, −0.3%, −0.7%)。\nStep 2（权重与敞口）：Σ|s_j| = 2.0%，故权重 w_A = 35%，w_B = 15%，w_C = −15%，w_D = −35%。总敞口 Σ|w_i| = 1.00（100%），净敞口 Σw_i = 0。\nStep 3（价差收益）：r_p = 0.35×2% + 0.15×(−1%) + (−0.15)×1% + (−0.35)×(−3%) = 0.70% − 0.15% − 0.15% + 1.05% = 1.45%。',
    commonTrap: '若忘记先减去均值 0.1%，直接用原预测值归一化会得到非零净敞口，不再是美元中性组合。',
    rubric: [
      { points: 4, text: '正确计算均值 0.1%、去均值向量 s 及四只股票权重 (35%, 15%, -15%, -35%)' },
      { points: 2, text: '正确指出总敞口为 1.00（100%）、净敞口为 0' },
      { points: 4, text: '正确计算多空价差收益为 1.45%' }
    ]
  },
  {
    id: 'ic-lec05-w3',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 24 · Worked Example: Average Return and Compounded Wealth',
    type: 'calculation',
    titleEn: 'Worked Example: Average Return vs. Compounded Wealth',
    titleZh: '课堂例题：算术平均收益与复利终值差异',
    stemEn: 'A portfolio earns +10% in the first month and −10% in the second month (initial wealth W_0 = 1.00).\n\nCalculate: (1) the arithmetic mean monthly return r̄, and (2) the compounded wealth W_2 at the end of Month 2.',
    stemZh: '某投资组合第 1 个月收益率为 +10%，第 2 个月收益率为 −10%（初始财富 W_0 = 1.00）。\n\n请计算：(1) 算术平均月收益率 r̄；(2) 第 2 个月末的复利终值 W_2。',
    hint: '算术平均取两期收益率均值；复利终值按 (1 + r₁)(1 + r₂) 连乘。',
    marks: 6,
    fields: [
      { key: 'mean_r', label: '算术平均月收益率 r̄', expected: 0, unitType: 'percent', display: '0%', placeholder: '例如 0%' },
      { key: 'w2', label: '第 2 月末复利终值 W_2', expected: 0.99, unitType: 'number', display: '0.99（累计亏损 1%）', placeholder: '例如 0.99' }
    ],
    stepsEn: 'Step 1: Arithmetic mean monthly return r̄ = (+10% − 10%) / 2 = 0%.\nStep 2: Compounded wealth W_2 = 1.00 × (1 + 0.10) × (1 − 0.10) = 1.10 × 0.90 = 0.99 (a 1% cumulative loss).\nStep 3: Arithmetic mean describes average periodic return (used in the Sharpe ratio), whereas compounded wealth describes actual capital growth.',
    stepsZh: 'Step 1：算术平均月收益率 r̄ = (+10% − 10%) / 2 = 0%。\nStep 2：复利终值 W_2 = 1.00 × 1.10 × 0.90 = 0.99（本金实际亏损 1%）。\nStep 3：算术平均刻画单期平均收益（夏普比率分子使用算术平均超额收益），而复利终值刻画真实资金增长。',
    commonTrap: '由于波动率拖累（volatility drag），对称的涨跌幅 +x% 与 −x% 会导致复利亏损 x²。'
  },
  {
    id: 'ic-lec05-q1',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 25 · Annualized Sharpe Ratio',
    type: 'mcq',
    titleEn: 'Annualized Sharpe Ratio',
    titleZh: '周度策略的年化夏普比率计算',
    stemEn: 'A weekly strategy has an average return of 0.30%, a constant weekly risk-free return of 0.05%, and return volatility of 1.80%. Ignore serial correlation and use Sharpe = [(R_p − R_f) / s(R_p)] × √52. What is the annualized Sharpe ratio?',
    stemZh: '某周度策略的平均周收益率为 0.30%，恒定周无风险利率为 0.05%，周收益率标准差为 1.80%。忽略序列相关性，使用公式 Sharpe = [(R_p − R_f) / s(R_p)] × √52。该策略的年化夏普比率是多少？',
    hint: '分子先减无风险利率得到超额收益，除以波动率后乘以 √52（约 7.211）而非 52。',
    options: [
      { key: 'A', en: '0.14', zh: '0.14' },
      { key: 'B', en: '1.00', zh: '1.00' },
      { key: 'C', en: '1.20', zh: '1.20' },
      { key: 'D', en: '7.22', zh: '7.22' }
    ],
    answer: 'B',
    whyCorrectEn: 'Weekly excess return = 0.30% − 0.05% = 0.25%. Weekly Sharpe = 0.25% / 1.80% ≈ 0.1389. Annualizing by √52 (≈ 7.2111) gives 0.1389 × 7.2111 ≈ 1.00.',
    whyCorrectZh: '周超额收益 = 0.30% − 0.05% = 0.25%；周夏普比率 = 0.25% / 1.80% ≈ 0.1389；乘以年化因子 √52（≈ 7.2111）得年化夏普比率 ≈ 1.00。',
    distractors: [
      { key: 'A', en: '0.14 is the unannualized weekly Sharpe ratio (forgot to multiply by √52).', zh: '0.14 是未年化的周夏普比率，漏乘了 √52。' },
      { key: 'C', en: '1.20 uses total return 0.30% instead of excess return 0.25%: (0.30 / 1.80) × √52 ≈ 1.20.', zh: '1.20 误将总收益 0.30% 当作分子，漏减了无风险利率 0.05%。' },
      { key: 'D', en: '7.22 multiplies weekly Sharpe by 52 instead of √52: (0.25 / 1.80) × 52 ≈ 7.22.', zh: '7.22 错把周夏普比率乘以 52 而非 √52，严重高估了年化夏普。' }
    ]
  },
  {
    id: 'ic-lec05-q2',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 26 · Drop-to-Zero Importance',
    type: 'mcq',
    titleEn: 'Drop-to-Zero Importance',
    titleZh: '归零法特征重要性（ΔR²）选择题',
    stemEn: 'On the same observations, the zero-forecast benchmark has squared error 200. A fitted model has squared error 80. Setting one centered characteristic to zero raises the error to 100, with the model otherwise unchanged. What is the reduction in fitted R²?',
    stemZh: '在同一批样本上，零预测基准的误差平方和为 200，原拟合模型的误差平方和为 80。将某个已中心化的特征置零（模型其余部分保持不变）后，误差平方和上升至 100。拟合 R² 下降了多少？',
    hint: '分别计算原 R² = 1 − 80/200 与置零后 R² = 1 − 100/200，求两者之差。',
    options: [
      { key: 'A', en: '0.10, or 10 percentage points.', zh: '0.10（即 10 个百分点）。' },
      { key: 'B', en: '0.20, or 20 percentage points.', zh: '0.20（即 20 个百分点）。' },
      { key: 'C', en: '0.40, or 40 percentage points.', zh: '0.40（即 40 个百分点）。' },
      { key: 'D', en: '0.50, or 50 percentage points.', zh: '0.50（即 50 个百分点）。' }
    ],
    answer: 'A',
    whyCorrectEn: 'Original R² = 1 − 80/200 = 0.60. After setting the characteristic to zero, R² = 1 − 100/200 = 0.50. Reduction ΔR² = 0.60 − 0.50 = 0.10 (10 percentage points).',
    whyCorrectZh: '原拟合 R² = 1 − 80/200 = 0.60；特征置零后 R² = 1 − 100/200 = 0.50；R² 下降量 ΔR² = 0.60 − 0.50 = 0.10（10 个百分点）。',
    distractors: [
      { key: 'B', en: '0.20 confuses the raw SSE increase (20) with 20 percentage points without dividing by 200.', zh: '0.20 将误差平方和增量 20 直接当成了 20 个百分点，漏除以基准 200。' },
      { key: 'C', en: '0.40 is 80/200, the unexplained error share of the original model.', zh: '0.40 是原模型未解释方差占比（80/200），而非 R² 降幅。' },
      { key: 'D', en: '0.50 is the R² level after dropping the feature, not the change in R².', zh: '0.50 是特征置零后的新 R² 水平，而非变化量。' }
    ]
  },
  {
    id: 'ic-lec05-q3',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 27 · Portfolio Weights and Exposure',
    type: 'mcq',
    titleEn: 'Portfolio Weights and Exposure',
    titleZh: '多空组合总敞口与组合收益计算',
    stemEn: 'Suppose a portfolio has weights (0.30, 0.20, −0.25, −0.25). The four stocks return (2%, 4%, −2%, 0%) over the next period. Ignore costs. Which pair gives the portfolio’s gross exposure and return?',
    stemZh: '假设某组合的四只股票权重为 (0.30, 0.20, −0.25, −0.25)，下一期四只股票的收益率分别为 (2%, 4%, −2%, 0%)。忽略交易成本，该组合的总敞口（gross exposure）与组合收益率分别是多少？',
    hint: '总敞口为各权重绝对值之和 Σ|w_i|（净敞口才是 Σw_i）；组合收益为 Σ w_i r_i，注意第 3 只股票为负权重乘负收益。',
    options: [
      { key: 'A', en: 'Gross exposure 0 and return 1.90%.', zh: '总敞口 0，收益 1.90%。' },
      { key: 'B', en: 'Gross exposure 1.00 and return 1.90%.', zh: '总敞口 1.00，收益 1.90%。' },
      { key: 'C', en: 'Gross exposure 1.00 and return 0.90%.', zh: '总敞口 1.00，收益 0.90%。' },
      { key: 'D', en: 'Gross exposure 0 and return 0.90%.', zh: '总敞口 0，收益 0.90%。' }
    ],
    answer: 'B',
    whyCorrectEn: 'Gross exposure = |0.30| + |0.20| + |−0.25| + |−0.25| = 1.00 (net exposure is 0). Portfolio return = 0.30(2%) + 0.20(4%) + (−0.25)(−2%) + (−0.25)(0%) = 0.60% + 0.80% + 0.50% + 0% = 1.90%.',
    whyCorrectZh: '总敞口 = |0.30| + |0.20| + |−0.25| + |−0.25| = 1.00（0 是净敞口）；组合收益 = 0.30×2% + 0.20×4% + (−0.25)×(−2%) + (−0.25)×0% = 0.60% + 0.80% + 0.50% + 0% = 1.90%。',
    distractors: [
      { key: 'A', en: 'Confuses gross exposure (1.00) with net exposure (0).', zh: '将净敞口（0）误当作总敞口（1.00）。' },
      { key: 'C', en: 'Subtracts 0.50% instead of adding +0.50% on the profitable short position (−0.25 × −2%).', zh: '第 3 只股票做空盈利（−0.25 × −2% = +0.50%），错算成亏损 −0.50% 导致得到 0.90%。' },
      { key: 'D', en: 'Makes both the gross-vs-net error and the short-return sign error.', zh: '同时犯了混淆净/总敞口与空头收益符号错误。' }
    ]
  },
  {
    id: 'ic-lec05-w4',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 37 · Worked Example: Forecast and Risk Determine the Weight',
    type: 'calculation',
    titleEn: 'Worked Example: Mean-Variance Market-Timing Weight',
    titleZh: '课堂例题：均值-方差择时权重与组合月收益',
    stemEn: 'For August 2023, a boosting model forecasts SPY excess return r̂ᵉ = 0.337%, and lagged annualized volatility is 19.09%. Set risk aversion γ = 5 and weight bounds 0 ≤ w ≤ 1:\n  w = max(0, min(1, r̂ᵉ / (γ · σ̂²_monthly)))\nwhere σ̂²_monthly = (σ_annual / √12)².\n\nIf the realized risk-free return is 0.45% and SPY realized return is −1.63% (zero costs, uninvested cash earns R_f), calculate: (1) the optimal SPY weight w, and (2) the realized portfolio return r_p.',
    stemZh: '2023 年 8 月，Boosting 模型预测 SPY 超额收益 r̂ᵉ = 0.337%，滞后年化波动率为 19.09%。设风险厌恶系数 γ = 5，权重约束 0 ≤ w ≤ 1：\n  w = max(0, min(1, r̂ᵉ / (γ · σ̂²_monthly)))\n其中月度方差 σ̂²_monthly = (σ_annual / √12)²。\n\n若当月无风险利率为 0.45%、SPY 实际收益为 −1.63%（零成本，未投资部分赚取无风险利率），请计算：(1) 最优 SPY 权重 w；(2) 当月组合实际收益 r_p。',
    hint: '先将年化波动率 19.09% 换算为月度方差 (0.1909)² / 12，再算 w；最后按 w·r_SPY + (1−w)·R_f 求组合收益。',
    marks: 8,
    fields: [
      { key: 'weight', label: '最优 SPY 权重 w', expected: 0.222, unitType: 'percent', display: '22.2%（0.222）', placeholder: '例如 22.2% 或 0.222' },
      { key: 'rp', label: '当月组合实际收益 r_p', expected: -0.0001, unitType: 'percent', display: '-0.01%', placeholder: '例如 -0.01%' }
    ],
    stepsEn: 'Step 1: Monthly variance σ̂²_monthly = (0.1909)² / 12 = 0.036443 / 12 ≈ 0.003037.\nStep 2: Optimal weight w = 0.00337 / (5 × 0.003037) = 0.00337 / 0.015185 ≈ 0.222 = 22.2% (lies within [0, 1]).\nStep 3: Portfolio return r_p = 0.222 × (−1.63%) + (1 − 0.222) × 0.45% = −0.362% + 0.350% ≈ −0.01%.',
    stepsZh: 'Step 1：月度方差 σ̂²_monthly = (0.1909)² / 12 ≈ 0.003037。\nStep 2：最优权重 w = 0.00337 / (5 × 0.003037) ≈ 0.222（22.2%），处于 [0, 1] 区间内。\nStep 3：当月组合收益 r_p = 0.222 × (−1.63%) + 0.778 × 0.45% = −0.362% + 0.350% ≈ −0.01%。',
    commonTrap: '月度预测收益必须配月度方差（年化方差除以 12），若直接代入年化方差会把权重算小 12 倍。'
  },
  {
    id: 'ic-lec05-w5',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 41 · Worked Example: Transaction Costs (10 bp)',
    type: 'calculation',
    titleEn: 'Worked Example: Transaction Costs (10 bp)',
    titleZh: '课堂例题：双边 10 bp 调仓交易成本计算',
    stemEn: 'A HK$1,000,000 portfolio rebalances two stocks:\n• Stock A: weight moves from 50% to 70% (Buy 20%)\n• Stock B: weight moves from 50% to 30% (Sell 20%)\nAssume a transaction cost of 10 bp (0.10% = 0.001) on the value of each purchase or sale.\n\nCalculate: (1) total rebalancing cost as a percentage of portfolio value, and (2) the cost in Hong Kong dollars (HK$).',
    stemZh: '一个规模为 100 万港元（HK$1,000,000）的组合进行调仓：\n• 股票 A：权重从 50% 调至 70%（买入 20%）\n• 股票 B：权重从 50% 调至 30%（卖出 20%）\n假设每笔买入或卖出按成交金额收取 10 bp（0.10% = 0.001）交易成本。\n\n请计算：(1) 本次调仓成本占组合总价值的百分比；(2) 对应的港元金额（HK$）。',
    tableHtml: '<table class="ep-table"><thead><tr><th>Stock</th><th>Before</th><th>After</th><th>Trade (% of portfolio)</th></tr></thead><tbody><tr><td>A</td><td>50%</td><td>70%</td><td>Buy 20%</td></tr><tr><td>B</td><td>50%</td><td>30%</td><td>Sell 20%</td></tr></tbody></table>',
    hint: '买入和卖出双向均产生成本：总成交占比 = 20% + 20% = 40%，再乘以单边费率 10 bp（0.001）。',
    marks: 6,
    fields: [
      { key: 'cost_pct', label: '调仓成本占比 (%)', expected: 0.0004, unitType: 'percent', display: '0.04%（4 bp）', placeholder: '例如 0.04%' },
      { key: 'cost_hkd', label: '调仓成本金额 (HK$)', expected: 400, unitType: 'currency', display: 'HK$400', placeholder: '例如 400' }
    ],
    stepsEn: 'Step 1: Total traded value = Buy 20% + Sell 20% = 40% (0.40) of portfolio value.\nStep 2: Percentage cost = 0.001 × (0.20 + 0.20) = 0.0004 = 0.04% (4 bp).\nStep 3: Dollar cost = HK$1,000,000 × 0.0004 = HK$400.',
    stepsZh: 'Step 1：总成交占比 = 买入 20% + 卖出 20% = 40%（0.40）。\nStep 2：成本占比 = 0.001 × (0.20 + 0.20) = 0.0004 = 0.04%（4 bp）。\nStep 3：金额成本 = HK$1,000,000 × 0.0004 = HK$400。',
    commonTrap: '切勿只对单边 20% 收费而忽略另一侧的 20%，买与卖都需要支付 10 bp。'
  },
  {
    id: 'ic-lec05-c2',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 43 · Calculation Question: Trading Costs and Sharpe Ratios',
    type: 'calculation',
    titleEn: 'Trading Costs and Net vs. Gross Sharpe Ratios',
    titleZh: '随堂计算题：交易成本对净收益与年化夏普比率的影响',
    stemEn: 'A strategy buys 30% and sells 30% of portfolio value each week. Each purchase or sale costs 10 bp (0.10%) of traded value. Its gross weekly return has mean 0.30% and standard deviation 1.80%. The weekly risk-free return is a constant 0.05%. The same percentage cost is deducted each week, so volatility is unchanged. Use SR_annual = √52 · (r̄_p − r_f) / s(r_p).\n1. Calculate weekly trading costs as a percentage of portfolio value.\n2. Calculate the mean net return and the mean net excess return.\n3. Calculate annualized Sharpe ratios before and after costs.',
    stemZh: '某周度策略每周买入 30% 且卖出 30% 的组合市值，每笔买卖按成交金额收取 10 bp（0.10%）交易成本。该策略毛周收益均值为 0.30%，标准差为 1.80%，恒定周无风险利率为 0.05%。因每周扣除固定比例成本，波动率不变。使用公式 SR_annual = √52 · (r̄_p − r_f) / s(r_p)：\n1. 计算每周交易成本占组合市值的百分比；\n2. 计算平均净收益率与平均净超额收益率；\n3. 分别计算扣费前（毛）与扣费后（净）的年化夏普比率。',
    hint: '总周成交额 = 30% + 30% = 60%；先算周交易成本，再依次求净收益、净超额收益，以及 √52 年化后的毛/净夏普比率。',
    marks: 10,
    fields: [
      { key: 'cost', label: '每周交易成本占比 (%)', expected: 0.0006, unitType: 'percent', display: '0.06%（6 bp）', placeholder: '例如 0.06%' },
      { key: 'net_r', label: '平均周净收益率 (%)', expected: 0.0024, unitType: 'percent', display: '0.24%', placeholder: '例如 0.24%' },
      { key: 'net_ex', label: '平均周净超额收益率 (%)', expected: 0.0019, unitType: 'percent', display: '0.19%', placeholder: '例如 0.19%' },
      { key: 'sr_gross', label: '扣费前（毛）年化夏普比率', expected: 1.00, unitType: 'number', display: '1.00', placeholder: '例如 1.00' },
      { key: 'sr_net', label: '扣费后（净）年化夏普比率', expected: 0.76, unitType: 'number', display: '0.76', placeholder: '例如 0.76' }
    ],
    stepsEn: 'Step 1 (Weekly Cost): Traded value = 30% + 30% = 60% of portfolio. Weekly cost = 0.001 × 0.60 = 0.0006 = 0.06% (6 bp).\nStep 2 (Net Returns): Mean net return = 0.30% − 0.06% = 0.24%. Mean net excess return = 0.24% − 0.05% = 0.19%.\nStep 3 (Sharpe Ratios): Gross annualized Sharpe = √52 × (0.30% − 0.05%) / 1.80% = 7.2111 × (0.25 / 1.80) ≈ 1.00. Net annualized Sharpe = √52 × (0.19% / 1.80%) = 7.2111 × (0.19 / 1.80) ≈ 0.76.',
    stepsZh: 'Step 1（周交易成本）：双边成交占比 = 30% + 30% = 60%，周成本 = 0.001 × 0.60 = 0.06%（6 bp）。\nStep 2（净收益与净超额收益）：平均净收益 = 0.30% − 0.06% = 0.24%；平均净超额收益 = 0.24% − 0.05% = 0.19%。\nStep 3（年化夏普）：毛年化夏普 = √52 × (0.25% / 1.80%) ≈ 1.00；净年化夏普 = √52 × (0.19% / 1.80%) ≈ 0.76。',
    commonTrap: '计算净夏普时，分子必须同时扣除交易成本（0.06%）和无风险利率（0.05%），且乘以 √52 而非 52。',
    rubric: [
      { points: 2, text: '算对双边周交易成本 0.06%（6 bp）' },
      { points: 3, text: '算对平均净收益 0.24% 与平均净超额收益 0.19%' },
      { points: 5, text: '算对毛年化夏普 1.00 与净年化夏普 0.76' }
    ]
  },
  {
    id: 'ic-lec05-c3',
    block: 'Block 1',
    lecTag: 'Lec05',
    source: 'Lec05 · Slide 49 · Calculation Question: What Is the CAPM Benchmark Return?',
    type: 'calculation',
    titleEn: 'What Is the CAPM Benchmark Return?',
    titleZh: '随堂计算题：CAPM 基准收益与单周超常收益',
    stemEn: 'In one week, R_f = 0.10% and MKT − RF = 1.00%. A portfolio has a market beta of 1.10 and a realized return of 1.40%.\nUse R_CAPM = R_f + β_M (MKT − RF) and abnormal return = R_p − R_CAPM.\n1. Calculate the CAPM benchmark return and show the substitution.\n2. Calculate the portfolio’s one-week abnormal return.\n3. Explain why one positive week does not establish a positive CAPM alpha.',
    stemZh: '某一周内，无风险利率 R_f = 0.10%，市场超额收益 MKT − RF = 1.00%。某投资组合的市场贝塔 β_M = 1.10，当周实际收益 R_p = 1.40%。\n使用公式 R_CAPM = R_f + β_M (MKT − RF) 与超常收益 = R_p − R_CAPM：\n1. 计算 CAPM 基准收益并写出代入过程；\n2. 计算组合当周的超常收益（abnormal return）；\n3. 解释为什么单周正超常收益不能证明组合具有正的 CAPM alpha。',
    hint: '注意题目直接给出的是市场风险溢价 (MKT − RF) = 1.00%，不要再额外减去 R_f。',
    marks: 10,
    fields: [
      { key: 'rcapm', label: 'CAPM 基准收益 R_CAPM', expected: 0.012, unitType: 'percent', display: '1.20%', placeholder: '例如 1.20%' },
      { key: 'abn', label: '单周超常收益 (R_p − R_CAPM)', expected: 0.002, unitType: 'percent', display: '0.20%', placeholder: '例如 0.20%' }
    ],
    stepsEn: 'Step 1: R_CAPM = 0.10% + 1.10 × 1.00% = 0.10% + 1.10% = 1.20%.\nStep 2: One-week abnormal return = R_p − R_CAPM = 1.40% − 1.20% = +0.20%.\nStep 3: CAPM alpha is the average risk-adjusted intercept over many periods, tested against sampling noise (standard error / t-statistic). One positive week can easily result from random idiosyncratic noise rather than persistent skill.',
    stepsZh: 'Step 1：R_CAPM = 0.10% + 1.10 × 1.00% = 1.20%。\nStep 2：单周超常收益 = 1.40% − 1.20% = +0.20%。\nStep 3：CAPM alpha 是多期时间序列回归中的平均风险调整截距项，需要结合标准误与统计显著性检验；单周正超常收益很可能只是随机特质噪声，无法证明存在持续的超额能力。',
    commonTrap: '题目给的是 MKT − RF（已减去 R_f 的市场溢价），切勿重复减去 0.10%。',
    rubric: [
      { points: 4, text: '正确代入算得 R_CAPM = 0.10% + 1.10 × 1.00% = 1.20%' },
      { points: 3, text: '正确算得单周超常收益 = 1.40% − 1.20% = 0.20%' },
      { points: 3, text: '解释单周结果受随机噪声影响，确立正 alpha 需要多期样本与统计显著性检验' }
    ]
  },

  /* ===================== BLOCK 2: LEC 06 – LEC 08 (25 QUESTIONS) ===================== */
  {
    id: 'ic-lec06-q1', block: 'Block 2', lecTag: 'Lec06',
    source: 'Lec06 · Slide 29 · MCQ: Custody and Access Control',
    type: 'mcq', titleEn: 'Custody and Access Control', titleZh: '托管审批与访问权限隔离',
    stemEn: 'A US asset manager requires two employees to approve a crypto transfer, but both approval accounts share one administrator password. Which change most directly improves control over unauthorized transfers?',
    stemZh: '某美国资管公司要求两名员工共同审批加密转账，但两个审批账号共用同一管理员密码。哪项改变最直接改善防未授权转账控制？',
    hint: '双人审批有效的前提是凭证独立与权限变更受限。',
    options: [
      { key: 'A', en: 'Increase the number of approvers using the same administrator account.', zh: '在共用同一管理员账号下增加审批人数。' },
      { key: 'B', en: 'Separate approval credentials and restrict who can change access permissions.', zh: '分离各自审批凭证，并严格限制谁能修改访问权限。' },
      { key: 'C', en: 'Move the assets to a blockchain with lower transaction fees.', zh: '将资产转到手续费更低的区块链。' },
      { key: 'D', en: 'Produce a more detailed monthly report after transfers have occurred.', zh: '在转账发生后出具更详细的月报。' }
    ],
    answer: 'B',
    whyCorrectEn: 'Separating credentials and restricting permission-change rights removes the single point of failure in dual-approval governance.',
    whyCorrectZh: '分离独立凭证并限制权限变更人，才能消除单点失陷、让双人复核真正生效。',
    distractors: [
      { key: 'A', en: 'Sharing one password leaves a single point of compromise regardless of approver count.', zh: '共用密码时人数再多也是单点漏洞。' },
      { key: 'C', en: 'Transaction fees do not address internal access governance.', zh: '手续费高低与内部权限无关。' },
      { key: 'D', en: 'Monthly post-hoc reports cannot stop irreversible unauthorized transfers.', zh: '事后月报无法阻止不可逆的盗转。' }
    ]
  },
  {
    id: 'ic-lec06-q2', block: 'Block 2', lecTag: 'Lec06',
    source: 'Lec06 · Slide 32 · MCQ: Export Finance in China',
    type: 'mcq', titleEn: 'Export Finance in China', titleZh: '中国出口贸易融资放贷前核查',
    stemEn: 'A Chinese exporter submits an invoice recorded on a shared blockchain platform. A bank is considering a loan against the unpaid invoice. Which check is most important before the bank lends?',
    stemZh: '某中国出口商提交了记录在共享区块链平台上的发票，银行考虑据此放贷。放贷前最重要的核查是哪项？',
    hint: '核实真实贸易单证 + 查清该应收账款已关联的存量融资。',
    options: [
      { key: 'A', en: 'Confirm only that the uploaded file has remained unchanged.', zh: '仅确认上传的文件未发生修改。' },
      { key: 'B', en: 'Use the platform\'s user count as evidence of the exporter\'s credit quality.', zh: '用平台用户数证明出口商信用质量。' },
      { key: 'C', en: 'Accept the invoice because all participating banks use the same software.', zh: '因所有参与银行使用同一软件而直接放贷。' },
      { key: 'D', en: 'Verify the trade documents and check financing already linked to the receivable.', zh: '核验贸易单证并检查该应收账款名下已关联的存量融资。' }
    ],
    answer: 'D',
    whyCorrectEn: 'The bank must verify underlying trade documents (delivery/customs) and check existing loans already linked to that receivable to prevent duplicate financing.',
    whyCorrectZh: '银行必须既核验底层真实贸易单证，又排查该应收账款名下是否已有其他银行登记存量融资。',
    distractors: [
      { key: 'A', en: 'An unchanged file does not rule out fake trade or prior loans.', zh: '文件未改不能排除虚假贸易或已质押。' },
      { key: 'B', en: 'User count is unrelated to borrower credit quality.', zh: '平台用户数与单家企业信用无关。' },
      { key: 'C', en: 'Common software does not substitute for credit verification.', zh: '相同软件不能代替授信核验。' }
    ]
  },
  {
    id: 'ic-lec06-q3', block: 'Block 2', lecTag: 'Lec06',
    source: 'Lec06 · Slide 33 · MCQ: A Shared Ledger for US Banks',
    type: 'mcq', titleEn: 'A Shared Ledger for US Banks', titleZh: '美国银行间共享账本的核心收益',
    stemEn: 'Several US banks consider a shared ledger to replace separate records of the same interbank payments. The payment contracts and funding arrangements stay unchanged. Which benefit should they expect from consistent shared records?',
    stemZh: '多家美国银行考虑用共享账本取代各自独立的银行间支付记录，支付合同与资金安排不变。他们最应预期哪项收益？',
    hint: '一致记录最直接减少人工对账与差异排查成本。',
    options: [
      { key: 'A', en: 'Each bank needs less funding because payment obligations disappear.', zh: '因支付义务消失，各行所需资金减少。' },
      { key: 'B', en: 'Counterparty default losses become the platform operator\'s responsibility.', zh: '对手方违约损失转移给平台方。' },
      { key: 'C', en: 'Staff spend less time comparing inconsistent records and resolving discrepancies.', zh: '员工花在比对不一致记录与排查对账差异上的时间减少。' },
      { key: 'D', en: 'Every customer payment becomes an insured bank deposit.', zh: '每笔客户支付都变为受保银行存款。' }
    ],
    answer: 'C',
    whyCorrectEn: 'Consistent shared records directly lower reconciliation workload and discrepancy-resolution costs across institutions.',
    whyCorrectZh: '共享一致记录直接减少跨行重复对账与处理账目差异的人工成本。',
    distractors: [
      { key: 'A', en: 'Underlying payment obligations and funding needs stay unchanged.', zh: '底层支付义务并未消失。' },
      { key: 'B', en: 'Credit losses remain with the contracting banks, not the software operator.', zh: '信用损失仍由银行承担。' },
      { key: 'D', en: 'Ledger design does not confer statutory deposit insurance.', zh: '账本技术不赋予存款保险属性。' }
    ]
  },
  {
    id: 'ic-lec06-sa1', block: 'Block 2', lecTag: 'Lec06',
    source: 'Lec06 · Slide 46 · Short-Answer: Evaluating a Trade-Finance Platform',
    type: 'short_answer', titleEn: 'Evaluating a Trade-Finance Platform', titleZh: '随堂简答：评估贸易融资共享平台',
    stemEn: 'A bank in China uses a shared platform to verify export documents and check previous financing. Loan officers still decide whether to lend.',
    stemZh: '中国某银行使用共享平台核验出口单证并查询既往融资，最终是否放贷仍由信贷经理决定。',
    hint: '分别回答：防重复融资机制、已核验应收账款为何仍可能违约、上线前后可对比的一项指标。',
    marks: 9,
    parts: [
      { key: '1', labelEn: 'Explain how the platform could reduce duplicate financing.', labelZh: '解释平台如何减少重复融资。', marks: 3 },
      { key: '2', labelEn: 'Identify one reason a verified export receivable might still go unpaid.', labelZh: '指出一笔已核验出口应收账款仍可能无法收回的一项原因。', marks: 3 },
      { key: '3', labelEn: 'Name one measure the bank could compare before and after adoption.', labelZh: '列举一项银行可在上线前后对比的衡量指标。', marks: 3 }
    ],
    modelAnswerEn: '1. Participating banks record and query outstanding loans tied to each verified export receivable ID, allowing later lenders to see existing financing and enforce an aggregate advance cap.\n2. Even a genuine receivable can go unpaid due to overseas buyer insolvency/default, commercial quality/delivery disputes, FX/transfer restrictions, or exporter fraud.\n3. Before/after metrics include average document-verification/handling time, reconciliation exception rate, verification cost per loan, or duplicate-financing incidents (ideally compared with a control group).',
    modelAnswerZh: '1. 参与银行将每笔已放款记录关联到唯一核验单证编号并在平台共享，后续银行放贷前可查询存量融资总额并执行累计融资上限，从而阻止重复质押。\n2. 即使单据真实，仍可能因海外买方破产违约、货物质量/交付争议拒付或外汇汇兑限制而无法回款。\n3. 上线前后可对比：单笔核验处理时长、对账异常率、单笔核验运营成本或重复融资发生率（需结合同期对照组避免误归因）。',
    rubric: [
      { points: 3, text: '阐明共享存量融资记录与累计上限核查如何防止同一应收账款重复质押', keywords: ['shared', 'outstanding', 'cap', 'duplicate', '共享', '存量', '上限', '重复'] },
      { points: 3, text: '指出已核验应收账款仍可能违约的原因（买方破产/信用违约、贸易质量纠纷、外汇限制等）', keywords: ['buyer', 'default', 'dispute', 'insolv', '买方', '违约', '纠纷', '破产'] },
      { points: 3, text: '给出合理的前后对比指标（处理时间、对账异常率、核验成本等）', keywords: ['time', 'reconciliation', 'cost', 'rate', '时间', '对账', '成本'] }
    ]
  },
  {
    id: 'ic-lec06-w1', block: 'Block 2', lecTag: 'Lec06',
    source: 'Lec06 · Slide 37 · Worked Example: Duplicate Receivables Financing',
    type: 'calculation', titleEn: 'Duplicate Receivables Financing Cap', titleZh: '课堂演算：出口应收账款剩余可融额度',
    stemEn: 'One verified export receivable has face value RMB 1,000,000. Participating banks apply an aggregate 80% advance limit. Bank A has already lent RMB 600,000. Calculate (1) the total aggregate financing limit and (2) the remaining capacity for Bank B.',
    stemZh: '一笔已核验出口应收账款面额 RMB 1,000,000，参与银行执行 80% 累计融资上限，Bank A 已贷出 RMB 600,000。计算：(1) 总累计融资上限；(2) Bank B 剩余可融额度。',
    hint: '总上限 = 面额 × 80%；剩余额度 = 总上限 − 已贷金额。',
    marks: 6,
    fields: [
      { key: 'cap', label: '总融资上限 (RMB)', expected: 800000, unitType: 'currency', display: 'RMB 800,000', placeholder: '例如 800000' },
      { key: 'rem', label: 'Bank B 剩余可融额度 (RMB)', expected: 200000, unitType: 'currency', display: 'RMB 200,000', placeholder: '例如 200000' }
    ],
    stepsEn: 'Step 1: Aggregate limit = 80% × RMB 1,000,000 = RMB 800,000.\nStep 2: Remaining capacity = RMB 800,000 − RMB 600,000 = RMB 200,000.',
    stepsZh: 'Step 1：总上限 = 80% × 1,000,000 = RMB 800,000。\nStep 2：Bank B 剩余额度 = 800,000 − 600,000 = RMB 200,000。',
    commonTrap: '不要用未融资面额 400,000 替代 80% 上限下的剩余额度 200,000。'
  },
  {
    id: 'ic-lec06-w2', block: 'Block 2', lecTag: 'Lec06',
    source: 'Lec06 · Slide 38 · Worked Example: Financing a Receivable',
    type: 'calculation', titleEn: 'Receivable Financing Interest Bill', titleZh: '课堂演算：60 天应收账款融资利息',
    stemEn: 'An exporter borrows RMB 600,000 against a receivable for 60 days at an annual interest rate of 6%, using a 360-day year convention and no other fees. Calculate the borrower\'s interest bill (in RMB).',
    stemZh: '出口商以应收账款融资 RMB 600,000，期限 60 天，年利率 6%，按一年 360 天计息且无其他费用。计算借款人应付利息（RMB）。',
    hint: 'Interest = Principal × Annual Rate × (Days / 360)。',
    marks: 5,
    fields: [
      { key: 'interest', label: '应付利息 (RMB)', expected: 6000, unitType: 'currency', display: 'RMB 6,000', placeholder: '例如 6000' }
    ],
    stepsEn: 'Step 1: Interest = 600,000 × 6% × (60 / 360) = 600,000 × 0.06 × (1/6) = RMB 6,000.',
    stepsZh: 'Step 1：利息 = 600,000 × 6% × (60 / 360) = RMB 6,000。'
  },
  {
    id: 'ic-lec06-w3', block: 'Block 2', lecTag: 'Lec06',
    source: 'Lec06 · Slide 45 & 49 · Worked Example: Kinexys Opportunity Saving & Broadridge Payback',
    type: 'calculation', titleEn: 'Kinexys Idle-Cash Saving & Broadridge DLR Payback', titleZh: '课堂演算：JPMorgan 闲置现金节省与 Broadridge 回收期',
    stemEn: '(1) A Kinexys client reduces average idle cash from US$2.0 million to US$1.2 million at a 4% annual opportunity return. Calculate the annual opportunity-cost saving (US$).\n(2) A bank evaluates Broadridge DLR with US$300,000 setup cost, US$180,000 annual gross savings, and US$60,000 annual running cost. Calculate the simple payback period (in years).',
    stemZh: '(1) 某 Kinexys 客户将平均闲置现金从 200 万美元降至 120 万美元，年化机会收益率 4%，计算年度机会成本节省（美元）。\n(2) 某银行评估 Broadridge DLR：部署成本 30 万美元，年毛节省 18 万美元，年运维成本 6 万美元，计算简单投资回收期（年）。',
    hint: '(1) 节省 = 闲置现金减少额 × 4%；(2) 回收期 = 部署成本 / (年毛节省 − 年运维成本)。',
    marks: 8,
    fields: [
      { key: 'saving', label: '(1) 年度机会成本节省 (US$)', expected: 32000, unitType: 'currency', display: 'US$32,000', placeholder: '例如 32000' },
      { key: 'payback', label: '(2) Broadridge 简单回收期 (年)', expected: 2.5, unitType: 'number', display: '2.5 年', placeholder: '例如 2.5' }
    ],
    stepsEn: 'Step 1 (Kinexys): Idle cash reduction = $2.0M − $1.2M = $0.8M ($800,000). Annual saving = $800,000 × 4% = $32,000.\nStep 2 (Broadridge): Net annual saving = $180,000 − $60,000 = $120,000. Simple payback = $300,000 / $120,000 = 2.5 years.',
    stepsZh: 'Step 1（Kinexys）：闲置现金减少 $0.8M，年度节省 = 800,000 × 4% = $32,000。\nStep 2（Broadridge）：年净节省 = 180,000 − 60,000 = $120,000，简单回收期 = 300,000 / 120,000 = 2.5 年。'
  },
  {
    id: 'ic-lec06-w4', block: 'Block 2', lecTag: 'Lec06',
    source: 'Lec06 · Slide 53 · Worked Example: Verification Cost and Loan Profit',
    type: 'calculation', titleEn: 'Verification Cost Reduction & Loan Profit', titleZh: '课堂演算：核验成本下降对贷款利润的提升',
    stemEn: 'An illustrative one-year loan of RMB 100,000 carries an 8% interest rate. Funding and expected credit losses total RMB 6,000. Verification and servicing costs fall from RMB 1,500 before platform adoption to RMB 1,000 after. Calculate expected profit (RMB) before and after adoption.',
    stemZh: '一笔 1 年期 RMB 100,000 贷款年利率 8%，资金与预期信用损失合计 RMB 6,000。平台上线前后，核验与服务成本从 RMB 1,500 降至 RMB 1,000。计算上线前后的预期利润（RMB）。',
    hint: '利息收入 = 100,000 × 8% = 8,000，减去资金与信用损失及核验成本。',
    marks: 6,
    fields: [
      { key: 'before', label: '上线前预期利润 (RMB)', expected: 500, unitType: 'currency', display: 'RMB 500', placeholder: '例如 500' },
      { key: 'after', label: '上线后预期利润 (RMB)', expected: 1000, unitType: 'currency', display: 'RMB 1,000', placeholder: '例如 1000' }
    ],
    stepsEn: 'Interest income = RMB 8,000. Before: 8,000 − 6,000 − 1,500 = RMB 500. After: 8,000 − 6,000 − 1,000 = RMB 1,000.',
    stepsZh: '利息收入 RMB 8,000。上线前 = 8,000 − 6,000 − 1,500 = RMB 500；上线后 = 8,000 − 6,000 − 1,000 = RMB 1,000。'
  },
  {
    id: 'ic-lec07-q1', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 27 · MCQ: A Bitcoin Holding Company\'s Premium',
    type: 'mcq', titleEn: 'A Bitcoin Holding Company\'s Premium', titleZh: '比特币持仓公司市值溢价计算',
    stemEn: 'A US-listed company holds Bitcoin worth $100 million. Its shares have a total market value of $150 million. Assume it has no other assets or liabilities. What premium do shareholders pay relative to the value of its Bitcoin holdings?',
    stemZh: '某美股上市公司持有价值 1 亿美元的比特币，股票总市值 1.5 亿美元，无其他资产负债。股东相对其比特币持仓价值支付了多少溢价？',
    hint: 'Premium = (Market Value − Asset Value) / Asset Value。',
    options: [
      { key: 'A', en: '33.3%', zh: '33.3%' },
      { key: 'B', en: '50%', zh: '50%' },
      { key: 'C', en: '150%', zh: '150%' },
      { key: 'D', en: '0%', zh: '0%' }
    ],
    answer: 'B',
    whyCorrectEn: 'Premium = ($150M − $100M) / $100M = $50M / $100M = 50%.',
    whyCorrectZh: '溢价率 = (150 − 100) / 100 = 50%。',
    distractors: [
      { key: 'A', en: '33.3% divides $50M by market cap ($150M) instead of NAV ($100M).', zh: '33.3% 是误用市值 150 作分母（也是溢价消失时的下跌幅度）。' },
      { key: 'C', en: '150% is the market-to-NAV ratio, not the premium above NAV.', zh: '150% 是市净率倍数而非溢价率。' },
      { key: 'D', en: 'Market value clearly exceeds asset value.', zh: '市值明显高于持币净值。' }
    ]
  },
  {
    id: 'ic-lec07-q2', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 28 · MCQ: A Halving and Miner Revenue',
    type: 'mcq', titleEn: 'A Halving and Miner Revenue', titleZh: '比特币减半对矿工总收入的影响',
    stemEn: 'Before a hypothetical halving, block subsidies provide 80% of a miner\'s revenue and transaction fees provide 20%. The subsidy halves. The coin price, fee revenue, and number of blocks mined stay unchanged. By what percentage does total revenue fall?',
    stemZh: '假想减半前，区块补贴占矿工收入 80%，手续费占 20%。补贴减半而币价、手续费与出块数不变。总收入下降百分之几？',
    hint: '80% 减半为 40%，手续费 20% 不变，新总收入 = 60%。',
    options: [
      { key: 'A', en: '20%', zh: '20%' },
      { key: 'B', en: '40%', zh: '40%' },
      { key: 'C', en: '50%', zh: '50%' },
      { key: 'D', en: '80%', zh: '80%' }
    ],
    answer: 'B',
    whyCorrectEn: 'New total revenue = 40% (halved subsidy) + 20% (fees) = 60%, so total revenue falls by 40%.',
    whyCorrectZh: '新总收入 = 40% + 20% = 60%，较原先 100% 下降 40%。',
    distractors: [
      { key: 'A', en: '20% is the fee share.', zh: '20% 是手续费占比。' },
      { key: 'C', en: '50% ignores the unchanged 20% transaction-fee share.', zh: '50% 忽略了未减半的 20% 手续费。' },
      { key: 'D', en: '80% is the original subsidy share.', zh: '80% 是原补贴占比。' }
    ]
  },
  {
    id: 'ic-lec07-q3', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 29 · MCQ: Staking Income and Investment Risk',
    type: 'mcq', titleEn: 'Staking Income and Investment Risk', titleZh: 'ETH 质押收益与美元计价风险',
    stemEn: 'An investor receives staking rewards in Ether but measures investment performance in US dollars. The number of Ether held increases during the year. Which statement about the investment is correct?',
    stemZh: '投资者获得 ETH 质押奖励，但以美元衡量绩效。年内持有 ETH 数量增加。哪项表述正确？',
    hint: '美元价值 = 币数 × 币价，币价下跌可盖过币数增长。',
    options: [
      { key: 'A', en: 'More Ether guarantees a positive dollar return.', zh: '更多 ETH 保证正美元回报。' },
      { key: 'B', en: 'Staking rewards compensate the investor for any fall in Ether\'s price.', zh: '质押奖励弥补 ETH 价格的任何下跌。' },
      { key: 'C', en: 'Reinvesting rewards removes exposure to the token\'s market price.', zh: '复投奖励可消除币价波动风险。' },
      { key: 'D', en: 'The dollar value can fall even though the investor holds more Ether.', zh: '尽管持有更多 ETH，美元价值仍可能下跌。' }
    ],
    answer: 'D',
    whyCorrectEn: 'If ETH\'s dollar price falls more than the staking yield percentage, the investor suffers a dollar loss despite holding more ETH.',
    whyCorrectZh: '若 ETH 美元价格跌幅大于质押率，持有更多 ETH 仍会导致美元总价值缩水。',
    distractors: [
      { key: 'A', en: 'Token accumulation does not guarantee fiat profit.', zh: '币数增加不保美元盈利。' },
      { key: 'B', en: 'Staking yield does not hedge large price declines.', zh: '质押收益无法覆盖大幅币价下跌。' },
      { key: 'C', en: 'Reinvesting keeps and expands exposure to ETH price.', zh: '复投反而扩大了 ETH 价格敞口。' }
    ]
  },
  {
    id: 'ic-lec07-sa1', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 44 · Short-Answer: Automated Payment and Incorrect Data',
    type: 'short_answer', titleEn: 'Automated Payment and Incorrect Oracle Data', titleZh: '随堂简答：智能合约自动付款与预言机错误数据',
    stemEn: 'A US importer uses an app that pays a supplier automatically when a delivery database reports that goods have arrived. An incorrect entry triggers payment before delivery.',
    stemZh: '某美国进口商使用自动付款程序：当物流数据库报告货物送达时即自动向供应商付款。一条错误录入导致货物未送达就触发了付款。',
    hint: '思考智能合约的局限（垃圾进、垃圾出）、事前校验机制与事后争议追索流程。',
    marks: 9,
    parts: [
      { key: '1', labelEn: 'Explain why correct software execution did not protect the importer.', labelZh: '解释为何软件代码正确执行未能保护进口商。', marks: 3 },
      { key: '2', labelEn: 'Identify one check that could reduce incorrect payments.', labelZh: '指出一项可减少错误付款的核查机制。', marks: 3 },
      { key: '3', labelEn: 'State one recovery or dispute procedure the business still needs.', labelZh: '说明企业仍需具备的一项追索或争议处理流程。', marks: 3 }
    ],
    modelAnswerEn: '1. The smart contract faithfully executed its rule upon receiving the "delivered" signal, but it cannot independently verify physical reality—if the off-chain database/oracle supplies wrong data (garbage in, garbage out), automation triggers an erroneous payout.\n2. Require multi-source or dual confirmation (e.g., importer inspection sign-off, carrier + customs receipt match, or a short challenge/hold window before release).\n3. Maintain an enforceable off-chain commercial contract with refund/clawback clauses, escrow arbitration, or legal dispute resolution to recover funds paid in error.',
    modelAnswerZh: '1. 智能合约只是机械按代码条件执行，无法独立感知线下真实物流情况；一旦外部数据库/预言机传入错误数据，程序正确执行反而会立即把钱错付出去。\n2. 增加多源或双签核验（如买方收货确认、承运商与海关单据交叉比对，或设置放款前短暂缓冲复核期）。\n3. 保留具备法律效力的线下贸易合同追索条款、第三方托管仲裁或退款机制，以便在误付后追回资金。',
    rubric: [
      { points: 3, text: '解释预言机/外部数据源错误会导致代码忠实执行错误付款（无法自动验证线下实物）', keywords: ['oracle', 'data', 'physical', 'input', '预言机', '数据', '线下', '实物'] },
      { points: 3, text: '提出事前核查（双签/买方确认/多源物流交叉比对/延迟放款窗口）', keywords: ['confirm', 'multi', 'inspect', 'delay', 'hold', '确认', '双签', '核验', '窗口'] },
      { points: 3, text: '提出事后追索/争议解决机制（合同退款条款、托管仲裁、法律诉讼）', keywords: ['contract', 'escrow', 'dispute', 'refund', 'clawback', '合同', '仲裁', '追索', '退款'] }
    ]
  },
  {
    id: 'ic-lec07-w1', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 14 · Worked Example: Strategy Premium Disappearance',
    type: 'calculation', titleEn: 'Strategy Case: Flat Bitcoin, Falling Shares', titleZh: '课堂演算：币价横盘而溢价消失时的股东亏损',
    stemEn: 'A hypothetical holding company owns $100 million of Bitcoin with no other assets or liabilities. Its initial equity market value is $150 million (a 50% premium). Bitcoin\'s price stays flat, but the premium disappears so equity value falls to $100 million. Calculate the shareholder return (%).',
    stemZh: '某假想持币公司持有 1 亿美元比特币且无其他资产负债，初始股票总市值 1.5 亿美元（溢价 50%）。若币价完全不变，但溢价消失使市值回落至 1 亿美元，计算股东回报率（%）。',
    hint: 'Return = (100 − 150) / 150 = −1/3。',
    marks: 5,
    fields: [
      { key: 'ret', label: '股东回报率 (%)', expected: -1 / 3, unitType: 'percent', display: '-33.3% (或 -1/3)', placeholder: '例如 -33.3%' }
    ],
    stepsEn: 'Shareholder return = ($100M / $150M) − 1 = −$50M / $150M = −33.33%.',
    stepsZh: '股东回报率 = 100 / 150 − 1 = −33.3%。',
    commonTrap: '不要误算成 −50%（分母是初始买入市值 150，不是 100）。'
  },
  {
    id: 'ic-lec07-w2', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 15 · Worked Example: Issuing Shares Above NAV',
    type: 'calculation', titleEn: 'Issuing Shares Above NAV per Share', titleZh: '课堂演算：溢价增发新股后的每股 NAV',
    stemEn: 'A company holds $100 million of Bitcoin, has 10 million shares, and no liabilities (initial NAV = $10/share). It issues 1 million new shares at $15 each and buys $15 million of Bitcoin. Calculate the new NAV per share (US$).',
    stemZh: '某公司持有 1 亿美元比特币、1,000 万股、无负债（原 NAV = $10/股）。以每股 $15 增发 100 万股并全部买入比特币。计算新的每股 NAV（美元）。',
    hint: '新总资产 $115M ÷ 新总股本 11M 股。',
    marks: 5,
    fields: [
      { key: 'nav', label: '增发后每股 NAV (US$)', expected: 115 / 11, unitType: 'currency', display: '$10.45 (或 115/11)', placeholder: '例如 10.45' }
    ],
    stepsEn: 'New assets = $100M + $15M = $115M. New shares = 10M + 1M = 11M. New NAV/share = $115M / 11M = $10.45.',
    stepsZh: '新资产 $115M，新股本 11M 股，新每股 NAV = 115 / 11 ≈ $10.45（增厚原股东每股净资产）。'
  },
  {
    id: 'ic-lec07-w3', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 16 · Worked Example: Mining Revenue and Costs',
    type: 'calculation', titleEn: 'Bitcoin Miner Monthly Operating Profit', titleZh: '课堂演算：矿工月度预期营业利润',
    stemEn: 'A miner maintains 1% of the network\'s computing power. Total monthly network rewards and transaction fees are US$10 million. The miner\'s monthly operating costs are US$120,000. Calculate (1) expected monthly revenue and (2) expected operating profit (US$).',
    stemZh: '某矿工占全网算力的 1%，当月全网区块奖励与手续费合计 1,000 万美元，该矿工月运营成本 12 万美元。计算：(1) 预期月收入；(2) 预期营业利润（美元）。',
    hint: '预期收入 = 1% × $10M；营业利润 = 收入 − 成本。',
    marks: 6,
    fields: [
      { key: 'rev', label: '预期月收入 (US$)', expected: 100000, unitType: 'currency', display: 'US$100,000', placeholder: '例如 100000' },
      { key: 'prof', label: '预期营业利润 (US$)', expected: -20000, unitType: 'currency', display: '-US$20,000', placeholder: '例如 -20000' }
    ],
    stepsEn: 'Expected revenue = 1% × $10,000,000 = $100,000. Operating profit = $100,000 − $120,000 = −$20,000.',
    stepsZh: '预期收入 = 1% × 10,000,000 = $100,000；营业利润 = 100,000 − 120,000 = −$20,000（亏损 2 万美元）。'
  },
  {
    id: 'ic-lec07-w4', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 25 · Worked Example: Staking Yield and Dollar Return',
    type: 'calculation', titleEn: 'Staking Yield vs. Dollar Return', titleZh: '课堂演算：ETH 质押收益与美元回报',
    stemEn: 'An investor stakes 10 ETH initially worth US$2,000 each ($20,000 total). Net staking rewards add 4% to the ETH balance over one year, while ETH\'s price falls 20% to US$1,600. Calculate (1) ending dollar value and (2) dollar return (%).',
    stemZh: '投资者质押 10 ETH（初始单价 $2,000，本金 $20,000）。一年净质押收益使 ETH 数量增加 4%，但 ETH 币价跌 20% 至 $1,600。计算：(1) 期末美元价值；(2) 美元回报率（%）。',
    hint: '期末美元 = 10 × 1.04 × 1,600；美元回报 = 期末 / 20,000 − 1。',
    marks: 6,
    fields: [
      { key: 'end_val', label: '期末美元价值 (US$)', expected: 16640, unitType: 'currency', display: 'US$16,640', placeholder: '例如 16640' },
      { key: 'ret', label: '美元回报率 (%)', expected: -0.168, unitType: 'percent', display: '-16.8%', placeholder: '例如 -16.8%' }
    ],
    stepsEn: 'Ending value = 10 × 1.04 × $1,600 = $16,640. Dollar return = $16,640 / $20,000 − 1 = −16.8%.',
    stepsZh: '期末美元价值 = 10 × 1.04 × 1,600 = $16,640；美元回报率 = 16,640 / 20,000 − 1 = −16.8%。'
  },
  {
    id: 'ic-lec07-w5', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 26 & 40 · Worked Example: Network Fee & LP Fee Income',
    type: 'calculation', titleEn: 'Network Fee Share & AMM LP Fee Income', titleZh: '课堂演算：链上固定 Gas 费占比与 AMM LP 手续费',
    stemEn: '(1) An Ethereum transfer costs 0.001 ETH when ETH trades at $2,000 ($2 fee). What percentage of a $20 transfer is this fee?\n(2) A Uniswap pool has $2,000,000 daily volume and a 0.3% fee. An investor provides 5% of the pool. Calculate the investor\'s daily fee share (US$).',
    stemZh: '(1) 一笔以太坊转账费 0.001 ETH（币价 $2,000，即 $2），该费用占一笔 $20 转账的百分比是多少？\n(2) 某 Uniswap 池日交易量 200 万美元，费率 0.3%，投资者占池份额 5%，计算投资者单日手续费分成（美元）。',
    hint: '(1) $2 / $20；(2) $2,000,000 × 0.3% × 5%。',
    marks: 6,
    fields: [
      { key: 'gas_pct', label: '(1) $2 费用占 $20 转账比例 (%)', expected: 0.10, unitType: 'percent', display: '10%', placeholder: '例如 10%' },
      { key: 'lp_fee', label: '(2) LP 单日手续费分成 (US$)', expected: 300, unitType: 'currency', display: '$300', placeholder: '例如 300' }
    ],
    stepsEn: 'Step 1: $2 / $20 = 10% (whereas for a $500 payment it is only 0.4%).\nStep 2: Total pool fees = $2,000,000 × 0.3% = $6,000; LP share = 5% × $6,000 = $300.',
    stepsZh: 'Step 1：$2 / $20 = 10%（小额支付下固定 Gas 费占比极高）。\nStep 2：全池手续费 = 2,000,000 × 0.3% = $6,000，LP 分成 = 5% × $6,000 = $300。'
  },
  {
    id: 'ic-lec07-w6', block: 'Block 2', lecTag: 'Lec07',
    source: 'Lec07 · Slide 43 & 52 · Worked Example: Exchange Volume vs. Contribution & AML Precision',
    type: 'calculation', titleEn: 'Exchange Contribution After Rebates & AML Alert Precision', titleZh: '课堂演算：交易所返佣后贡献与反洗钱模型精确率',
    stemEn: '(1) An exchange processes $1 billion daily volume at a 0.03% average fee and pays $60,000 in maker rebates. Calculate contribution after rebates (US$).\n(2) An ML AML model flags 100 transfers; investigators confirm 20 as suspicious and 80 as false alarms. Calculate the precision (%).',
    stemZh: '(1) 某交易所日交易量 10 亿美元，平均费率 0.03%，支付做市返佣 6 万美元。计算扣除返佣后的贡献收入（美元）。\n(2) 某反洗钱模型标记 100 笔转账，人工核查确认 20 笔可疑、80 笔误报。计算模型精确率（Precision，%）。',
    hint: '(1) $1B × 0.03% − $60,000；(2) Precision = 20 / 100。',
    marks: 6,
    fields: [
      { key: 'contrib', label: '(1) 扣返佣后贡献 (US$)', expected: 240000, unitType: 'currency', display: '$240,000', placeholder: '例如 240000' },
      { key: 'prec', label: '(2) 模型精确率 Precision (%)', expected: 0.20, unitType: 'percent', display: '20%', placeholder: '例如 20%' }
    ],
    stepsEn: 'Step 1: Gross fees = $1,000,000,000 × 0.0003 = $300,000; after $60,000 rebates = $240,000 (still before operating costs).\nStep 2: Precision = 20 / 100 = 20%.',
    stepsZh: 'Step 1：毛手续费 = $300,000，扣 $60,000 返佣后为 $240,000（仍需再扣运营成本）。\nStep 2：精确率 = 20 / 100 = 20%。'
  },
  {
    id: 'ic-lec08-q1', block: 'Block 2', lecTag: 'Lec08',
    source: 'Lec08 · Slide 20 · MCQ: Can a Token Verify the Warehouse?',
    type: 'mcq', titleEn: 'Can a Token Verify the Warehouse?', titleZh: '代币能否自动核验实体仓库库存',
    stemEn: 'An immutable token represents warehouse inventory, but no independent audit prevents the same goods from being pledged twice. Which statement is best?',
    stemZh: '某不可篡改代币代表仓库库存，但没有独立审计防止同一批货物被重复质押。哪项表述最准确？',
    hint: '链上不可篡改解决不了链下实物保管与法律权利冲突。',
    options: [
      { key: 'A', en: 'Tokenization removes custody risk.', zh: '代币化消除了托管风险。' },
      { key: 'B', en: 'The blockchain verifies physical inventory automatically.', zh: '区块链自动验证实体库存。' },
      { key: 'C', en: 'Off-chain verification and legal-claim risk remain.', zh: '链下核验与法律求偿权风险依然存在。' },
      { key: 'D', en: 'Token uniqueness guarantees ownership title.', zh: '代币唯一性保证物理货物的所有权。' }
    ],
    answer: 'C',
    whyCorrectEn: 'On-chain immutability cannot physically inspect a warehouse or enforce legal title; off-chain audits, custody controls, and legal claims remain essential.',
    whyCorrectZh: '链上记录无法自动巡检实体仓库或确立线下物权优先级，链下审计托管与法律权利风险依然存在。',
    distractors: [
      { key: 'A', en: 'Custody risk persists whenever physical goods are held off-chain.', zh: '只要实物在链下保管，托管风险就存在。' },
      { key: 'B', en: 'Blockchains cannot verify physical inventory without external audits/oracles.', zh: '区块链无法自行核查实体仓库。' },
      { key: 'D', en: 'Legal title depends on property law and registry rules, not token uniqueness.', zh: '法定所有权取决于物权法而非代币唯一性。' }
    ]
  },
  {
    id: 'ic-lec08-q2', block: 'Block 2', lecTag: 'Lec08',
    source: 'Lec08 · Slide 26 · MCQ: TVL and New Capital',
    type: 'mcq', titleEn: 'TVL and New Capital', titleZh: 'DeFi TVL 重复计算与外部资本',
    stemEn: 'A user locks $100 of collateral in Protocol A and borrows $60 of newly issued stablecoins against it. The user deposits those coins in Protocol B. Both the collateral in A and the deposit in B count as TVL. What are the combined reported TVL and the user\'s original outside capital?',
    stemZh: '用户在协议 A 锁入 $100 抵押品并借出 $60 新发稳定币存入协议 B，两者均计入 TVL。合并上报 TVL 与原始外部资本分别是多少？',
    hint: 'TVL 统计两者相加为 $160，但外部真金白银只有 $100。',
    options: [
      { key: 'A', en: 'TVL of $160 and original outside capital of $100.', zh: 'TVL $160，原始外部资本 $100。' },
      { key: 'B', en: 'TVL of $160 and original outside capital of $160.', zh: 'TVL $160，原始外部资本 $160。' },
      { key: 'C', en: 'TVL of $100 and original outside capital of $160.', zh: 'TVL $100，原始外部资本 $160。' },
      { key: 'D', en: 'TVL of $60 and original outside capital of $100.', zh: 'TVL $60，原始外部资本 $100。' }
    ],
    answer: 'A',
    whyCorrectEn: 'Combined reported TVL sums both deposits ($100 + $60 = $160), while the user\'s actual outside capital injected is only $100.',
    whyCorrectZh: '合并 TVL 计入两笔锁仓共 $160，但用户实际投入的外部原始资本仅为 $100。',
    distractors: [
      { key: 'B', en: 'Borrowed stablecoins are leverage, not new outside capital.', zh: '借出的 $60 是系统内杠杆，非外部新资金。' },
      { key: 'C', en: 'Reverses TVL and outside capital.', zh: '两者颠倒。' },
      { key: 'D', en: 'Omits Protocol A collateral from combined TVL.', zh: '漏算协议 A 的 $100。' }
    ]
  },
  {
    id: 'ic-lec08-q3', block: 'Block 2', lecTag: 'Lec08',
    source: 'Lec08 · Slide 27 · MCQ: Transferability and Market Liquidity',
    type: 'mcq', titleEn: 'Transferability and Market Liquidity', titleZh: '代币可转移性与市场退出流动性',
    stemEn: 'A platform allows transfers of tokenized private assets at any time, but investors cannot find buyers near the quoted price. Which change most directly addresses the exit-liquidity problem?',
    stemZh: '某平台允许随时转账代币化私募资产，但投资者无法按接近报价找到买家。哪项改进最直接解决退出流动性问题？',
    hint: '真实流动性来自买方资金与做市报价。',
    options: [
      { key: 'A', en: 'Divide each token into more units while leaving demand unchanged.', zh: '需求不变下拆分更多份。' },
      { key: 'B', en: 'Record the same ownership information on an additional blockchain.', zh: '在另一条链上重复登记所有权。' },
      { key: 'C', en: 'Attract funded buyers and market makers willing to quote executable prices.', zh: '吸引有资金的买方和愿意报出可成交价格的做市商。' },
      { key: 'D', en: 'Replace the trading interface without changing the available counterparties.', zh: '不改变交易对手仅更换交易界面。' }
    ],
    answer: 'C',
    whyCorrectEn: 'Market liquidity requires active counterparties—funded buyers and market makers quoting executable bids.',
    whyCorrectZh: '解决退出流动性的核心是引入有资金实力的买方与提供可成交报价的做市商。',
    distractors: [
      { key: 'A', en: 'Splitting units does not create buyer demand.', zh: '拆分不创造买盘。' },
      { key: 'B', en: 'Extra blockchains do not add trading depth.', zh: '多链部署不增加买方。' },
      { key: 'D', en: 'A new UI cannot fix an empty order book.', zh: '换界面解决不了无对手盘问题。' }
    ]
  },
  {
    id: 'ic-lec08-q4', block: 'Block 2', lecTag: 'Lec08',
    source: 'Lec08 · Slide 49 · MCQ: Withdrawals from a Lending Pool',
    type: 'mcq', titleEn: 'Withdrawals from a Lending Pool', titleZh: 'DeFi 借贷池集中提款限制',
    stemEn: 'A pool has $100m of deposits, of which $90m is lent out and $10m remains available. Suppliers request $30m immediately. There are no new deposits or loan repayments. Which conclusion follows?',
    stemZh: '某借贷池有 1 亿美元存款，9,000 万已借出、1,000 万可用。储户要求立即提取 3,000 万且无新存款或还款。哪项结论成立？',
    hint: '池内可用现金只有 $10M，流动性不足 ≠ 信用违约损失。',
    options: [
      { key: 'A', en: 'Adequate borrower collateral makes all $30m immediately available.', zh: '抵押充足故 3,000 万全部可立即提取。' },
      { key: 'B', en: 'Only $10m is available, even if the loans remain fully recoverable.', zh: '即使贷款完全可收回，当下也仅 1,000 万可用。' },
      { key: 'C', en: 'The withdrawal request proves the pool has a $20m credit loss.', zh: '提款请求证明存在 2,000 万信用损失。' },
      { key: 'D', en: 'Raising borrowing rates instantly supplies the missing $20m.', zh: '提高借款利率立即变出 2,000 万。' }
    ],
    answer: 'B',
    whyCorrectEn: 'Only the $10m unlent cash is immediately withdrawable, even if all $90m of loans are fully solvent and recoverable.',
    whyCorrectZh: '当下可立即提取的上限就是池内剩余可用现金 $10M，与存量贷款是否发生信用违约无关。',
    distractors: [
      { key: 'A', en: 'Locked collateral is not immediately withdrawable cash.', zh: '抵押品未清算/未还款前不是池内可用现金。' },
      { key: 'C', en: 'Illiquidity is distinct from credit default loss.', zh: '流动性紧张不等于信用违约亏损。' },
      { key: 'D', en: 'Rate hikes encourage future inflows/repayments, not instant cash.', zh: '加息无法瞬间变出现金。' }
    ]
  },
  {
    id: 'ic-lec08-sa1', block: 'Block 2', lecTag: 'Lec08',
    source: 'Lec08 · Slide 31 · Short-Answer: Evaluating a Tokenized Green Bond',
    type: 'short_answer', titleEn: 'Evaluating a Tokenized HKSAR Green Bond', titleZh: '随堂简答：评估香港代币化绿色债券',
    stemEn: 'Consider a tokenized HKSAR government green bond with the same coupon and maturity as a conventional bond. The platform links delivery to payment and shares transaction records.',
    stemZh: '考虑一只票息与期限均与传统债券相同的香港特区政府代币化绿色债券，平台实现券款对付（DvP）并共享交易记录。',
    hint: '第 1 问从结算周期/对账人工节省及度量方式作答；第 2 问明确偿债主体是香港特区政府，债券持有人不拥有绿色项目所有权。',
    marks: 10,
    parts: [
      { key: '1', labelEn: 'Explain one potential saving in settlement or reconciliation. How could a bank measure the saving?', labelZh: '解释结算或对账方面的一项潜在节省，以及银行应如何衡量该节省。', marks: 5 },
      { key: '2', labelEn: 'Who owes the interest and principal? Explain whether bondholders own the green projects financed by the bond.', labelZh: '谁承担本息偿付义务？解释债券持有人是否拥有该债券所融资的绿色项目。', marks: 5 }
    ],
    modelAnswerEn: '1. Atomic Delivery-versus-Payment (DvP) and shared records shorten settlement cycles (e.g., T+1 vs. T+5), cut counterparty settlement risk, and reduce manual back-office reconciliation across custodians and dealers. A bank can measure this by comparing settlement time, reconciliation exception rates, and back-office staff hours/cost per issuance against conventional bonds.\n2. The HKSAR Government (the issuer) owes the coupon interest and principal repayment. Bondholders hold a debt claim against the government, NOT equity or direct ownership of the underlying green infrastructure projects.',
    modelAnswerZh: '1. 券款对付（DvP）与共享账本可缩短结算周期、降低交收对手方风险，并减少托管行与承销商之间的人工对账异常。银行可通过对比传统债券发行，量化结算天数、对账异常率及单笔后台人工工时/成本节省。\n2. 本息偿付义务由发行人香港特区政府承担。债券持有人对政府享有固定收益债权，并不直接拥有所融资的绿色基础设施项目所有权。',
    rubric: [
      { points: 3, text: '说明 DvP 与共享记录可缩短结算周期并减少人工对账差异', keywords: ['dvp', 'settlement', 'reconciliation', 'cycle', '券款对付', '结算', '对账'] },
      { points: 2, text: '给出可量化衡量方法（对比传统债券的结算时长、异常率、后台人工成本）', keywords: ['measure', 'compare', 'time', 'cost', 'exception', '对比', '时长', '成本', '异常率'] },
      { points: 2.5, text: '明确由香港特区政府（发行人）承担本息偿付义务', keywords: ['government', 'hksar', 'issuer', '政府', '发行人'] },
      { points: 2.5, text: '明确债券持有人不拥有绿色项目所有权，仅享有政府债务债权', keywords: ['not own', 'debt', 'claim', '不拥有', '债权'] }
    ]
  },
  {
    id: 'ic-lec08-sa2', block: 'Block 2', lecTag: 'Lec08',
    source: 'Lec08 · Slide 44 · Short-Answer: Collateral Value and Loan Losses',
    type: 'short_answer', titleEn: 'Collateral Crash, Loan Shortfall & Blockchain Limits', titleZh: '随堂简答：抵押品暴跌损失计算与链上局限',
    stemEn: 'A lending platform makes a $100 loan against collateral worth $150. Before the collateral can be sold, its price falls by 40%. Selling costs are $5. Ignore interest.',
    stemZh: '某借贷平台以 $150 抵押品发放 $100 贷款。在抵押品售出前，其价格暴跌 40%，处置成本 $5（忽略利息）。',
    hint: '新抵押品价 = 150 × 0.6 = $90，扣处置费 $5 得净回收 $85，贷款缺口 = 100 − 85 = $15。',
    marks: 10,
    parts: [
      { key: '1', labelEn: 'Calculate the net cash recovered by selling the collateral.', labelZh: '计算出售抵押品获得的净现金回收额。', marks: 3 },
      { key: '2', labelEn: 'Calculate the loan shortfall if there is no further recovery.', labelZh: '若无进一步追偿，计算贷款本金缺口。', marks: 3 },
      { key: '3', labelEn: 'Explain why recording the collateral on a blockchain does not prevent this loss.', labelZh: '解释为何将抵押品记录在区块链上无法防止这一损失。', marks: 4 }
    ],
    modelAnswerEn: '1. Collateral value after 40% drop = $150 × (1 − 0.40) = $90. Net cash recovered = $90 − $5 (selling costs) = $85.\n2. Loan shortfall = $100 − $85 = $15.\n3. Blockchain records ownership and executes liquidation code transparently, but it cannot stop sharp market-price drops, illiquidity, execution delays, or liquidation selling costs.',
    modelAnswerZh: '1. 下跌 40% 后抵押品市值 = $150 × 0.60 = $90；扣除处置成本 $5 后，净回收现金 = $85。\n2. 贷款本金缺口 = $100 − $85 = $15。\n3. 区块链虽能透明登记抵押品并自动触发清算，但无法阻止底层资产市场价格暴跌、流动性枯竭、清算延迟与处置成本，因此无法消除坏账缺口。',
    rubric: [
      { points: 3, text: '算对净回收现金 = $150 × 0.6 − $5 = $85', keywords: ['85', '90'] },
      { points: 3, text: '算对贷款本金缺口 = $100 − $85 = $15', keywords: ['15'] },
      { points: 4, text: '解释区块链无法阻止资产市价暴跌、市场流动性不足或清算延迟与成本', keywords: ['price', 'market', 'delay', 'liquidity', '价格', '暴跌', '流动性', '延迟'] }
    ]
  },
  {
    id: 'ic-lec08-w1', block: 'Block 2', lecTag: 'Lec08',
    source: 'Lec08 · Slide 39 & 41 · Worked Example: Sky Savings Yield & Liquidation Ratio',
    type: 'calculation', titleEn: 'Sky Sustainable Savings Yield & Vault Liquidation Ratio', titleZh: '课堂演算：Sky 可持续储蓄收益率与金库清算抵押率',
    stemEn: '(1) A protocol earns $6m from reserve assets and $4m from borrower fees in one year; expenses are $2m. Savings balances stay at $200m with no subsidies. Calculate the sustainable savings yield (%).\n(2) A vault holds $150 of collateral against $100 of debt (liquidation threshold 125%). If collateral falls 20% while debt stays fixed, calculate the new collateral-to-debt ratio (%).',
    stemZh: '(1) 某协议年储备收益 600 万美元、借款费用 400 万美元、开支 200 万美元，储蓄余额恒为 2 亿美元且无补贴。计算可持续储蓄收益率（%）。\n(2) 某金库抵押品 $150、债务 $100（清算阈值 125%）。若抵押品跌 20% 而债务不变，计算新的抵押率（%）。',
    hint: '(1) (6+4−2)/200；(2) (150×0.8)/100。',
    marks: 8,
    fields: [
      { key: 'yield', label: '(1) 可持续储蓄收益率 (%)', expected: 0.04, unitType: 'percent', display: '4%', placeholder: '例如 4%' },
      { key: 'cratio', label: '(2) 新抵押率 (%)', expected: 1.20, unitType: 'percent', display: '120%', placeholder: '例如 120%' }
    ],
    stepsEn: 'Step 1 (Sky): Distributable income = $6m + $4m − $2m = $8m. Yield = $8m / $200m = 4%.\nStep 2 (Vault): New collateral = $150 × 0.80 = $120. New ratio = $120 / $100 = 120% (< 125%, eligible for liquidation).',
    stepsZh: 'Step 1（Sky）：可分配净收入 = 6 + 4 − 2 = $8M，收益率 = 8 / 200 = 4%。\nStep 2（金库）：新抵押品 $120，新抵押率 = 120 / 100 = 120%（低于 125% 触发清算）。'
  },

  /* ===================== BLOCK 2: LEC 09 – LEC 12 (25 QUESTIONS) ===================== */
  {
    id: 'ic-lec09-q1', block: 'Block 2', lecTag: 'Lec09',
    source: 'Lec09 · Slide 27 · MCQ: Reserve Income after Distribution Costs',
    type: 'mcq', titleEn: 'Reserve Income after Distribution Costs', titleZh: '扣除分销分成后的稳定币储备留存收入',
    stemEn: 'Suppose a stablecoin issuer holds $1 billion of reserves earning 3% annually. It pays distribution partners 60% of that reserve income. How much annual reserve income remains before the issuer\'s other expenses?',
    stemZh: '假设某稳定币发行商持有 10 亿美元储备，年收益率 3%，并将储备收入的 60% 支付给分销伙伴。扣除自身其他费用前，发行商留存多少年收入？',
    hint: '$1B × 3% × (1 − 60%)。',
    options: [
      { key: 'A', en: '$18 million', zh: '1,800 万美元' },
      { key: 'B', en: '$30 million', zh: '3,000 万美元' },
      { key: 'C', en: '$12 million', zh: '1,200 万美元' },
      { key: 'D', en: '$60 million', zh: '6,000 万美元' }
    ],
    answer: 'C',
    whyCorrectEn: 'Total reserve income = $1B × 3% = $30M. Issuer retains 40% = $12M after paying 60% ($18M) to distribution partners.',
    whyCorrectZh: '总储备利息 3,000 万美元，扣除 60%（1,800 万）分销分成后留存 1,200 万美元。',
    distractors: [
      { key: 'A', en: '$18M is paid to partners.', zh: '1,800 万是付给渠道方的分成。' },
      { key: 'B', en: '$30M is gross reserve income before distribution costs.', zh: '3,000 万未扣分销分成。' },
      { key: 'D', en: 'Confuses 60% with $60M.', zh: '把 60% 误作 6,000 万。' }
    ]
  },
  {
    id: 'ic-lec09-q2', block: 'Block 2', lecTag: 'Lec09',
    source: 'Lec09 · Slide 28 · MCQ: The Full Cost of a Stablecoin Payment',
    type: 'mcq', titleEn: 'The Full Cost of a Stablecoin Payment', titleZh: '稳定币跨境支付端到端全成本对比',
    stemEn: 'A US company pays an overseas supplier. A stablecoin route costs $1 for transfer, $8 for currency conversion, and $4 for redemption. A bank quotes an all-in cost of $10 for the same amount received. Which route is cheaper, and by how much?',
    stemZh: '某美国公司向海外供应商付款。稳定币路径需 $1 转账费、$8 换汇费和 $4 赎回费；银行就相同实收金额给出全包报价 $10。哪条路径更便宜？便宜多少？',
    hint: '汇总稳定币全链路成本 $1 + $8 + $4，再与银行 $10 比较。',
    options: [
      { key: 'A', en: 'The bank route, by $3.', zh: '银行路径更便宜，便宜 $3。' },
      { key: 'B', en: 'The stablecoin route, by $9.', zh: '稳定币路径更便宜，便宜 $9。' },
      { key: 'C', en: 'The stablecoin route, by $1.', zh: '稳定币路径更便宜，便宜 $1。' },
      { key: 'D', en: 'Both routes cost $10.', zh: '两条路径均花费 $10。' }
    ],
    answer: 'A',
    whyCorrectEn: 'End-to-end stablecoin cost = $1 + $8 + $4 = $13, which is $3 more expensive than the bank\'s $10 all-in quote.',
    whyCorrectZh: '稳定币端到端总成本 = $1 + $8 + $4 = $13，比银行 $10 全包报价贵 $3，因此银行便宜 $3。',
    distractors: [
      { key: 'B', en: 'Only counts the $1 on-chain transfer fee while ignoring FX ($8) and redemption ($4).', zh: '只算了 $1 链上转账费，漏算换汇与赎回费。' },
      { key: 'C', en: 'Omits the $4 redemption cost ($1 + $8 = $9).', zh: '漏算了 $4 赎回成本。' },
      { key: 'D', en: '$13 ≠ $10.', zh: '总成本并非 $10。' }
    ]
  },
  {
    id: 'ic-lec09-q3', block: 'Block 2', lecTag: 'Lec09',
    source: 'Lec09 · Slide 31 · MCQ: Redemption Arbitrage',
    type: 'mcq', titleEn: 'Redemption Arbitrage Profit', titleZh: '稳定币赎回套利净利润计算',
    stemEn: 'A stablecoin trades at $0.98. An eligible trader buys 1,000 coins and immediately redeems them for $1 each. Total trading and redemption fees are $5. What is the trader\'s net profit?',
    stemZh: '某稳定币市价 $0.98，合资格交易员买入 1,000 枚并立即按每枚 $1 赎回，交易与赎回总费用 $5。交易员净利润是多少？',
    hint: '毛价差 1,000 × ($1.00 − $0.98) 减去 $5 费用。',
    options: [
      { key: 'A', en: '$0', zh: '$0' },
      { key: 'B', en: '$20', zh: '$20' },
      { key: 'C', en: '$25', zh: '$25' },
      { key: 'D', en: '$15', zh: '$15' }
    ],
    answer: 'D',
    whyCorrectEn: 'Gross arbitrage gain = 1,000 × ($1.00 − $0.98) = $20. Net profit = $20 − $5 = $15.',
    whyCorrectZh: '毛套利价差 = 1,000 × 0.02 = $20，扣除 $5 费用后净利 $15。',
    distractors: [
      { key: 'A', en: 'Gain clearly exceeds fees.', zh: '收益大于费用，净利不为 0。' },
      { key: 'B', en: '$20 ignores the $5 in trading and redemption fees.', zh: '$20 漏扣了 $5 费用。' },
      { key: 'C', en: 'Adds fees instead of subtracting them.', zh: '把 $5 费用加了上去。' }
    ]
  },
  {
    id: 'ic-lec09-q4', block: 'Block 2', lecTag: 'Lec09',
    source: 'Lec09 · Slide 43 · MCQ: Is 100% Backing Enough?',
    type: 'mcq', titleEn: 'Is 100% Long-Bond Backing Enough?', titleZh: '100% 长期国债背书是否消除挤兑风险',
    stemEn: 'A stablecoin issuer holds reserves equal to 100% of tokens, entirely in ten-year government bonds, while promising instant redemption at par. Which conclusion is best?',
    stemZh: '某稳定币发行商持有与代币等额的 100% 储备，但全部配置为 10 年期国债并承诺按面值即时赎回。哪项结论最准确？',
    hint: '长期国债面临利率久期风险与集中抛售折价。',
    options: [
      { key: 'A', en: 'Full backing removes run risk.', zh: '全额背书消除了挤兑风险。' },
      { key: 'B', en: 'Duration and liquidity losses can still impair redemption.', zh: '久期风险与流动性损失仍可能损害赎回兑付能力。' },
      { key: 'C', en: 'The market price must remain exactly at par.', zh: '市价必然精确维持在面值。' },
      { key: 'D', en: 'Token holders directly own the bonds.', zh: '持币人直接拥有这些国债。' }
    ],
    answer: 'B',
    whyCorrectEn: 'Ten-year bonds expose the issuer to interest-rate (duration) and fire-sale liquidity losses if redemptions surge, impairing par redemption.',
    whyCorrectZh: '10 年期国债存在显著久期与流动性风险，集中赎回抛售时可能出现市值亏损而无法足额按面值兑付。',
    distractors: [
      { key: 'A', en: 'Maturity mismatch still creates run risk.', zh: '期限错配依然导致挤兑风险。' },
      { key: 'C', en: 'Market price can break below par under stress.', zh: '压力情景下稳定币会脱锚。' },
      { key: 'D', en: 'Holders own a claim on the issuer, not direct bond title.', zh: '持币人并非国债直接所有权人。' }
    ]
  },
  {
    id: 'ic-lec09-sa1', block: 'Block 2', lecTag: 'Lec09',
    source: 'Lec09 · Slide 47 · Short-Answer: Who Bears the Wallet Outage?',
    type: 'short_answer', titleEn: 'Who Bears the Retail CBDC Wallet Outage?', titleZh: '随堂简答：零售 CBDC 钱包宕机责任与风险',
    stemEn: 'A retail CBDC is accessed through a commercial-bank wallet. The app fails for a day, but the central bank remains solvent.',
    stemZh: '某零售 CBDC 通过商业银行钱包访问。该 App 宕机一天，但中央银行偿付能力完好。',
    hint: '分离央行债权与银行前端接入运营责任。',
    marks: 9,
    parts: [
      { key: '1', labelEn: 'Identify the issuer of the monetary claim and the operator of customer access.', labelZh: '指出货币债权发行方与客户接入运营方。', marks: 3 },
      { key: '2', labelEn: 'Explain which risk remains even though the central bank is solvent.', labelZh: '解释央行偿付完好下仍然存在的风险。', marks: 3 },
      { key: '3', labelEn: 'Name one responsibility or control that should be assigned before an outage occurs.', labelZh: '指出宕机前应明确分配的一项责任或控制措施。', marks: 3 }
    ],
    modelAnswerEn: '1. Issuer of monetary claim: Central bank. Operator of customer access: Commercial bank.\n2. Operational availability / payment-access risk remains: customers cannot view or spend balances during the app failure even though the underlying claim is safe.\n3. Pre-assigned controls: Clear SLA/uptime accountability, fallback access or wallet portability/recovery procedures, customer incident communication, and regular operational resilience testing.',
    modelAnswerZh: '1. 货币债权发行方为中央银行；客户访问渠道运营方为商业银行。\n2. 仍存在运营可用性与支付中断风险：尽管底层余额未消失，客户在宕机期间无法正常交易支取。\n3. 事前控制：明确钱包运营方可用性 SLA、建立备用接入/钱包迁移恢复通道、制定应急通知与定期韧性演练。',
    rubric: [
      { points: 3, text: '区分央行（债权发行方）与商业银行（钱包接入运营方）', keywords: ['central', 'commercial', 'issuer', 'operator', '央行', '商业银行'] },
      { points: 3, text: '指出运营可用性/访问中断风险（非信用违约）', keywords: ['operational', 'availability', 'access', '运营', '可用', '中断'] },
      { points: 3, text: '列举事前控制或恢复安排（备用通道、恢复演练、SLA 等）', keywords: ['backup', 'recovery', 'sla', 'test', '恢复', '备用', '演练'] }
    ]
  },
  {
    id: 'ic-lec09-sa2', block: 'Block 2', lecTag: 'Lec09',
    source: 'Lec09 · Slide 49 · Short-Answer: Wallet Registrations and Payment Use',
    type: 'short_answer', titleEn: 'Wallet Registrations vs. Sustained Payment Use', titleZh: '随堂简答：补贴拉高注册量与真实支付采用评估',
    stemEn: 'In a retail digital-money pilot, registered wallets double after a one-off signup reward. Monthly active users remain unchanged, and merchants report little repeat use.',
    stemZh: '某零售数字货币试点推出一次性注册奖励后，注册钱包数翻倍，但月活用户不变，商户反馈几乎没有复购使用。',
    hint: '一次性补贴制造休眠账户，衡量持续采用需看活跃度、复购频次与清晰分母。',
    marks: 8,
    parts: [
      { key: '1', labelEn: 'Does the registration increase establish wider use for payments? Explain using the evidence given.', labelZh: '注册量翻倍能否确立更广泛的支付使用？结合所给证据解释。', marks: 4 },
      { key: '2', labelEn: 'Choose two measures of sustained payment use. How would you use them to assess adoption after the reward ends?', labelZh: '选择两项衡量持续支付使用的指标，并说明奖励结束后如何用于评估采用率。', marks: 4 }
    ],
    modelAnswerEn: '1. No. Doubling registrations after a one-off reward merely reflects signup-incentive hunting; unchanged monthly active users and minimal merchant repeat use show that new wallets are largely inactive for real payments.\n2. Two measures: (a) Active-wallet share / monthly active paying wallets and (b) repeat payment frequency per active user (or share of total retail payment volume against a clear denominator). Track both over several months after subsidies expire to verify whether organic payment habits persist.',
    modelAnswerZh: '1. 不能。一次性红包带来的注册翻倍反映的是薅补贴开户，月活不变与商户缺乏复购直接说明新增钱包大多休眠，并未转化为实际支付采用。\n2. 两项指标：① 同期活跃支付钱包数/活跃占比；② 单户复购支付频次（或占总零售支付交易量的份额，置于清晰分母下）。在补贴结束后连续数月追踪两项指标，观察是否维持自然留存与复购。',
    rubric: [
      { points: 4, text: '明确回答“不能”并结合月活不变、缺乏复购与一次性补贴解释原因', keywords: ['no', 'inactive', 'reward', 'repeat', '不能', '休眠', '补贴', '复购'] },
      { points: 4, text: '提出两项持续使用指标（活跃钱包数、复购频次、占总支付分母比例）并说明补贴后追踪方法', keywords: ['active', 'repeat', 'denominator', 'share', '活跃', '复购', '分母', '占比'] }
    ]
  },
  {
    id: 'ic-lec09-w1', block: 'Block 2', lecTag: 'Lec09',
    source: 'Lec09 · Slide 30 · Worked Example: Reserve Income at Two Interest Rates',
    type: 'calculation', titleEn: 'Stablecoin Issuer Profit at 4% vs. 2% Yield', titleZh: '课堂演算：不同利率下稳定币发行商营业利润',
    stemEn: 'A stablecoin issuer holds US$100 million in reserves, incurs US$2 million in annual distribution and operating costs, and pays holders zero interest. Calculate annual operating profit before tax (in US$ million) when reserve yield is (1) 4% and (2) 2%.',
    stemZh: '某稳定币发行商持有 1 亿美元储备，年分销与运营成本合计 200 万美元，不向持币人付息。计算储备收益率为 (1) 4% 与 (2) 2% 时的年税前营业利润（百万美元）。',
    hint: '利润 = $100M × 收益率 − $2M。',
    marks: 6,
    fields: [
      { key: 'p4', label: '4% 收益率时利润 (US$M)', expected: 2, unitType: 'million', display: 'US$2 million', placeholder: '例如 2' },
      { key: 'p2', label: '2% 收益率时利润 (US$M)', expected: 0, unitType: 'million', display: 'US$0 million', placeholder: '例如 0' }
    ],
    stepsEn: 'At 4%: $100M × 4% − $2M = $4M − $2M = $2M. At 2%: $100M × 2% − $2M = $2M − $2M = $0.',
    stepsZh: '4% 时：$100M × 4% − $2M = $2M；2% 时：$100M × 2% − $2M = $0（降息直接归零利润）。'
  },
  {
    id: 'ic-lec10-q1', block: 'Block 2', lecTag: 'Lec10',
    source: 'Lec10 · Slide 23 · MCQ: Is Instant Approval Final Payment?',
    type: 'mcq', titleEn: 'Is Instant Approval Final Payment?', titleZh: '即时支付授权与最终结算层级',
    stemEn: 'A merchant sees instant payment approval, but its acquirer settles net proceeds the next day and may charge back fraud. Which statement is correct?',
    stemZh: '商户看到即时支付批准，但收单行次日才净额入账且可能因欺诈发起拒付。哪项表述正确？',
    hint: '区分前端授权速度与后端结算终局性。',
    options: [
      { key: 'A', en: 'Authorization is final settlement.', zh: '授权即最终结算。' },
      { key: 'B', en: 'Faster checkout removes credit and fraud risk.', zh: '快速结账消除信用与欺诈风险。' },
      { key: 'C', en: 'Customer-facing speed and settlement finality are different layers.', zh: '前端结账速度与结算终局性属于不同层级。' },
      { key: 'D', en: 'The merchant immediately receives central-bank money.', zh: '商户立即收到央行货币。' }
    ],
    answer: 'C',
    whyCorrectEn: 'Front-end checkout approval is distinct from downstream clearing, net settlement, and chargeback finality.',
    whyCorrectZh: '收银台即时授权与后端清算结算、拒付终局性分属不同层级。',
    distractors: [
      { key: 'A', en: 'Next-day net settlement shows authorization is not final.', zh: '次日入账说明授权尚未最终结算。' },
      { key: 'B', en: 'Chargeback risk persists.', zh: '拒付风险依然存在。' },
      { key: 'D', en: 'Acquirer payout is commercial-bank money, not instant central-bank money.', zh: '商户获得的是商业银行结算资金。' }
    ]
  },
  {
    id: 'ic-lec10-q2', block: 'Block 2', lecTag: 'Lec10',
    source: 'Lec10 · Slide 30 · MCQ: Payment Fees and Processor Revenue',
    type: 'mcq', titleEn: 'Payment Fees and Processor Retained Revenue', titleZh: '刷卡手续费拆分与收单留存收入',
    stemEn: 'For a $200 card payment, a processor charges the merchant 2.5%. It passes 1.6% of the payment value to the issuing bank and 0.3% to the network. How much does the processor retain before its own operating costs?',
    stemZh: '一笔 $200 刷卡交易中，收单机构向商户收 2.5%，付发卡行 1.6%、付卡组织 0.3%。扣自身运营成本前留存多少？',
    hint: '(2.5% − 1.6% − 0.3%) × $200 = 0.6% × $200。',
    options: [
      { key: 'A', en: '$0.60', zh: '$0.60' },
      { key: 'B', en: '$1.20', zh: '$1.20' },
      { key: 'C', en: '$3.20', zh: '$3.20' },
      { key: 'D', en: '$5.00', zh: '$5.00' }
    ],
    answer: 'B',
    whyCorrectEn: 'Retained rate = 2.5% − 1.6% − 0.3% = 0.6%; 0.6% × $200 = $1.20.',
    whyCorrectZh: '留存费率 0.6%，留存金额 = $200 × 0.6% = $1.20。',
    distractors: [
      { key: 'A', en: '0.3% network fee alone.', zh: '只是卡组织费。' },
      { key: 'C', en: '1.6% interchange fee alone.', zh: '只是发卡行交换费。' },
      { key: 'D', en: '2.5% gross MDR.', zh: '未扣过路费的商户总费。' }
    ]
  },
  {
    id: 'ic-lec10-q3', block: 'Block 2', lecTag: 'Lec10',
    source: 'Lec10 · Slide 31 · MCQ: The Same QR Code, Different Payment Rails',
    type: 'mcq', titleEn: 'The Same QR Code, Different Payment Rails', titleZh: '同为二维码扫码但底层支付轨道不同',
    stemEn: 'Two shops accept payments through QR codes. One payment routes directly between bank accounts. The other charges a card stored in the customer\'s app. Which conclusion follows?',
    stemZh: '两家店都用二维码收款，一笔走银行账户直连，一笔扣客户 App 绑定银行卡。哪项结论成立？',
    hint: '决定费率与清算规则的是底层轨道，不是二维码外壳。',
    options: [
      { key: 'A', en: 'Both payments must have the same merchant fee because both use QR codes.', zh: '因都用二维码，商户费率必相同。' },
      { key: 'B', en: 'Both payments must settle through the card network.', zh: '两笔都通过卡组织清算。' },
      { key: 'C', en: 'Neither payment involves a financial intermediary because customers scan a code.', zh: '都不涉及金融中介。' },
      { key: 'D', en: 'The checkout technology is similar, but fees and settlement rules depend on the underlying payment rail.', zh: '结账技术相似，但费率与结算规则取决于底层支付轨道。' }
    ],
    answer: 'D',
    whyCorrectEn: 'QR codes are only the initiation interface; underlying rails determine fees, settlement speed, and dispute rules.',
    whyCorrectZh: '二维码只是交互方式，费率与清算规则由账户直连或卡组织等底层轨道决定。',
    distractors: [
      { key: 'A', en: 'Card rails carry interchange/network fees unlike account-to-account transfers.', zh: '绑卡交易有交换费和网络费，费率不同。' },
      { key: 'B', en: 'Bank-to-bank payments do not use card networks.', zh: '账户直连不走卡组织。' },
      { key: 'C', en: 'Banks and payment institutions still intermediate both.', zh: '银行与支付机构仍是中介。' }
    ]
  },
  {
    id: 'ic-lec10-sa1', block: 'Block 2', lecTag: 'Lec10',
    source: 'Lec10 · Slide 41 · Short-Answer: What Remains after Removing Correspondents?',
    type: 'short_answer', titleEn: 'Remaining Frictions in Stablecoin Cross-Border Payments', titleZh: '随堂简答：省去代理行后稳定币跨境支付的残留摩擦',
    stemEn: 'A stablecoin removes two correspondent-bank hops, but users still need local-currency on- and off-ramps.',
    stemZh: '某稳定币跨境路径省去了两家代理行中转，但用户仍需本地法币出入金通道（on/off-ramps）。',
    hint: '追踪全链条：换汇、出入金流动性、合规 KYC/AML、银行清算时间与端到端全包成本。',
    marks: 9,
    parts: [
      { key: '1', labelEn: 'Identify two remaining frictions in completing the payment.', labelZh: '指出完成该支付仍存在的两项摩擦。', marks: 3 },
      { key: '2', labelEn: 'Explain why fast token transfer is not the same as final, usable local-currency funds.', labelZh: '解释为何快速代币转账不等同于最终可用的本地法币资金。', marks: 3 },
      { key: '3', labelEn: 'Name one end-to-end performance measure for comparing the two systems.', labelZh: '列举一项用于比较两种系统的端到端绩效指标。', marks: 3 }
    ],
    modelAnswerEn: '1. Remaining frictions include FX conversion spreads, on/off-ramp liquidity and redemption fees, AML/KYC and capital-control compliance checks, and local bank settlement cutoffs.\n2. Receiving a token on-chain only transfers a digital claim; the recipient cannot pay local wages or taxes until the token is converted into local fiat and settled into a usable local bank account.\n3. End-to-end metrics: All-in cost (FX spread + transfer + redemption fees) for the same local-currency amount delivered, or total elapsed time from sender debit to usable recipient bank funds.',
    modelAnswerZh: '1. 残留摩擦包括：法币出入金与换汇点差/费用、反洗钱/KYC 与跨境合规审查、本地兑换流动性以及银行清算截单延迟。\n2. 链上收到代币仅完成了代币权属转移，收款方仍须完成赎回换汇并入账本地银行账户，才能成为可用于本地经营支出的最终法币资金。\n3. 端到端比较指标：相同实收本币金额下的全包总成本（汇损+转账+赎回费），或从汇出扣款到收款人本地可用资金的总耗时。',
    rubric: [
      { points: 3, text: '指出两项残留摩擦（换汇点差、出入金/赎回费、KYC/AML 合规、银行截单/流动性）', keywords: ['fx', 'redemption', 'compliance', 'aml', 'liquidity', 'cutoff', '换汇', '赎回', '合规', '流动性'] },
      { points: 3, text: '解释链上到账 ≠ 本地可用法币资金（仍需兑换并入账本地银行才可支付经营开支）', keywords: ['local', 'bank', 'convert', 'usable', '本地', '银行', '兑换', '可用'] },
      { points: 3, text: '给出端到端比较指标（相同收款额下的全包总成本或端到端总耗时）', keywords: ['all-in', 'cost', 'time', 'end-to-end', '全包', '总成本', '耗时'] }
    ]
  },
  {
    id: 'ic-lec10-w1', block: 'Block 2', lecTag: 'Lec10',
    source: 'Lec10 · Slide 48 · Worked Example: BNPL One Checkout',
    type: 'calculation', titleEn: 'BNPL Checkout Contribution & Credit-Loss Shock', titleZh: '课堂演算：BNPL 单笔贡献与违约率上升冲击',
    stemEn: 'For a HK$1,000 BNPL purchase, the merchant receives HK$960 upfront (HK$40 merchant fee). Funding costs HK$10, expected credit losses HK$20, and servicing HK$5. Calculate (1) initial expected contribution (HK$), and (2) new contribution if expected credit losses rise to HK$30.',
    stemZh: '一笔 HK$1,000 的 BNPL 消费中，商户净收 HK$960（平台商户费 HK$40）；资金成本 HK$10，预期信用损失 HK$20，服务成本 HK$5。计算：(1) 初始预期贡献利润；(2) 若预期信用损失升至 HK$30 后的新贡献利润（HK$）。',
    hint: '贡献 = 40 − 10 − ECL − 5。',
    marks: 6,
    fields: [
      { key: 'c1', label: '(1) 初始预期贡献 (HK$)', expected: 5, unitType: 'currency', display: 'HK$5', placeholder: '例如 5' },
      { key: 'c2', label: '(2) ECL 升至 30 后贡献 (HK$)', expected: -5, unitType: 'currency', display: '-HK$5', placeholder: '例如 -5' }
    ],
    stepsEn: 'Initial: 40 − 10 − 20 − 5 = HK$5. After ECL rises to 30: 40 − 10 − 30 − 5 = −HK$5.',
    stepsZh: '初始贡献 = 40 − 10 − 20 − 5 = HK$5；ECL 升至 30 后 = 40 − 10 − 30 − 5 = −HK$5。'
  },
  {
    id: 'ic-lec11-q1', block: 'Block 2', lecTag: 'Lec11',
    source: 'Lec11 · Slide 24 · MCQ: Did the AI Model Really Improve?',
    type: 'mcq', titleEn: 'Did the AI Credit Model Really Improve?', titleZh: 'AI 信用模型真的改进了吗？',
    stemEn: 'Approval rises and defaults fall after a lender deploys a new AI model, but borrower mix and credit policy also changed. What evidence best supports model improvement?',
    stemZh: '贷款机构上线新 AI 模型后，审批通过率上升且违约率下降，但借款人结构与信贷政策也同步发生了变化。哪项证据最能支持“模型确实改进了”？',
    hint: '剥离客群与政策变动混杂因素，看可比条件下的样本外同期群校准与实际损失。',
    options: [
      { key: 'A', en: 'A higher training-sample AUC.', zh: '更高的训练集 AUC。' },
      { key: 'B', en: 'More input variables and a deeper model.', zh: '更多输入变量与更深的模型结构。' },
      { key: 'C', en: 'Out-of-sample cohort evidence under comparable policy and risk, including calibration and losses.', zh: '在可比政策与风险条件下的样本外同期群证据，包含概率校准度与实际损失。' },
      { key: 'D', en: 'Faster approvals with fewer manual reviews.', zh: '更快的审批速度与更少的人工复核。' }
    ],
    answer: 'C',
    whyCorrectEn: 'True improvement requires out-of-sample cohort evaluation under comparable policy and borrower risk, checking ranking, probability calibration, and realized losses.',
    whyCorrectZh: '真实提升须看可比政策与风险下的样本外同期群证据，同时核查风险排序、概率校准与实际违约损失。',
    distractors: [
      { key: 'A', en: 'Training AUC can rise purely from overfitting.', zh: '训练集 AUC 升高可能只是过拟合。' },
      { key: 'B', en: 'Complexity and more features do not prove better OOS performance.', zh: '变量更多模型更深不保证样本外更优。' },
      { key: 'D', en: 'Speed does not prove better credit accuracy or profitability.', zh: '审批更快不等于信用预测更准或更赚钱。' }
    ]
  },
  {
    id: 'ic-lec11-q2', block: 'Block 2', lecTag: 'Lec11',
    source: 'Lec11 · Slide 26 · MCQ: Expected Profit on One Loan',
    type: 'mcq', titleEn: 'Expected Profit on One Loan', titleZh: '单笔贷款税前预期利润计算',
    stemEn: 'A one-year $1,000 loan has expected interest income of $80. Funding costs are $30 and operating costs are $15. Default probability is 4%, with a loss of 50% of principal if default occurs. Using expected credit loss PD × LGD × principal, what is expected profit before tax?',
    stemZh: '一笔 1 年期 $1,000 贷款，预期利息收入 $80，资金成本 $30，运营成本 $15；PD = 4%，LGD = 50%。按 ECL = PD × LGD × 本金计算，税前预期利润是多少？',
    hint: 'ECL = 4% × 50% × $1,000 = $20；利润 = $80 − ($30 + $15 + $20)。',
    options: [
      { key: 'A', en: '$35', zh: '$35' },
      { key: 'B', en: '$50', zh: '$50' },
      { key: 'C', en: '$65', zh: '$65' },
      { key: 'D', en: '$15', zh: '$15' }
    ],
    answer: 'D',
    whyCorrectEn: 'ECL = 0.04 × 0.50 × $1,000 = $20. Total costs = $30 + $15 + $20 = $65. Expected profit = $80 − $65 = $15.',
    whyCorrectZh: 'ECL = 0.04 × 0.50 × 1,000 = $20；总成本 = 30 + 15 + 20 = $65；税前预期利润 = 80 − 65 = $15。',
    distractors: [
      { key: 'A', en: '$35 omits the $20 ECL ($80 − $30 − $15).', zh: '$35 漏扣了 $20 的 ECL。' },
      { key: 'B', en: '$50 only subtracts funding cost.', zh: '$50 只扣了资金成本。' },
      { key: 'C', en: '$65 is total cost, not profit.', zh: '$65 是总成本而非利润。' }
    ]
  },
  {
    id: 'ic-lec11-q3', block: 'Block 2', lecTag: 'Lec11',
    source: 'Lec11 · Slide 27 · MCQ: Funding and Retained Credit Risk',
    type: 'mcq', titleEn: 'Funding and Retained Credit Risk', titleZh: '出资来源与平台首损担保风险',
    stemEn: 'A platform arranges loans funded by a partner bank. Under their contract, the platform reimburses the bank for the first $2 million of credit losses. Which statement best describes the platform\'s risk?',
    stemZh: '某平台撮合并由合作银行出资放贷，但合同约定平台向银行赔付前 200 万美元信用损失。哪项最准确描述该平台的风险？',
    hint: '谁出资与谁兜底损失在合同上是分离的。',
    options: [
      { key: 'A', en: 'It bears no credit risk because the loans do not use its funding.', zh: '未使用自有资金故不承担信用风险。' },
      { key: 'B', en: 'It retains credit exposure through the guarantee even though the bank supplies the loan funding.', zh: '尽管由银行出资，平台仍通过担保条款保留了信用风险敞口。' },
      { key: 'C', en: 'Its maximum credit loss must equal the origination fees it receives.', zh: '最大信用损失必等于放贷手续费。' },
      { key: 'D', en: 'Its credit exposure disappears when underwriting uses an AI model.', zh: '采用 AI 审批后信用风险敞口消失。' }
    ],
    answer: 'B',
    whyCorrectEn: 'A first-loss guarantee keeps up to $2M of credit risk on the platform even though the partner bank supplies the funding.',
    whyCorrectZh: '首损赔付担保使平台在银行出资情况下仍承担最高 200 万美元的信用风险敞口。',
    distractors: [
      { key: 'A', en: 'Confuses funding supplier with loss bearer.', zh: '混淆出资方与风险承担方。' },
      { key: 'C', en: 'Loss cap is $2M by contract, unrelated to origination fees.', zh: '损失上限是合同约定的 200 万，与手续费无关。' },
      { key: 'D', en: 'AI underwriting never cancels contractual guarantees.', zh: 'AI 模型不能消除合同担保责任。' }
    ]
  },
  {
    id: 'ic-lec11-q4', block: 'Block 2', lecTag: 'Lec11',
    source: 'Lec11 · Slide 47 · MCQ: A Credit Model after Launch',
    type: 'mcq', titleEn: 'A Credit Model after Launch', titleZh: '信贷模型上线后的校准偏差处理',
    stemEn: 'A lender\'s model still ranks riskier borrowers above safer ones. Across several completed loan cohorts, actual default rates exceed its predicted rates. The recorded borrower mix is similar. What is the most appropriate next step?',
    stemZh: '某机构模型仍能正确排序高低风险借款人，但多个完整同期群实际违约率持续高于预测值，且客群相似。最恰当的下一步是什么？',
    hint: '排序有效不等于校准准确。',
    options: [
      { key: 'A', en: 'Keep loss estimates unchanged because the risk ranking still works.', zh: '因排序有效保持损失估计不变。' },
      { key: 'B', en: 'Increase approvals to spread the observed losses over more loans.', zh: '扩大审批以分摊损失。' },
      { key: 'C', en: 'Investigate the forecast gap and reassess expected losses and pricing.', zh: '调查预测偏差原因并重估预期损失与贷款定价。' },
      { key: 'D', en: 'Remove default outcomes from monitoring until the model is retrained.', zh: '重训前将违约结果移出监控。' }
    ],
    answer: 'C',
    whyCorrectEn: 'Under-predicting defaults indicates a calibration gap; investigate root causes and revise ECL and pricing promptly.',
    whyCorrectZh: '持续低估实际违约率说明存在校准偏差，须排查原因并及时调整预期损失与定价。',
    distractors: [
      { key: 'A', en: 'Leaves loans underpriced.', zh: '放任定价不足。' },
      { key: 'B', en: 'Magnifies losses on mispriced loans.', zh: '在亏损定价下扩量会放大亏损。' },
      { key: 'D', en: 'Blinds risk governance during active drift.', zh: '漂移期关闭监控极度危险。' }
    ]
  },
  {
    id: 'ic-lec11-sa1', block: 'Block 2', lecTag: 'Lec11',
    source: 'Lec11 · Slide 38 · Short-Answer: What Did the Funding Threshold Prove?',
    type: 'short_answer', titleEn: 'What Did the Crowdfunding Threshold Prove?', titleZh: '随堂简答：众筹达标究竟证明了什么？',
    stemEn: 'An all-or-nothing reward-based crowdfunding campaign crosses its funding threshold on the final day.',
    stemZh: '一个“全有或全无”模式的奖励型众筹项目在截止日当天跨过了筹资门槛。',
    hint: '分离“认捐需求”与“生产制造/按时交付能力”。',
    marks: 9,
    parts: [
      { key: '1', labelEn: 'Explain what the threshold establishes about pledged demand.', labelZh: '解释达到筹资门槛对“认捐需求”证明了什么。', marks: 3 },
      { key: '2', labelEn: 'Identify two risks that remain after the threshold is reached.', labelZh: '指出达标后仍然存在的两项风险。', marks: 3 },
      { key: '3', labelEn: 'State one item a backer should verify before contributing.', labelZh: '说明支持者出资前应核查的一项内容。', marks: 3 }
    ],
    modelAnswerEn: '1. Crossing the threshold establishes sufficient pledged demand to trigger funding collection, NOT that the creator can manufacture or deliver the reward within budget.\n2. Two remaining risks: (a) Production & cost-overrun risk (especially after platform/payment fees); (b) Delivery delay, product quality, and refund risk (platforms generally do not guarantee fulfillment).\n3. Before contributing, verify the creator\'s past fulfillment track record, realistic production/shipping plan, or explicit refund terms.',
    modelAnswerZh: '1. 跨过门槛仅证明存在足够的认捐需求，不能证明发起人能按预算完成生产与履约交付。\n2. 仍存两项风险：① 生产与成本超支风险（扣除平台费和支付费后预算更紧）；② 延期发货、成品质量不达预期与退款无保障风险（平台不担保交付）。\n3. 出资前应核查发起人过往履约记录、可行制造交付计划或明确的退款条款。',
    rubric: [
      { points: 3, text: '指出仅证明认捐需求达标，不证明生产与交付能力', keywords: ['demand', 'pledged', 'not', 'deliver', '需求', '不证明', '交付'] },
      { points: 3, text: '列出两项残留风险（生产/成本超支风险；延期/质量/退款风险）', keywords: ['production', 'cost', 'delay', 'quality', 'refund', '生产', '成本', '延期', '质量', '退款'] },
      { points: 3, text: '提出支持者事前核查项（过往履约记录、生产计划或退款条款）', keywords: ['track record', 'plan', 'refund', 'fulfillment', '记录', '计划', '条款'] }
    ]
  },
  {
    id: 'ic-lec11-sa2', block: 'Block 2', lecTag: 'Lec11',
    source: 'Lec11 · Slide 52 · Short-Answer: A Lending Platform Loses a Funder',
    type: 'short_answer', titleEn: 'A Marketplace Lender Loses a 70% Funder', titleZh: '随堂简答：网贷撮合平台失去核心资金方',
    stemEn: 'A marketplace lender earns origination and loan-servicing fees. An investor providing 70% of new-loan funding stops financing new loans. Existing loans remain fully funded to maturity and perform as agreed. The platform provides no credit guarantees.',
    stemZh: '某网贷撮合平台赚取放贷手续费与贷后服务费。提供 70% 新增贷款资金的投资方停止出资。存量贷款资金已锁定至到期且正常履约，平台无信用担保。',
    hint: '区分前端放贷费（立即暴跌）与存量服务费（短期平稳、长期渐降），并给出资金多元化方案及其权衡成本。',
    marks: 10,
    parts: [
      { key: '1', labelEn: 'Explain the likely effects on new lending, origination fees, and fees from servicing existing loans.', labelZh: '分别解释对新增放贷、放贷手续费以及存量贷款服务费的影响。', marks: 5 },
      { key: '2', labelEn: 'Propose one way to reduce dependence on this funder. Explain a cost or trade-off of your proposal.', labelZh: '提出一种降低对该资金方依赖的方案，并说明一项成本或权衡（trade-off）。', marks: 5 }
    ],
    modelAnswerEn: '1. New lending & origination fees drop sharply immediately because losing 70% of new funding directly shrinks loan volume and upfront fees. Servicing fees on existing loans remain stable in the short run (existing loans stay funded and performing), then decline gradually as old loans mature without new replacements.\n2. Proposal: Diversify funding across multiple institutional investors/partner banks (or obtain a bank licence to fund with deposits). Trade-off: Multi-funder onboarding raises negotiation, compliance, and funding costs; deposit funding adds balance-sheet credit risk, capital requirements, and heavier prudential regulation.',
    modelAnswerZh: '1. 新增放贷与放贷手续费：立即大幅下滑（失去 70% 新增资金直接压缩放贷量与前端收费）。存量贷款服务费：短期保持稳定（存量资金锁定且正常履约），但随旧贷到期且缺乏新贷补充而逐步衰减。\n2. 方案：资金来源多元化——引入多家机构投资者/合作银行（或申请银行牌照吸收存款）。权衡成本：对接多资金方推高谈判、合规与资金收益率成本；吸收存款放贷则引入表内信用风险、资本充足率约束与更严监管。',
    rubric: [
      { points: 2.5, text: '指出新增放贷与放贷手续费立即大幅下降', keywords: ['drop', 'immediately', 'origination', '立即', '大幅', '手续费'] },
      { points: 2.5, text: '指出存量服务费短期平稳、随后随旧贷到期逐步衰减', keywords: ['stable', 'gradually', 'mature', 'servicing', '短期', '稳定', '到期', '衰减'] },
      { points: 2.5, text: '提出合理降依赖方案（多元化机构/合作银行资金方，或获取银行牌照吸储）', keywords: ['diversif', 'multiple', 'bank', 'deposit', '多元', '多家', '牌照', '存款'] },
      { points: 2.5, text: '说明该方案的成本或权衡（谈判/合规/更高资金成本，或表内风险/资本金/严监管）', keywords: ['cost', 'compliance', 'capital', 'regulation', 'balance sheet', '成本', '合规', '资本', '监管', '表内'] }
    ]
  },
  {
    id: 'ic-lec11-w1', block: 'Block 2', lecTag: 'Lec11',
    source: 'Lec11 · Slide 19 · Worked Example: WeBank Small-Loan Unit Contribution',
    type: 'calculation', titleEn: 'WeBank Small-Loan Expected Contribution', titleZh: '课堂演算：微众小额贷款单笔预期贡献',
    stemEn: 'For a hypothetical $1,000 one-year small loan, interest and origination revenue is $120, expected credit loss is $55, funding cost is $25, and acquisition, verification, and servicing costs total $30. Calculate expected contribution before overhead (US$).',
    stemZh: '一笔假想 $1,000 一年期小额贷款：利息与放贷收入 $120，预期信用损失 $55，资金成本 $25，获客核验与服务成本 $30。计算扣除固定管理费前的预期贡献（美元）。',
    hint: '120 − 55 − 25 − 30。',
    marks: 5,
    fields: [
      { key: 'contrib', label: '单笔预期贡献 (US$)', expected: 10, unitType: 'currency', display: 'US$10', placeholder: '例如 10' }
    ],
    stepsEn: 'Expected contribution = $120 − $55 − $25 − $30 = $10 (a thin margin easily erased by a small ECL underestimate).',
    stepsZh: '预期贡献 = 120 − 55 − 25 − 30 = $10（利润极薄，ECL 稍被低估即可归零）。'
  },
  {
    id: 'ic-lec12-q1', block: 'Block 2', lecTag: 'Lec12',
    source: 'Lec12 · Slide 16 · MCQ: Risk Preference and Capacity for Loss',
    type: 'mcq', titleEn: 'Risk Preference and Capacity for Loss', titleZh: '智能投顾：主观意愿与客观亏损承受力',
    stemEn: 'A client selects high risk tolerance in an app, but needs most of the invested money for a house purchase in one year. The robo-adviser recommends an equity-heavy portfolio based only on that answer. What should the adviser reconsider first?',
    stemZh: '客户在 App 中选了高风险偏好，但一年后需用大部分资金买房。智能投顾仅据此推荐了高股票仓位组合。顾问首先应重新审视什么？',
    hint: '短期限刚性买房支出制约客观亏损承受力。',
    options: [
      { key: 'A', en: 'Whether a higher expected equity return is enough to offset the cash requirement.', zh: '更高的预期股票收益是否足以抵消现金需求。' },
      { key: 'B', en: 'Whether a cheaper fund removes the need to assess the client\'s time horizon.', zh: '更低费率基金是否免除期限评估。' },
      { key: 'C', en: 'The short horizon and cash requirement limit the client\'s capacity to bear losses, regardless of stated preference.', zh: '无论口头偏好如何，短期限与现金需求都严格限制了亏损承受能力。' },
      { key: 'D', en: 'Whether using an automated questionnaire makes the recommendation suitable by itself.', zh: '自动化问卷本身是否就保证适当。' }
    ],
    answer: 'C',
    whyCorrectEn: 'Near-term cash obligations constrain objective capacity for loss and must override high subjective willingness.',
    whyCorrectZh: '1 年期买房刚性现金需求严格限制客观亏损承受能力，优先级高于主观意愿。',
    distractors: [
      { key: 'A', en: 'Expected return does not protect against 1-year downside losses.', zh: '高预期收益不防短期暴跌。' },
      { key: 'B', en: 'Low fees do not remove horizon risk.', zh: '低费率不消除期限风险。' },
      { key: 'D', en: 'Automated questionnaires still require suitability governance.', zh: '自动化不免除适当性责任。' }
    ]
  },
  {
    id: 'ic-lec12-q2', block: 'Block 2', lecTag: 'Lec12',
    source: 'Lec12 · Slide 27 · MCQ: Recovery after Ransomware',
    type: 'mcq', titleEn: 'Recovery after Ransomware', titleZh: '勒索软件攻击后的备份隔离与恢复演练',
    stemEn: 'A payment firm keeps live records and backups under the same administrator account. An attacker takes over that account and encrypts both copies. Which change most directly improves the firm\'s ability to recover?',
    stemZh: '某支付公司将生产库与备份置于同一管理员账号下，攻击者劫持该账号加密了两份数据。哪项改进最直接提升恢复能力？',
    hint: '权限分离保护备份 + 定期恢复测试。',
    options: [
      { key: 'A', en: 'Maintain separately protected backups and test restoration regularly.', zh: '维护权限独立保护的隔离备份并定期演练恢复。' },
      { key: 'B', en: 'Replicate records more often under the same administrator account.', zh: '在同一管理员账号下更频繁备份。' },
      { key: 'C', en: 'Encrypt the live database more strongly under the same access rules.', zh: '在相同访问规则下加强生产库加密。' },
      { key: 'D', en: 'Retain more login alerts without changing how backups are protected.', zh: '保留更多登录警报但不改备份保护。' }
    ],
    answer: 'A',
    whyCorrectEn: 'Segregated/immutable backups prevent simultaneous encryption, and restoration tests verify recoverability.',
    whyCorrectZh: '独立权限隔离备份防止被同步加密，定期恢复测试确保能真正还原业务。',
    distractors: [
      { key: 'B', en: 'Same compromised account encrypts frequent copies too.', zh: '同账号下高频复制仍会一起被加密。' },
      { key: 'C', en: 'Admin credentials bypass live encryption.', zh: '管理员权限已沦陷。' },
      { key: 'D', en: 'Logs cannot restore encrypted data.', zh: '日志不能恢复数据。' }
    ]
  },
  {
    id: 'ic-lec12-q3', block: 'Block 2', lecTag: 'Lec12',
    source: 'Lec12 · Slide 35 · MCQ: A Possible Sanctions Match',
    type: 'mcq', titleEn: 'A Possible Sanctions Match', titleZh: '制裁筛查同名警报核验流程',
    stemEn: 'A screening system flags a customer whose name matches a sanctions entry. The date of birth differs, and the record has no verified passport number. What is the best next step?',
    stemZh: '筛查系统标记客户与制裁名单同名，出生日期不同且无已核验护照号。最佳下一步是什么？',
    hint: '核验证件、记录审查并升级未消除疑点。',
    options: [
      { key: 'A', en: 'Reject the customer automatically because the name matches exactly.', zh: '因姓名完全匹配直接自动拒绝。' },
      { key: 'B', en: 'Close the alert automatically because one field differs.', zh: '因一个字段不同直接自动放行。' },
      { key: 'C', en: 'Verify identity evidence, document the review, and escalate unresolved doubt.', zh: '核验身份证明证据、记录审查过程，并将未消除疑点升级上报。' },
      { key: 'D', en: 'Raise the screening threshold for all customers to reduce similar alerts.', zh: '全局提高筛查阈值以减少警报。' }
    ],
    answer: 'C',
    whyCorrectEn: 'Verify missing ID documents, document the resolution, and escalate if any doubt persists.',
    whyCorrectZh: '核验缺失证件、完整留痕，无法排除疑点时升级上报合规部门。',
    distractors: [
      { key: 'A', en: 'Causes high false-positive rejections.', zh: '误拒正常客户。' },
      { key: 'B', en: 'Risks serious sanctions violations.', zh: '草率放行存在重大合规隐患。' },
      { key: 'D', en: 'Weakens compliance screening globally.', zh: '破坏整体风控防线。' }
    ]
  },
  {
    id: 'ic-lec12-sa1', block: 'Block 2', lecTag: 'Lec12',
    source: 'Lec12 · Slide 36 · LLM Audit: Financial-Data Extraction',
    type: 'short_answer', titleEn: 'Audit an LLM\'s Financial-Data Extraction', titleZh: 'LLM 审计：核查大模型提取财报数据的错误',
    stemEn: 'Hypothetical filing (First published 15 March 2026): "For the year ended 31 December 2025, revenue was HK$120 million, compared with HK$100 million in 2024."\nLLM Draft: 2025 revenue: 120 | Currency and unit: HK dollars | Information available from: 31 December 2025.',
    stemZh: '假想财报（2026 年 3 月 15 日首次发布）：“截至 2025 年 12 月 31 日止年度，营收为 1.2 亿港元（HK$120 million），2024 年为 1 亿港元。”\nLLM 草稿：2025 营收：120 ｜ 货币与单位：港元（HK dollars） ｜ 信息可用日期：2025 年 12 月 31 日。',
    hint: '检查草稿中哪两个字段出错（金额单位缩放 + 信息可用日期/前视偏差）。',
    marks: 8,
    parts: [
      { key: '1', labelEn: 'Which fields in the LLM draft need correction before using this record as a return predictor, and why?', labelZh: '在将该记录用作收益预测变量前，LLM 草稿中哪些字段必须纠正？为什么？', marks: 8 }
    ],
    modelAnswerEn: 'Two fields require correction: (1) Currency and unit—the LLM dropped "million" ("120 HK dollars" instead of "HK$120 million", off by a factor of 10^6), which corrupts financial ratios and scaling; (2) Information available from—the LLM used the fiscal period end (31 December 2025) instead of the actual first publication/filing date (15 March 2026), which introduces severe look-ahead bias into early-2026 return predictions.',
    modelAnswerZh: '有两处关键字段必须纠正：① 货币与单位：LLM 漏掉了“百万（million）”，把 HK$120 million 错写成 120 港元（缩小了一百万倍），会严重破坏财务比率与量级；② 信息可用日期：LLM 误用了报告期末日（2025-12-31）而非实际首次披露日（2026-03-15），直接用于预测 2026 年初股票收益会引入严重前视偏差。',
    rubric: [
      { points: 4, text: '指出单位字段错误：漏掉 million（百万），应为 HK$120 million 而非 120 HK dollars', keywords: ['million', 'unit', '120', '百万', '单位'] },
      { points: 4, text: '指出可用日期错误：应改为首次发布日 2026-03-15 而非期末日 2025-12-31，以防前视偏差', keywords: ['15 march', '2026', 'filing', 'look-ahead', '3月15', '发布', '前视'] }
    ]
  },
  {
    id: 'ic-lec12-sa2', block: 'Block 2', lecTag: 'Lec12',
    source: 'Lec12 · Slide 38 · LLM Audit: Reading of Redemption Terms',
    type: 'short_answer', titleEn: 'Audit an LLM\'s Reading of Stablecoin Redemption Terms', titleZh: 'LLM 审计：核查大模型对稳定币赎回条款的过度概括',
    stemEn: 'Hypothetical issuer policy: "Only approved business account holders may request direct USD redemption. Complete requests received after 15:00 HKSAR time are processed on the next business day."\nLLM Draft: • Eligible customer: any token holder. • Cash available in the bank: next business day for requests after 15:00.',
    stemZh: '假想发行商条款：“仅获批企业账户持有人可申请直接美元赎回。香港时间 15:00 后收到的完整申请将于下一工作日处理。”\nLLM 草稿：• 合资格客户：任何持币人。• 银行现金到账：15:00 后提交的申请于下一工作日到账。',
    hint: '分别核对“谁有资格赎回”与“下一工作日处理 ≠ 银行现金到账”。',
    marks: 8,
    parts: [
      { key: '1', labelEn: 'Identify both errors in the LLM draft: who is actually eligible, and does the passage specify when bank funds become available?', labelZh: '指出 LLM 草稿中的两处错误：谁才真正合资格？原文是否承诺了银行资金何时到账？', marks: 8 }
    ],
    modelAnswerEn: '1. Eligibility error: Only "approved business account holders" can request direct USD redemption—NOT "any token holder" (retail/unapproved holders must rely on secondary markets or intermediaries).\n2. Settlement timing error: The policy only states that requests after 15:00 HKSAR time are "processed on the next business day." Processing start is NOT the same as when wire funds settle and become available cash in the customer\'s bank account (which can take additional clearing time and excludes weekends/holidays).',
    modelAnswerZh: '1. 资格错误：仅“获批企业账户持有人”可申请直接美元赎回，绝非“任何持币人”（散户或未获批机构无法直接赎回）。\n2. 到账时间错误：原文仅说明 15:00 后收到的完整申请于“下一工作日开始处理（processed）”，并未承诺资金在下一工作日即可完成银行清算并作为可用现金到达客户银行账户。',
    rubric: [
      { points: 4, text: '指出资格错误：仅获批企业账户持有人可申请直接赎回，并非任何持币人', keywords: ['approved', 'business', 'not any', '获批', '企业', '并非任何'] },
      { points: 4, text: '指出时间口径错误：原文只说下一工作日“处理”，未承诺银行现金“到账”时间', keywords: ['processed', 'bank', 'available', 'settlement', '处理', '到账', '清算'] }
    ]
  },
  {
    id: 'ic-lec12-w1', block: 'Block 2', lecTag: 'Lec12',
    source: 'Lec12 · Slide 16 / Exam A A16 · Worked Calculation: Robo-Adviser Break-Even AUM',
    type: 'calculation', titleEn: 'Robo-Adviser Break-Even AUM', titleZh: '课堂演算：智能投顾盈亏平衡管理规模',
    stemEn: 'A robo-adviser charges an annual management fee of 0.4% of AUM, incurs annual fixed costs of US$600,000, and faces variable servicing costs of 0.1% of AUM. Calculate (1) net fee margin (%) and (2) break-even AUM (in US$ million).',
    stemZh: '某智能投顾年管理费率 0.4%，年度固定成本 60 万美元，可变服务费率 0.1%。计算：(1) 净边际费率（%）；(2) 盈亏平衡管理规模（百万美元）。',
    hint: '净费率 = 0.4% − 0.1% = 0.3%；AUM* = $600,000 / 0.003。',
    marks: 6,
    fields: [
      { key: 'margin', label: '净边际费率 (%)', expected: 0.003, unitType: 'percent', relTol: 0.01, absTol: 0.0002, display: '0.30%', placeholder: '例如 0.3%' },
      { key: 'aum', label: '盈亏平衡 AUM (US$M)', expected: 200, unitType: 'million', display: 'US$200 million', placeholder: '例如 200' }
    ],
    stepsEn: 'Net fee margin = 0.4% − 0.1% = 0.3% (0.003). Break-even AUM = $600,000 / 0.003 = $200,000,000 = US$200 million.',
    stepsZh: '净费率 = 0.4% − 0.1% = 0.3% (0.003)；盈亏平衡规模 = 600,000 / 0.003 = US$200 million。'
  },
  {
    id: 'ic-lec12-w2', block: 'Block 2', lecTag: 'Lec12',
    source: 'Lec12 · Slide 24 · Worked Example: Darktrace Alert Reduction Evaluation',
    type: 'calculation', titleEn: 'Darktrace Daily Alert Reduction Rate', titleZh: '课堂演算：安全软件警报压降率与评估要点',
    stemEn: 'In a cybersecurity trial, a bank\'s daily alerts drop from 100 to 20 after deploying anomaly-detection software. Calculate the percentage reduction in daily alerts (%), and note what else must be checked before renewing the subscription.',
    stemZh: '某银行在网络安全试用中将每日警报从 100 条降至 20 条。计算每日警报压降百分比（%），并核对续订前还须检查哪些指标。',
    hint: '(100 − 20) / 100 = 80%；压降警报只有在不漏报严重事件的前提下才有价值。',
    marks: 5,
    fields: [
      { key: 'red', label: '每日警报压降率 (%)', expected: 0.80, unitType: 'percent', display: '80%', placeholder: '例如 80%' }
    ],
    stepsEn: 'Reduction = (100 − 20) / 100 = 80%. Renewal still requires verifying that serious incidents are not missed (false negatives), alongside staff time saved, disruption costs, and subscription fee.',
    stepsZh: '警报压降率 = (100 − 20) / 100 = 80%。续订前还必须核实严重安全事件未被漏报，并综合权衡人工工时、误拦截中断成本与订阅费。',
    rubric: [
      { points: 2, text: '指出警报减少只有在未漏报严重安全事件的前提下才创造净价值' }
    ]
  }
];
