/* =====================================================================
   EF5560_Study_OS.exe — Tolerant Numeric / Fraction / Unit Grader
   Supports decimals, percentages, exact fractions (a/b), currencies
   ($, US$, HK$, RMB, ¥), commas, million/M/百万, thousand/K/千, bp.
   ===================================================================== */

(function (global) {
  'use strict';

  /**
   * Parse a user numeric string into { ok, value, hasPercent, hasBp, multiplier, isFraction, raw }
   */
  function parseUserNumber(rawInput) {
    if (rawInput === null || rawInput === undefined) {
      return { ok: false, reason: 'empty' };
    }
    let s = String(rawInput).trim();
    if (!s) return { ok: false, reason: 'empty' };

    // Normalize Unicode minus/dashes and spaces
    s = s.replace(/[−–—]/g, '-').replace(/，/g, ',').replace(/％/g, '%');
    // Remove leading/trailing parentheses if used as negative accounting format like ($5)
    let negParen = false;
    if (/^\(.*\)$/.test(s)) {
      negParen = true;
      s = s.slice(1, -1).trim();
    }

    // Detect percent / bp
    const hasPercent = /%|percent|pct|百分点/i.test(s);
    const hasBp = /\bbps?\b|基点/i.test(s);

    // Detect magnitude words/suffixes
    let multiplier = 1;
    let hasUnitWord = false;
    if (/billion|\bbn\b|\bb\b(?!p)/i.test(s)) {
      multiplier = 1e9;
      hasUnitWord = true;
    } else if (/million|\bmn\b|\bm\b|百万/i.test(s)) {
      multiplier = 1e6;
      hasUnitWord = true;
    } else if (/thousand|\bk\b|千/i.test(s)) {
      multiplier = 1e3;
      hasUnitWord = true;
    } else if (/万/i.test(s)) {
      multiplier = 1e4;
      hasUnitWord = true;
    }

    // Strip currency symbols and unit words
    let cleaned = s
      .replace(/\b(US\$|HK\$|RMB|CNY|USD|HKD|EUR|GBP)\b/gi, '')
      .replace(/(US\$|HK\$|RMB|CNY|USD|HKD|[$¥€£])/gi, '')
      .replace(/(percent|pct|百分点|billion|million|thousand|\bbn\b|\bmn\b|\bbps?\b|基点|百万|万|千|元|美元|港元|人民币|shares|股)/gi, '')
      .replace(/(?<=\d)\s*[mMkKbB]\b/g, '')
      .replace(/%/g, '')
      .replace(/,/g, '')
      .replace(/\s+/g, '');

    // Handle leading '+'
    cleaned = cleaned.replace(/^\+/, '');

    let value = NaN;
    let isFraction = false;

    // Check fraction a/b
    const fracMatch = cleaned.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
    if (fracMatch) {
      const num = parseFloat(fracMatch[1]);
      const den = parseFloat(fracMatch[2]);
      if (den === 0) return { ok: false, reason: 'div_zero' };
      value = num / den;
      isFraction = true;
    } else if (/^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(cleaned)) {
      value = parseFloat(cleaned);
    } else {
      return { ok: false, reason: 'invalid_format', raw: rawInput };
    }

    if (!Number.isFinite(value)) {
      return { ok: false, reason: 'nan', raw: rawInput };
    }
    if (negParen) value = -Math.abs(value);

    return {
      ok: true,
      value: value,
      scaledValue: value * multiplier,
      hasPercent: hasPercent,
      hasBp: hasBp,
      multiplier: multiplier,
      hasUnitWord: hasUnitWord,
      isFraction: isFraction,
      raw: rawInput
    };
  }

  /**
   * Grade a single numeric field.
   * spec: {
   *   expected: number,         // Canonical value (e.g. 0.25 for 25%, 200 for $200M or 200000000)
   *   unitType?: 'number' | 'percent' | 'currency' | 'million' | 'bp',
   *   display: string,          // Canonical display string e.g. '25%' or 'US$200 million'
   *   relTol?: number,          // Default 0.01 (1%)
   *   absTol?: number           // Default 0.005
   * }
   */
  function gradeNumericField(rawInput, spec) {
    const parsed = parseUserNumber(rawInput);
    if (!parsed.ok) {
      if (parsed.reason === 'empty') {
        return { passed: false, status: 'empty', message: '尚未填写数值。' };
      }
      return {
        passed: false,
        status: 'invalid',
        message: '未能识别你输入的格式，请输入数字、百分比或分数（如 0.25、25% 或 1/4）。'
      };
    }

    const expected = spec.expected;
    const unitType = spec.unitType || 'number';
    const relTol = spec.relTol !== undefined ? spec.relTol : 0.012;
    const absTol = spec.absTol !== undefined ? spec.absTol : 0.005;

    function isClose(a, b) {
      const diff = Math.abs(a - b);
      if (diff <= absTol) return true;
      if (Math.abs(b) > 1e-12 && diff / Math.abs(b) <= relTol) return true;
      return false;
    }

    // Build candidate interpretations with gentle notes
    const candidates = [];

    if (unitType === 'percent') {
      // expected is stored in decimal form (e.g., 0.25 for 25%) OR if abs(expected) > 1.5 it might be percent points
      // Convention in EF5560: unitType === 'percent' always stores decimal (e.g., 0.25 for 25%, -0.20 for -20%, 0.003 for 0.30%)
      if (parsed.hasPercent) {
        candidates.push({ val: parsed.value / 100, note: '' });
      } else if (parsed.hasBp) {
        candidates.push({ val: parsed.value / 10000, note: '数值等价，考场书写时建议统一为百分比形式（如 ' + spec.display + '）。' });
      } else {
        // User entered bare number or fraction: could be decimal (0.25 or 1/4) OR percentage points (25)
        candidates.push({
          val: parsed.value,
          note: parsed.isFraction
            ? '精确分数等价，考场完全认可！'
            : '数值等价，考场书写时建议带上百分号（如 ' + spec.display + '）。'
        });
        candidates.push({
          val: parsed.value / 100,
          note: '数值等价，考场书写时建议带上百分号（如 ' + spec.display + '）。'
        });
      }
    } else if (unitType === 'million') {
      // expected is stored in millions (e.g., 200 for US$200 million, 0.3 for RMB 0.3 million)
      if (parsed.multiplier === 1e6) {
        candidates.push({ val: parsed.value, note: '' });
      } else if (parsed.multiplier === 1) {
        candidates.push({ val: parsed.value, note: '' });
        candidates.push({
          val: parsed.value / 1e6,
          note: '数值等价（按完整金额折算），考场书写时建议写明单位（如 ' + spec.display + '）。'
        });
      } else {
        candidates.push({
          val: parsed.scaledValue / 1e6,
          note: '数值等价，考场书写时建议写明单位（如 ' + spec.display + '）。'
        });
      }
    } else if (unitType === 'currency') {
      // expected is stored in exact currency units (e.g. 80, 1920, 200000)
      candidates.push({ val: parsed.scaledValue, note: '' });
      if (parsed.multiplier === 1 && Math.abs(expected) >= 1e5) {
        // Also tolerate if user typed millions without 'M' when expected is in hundreds of thousands/millions
        candidates.push({
          val: parsed.value * 1e6,
          note: '数值等价（按百万单位理解），考场务必写清单位（如 ' + spec.display + '）。'
        });
      }
    } else {
      // Generic number / ratio / Sharpe / OOS R^2 (could be entered as decimal, fraction, or percent)
      if (parsed.hasPercent) {
        candidates.push({
          val: parsed.value / 100,
          note: '百分比形式等价（参考写法：' + spec.display + '）。'
        });
      } else {
        candidates.push({
          val: parsed.scaledValue,
          note: parsed.isFraction ? '精确分数等价，考场完全认可！' : ''
        });
        // Also allow if expected is decimal like 0.7222 and user wrote 72.22 without %
        if (Math.abs(expected) <= 1.5 && Math.abs(expected) >= 0.01 && Math.abs(parsed.value) > 1.5) {
          candidates.push({
            val: parsed.value / 100,
            note: '数值等价（按百分比理解），考场建议写清小数或分数形式（如 ' + spec.display + '）。'
          });
        }
      }
    }

    for (let i = 0; i < candidates.length; i++) {
      if (isClose(candidates[i].val, expected)) {
        return {
          passed: true,
          status: 'pass',
          note: candidates[i].note,
          message: candidates[i].note
            ? '✅ 计算通过！（提示：' + candidates[i].note + '）'
            : '✅ 计算通过！'
        };
      }
    }

    // Check sign flip mistake for helpful coaching
    for (let i = 0; i < candidates.length; i++) {
      if (expected !== 0 && isClose(-candidates[i].val, expected)) {
        return {
          passed: false,
          status: 'sign_error',
          message: '❌ 答案有偏差：数值大小接近，但正负号相反（参考结果：' + spec.display + '），请检查加减方向。'
        };
      }
    }

    return {
      passed: false,
      status: 'mismatch',
      message: '❌ 答案有偏差：你输入的是 ' + String(rawInput).trim() + '，参考结果为 ' + spec.display + '。请展开下方分步演算核对差异。'
    };
  }

  global.CalcGrader = {
    parseUserNumber: parseUserNumber,
    gradeNumericField: gradeNumericField
  };
})(typeof window !== 'undefined' ? window : globalThis);
