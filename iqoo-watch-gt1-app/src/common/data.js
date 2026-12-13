export const rad = d => d * Math.PI / 180
export function fmt(n){ if(!Number.isFinite(n)) return "—"; const a=Math.abs(n); if(a!==0 && (a>=1e6 || a<1e-3)) return n.toExponential(3).replace(/\.?0+e/,"e"); return String(Number(n.toPrecision(4))); }
export const MODULES = [
  {
    id: 'm1', name: '运动学', intro: '匀变速直线运动与自由落体的基本规律。',
    formulas: [
      {
        name: '速度公式', expr: 'v = v₀ + at',
        symbols: [['v', '末速度', 'm/s'], ['v₀', '初速度', 'm/s'], ['a', '加速度', 'm/s²'], ['t', '时间', 's']],
        condition: '匀变速直线运动；a 与 v₀ 同向取正，反向取负。',
        conv: ['时间', '长度', '速度'],
        calc: {
          inputs: [{ key: 'v0', label: '初速度 v₀', unit: 'm/s' }, { key: 'a', label: '加速度 a', unit: 'm/s²' }, { key: 't', label: '时间 t', unit: 's' }],
          outputs: [{ key: 'v', label: '末速度 v', unit: 'm/s' }],
          fn: i => ({ v: i.v0 + i.a * i.t })
        }
      },
      {
        name: '位移公式', expr: 'x = v₀t + ½at²',
        symbols: [['x', '位移', 'm'], ['v₀', '初速度', 'm/s'], ['a', '加速度', 'm/s²'], ['t', '时间', 's']],
        condition: '匀变速直线运动。',
        conv: ['长度', '时间'],
        calc: {
          inputs: [{ key: 'v0', label: '初速度 v₀', unit: 'm/s' }, { key: 'a', label: '加速度 a', unit: 'm/s²' }, { key: 't', label: '时间 t', unit: 's' }],
          outputs: [{ key: 'x', label: '位移 x', unit: 'm' }],
          fn: i => ({ x: i.v0 * i.t + 0.5 * i.a * i.t * i.t })
        }
      },
      {
        name: '速度—位移关系', expr: 'v² − v₀² = 2ax',
        symbols: [['v', '末速度', 'm/s'], ['v₀', '初速度', 'm/s'], ['a', '加速度', 'm/s²'], ['x', '位移', 'm']],
        condition: '不含时间 t 时使用；根号内为负说明该速度不可能达到。',
        conv: ['长度', '速度'],
        calc: {
          inputs: [{ key: 'v0', label: '初速度 v₀', unit: 'm/s' }, { key: 'a', label: '加速度 a', unit: 'm/s²' }, { key: 'x', label: '位移 x', unit: 'm' }],
          outputs: [{ key: 'v', label: '末速度 v', unit: 'm/s' }],
          fn: i => ({ v: Math.sqrt(i.v0 * i.v0 + 2 * i.a * i.x) })
        }
      },
      {
        name: '平均速度', expr: 'v̄ = (v₀ + v) / 2 = x / t',
        symbols: [['v̄', '平均速度', 'm/s'], ['v₀', '初速度', 'm/s'], ['v', '末速度', 'm/s']],
        condition: '仅适用于匀变速直线运动。',
        conv: ['速度'],
        calc: {
          inputs: [{ key: 'v0', label: '初速度 v₀', unit: 'm/s' }, { key: 'v', label: '末速度 v', unit: 'm/s' }],
          outputs: [{ key: 'vbar', label: '平均速度 v̄', unit: 'm/s' }],
          fn: i => ({ vbar: (i.v0 + i.v) / 2 })
        }
      },
      {
        name: '自由落体', expr: 'v = gt，h = ½gt²',
        symbols: [['v', '落地速度', 'm/s'], ['h', '下落高度', 'm'], ['t', '下落时间', 's'], ['g', '重力加速度', 'm/s²']],
        condition: '初速度为 0、只受空气阻力可忽略的重力；g 默认 9.8，题目要求时取 10。',
        conv: ['长度', '时间', '速度'],
        calc: {
          inputs: [{ key: 't', label: '下落时间 t', unit: 's' }, { key: 'g', label: '重力加速度 g', unit: 'm/s²' }],
          outputs: [{ key: 'h', label: '下落高度 h', unit: 'm' }, { key: 'v', label: '落地速度 v', unit: 'm/s' }],
          fn: i => ({ h: 0.5 * i.g * i.t * i.t, v: i.g * i.t })
        }
      }
    ]
  },
  {
    id: 'm2', name: '相互作用', intro: '重力、弹力、摩擦力与力的合成分解。',
    formulas: [
      {
        name: '重力', expr: 'G = mg',
        symbols: [['G', '重力', 'N'], ['m', '质量', 'kg'], ['g', '重力加速度', 'm/s²']],
        condition: '在地球表面附近。',
        conv: ['质量', '力'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'g', label: '重力加速度 g', unit: 'm/s²' }],
          outputs: [{ key: 'G', label: '重力 G', unit: 'N' }],
          fn: i => ({ G: i.m * i.g })
        }
      },
      {
        name: '胡克定律', expr: 'F = kx',
        symbols: [['F', '弹力', 'N'], ['k', '劲度系数', 'N/m'], ['x', '形变量（伸长/压缩量）', 'm']],
        condition: 'x 是弹簧形变量，不是弹簧总长；在弹性限度内成立。',
        conv: ['长度', '力'],
        calc: {
          inputs: [{ key: 'k', label: '劲度系数 k', unit: 'N/m' }, { key: 'x', label: '形变量 x', unit: 'm' }],
          outputs: [{ key: 'F', label: '弹力 F', unit: 'N' }],
          fn: i => ({ F: i.k * i.x })
        }
      },
      {
        name: '滑动摩擦力', expr: 'f = μN',
        symbols: [['f', '滑动摩擦力', 'N'], ['μ', '动摩擦因数', '—'], ['N', '正压力', 'N']],
        condition: '接触面粗糙且发生相对滑动；N 是垂直于接触面的压力，不一定等于重力。',
        conv: ['力'],
        calc: {
          inputs: [{ key: 'mu', label: '动摩擦因数 μ', unit: '—' }, { key: 'N', label: '正压力 N', unit: 'N' }],
          outputs: [{ key: 'f', label: '摩擦力 f', unit: 'N' }],
          fn: i => ({ f: i.mu * i.N })
        }
      },
      {
        name: '力的合成（正交分解）', expr: 'F = √(Fx² + Fy²)',
        symbols: [['F', '合力大小', 'N'], ['Fx', '水平分力', 'N'], ['Fy', '竖直分力', 'N']],
        condition: '两个分力互相垂直时使用。',
        conv: ['力'],
        calc: {
          inputs: [{ key: 'Fx', label: '水平分力 Fx', unit: 'N' }, { key: 'Fy', label: '竖直分力 Fy', unit: 'N' }],
          outputs: [{ key: 'F', label: '合力 F', unit: 'N' }],
          fn: i => ({ F: Math.sqrt(i.Fx * i.Fx + i.Fy * i.Fy) })
        }
      },
      {
        name: '斜面重力分力', expr: 'G₁ = mg·sinθ，G₂ = mg·cosθ',
        symbols: [['G₁', '沿斜面分力', 'N'], ['G₂', '垂直斜面分力', 'N'], ['m', '质量', 'kg'], ['θ', '斜面倾角', '°']],
        condition: 'θ 为斜面与水平面的夹角。',
        conv: ['质量', '力'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'theta', label: '倾角 θ', unit: '°' }, { key: 'g', label: '重力加速度 g', unit: 'm/s²' }],
          outputs: [{ key: 'G1', label: '沿斜面 G₁', unit: 'N' }, { key: 'G2', label: '垂直斜面 G₂', unit: 'N' }],
          fn: i => { const r = rad(i.theta); return { G1: i.m * i.g * Math.sin(r), G2: i.m * i.g * Math.cos(r) } }
        }
      }
    ]
  },
  {
    id: 'm3', name: '牛顿运动定律', intro: '第二定律、超重失重与第三定律。',
    formulas: [
      {
        name: '牛顿第二定律', expr: 'F合 = ma',
        symbols: [['F合', '合外力', 'N'], ['m', '质量', 'kg'], ['a', '加速度', 'm/s²']],
        condition: '加速度方向与合外力方向相同；F合 是所有外力的矢量和。',
        conv: ['质量', '力'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'a', label: '加速度 a', unit: 'm/s²' }],
          outputs: [{ key: 'F', label: '合外力 F合', unit: 'N' }],
          fn: i => ({ F: i.m * i.a })
        }
      },
      {
        name: '由力求加速度', expr: 'a = F合 / m',
        symbols: [['a', '加速度', 'm/s²'], ['F合', '合外力', 'N'], ['m', '质量', 'kg']],
        condition: '质量不能为 0。',
        conv: ['质量', '力'],
        calc: {
          inputs: [{ key: 'F', label: '合外力 F合', unit: 'N' }, { key: 'm', label: '质量 m', unit: 'kg' }],
          outputs: [{ key: 'a', label: '加速度 a', unit: 'm/s²' }],
          fn: i => ({ a: i.F / i.m })
        }
      },
      {
        name: '超重（加速上升 / 减速下降）', expr: 'N = m(g + a)',
        symbols: [['N', '支持力（视重）', 'N'], ['m', '质量', 'kg'], ['a', '加速度大小', 'm/s²'], ['g', '重力加速度', 'm/s²']],
        condition: '加速度方向向上时处于超重状态，N 大于 mg。',
        conv: ['质量', '力'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'a', label: '加速度 a', unit: 'm/s²' }, { key: 'g', label: '重力加速度 g', unit: 'm/s²' }],
          outputs: [{ key: 'N', label: '支持力 N', unit: 'N' }],
          fn: i => ({ N: i.m * (i.g + i.a) })
        }
      },
      {
        name: '失重（加速下降 / 减速上升）', expr: 'N = m(g − a)',
        symbols: [['N', '支持力（视重）', 'N'], ['m', '质量', 'kg'], ['a', '加速度大小', 'm/s²'], ['g', '重力加速度', 'm/s²']],
        condition: '加速度方向向下时处于失重状态；a = g 为完全失重。',
        conv: ['质量', '力'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'a', label: '加速度 a', unit: 'm/s²' }, { key: 'g', label: '重力加速度 g', unit: 'm/s²' }],
          outputs: [{ key: 'N', label: '支持力 N', unit: 'N' }],
          fn: i => ({ N: i.m * (i.g - i.a) })
        }
      },
      {
        name: '牛顿第三定律', expr: '作用力 = 反作用力',
        symbols: [['—', '大小相等、方向相反', '—'], ['—', '作用在两个不同物体上', '—']],
        condition: '作用力与反作用力不能相互平衡；平衡力作用在同一物体上，注意区分。',
        conv: [],
        calc: null
      }
    ]
  },
  {
    id: 'm4', name: '曲线运动', intro: '平抛运动与圆周运动规律。',
    formulas: [
      {
        name: '平抛：水平方向', expr: 'x = v₀t',
        symbols: [['x', '水平位移', 'm'], ['v₀', '水平初速度', 'm/s'], ['t', '运动时间', 's']],
        condition: '水平方向匀速直线运动。',
        conv: ['长度', '时间', '速度'],
        calc: {
          inputs: [{ key: 'v0', label: '水平初速度 v₀', unit: 'm/s' }, { key: 't', label: '时间 t', unit: 's' }],
          outputs: [{ key: 'x', label: '水平位移 x', unit: 'm' }],
          fn: i => ({ x: i.v0 * i.t })
        }
      },
      {
        name: '平抛：竖直方向', expr: 'y = ½gt²，v_y = gt',
        symbols: [['y', '竖直下落距离', 'm'], ['v_y', '竖直分速度', 'm/s'], ['t', '运动时间', 's'], ['g', '重力加速度', 'm/s²']],
        condition: '竖直方向自由落体。',
        conv: ['长度', '时间', '速度'],
        calc: {
          inputs: [{ key: 't', label: '时间 t', unit: 's' }, { key: 'g', label: '重力加速度 g', unit: 'm/s²' }],
          outputs: [{ key: 'y', label: '竖直距离 y', unit: 'm' }, { key: 'vy', label: '竖直速度 v_y', unit: 'm/s' }],
          fn: i => ({ y: 0.5 * i.g * i.t * i.t, vy: i.g * i.t })
        }
      },
      {
        name: '平抛：合速度', expr: 'v = √(v₀² + v_y²)，tanθ = v_y / v₀',
        symbols: [['v', '合速度', 'm/s'], ['v₀', '水平初速度', 'm/s'], ['v_y', '竖直分速度', 'm/s'], ['θ', '速度与水平方向夹角', '°']],
        condition: 'θ 为合速度方向与水平方向的夹角。',
        conv: ['速度'],
        calc: {
          inputs: [{ key: 'v0', label: '水平初速度 v₀', unit: 'm/s' }, { key: 'vy', label: '竖直速度 v_y', unit: 'm/s' }],
          outputs: [{ key: 'v', label: '合速度 v', unit: 'm/s' }, { key: 'tan', label: 'tanθ', unit: '—' }],
          fn: i => ({ v: Math.sqrt(i.v0 * i.v0 + i.vy * i.vy), tan: i.vy / i.v0 })
        }
      },
      {
        name: '圆周：线速度与角速度', expr: 'v = ωr',
        symbols: [['v', '线速度', 'm/s'], ['ω', '角速度', 'rad/s'], ['r', '圆周半径', 'm']],
        condition: '匀速圆周运动。',
        conv: ['长度', '速度'],
        calc: {
          inputs: [{ key: 'w', label: '角速度 ω', unit: 'rad/s' }, { key: 'r', label: '半径 r', unit: 'm' }],
          outputs: [{ key: 'v', label: '线速度 v', unit: 'm/s' }],
          fn: i => ({ v: i.w * i.r })
        }
      },
      {
        name: '向心加速度', expr: 'aₙ = v²/r = ω²r',
        symbols: [['aₙ', '向心加速度', 'm/s²'], ['v', '线速度', 'm/s'], ['r', '圆周半径', 'm']],
        condition: '方向指向圆心，只改变速度方向。',
        conv: ['长度', '速度'],
        calc: {
          inputs: [{ key: 'v', label: '线速度 v', unit: 'm/s' }, { key: 'r', label: '半径 r', unit: 'm' }],
          outputs: [{ key: 'an', label: '向心加速度 aₙ', unit: 'm/s²' }],
          fn: i => ({ an: i.v * i.v / i.r })
        }
      },
      {
        name: '向心力', expr: 'Fₙ = mv²/r = mω²r',
        symbols: [['Fₙ', '向心力', 'N'], ['m', '质量', 'kg'], ['v', '线速度', 'm/s'], ['r', '圆周半径', 'm']],
        condition: '向心力是效果力，由其他真实力（拉力、摩擦力、引力等）提供。',
        conv: ['质量', '长度', '速度', '力'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'v', label: '线速度 v', unit: 'm/s' }, { key: 'r', label: '半径 r', unit: 'm' }],
          outputs: [{ key: 'Fn', label: '向心力 Fₙ', unit: 'N' }],
          fn: i => ({ Fn: i.m * i.v * i.v / i.r })
        }
      }
    ]
  },
  {
    id: 'm5', name: '万有引力与航天', intro: '天体引力、环绕速度与周期。',
    formulas: [
      {
        name: '万有引力定律', expr: 'F = GMm / r²',
        symbols: [['F', '万有引力', 'N'], ['G', '引力常量', 'N·m²/kg²'], ['M', '中心天体质量', 'kg'], ['m', '环绕天体质量', 'kg'], ['r', '两天体质心距离', 'm']],
        condition: '可视为质点的两个球体；r 取球心间距。',
        conv: ['质量', '长度', '力'],
        calc: {
          inputs: [{ key: 'G', label: '引力常量 G', unit: 'N·m²/kg²' }, { key: 'M', label: '中心天体 M', unit: 'kg' }, { key: 'm', label: '环绕天体 m', unit: 'kg' }, { key: 'r', label: '距离 r', unit: 'm' }],
          outputs: [{ key: 'F', label: '引力 F', unit: 'N' }],
          fn: i => ({ F: i.G * i.M * i.m / (i.r * i.r) })
        }
      },
      {
        name: '星球表面重力（黄金代换）', expr: 'g = GM / R²',
        symbols: [['g', '表面重力加速度', 'm/s²'], ['G', '引力常量', 'N·m²/kg²'], ['M', '星球质量', 'kg'], ['R', '星球半径', 'm']],
        condition: '忽略星球自转影响时，表面重力近似等于万有引力。',
        conv: ['质量', '长度'],
        calc: {
          inputs: [{ key: 'G', label: '引力常量 G', unit: 'N·m²/kg²' }, { key: 'M', label: '星球质量 M', unit: 'kg' }, { key: 'R', label: '星球半径 R', unit: 'm' }],
          outputs: [{ key: 'g', label: '重力加速度 g', unit: 'm/s²' }],
          fn: i => ({ g: i.G * i.M / (i.R * i.R) })
        }
      },
      {
        name: '环绕速度', expr: 'v = √(GM / r)',
        symbols: [['v', '环绕线速度', 'm/s'], ['G', '引力常量', 'N·m²/kg²'], ['M', '中心天体质量', 'kg'], ['r', '轨道半径', 'm']],
        condition: '万有引力提供向心力的圆轨道。',
        conv: ['长度', '速度'],
        calc: {
          inputs: [{ key: 'G', label: '引力常量 G', unit: 'N·m²/kg²' }, { key: 'M', label: '中心天体 M', unit: 'kg' }, { key: 'r', label: '轨道半径 r', unit: 'm' }],
          outputs: [{ key: 'v', label: '环绕速度 v', unit: 'm/s' }],
          fn: i => ({ v: Math.sqrt(i.G * i.M / i.r) })
        }
      },
      {
        name: '环绕周期', expr: 'T = 2π√(r³ / GM)',
        symbols: [['T', '环绕周期', 's'], ['r', '轨道半径', 'm'], ['G', '引力常量', 'N·m²/kg²'], ['M', '中心天体质量', 'kg']],
        condition: '圆轨道；周期单位为秒。',
        conv: ['长度', '时间'],
        calc: {
          inputs: [{ key: 'G', label: '引力常量 G', unit: 'N·m²/kg²' }, { key: 'M', label: '中心天体 M', unit: 'kg' }, { key: 'r', label: '轨道半径 r', unit: 'm' }],
          outputs: [{ key: 'T', label: '周期 T', unit: 's' }],
          fn: i => ({ T: 2 * Math.PI * Math.sqrt(i.r * i.r * i.r / (i.G * i.M)) })
        }
      },
      {
        name: '第一宇宙速度', expr: 'v₁ = √(gR)',
        symbols: [['v₁', '第一宇宙速度', 'm/s'], ['g', '星球表面重力加速度', 'm/s²'], ['R', '星球半径', 'm']],
        condition: '近地环绕的最小发射速度；地球表面约 7.9 km/s。',
        conv: ['长度', '速度'],
        calc: {
          inputs: [{ key: 'g', label: '重力加速度 g', unit: 'm/s²' }, { key: 'R', label: '星球半径 R', unit: 'm' }],
          outputs: [{ key: 'v1', label: '第一宇宙速度 v₁', unit: 'm/s' }],
          fn: i => ({ v1: Math.sqrt(i.g * i.R) })
        }
      }
    ]
  },
  {
    id: 'm6', name: '功和能', intro: '功、功率、动能、势能与动能定理。',
    formulas: [
      {
        name: '功', expr: 'W = Fs·cosθ',
        symbols: [['W', '功', 'J'], ['F', '力', 'N'], ['s', '位移', 'm'], ['θ', '力与位移夹角', '°']],
        condition: 'θ 为 F 与 s 方向的夹角；cosθ 为负时做负功。',
        conv: ['力', '长度', '能量'],
        calc: {
          inputs: [{ key: 'F', label: '力 F', unit: 'N' }, { key: 's', label: '位移 s', unit: 'm' }, { key: 'theta', label: '夹角 θ', unit: '°' }],
          outputs: [{ key: 'W', label: '功 W', unit: 'J' }],
          fn: i => ({ W: i.F * i.s * Math.cos(rad(i.theta)) })
        }
      },
      {
        name: '功率', expr: 'P = W/t = Fv（匀速）',
        symbols: [['P', '功率', 'W'], ['F', '力', 'N'], ['v', '速度', 'm/s'], ['W', '功', 'J'], ['t', '时间', 's']],
        condition: 'P = Fv 适用于力与速度方向一致的匀速过程。',
        conv: ['力', '速度', '功率'],
        calc: {
          inputs: [{ key: 'F', label: '力 F', unit: 'N' }, { key: 'v', label: '速度 v', unit: 'm/s' }],
          outputs: [{ key: 'P', label: '功率 P', unit: 'W' }],
          fn: i => ({ P: i.F * i.v })
        }
      },
      {
        name: '动能', expr: 'Eₖ = ½mv²',
        symbols: [['Eₖ', '动能', 'J'], ['m', '质量', 'kg'], ['v', '速度', 'm/s']],
        condition: '动能是标量，恒为非负。',
        conv: ['质量', '速度', '能量'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'v', label: '速度 v', unit: 'm/s' }],
          outputs: [{ key: 'Ek', label: '动能 Eₖ', unit: 'J' }],
          fn: i => ({ Ek: 0.5 * i.m * i.v * i.v })
        }
      },
      {
        name: '重力势能', expr: 'Eₚ = mgh',
        symbols: [['Eₚ', '重力势能', 'J'], ['m', '质量', 'kg'], ['g', '重力加速度', 'm/s²'], ['h', '相对参考面高度', 'm']],
        condition: '势能大小与参考平面选取有关；h 在参考面上方为正。',
        conv: ['质量', '长度', '能量'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'h', label: '高度 h', unit: 'm' }, { key: 'g', label: '重力加速度 g', unit: 'm/s²' }],
          outputs: [{ key: 'Ep', label: '势能 Eₚ', unit: 'J' }],
          fn: i => ({ Ep: i.m * i.g * i.h })
        }
      },
      {
        name: '动能定理', expr: 'W合 = ½mv₂² − ½mv₁²',
        symbols: [['W合', '合外力做的功', 'J'], ['m', '质量', 'kg'], ['v₁', '初速度', 'm/s'], ['v₂', '末速度', 'm/s']],
        condition: '合外力做功等于动能变化量；可用于求变力做功。',
        conv: ['质量', '速度', '能量'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'v1', label: '初速度 v₁', unit: 'm/s' }, { key: 'v2', label: '末速度 v₂', unit: 'm/s' }],
          outputs: [{ key: 'W', label: '合功 W合', unit: 'J' }],
          fn: i => ({ W: 0.5 * i.m * (i.v2 * i.v2 - i.v1 * i.v1) })
        }
      },
      {
        name: '机械能守恒', expr: '½mv₁² + mgh₁ = ½mv₂² + mgh₂',
        symbols: [['—', '动能与重力势能相互转化', '—'], ['—', '守恒条件：只有重力或弹力做功', '—']],
        condition: '存在摩擦力、空气阻力或外力做功时，机械能不守恒。',
        conv: ['质量', '长度', '能量'],
        calc: null
      }
    ]
  },
  {
    id: 'm7', name: '动量', intro: '动量、冲量、动量定理与碰撞共速。',
    formulas: [
      {
        name: '动量', expr: 'p = mv',
        symbols: [['p', '动量', 'kg·m/s'], ['m', '质量', 'kg'], ['v', '速度', 'm/s']],
        condition: '动量方向与速度方向相同，是矢量。',
        conv: ['质量', '速度', '动量/冲量'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'v', label: '速度 v', unit: 'm/s' }],
          outputs: [{ key: 'p', label: '动量 p', unit: 'kg·m/s' }],
          fn: i => ({ p: i.m * i.v })
        }
      },
      {
        name: '冲量', expr: 'I = Ft',
        symbols: [['I', '冲量', 'N·s'], ['F', '力', 'N'], ['t', '作用时间', 's']],
        condition: '冲量方向与力的方向相同。',
        conv: ['力', '时间', '动量/冲量'],
        calc: {
          inputs: [{ key: 'F', label: '力 F', unit: 'N' }, { key: 't', label: '时间 t', unit: 's' }],
          outputs: [{ key: 'I', label: '冲量 I', unit: 'N·s' }],
          fn: i => ({ I: i.F * i.t })
        }
      },
      {
        name: '动量定理', expr: 'Ft = mv′ − mv',
        symbols: [['Ft', '合外力冲量', 'N·s'], ['m', '质量', 'kg'], ['v', '初速度', 'm/s'], ["v′", '末速度', 'm/s']],
        condition: '结果为动量变化量；先规定正方向，速度带正负号代入。',
        conv: ['质量', '速度', '动量/冲量'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'v', label: '初速度 v', unit: 'm/s' }, { key: 'vp', label: '末速度 v′', unit: 'm/s' }],
          outputs: [{ key: 'dp', label: '动量变化 Δp', unit: 'kg·m/s' }],
          fn: i => ({ dp: i.m * (i.vp - i.v) })
        }
      },
      {
        name: '动量守恒定律', expr: 'm₁v₁ + m₂v₂ = m₁v₁′ + m₂v₂′',
        symbols: [['—', '系统总动量保持不变', '—'], ['—', '条件：不受外力或合外力为零', '—']],
        condition: '碰撞、爆炸、反冲过程中常用；注意各速度相对同一参考系，并先定正方向。',
        conv: ['质量', '速度'],
        calc: null
      },
      {
        name: '完全非弹性碰撞共速', expr: 'v共 = (m₁v₁ + m₂v₂) / (m₁ + m₂)',
        symbols: [['v共', '碰后共同速度', 'm/s'], ['m₁、m₂', '两物体质量', 'kg'], ['v₁、v₂', '碰前速度', 'm/s']],
        condition: '碰后两物体粘在一起、以共同速度运动；速度需带正负号。',
        conv: ['质量', '速度'],
        calc: {
          inputs: [{ key: 'm1', label: '质量 m₁', unit: 'kg' }, { key: 'v1', label: '速度 v₁', unit: 'm/s' }, { key: 'm2', label: '质量 m₂', unit: 'kg' }, { key: 'v2', label: '速度 v₂', unit: 'm/s' }],
          outputs: [{ key: 'vc', label: '共同速度 v共', unit: 'm/s' }],
          fn: i => ({ vc: (i.m1 * i.v1 + i.m2 * i.v2) / (i.m1 + i.m2) })
        }
      }
    ]
  },
  {
    id: 'm8', name: '静电场', intro: '库仑力、场强、电势差、电场力做功与电容。',
    formulas: [
      {
        name: '库仑定律', expr: 'F = k q₁q₂ / r²',
        symbols: [['F', '库仑力', 'N'], ['q₁、q₂', '两点电荷电荷量', 'C'], ['r', '点电荷间距', 'm'], ['k', '静电力常量', 'N·m²/C²']],
        condition: '真空中点电荷；同种电荷相斥、异种电荷相吸。',
        conv: ['电荷量', '长度'],
        calc: {
          inputs: [{ key: 'q1', label: '电荷量 q₁', unit: 'C' }, { key: 'q2', label: '电荷量 q₂', unit: 'C' }, { key: 'r', label: '间距 r', unit: 'm' }],
          outputs: [{ key: 'F', label: '库仑力 F', unit: 'N' }],
          fn: i => ({ F: 9.0e9 * i.q1 * i.q2 / (i.r * i.r) })
        }
      },
      {
        name: '电场强度（定义式）', expr: 'E = F / q',
        symbols: [['E', '电场强度', 'N/C'], ['F', '电场力', 'N'], ['q', '试探电荷电荷量', 'C']],
        condition: '场强由电场本身决定，与试探电荷是否存在无关。',
        conv: ['力', '电荷量'],
        calc: {
          inputs: [{ key: 'F', label: '电场力 F', unit: 'N' }, { key: 'q', label: '电荷量 q', unit: 'C' }],
          outputs: [{ key: 'E', label: '场强 E', unit: 'N/C' }],
          fn: i => ({ E: i.F / i.q })
        }
      },
      {
        name: '点电荷场强', expr: 'E = kQ / r²',
        symbols: [['E', '电场强度', 'N/C'], ['Q', '场源电荷电荷量', 'C'], ['r', '到场源距离', 'm']],
        condition: '真空中点电荷产生的电场。',
        conv: ['电荷量', '长度'],
        calc: {
          inputs: [{ key: 'Q', label: '电荷量 Q', unit: 'C' }, { key: 'r', label: '距离 r', unit: 'm' }],
          outputs: [{ key: 'E', label: '场强 E', unit: 'N/C' }],
          fn: i => ({ E: 9.0e9 * i.Q / (i.r * i.r) })
        }
      },
      {
        name: '匀强电场电势差', expr: 'U = Ed',
        symbols: [['U', '电势差', 'V'], ['E', '电场强度', 'N/C'], ['d', '沿场强方向距离', 'm']],
        condition: '仅适用于匀强电场；d 必须沿电场方向。',
        conv: ['长度'],
        calc: {
          inputs: [{ key: 'E', label: '场强 E', unit: 'N/C' }, { key: 'd', label: '距离 d', unit: 'm' }],
          outputs: [{ key: 'U', label: '电势差 U', unit: 'V' }],
          fn: i => ({ U: i.E * i.d })
        }
      },
      {
        name: '电场力做功', expr: 'W = qU',
        symbols: [['W', '电场力做功', 'J'], ['q', '电荷量', 'C'], ['U', '电势差', 'V']],
        condition: '与路径无关，只由初末位置电势差决定。',
        conv: ['电荷量', '电压', '能量'],
        calc: {
          inputs: [{ key: 'q', label: '电荷量 q', unit: 'C' }, { key: 'U', label: '电势差 U', unit: 'V' }],
          outputs: [{ key: 'W', label: '做功 W', unit: 'J' }],
          fn: i => ({ W: i.q * i.U })
        }
      },
      {
        name: '电容定义', expr: 'C = Q / U',
        symbols: [['C', '电容', 'F'], ['Q', '极板带电荷量', 'C'], ['U', '极板间电压', 'V']],
        condition: '电容由电容器本身结构决定，与 Q、U 无关。',
        conv: ['电荷量', '电压', '电容'],
        calc: {
          inputs: [{ key: 'Q', label: '电荷量 Q', unit: 'C' }, { key: 'U', label: '电压 U', unit: 'V' }],
          outputs: [{ key: 'C', label: '电容 C', unit: 'F' }],
          fn: i => ({ C: i.Q / i.U })
        }
      },
      {
        name: '平行板电容器', expr: 'C = εS / (4πkd)',
        symbols: [['ε', '介电常数', '—'], ['S', '极板正对面积', 'm²'], ['d', '极板间距', 'm'], ['k', '静电力常量', 'N·m²/C²']],
        condition: '高中阶段只作定性分析：S 越大、d 越小、介质介电常数越大，电容越大。',
        conv: ['长度'],
        calc: null
      }
    ]
  },
  {
    id: 'm9', name: '恒定电流', intro: '电流、欧姆定律、电阻定律、电功电热与串并联。',
    formulas: [
      {
        name: '电流定义', expr: 'I = q / t',
        symbols: [['I', '电流', 'A'], ['q', '通过横截面电荷量', 'C'], ['t', '时间', 's']],
        condition: '正电荷定向移动方向为电流方向。',
        conv: ['电荷量', '时间', '电流'],
        calc: {
          inputs: [{ key: 'q', label: '电荷量 q', unit: 'C' }, { key: 't', label: '时间 t', unit: 's' }],
          outputs: [{ key: 'I', label: '电流 I', unit: 'A' }],
          fn: i => ({ I: i.q / i.t })
        }
      },
      {
        name: '欧姆定律', expr: 'I = U / R',
        symbols: [['I', '电流', 'A'], ['U', '电压', 'V'], ['R', '电阻', 'Ω']],
        condition: '纯电阻电路；同一导体、同一时刻的 U、I、R。',
        conv: ['电压', '电阻', '电流'],
        calc: {
          inputs: [{ key: 'U', label: '电压 U', unit: 'V' }, { key: 'R', label: '电阻 R', unit: 'Ω' }],
          outputs: [{ key: 'I', label: '电流 I', unit: 'A' }],
          fn: i => ({ I: i.U / i.R })
        }
      },
      {
        name: '电阻定律', expr: 'R = ρL / S',
        symbols: [['R', '电阻', 'Ω'], ['ρ', '电阻率', 'Ω·m'], ['L', '导体长度', 'm'], ['S', '横截面积', 'm²']],
        condition: '温度一定时；电阻率由材料和温度决定。',
        conv: ['长度', '电阻'],
        calc: {
          inputs: [{ key: 'rho', label: '电阻率 ρ', unit: 'Ω·m' }, { key: 'L', label: '长度 L', unit: 'm' }, { key: 'S', label: '截面积 S', unit: 'm²' }],
          outputs: [{ key: 'R', label: '电阻 R', unit: 'Ω' }],
          fn: i => ({ R: i.rho * i.L / i.S })
        }
      },
      {
        name: '电功', expr: 'W = UIt',
        symbols: [['W', '电功', 'J'], ['U', '电压', 'V'], ['I', '电流', 'A'], ['t', '时间', 's']],
        condition: '电流做的功等于消耗的电能。',
        conv: ['电压', '电流', '时间', '能量'],
        calc: {
          inputs: [{ key: 'U', label: '电压 U', unit: 'V' }, { key: 'I', label: '电流 I', unit: 'A' }, { key: 't', label: '时间 t', unit: 's' }],
          outputs: [{ key: 'W', label: '电功 W', unit: 'J' }],
          fn: i => ({ W: i.U * i.I * i.t })
        }
      },
      {
        name: '电功率', expr: 'P = UI',
        symbols: [['P', '电功率', 'W'], ['U', '电压', 'V'], ['I', '电流', 'A']],
        condition: '纯电阻电路也可用 P=I²R=U²/R。',
        conv: ['电压', '电流', '功率'],
        calc: {
          inputs: [{ key: 'U', label: '电压 U', unit: 'V' }, { key: 'I', label: '电流 I', unit: 'A' }],
          outputs: [{ key: 'P', label: '功率 P', unit: 'W' }],
          fn: i => ({ P: i.U * i.I })
        }
      },
      {
        name: '焦耳定律', expr: 'Q = I²Rt',
        symbols: [['Q', '电热', 'J'], ['I', '电流', 'A'], ['R', '电阻', 'Ω'], ['t', '时间', 's']],
        condition: '电流通过导体产生的热量；纯电阻电路中 Q=W。',
        conv: ['电流', '电阻', '时间', '能量'],
        calc: {
          inputs: [{ key: 'I', label: '电流 I', unit: 'A' }, { key: 'R', label: '电阻 R', unit: 'Ω' }, { key: 't', label: '时间 t', unit: 's' }],
          outputs: [{ key: 'Q', label: '电热 Q', unit: 'J' }],
          fn: i => ({ Q: i.I * i.I * i.R * i.t })
        }
      },
      {
        name: '串联电阻', expr: 'R = R₁ + R₂',
        symbols: [['R', '总电阻', 'Ω'], ['R₁、R₂', '各串联电阻', 'Ω']],
        condition: '串联总电阻等于各电阻之和。',
        conv: ['电阻'],
        calc: {
          inputs: [{ key: 'R1', label: '电阻 R₁', unit: 'Ω' }, { key: 'R2', label: '电阻 R₂', unit: 'Ω' }],
          outputs: [{ key: 'R', label: '总电阻 R', unit: 'Ω' }],
          fn: i => ({ R: i.R1 + i.R2 })
        }
      },
      {
        name: '并联电阻', expr: 'R = R₁R₂ / (R₁ + R₂)',
        symbols: [['R', '总电阻', 'Ω'], ['R₁、R₂', '各并联电阻', 'Ω']],
        condition: '两个电阻并联；总电阻小于任一支路电阻。',
        conv: ['电阻'],
        calc: {
          inputs: [{ key: 'R1', label: '电阻 R₁', unit: 'Ω' }, { key: 'R2', label: '电阻 R₂', unit: 'Ω' }],
          outputs: [{ key: 'R', label: '总电阻 R', unit: 'Ω' }],
          fn: i => ({ R: i.R1 * i.R2 / (i.R1 + i.R2) })
        }
      }
    ]
  },
  {
    id: 'm10', name: '磁场', intro: '磁感应强度、安培力、洛伦兹力与带电粒子圆周运动。',
    formulas: [
      {
        name: '磁感应强度', expr: 'B = F / (IL)',
        symbols: [['B', '磁感应强度', 'T'], ['F', '安培力', 'N'], ['I', '电流', 'A'], ['L', '导线长度', 'm']],
        condition: '通电导线与磁场垂直；B 由磁场本身决定。',
        conv: ['力', '电流', '长度', '磁感应强度'],
        calc: {
          inputs: [{ key: 'F', label: '安培力 F', unit: 'N' }, { key: 'I', label: '电流 I', unit: 'A' }, { key: 'L', label: '长度 L', unit: 'm' }],
          outputs: [{ key: 'B', label: '磁感应强度 B', unit: 'T' }],
          fn: i => ({ B: i.F / (i.I * i.L) })
        }
      },
      {
        name: '安培力', expr: 'F = BIL',
        symbols: [['F', '安培力', 'N'], ['B', '磁感应强度', 'T'], ['I', '电流', 'A'], ['L', '导线长度', 'm']],
        condition: '电流方向与磁场垂直；平行时安培力为零。',
        conv: ['磁感应强度', '电流', '长度', '力'],
        calc: {
          inputs: [{ key: 'B', label: '磁感应强度 B', unit: 'T' }, { key: 'I', label: '电流 I', unit: 'A' }, { key: 'L', label: '长度 L', unit: 'm' }],
          outputs: [{ key: 'F', label: '安培力 F', unit: 'N' }],
          fn: i => ({ F: i.B * i.I * i.L })
        }
      },
      {
        name: '洛伦兹力', expr: 'f = qvB',
        symbols: [['f', '洛伦兹力', 'N'], ['q', '电荷量', 'C'], ['v', '速度', 'm/s'], ['B', '磁感应强度', 'T']],
        condition: '速度方向与磁场垂直；洛伦兹力始终与速度垂直，不做功。',
        conv: ['电荷量', '速度', '磁感应强度', '力'],
        calc: {
          inputs: [{ key: 'q', label: '电荷量 q', unit: 'C' }, { key: 'v', label: '速度 v', unit: 'm/s' }, { key: 'B', label: '磁感应强度 B', unit: 'T' }],
          outputs: [{ key: 'f', label: '洛伦兹力 f', unit: 'N' }],
          fn: i => ({ f: i.q * i.v * i.B })
        }
      },
      {
        name: '磁通量', expr: 'Φ = BS',
        symbols: [['Φ', '磁通量', 'Wb'], ['B', '磁感应强度', 'T'], ['S', '垂直磁场面积', 'm²']],
        condition: '平面与磁场垂直；不垂直时取垂直投影面积。',
        conv: ['磁感应强度', '磁通量'],
        calc: {
          inputs: [{ key: 'B', label: '磁感应强度 B', unit: 'T' }, { key: 'S', label: '面积 S', unit: 'm²' }],
          outputs: [{ key: 'Phi', label: '磁通量 Φ', unit: 'Wb' }],
          fn: i => ({ Phi: i.B * i.S })
        }
      },
      {
        name: '圆周运动轨道半径', expr: 'r = mv / (qB)',
        symbols: [['r', '轨道半径', 'm'], ['m', '粒子质量', 'kg'], ['v', '速度', 'm/s'], ['q', '电荷量', 'C'], ['B', '磁感应强度', 'T']],
        condition: '粒子垂直进入匀强磁场，做匀速圆周运动，洛伦兹力提供向心力。',
        conv: ['质量', '速度', '电荷量', '磁感应强度', '长度'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'v', label: '速度 v', unit: 'm/s' }, { key: 'q', label: '电荷量 q', unit: 'C' }, { key: 'B', label: '磁感应强度 B', unit: 'T' }],
          outputs: [{ key: 'r', label: '轨道半径 r', unit: 'm' }],
          fn: i => ({ r: i.m * i.v / (i.q * i.B) })
        }
      },
      {
        name: '圆周运动周期', expr: 'T = 2πm / (qB)',
        symbols: [['T', '周期', 's'], ['m', '粒子质量', 'kg'], ['q', '电荷量', 'C'], ['B', '磁感应强度', 'T']],
        condition: '周期与粒子速度、轨道半径无关。',
        conv: ['质量', '电荷量', '磁感应强度', '时间'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'q', label: '电荷量 q', unit: 'C' }, { key: 'B', label: '磁感应强度 B', unit: 'T' }],
          outputs: [{ key: 'T', label: '周期 T', unit: 's' }],
          fn: i => ({ T: 2 * Math.PI * i.m / (i.q * i.B) })
        }
      }
    ]
  },
  {
    id: 'm11', name: '电磁感应', intro: '感应电动势、切割磁感线与楞次定律。',
    formulas: [
      {
        name: '法拉第电磁感应定律', expr: 'E = n · ΔΦ / Δt',
        symbols: [['E', '感应电动势', 'V'], ['n', '线圈匝数', '—'], ['ΔΦ', '磁通量变化量', 'Wb'], ['Δt', '变化时间', 's']],
        condition: '磁通量发生变化时产生感应电动势。',
        conv: ['磁通量', '时间', '电压'],
        calc: {
          inputs: [{ key: 'n', label: '匝数 n', unit: '—' }, { key: 'dPhi', label: '磁通量变化 ΔΦ', unit: 'Wb' }, { key: 'dt', label: '时间 Δt', unit: 's' }],
          outputs: [{ key: 'E', label: '电动势 E', unit: 'V' }],
          fn: i => ({ E: i.n * i.dPhi / i.dt })
        }
      },
      {
        name: '导体切割磁感线', expr: 'E = BLv',
        symbols: [['E', '感应电动势', 'V'], ['B', '磁感应强度', 'T'], ['L', '有效切割长度', 'm'], ['v', '切割速度', 'm/s']],
        condition: 'B、L、v 三者两两垂直；不垂直时取有效分量。',
        conv: ['磁感应强度', '长度', '速度', '电压'],
        calc: {
          inputs: [{ key: 'B', label: '磁感应强度 B', unit: 'T' }, { key: 'L', label: '长度 L', unit: 'm' }, { key: 'v', label: '速度 v', unit: 'm/s' }],
          outputs: [{ key: 'E', label: '电动势 E', unit: 'V' }],
          fn: i => ({ E: i.B * i.L * i.v })
        }
      },
      {
        name: '楞次定律', expr: '感应电流方向：阻碍磁通量变化',
        symbols: [['—', '感应电流磁场', '—'], ['—', '阻碍引起感应电流的磁通量变化', '—']],
        condition: '“增反减同”；用于判断感应电流、感应安培力方向。',
        conv: [],
        calc: null
      },
      {
        name: '自感电动势', expr: 'E自 = L · ΔI / Δt',
        symbols: [['E自', '自感电动势', 'V'], ['L', '自感系数', 'H'], ['ΔI', '电流变化量', 'A'], ['Δt', '变化时间', 's']],
        condition: '线圈自身电流变化时产生自感；自感由线圈本身决定。',
        conv: ['电流', '时间'],
        calc: null
      }
    ]
  },
  {
    id: 'm12', name: '交变电流', intro: '有效值、理想变压器与周期频率。',
    formulas: [
      {
        name: '正弦交流电有效值', expr: 'U = Um / √2（I、E 同理）',
        symbols: [['U', '有效值', 'V'], ['Um', '最大值', 'V']],
        condition: '仅正弦式交变电流；电表读数、用电器额定值均指有效值。',
        conv: ['电压'],
        calc: {
          inputs: [{ key: 'Um', label: '最大值 Um', unit: 'V' }],
          outputs: [{ key: 'U', label: '有效值 U', unit: 'V' }],
          fn: i => ({ U: i.Um / Math.SQRT2 })
        }
      },
      {
        name: '理想变压器电压比', expr: 'U₁ / U₂ = n₁ / n₂',
        symbols: [['U₁、U₂', '原、副线圈电压', 'V'], ['n₁、n₂', '原、副线圈匝数', '—']],
        condition: '理想变压器；只能改变交流电压，不改变频率。',
        conv: ['电压'],
        calc: {
          inputs: [{ key: 'U1', label: '原线圈电压 U₁', unit: 'V' }, { key: 'n1', label: '原线圈匝数 n₁', unit: '—' }, { key: 'n2', label: '副线圈匝数 n₂', unit: '—' }],
          outputs: [{ key: 'U2', label: '副线圈电压 U₂', unit: 'V' }],
          fn: i => ({ U2: i.U1 * i.n2 / i.n1 })
        }
      },
      {
        name: '理想变压器功率关系', expr: 'P₁ = P₂',
        symbols: [['P₁', '原线圈输入功率', 'W'], ['P₂', '副线圈输出功率', 'W']],
        condition: '理想变压器无能量损耗；输入功率由输出功率决定。',
        conv: ['功率'],
        calc: null
      },
      {
        name: '周期与频率', expr: 'T = 1 / f',
        symbols: [['T', '周期', 's'], ['f', '频率', 'Hz']],
        condition: '我国市电频率 50 Hz，周期 0.02 s。',
        conv: ['时间', '频率'],
        calc: {
          inputs: [{ key: 'f', label: '频率 f', unit: 'Hz' }],
          outputs: [{ key: 'T', label: '周期 T', unit: 's' }],
          fn: i => ({ T: 1 / i.f })
        }
      }
    ]
  },
  {
    id: 'm13', name: '机械振动', intro: '简谐运动回复力、弹簧振子与单摆周期。',
    formulas: [
      {
        name: '简谐运动回复力', expr: 'F = -kx',
        symbols: [['F', '回复力', 'N'], ['k', '劲度系数', 'N/m'], ['x', '偏离平衡位置位移', 'm']],
        condition: '负号表示回复力方向与位移方向相反，始终指向平衡位置。',
        conv: ['力', '长度'],
        calc: {
          inputs: [{ key: 'k', label: '劲度系数 k', unit: 'N/m' }, { key: 'x', label: '位移 x', unit: 'm' }],
          outputs: [{ key: 'F', label: '回复力大小 |F|', unit: 'N' }],
          fn: i => ({ F: i.k * i.x })
        }
      },
      {
        name: '弹簧振子周期', expr: 'T = 2π√(m/k)',
        symbols: [['T', '周期', 's'], ['m', '振子质量', 'kg'], ['k', '劲度系数', 'N/m']],
        condition: '水平弹簧振子；周期由振子和弹簧本身决定，与振幅无关。',
        conv: ['质量', '时间'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'k', label: '劲度系数 k', unit: 'N/m' }],
          outputs: [{ key: 'T', label: '周期 T', unit: 's' }],
          fn: i => ({ T: 2 * Math.PI * Math.sqrt(i.m / i.k) })
        }
      },
      {
        name: '单摆周期', expr: 'T = 2π√(L/g)',
        symbols: [['T', '周期', 's'], ['L', '摆长', 'm'], ['g', '重力加速度', 'm/s²']],
        condition: '摆角很小（一般小于 5°）；g 取当地重力加速度。',
        conv: ['长度', '时间'],
        calc: {
          inputs: [{ key: 'L', label: '摆长 L', unit: 'm' }, { key: 'g', label: '重力加速度 g', unit: 'm/s²' }],
          outputs: [{ key: 'T', label: '周期 T', unit: 's' }],
          fn: i => ({ T: 2 * Math.PI * Math.sqrt(i.L / i.g) })
        }
      }
    ]
  },
  {
    id: 'm14', name: '机械波', intro: '波长、频率与波速的关系。',
    formulas: [
      {
        name: '波速公式', expr: 'v = λf',
        symbols: [['v', '波速', 'm/s'], ['λ', '波长', 'm'], ['f', '频率', 'Hz']],
        condition: '波速由介质决定；频率由波源决定。',
        conv: ['速度', '频率'],
        calc: {
          inputs: [{ key: 'lambda', label: '波长 λ', unit: 'm' }, { key: 'f', label: '频率 f', unit: 'Hz' }],
          outputs: [{ key: 'v', label: '波速 v', unit: 'm/s' }],
          fn: i => ({ v: i.lambda * i.f })
        }
      },
      {
        name: '波长与周期', expr: 'λ = vT',
        symbols: [['λ', '波长', 'm'], ['v', '波速', 'm/s'], ['T', '周期', 's']],
        condition: '一个周期内波传播的距离等于一个波长。',
        conv: ['速度', '时间'],
        calc: {
          inputs: [{ key: 'v', label: '波速 v', unit: 'm/s' }, { key: 'T', label: '周期 T', unit: 's' }],
          outputs: [{ key: 'lambda', label: '波长 λ', unit: 'm' }],
          fn: i => ({ lambda: i.v * i.T })
        }
      },
      {
        name: '波的图像', expr: '相邻同相质点间距 = 一个波长',
        symbols: [['—', '某一时刻各质点位移', '—'], ['—', '横波图像反映位移随位置分布', '—']],
        condition: '振动方向与传播方向常用“上下坡法”判断；注意区分波形图与振动图像。',
        conv: [],
        calc: null
      }
    ]
  },
  {
    id: 'm15', name: '光', intro: '折射定律、全反射临界角、光速与干涉条纹间距。',
    formulas: [
      {
        name: '折射定律', expr: 'n = sin i / sin r',
        symbols: [['n', '介质折射率', '—'], ['i', '入射角', '°'], ['r', '折射角', '°']],
        condition: '光由真空（空气）射入介质；两角均相对于法线。',
        conv: [],
        calc: {
          inputs: [{ key: 'i', label: '入射角 i', unit: '°' }, { key: 'r', label: '折射角 r', unit: '°' }],
          outputs: [{ key: 'n', label: '折射率 n', unit: '—' }],
          fn: i => ({ n: Math.sin(rad(i.i)) / Math.sin(rad(i.r)) })
        }
      },
      {
        name: '折射率与光速', expr: 'n = c / v',
        symbols: [['n', '折射率', '—'], ['c', '真空光速', 'm/s'], ['v', '介质中光速', 'm/s']],
        condition: '介质中光速小于真空光速；v = c/n。',
        conv: ['速度'],
        calc: {
          inputs: [{ key: 'v', label: '介质光速 v', unit: 'm/s' }],
          outputs: [{ key: 'n', label: '折射率 n', unit: '—' }],
          fn: i => ({ n: 3.0e8 / i.v })
        }
      },
      {
        name: '全反射临界角', expr: 'sin C = 1 / n',
        symbols: [['C', '临界角', '°'], ['n', '介质折射率', '—']],
        condition: '光由介质射向真空（空气）；入射角大于临界角时发生全反射。',
        conv: [],
        calc: {
          inputs: [{ key: 'n', label: '折射率 n', unit: '—' }],
          outputs: [{ key: 'C', label: '临界角 C', unit: '°' }],
          fn: i => ({ C: 180 / Math.PI * Math.asin(1 / i.n) })
        }
      },
      {
        name: '双缝干涉条纹间距', expr: 'Δx = Lλ / d',
        symbols: [['Δx', '相邻亮（暗）纹间距', 'm'], ['L', '屏到双缝距离', 'm'], ['λ', '光波长', 'm'], ['d', '双缝间距', 'm']],
        condition: '同一束单色光通过双缝；波长越长、屏距越大，条纹越宽。',
        conv: ['长度'],
        calc: {
          inputs: [{ key: 'L', label: '屏距 L', unit: 'm' }, { key: 'lambda', label: '波长 λ', unit: 'm' }, { key: 'd', label: '缝间距 d', unit: 'm' }],
          outputs: [{ key: 'dx', label: '条纹间距 Δx', unit: 'm' }],
          fn: i => ({ dx: i.L * i.lambda / i.d })
        }
      }
    ]
  },
  {
    id: 'm16', name: '热学', intro: '分子数估算、气体实验定律与热力学第一定律。',
    formulas: [
      {
        name: '分子个数估算', expr: 'N = n · N_A',
        symbols: [['N', '分子个数', '个'], ['n', '物质的量', 'mol'], ['N_A', '阿伏伽德罗常数', 'mol⁻¹']],
        condition: '宏观量与微观量之间的桥梁。',
        conv: ['物质的量'],
        calc: {
          inputs: [{ key: 'n', label: '物质的量 n', unit: 'mol' }],
          outputs: [{ key: 'N', label: '分子数 N', unit: '个' }],
          fn: i => ({ N: i.n * 6.02e23 })
        }
      },
      {
        name: '理想气体状态方程', expr: 'p₁V₁/T₁ = p₂V₂/T₂',
        symbols: [['p', '压强', 'Pa'], ['V', '体积', 'm³'], ['T', '热力学温度', 'K']],
        condition: '一定质量的理想气体；温度必须用开尔文（K）。',
        conv: ['压强', '体积'],
        calc: {
          inputs: [{ key: 'p1', label: '初态压强 p₁', unit: 'Pa' }, { key: 'V1', label: '初态体积 V₁', unit: 'm³' }, { key: 'T1', label: '初态温度 T₁', unit: 'K' }, { key: 'V2', label: '末态体积 V₂', unit: 'm³' }, { key: 'T2', label: '末态温度 T₂', unit: 'K' }],
          outputs: [{ key: 'p2', label: '末态压强 p₂', unit: 'Pa' }],
          fn: i => ({ p2: i.p1 * i.V1 * i.T2 / (i.V2 * i.T1) })
        }
      },
      {
        name: '等温变化（玻意耳定律）', expr: 'p₁V₁ = p₂V₂',
        symbols: [['p₁、p₂', '初、末态压强', 'Pa'], ['V₁、V₂', '初、末态体积', 'm³']],
        condition: '温度不变；压强与体积成反比。',
        conv: ['压强', '体积'],
        calc: {
          inputs: [{ key: 'p1', label: '压强 p₁', unit: 'Pa' }, { key: 'V1', label: '体积 V₁', unit: 'm³' }, { key: 'V2', label: '体积 V₂', unit: 'm³' }],
          outputs: [{ key: 'p2', label: '压强 p₂', unit: 'Pa' }],
          fn: i => ({ p2: i.p1 * i.V1 / i.V2 })
        }
      },
      {
        name: '等容变化（查理定律）', expr: 'p₁/T₁ = p₂/T₂',
        symbols: [['p₁、p₂', '初、末态压强', 'Pa'], ['T₁、T₂', '初、末态热力学温度', 'K']],
        condition: '体积不变；压强与热力学温度成正比。',
        conv: ['压强'],
        calc: {
          inputs: [{ key: 'p1', label: '压强 p₁', unit: 'Pa' }, { key: 'T1', label: '温度 T₁', unit: 'K' }, { key: 'T2', label: '温度 T₂', unit: 'K' }],
          outputs: [{ key: 'p2', label: '压强 p₂', unit: 'Pa' }],
          fn: i => ({ p2: i.p1 * i.T2 / i.T1 })
        }
      },
      {
        name: '等压变化（盖-吕萨克定律）', expr: 'V₁/T₁ = V₂/T₂',
        symbols: [['V₁、V₂', '初、末态体积', 'm³'], ['T₁、T₂', '初、末态热力学温度', 'K']],
        condition: '压强不变；体积与热力学温度成正比。',
        conv: ['体积'],
        calc: {
          inputs: [{ key: 'V1', label: '体积 V₁', unit: 'm³' }, { key: 'T1', label: '温度 T₁', unit: 'K' }, { key: 'T2', label: '温度 T₂', unit: 'K' }],
          outputs: [{ key: 'V2', label: '体积 V₂', unit: 'm³' }],
          fn: i => ({ V2: i.V1 * i.T2 / i.T1 })
        }
      },
      {
        name: '热力学第一定律', expr: 'ΔU = Q + W',
        symbols: [['ΔU', '内能变化', 'J'], ['Q', '吸收的热量', 'J'], ['W', '外界对气体做的功', 'J']],
        condition: '符号约定：吸热 Q 为正，外界对气体做功 W 为正；ΔU 为正表示内能增加。',
        conv: ['能量'],
        calc: {
          inputs: [{ key: 'Q', label: '热量 Q', unit: 'J' }, { key: 'W', label: '做功 W', unit: 'J' }],
          outputs: [{ key: 'dU', label: '内能变化 ΔU', unit: 'J' }],
          fn: i => ({ dU: i.Q + i.W })
        }
      }
    ]
  },
  {
    id: 'm17', name: '原子物理', intro: '光子能量、光电效应、物质波与质能方程。',
    formulas: [
      {
        name: '光子能量', expr: 'E = hν = hc / λ',
        symbols: [['E', '光子能量', 'J'], ['h', '普朗克常量', 'J·s'], ['ν', '频率', 'Hz'], ['c', '真空光速', 'm/s'], ['λ', '波长', 'm']],
        condition: '光由一份一份的光子组成；频率越高光子能量越大。',
        conv: ['能量', '频率', '波长'],
        calc: {
          inputs: [{ key: 'lambda', label: '波长 λ', unit: 'm' }],
          outputs: [{ key: 'E', label: '光子能量 E', unit: 'J' }],
          fn: i => ({ E: 6.63e-34 * 3.0e8 / i.lambda })
        }
      },
      {
        name: '光电效应方程', expr: 'Eₖ = hν − W₀',
        symbols: [['Eₖ', '光电子最大初动能', 'J'], ['hν', '光子能量', 'J'], ['W₀', '逸出功', 'J']],
        condition: '入射光频率大于截止频率才发生光电效应；与光强无关。',
        conv: ['能量'],
        calc: {
          inputs: [{ key: 'hnu', label: '光子能量 hν', unit: 'J' }, { key: 'W0', label: '逸出功 W₀', unit: 'J' }],
          outputs: [{ key: 'Ek', label: '最大初动能 Eₖ', unit: 'J' }],
          fn: i => ({ Ek: i.hnu - i.W0 })
        }
      },
      {
        name: '德布罗意波长', expr: 'λ = h / p = h / (mv)',
        symbols: [['λ', '物质波波长', 'm'], ['h', '普朗克常量', 'J·s'], ['p', '动量', 'kg·m/s'], ['m', '质量', 'kg'], ['v', '速度', 'm/s']],
        condition: '一切运动的微观粒子都具有波粒二象性。',
        conv: ['质量', '速度', '长度'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }, { key: 'v', label: '速度 v', unit: 'm/s' }],
          outputs: [{ key: 'lambda', label: '波长 λ', unit: 'm' }],
          fn: i => ({ lambda: 6.63e-34 / (i.m * i.v) })
        }
      },
      {
        name: '质能方程', expr: 'E = mc²',
        symbols: [['E', '能量', 'J'], ['m', '质量', 'kg'], ['c', '真空光速', 'm/s']],
        condition: '质量与能量相互联系；质量亏损对应释放核能。',
        conv: ['质量', '能量'],
        calc: {
          inputs: [{ key: 'm', label: '质量 m', unit: 'kg' }],
          outputs: [{ key: 'E', label: '能量 E', unit: 'J' }],
          fn: i => ({ E: i.m * 3.0e8 * 3.0e8 })
        }
      },
      {
        name: '质量亏损与核能', expr: 'ΔE = Δm · c²',
        symbols: [['ΔE', '释放核能', 'J'], ['Δm', '质量亏损', 'kg']],
        condition: '核反应前后的质量之差乘以光速平方即释放的能量。',
        conv: ['质量', '能量'],
        calc: {
          inputs: [{ key: 'dm', label: '质量亏损 Δm', unit: 'kg' }],
          outputs: [{ key: 'dE', label: '核能 ΔE', unit: 'J' }],
          fn: i => ({ dE: i.dm * 3.0e8 * 3.0e8 })
        }
      },
      {
        name: '半衰期', expr: 'N = N₀ · (1/2)^(t/T)',
        symbols: [['N', '剩余原子核数', '—'], ['N₀', '原有原子核数', '—'], ['T', '半衰期', '—'], ['t', '经历时间', '—']],
        condition: '由原子核本身决定，与温度、压强、化学状态无关；对大量原子核统计成立。',
        conv: [],
        calc: null
      }
    ]
  }
]

export const CONSTANTS = [
  ['g', '9.8', 'm/s²', '重力加速度；题目未说明时常取 10'],
  ['G', '6.67×10⁻¹¹', 'N·m²/kg²', '万有引力常量'],
  ['M地', '5.97×10²⁴', 'kg', '地球质量'],
  ['R地', '6.37×10⁶', 'm', '地球平均半径'],
  ['k', '9.0×10⁹', 'N·m²/C²', '静电力常量（库仑定律）'],
  ['e', '1.60×10⁻¹⁹', 'C', '元电荷'],
  ['h', '6.63×10⁻³⁴', 'J·s', '普朗克常量'],
  ['c', '3.00×10⁸', 'm/s', '真空中光速'],
  ['N_A', '6.02×10²³', 'mol⁻¹', '阿伏伽德罗常数']
]

export const UNITS = {
  '长度': { units: { 'km': 1000, 'm': 1, 'cm': 0.01, 'mm': 0.001 } },
  '质量': { units: { 't': 1000, 'kg': 1, 'g': 0.001, 'mg': 1e-6 } },
  '时间': { units: { 'h': 3600, 'min': 60, 's': 1 } },
  '力': { units: { 'kN': 1000, 'N': 1 } },
  '能量': { units: { 'kJ': 1000, 'J': 1, 'eV': 1.602e-19 } },
  '速度': { units: { 'm/s': 1, 'km/h': 1 / 3.6 } },
  '功率': { units: { 'kW': 1000, 'W': 1 } },
  '动量/冲量': { units: { 'kg·m/s': 1, 'N·s': 1 } },
  '电荷量': { units: { 'C': 1, 'mC': 1e-3, 'μC': 1e-6 } },
  '电压': { units: { 'kV': 1000, 'V': 1, 'mV': 1e-3 } },
  '电容': { units: { 'F': 1, 'μF': 1e-6, 'nF': 1e-9, 'pF': 1e-12 } },
  '电阻': { units: { 'MΩ': 1e6, 'kΩ': 1e3, 'Ω': 1 } },
  '电流': { units: { 'A': 1, 'mA': 1e-3 } },
  '磁感应强度': { units: { 'T': 1, 'mT': 1e-3 } },
  '磁通量': { units: { 'Wb': 1 } },
  '频率': { units: { 'MHz': 1e6, 'kHz': 1e3, 'Hz': 1 } },
  '波长': { units: { 'μm': 1e-6, 'nm': 1e-9 } },
  '压强': { units: { 'kPa': 1000, 'Pa': 1, 'atm': 1.013e5 } },
  '体积': { units: { 'm³': 1, 'L': 1e-3, 'mL': 1e-6 } },
  '物质的量': { units: { 'mol': 1 } }
}
