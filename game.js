

/* ============================================================
 * CONFIG —— 所有数值参数集中于此，方便调参
 * ============================================================ */
// 资源包召唤表里的「占位 id」：生成时展开成一只随机迷你 boss（攻城炼狱专用）
const PACK_SUMMON_MINIBOSS = "miniBoss";
const CONFIG = {
  arena: {
    width: 9000,           // 战场宽度 (px)（经典 / 道具 / 暗夜鬼行统一 9000×9000；攻城玩法另有 CONFIG.siege.arena）
    height: 9000,          // 战场高度 (px)
    bgColor: "#1E1E1E",    // 战场底色（深灰；越接近 #000000 越黑）
    // 背景黯淡圆数量：与旧版 4800×2700 的疏密保持一致（面积 ×6.25，故 140 → 875）
    bgDots: 875,
    bgDotRadiusMin: 20,    // 背景圆最小半径 (px)
    bgDotRadiusMax: 90,    // 背景圆最大半径 (px)
    bgDotAlphaMin: 0.05,   // 背景圆最小不透明度（越大越亮）
    bgDotAlphaMax: 0.14    // 背景圆最大不透明度（越大越亮）
  },
  // —— 弹幕存在时长（R123）——
  // 取消「飞出边界即清除」的老机制：所有没有自己寿命的弹幕改为限时存在（默认 15 秒）。
  // 本来就有寿命的弹幕（暗影弹 / 长矛 / 冰雾 / 剑气 / 巨型刀片…）不受影响，一律用各自的配置值。
  bullets: {
    life: 15               // 默认存在时长 (s)
  },
  // —— 场景（战场变体）——
  // 仅「经典玩法 / 道具玩法 / 暗夜鬼行」有场景池（攻城玩法直接开局，不进场景选择页）。
  // 解锁条件按「该玩法自己的最高分」判定（localStorage: zhenglu_highscores）。
  scene: {
    // 场景选择页 UI（风格对齐其它子页：卡片 + 缩略图 + 名称 + 说明）
    ui: {
      cardW: 640, cardH: 128, gap: 16, cardR: 14,
      thumbW: 170, thumbH: 96, thumbR: 8, thumbPad: 18,
      nameSize: 22, descSize: 13, lockSize: 14, titleSize: 40, scrollbarW: 8,
      thumbGridRooms: 5      // 机关地宫缩略图里画的房间数（每行）
    },
    snow: {
      unlockScore: 10000,     // 对应玩法最高分 ≥ 此值解锁
      bgColor: "#0C1B33",     // 深蓝色调战场底色
      dotColor: "#3E6FA8",    // 战场黯淡圆：偏蓝
      lakeCount: 14,          // 结冰湖泊数量
      lakeRadiusMin: 300, lakeRadiusMax: 900,   // 湖泊半径范围 (px)
      lakeFillCore: "#7EC4F0", // 湖心色（亮蓝）
      lakeFill: "#2E5C8A",     // 湖缘色（饱和度较低的蓝）
      lakeAlpha: 0.42,        // 整片湖面统一不透明度：先在不透明缓冲里画（重叠处取上层颜色），再整体合成
      lakeAccel: 600,         // 玩家在湖面上的加速度 (px/s^2)
      lakeDamping: 0.99,      // 玩家在湖面上的阻尼系数（越大越滑）
      lakeSpeedMult: 1.25,    // 玩家在湖面上的移速加成（+25%）
      sweepSpeed: 0.55,       // 平行扫光推进速度（每秒扫过湖直径的倍数）
      sweepAngle: -0.62,      // 扫光方向 (rad)：亮带垂直于它平移（卡片式扫光）
      sweepBand: 0.34,        // 亮带半宽（相对湖半径）
      sweepAlpha: 0.5,        // 亮带峰值亮度
      coinLifeMult: 2,        // 敌怪掉落金点存在时间倍率（翻倍）
      snowflakeWave: 7,       // 雪花精从这个波次起加入怪物池
      // —— R136：飘雪（屏幕空间天气层；只在「炼狱 + 冰雪天」下起雪）——
      weather: {
        count: 150,                         // 同屏雪花数量
        speedMin: 26, speedMax: 78,         // 下落速度 (px/s)：温柔地飘
        driftAmp: 16,                       // 横向摆幅 (px)
        driftAmpVar: 12,                    // 横向摆幅的随机浮动
        driftSpeed: 0.55, driftSpeedVar: 0.5, // 摆动频率 (rad/s)
        sizeMin: 1.2, sizeMax: 3,           // 雪花半径范围 (px)
        alphaMin: 0.22, alphaMax: 0.8,      // 雪花不透明度范围（不同透明度表示远近）
        resetBelow: 8                       // 落到底部再留这么多像素就绕回顶部
      }
    },
    island: {
      // —— 海岛：出生在金黄色圆形小岛上，岛外全是海水（水层盖在玩家 / 敌怪 / 弹幕之上）——
      bgColor: "#07203A",     // 海底底色（深蓝）
      dotColor: "#2C6E9E",    // 水下装饰圆（偏蓝）
      unlockScore: 15000,     // 解锁条件：该玩法最高分达到该分数
      spawnIslandR: 1200,     // 出生岛半径 (px)
      isleCount: 7,           // 出生岛之外的小岛数量
      isleRadiusMin: 280, isleRadiusMax: 480, // 小岛半径范围 (px)
      isleMinDist: 900,       // 任意两岛边缘之间的最小间距 (px)（保证 7 座小岛能稳定铺开）
      isleEdgePad: 400,       // 小岛与战场边界的最小间距 (px)
      islandColor: "#E8C46A", // 岛心色（金黄）
      islandEdge: "#B58B3E",  // 岛缘色（暗沙）
      shoreWidth: 0.34,       // 岛缘与水之间的平滑过渡带宽度（占半径比例）
      waterColor: "#1E6FD9",  // 水面上层颜色
      waterAlpha: 0.34,       // 水面上层不透明度（整层统一合成）
      waterAccel: 2000,       // 玩家在水中的加速度 (px/s^2)（比陆地 2400 低）
      waterDamping: 0.75,     // 玩家在水中的阻尼系数
      dashMult: 0.5,          // 玩家在水中的冲刺速度倍率（速度减半 → 冲刺距离同样减半）
      enemyWaterMult: 0.62,   // 敌怪在水中的移速倍率（额外阻尼）
      breathTime: 10,         // 水中连续停留多少秒后窒息
      breathStep: 5,         // 「肺活量训练」每次延长的呼吸时间 (s)
      suffocateDps: 25,       // 窒息期间每秒掉血（同时暂停生命恢复）
      goldLifeMult: 0.5,      // 掉在水里的金点存在时间倍率（减半）
      crystalPerIsle: 1,      // 每个小岛上的晶标数量
      hardDiff: 1.2,          // 难度 > 此值时「紫色」才加入小岛晶标刷新池（不是必然刷紫）
      decoDensity: 1,         // 岛上装饰（海螺 / 贝壳 / 海星）密度倍率
      decoSize: 34,           // 装饰贴图绘制尺寸 (px)
      decoHueStep: 47,        // 装饰贴图色相随机化的步进 (deg)
      dotPerIsleArea: 1 / 26000, // 岛上装饰圆密度（每平方像素几个）
      dotMinR: 5, dotMaxR: 15,   // 岛上装饰圆半径范围 (px)
      dotAlpha: 0.16,         // 岛上装饰圆不透明度
      breathOffsetY: 44,      // 呼吸提示绘制在玩家上方的距离 (px)
      suffocateTextEvery: 1,  // 窒息掉血的跳字间隔 (s)（-suffocateDps × 该秒合并成一条跳字）
      suffocateColor: "#6FC7FF", // 窒息 / 距离窒息提示与跳字的颜色
      // —— R136：下雨（屏幕空间天气层；只在「炼狱 + 海岛」下起雨）——
      rain: {
        count: 220,                          // 同屏雨丝数量
        speedMin: 620, speedMax: 980,        // 下落速度 (px/s)
        driftX: 130,                         // 斜向风速（每秒横向位移，px/s；负值 = 向左飘）
        lenMin: 10, lenMax: 26,              // 雨丝长度 (px)
        thickness: 1.4,                      // 雨丝线宽 (px)
        alphaMin: 0.18, alphaMax: 0.55,      // 雨丝不透明度范围（不同透明度表示远近）
        resetBelow: 12,                      // 落到底部再留这么多像素就绕回顶部
        dimAlpha: 0.34,                      // 整体压暗层不透明度（模拟天色黯淡）
        dimColor: "#04101F",                 // 压暗层颜色（深蓝黑）
        // 雨滴落水的涟漪（世界坐标：只有真正落在水面上才起）
        rippleEvery: 0.045,                  // 每隔多少秒点下一滴（配合雨量）
        rippleLife: 0.62,                    // 单圈涟漪存活时长 (s)
        rippleR0: 3, rippleR1: 26,           // 涟漪半径：从 3px 扩散到 26px
        rippleAlpha: 0.5,                    // 涟漪起始不透明度
        rippleMax: 90                        // 场上同时存在的涟漪上限（性能保险）
      }
    },
    gong: {
      unlockScore: 20000,     // 对应玩法最高分 ≥ 此值解锁
      room: 600,              // 房间边长 (px)
      corridor: 300,          // 走廊宽度 (px)
      pitch: 1200,            // 房间中心间距 (= 走廊长度，px)
      voidColor: "#000000",   // 房间 / 走廊之外：黑色（与战场外同性质，仅玩家进不去）
      floorColor: "#1E1E1E",  // 房间与走廊的地面（深灰，与默认战场底色一致）
      dotMinR: 5,             // 装饰圆最小半径：缩到比它还小就不画（保证装饰圆不越出地面）
      dotAlphaScale: 1,       // 装饰圆不透明度倍率
      lineColor: "#FFFFFF",   // 可行走区域（房间 ∪ 走廊）的轮廓线
      mechChance: 0.3,        // 非出生区房间：正中心刷机关的概率
      activateDist: 500,     // 玩家与该机关距离小于此值时机关开始运行
      hardDiff: 1.2,          // 难度 ≥ 此值时「紫色」才加入晶标刷新池（不是必然刷紫）
      crystalFillTime: 12,    // 晶标耐久刷新：玩家待在机关房里累计这么久 → 填充满
      crystalCooldown: 60,    // 填充满之后的冷却时间 (s)，冷却期间不开启下一轮填充
      crystalFillAlpha: 0.28, // 顺时针填充的扇形不透明度
      crystalFillRadius: 0.72,// 扇形半径 = room × 该倍率（要能盖住整个正方形房间）
      orb: {                  // ① 火珠机关
        interval: 1,          // 每秒发射 1 个火珠
        radius: 35, speed: 150, damage: 50, bounces: 4,
        spawnGrow: 0.5,       // 生成动画时长 (s)：从很小逐渐放大到满半径
        color: "#FFB03C", core: "#FFF3C8",
        debuffTime: 15        // 玩家「燃烧」/ 敌怪「着火」时长 (s)
      },
      laser: {                // ② 激光机关
        spin: 30,             // 自转角速度 (°/s)
        width: 15,            // 激光宽度 (px)
        damage: 80,
        color: "#A8E3FF",
        hitCd: 1,             // 同一目标两次受击的最小间隔 (s)
        maxSeg: 3400,         // 单段最长 (px)
        step: 12              // 射线推进步长 (px)
      },
      venom: {                // ③ 毒炮机关
        intervalMin: 0.5, intervalMax: 2,   // 发射间隔范围 (s)
        speed: 250, radius: 11,             // 恒定速度 / 弹体半径
        trackTime: 2,                       // 前 2 秒追踪玩家
        turnRate: 225,                      // 追踪时的最大转向角速度 (°/s)
        blastRadius: 170,                   // 爆炸半径 (px)
        bodyDamage: 25, blastDamage: 25,    // 本体 / 爆炸伤害
        debuffTime: 25,                     // 「中毒」时长 (s)
        body: "#141414",                    // 黑色本体
        glow: "#57F58A"                     // 绿色荧光
      }
    }
  },
  player: {
    radius: 12,            // 玩家视觉半径（px）
    coreRadius: 8,         // 核心判定半径（比视觉小，擦弹更宽容）
    maxSpeed: 400,         // 最大移动速度 (px/s)
    acceleration: 2400,    // 加速度 (px/s^2)
    damping: 0.86,         // 阻尼系数（每帧@60fps，帧率无关写法见代码）
    maxHp: 100,            // 生命上限
    invincibleTime: 1.0,   // 受击后无敌时间 (s)
    invincibleFlickerHz: 8,// 无敌闪烁频率 (Hz)
    regenDelay: 5,         // 连续不受击多少秒后开始回血
    regenInterval: 2,      // 每多少秒回复 1 点生命
    dashSpeedMult: 4,      // 冲刺速度 = 最大速度 × 该倍数
    dashDuration: 0.2,    // 冲刺持续时间 (s)
    dashCooldown: 1.2,     // 冲刺冷却时间 (s)
    deathParticles: 30     // 死亡时炸出的白色粒子数
  },
  weapons: {
    particle: {
      name: "粒子枪",        // 武器名（HUD 显示用）
      interval: 0.125,       // 射击间隔 (s)，即 8 发/秒
      damage: 6,             // 单发伤害（叠加 0.75~1.3x 浮动）
      knockback: 60,         // 击退力（标称值，1.0 倍率下的初速 = sqrt(击退力 × forceScale)）
      bulletSpeed: 900,      // 子弹速度 (px/s)
      bulletRadius: 3,       // 子弹半径 (px)
      bulletColor: "#7FE7FF",// 子弹颜色（淡青）：粒子枪 / 其余共用弹体的武器
    },
    blade: {
      name: "能量剑",        // 武器名
      interval: 0.4,         // 挥砍间隔 (s)
      damage: 18,            // 单次挥砍伤害（叠加浮动）
      knockback: 90,         // 击退力
      radius: 150,           // 挥砍半圆半径 (px)
      swingTime: 0.24,      // 挥舞全程时长 (s)：慢→快→慢 转半圈（伤害随剑实时结算；应 ≤ interval）
      fadeTime: 0.08,       // 挥舞结束后的淡出尾时长 (s)（挥舞全程剑体保持全亮，只有收尾才渐隐）
      sword: {               // 剑体结构（剑柄 / 剑格 / 剑身）尺寸 (px)
        gripLen: 16,         // 剑柄长
        gripWidth: 7,        // 剑柄宽
        guardW: 34,          // 剑格（十字护手）横杆宽
        guardH: 5,           // 剑格厚
        baseHalf: 6.5        // 剑身根部半宽（剑身向剑尖收窄成锥形）
      },
      fx: {                  // 挥砍特效参数（拖尾扇面 = 单一填充路径，从根上杜绝「拖尾断开」）
        trailInnerPad: 6,    // 拖尾扇面内半径 = 玩家半径 + 该值（贴着玩家边缘，与剑身起点无缝衔接）
        trailAlpha: 0.5,     // 拖尾扇带最亮处（剑锋端）不透明度
        bladeGlowWidth: 15,  // 剑身辉光层线宽 (px)（加法混合）
        coreWidth: 2.2,      // 剑身白热中脊线宽 (px)
        burst: {             // 命中迸射粒子：朝「背向玩家」方向喷出，浮动角越小速度越快
          count: 16,         // 每次命中迸射粒子数
          speed: 560,        // 迸射速度上限 (px/s)（浮动角 = 0 的正中粒子）
          minSpeed: 130,     // 迸射速度下限 (px/s)（浮动角 = ±spreadDeg 的边缘粒子）
          spreadDeg: 60,     // 迸射角浮动范围 (±°)
          life: 0.4,         // 粒子寿命 (s)
          size: 2.8          // 粒子基础半径 (px)
        }
      }
    },
    // —— 凛冽（炼狱专属）：冰属性挥砍 + 冰雾 + 4 级起寒霜波 ——
    // 剑体结构 / 挥砍特效沿用能量剑（sword 与 fx 在 CONFIG 定义之后统一赋值，避免两处维护）
    frostblade: {
      name: "凛冽",          // 武器名（HUD / 装备页用）
      interval: 0.25,        // 挥舞间隔 (s)（等级提升按 rate 倍率缩短）
      damage: 28,            // 单次挥砍伤害（叠加浮动）
      knockback: 75,         // 击退力
      radius: 100,           // 挥砍半径 (px)
      swingTime: 0.2,        // 挥舞全程时长 (s)：同能量剑，慢→快→慢转半圈（应 ≤ interval）
      fadeTime: 0.08,        // 挥舞结束后的淡出尾时长 (s)
      // 冰雾：每次挥舞朝光标方向（±spreadDeg 浮动）喷出一团，缓慢飘行并膨胀，持续造成伤害 + 冻伤
      mist: {
        speed: 125,           // 飘行速度 (px/s)
        spreadDeg: 45,       // 发射角浮动范围 (±°)
        r0: 40,              // 初始半径 (px)
        growRate: 15,        // 膨胀速度 (px/s)
        rMax: 100,           // 最大半径 (px)
        life: 10,            // 存在时长 (s)
        tick: 0.2,           // 伤害结算间隔 (s)
        dmg: 6,              // 每次结算伤害（再 × 等级伤害倍率 × 绝对零度加成）
        debuffDur: 10,       // 「冻伤」持续时间 (s)
        // 视觉：整体透明度压低（多团叠一起不会糊成一片白）
        //      边缘保持柔和衰减；靠「视觉半径略大于判定半径」让玩家看得见能吃伤害的范围（不加描边环）
        fx: {
          alpha: 0.24,       // 整体不透明度基数（越小越透明）
          coreAlpha: 0.85,   // 中心浓度（× alpha）
          midAlpha: 0.55,    // 0.35r 处浓度（× alpha）
          softAlpha: 0.34,   // 0.62r 处浓度（× alpha）
          edgeStopAlpha: 0.16, // 0.84r 处浓度（× alpha，一路淡到边缘 → 更柔和）
          puffAlpha: 0.14,   // 内部雾点不透明度（× alpha）
          puffCount: 5,      // 内部雾点数量（多了会在中心堆白）
          drawScale: 1.25    // 冰雾视觉半径 = 判定半径 × 该值（明显略大于碰撞箱）
        }
      },
      // 寒霜波（4 级起）：雪花精同款新月波（速度 / 半径沿用 CONFIG.snowflake.frost），玩家版无限穿透
      wave: {
        dmg: 45,             // 基础伤害
        knockback: 150,      // 击退力
        debuffDur: 10,       // 「冻伤」持续时间 (s)
        // 视觉：判定是半径 r 的整圆（新月只占其中一条弧带）→ 补一层覆盖整圆的柔光；
        //      整体视觉半径再放大一点点（drawScale > 1），保证「看得见的一定打得到」
        fx: {
          glowAlpha: 0.24,   // 柔光中心不透明度
          glowMidAlpha: 0.14,// 柔光 75% 处不透明度
          drawScale: 1.25    // 寒霜波视觉半径 = 判定半径 × 该值（明显略大于碰撞箱）
        },
        interval4: 0.4,      // 4 级：挥舞时每该秒发射 1 道
        interval5: 0.3       // 5 级：间隔缩短
      },
      // 「雪花之舞」升级奖励：每 interval 秒朝四周均匀发射 count 道寒霜波
      snowDance: { interval: 5, count: 3, life: 2.4, turnDeg: 150,
        // R124：重复选择「雪花之舞」→ 发射间隔 -step，最低 minInterval
        step: 0.5, minInterval: 1 }
    },
    // —— 白饭发射器：抛射追踪饭粒 + 随身小肥鲸冲撞「稀饭」目标 ——
    rice: {
      name: "白饭发射器",     // 武器名（HUD / 装备页用）
      interval: 0.7,          // 发射间隔 (s)（等级不加射速）
      count: 2,               // 每次发射的饭粒数（升级奖励「更多白饭」每次 +1）
      spreadDeg: 45,          // 发射角浮动范围 (±°)
      speed: 700,             // 饭粒飞行速度 (px/s)
      damage: 22,             // 单颗饭粒基础伤害（叠加浮动 / 暴击）
      knockback: 40,          // 击退力
      w: 20,                  // 饭粒外观：白色椭圆宽 (px)
      h: 10,                  // 饭粒外观：白色椭圆高 (px)
      radius: 7,              // 饭粒判定半径 (px)
      turnRate: 480,          // 饭粒追踪转向角速度 (°/s)
      life: 4,              // 饭粒存在时长 (s)
      debuffDur: 6,           // 「稀饭」持续时间 (s)
      color: "#FFFDF5",       // 饭粒颜色（米白）
      glow: "#FFF1C9",        // 命中迸射粒子 / 跳字颜色
      // 小肥鲸（随身）：贴图 whale.png、白色荧光、鲸体长约 100px
      whale: {
        texSize: 116,         // 贴图画布边长 (px)（贴图鲸体约占画布 86% → 鲸体实际 ≈ 100px）
        hitR: 26,             // 冲撞判定半径 (px)
        followDist: 78,       // 跟随点与玩家的距离 (px)
        followArc: 100,       // 多条鲸围绕「玩家身后」均匀铺开的总角度 (°)（防行为重叠）
        accel: 1800,          // 跟随加速度 (px/s^2)
        maxSpeed: 720,        // 跟随速度上限 (px/s)
        damping: 0.75,        // 阻尼（每秒保留的速度比例，帧率无关写法）
        dashSpeed: 800,       // 冲撞速度 (px/s)
        dashTime: 0.5,        // 冲撞时长 (s)（行为速度提升 → 时长按同倍率缩短）
        damage: 33,           // 单次冲撞对每只敌怪的基础伤害
        knockback: 120        // 冲撞击退力
      }
    },
    laser: {
      name: "激光炮",        // 武器名
      interval: 0.16,        // 攻击间隔 (s)
      damage: 5,             // 单次伤害（叠加浮动）
      knockback: 40,         // 击退力
      width: 4,              // 激光判定半宽 (px)
      fadeTime: 0.08,        // 光束残留时间 (s)
      fx: {                  // 光束特效：三层叠加（外发光 / 主束 / 白热内芯）+ 枪口光斑 + 流动能量点
        glowColor: "#FFC24D", // 外发光色（暖金）
        glowWidth: 26,        // 外发光层线宽 (px)（加法混合，宽度倍率同步放大）
        glowAlpha: 0.5,       // 外发光不透明度
        coreColor: "#FFFFFF", // 白热内芯色
        coreWidth: 1.4,       // 白热内芯线宽 (px)
        muzzleR: 34,          // 枪口光斑半径 (px)
        muzzleAlpha: 0.85,    // 枪口光斑不透明度
        flowCount: 6,         // 沿光束流动的能量点数
        flowSpeed: 1500,      // 能量点流动速度 (px/s)
        flowR: 3.2            // 能量点半径 (px)
      }
    },
    // —— 霰弹枪：一次朝光标喷出 count 发子弹（弹体外观与粒子枪完全一致）——
    // 每发独立带 ±spreadDeg 的发射角浮动与 ±speedVar 的速度浮动（基准速度沿用粒子枪 bulletSpeed）
    shotgun: {
      name: "霰弹枪",        // 武器名（HUD 显示用）
      interval: 0.5,         // 攻击间隔 (s)
      count: 4,              // 每次喷射的子弹数
      damage: 9,             // 单发基础伤害
      knockback: 60,         // 击退力（弹体与粒子枪同款）
      spreadDeg: 5,          // 发射角浮动范围 ±(°)
      speedVar: 0.2,         // 速度浮动比例 ±（0.2 = ±20%）
      rateStep: 1.1,         // 升级奖励「瞬发」：间隔倍率（每次 ×1.1 → 间隔缩短约 10%）
      dmgStep: 3,            // 升级奖励「爆发」：每次 +3 伤害
      bulletColor: "#FFB03C" // 子弹颜色（橙黄，与粒子枪的淡青区分）；核心偏暖、外圈偏亮
    },
    // —— 猎命镰刀：挥舞大镰刀（挥舞逻辑同能量剑），并朝光标抛出匀加速自转大刀片，
    //      走完射程后分裂成数枚小刀片均匀飞出（其中 1 枚必然指向最近的敌怪）——
    scythe: {
      name: "猎命镰刀",      // 武器名
      interval: 0.8,         // 挥舞间隔 (s)（道具「耍刀诀」×0.85）
      damage: 18,            // 挥舞伤害（「夺命之志」+3/次）
      knockback: 110,        // 挥舞击退力
      radius: 170,           // 挥舞半径 (px)
      swingTime: 0.3,        // 挥舞全程时长 (s)：同能量剑 慢→快→慢 转半圈
      fadeTime: 0.08,        // 挥舞结束后的淡出尾时长 (s)
      fx: {                  // 挥舞拖尾扇带（视觉同能量剑；贴图刀体也要用 trailInnerPad/trailAlpha）
        trailInnerPad: 6,
        trailAlpha: 0.5
      },
      blade: {               // 抛出的刀片（大 / 分裂后的小刀片同伤害同运动）
        damage: 12,          // 刀片伤害（「夺命之志」+3/次）
        knockback: 75,       // 刀片击退力
        speed0: 100,         // 初速 (px/s)
        travelTime: 0.6,     // 匀加速走完射程用时 (s)
        travelDist: 400,     // 射程 (px)（加速度由 travelDist / travelTime / speed0 推导，勿硬编码）
        spinDeg: 800,        // 自转角速度 (°/s)（仅影响贴图朝向，不改运动方向）
        radius: 22,          // 判定半径 (px)
        homingDeg: 100,      // 「夺命之志」追踪最大转向角速度 (°/s)
        homingRadius: 480,   // 追踪搜索半径 (px)：朝该范围内最近的敌怪命中点转向
        splitRadius: 600     // 分裂时「最近敌怪」搜索半径 (px)（范围内没有敌怪则继承大刀片方向）
      },
      splitMin: 3,           // 基础分裂小刀片数（均匀铺开）
      splitMax: 12           // 「刀舞」小刀片数量上限
    },
    // —— 雷霆万钧：朝光标射出风暴战士同款四分支闪电，沿轨迹电击敌怪 ——
    // 闪电推进头按 gens 逐段分裂；每道闪电对同一只敌怪的每个命中点只结算一次
    thunder: {
      name: "雷霆万钧",      // 武器名
      interval: 1.3,         // 攻击间隔 (s)
      damage: 48,            // 单次电击伤害（叠加浮动）
      knockback: 120,        // 击退力
      reach: 1100,           // 闪电首段的射程（首段之后的细分段距离见 gens）
      hitRadiusPad: 2,       // 判定放宽量 (px)：轨迹半径 + 该值 + 命中点半径
      bolt: {                // 与 CONFIG.storm.bolt 同款的分段参数（独立一份，便于单独调参）
        speed: 4000,         // 推进速度 (px/s)
        trailLife: 0.28,     // 轨迹残留时长 (s)（比敌怪的落雷短，避免刷屏）
        homingRadius: 100,   // 追踪：推进头该半径内发现敌怪 → 下一帧闪电转向它（每个推进头一次，分裂后子头重新可用；仅武器闪电，风暴战士落雷不追踪）
        jitterDeg: 16,       // 每帧方向随机偏转范围 ±(°)
        splitDeg: 20,        // 分裂时左右偏转 (°)
        gens: [              // 三段推进：半径 / 行进距离（末段不再分裂）
          { r: 8, dist: 480 },
          { r: 6, dist: 360 },
          { r: 4, dist: 560 }
        ],
        glowColor: "#7FDFFF", // 闪电辉光色（青白，与轨迹白芯同源）
        glowWidthMult: 2.6,   // 辉光层线宽 = 轨迹直径 × 该倍数（加法混合）
        glowAlpha: 0.6,       // 辉光不透明度（随轨迹寿命衰减）
        headGlowSize: 34      // 推进头光晕直径 (px)（贴图光晕，替代 shadowBlur）
      }
    },
    // —— 黑漩：按住左键生成一个迷你暗影漩涡（贴图 darkness.png）「维持」在光标处 ——
    // 漩涡以 accel 加速度恒指向光标 + damping 阻尼收敛；接触到的敌方单位每 tickInterval 掉一次血；
    // 松开左键 → 炸裂成一堆粒子后消失。不做周期性射击，因此不走 fireWeapon / interval。
    vortex: {
      name: "黑漩",          // 武器名（HUD 显示用）
      interval: 0.15,        // 占位（黑漩为「按住即存在」，不使用射击间隔；仅保证配置结构齐整）
      radius: 80,            // 碰撞半径 (px)
      texRadius: 120,        // 贴图半径 (px)（= 碰撞半径 × 1.5，与暗影漩涡同比例）
      accel: 12000,           // 追向光标的加速度 (px/s^2)
      damping: 0.01,          // 阻尼（每秒保留的速度比例，帧率无关）
      spinSpeed: 200,         // 贴图自转速度 (°/s)
      tickInterval: 0.15,    // 对接触的**每个命中点**的伤害间隔 (s)（多体节 Boss 逐体节各计一次）
      damage: 14,            // 每次伤害（走 playerDamage，叠加浮动与全部加成；逐命中点结算）
      knockback: 0,          // 击退力：黑漩只「吸」不「推」，不施加击退
      sizeStep: 1.1,         // 升级奖励「巨噬漩涡」：每次 ×1.1（尺寸 +10%）
      dmgStep: 1.1,          // 升级奖励「绞肉机」：每次 ×1.1（伤害 +10%）
      // 松开左键后的炸裂粒子（纯视觉，无伤害）
      explodeParticles: 30,  // 碎片数量
      explodeSpeedMin: 120,  // 碎片初速下限 (px/s)
      explodeSpeedMax: 460,  // 碎片初速上限 (px/s)
      explodeLife: 0.7,      // 碎片寿命 (s)
      explodeColors: ["#2A1B3D", "#5B2E8C", "#0A0A0E", "#8A5CFF"] // 碎片配色（深紫 / 暗黑 / 亮紫）
    },
    // —— 至尊征戮之矛：周期性朝光标投掷毁世长矛（无限穿透，沿途每 0.1s 爆炸一次）——
    // 长矛本体命中敌怪结算一次伤害（无限穿透，hitSet 防重复）；存在 life 秒后消失。
    // 升级奖励「追杀至死」：长矛追踪最近敌怪，重复选择存在时间 +0.2s；
    // 升级奖励「分裂投矛」：每次投射长矛数 +1（上限 splitMax），额外长矛均匀分布在光标侧 splitArc 角内；
    // 道具「至尊能量溢出」：每次爆炸时朝垂直行进方向两侧各射出一发瞬发黄色激光
    //   （激光宽度 = 激光炮 width × laserWidthMult，laserFade 秒内渐隐消失）；
    //   重复拾取：长矛本体 / 爆炸 / 激光伤害各 +dmgStep。
    spear: {
      name: "至尊征戮之矛",
      interval: 0.8,         // 投掷间隔 (s)
      speed: 900,            // 长矛飞行速度 (px/s)
      damage: 36,            // 长矛本体伤害（每个敌怪只结算一次，无限穿透）
      life: 2,               // 长矛存在时长 (s)（「追杀至死」每次重复 +lifeStep）
      lifeStep: 0.2,         // 「追杀至死」重复选择的时长增量 (s)
      turnRate: 240,         // 「追杀至死」追踪的最大转向角速度 (°/s)：目标跑到侧后方也要按这个速度掰过去
      boomInterval: 0.1,     // 沿途爆炸间隔 (s)
      boomDamage: 16,        // 每次爆炸伤害（半径内所有命中点逐个结算 = 多体节 Boss 逐体节，可重复）
      boomRadius: 200,       // 爆炸半径 (px)
      splitArc: 120,         // 「分裂投矛」多矛散布总角 (°)：以光标方向为中心
      splitMax: 3,           // 「分裂投矛」长矛数量上限
      laserDamage: 16,       // 「至尊能量溢出」垂直激光伤害
      dmgStep: 4,            // 「至尊能量溢出」重复拾取：本体 / 爆炸 / 激光各 +4
      hitRadius: 16,         // 本体命中判定半径 (px)
      // —— 外形（纯视觉）：细长矩形矛杆 + 三角形矛头；整体宽 width、总长 length ——
      width: 30,             // 矛体宽度 (px)：矛杆矩形宽 = 矛头三角底边 = width
      length: 200,           // 矛体总长 (px)（矛杆 + 矛头）
      headLength: 44,        // 三角形矛头长度 (px)
      // —— 拖尾与尾焰粒子（纯视觉）——
      trailInterval: 0.02,   // 拖尾采样间隔 (s)
      trailLife: 0.45,       // 拖尾残影存活时长 (s)
      sparkInterval: 0.05,   // 尾焰粒子喷射间隔 (s)
      // —— 「至尊能量溢出」垂直激光 ——
      laserWidthMult: 2,     // 激光判定 / 视觉宽度倍率（相对激光炮 width 翻倍）
      laserFade: 0.5,        // 激光渐隐消失时长 (s)
      knockback: 120         // 击退力
    }
  },
  // —— 食人鱼（海岛场景专属）：只在「刷怪点落在水里」时加入刷怪池 ——
  // 玩家不在水中 → 水中巡游（慢速直线缓行，不追玩家、不摆尾，前方 probeDist 是岛就缓缓转向避开；
  //              连续巡游 patrolLife 秒后自行消失，避免水里越积越多）
  // 玩家在水中   → 进攻（预判追踪：加速度始终指向玩家「当前速度行进 leadTime 秒后」的位置 + 高频摆尾）
  // 在岛上       → 受陆地摩擦减速 + 身体摆动模拟挣扎
  piranha: {
    radius: 15,            // 本体半径 (px)
    hp: 200,               // 基础生命（×难度×波次成长）
    contactDamage: 40,     // 接触伤害
    score: 250,            // 击杀得分
    kbResist: 0.6,         // 击退抗性 60%
    accel: 600,            // 进攻时的加速度 (px/s^2)
    maxSpeed: 320,         // 进攻时的速度上限 (px/s)
    leadTime: 1,           // 预判追踪：瞄准玩家「以当前速度行进该秒数」后的位置
    patrolSpeed: 62,       // 巡游时的速度 (px/s)
    probeDist: 100,        // 巡游前方探测距离 (px)：该处是岛就主动避开
    avoidTurnRate: 1.1,    // 避岛转向角速度 (rad/s)：缓缓转向（约 63°/s）
    avoidTurnMax: Math.PI, // 单次避岛的最大转角 (rad)：转角随时间累积到此上限为止
    patrolSteer: 3.2,      // 巡游速度向目标速度逼近的增益（受陆地摩擦后自然变慢）
    patrolLife: 10,        // 水中连续巡游多少秒后自行消失 (s)
    landFriction: 0.86,    // 在岛上时的陆地摩擦（每帧 @60fps 的速度保留率）
    huntWiggleHz: 9,       // 进攻时摆尾频率 (Hz)
    idleWiggleHz: 2.4,     // 岛上挣扎时摆动频率 (Hz)
    wiggleAmp: 0.24,       // 摆尾幅度 (rad)
    spriteAngle: 0,        // 贴图朝向修正 (rad)：0 = 素材本身朝右
    imgScale: 3.1,         // 贴图绘制边长 = radius × 该倍率
    waterChance: 0.55      // 刷怪点在水里时，该次刷怪变成食人鱼的概率
  },
  chaser: {
    radius: 14,            // 追猎者半径
    hp: 50,                 // 生命
    speed: 130,            // 移动速度 (px/s)
    kbResist: 0.5,         // 击退抗性：击退初速 ×(1-该值)
    contactDamage: 24,     // 接触伤害
    score: 100             // 击杀得分
  },
  // R136：黑身刺客 —— 只在「炼狱 + 机关地宫」刷出（见 rollEnemyType），通体纯黑
  assassin: {
    radius: 15,            // 半径
    hp: 60,                // 生命（未吃炼狱加成前的数值；构造时照常 × 难度 × 波次 × 炼狱倍率）
    speed: 200,            // 移动速度 (px/s)：径直朝玩家走
    kbResist: 0.25,        // 击退抗性：击退初速 ×(1-该值)
    contactDamage: 28,     // 接触伤害（未吃炼狱加成前的数值）
    score: 120             // 击杀得分
  },
  shooter: {
    radius: 16,            // 射手半径
    hp: 30,                 // 生命
    speed: 90,             // 移动速度 (px/s)
    keepDistance: 260,     // 与玩家保持的距离 (px)
    distanceSlack: 10,     // 距离容差
    fireInterval: 1.6,     // 开火间隔 (s)
    bulletRadius: 5,       // 敌方子弹半径
    bulletSpeed: 400,      // 敌方子弹速度 (px/s)
    bulletDamage: 21,      // 敌方子弹伤害
    contactDamage: 10,     // 本体接触伤害
    score: 150,             // 击杀得分
    kbResist: 0.25         // 击退抗性：击退初速 ×(1-该值)
  },
  dasher: {
    radius: 11,            // 飞驰怪半径
    hp: 35,                // 生命
    speed: 220,            // 移动速度 (px/s)
    contactDamage: 23,     // 接触伤害
    turnRate: 2.0944,      // 最大转向角速度 (rad/s)，即 120°/s
    trailInterval: 0.04,   // 残影采样间隔 (s)
    trailLength: 8,        // 残影最大点数
    unlockWave: 5,         // 从第几波开始刷新
    speedCapWave: 12,      // 移速波次成长封顶波次：该波起移速不再随波次加速（血量仍全额成长）
    score: 150,             // 击杀得分
    kbResist: 0            // 击退抗性：击退初速 ×(1-该值)
  },
  // —— 剑刃舞者：18 波起概率替换小怪刷新；接近→掷刀片循环，蓄力后半圈切割 ——
  bladeDancer: {
    radius: 24,            // 本体（深蓝球）半径 (px)
    hp: 320,               // 基础生命（×难度×波次成长）
    kbResist: 0.87,        // 击退抗性 87%
    contactDamage: 48,     // 接触伤害
    score: 400,            // 击杀得分
    unlockWave: 22,        // 经典玩法：从第几波起参与替换（道具玩法该位置由雪花精接管，见 CONFIG.snowflake）
    chance: 0.04,          // 基础替换概率（每个小怪刷新时判定）
    chanceGrowth: 0.005,   // 解锁波之后每波概率增量 (+0.5%)
    approachTriggerDist: 200, // 与玩家距离超过该值则先接近
    approachStopGap: 125,  // 接近后与玩家保持的距离差 (px)：移动 (距离-125)px
    approachTime: 0.8,     // 接近用时 (s)（匀减速）
    swingTime: 0.8,        // 挥镰发射刀片的动作时长 (s)
    swingAnim: 0.3,        // 挥舞动画时长 (s)：镰刀匀减速转半圈（掷刀片与切割共用）
    swingsMin: 3,          // 每轮循环掷刀次数下限
    swingsMax: 5,          // 每轮循环掷刀次数上限
    blade: { speed0: 100, accel: 1600, spinDeg: 1260, damage: 22, radius: 30 }, // 刀片：初速/加速度/自转(°/s)/伤害/半径（无寿命限制，飞出战场才清除）
    slash: { chargeTime: 1, radius: 600, damage: 28, sweepTime: 0.3 } // 蓄力切割：蓄力时长/切割半径/伤害/挥砍特效时长
  },
  // —— 雪花精：白色六角雪花，悬停在玩家上方，周期性发射新月型寒霜波；道具玩法 18 波起替换剑刃舞者 ——
  snowflake: {
    radius: 24,            // 本体半径（雪花外接半径）
    hp: 280,               // 生命（×难度×波次成长）
    kbResist: 0,         // 击退抗性
    contactDamage: 24,     // 接触伤害
    score: 350,            // 击杀得分
    hoverDist: 250,        // 悬停点在玩家上方的垂直距离 (px)
    maxSpeed: 300,         // 移动速度上限 (px/s)
    maxAccel: 500,         // 加速度上限 (px/s^2)
    slowRadius: 140,       // arrive 行为：距悬停点小于该值开始减速（防止在悬停点附近震荡）
    steerGain: 6,          // 悬停转向环增益（速度误差 → 加速度指令，再按 maxAccel 封顶）
    spin: 1.2,             // 自转角速度 (rad/s)
    fireInterval: 1.5,     // 寒霜波发射间隔 (s)
    deathWaves: 12,         // 死亡时向几个方向各发射 1 发寒霜波
    unlockWave: 18,        // 道具玩法：从第几波起解锁
    chance: 0.04,          // 替换概率（与剑刃舞者同一套公式）
    chanceGrowth: 0.005,   // 解锁波之后每波概率增量
    frost: { speed: 700, damage: 21, radius: 40, trailInterval: 0.035, trailCount: 9 } // 寒霜波：速度/伤害/半径/拖尾采样间隔/拖尾点数
  },
  // —— 风暴战士：深蓝闪烁球加速冲向玩家；死亡 1s 后在原地落下一道四分支闪电 ——
  storm: {
    radius: 15,            // 本体半径
    hp: 90,               // 生命（×难度×波次成长）
    kbResist: 0.2,         // 击退抗性
    contactDamage: 24,     // 接触伤害
    score: 150,            // 击杀得分
    accel: 750,            // 加速度 (px/s^2)，始终指向玩家
    maxSpeed: 900,         // 速度上限 (px/s)
    damping: 0.75,         // 阻尼系数（每秒保留的速度比例，越小越"刹得住"）：稳态速度 ≈ accel/(-ln damping)
    strikeDelay: 1,        // 死亡到落雷的延迟 (s)
    emitInterval: 0.05,    // 天蓝色粒子散发间隔 (s)
    // 落雷预警：从死亡位置持续喷发粒子（喷发时长 = strikeDelay，即 1s）
    strikeEmitInterval: 0.03, // 预警粒子喷发间隔 (s)
    strikeEmitSpeedMin: 40,   // 预警粒子初速下限 (px/s)
    strikeEmitSpeedMax: 160,  // 预警粒子初速上限 (px/s)
    strikeEmitLife: 0.45,     // 预警粒子存活时间 (s)
    strikeEmitRadius: 3,      // 预警粒子半径 (px)
    strikeEmitColor: "#A8E8FF", // 预警粒子颜色（天蓝偏白，呼应闪电）
    poolWeight: 2,         // 经典玩法刷怪池权重（与飞驰怪相同）
    unlockWave: 18,        // 经典玩法：从第几波加入刷怪池
    bolt: {
      speed: 4000,         // 闪电推进速度 (px/s)
      damage: 48,          // 轨迹伤害
      trailLife: 0.5,      // 轨迹残留时长 (s)
      jitterDeg: 20,        // 每帧方向随机旋转范围 ±(°)
      splitDeg: 20,        // 分裂时左右偏转 (°)
      gens: [              // 三段推进：半径 / 行进距离（末段不再分裂）
        { r: 8, dist: 500, splits: 2 },
        { r: 6, dist: 400, splits: 2 },
        { r: 4, dist: 600, splits: 0 }
      ],
      glowColor: "#7FDFFF", // 闪电辉光色（青白，与轨迹白芯同源）
      glowWidthMult: 2.6,   // 辉光层线宽 = 轨迹直径 × 该倍数（加法混合）
      glowAlpha: 0.6,       // 辉光不透明度（随轨迹寿命衰减）
      headGlowSize: 34      // 推进头光晕直径 (px)（贴图光晕，替代 shadowBlur）
    }
  },
  titan: {
    radius: 32,            // 巨怪半径
    hp: 220,               // 生命
    speed: 50,             // 移动速度 (px/s)
    contactDamage: 35,     // 接触伤害
    kbResist: 0.9,         // 击退抗性：击退初速 ×(1-该值)
    skillInterval: 5,      // 放招间隔 (s)，从上次放招结束起算
    // 招式1：朝玩家连发 10 颗子弹（属性同射手子弹，颜色紫红，发射角 ±10° 浮动）
    burstCount: 15,
    burstInterval: 0.2,    // 连发间隔 (s)
    burstSpread: 0.1745,   // 发射角浮动幅度 (rad)，即 10°
    // 招式2：朝随机方向发射 15 颗大子弹（可在边界反弹 2 次）
    ringCount: 12,
    ringInterval: 0.2,     // 发射间隔 (s)
    ringBulletRadius: 20,   // 大子弹半径 (px)
    ringBulletSpeed: 200,  // 大子弹速度 (px/s)
    ringBounces: 2,        // 边界反弹次数
    unlockWave: 10,        // 从第几波开始刷新
    weightDiv: 8,         // 巨怪数量 = 其它怪刷新量的 1/该值（其波次其它怪减半）
    score: 500             // 击杀得分
  },
  // R138：大肥鲸（炼狱迷你 boss · 海岛场景专属）—— 三段技能的分段阈值 / 移动参数
  whale: {
    hp: 16800,             // 基础血量（炼狱下走 miniBossHp.whale 覆盖，非炼狱不会刷）
    length: 700,           // 体长 (px)：贴图按此折算绘制尺寸
    hitR: 170,             // 每个命中圆的半径：4 个圆沿体轴排布，总覆盖 ≈ 体长（与贴图尺寸匹配）
    hitOffsets: [0.26, 0.09, -0.09, -0.26], // 命中圆心 = 体轴方向 × 体长 × 该系数
    contactDamage: 42,     // 接触伤害（未翻 3 倍；contactDamageOf 公共通道里 × 炼狱倍率）
    kbResist: 0.95,        // 击退抗性
    score: 400,           // 击杀得分（再 × 迷你 boss 5 倍价值 × 炼狱 2 倍得分）
    speed: 400,            // 洄游速度 (px/s)
    turnRate: 30,          // 洄游最大转向角速度 (°/s)
    schoolHpFrac: 0.75,    // 血量低于该比例 → 开始喷鱼群弹（本体继续保持洄游）
    schoolGap: 0.5,          // 鱼群弹发射间隔 (s)（一次 2 发：瞄准 + 预判 2s）
    schoolLeadTime: 2,     // 预判瞄准的提前量 (s)
    rushHpFrac: 0.3,       // 血量低于该比例 → 进入鲸冲循环
    rushLeadTime: 0.5,     // 蓄力瞄准：预判「玩家以当前速度运动 N 秒后」的位置
    rushTurnRate: 120,     // 蓄力瞄准最大转向角速度 (°/s)
    rushChargeTime: 2,     // 蓄力时长 (s)
    rushTime: 1.5,           // 冲刺时长 (s)（匀减速到 0）
    rushExtra: 600,        // 冲刺距离 = 离玩家距离 + 该值 (px)
    rushRest: 1,           // 冲刺完的洄游间隔 (s)，之后开启下一次蓄力
    dashShake: 12,         // 鲸冲时的震屏强度（纯视觉）
    dashShakeTime: 0.45,   // 鲸冲震屏时长 (s)
    shockLayers: 3,        // 冲击波层数（多层更粗的椭圆，越外越淡越细）
    shockWidth: 9,         // 冲击波最内层描边基础粗细 (px)
    shockWidthMin: 2,      // 描边随扩散变细的下限 (px)
    trailLife: 0.34,       // 鲸冲残影存活 (s)
    trailAlpha: 0.42,      // 鲸冲残影起始不透明度（之后随生命淡出）
    trailScale: 0.9,       // 残影尺寸相对本体的比例
    trailGap: 0.022,       // 相邻残影的最小时间间隔 (s)
    sfxRushLead: 0.5       // R141：鲸冲「冲刺前」预警音（whale.mp3）的提前量 (s)
  },
  // R138：地宫巨石（炼狱迷你 boss · 机关地宫场景专属）—— 只沿走廊移动、房间决策
  golem: {
    hp: 16200,             // 基础血量（炼狱下走 miniBossHp.golem 覆盖）
    contactDamage: 44,     // 接触伤害（未翻 3 倍）
    kbResist: 1.0,         // 击退抗性（完全免疫）
    score: 500,           // 击杀得分
    speedHpFrac: 0.75,     // 血量高于该比例慢速、低于该比例快速
    speedHigh: 300,        // 高血量移速 (px/s)
    speedLow: 400,         // 低血量移速 (px/s)
    speedRageHpFrac: 0.25, // 血量低于该比例 → 进入狂暴速
    speedRage: 600,        // 狂暴移速 (px/s)
    orbRooms: 5,           // 火珠技能覆盖的房间数（自身房间 + 上下左右共 4 间）
    laserDamage: 28,       // 激光机关同款激光伤害（未翻 3 倍）
    laserTime: 0.5,        // 激光持续时间 (s)（朝上下左右各一道）
    venomDamage: 18,       // 毒炮机关同款毒炮伤害（未翻 3 倍；中毒 buff 时长沿用机关配置）
    orbDamage: 24,         // 火珠机关同款火球伤害（未翻 3 倍；燃烧 buff 时长沿用机关配置）
    orbCount: 5,          // 每次在房间里瞬间生成的火球数
    // R140 轰炸：到达房间后朝「所在的整个房间」倾泻一片爆炸（每个爆点一个大范围橙色圆环 + 粒子迸射）
    bombDamage: 32,       // 单个爆点对玩家的伤害（未翻 3 倍）
    bombPoints: 20,       // 房间内同时生成多少个爆点
    bombRadius: 130,      // 爆点判定半径 (px)（玩家站进去才挨炸）
    bombMaxR: 240,        // 爆炸圆环视觉最大半径 (px)
    bombLife: 0.5,        // 圆环扩散时长 (s)
    bombRingWidth: 7,     // 圆环起始描边粗细 (px)
    bombDelay: 0.35,      // 生成后多久结算伤害 (s)：留出冲出房间/闪避的时间
    bombParticles: 10,    // 每个爆点迸射的粒子数
    bombShake: 10,        // 轰炸震屏强度
    bombColor: "#FF8A1E"  // 爆炸橙色
  },
  // —— 暗影漩涡血弹沿用「凝视之瞳」同款弹体尺寸（Boss 本体配置已随《战痕》拆出）——
  boss: {
    bulletRadius: 14,      // 血弹半径 (px)（原 7 × 2）
    bulletSpeed: 525,      // 血弹速度 (px/s)
    bulletDamage: 16       // 血弹伤害（×难度系数）
  },
  wave: {
    interWaveDelay: 3,     // 清场后到下一波的间隔 (s)
    maxOnScreen: 18,       // 同屏敌人数量上限
    spawnInterval: 0.5,   // 队列中敌人逐个生成的间隔 (s)
    spawnMinDist: 1200,   // 生成点与玩家的最小距离 (px)
    spawnMaxDist: 1500,   // 生成点与玩家的最大距离 (px)
    enemyGrowthPerWave: 0.08, // 敌怪每波成长：血量/飞驰怪移速按 (1+该值)^(波次-1) 复利增长；伤害增幅减半
    growthPerWave: 1.3,   // 刷怪增长速度：每波出怪总量 ≈ 基数3 + 波次 × 该系数（调大涨得快）
    maxWaveEnemies: 40,    // 单波出怪总量上限
    stuckEnemyThreshold: 5,// 卡波检测：场上敌人少于此数量时开始计时
    stuckTime: 10          // 卡波检测：敌人数量连续不变多少秒后强制进入下一波 (s)
  },
  damage: {
    varianceMin: 0.7,     // 伤害浮动下限（敌我通用）
    varianceMax: 1.3       // 伤害浮动上限（敌我通用）
  },
  // —— 暴击（「暴力手套」「特种头盔」提供暴击率）——
  // 暴击时：本次伤害 × critMult；伤害跳字用 critColor 亮黄 + critTextScale 倍字号
  crit: {
    mult: 2,              // 暴击伤害倍率（正常 2 倍）
    color: "#FFFF33",     // 暴击跳字颜色（亮黄）
    textScale: 1.5        // 暴击跳字字号倍数
  },
  // —— 沉浸式教学（规则第 1 页「进入沉浸式教学」进入的战场教学）——
  // 文案见 TUTORIAL_STEPS；这里只放数字化参数
  tutorial: {
    typeSpeed: 42,        // 打字机速度（字/秒）
    moveTime: 2,          // 「四处动动」判定：累计移动秒数
    holdTime: 2,          // 「按住左键」判定：累计按住秒数
    chaserCount: 3,       // 「帮我干掉它们」生成的追猎者数量
    chaserDist: 500,      // 生成点距玩家的距离 (px)
    targetDist: 260,      // 冲刺靶子距玩家的距离 (px)
    boxW: 960, boxH: 150, // 对话框尺寸 (px)
    boxBottomGap: 70,     // 对话框底边距屏幕底部的距离（给「点我回到规则」按钮留位）
    btnW: 190, btnH: 52,  // 「继续 > > >」按钮尺寸 (px)
    textSize: 18, lineH: 32, padX: 30
  },
  fx: {
    shakeOnPlayerHit: 8,   // 玩家受击震动强度 (px)
    shakeTimeOnPlayerHit: 0.25, // 玩家受击震动时长 (s)
    shakeOnHeavyKill: 5,   // 击杀射手震动强度
    shakeTimeOnHeavyKill: 0.15, // 击杀射手震动时长
    killRingMaxRadius: 40, // 击杀圆环最大扩散半径
    killRingTime: 0.2,     // 击杀圆环扩散时长 (s)
    hitFlashTime: 0.06,    // 敌人受击白闪时长 (s)
    hitFlashAlpha: 0.25,   // 受击白闪强度（0~1）：与原色线性混合，越低越不晃眼
    enemyDeathParticles: 12,    // 敌人死亡粒子数
    enemyParticleMinSpeed: 60,  // 敌人死亡粒子最小速度
    enemyParticleMaxSpeed: 260, // 敌人死亡粒子最大速度
    enemyParticleLife: 0.5,     // 敌人死亡粒子寿命
    hitSparkParticles: 4,  // 子弹命中点的青色小粒子数
    maxEnemyBullets: 1000,  // 同屏敌方子弹上限（保证弹幕可躲避）
    damageTextBaseScale: 20,    //基础字号大小
    damageTextLife: 0.6,   // 伤害跳字存活时间 (s)
    damageTextRiseSpeed: 60, // 伤害跳字初速上抛速度 (px/s)
    damageTextGravity: 320,  // 伤害跳字重力加速度 (px/s²)：上抛后回落 → 轨迹为抛物线
    damageTextVxSpread: 90,  // 水平分速度浮动范围 (±px/s)：让跳字呈扇形散开
    // 长寿命跳字（攻城资源包经验 / 水晶强化 / 跨区提示等，life 由调用方指定）：
    // 抛物线在 2s 长寿命下会一路下坠出画面 → life ≥ 该阈值时自动改走「匀减速上浮」（与玩家受伤跳字同一套公式），停在顶点不掉落
    damageTextFloatMinLife: 1.2, // 自动切换为「匀减速上浮」的寿命阈值 (s)
    damageTextFloatRise: 110,    // 长跳字上浮总距离 (px)：初速 2d/T，正好在寿命末尾停住
    // 敌怪buff（DoT）跳字：颜色取自CONFIG.debuffs[buff].color，多种buff各自跳自己的颜色
    debuffTextMinInterval: 1 / 30, // 跳字最小间隔 (s)：低于此值说明该buff伤害过高
    debuffTextMergeMul: 2,        // 伤害过高时：跳字间隔与单次数值同时 ×2（避免刷屏）
    debuffTextScale: 0.7,         // buff（DoT）跳字字号倍数：比正常跳字（1.0）小，降低高频刷屏的存在感
    // 跳字颜色（玩家黄 #FFD700 / 敌方红 #FF2A3C）硬编码在绘制处
    // 玩家受伤跳字：更醒目（字号翻倍 + 匀减速上浮 + 明暗呼吸后消失）
    playerHurtTextScale: 2,      // 字号倍数（相对基础 20px）
    playerHurtTextRise: 80,      // 匀减速上浮总距离 (px)：初速 2d/T，正好在寿命末尾停住
    playerHurtTextBlinks: 2,     // 明暗呼吸次数（在最大/50% 不透明度之间平滑往复）
    playerHurtTextBlinkPeriod: 0.4, // 呼吸周期 (s)
    playerHurtTextAlphaMax: 1.0, // 呼吸最亮不透明度
    playerHurtTextAlphaMin: 0.5, // 呼吸最暗不透明度（50%）

    // —— 加法泛光（贴图光晕）——
    // 实现方式：启动时预渲染「色相环光晕贴图」，每帧只做 drawImage + 'lighter' 叠加。
    // 不用 shadowBlur / 不每帧新建渐变 —— 实测比 shadowBlur 便宜约一个数量级（见 2026-10-09 基准）。
    glow: true,             // 泛光总开关（关闭后整层零开销）
    glowHueSteps: 30,       // 色相贴图数量（每 12° 一张，共 30 张 + 1 张纯白）
    glowSpriteSize: 128,    // 单张光晕贴图的画布边长 (px)
    glowSat: 88,            // 光晕饱和度 (%) —— 统一规格，浅色也能出鲜艳光晕
    glowLight: 62,          // 光晕亮度 (%)
    glowHueJitter: 9,       // 小怪光晕色相随机浮动范围（±度，同类小怪也不会一模一样）
    glowAlpha: 0.65,        // 小怪光晕不透明度
    glowRadiusMult: 4.0,    // 小怪光晕半径 = 敌怪半径 × 该倍数
    glowPulse: 0.15,        // 光晕呼吸脉动幅度（0 = 不脉动）
    glowPulseSpeed: 3.6,    // 呼吸脉动角速度 (rad/s)
    glowBullet: true,       // 粒子枪 / 霰弹枪：子弹光晕 + 短拖尾
    glowBulletAlpha: 1.0,   // 子弹光晕不透明度
    glowBulletSizeMult: 10, // 子弹光晕半径 = 子弹半径 × 该倍数
    glowBulletTrail: 0.022, // 子弹拖尾长度 = 速度 × 该系数 (s)
    glowBulletTrailWidth: 3, // 子弹拖尾线宽 (px)
    // 小怪死亡粒子泛光：粒子颜色 = 该小怪自身主色（色相带随机浮动），加法混合 + 光晕
    // （Boss / 灭生灾虫不登记取色表 → glowHueOf() 返回 null → 死亡粒子沿用原来的红色，不发光）
    glowParticle: true,     // 死亡粒子泛光开关
    glowParticleAlpha: 1.0, // 粒子光晕不透明度
    glowParticleSizeMult: 13, // 粒子光晕半径 = 粒子半径 × 该倍数
    // —— UI 按钮 / 卡片特效（移植自「特效试验场」Demo）——
    uiGlow: 1.0,            // UI 泛光强度倍率
    uiButtonColor: "#7FE7FF", // 通用按钮（返回 / 翻页）主色
    uiButtonRadius: 12,     // 通用按钮圆角 (px)
    uiCardRadius: 14,       // 通用卡片圆角 (px)：升级奖励卡 / 设置行 / 武器选择卡 / 背包槽位 等
    uiKeycapRadius: 6,      // 键帽圆角 (px)
    uiTooltipRadius: 8      // 道具提示衬底圆角 (px)
  },
  audio: {
    volume: 0.7,          // 音效统一音量（主增益）
    // 各音效独立增益（1.0 为标准响度，可在此集中调节；已沿用当前调好的数值）
    gains: {
      shoot: 1.0,          // 粒子枪射击
      kill: 1.0,           // 敌怪死亡
      hit: 0.8,            // 玩家受击
      dash: 1.0,           // 冲刺
      blade: 1.5,          // 能量剑挥砍
      laser: 0.7,          // 激光炮
      packBreak: 1.0,      // 攻城玩法：资源包炸裂
      coreCrystal: 1.0,    // 攻城玩法：核心水晶
      stormStrike: 1.0,    // 风暴战士落雷放电
      frostWave: 1.0,      // 雪花精发射寒霜波
      achievement: 1.0,    // 成就解锁
      coinPick: 1.0,       // 货币：拾取金点
      crystalPick: 1.0,    // 货币：拾取晶标
      gun: 1.0,            // 粒子枪 5 级：射击音效
      superLaser: 1.0,     // 激光炮 4 级：巨型超量激光
      finalWin: 1.0,       // 击败暗魇：胜利音
      golem: 1.0,          // R141：地宫巨石轰炸房间
      whale: 1.0           // R141：大肥鲸生成 / 转阶段 / 冲刺前预警
    }
  },
  // —— 击退机制：命中敌怪时叠加一个速度矢量（方向 = 玩家→怪物，命中瞬间确定后不再改变）——
  // 矢量初值 v0 = sqrt(武器击退力 × 玩家击退力倍率 × forceScale) × (1 - 敌怪击退抗性)，大小在 duration 内匀速衰减到 0
  // 各武器的「击退力」就近定义在 CONFIG.weapons.<武器>.knockback 里（连同该武器其它参数一起调）
  knockback: {
    duration: 0.4,                          // 速度矢量衰减时长 (s)
    forceScale: 750,                        // 击退力 → 初速的换算系数：v0 = sqrt(击退力 × 倍率 × forceScale)
    multBase: 2.5,                          // 「力量十足 / 泰坦之拳」倍率公式基数
    multDecay: 0.8                          // 每次获取：倍率 = multBase - (multBase - 当前倍率) × multDecay
  },
  loop: {
    fixedStep: 1 / 120     // 固定逻辑步长 (s)
  },
  // —— 性能：玩家弹幕 × 敌怪判定的空间网格（宽相位）——
  // 敌怪命中点按格边长切块，弹幕/射线/范围伤害先取候选格再精确判定；
  // gridCell 应 ≥ 最大命中点直径（灾虫体节 r=42 → 84），过小会让同一命中点被塞进许多格反而变慢。
  perf: {
    gridCell: 150,        // 空间网格边长 (px)
    useGrid: true         // 关掉则退回全量遍历（只用于对照验证：两种方式结果必须完全一致）
  },
  // 死亡/胜利收尾：战场继续播放 → 画面亮度缓降 → 最后才出现结算讯息
  outro: {
    holdTime: 1.0,          // 入场时长 (s)：战场照常播放（玩家死亡时 Boss 继续对原地放招"鞭尸"）
    fadeTime: 0.5,          // 亮度从 100% 缓降到目标亮度的时长 (s)
    targetBrightness: 0.5   // 最终亮度（50%），结算讯息在此亮度之上显示
  },
  // 死亡结算标题（生存模式）：按存活时长分档；被暗影漩涡吸死另有专属红字标题
  gameOver: {
    dieSoon: "这就死了？",             // 存活 < surviveThreshold
    fallen: "终于还是倒下了……",        // 存活 ≥ surviveThreshold
    surviveThreshold: 180,             // 分档线（秒）
    devoured: "你被黑暗吞噬了……",      // 被暗影漩涡吸死（优先级最高）
    devouredColor: "#FF2A3C",
    // 额外死亡标题池（存活 ≥ surviveThreshold 时随机抽一条；给「虽败犹荣」的局多些变化与宽慰）
    extraFallen: [
      "……万一是装备太烂的问题呢？",
      "没事，下次再来会有新收获的",
      "或许可以先去首页把难度调低点？"
    ]
  },
  // 结算页奖励（每局结束按玩法发放金点，结算页数字滚动+金粒子特效）
  settleReward: {
    classicPerWave: 10,          // 经典/道具：每超过基础波 1 波的金点
    classicBaseWave: 2,          // 经典/道具基础波（最终波数 - 2）
    nightPerWave: 15,            // 暗夜鬼行：每超过基础波 1 波的金点
    nightBaseWave: 1,            // 暗夜鬼行基础波（最终波数 - 1）
    siegeZoneGold: [100, 200, 300], // 攻城：抵达一级/二级/三级敌区的基础参数
    countTime: 1.2,              // 数字从 0 滚到 x 的时长 (s)
    fontSize: 22,                // 奖励行字号
    color: "#FFD700",            // 金黄色文字
    sparkCount: 26,              // 数字到位后爆出的金粒子数量
    sparkLife: 0.9,              // 金粒子基础寿命 (s)
    sparkSpeed: 260,             // 金粒子初速 (px/s)
    sparkGravity: 420,           // 金粒子重力 (px/s²)
    sparkDamping: 0.35           // 金粒子水平阻尼（每秒保留比例）
  },
  // —— 炼狱模式（首页难度条下方的「普通 / 炼狱」菜单；仅在 survival 生存模式下生效）——
  // 解锁后以下改动全部生效：奖励翻倍 + 晶标升级、自定起始波、刷怪池收窄 + 迷你 boss、敌怪大幅强化
  purgatory: {
    unlockFullWeapons: 2,        // 解锁条件：拥有 N 把满级武器（解锁是永久的，降级不回锁）
    // —— 选中炼狱后的首页氛围（屏幕边缘红光 + 红色粒子）——
    edgeFx: {
      spawnPerSec: 22,           // 每秒冒出多少颗红色粒子
      maxParticles: 60,          // 粒子上限
      vignetteAlpha: 0.34,       // 边缘红光最深处的不透明度
      innerRatio: 0.34,          // 渐变起点半径 = min(W,H) × 该值（画面中心保持干净）
      outerRatio: 0.72,          // 渐变终点半径 = max(W,H) × 该值
      pulseSpeed: 0.35           // 红光呼吸频率 (Hz)
    },
    // —— 菜单（深灰圆角衬底 + 白色圆角滑块，选中项字变黑）——
    menu: {
      w: 240, h: 40, r: 11,      // 菜单整体尺寸与圆角（位于难度条下方居中）
      pad: 4,                    // 滑块与衬底的内边距 (px)
      gap: 6,                    // 滑块与文字之间的留白（滑块宽 = 项宽 - 该值）
      topGap: 32,                // 菜单中心相对难度条中心的偏移 (px)
      listGap: 34,               // 菜单底边到卡片列表顶部的留白 (px)
      baseColor: "#3A3A3A",      // 深灰衬底
      sliderColor: "#FFFFFF",    // 白色滑块
      textOn: "#111111",         // 选中项字色（黑）
      textOff: "#DDDDDD",        // 未选中项字色
      textOnLocked: "#1A1A1A",   // 未解锁但处于选中位时的字色（滑块在下面，字仍是黑）
      textOffLocked: "#8A8A8A",  // 未解锁且未选中：灰字
      fontSize: 16,
      slideTime: 0.26,           // 滑块滑动 / 文字变色的过渡时长 (s)
      lockedTip: "需要获得 2 把满级武器才能解锁炼狱"
    },
    // —— R120：首页「普通 → 炼狱」切换特效（红闪 + 音效 + 标题变体）——
    switchFx: {
      flashTime: 0.55,           // 屏幕红闪持续时长 (s)
      flashAlpha: 0.42,          // 红闪起手不透明度（之后线性淡出到 0）
      sfx: "coreCrystal",        // 切换时播放的音效名（CONFIG 音效表里的 key）
      sfxVolume: 1,              // 该音效的相对音量
      titleText: "全新的旅途。",   // 选中炼狱时首页标题替换的文案
      titleColor: "#FF2E48",     // 变体标题字色（红）
      titleSpacing: 6,           // 变体标题的字间距（比「征戮」的 12 收窄，长句才放得下）
      titleFont: "64px 'Microsoft YaHei', sans-serif",
      titleGlow: 18               // 红字外发光模糊半径 (px)；0 = 不发光
    },
    // —— 奖励（通关一口：得分与金点翻倍、晶标升级）——
    scoreMult: 2,                // 击杀得分倍率（炼狱下所有敌怪）
    goldMult: 2,                 // 击杀掉落金点倍率
    crystalUpgrade: true,        // 晶标升级：白→蓝、蓝→紫、紫→红
    whiteAlwaysChance: 0.02,     // 白色晶标改为全程 2% 掉落（无波次 / 难度限制）
    // —— 结算额外奖励（红色晶标）——
    settleCrystal: {
      normalWaves: 5,            // 非攻城：撑过 normalWaves 波 → 额外 1 个红色晶标
      siegeZoneIdx: 2,           // 攻城：抵达该敌区下标（2 = 一级敌区）→ 额外 1 个红色晶标
      rarity: "red"              // 奖励的晶标稀有度
    },
    // —— 自定起始波（非攻城玩法，开局弹出输入框）——
    startWave: {
      title: "你想从第几波开始？",
      hint: "输入任意数字（不超过该玩法炼狱模式达到过的最高波数），回车确认",
      min: 1,                    // 允许输入的最小波数
      recordKeyPlayed: "wave",   // 纪录口径：**达到过的最高波数**（不是「经过」波数，也不是波数差）
      cardW: 460, cardH: 250, cardR: 18,
      inputW: 240, inputH: 46,
      okW: 150, okH: 44,
      // 纵向排布：全部按「距卡片顶部的偏移」派生（R137：之前按钮 cy 按卡片底反算，和输入框压了 8px；
      // 也顺带保证卡片高度变化时按钮跟着输入框走，不会再叠）
      titleDy: 44,               // 标题（textBaseline=middle）
      hintDy: 78,                // 纪录说明
      inputDy: 108,              // 输入框上沿
      inputOkGap: 18,            // 输入框下沿 → 按钮上沿的缝
      maxDigits: 5
    },
    // —— R148g 彩蛋：击败过终极 boss 暗魇后 ——
    //   ① 起始波输入框不再受炼狱纪录限制：可跳 1 ~ maxWave 的任意波
    //   ② 首页大标题换成两行彩蛋文案（{max} 会被替换成 maxWave）
    eggAnmian: {
      maxWave: 99,
      hint: "击败过「暗魇」的你：可输入 1 ~ {max} 的任意波数",
      title1: "彩蛋：如果你觉得自己无敌了",
      title2: "可以去试试经典玩法第{max}波……",
      font1: "bold 28px 'Microsoft YaHei', sans-serif",
      font2: "bold 28px 'Microsoft YaHei', sans-serif",
      color1: "#88FF88",
      color2: "#88FF88",
      dy1: -40,                  // 两行文案相对标题锚点（topY）的纵向偏移
      dy2: 0
    },
    // —— 刷怪池（小怪只保留这 7 种，其余变成迷你 boss）——
    //   R136：新增「黑身刺客」—— 只有「炼狱 + 机关地宫」才进池（见 rollEnemyType 的 assassin 门控）
    pool: ["chaser", "shooter", "dasher", "storm", "piranha", "phantom", "assassin"],
    poolWeights: { chaser: 5, shooter: 3, dasher: 2, storm: 2, piranha: 2, phantom: 2, assassin: 2 },
    // 特殊怪入场门槛（普通模式下这些怪由玩法 / 场景决定，炼狱一律按「6 种小怪」固定入场）
    stormFromWave: 12,           // 风暴战士：非攻城从第 12 波加入刷怪池
    stormFromZone: 2,            // 风暴战士：攻城从二级敌区（下标 2）开始加入刷怪池
    phantomFromWave: 1,          // 幻灵：暗夜鬼行第 1 波起就在池中（其余非攻城玩法同样从第 1 波起）
    // —— 迷你 boss 刷新 ——
    miniBoss: {
      waveInterval: 5,           // 非攻城：每当波数为该值的倍数时刷新 1 个迷你 boss
      // 命中 waveInterval 的倍数、但波次在此表里的不刷（第 5 波太早，先让玩家成型）
      skipWaves: [5],
      types: ["titan", "bladedancer", "snowflake", "whale", "golem"],
      // R138：各场景的迷你 boss 池（any = 所有场景都刷；键 = sceneId）
      //   任何场景：巨怪 + 剑刃舞者；冰雪天：+雪花精；海岛：+大肥鲸；机关地宫：+地宫巨石
      sceneTypes: {
        any: ["titan", "bladedancer"],
        snow: ["snowflake"],
        island: ["whale"],
        gong: ["golem"]
      },
      // R145：各场景的刷新权重（未配置权重的场景回落到均匀随机）——
      //   默认：巨怪 50% / 剑刃舞者 50%；冰雪天 / 海岛 / 机关地宫：各 30% + 场景专属 40%
      sceneWeights: {
        default: { titan: 50, bladedancer: 50 },
        snow: { titan: 30, bladedancer: 30, snowflake: 40 },
        island: { titan: 30, bladedancer: 30, whale: 40 },
        gong: { titan: 30, bladedancer: 30, golem: 40 }
      },
      // 迷你 boss 的中文名（屏幕上方的血条标题用）
      names: { titan: "巨怪", bladedancer: "剑刃舞者", snowflake: "雪花精", whale: "大肥鲸", golem: "地宫巨石" },
      wallLockFrac: 0.1,         // 攻城：墙血量降到该比例时锁血并刷迷你 boss（击败后解除）
      // R123：攻城 —— 玩家对战迷你 boss 时离开它所在的敌区 → 迷你 boss 直接消失，
      //       绑定的墙体血量回升到「满血的该比例」（惩罚逃跑，但墙不会满血复活）
      fleeWallFrac: 0.2,
      killValueMult: 5,          // 击杀价值倍率：得分 / 经验 / 金点全部按 5 倍折算（三处同源）
      redCrystalChance: 0.9,     // 击杀掉落红色晶标的概率（再 × 难度；>1 的部分转成「再掉 1 个」的概率）
      redDropDefeatMult: 0.25,   // R150：被击败过的迷你 boss 红标掉率乘数 —— 最终概率 = 基础 × 难度 ×(未击败 1.0 / 已击败 0.25)
      // —— 屏幕上方的迷你 boss 血条（R119）：长条圆头 + 上方名字 + 条内「当前/总」——
      hpBar: {
        w: 520, h: 22, r: 11,    // 长条尺寸与圆角（r = h/2 → 完全圆头）
        top: 40,                 // 条顶边距屏幕顶部的距离 (px)
        nameGap: 8,             // 名字底边到条顶边的留白 (px)
        nameSize: 18,            // 名字字号
        hpSize: 13,              // 条内血量文字字号
        bgColor: "#1A1A1E",      // 底槽
        edgeColor: "#E8E8E8"     // 描边
      }
    },
    // —— 敌怪强化（仅炼狱）——
    hpMult: 8,                   // 所有敌怪血量 ×8（攻城资源包与墙同样 ×8）
    dmgMult: 3,                  // 所有敌怪伤害 ×3
    // 迷你 boss 的「基础血量」直接覆盖（不再叠加 hpMult）
    miniBossHp: { titan: 11600, bladedancer: 11000, snowflake: 13200, whale: 15300, golem: 13200 },
    // (9) 大肥鲸（炼狱迷你 boss · 海岛场景专属）—— 鱼群弹 / 蓄力汇聚特效参数
    whale: {
      fish: {
        damage: 26,              // 主体鱼基础伤害（未翻 3 倍；命中时走公共倍率链）
        mainSize: 25,            // 主体鱼贴图尺寸 (px)
        mainR: 12.5,             // 主体鱼判定半径
        speed: 100,              // 初速 (px/s)
        accel: 400,              // 沿直线加速度 (px/s²)
        escortCount: 6,          // 每颗鱼群弹的装饰鱼数量
        escortSize: 10,          // 装饰鱼贴图尺寸 (px)
        escortSpread: 50,        // 装饰鱼初始生成范围（主体鱼附近 px）
        escortAccel: 1200,       // 装饰鱼加速度（始终指向主体鱼）(px/s²)
        darkMin: 0.15, darkMax: 0.85, // 贴图黑度随机范围（主体 / 装饰各自随机）
        glowSize: 46,            // 主体鱼白色荧光半径 (px)：水里也要一眼看清
        glowAlpha: 0.55,         // 主体鱼荧光不透明度
        maxLife: 8               // 主体鱼最长存活 (s)
      },
      // 蓄力特效：大量小鱼朝大肥鲸汇聚
      chargeFish: { count: 16, size: 16, ringR0: 340, ringR1: 46 }
    },
    // (1) 追猎者：移速翻倍 + 每 2~4s 头顶跳「!」后 0.45s 朝玩家冲刺 300px
    chaser: {
      speedMult: 2,              // 移速倍率
      markGapMin: 2, markGapMax: 4, // 感叹号跳字间隔范围 (s)
      markLead: 0.45,            // 感叹号跳出后到起冲的蓄力时间 (s)（缺失会让计时器变 NaN → 永远不冲刺）
      dashTime: 0.6,             // 冲刺时长 (s)
      dashDist: 300              // 冲刺总位移 (px)
    },
    // (2) 射手：弹幕速度翻 1.5 倍 + 静止时射击间隔减半
    shooter: { bulletSpeedMult: 1.5, restFireMult: 0.5 },
    // (3) 飞驰怪：拖尾增长到 300px，拖尾有 20 点伤害（未翻 3 倍 → 实际 60）
    dasher: {
      trailLen: 300,             // 拖尾目标长度 (px)
      trailExtraPts: 60,         // 额外采样点数（使拖尾真正拉到 300px）
      trailDamage: 20,           // 拖尾伤害（再 × 炼狱 3 倍伤害倍率 = 60）
      trailTick: 0.35            // 拖尾伤害结算间隔 (s)
    },
    // (4) 风暴战士：行为不变，只改入场波次（见 stormFromWave / stormFromZone）
    // (5) 食人鱼：移速 +50%；死亡射出深渊水弹（水中追踪玩家，否则直线）
    piranha: {
      speedMult: 1.5,
      abyss: {
        radius: 10, speed: 400, damage: 25,   // 半径 / 速度 / 伤害（基础值，生成时 × 炼狱伤害倍率 purgDmgMult）
        color: "#2436CC",                     // 深蓝（原先的亮青色在海水上发白，看不出是「深渊」）
        homing: true, turnRate: 2.6,          // 水中追踪玩家的转向角速度 (rad/s)
        trailStep: 0.02, trailLen: 26         // 长拖尾采样间隔 (s) / 点数
      }
    },
    // (6) 幻灵：行为不变，只改入场波次（见 phantomFromWave）
    // (7) 巨怪（迷你 boss）：>75% 血走原行为；否则循环「追击 10s → 静止弹幕」
    titan: {
      phaseHpFrac: 0.75,
      chaseTime: 10,             // 行为一持续时长 (s)
      chaseAccel: 500,           // 追踪加速度 (px/s^2)
      chaseLeadTime: 2,          // 指向玩家「以目前速度移动 N 秒后」的位置
      chaseDamping: 0.7,         // 阻尼（每秒保留的速度比例）
      chaseBulletGap: 1,         // 行为一中每隔 N 秒朝玩家发射一颗大子弹 (s)
      ringRounds: 8,             // 行为二：发射轮数
      ringGroups: 10,            // 每轮组数
      ringPerGroup: 4,           // 每组子弹数
      ringGroupGap: 0.04,        // 组间间隔 (s)
      ringRoundGap: 0.3,         // 轮间间隔 (s)
      ringTurnDeg: 5,            // 后一组相较前一组顺时针偏转 (°)
      ringBulletSpeed: 50,      // 普通子弹初速 (px/s)
      ringBulletAccel: 300,      // 普通子弹加速度 (px/s^2)
      restingDR: 0.5             // 行为二减伤：受到伤害 ×(1-该值)
    },
    // (8) 剑刃舞者（迷你 boss）：限制圈 + 刀片分裂 + 巨型刀片
    bladeDancer: {
      phaseHpFrac: 0.75,
      ringRadius: 1000,          // 限制圈半径 (px)
      outPullSpeed: 1000,        // 玩家在圈外时被施加的指向圈心的速度 (px/s)
      splitDelay: 0.8,           // 刀片运动 N 秒后分裂 (s)
      splitCount: 6,             // 分裂出的小刀片数（其中 1 个指向玩家）
      moveSpeed: 100,            // 巨型刀片环节：以 N px/s 朝玩家移动
      giantGap: 1.5,             // 每隔 N 秒发射一轮巨型刀片 (s)
      giantCount: 6,             // 每轮巨型刀片数（均匀向四周）
      giantRounds: 4,            // 一轮巨刀环节共发几轮（发完 → 等待 → 蓄力切割）
      giantWait: 5,              // 巨刀环节结束后静止等待 N 秒 (s)
      giantSpeed: 800,          // 巨型刀片碰到限制圈前的匀速 (px/s)
      giantAfterSpeed: 300,      // 碰到限制圈后沿锁定方向直线飞行的速度 (px/s)
      giantLife: 5,              // 之后再运动 N 秒消失 (s)
      giantRadius: 46            // 巨型刀片半径 (px)
    },
    // (9) 雪花精（迷你 boss）：最大速度翻倍 + 寒霜波间隔减半 + 天降寒霜波排
    snowflake: {
      phaseHpFrac: 0.75,
      maxSpeedMult: 1.5,           // 最大速度倍率
      fireIntervalMult: 0.5,     // 寒霜波发射间隔倍率（减半）
      rainGap: 3,                // 每隔 N 秒降下 1 排寒霜波 (s)
      rainCount: 40,             // 每排寒霜波数
      rainSpacing: 200,           // 两两中心间距 (px)
      rainSpeed: 600,            // 速度 (px/s)
      rainJitterDeg: 10,         // 方向竖直向下但有 ±N° 浮动（整排方向一致）
      lowHpFrac: 0.4,            // 血量低于该比例 → 一次降两排
      rainSpeed2: 900            // 两排时的第一排速度 (px/s)（第二排仍为 rainSpeed）
    }
  },
  xp: {
    perLevel: 100,         // 每级所需经验值（Lv.levelThreshold 之前）
    levelThreshold: 100,   // 达到该等级后，升级所需经验上调为 perLevelHigh
    perLevelHigh: 500,     // 高等级（≥ levelThreshold）每级所需经验值
    timeXpInterval: 1,     // 每隔多少秒获得时间经验 (s)
    timeXp: 1,             // 每次时间经验值
    killScoreRatio: 0.05   // 击杀得分转化为经验的比例
  },
  // —— 道具玩法（仅在生存-道具玩法生效）——
  items: {
    spawnMin: 2,           // 每波怪物刷新前生成的道具数量下限
    spawnMax: 3,           // 每波道具数量上限
    maxOnField: 30,        // 场上同时存在的道具数量上限
    spawnBonusEveryWaves: 5, // 每过多少波，单波道具刷新量 +1
    spawnBonusMax: 3,      // 刷新量加成上限（最多 +3 次，即单波最多多刷 3 个）
    minPlayerDist: 600,    // 道具刷新位置与玩家的最小距离 (px)
    maxPlayerDist: 1200,   // 道具刷新位置与玩家的最大距离 (px)：别刷得太远，玩家够不着
    pickupDist: 30,        // 拾取判定距离 (px)
    inventorySlots: 3,     // 背包可存放的消耗类道具种类数
    bombSpeed: 700,        // 炸弹投掷初速 (px/s)
    expireTime: 40,        // 场上道具最长存在时间 (s)，超时消失
    paralyze: { radius: 200, slowMult: 0.25, dps: 10, duration: 30 }, // 电场：半径/减速倍率/每秒伤害/时长(s)
    potionHeal: 25,        // 治疗药水回复量
    bomb: { damage: 250, radius: 350 }, // 炸弹：爆炸伤害/范围半径 (px)
    ironskin: { armor: 25, duration: 30 }, // 铁皮药剂：防御加成/持续 (s)
    magnet: { speed: 300, duration: 5 },   // 超级磁铁：吸引速度 (px/s) / 持续 (s)
    weaponItemWave: 7,    // 武器强化道具（强化子弹/三棱镜/剑气）与所向披靡、忍者秘籍从此波开始刷新（开发者模式不受限）
    rampage: { duration: 3, speed: 500 },  // 所向披靡：冲向光标时长 (s) / 恒速 (px/s)
    ninja: { cdReduction: 0.2, cdMin: 0.5 }, // 忍术秘籍：冲刺冷却降幅 (s) / 下限 (s)
    merman: { duration: 60 },              // 鱼人 buff 时长 (s)：潜水装置（海岛场景专属）
    enhancedBullet: { dmg: 3 },            // 强化子弹：粒子枪伤害增加量
    volt: { dmg: 6 },                      // 百万伏特：雷霆万钧伤害增加量
    // 耍刀诀：猎命镰刀挥舞间隔缩短 15% → 直接给「间隔 ÷ 该倍率」的倍率（interval / 1.1765 ≈ ×0.85）
    // 注意：此处是 rateMult 语义（与 thunderRateMult / shotgunRateMult 一致，越大越快）
    scytheDance: { rateMult: 1 / 0.85 },   // 1/0.85 ≈ 1.1765 → 间隔 ×0.85
    vortexAmp: { dmg: 3 },                 // 漩涡强化剂：黑漩漩涡伤害增加量
    spearOverflow: { laserDmg: 16, dmgStep: 4 }, // 至尊能量溢出：垂直激光初始伤害 / 重复拾取本体·爆炸·激光各 +4
    absoluteZero: { mistDmg: 0.15, debuffDmg: 0.15 }, // R122 绝对零度：冰雾伤害 +15% / 冻伤 buff 伤害 +15%
    shenWhale: { dmg: 0.1 },               // R147 神鲸：小肥鲸冲撞伤害 +10%（重复拾取乘算）
    pierce: { count: 1, dmg: 1 },          // 穿身：子弹最大穿透敌怪数增量 / 霰弹枪伤害增量
    scroll: { dmgMult: 0.08 },             // 战术卷轴：永久输出伤害倍率增量（+8%）
    prism: { angleDeg: 15, sideDmg: 2, sideStep: 2, mainStep: 3 }, // 三棱镜：副激光夹角(°)/初始伤害/重复拾取副激光+1/主激光+2
    swordWave: { width: 120, distance: 600, duration: 0.5, fadeTime: 0.15, dmgRatio: 0.4, dmgStep: 0.2 }, // 剑气：宽度(px)/飞行距离/匀减速时长/渐隐时长/伤害占比/重复拾取步进
    // 永久增益类（捡到即本局生效）
    permanent: {
      crystal: { name: "生命水晶", desc: "生命上限 +10" },
      swift:   { name: "疾风步",   desc: "移动速度 +5%" },
      guard:   { name: "坚韧之盾", desc: "防御 +2" },
      vital:   { name: "活力胶囊", desc: "每秒回复 0.5 点生命" },
      titan:   { name: "泰坦之拳", desc: "强化你的击退能力，但多次拾取击退力增加幅度会变小" },
      bullet:  { name: "强化子弹", desc: "粒子枪伤害增加 3" },
      prism:   { name: "三棱镜",   desc: "激光炮额外发射 2 道成 15° 夹角的副激光（初始伤害 2）；重复拾取副激光伤害 +2、主激光伤害 +3" },
      sword:   { name: "剑气",     desc: "能量剑挥砍时发射一道新月形剑气；重复拾取本体伤害+20%，剑气伤害+10%" },
      volt:    { name: "百万伏特", desc: "雷霆万钧伤害增加 6" },
      scytheDance: { name: "耍刀诀", desc: "猎命镰刀的挥舞间隔降低 15%" },
      vortexAmp: { name: "漩涡强化剂", desc: "黑漩的漩涡伤害增加 3 点" },
      spearOverflow: { name: "至尊能量溢出", desc: "长矛每次爆炸时朝垂直行进方向两侧各射出 1 发瞬发黄色激光；重复拾取长矛本体、爆炸、激光伤害各 +4" },
      absoluteZero: { name: "绝对零度", desc: "冰雾伤害增加 15%，冻伤 buff 伤害增加 15%" },
      shenWhale: { name: "神鲸", desc: "小肥鲸的冲撞伤害增加 10%" },
      pierce:  { name: "穿身", desc: "霰弹枪子弹最大穿透敌怪数 +1，伤害 +1" },
      scroll:  { name: "战术卷轴", desc: "永久提升 8% 的输出伤害" },
      ninja:   { name: "忍术秘籍", desc: "冲刺冷却降低 0.2 秒（最低降至 0.5 秒）" }
    },
    // 消耗类（捡到存入背包，1/2/3 键使用）
    consumable: {
      paralyze: { name: "麻痹球",   desc: "生成一个电场：其中敌怪移速大幅降低并损失生命，持续 30 秒" },
      potion:   { name: "治疗药水", desc: "立刻恢复 25 点生命" },
      bomb:     { name: "炸弹",     desc: "朝光标掷出，直线飞行，碰到敌怪后爆炸" },
      ironskin: { name: "铁皮药剂", desc: "防御暂时 +25，持续 30 秒" },
      magnet:   { name: "超级磁铁", desc: "场上所有道具与货币被吸向你，持续 5 秒（背包已满时消耗类道具不受吸引）" },
      rampage:  { name: "所向披靡", desc: "接下来的 3 秒朝光标方向冲刺，期间免疫所有伤害，并秒杀接触到的敌怪" },
      torch:    { name: "手电筒",   desc: "照亮鼠标方向2分钟" },
      dive:     { name: "潜水装置", desc: "使用后获得60秒水下呼吸时间" }
    }
  },
  // —— 货币系统（金点 / 晶标）——
  // 数量写入 localStorage（zhenglu_wallet），首页右上角常驻显示；局内拾取时右下角短暂滑入。
  // 掉落量 / 掉率统一受难度影响：最终值 = 基础值 × 难度（scaleByDifficulty 为 false 时不乘）
  currency: {
    signInGold: 100,              // 每日首次进入游戏自动签到的金点奖励
    home: {                       // 首页右上角货币区（金点行 + 晶标行；金点数字右侧带「+」兑换按钮）
      marginRight: 26,            // 距屏幕右边缘 (px)
      top: 30,                    // 第一行（金点）中心 y (px)
      rowH: 28,                   // 两行行距 (px)
      plusSize: 26,               // 金点右侧「+」按钮边长 (px)
      plusGap: 12                 // 「+」按钮与金点数字之间的间距 (px)
    },
    // 晶标 → 金点 兑换比率（1 个晶标 = N 金点）；首页「+」按钮进入的兑换页使用
    exchange: { white: 100, blue: 300, purple: 600, red: 1000 },
    hud: {                        // 局内右下角货币条
      holdTime: 3,                // 拾取后停留时间 (s)
      slideTime: 0.35,            // 滑入 / 滑出动画时长 (s)
      marginRight: 20,            // 距屏幕右边缘 (px)
      bottomGap: 14,              // 距「暂停」按钮上边缘的间距 (px)：保证不重叠
      lineH: 30,                  // 每行高度 (px)
      iconR: 11                   // 图标绘制半径 (px)
    },
    gold: {                       // 金点
      perScore: 30,               // 击杀得分 ÷ 该值后取整 = 小金点数量
      multMin: 0.7, multMax: 1.3, // 数量随机浮动区间
      smallSize: 10, largeSize: 20, // 小金点 / 大金点边长 (px)
      largePer: 10,               // 每 10 个小金点折成 1 个大金点（余数仍为小金点）
      life: 5,                    // 落地后存在时间 (s)，超时消失
      pickupDist: 25,             // 吸附半径 (px)：进入该范围即被吸向玩家（随后滑向右下角货币条）
      leapSpeed: 240,             // 初始弹跳速度 (px/s)
      leapGravity: 1000,          // 弹跳重力 (px/s²)
      leapCount: 3,               // 弹跳次数（之后静止）
      leapKeep: 0.55,             // 每次弹跳后竖直速度保留比例
      bobAmp: 2, bobSpeed: 3      // 静止后的轻微上下浮动：幅度 (px) / 频率
    },
    crystal: {                    // 晶标
      rarities: ["white", "blue", "purple", "red"], // 显示顺序（由常见到稀有）
      names: { white: "白色", blue: "蓝色", purple: "紫色", red: "红色" }, // 兑换页文案用
      colors: { white: "#FFFFFF", blue: "#5FB8FF", purple: "#B470FF", red: "#FF4D4D" },
      size: 15,                   // 外环边长 (px)
      innerMin: 0.42, innerMax: 1, // 内层环呼吸缩放：下限 / 上限
      bobAmp: 4, bobSpeed: 2.2,   // 上下浮动：幅度 (px) / 频率
      ringLife: 1.1,              // 圆环扩散特效单次时长 (s)
      ringMax: 34,                // 圆环扩散最大半径 (px)
      pickupDist: 25              // 吸附半径 (px)：同金点
    },
    // —— 拾取特效：进入吸附半径 → 吸到玩家身上 → 0.4s 内滑到右下角货币条 ——
    // 掉落物的三段状态：drop（场上弹跳/浮动）→ attract（吸向玩家）→ fly（屏幕空间飞向货币条）
    // 数量在「落到货币条」那一刻入账（并播放拾取音效），因此货币条上的数字是「跳」上去的
    pickupFx: {
      attractSpeed: 800,   // 吸附飞行速度 (px/s)
      arriveDist: 6,       // 视为「已吸到玩家身上」的距离 (px)
      flyTime: 0.4,        // 玩家 → 货币条的飞行时长 (s)
      flyArc: 26,          // 飞行弧线的最大偏移 (px，垂直于飞行方向)
      flyScale: 0.55       // 到达时的图标缩放（1 = 与出发时同大）
    },
    drop: {                       // 晶标掉落规则（数量与概率最后统一 × 难度）
      scaleByDifficulty: true,
      // 非攻城玩法：按当前波次（wave）判定，各稀有度独立掷骰（可同时多掉）
      normal: {
        white:  { wave: 5,  chance: 0.02 },
        blue:   { wave: 10, chance: 0.02 },
        purple: { wave: 12, chance: 0.02, minDifficulty: 1.2 }
      },
      // 攻城玩法：资源包被击破时判定（zoneIdx 从 1 起，越大越深入）
      siege: {
        white:  { chance: 0.10 },
        blue:   { chance: 0.10, zones: [2, 3] },
        purple: { chance: 0.10, zones: [3], minDifficulty: 1.2 }
      }
    }
  },
  // —— Buff / buff系统：玩家身上的状态依次显示在玩家下方 50px 处的小字列表 ——
  // 显示格式：名称 - 剩余时间秒（单位「秒」，精确到一位小数，如「中毒 - 9.7秒」）；顺序与下方定义顺序一致
  buffs: {
    ironSkin: { name: "铁皮",     color: "#FFD24A" },                        // 黄字：铁皮药剂（防御 +25，30s）
    rampage:  { name: "所向披靡", color: "#FF4D4D" },                        // 红字：所向披靡道具（免伤 + 恒速冲撞，3s）
    magnet:   { name: "磁铁",     color: "#F0B8B8" },                        // 淡红字：超级磁铁（吸附场上道具与货币，5s）
    torch:    { name: "点亮",     color: "#FFE9A8" },                        // 暖黄字：手电筒（暗夜鬼行专属，照亮鼠标方向 2 分钟）
    poison:   { name: "中毒",     color: "#5BE07A", duration: 12, dps: 1 },  // 绿字：-1HP/s 且暂停生命自然恢复
    chill:    { name: "冷冻",     color: "#5FB8FF", duration: 4, slow: 0.35 }, // 蓝字：移速 -35%（雪花精接触伤害 / 寒霜波）
    charged:  { name: "带电",     color: "#FFFFFF", duration: 3, dps: 3 },   // 白字：-3HP/s、暂停自然恢复、身上喷风暴战士同款粒子
    burn:     { name: "燃烧",     color: "#FF7A3C", duration: 15, dps: 2 },  // 橙字：-2HP/s 且暂停生命自然恢复（机关地宫「火珠」命中 15s）
    phantomCd:{ name: "幻影护符冷却", color: "#B98CFF" },                     // 紫字：幻影护符瞬移冷却剩余时间（装备且冷却中才显示）
    merman:   { name: "鱼人",     color: "#4FE0D0" },                        // 青字：潜水装置（海岛，60s 内可水下呼吸）
    listOffsetY: 50,   // 列表起始位置：玩家下方该距离 (px)
    lineHeight: 16,    // 行距 (px)
    fontSize: 13,      // 字号 (px)
    timeUnit: "秒"     // 时间单位（显示为「12.0秒」）
  },
  // —— 敌怪buff（Debuff / DoT）：玩家施加到敌怪身上的buff ——
  // 与上面 buffs（玩家自身受到的buff）是两套完全独立的数据：
  //   · 玩家的buff走全局计时器 + drawPlayerBuffs（玩家下方列出「名称 - 剩余秒」）；
  //   · 敌怪的buff走每只敌怪自己的 e.db（见 Enemy 构造器），**不在敌怪下方显示名称与时长**。
  // 键名 = e.db 的键；dps = 每秒掉血；slow = 移速降低比例（仅冷冻）；contactMult = 对玩家接触伤害倍率（仅影蚀）。
  debuffs: {
    freeze: { name: "冷冻", color: "#5FB8FF", dps: 0, slow: 0.25 },   // 移速 -25%（「寒冰屏障」挂件，被击中即附着 5s）
    shock:  { name: "带电", color: "#BFE9FF", dps: 8 },               // -8HP/s（雷霆万钧命中 5s / 麻痹球电场）
    burn:   { name: "着火", color: "#FF8A3C", dps: 5, spreadRadius: 300, spreadPerSec: 2 }, // -5HP/s + 每秒最多传染 2 只（半径 300px 内）
    shade:  { name: "影蚀", color: "#8E1B2E", dps: 15, contactMult: 0.5 }, // -15HP/s + 对玩家接触伤害减半
    poison: { name: "中毒", color: "#5BE07A", dps: 4 },               // -4HP/s（「淬毒」词条：所有攻击附带 7s）
    frostbite: { name: "冻伤", color: "#7FD8FF", dps: 5, slow: 0.4 },
    // R147「稀饭」（白饭发射器）：无持续伤害，但移速 -20% 且受到的伤害 +10%（见 slowMultOf / congeeDmgTakenMult）
    congee: { name: "稀饭", color: "#FFF1C9", dps: 0, slow: 0.2, dmgTaken: 0.1 },
    tickRate: 1          // DoT 结算粒度 (s)：每整秒扣一次血并跳一次伤害数字
  },
  // —— 开发者模式辅助 ——
  dev: {
    vortexHint: { arrowDist: 74, arrowSize: 15 } // 暗夜鬼行：开发者模式下指示暗影漩涡方位（箭头 + 中心准星 + 距离）
  },

  // —— 成就系统（首页右下角入口 + 成就页 + 游戏内滑入卡片）——
  achievements: {
    // 首页右下角入口（「成就」与「存档 / 设置 / 皮肤」共用同一套尺寸样式，由右向左依次排列）：
    // 视觉尺寸 20 × 30（图标 20 高 + 下方小字），点击进入对应页面
    badgeIndex: 2,        // 右下角排列位置（0 = 皮肤·最右，1 = 装备，2 = 成就，3 = 设置，4 = 存档·最左）
    badge: { w: 30, h: 40, iconR: 8, imgSize: 22, textSize: 12, marginX: 22, marginY: 16, hitPad: 12, gap: 34 },
    page: {
      titleSize: 40,     // 「成就」标题字号
      cardW: 620,        // 卡片宽度
      cardH: 96,         // 卡片高度
      gap: 14,           // 卡片间距
      top: 148,          // 列表可视区顶部（屏幕坐标）
      bottomPad: 96,     // 列表可视区距底部（给「返回」按钮留位置）
      catMenuY: 130,     // 「普通 | 炼狱」筛选菜单中心（R119：标题与列表之间）
      scrollStep: 70,    // 滚轮/方向键每格滚动距离 (px)
      scrollbarW: 8,     // 滚动条宽度
      cardR: 14          // 卡片圆角半径 (px)
    },
    // 游戏内解锁卡片：从屏幕右侧偏上滑入 → 打钩特效 → 停留 3s → 向右滑出
    popup: {
      w: 400, h: 100,       // 卡片尺寸
      cardR: 12,            // 卡片圆角半径 (px)
      marginRight: 26,      // 停留时距屏幕右边距
      centerYRatio: 0.3,    // 纵向位置（屏幕高度的比例，偏上）
      slideTime: 0.45,      // 滑入 / 滑出时长 (s)
      checkTime: 0.7,       // 打钩特效时长 (s)
      holdTime: 3           // 打钩后停留时长 (s)
    }
  },
  // —— 存档（首页右下角「存档」入口）：导出 / 导入 localStorage 全部内容，带校验码防篡改 ——
  save: {
    badgeIndex: 4,        // 右下角排列位置（0 = 皮肤·最右，1 = 装备，2 = 成就，3 = 设置，4 = 存档·最左）
    titleSize: 40,        // 「存档」标题字号
    btnW: 300, btnH: 64,  // 导出 / 导入按钮尺寸
    btnR: 14,             // 按钮圆角半径 (px)
    btnGap: 44,           // 两按钮纵向间距
    btnTop: 280,          // 首个按钮的纵向中心（屏幕坐标）
    descSize: 15,         // 按钮说明文字字号
    msgSize: 17,          // 结果提示字号
    reloadDelay: 1.2      // 导入成功后自动刷新页面的延迟 (s)
  },
  // —— 皮肤系统（首页右下角「皮肤」入口）：改变玩家外观，纯视觉、不影响任何判定 ——
  // 所有皮肤一律按「玩家尺寸」绘制（= CONFIG.player.radius，需放大/缩放的按各自倍率折算）；
  // 解锁状态与当前装备写入 localStorage（zhenglu_skins），条件由成就 / Boss 击败记录实时推导
  skins: {
    badgeIndex: 0,        // 右下角排列位置（0 = 皮肤·最右，1 = 装备，2 = 成就，3 = 设置，4 = 存档·最左）
    titleSize: 40,        // 「皮肤」标题字号
    cols: 5,              // 每行卡片数
    cardW: 180,           // 卡片宽 (px)
    cardH: 250,           // 卡片高 (px)
    cardR: 14,            // 卡片圆角半径 (px)
    gapX: 20,             // 卡片横向间距 (px)
    gapY: 22,             // 卡片纵向间距 (px)
    top: 140,             // 列表可视区顶部（屏幕坐标）
    bottomPad: 74,        // 列表可视区距底部（给「返回」按钮留位置；两排卡片时第二排按钮仍完整可见）
    scrollStep: 70,       // 滚轮 / ↑↓ 每格滚动距离 (px)
    scrollbarW: 8,        // 滚动条宽度
    nameSize: 19,         // 卡片内皮肤名字号
    btnW: 130, btnH: 40,  // 卡片内矩形按钮尺寸
    previewMaxScale: 2.2, // 卡片预览最大放大倍率（预览区再按皮肤占位自动收缩，保证不出框）
    lockedBall: { color: "#6E6E6E", markColor: "#D6D6D6", markSize: 16 }, // 未解锁：灰球 + 问号
    colors: { enable: "#7FE3FF", using: "#FFD700", locked: "#8A8A8A" },   // 按钮三态配色（启用/使用中/未解锁）
    trailMinStep: 3,      // 轨迹采样最小间距 (px)：霓虹拖尾 / 灾虫体节跟随共用
    trailMaxPoints: 90,   // 轨迹采样最大点数
    // 「腾灵」：3 个黄色小圆绕玩家旋转（距玩家外侧 orbGap），带拖尾
    spirit: { orbs: 3, orbRadius: 2, orbGap: 6, spinSpeed: 2.2, orbColor: "#FFE24A", trailCount: 12, trailStep: 0.02 },
    // 「风暴」：与敌怪风暴战士同款（深蓝闪烁球 + 天蓝色粒子喷发，喷发间隔用 CONFIG.storm.emitInterval）
    // 受击特效（纯视觉，不结算任何伤害）：风暴 = 屏幕顶端 stormBolts 个随机位置同时降下雷劈
    hurt: { stormBolts: 3 },
    // R136「永恒」：每 0.1s 随机换一种高亮颜色（沿用「无限」卡片的 wildColor）+ 残影抖动
    //   ★ 抖动只发生在绘制阶段（画在 x±jitter / y±jitter），玩家真实坐标与判定箱一动不动
    eternal: {
      jitter: 3,          // 本体随机偏移幅度 (px)
      ghostSpread: 6,     // 残影随机偏移幅度 (px)
      ghostAlpha: 0.34,   // 最外层残影不透明度（逐层递减 ghostFade）
      ghostFade: 0.07     // 每层残影的不透明度递减量
    }
  },
  // —— 装备系统（首页右下角「装备」入口）：自由配置武器（最多 3 件）与挂件（最多 3 个）——
  // 武器决定可用武器与 1/2/3 数字键映射；挂件装备即生效。解锁条件由成就 / 击杀记录实时推导，
  // 装备配置写入 localStorage（zhenglu_equipment）
  equipment: {
    badgeIndex: 1,        // 右下角排列位置（0 = 皮肤·最右，1 = 装备，2 = 成就，3 = 设置，4 = 存档·最左）
    titleSize: 40,        // 「装备」标题字号
    subtitleSize: 17,     // 分区标题（武器 / 挂件）字号
    cols: 3,              // 每个分区每行卡片数
    cardW: 178,           // 卡片宽 (px)
    cardH: 196,           // 卡片高 (px)
    cardR: 14,            // 卡片圆角半径 (px)
    gapX: 16,             // 卡片横向间距 (px)
    gapY: 18,             // 卡片纵向间距 (px)
    paneW: 600,           // 单个分区宽度（左武器 / 右挂件）
    paneGap: 40,          // 两分区之间的间距
    top: 180,             // 列表可视区顶部（屏幕坐标，分区标题之下）
    bottomPad: 84,        // 列表可视区距底部（给「返回」按钮留位置）
    scrollStep: 70,       // 滚轮 / ↑↓ 每格滚动距离 (px)
    scrollbarW: 8,        // 滚动条宽度
    nameSize: 18,         // 卡片内名称字号
    descSize: 13,         // 卡片内简介字号
    descLines: 3,         // 简介最多显示行数
    btnW: 116, btnH: 34,  // 卡片内矩形按钮尺寸
    maxWeapons: 3,        // 武器最多装备件数
    maxGadgets: 3,        // 挂件最多装备个数
    msgTime: 2.4,         // 警告 / 提示停留时间 (s)
    msgRise: 26,          // 警告文案在鼠标处「跳字」时上浮的距离 (px)
    // 彩虹卡（至尊四件套）：解锁后卡片描边 / 名称走流动彩虹（色相随时间平移）
    rainbowCard: {
      hueSpeed: 46,       // 色相平移速度 (°/s)
      sat: 90,            // hsl 饱和度 (%)
      light: 64,          // hsl 亮度 (%)
      stops: 6,           // 渐变分段数
      bandDeg: 300,       // 一个完整彩虹跨过的色相范围 (°)（<360 更耐看）
      lineWidth: 2.2,     // 描边宽度（普通卡 1.5）
      // R123：介绍字幕**全程自动滚动**（不再需要鼠标悬停），单程时长固定，速度由描述长度自动换算
      descScrollTime: 2.5,  // 从一头滚到另一头的时间 (s)（描述越长 → 速度越快）
      descScrollHold: 1.2   // 滚到底 / 回到顶后分别停留多久 (s)
    },
    // R133：点击卡片简介 → 游戏内弹出「全文信息框」（取代旧的按住拖拽查看方式；武器 / 挂件通用）
    descModal: {
      w: 700,               // 面板宽 (px)（窄屏时自动收窄到「屏宽 - 80」）
      pad: 26,              // 内边距 (px)
      nameSize: 21,         // 标题（武器 / 挂件名）字号
      descSize: 15,         // 正文字号
      lineH: 24,            // 正文行高 (px)
      maxHFrac: 0.88,       // 面板最高占屏高比例（正文超高才退回内部滚动）
      scrollStep: 60        // 滚轮每格滚动距离 (px)
    },
    colors: { equip: "#7FE3FF", unequip: "#FFD700", locked: "#8A8A8A" } // 按钮三态（可装备 / 已装备 / 未解锁）
  },
  // —— 首次进入装备页 / 成就页的引导信息框（"知道了"按钮，逐条弹出）——
  // 是否已看过写在 localStorage（zhenglu_seen_tips）：没有记录（新玩家 / 旧版本存档）→ 进入页面时弹一次
  tips: {
    cardW: 660,             // 卡片宽 (px)
    padX: 34,               // 左右内边距 (px)
    padTop: 30,             // 顶部内边距 (px)
    padBottom: 22,          // 底部内边距 (px)
    cardR: 16,              // 卡片圆角 (px)
    titleSize: 20,          // 标题「小提示 (1/3)」字号
    textSize: 17,           // 正文字号
    lineGap: 10,            // 正文行距（在字号之外额外加的空隙）
    titleGap: 18,           // 标题下沿到正文首行的间距 (px)
    btnW: 150, btnH: 42,    // 「知道了」按钮尺寸
    btnGap: 26,             // 正文末行到按钮顶边的间距
    btnText: "知道了",
    mask: 0.62,             // 全屏遮罩不透明度
    equip: [                // 装备页：依次弹出 3 条
      "左边是武器区域，右边是挂件区域，可以自由装卸或升级。",
      "上方有一个测试场按钮，点击进入可以测试你的装备。",
      "测试场下面有个菜单，可以切换普通和炼狱模式下的装备。炼狱的装备只能通过炼狱模式获得。"
    ],
    ach: [                  // 成就页：1 条
      "可以在上方切换普通和炼狱模式的成就。"
    ]
  },
  // —— 测试场（装备页「测试场」按钮进入）：场内一个圆形靶子，用于试武器伤害 ——
  // 靶子右侧实时显示：过去 1 秒的承受 DPS / 累计承受总伤害 / 自受击以来的平均 DPS
  // 面板下方 3 个可调项：靶子半径（滑杆）/ 靶子接触伤害（滑杆）/ 是否可被追踪武器追踪（勾选）
  testRange: {
    entryBtnW: 150, entryBtnH: 36, entryBtnGap: 22, // 装备页「测试场」按钮（标题「装备」下方居中）
    radiusMin: 10, radiusMax: 100, radiusStep: 1,  // 靶子半径可调范围 (px)
    radiusDefault: 40,                             // 初始半径 (px)
    contactMin: 0, contactMax: 200, contactStep: 1, // 靶子接触伤害可调范围
    contactDefault: 30,                            // 初始接触伤害
    spawnDistMin: 260, spawnDistMax: 420,          // 靶子初生位置：距玩家该范围内（随机方向）
    dpsWindow: 1,                                  // 「过去 N 秒 DPS」的统计窗口 (s)
    panelW: 300, panelGap: 26, panelPad: 16,       // 面板：宽 / 距靶子右缘的间距 / 内边距
    statRowH: 52,                                  // 每条数据（标签 + 大号数字）的行高 (px)
    sepH: 16,                                      // 数据区与选项区之间的分隔间距 (px)
    labelW: 78,                                    // 选项行左侧标签宽度 (px)
    sliderW: 150, sliderH: 6, sliderKnobR: 8,      // 滑杆：轨道宽 / 轨道高 / 滑块半径
    rowH: 30,                                      // 每行（滑杆行 / 勾选行）高度 (px)
    boxSize: 18,                                   // 复选框边长 (px)
    clearBtnW: 112, clearBtnH: 28, clearGap: 12,  // 「清空伤害」按钮（勾选行下方居中）
    titleSize: 15, valueSize: 13, numSize: 22      // 标题字号 / 选项字号 / 大号数字字号
  },
  // —— 局外成长（货币用途）：升级奖励刷新 / 挂件栏位 / 武器等级 ——
  // 货币一律用 drawCurrencyIcon 绘制（图标，不写「金点」「晶标」汉字）
  growth: {
    refreshCost: 50,          // 升级奖励页「刷新一组奖励」的金点消耗
    maxWeaponLevel: 5,        // 每件武器的等级上限（初始 1 级）
    gadgetSlotMax: 6,         // 挂件栏位上限
    gadgetSlotCosts: [500, 1500, 3000], // 挂件栏位 3→4 / 4→5 / 5→6 的金点消耗
    // —— 挂件区最前的宝石绿特殊卡片（「增加挂件栏位」）——
    slotCard: {
      title: "增加挂件栏位",
      btn: "增加挂件栏位",
      desc: (n) => "你目前最多能装备 " + n + " 个挂件，可以消耗金点增加此数量",
      accent: "#3FE0A0",                    // 宝石绿：边框 / 按钮 / 标题
      panel: "rgba(63,224,160,0.10)",       // 卡片底色
      cardBg: "rgba(16,44,34,0.55)",        // 确认框底色
      btnExtra: 54,                         // 特殊卡片按钮加宽量（文字含 金点图标 + 数量 + 按钮名）
      maxText: "挂件栏位已达上限（6 个）"
    },
    // —— 挂件购买确认框（花货币买下带 price 的挂件）——
    buyCard: {
      accent: "#FFD24A",                    // 金色：确认框边框 / 标题 / 确认按钮
      cardBg: "rgba(44,36,16,0.62)",        // 确认框底色
      // 装备页里「未购买」的挂件卡片：整体灰色（与「已装备」的金色区分开），
      // 只有按钮按「买得起 / 买不起」变绿 / 变红。
      cardStroke: "rgba(150,150,150,0.5)",  // 卡片描边（灰）
      cardName: "#C0C0C0",                  // 卡片名称（亮灰）
      enough: "#5FE08A",                    // 买得起：按钮绿
      short: "#FF6B6B"                      // 买不起：按钮红
    },
    // —— 武器升级子页（三按钮 + 当前 / 下一级效果）——
    page: {
      title: "武器升级",                    // 子页标题
      panelW: 700, panelH: 330,             // 中间信息面板
      accent: "#7FE3FF"
    },
    // —— 武器升级解锁的新机制参数（等级 1 全部不生效）——
    bladeThrow: {        // 能量剑 4 级：每挥舞 everySwings 次把剑扔向光标，落地绕一端旋砍 laps 圈后收回
      everySwings: 5,    // 触发出剑所需的挥砍次数
      flySpeed: 2400,    // 飞向光标速度 (px/s)
      laps: 3,           // 原地旋砍圈数
      lapTime: 0.2,      // 每圈用时 (s)（每圈播放一次 sword.mp3）
      returnSpeed: 3000, // 收回速度 (px/s)
      trailArc: 200,     // 旋砍拖尾覆盖的角长 (°)：与挥舞能量剑同款 conic 扇带，越大尾巴越长（可调）
      spinDir: 1,        // 旋砍转向：+1 顺时针 / -1 逆时针（与拖尾方向一致，可调）
      extraMult: 1.5     // 5 级：扔剑旋砍的伤害与范围额外倍率
    },
    particleRamp: {      // 粒子枪 3 级：连续射击 5s 内射速最高 +150%（受击 / 断火清空）
      rampTime: 5,       // 拉满所用时间 (s)
      maxBonus: 1.5      // 射速最大提升比例（1.5 = +150%）
    },
    particleBigBullet: 6, // 粒子枪 5 级：子弹大小倍率
    superLaser: {        // 激光炮 4 级：固定攻击循环 3s 常规激光 → 1.5s 巨型超量激光 → 1s 冷却 → 循环
      chargeTime: 3,     // ① 常规激光阶段时长 (s)（此阶段才发射普通激光）
      duration: 1.5,     // ② 巨型激光持续时间 (s)（此阶段普通激光停发；巨激光实时瞄向光标）
      cooldown: 1,       // ③ 冷却时长 (s)（不发射任何激光）
      turnRate: 60,      // 巨型激光实时转向的最大角速度 (°/s)
      width: 400,        // 判定 / 视觉全宽 (px)（半宽 = width / 2）
      tick: 0.2,         // 对接触单位造成伤害的间隔 (s)
      damage: 69,        // 每次伤害（白板伤害，另加升级 / 道具加成）
      color: "#FFE24A",  // 巨激光颜色（黄色）
      core: "#FFFFFF",   // 白热内芯
      glowMult: 1.14,    // 外层柔光宽度倍率（可调）
      glowAlpha: 0.22,   // 外层柔光不透明度（可调）
      coreStop: 0.16,    // 白芯半宽占比（0~0.5，越大芯越宽；可调）
      flashSize: 1500,    // 发射处闪光贴图 flash.png 的显示尺寸 (px)（可调）
      flashSpin: 0,      // 闪光自转速度 (rad/s)，0 = 不转
      shakePower: 9,     // 发射瞬间屏幕震动强度（并入武器 cfg，可调）
      shakeTime: 0.32    // 发射瞬间屏幕震动时长 (s)（可调）
    },
    shotgunSplash: {     // 霰弹枪 4 级：命中溅射（5 级改为等值伤害）
      radius: 150,       // 溅射半径 (px)
      softPct: 0.5       // 4 级的溅射伤害比例（5 级 = 1）
    },
    shotgunSplit: {      // 霰弹枪 4/5 级：子弹命中敌怪后爆出 min~max 颗子弹（随机方向；子子弹不再分裂）
      min: 2,            // 最少爆出数量
      max: 4,            // 最多爆出数量
      // 子子弹生成时沿「自己的飞行方向」额外推开的距离 (px)。
      // 生成点若压在母弹命中的那只敌怪体内，子子弹一出生就会立刻又打同一只（表现「根本没溅出去」），
      // 所以实际推开距离 = 该命中点半径 + 子弹半径 + 这里的余量（见 shotgunSplitBurst）。
      spawnOffset: 12
    },
    thunderOrb: {        // 雷霆万钧 4 级：每次分裂生成 3 个闪烁电球随风飘散
      count: 3, speed: 270, damage: 39, life: 2.5, radius: 12, color: "#BFE9FF"
    },
    scytheLinger: {      // 猎命镰刀 4 / 5 级：小刀片飞完残留，并可追踪最近敌怪
      time: 5,           // 残留时长 (s)
      trackSpeed: 150,   // 5 级：残留期间追踪速度 (px/s)
      tick: 0.5          // 残留期间的伤害判定间隔 (s)：每 tick 结算 1 次（同一敌怪每 tick 可再受击一次）
    },
    vortexBolt: {        // 黑漩 4 级：漩涡中周期发射追踪暗影弹
      interval: 0.3, speed: 500, damage: 28, accel: 3500, life: 3, radius: 10,
      color: "#8E1B2E", core: "#FF5C6E"
    },
    // —— 升级奖励「淬毒」：所有攻击附带中毒 ——
    poisonOnHit: { name: "淬毒", duration: 7 },   // 每次命中敌怪附带的「中毒」时长 (s)
    // —— 各武器附带的buff时长（秒）——
    thunderDebuff: 5,   // 雷霆万钧命中 → 「带电」
    shotgunDebuff: 3,   // 霰弹枪命中 → 「着火」
    spearDebuff: 7,     // 至尊征戮之矛命中 → 「着火」
    vortexDebuff: 5,    // 黑漩命中 → 「影蚀」
    // —— 升级奖励「dot流」：buff伤害与持续时间 ——
    dotStream: {
      dmgPerPick: 0.15,   // 每次选择：buff伤害 +15%（乘算叠加）
      durPerPick: 0.05   // 每次选择：buff持续时间 +5%（乘算叠加）
    },
    // —— 升级奖励「淬毒」：R124 起重复选择可叠「中毒」这一种 buff 的伤害（只加中毒，不影响其它 buff）——
    poison: {
      dmgPerPick: 0.2    // 每次重复选择：中毒伤害 +20%（乘算叠加）
    },
    // —— 升级奖励「副手武器」：每隔一段时间额外使用另一把已装备武器 ——
    offhand: {
      interval: 5,       // 触发间隔 (s)（使用的那 1s 不计入间隔）
      duration: 1,       // 每次使用时长 (s)（此间主武器照常攻击）
      step: 0.5,         // 每次重复选择：间隔缩短量 (s)
      minInterval: 1     // 间隔下限 (s)
    },
    // —— 升级奖励「高效续航」：伤害减免 ——
    sustain: {
      reduce: 0.08,      // 每次选择：伤害减免 +8%
      max: 0.8           // 减免上限 80%
    }
  },
  // —— 视野缩放（战场右下角滑杆 /「+」「-」键）：viewZoom = 世界放大倍率 ——
  // min = 拉远（看到更多、更远），max = 放大（看到更少、更近）；1 = 默认
  view: {
    min: 0.7, max: 1.5, step: 0.05,  // 范围与步长（滑杆 / 按键共用）
    trackW: 150,                     // 滑杆轨道宽 (px)
    gapToPause: 28                   // 与「暂停」按钮左边缘的缝宽 (px)（须容下右端「近」字标签）
  },
  // —— 挂件参数（装备即生效；键名 = GADGETS[].id）——
  gadget: {
    shoes: { speedMult: 1.2 },      // 「疾风跑鞋」：移速倍率
    medal: { damageMult: 1.1 },     // 「力量勋章」：输出伤害倍率
    gloves: { crit: 0.18 },         // 「暴力手套」：暴击率 +18%
    armor: { armor: 6 },            // 「粗制铠甲」：防御加成
    fineArmor: { armor: 10 },        // 「精制铠甲」：防御加成
    remedy: { regen: 0.5 },         // 「自愈手环」：+0.5 生命/秒
    gel:   { maxHpPct: 0.25 },      // 「生命胶质」：生命上限 +25%（在「基础生命 + 其他固定加成」之上乘算）
    steelSkin: { damageReduce: 0.14 }, // 「耐磨钢皮」：受到的所有伤害减少 14%（独立于「高效续航」的一层乘算减免）
    shield: { picks: 1 },           // 「盾牌」：举盾次数（抵消率档位）
    goldMagnet: { pickupRange: 120 }, // 「吸金磁」：货币吸附半径提升至 120px
    greed: { goldDrop: 0.25 },      // 「贪婪证」：敌怪金点掉落数量 +25%
    frost: {                        // 「寒冰屏障」
      slow: 0.25,                   // 被击中的敌怪移速降低比例
      slowTime: 5,                  // 减速持续时间 (s)
      burstRadius: 200,             // 受击冰爆半径 (px)
      burstDamage: 60               // 受击冰爆伤害
    },
    phantom: {                      // 「幻影护符」：瞬移到光标位置（瞬移后镜头平滑追上，不瞬切）
      cooldown: 5,                 // 冷却时间 (s)
      camTime: 0.5,                 // 镜头追上耗时 (s)：匀减速（ease-out）拉过去
      afterimage: 14                // 起点 / 终点各留下的残影粒子数（纯视觉）
    },
    helmet: {                       // 「特种头盔」：复合加成
      armor: 3,                     // 防御 +3
      damageMult: 1.12,              // 输出伤害 +12%
      crit: 0.1                    // 暴击率 +10%
    },
    evilBracer: {                   // 「邪恶臂环」：玩家对敌怪造成的buff（DoT）伤害翻倍
      debuffMult: 2,                // buff伤害倍率（乘在 dps 上）
      unlockScore: 30000            // 解锁条件：任意玩法最高分达到该分数
    },
    // —— 至尊四件套（彩虹卡）：效果全部复用既有机制，只是把若干挂件的加成合并到一起 ——
    barbarianCore: {                // 至尊野蛮核心：进攻向
      damageMult: 1.22,             // 输出伤害 +22%
      crit: 0.28,                   // 暴击率 +28%
      debuffMult: 3                 // 「所有 buff 伤害」×3（与邪恶臂环的 ×2 乘算）
    },
    sovereignCore: {                // 至尊统御核心：防御向
      armor: 25,                    // 防御 +25
      regen: 0.5,                   // 每秒额外回复 0.5 生命
      baseHp: 150,                  // 基础最大生命值改为 150（原 CONFIG.player.maxHp）
      maxHpPct: 0.5,                // 最大生命值 +50%
      damageReduce: 0.14            // 受到的所有伤害 -14%（与耐磨钢皮同层，独立乘算）
    },
    flashCore: {                    // 至尊闪灵核心：机动向
      speedMult: 1.4,               // 移速 +40%
      dashCdMult: 0.5,              // 冲刺冷却减半
      phantomCd: 5                  // 瞬移冷却 5s（覆盖「幻影护符」的冷却）
    },
    utilityCore: {                  // 至尊化险核心：工具向
      pickupRange: 120,             // 货币拾取范围提升（与吸金磁同值）
      goldDrop: 0.25,               // 敌怪掉落金点数量 +25%
      crystalDrop: 0.25,            // 敌怪掉落晶标概率 +25%
      breath: 10,                   // 水下呼吸时长 +10s
      nightVisMult: 2               // 暗夜可见度翻倍（圆形可见区与手电筒射程同时放大）
    },
    // —— 炼狱区新增 3 件：解锁条件来自「炼狱模式击杀记录」（achData.monstersPurg）——
    chargeShield: {                 // 冲锋之盾：冲撞向
      armor: 10,                    // 防御 +10
      dashDamage: 200               // 冲刺撞击伤害（与升级奖励「撞死他们」取较大值，不互相覆盖）
    },
    rainUmbrella: {                 // 弹雨之伞：擦弹蓄能
      radius: 50,                   // 细圆环半径 (px)：环内存在敌怪 / 敌方弹幕即蓄能
      gain: 10,                      // 每次蓄能的能量 (%)
      sameTargetGap: 1,             // 同一个敌怪 / 敌方弹幕每秒只能提供 1 次能量 (s)
      maxEnergy: 100,               // 能量上限 (%)
      perStep: 5,                   // 每 perStep% 能量
      bonusPerStep: 0.01,           // → 提供 bonusPerStep 的伤害与暴击率加成（100% 时 +20%）
      ringWidth: 1.6,               // 细圆环线宽 (px)
      ringAlpha: 0.5,               // 细圆环基础不透明度
      ringColor: "#8FE3FF",         // 细圆环颜色（能量越高越亮）
      fullColor: "#FFE066"          // 能量满时的圆环颜色（下一次受击将被完全抵消）
    },
    gongBrick: {                    // 地宫之砖（R142）：召唤地宫机关三件套保护玩家
      orbs: {                       // (1) 环绕火珠：机关火珠同款外观与判定，绕玩家公转
        count: 2,                   // 数量
        orbitR: 64,                 // 环绕半径 (px)
        spin: 150,                  // 公转角速度 (°/s)
        damage: 100,                // 触碰敌怪伤害
        burn: 4,                    // 「着火」时长 (s)
        hitCd: 0.5,                 // 同一敌怪两次受击的最小间隔 (s)
        bulletClear: true           // 消除碰到的敌方弹幕
      },
      venom: {                      // (2) 复仇毒炮：受击时发射，追踪最近的敌怪
        speed: 250,                 // 弹速 (px/s)（机关毒炮同款）
        damage: 300,                // 命中伤害
        poison: 8,                  // 「中毒」时长 (s)
        turnRate: 225,              // 最大转向角速度 (°/s)（机关毒炮同款）
        radius: 11,                 // 弹体半径 (px)（机关毒炮同款）
        life: 8,                    // 最长存活 (s)（超时原地炸掉，纯视觉）
        blastR: 90                  // 视觉爆炸半径 (px)（毒炮爆炸环缩小版，不结算敌怪伤害）
      },
      laser: {                      // (3) 迷你激光机关：跟随玩家，按住左键朝光标持续照射
        damage: 25,                 // 每次结算伤害
        tick: 0.1,                  // 结算间隔 (s)
        width: 8,                   // 激光宽度 (px)
        range: 3000,                 // 射程 (px)
        offsetY: -46,               // 跟随点相对玩家的纵向偏移 (px)
        accel: 750,                 // 跟随加速度 (px/s²)（光之侍卫同款运动：加速度+阻尼收敛）
        maxSpeed: 900,              // 跟随速度上限 (px/s)
        damping: 0.75,              // 阻尼（每秒保留的速度比例）
        color: "#A8E3FF",           // 激光颜色（机关激光同款）
        baseR: 14                   // 机关底座半径 (px)
      }
    }
  },
  // —— 首页底部按钮行：「退出游戏」+「游戏规则」并排（左 / 右）——
  // 两按钮总宽 = 上方卡片宽（SELECT_LIST.cardW）；中间 heroGap 为缝宽。
  // 「游戏规则」保持灰 ↔ 白 1s 周期闪烁；「退出游戏」为常亮白框按钮。
  startHero: {
    ruleGap: 26,        // 按钮行与上方玩法列表的间距
    ruleH: 50,          // 按钮高
    ruleR: 14,          // 圆角半径 (px)
    ruleTextSize: 26,   // 字号
    ruleFlashGray: 150, // 闪烁：灰 ↔ 白（灰端灰度值 0~255，白端恒 255）
    ruleFlashCycle: 1,  // 闪烁周期 (s)
    heroGap: 20         // 「退出游戏」与「游戏规则」之间的缝宽 (px)
  },

  // —— 「盾牌」（生存-经典玩法的升级奖励）：按住举盾键举盾 ——
  // 盾牌朝鼠标方向罩在玩家外侧（1/3 灰色圆弧 + 中点红色菱形宝石）；举盾期间无法攻击；
  // 敌方从举盾方向打来时按抵消率减免伤害：首次 50%，每重复选择 +20%，至多 90%
  // 键位：CONFIG.controls.shield（默认 鼠标右键；独立键位，避免右键手势干扰）
  shield: {
    baseBlock: 0.75,        // 首次获得的抵消率
    stepBlock: 0.1,        // 每次重复选择递增
    maxBlock: 0.95,         // 抵消率上限
    arcDeg: 120,           // 圆弧张角（120° = 1/3 圆）
    radiusGap: 12,         // 圆弧半径 = 玩家半径 + 该值（罩在玩家外侧）
    lineWidth: 5,          // 圆弧线宽
    color: "#9A9A9A",      // 圆弧颜色（灰）
    gemColor: "#E2263B",   // 圆弧中点宝石颜色（红）
    gemSize: 4.5           // 宝石尺寸（迷你菱形半对角线）
  },
  // —— 生存模式「攻城玩法」：横 8000 × 纵 1800 的长条战场，5 个区域层层深入 ——
  // 仅攻城玩法生效（playStyle === "siege"）：分区刷怪 / 六边形资源包 / 分区经验、
  // 墙壁阻挡玩家（不挡弹幕与敌怪）、三级敌区中心的核心水晶
  siege: {
    arena: { width: 10800, height: 1800 },   // 攻城玩法战场尺寸（其余模式用 CONFIG.arena 默认值）
                                            // （防止按住冲刺 / 键位卡住自动连发冲刺时贴着墙每帧一跳 200 地拆家）
    longTextLife: 2,                        // 长跳字（资源包经验 / 水晶强化）持续时间 (s)
    // 安全区正中央的大号绿字提示（引导玩家往右推进）
    safeHint: { text: "往右。", fontSize: 70, alpha: 0.25 },
    // 区域宽度权重：三级敌区横向宽度翻倍（总宽仍 8000 → 其余 4 区各占 1/6）
    zoneWeights: [1, 1, 1, 1, 2],
    wall: {
      thickness: 48,                        // 墙厚 (px)：沿厚度叠 3 层砖，每层 16px
      hp: [2500, 4000, 10000],              // 从左到右 3 堵墙的血量（过渡|一级、一级|二级、二级|三级）
      color: "#BEBEBE",                     // 墙体碎块 / 粒子颜色
      brickLayers: 3,                       // 砖层数（沿墙厚方向叠 3 层）
      brickHeight: 30,                      // 单块砖高 (px)
      mortar: 3,                            // 砖缝宽 (px)
      brickGray: "#9B9B9B",                 // 灰砖
      brickWhite: "#EDEDED",                // 白砖
      mortarColor: "#2B2B2B"                // 砖缝底色
    },
    pack: {
      spawnInterval: 15,                    // 每个区域内每隔 15s 刷新 1 个资源包（只给玩家所在区域计时）
      damageStepFrac: 1 / 3,                // 每损失 33% 血量强制刷新一批敌怪
      radius: 46,                           // 六边形外接半径（绘制与命中判定共用）
      hpBarOffset: 30,                      // 血条相对中心的上偏移
      color: "#8FA8C8",                     // 资源包颜色
      spawnFxTime: 0.8,                     // 生成特效时长 (s)：六边形轮廓由大缩到原位 + 本体弹出
      spawnFxColor: "#7FE7FF",              // 生成特效颜色（青）
      spawnFxParticles: 22,                 // 生成瞬间迸射的粒子数
      spawnFxGlow: 26                       // 生成瞬间的本体光晕（shadowBlur）
    },
    crystal: {
      radius: 120,                          // 核心水晶六边形外接半径（巨型）
      damageStep: 5000,                     // 每承受 5000 伤害
      enemyBuffPerStep: 0.1,                // 每跨过一档：敌怪属性 +10%
      // 核心水晶生命无限、不可攻破（攻城玩法是无尽模式，只会不断累积承伤并"震动强化"敌怪）
      spinRate: 0.35,                       // 缓慢自转角速度 (rad/s)
      color: "#7A0B1C",                     // 深红水晶本体
      glowColor: "#FF2A3C"                  // 幽红光芒
    },
    // 5 个区域（左 → 右）：背景色相 绿 / 灰 / 黄 / 橙 / 红
    // spawnBase + 区域内当前怪物数 × spawnPer = 下一次刷怪间隔 (s)
    zones: [
      { id: "safe", name: "安全区",   hue: 120, sat: 55, light: 5, healRate: 10, xpRate: 0,
        spawnCap: 0,  spawnBase: 0,   spawnPer: 0,   types: [],   hpMult: 1, dmgMult: 1,   killXpRatio: 0,    pack: null },
      { id: "mid",  name: "过渡区",   hue: 0,   sat: 0,  light: 6, healRate: 0,  xpRate: 0.5,
        spawnCap: 6,  spawnBase: 0.5, spawnPer: 1,   types: ["chaser", "dasher"],   hpMult: 1, dmgMult: 1,   killXpRatio: 0.02,
        pack: { hp: 300,  max: 3, summon: ["chaser", "dasher"], xp: 50 } },
      { id: "lv1",  name: "一级敌区", hue: 55,  sat: 70, light: 6, healRate: 0,  xpRate: 1,
        spawnCap: 9,  spawnBase: 0.5, spawnPer: 0.5, types: ["chaser", "dasher", "shooter"],   hpMult: 2, dmgMult: 1.5, killXpRatio: 0.05,
        pack: { hp: 800,  max: 4, summon: ["chaser", "shooter", "dasher"], xp: 100 } },
      { id: "lv2",  name: "二级敌区", hue: 25,  sat: 80, light: 6, healRate: 0,  xpRate: 1,
        spawnCap: 12, spawnBase: 0.4, spawnPer: 0.4, types: ["chaser", "dasher", "shooter"],   hpMult: 5, dmgMult: 2,   killXpRatio: 0.08,
        pack: { hp: 1500, max: 5, summon: ["chaser", "shooter", "dasher", "dasher", "titan"], xp: 180,
          // 炼狱：飞驰怪 + 射手 + 风暴战士
          summonPurg: ["dasher", "shooter", "storm"] } },
      { id: "lv3",  name: "三级敌区", hue: 0,   sat: 85, light: 6, healRate: 0,  xpRate: 2,
        spawnCap: 15, spawnBase: 0.3, spawnPer: 0.3, types: ["chaser", "dasher", "shooter", "titan"], hpMult: 8, dmgMult: 3, killXpRatio: 0.12,
        pack: { hp: 3500, max: 5, summon: ["chaser", "shooter", "dasher", "titan", "bladedancer"], xp: 350,
          // 炼狱：追猎者 + 射手 + 飞驰怪 + 任意 1 个迷你 boss（PACK_SUMMON_MINIBOSS 在生成时随机展开）
          summonPurg: ["chaser", "shooter", "dasher", PACK_SUMMON_MINIBOSS] } }
    ]
  },
  controls: {
    dash: "shift",         // 冲刺键（默认 Shift，可在首页-设置中自定义）
    shield: "mouse2",      // 举盾键（默认 鼠标右键，按住举盾；可在首页-设置中自定义；右键被 guard 拦截默认行为，但事件仍送达游戏）
    phantom: "f",          // 「幻影护符」瞬移键（默认 F，可在首页-设置中自定义）
    pause: "p",            // 暂停键（默认 P，仅作快捷键；战场右下角另有「暂停」按钮）
    restart: "r",          // 重来键（默认 R，结算界面生效）
    badgeIndex: 3,         // 右下角排列位置（0 = 皮肤·最右，1 = 装备，2 = 成就，3 = 设置，4 = 存档·最左）
    // R135：设置页左半边的游戏设置（原「控件」页只有右半边的按键绑定）
    //   全部写进 localStorage（zhenglu_settings），进出游戏不用重设
    defaults: {
      volume: 0.8,           // 音效总音量 0~1（滑杆显示 0~100%；R145：默认 80%）
      dashMode: "cursor",    // 冲刺模式："cursor" 朝光标 / "move" 朝移动方向（原「按 C 切换」已移除）
      weaponFxAlpha: 1,      // 玩家武器 / 弹幕 / 特效的不透明度 0~1（100%）
      shakeOn: true          // 是否启用全部震屏
    },
  },

  // —— 浏览器误触防护（游戏内统一拦截：右键菜单 / 文本选择 / 页面缩放 / 快捷键 / 拖放）——
  // 目的：把浏览器级操作从玩家的「误触」中隔离出去；游戏自身的按键（字母 / 数字 / 方向键 /
  // Esc / Enter / Space / Shift 等）一律放行，见 blockedBrowserKey()。
  guard: {
    enabled: true,          // 总开关（false = 全部解禁，方便排查"按键没反应"）
    blockContextMenu: true, // 右键菜单（顺带屏蔽右键手势的来源）
    blockSelection: true,   // 文本选择 / 复制拖选
    blockDragDrop: true,    // 把图片 / 文件拖进页面触发导航
    blockZoom: true,        // Ctrl + 滚轮页面缩放
    blockZoomKeys: true,    // Ctrl + 加/减/0 页面缩放
    blockHotkeys: true,     // F5 / Ctrl+R / F12 / Ctrl+Shift+I·J·C / Ctrl+A·C·X·V·P·S·U·N·T·W / F1·F3·F6·F7（F11 不拦，见 autoFullscreen）
    blockMiddleClick: true, // 中键自动滚动（"自动滚动"圆盘）
    blockRightDrag: true,   // 右键按下/抬起/辅助点击：吃掉默认行为，尽力掐灭右键手势（划线 + 右键菜单弹出）
    blockDoubleClick: true, // 双击选中（补充 user-select 之外的兜底）
    autoFullscreen: true    // 打开游戏即尝试进入全屏（浏览器要求用户手势 → 加载时先试一次，
                            //   失败则在玩家第一次点击/按键时自动补上；F11 原生全屏不受拦截）
  },

  // —— 暗夜鬼行（playStyle === "night"）：9000×9000 战场 + 极限能见度的恐怖生存 ——
  night: {
    arena: { width: 9000, height: 9000 }, // 战场长宽均 9000px（仅本模式）
    visRadius: 400,       // 玩家能见半径（px）：边缘平滑过渡到黑暗
    torch: { duration: 120, coneHalfDeg: 22.5, range: 1500, edgeDeg: 5 }, // 手电筒：照亮鼠标方向 2 分钟、45° 夹角（±22.5°）、边缘平滑带 5°
    extraItemSpawns: 3,   // 道具刷新量比道具玩法多 3 个
    phantom: {            // 幻灵（追击行为与风暴战士一致：复用 CONFIG.storm 的 accel/damping/maxSpeed）
      hp: 600, contactDamage: 75, score: 250, kbResist: 0.9, radius: 18,
      unlockWave: 3, poolWeight: 2, wakeDist: 350, idleLife: 15,
      bodyColor: "#3A3A3E", eyeGlow: "#FF2A2A",
      trailStep: 0.035, trailLen: 14,            // 红眼拖尾：记录步长 (s) 与点数
      deathBlastRadius: 300, deathBlastDamage: 55, // 死亡自爆：半径内对玩家造成的伤害（固定值，不随难度/波次成长）
      deathBlastLife: 0.45                       // 自爆冲击环特效时长 (s)
    },
    vortex: {             // 暗影漩涡（全程存在、不计入剩余敌怪数）
      cornerInsetMin: 300, cornerInsetMax: 900,  // 生成点距战场角落的内缩范围（不在角上）
      r0: 250, rGrowPerWave: 15, growTime: 5,    // 10 波前：150px 起步、每过 1 波在 5s 内膨胀 10px
      texScale: 2.0, spinSpeed: 200,             // 贴图半径 = 碰撞半径 ×2.0；贴图自转 200°/s
      contactDamage: 210,
      midWave: 10, midR: 600, midSpeed: 50, speedPerWave: 5,  // 10 波：5s 内膨胀到 midR；50px/s 追玩家、每波 +5
      lateWave: 18, lateR: 900, lateSpeed: 125,  // 18 波：5s 内膨胀到 lateR（叠加红眼）；移速固定 125
      scoreStep: 5000,                           // 每累计受到 5000 伤害释放一次技能
      scoreStepPurg: 20000,                      // R125：炼狱模式里改为每 20000 承伤放一次技能
      punishShakePower: 16, punishShakeTime: 1,  // 释放技能时剧烈震屏 1s
      invulnAfterCast: 3,                        // 释放技能后 3 秒无法受击
      chaseSpeed: 330, chaseTime: 5,             // 技能③：以 330px/s 追逐玩家 5 秒
      bloodBullets: 55, bloodAngleJitterDeg: 35, bloodSpeedMin: 200, bloodSpeedMax: 600, // 技能①：凝视之瞳同款血弹
      bloodDamage: 55,                            // 技能①：血弹伤害（固定值，不随难度/波次）
      summonPhantoms: 4,                          // 技能②：漩涡附近生成 4 只直接惊醒的幻灵
      // —— 投掷脉冲：把靠近漩涡中心的敌怪「扔」向玩家 ——
      // 给敌怪叠加一个指向玩家的速度矢量（初速 throwSpeed，throwTime 秒内线性衰减完，位移与角度均不受其它逻辑影响）
      throwR: 0.35,          // 作用半径 = 碰撞半径 × 该倍率（距中心较近的敌怪才会被扔）
      throwSpeed: 1200,      // 速度矢量初值 (px/s)
      throwTime: 2,          // 衰减时长 (s)：初速线性衰减到 0
      throwMinWave: 1,       // 起始生效波次（全程有效）
      // —— 被漩涡接触杀死时的专属死亡动画：螺旋吸入正中心 → 黑化 → 在巨大力量下炸成碎片 ——
      deathSuckTime: 1.75, deathSuckSpin: 1.25,   // 吸入时长 (s) / 吸入过程中绕中心旋转的圈数
      deathDarkTime: 1.2,                         // 抵达中心后的「黑化」时长 (s)：身体被暗影逐渐吞没
      deathDarkAura: 110, deathDarkTremble: 6,    // 黑化暗影光晕最大半径 (px) / 黑化期的颤抖幅度 (px)
      deathBoomHold: 1.5,                         // 炸裂后结算画面额外延后出现的时间 (s)（动画长，别提前弹结算）
      deathFragments: 46,                         // 炸开的碎片数量
      deathFragSpeedMin: 200, deathFragSpeedMax: 720, deathFragLife: 0.95,
      deathShakePower: 25, deathShakeTime: 0.6    // 炸开瞬间的剧烈震屏
    },
    // —— 终极 boss「暗魇」：炼狱 + 暗夜鬼行 第 30 波登场（该波不刷怪）——
    // 血量 / 伤害吃难度，不吃炼狱 8 倍血量与波数成长（数值直接写在本配置里）
    anmian: {
      bossWave: 30,              // 第 30 波现身（该波不刷怪、也不刷迷你 boss）
      hp: 234600,                // 基础血量 × 难度
      bossR: 400,                // boss 阶段碰撞半径 (px)
      contactDamage: 210,        // 接触伤害：本体撞到玩家按漩涡同款 210 结算（× 无，固定值）
      introShrinkTime: 2,        // 开场：半径在 2 秒内缩到 bossR
      spawnOffset: 700,          // 登场瞬移：玩家上方 700px
      teleOutTime: 0.1,          // 瞬移：原地缩没 (s)
      teleInTime: 0.1,           // 瞬移：目标位置从 0 放大 (s)
      teleShakePower: 16, teleShakeTime: 0.35, // 瞬移时的屏幕震动
      telePad: 80,               // R143：瞬移落点距战场边缘的最小内缩 (px)（越界就绕玩家镜像到另一侧）
      introWait: 1,              // 血条亮出前 / 充满后的等待 (s)
      hpFillTime: 2,             // 血条 0 → 满 的充能动画时长 (s)（与镜头拉近同时进行）
      lookTime: 2,               // 镜头拉向暗魇的时长 (s)（与血条充能同时；之后停住 → 标题 → 拉回）
      lookBackTime: 0.45,        // 镜头拉回玩家的时长 (s)
      lookK: 0.9,                // 镜头拉近强度（0 = 玩家，1 = 暗魇中心）
      // 登场标题：「究级存在 暗魇」从右飞入 → 停 2s → 左飞出（眼睛喷粒子同一时刻开始）
      title: { text: "究 级 存 在 · 暗 魇", flyTime: 0.6, holdTime: 2, size: 58, color: "#FF2A3C" },
      // 双眼喷出的红色粒子：纯色大红 / 大半径 / 喷得远；位置按贴图里红色眼块的实测中心
      eyeFx: { dx: 0.05, dy: 0.017, rMin: 15, rMax: 23, speedMin: 380, speedMax: 900, lifeMin: 0.5, lifeMax: 0.9, color: "#FF0000" },
      chaseSpeed: 200,           // 招与招之间向玩家移动 (px/s)
      afterVoid: 1.5,            // 招式①结束后到下一招的等待 (s)
      // ① 虚空弹：中心连喷 50 颗白色弹 → 匀减速飞到玩家附近 → 停 0.5s → 150px 内爆炸 85 伤
      voidShot: {
        count: 20, interval: 0.3,  // 喷射数量 / 间隔 (s)
        travelTime: 0.5,           // 匀减速飞行时长 (s)
        fuse: 0.5,                 // 到位后的引信等待 (s)
        boomR: 120, dmg: 85,       // 爆炸半径 / 伤害（× 难度）
        r: 17,                     // 弹体半径 (px)
        minDist: 10, maxDist: 600, // 落点距玩家的距离范围 (px)
        trailLen: 9                // 拖尾采样点数量
      },
      // ② 暗影吞噬：延长线「远离玩家」一侧连生 50 颗红色石头 → 以 700px/s 被吸向中心（途中必然扫过玩家）
      devour: {
        count: 50, interval: 0.1,  // 生成数量 / 间隔 (s)
        rockR: 26, dmg: 105,       // 石头半径 / 接触伤害（× 难度）
        pullSpeed: 500,            // 吸向暗魇中心的速度 (px/s)
        jitter: 700,               // 生成位置相对延长线的随机浮动幅度 (px)
        spawnGap: 900              // 沿延长线方向、从玩家向「远离暗魇」一侧铺开的生成跨度 (px)
      },
      // ③ 暗影射线：出招瞬间锁定起始位置（玩家一侧 1500px 起，每隔 300px 一道，宽 200，存在 1 秒）
      ray: {
        count: 8, interval: 0.7,  // 道数 / 生成间隔 (s)
        width: 150, life: 1,       // 射线宽度 / 存在时长
        startDist: 1500, step: 360,// 第一道距锁定点的距离 / 每道之间的间隔
        dmg: 105,                   // 伤害（× 难度）
        moteCount: 34,             // 射线内部涌动粒子数量（基准；粗射线见 moteCountPerKpx）
        moteRMin: 9, moteRMax: 22, // 涌动粒子半径范围（大粒子 + 模糊发光）
        moteSpeed: 1600,            // 涌动粒子沿射线上行的速度 (px/s)
        // R128：粒子数量 / 半径随射线粗细等比放大 —— 2000px 的终灭射线才不会显得「几颗小点在飘」
        moteCountPerKpx: 145,       // 每 1000px 射线宽度配的粒子数
        moteSizePerKpx: 10,        // 每 1000px 射线宽度叠加的粒子半径 (px)
        moteAmpPerKpx: 18,         // 每 1000px 射线宽度叠加的横向摆幅 (px)
        moteAlpha: 0.62,           // 涌动粒子基础不透明度（紫 0.62 / 白 0.5）
        // R131：取消「玩家身后遮挡」—— 射线一律整根绘制（遮挡区的绘制方向难以做对，收益也低）
        // R129：盾牌扛住射线时的反弹火花（每次格挡迸射的粒子数 / 散布 / 速度 / 大小）
        blockSparks: 14,           // 单次格挡迸射的粒子数
        blockSparkSpread: 1.15,    // 扇形散布半角 (rad)
        blockSparkSpeedMin: 320, blockSparkSpeedMax: 980,
        blockSparkLifeMin: 0.22, blockSparkLifeMax: 0.5,
        blockSparkRMin: 2.5, blockSparkRMax: 6
      },
      // ④ 幻灵仪式：玩家上下左右各 1500px 处生成 1 只直接苏醒的幻灵
      ritual: { dist: 1500, wait: 5 },
      // 血条（屏幕正上方，全程暗红色）
      hpBar: {
        w: 760, h: 26, r: 13, top: 34,
        nameSize: 22, hpSize: 15, nameGap: 10,
        bg: "#1C0507", fill: "#8E0E16", fillTop: "#C4161F", edge: "#4A0A10", text: "#FFB3B3"
      },
      // 登场前屏幕上方闪烁的预警红字
      warn: { y: 120, size: 30, flashSpeed: 7, color: "#FF2A3C", text: "距 离 祂 的 降 临 还 剩 " },
      // R127 尾杀「终灭暗影射线」：血量降到 1 锁血 → 蓄力 6s → 射出贯穿全场的粗射线
      finisher: {
        hpLock: 1,                 // 血量降到该值即锁血、开始蓄力
        chargeTime: 6,             // 蓄力时长 (s)
        warnLead: 2,               // 蓄力完成前多少秒开始播 superAttack.mp3 + 头顶跳字
        warnText: "准备举盾！",
        warnSize: 34,
        rayDamage: 280,            // × 难度
        rayWidth: 1000,            // 射线粗细 (px)
        rayLife: 12,               // 射线存在时长 (s)
        chargeParticles: 6,        // 每帧（1/120s）汇聚粒子数
        orbitDelay: 3,             // 射线射出后多少秒开始绕玩家转
        orbitOmegaMax: 1.15,       // 绕转角速度上限 (rad/s)
        orbitOmegaAccel: 0.13,     // 角速度增长 (rad/s²)
        orbitDist: 600,            // 绕转半径 (px)
        whiteout: 2,               // 结束前多少秒整屏泛白 (s)
        shake: 5
      },
      // 招式之间瞬移完成后等待多久再出招 (s)
      skillDelay: 1,
      // R129：两阶段战斗（血量 ≤ phase2HpPct × 上限 → 二阶段）
      //   一阶段：技能池不含「暗影吞噬」，其余技能强度不变
      //   二阶段：全技能 + 虚空弹数量翻倍 / 间隔减半 / 射线加一组横向的
      phase2HpPct: 0.5,
      phase2: {
        voidCountMult: 2,          // 虚空弹数量 ×2
        voidIntervalMult: 0.5,     // 虚空弹间隔 ×0.5
        rayExtraAxis: true,        // 暗影射线每拍「一竖 + 一横」同时生成（R130）
        rayExtraCount: 10          // （保留字段，R130 起横向道数恒等于竖向道数）
      },
      // R131：暗魇败亡后的「征戮 · 光明」收尾（取代原来的关窗口 + 弹「错误」框）
      ending: {
        whiteFade: 2.4,            // 尾杀泛白渐渐隐去的时长 (s)
        titleDelay: 0.6,           // 泛白开始后多久大字开始浮现 (s)
        titleFade: 1.8,            // 大字浮现时长 (s)
        titleText: "征 戮 · 光 明",
        titleSize: 92,
        titleY: 0.24,              // 大字纵向位置（屏幕高度比例）
        rainDuration: 30,          // 奖励雨总时长 (s)
        rainRampUp: 10,            // 前 10s 雨量线性变大
        rainRampDown: 10,          // 后 10s 雨量线性变小
        rainMaxRate: 60,           // 雨量峰值（个 / 秒）
        rainTailWhite: 3,          // 最后 3s 屏幕再次泛白 (s)
        // R132：奖励雨是真的掉在战场上的实体（不是屏幕空间动画）——
        //       落点取玩家周围一圈，先「从天而降」（高度 h 递减），落地后才能走过去捡
        rainSpawnMin: 260,         // 落点距玩家的最小距离 (px)
        rainSpawnMax: 1100,        // 落点距玩家的最大距离 (px)
        rainHeightMin: 520,        // 出场高度（视觉上从空中落下）(px)
        rainHeightMax: 900,
        rainFallSpeedMin: 900,     // 下落速度 (px/s)
        rainFallSpeedMax: 1300,
        groundLife: 6,             // 落地后还能捡多久 (s)，超时消失
        groundFade: 0.9,           // 落地后最后 N 秒淡出 (s)
        pickupRadius: 46           // 拾取半径（玩家中心 → 奖励中心）
      }
    },
    horrorGapMin: 12, horrorGapMax: 25          // horror 氛围音随机间隔 (s)
  }
};
// 凛冽：剑体结构与挥砍特效直接沿用能量剑（只换刀体贴图与数值），避免同一套参数两处维护
CONFIG.weapons.frostblade.sword = CONFIG.weapons.blade.sword;
CONFIG.weapons.frostblade.fx = CONFIG.weapons.blade.fx;

/* ============================================================
 * 工具函数
 * ============================================================ */
const TAU = Math.PI * 2;
// 常规战场尺寸快照（攻城玩法会临时把 CONFIG.arena 改成 8000×1800，切回其它模式时恢复这两个值）
const DEFAULT_ARENA = { width: CONFIG.arena.width, height: CONFIG.arena.height };
const rand = (min, max) => min + Math.random() * (max - min);
const clamp = (v, lo, hi) => v < lo ? lo : (v > hi ? hi : v);
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
// 伤害浮动系数：0.75x ~ 1.3x（敌我通用）
const damageVariance = () => rand(CONFIG.damage.varianceMin, CONFIG.damage.varianceMax);
// 血量比例 → 颜色（血条与血量数字通用：满血绿 → 空血红，与敌怪血条同一套渐变）
const hpFracColor = (frac) => `hsl(${Math.round(120 * clamp(frac, 0, 1))}, 80%, 55%)`;

/* ============================================================
 * Canvas 初始化与自适应（devicePixelRatio 缩放，高分屏不模糊）
 * ============================================================ */
const canvas = document.getElementById("game");
// R135：改成 let —— 「武器特效不透明度」<100% 时要把这一段绘制临时搬到离屏画布上整体合成，
//   切换期间所有绘制函数读到的 ctx 都是离屏上下文（用完立刻切回）。
let ctx = canvas.getContext("2d");
let W = 0, H = 0; // 屏幕（视口）尺寸，CSS 像素；游戏逻辑一律使用世界坐标（见 CONFIG.arena）

function resize() {
  const dpr = window.devicePixelRatio || 1;
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // 逻辑坐标系始终为 CSS 像素
}
window.addEventListener("resize", resize);
resize();

/* ============================================================
 * 音效 —— assets/ 文件夹音频文件（相对路径引用，整个"征戮"文件夹移动后依旧有效）
 * 说明：不用 WebAudio fetch 解码（file:// 协议下会被跨域拦截），
 *       改用 HTMLAudioElement：预创建模板节点，播放时 cloneNode 以支持同音效重叠
 * ============================================================ */
const audio = { clips: {} }; // 名称 → 模板 Audio 元素
const sfxLastPlay = {};      // 音效节流：记录每个音效上次播放的时刻（ms）

// 播放音效：volume = 相对音量（1 = 原声）；实际音量 = 总音量 × 该音效独立增益 × volume
// minGap（秒）> 0 时启用节流：同一音效在该间隔内重复触发会被忽略（多只同种敌怪同时开火时避免音效叠炸）
function playSfx(name, volume = 1, minGap = 0) {
  const base = audio.clips[name];
  if (!base) return;
  if (minGap > 0) {
    const t = (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
    if (sfxLastPlay[name] != null && t - sfxLastPlay[name] < minGap * 1000) return;
    sfxLastPlay[name] = t;
  }
  const a = base.cloneNode(); // 克隆模板节点，允许多个实例同时发声
  a.volume = Math.min(1, userSettings.volume * (CONFIG.audio.gains[name] ?? 1) * volume);
  a.play().catch(() => {});   // 无用户手势时浏览器会拒绝播放，静默忽略
  return a;                   // R132：把实例交回去，需要的场合（暗夜恐怖氛围音）可以掐断
}

// R132：暗夜鬼行的恐怖氛围音 —— 只保留「当前正在播的那一条」的引用。
// 收尾演出「征戮 · 光明」里不该再有恐怖氛围音：进入收尾 / 重开一局时立刻掐断（否则那一条会自己播完）。
let nightHorrorAudio = null;
function playNightHorrorSfx() {
  nightHorrorAudio = playSfx(Math.random() < 0.5 ? "horror1" : "horror2") || null;
}
function stopNightHorrorSfx() {
  if (!nightHorrorAudio) return;
  try { nightHorrorAudio.pause(); nightHorrorAudio.currentTime = 0; } catch (e) { /* 忽略 */ }
  nightHorrorAudio = null;
}

// 预加载全部音效（相对路径：assets/xxx.mp3）
(function initAudioClips() {
  const files = {
    shoot: "particle.mp3",            // 粒子枪
    sword: "sword.mp3",               // 能量剑 / 剑刃舞者普攻
    laser: "laser.mp3",               // 激光炮
    hit: "hit.mp3",                   // 玩家受击
    kill: "kill.mp3",                 // 敌怪被杀死
    deadlyCut: "deadlyCut.mp3",       // 剑刃舞者切割
    dash: "dash.mp3",                 // 玩家冲刺
    levelUp: "levelUp.mp3",           // 拾取 / 使用道具
    packBreak: "packBreak.mp3",       // 攻城玩法：离开区域时资源包自动炸裂
    coreCrystal: "coreCrystalSound.mp3", // 攻城玩法：核心水晶（强化档位 / 被攻破）
    stormStrike: "lightening.mp3",    // 风暴战士落雷放电
    frostWave: "snowWave.mp3",        // 雪花精发射寒霜波
    achievement: "achievement.mp3",   // 成就解锁
    darknessRoar: "darknessRoar.mp3", // 暗夜鬼行：暗影漩涡到达 25 波 / 释放技能
    transfer: "transfer.mp3",         // 暗夜鬼行：终极 boss「暗魇」瞬移
    horror1: "horror1.mp3",           // 暗夜鬼行：随机氛围音 1
    horror2: "horror2.mp3",           // 暗夜鬼行：随机氛围音 2
    coinPick: "coinPick.mp3",         // 货币：拾取金点
    crystalPick: "crystalPick.mp3",   // 货币：拾取晶标
    gun: "gun.mp3",                   // 粒子枪 5 级：射击音效改为 gun.mp3
    superLaser: "superLaser.mp3",     // 激光炮 4 级：巨型超量激光
    superAttack: "superAttack.mp3",   // R127：暗魇尾杀蓄力完成前 2 秒的警告音
    finalWin: "finalWin.mp3",         // R133：击败暗魇 / 进入「征戮 · 光明」收尾演出的胜利音
    golem: "golem.mp3",               // R141：地宫巨石轰炸房间
    whale: "whale.mp3"                // R141：大肥鲸生成 / 转阶段 / 冲刺前预警
  };
  for (const [name, file] of Object.entries(files)) {
    const a = new Audio(window.__assetURL("audio/" + file));
    a.preload = "auto";
    audio.clips[name] = a;
  }
})();

// 预加载图片素材（相对路径：assets/image/xxx.png；首页右下角角标 + 道具玩法道具图标）
const IMG = {};
(function initImages() {
  const files = {
    // 首页右下角入口角标
    save: "file.png", controls: "key.png", achievement: "achievement.png",
    equip: "equipment.png", skin: "skin.png",
    // 道具图标（键名 = 道具 kind；「穿身」复用子弹图；ironskin 注意文件名大小写）
    crystal: "crystal.png", swift: "swift.png", guard: "guard.png", vital: "vital.png",
    titan: "titan.png", bullet: "bullet.png", prism: "prism.png", sword: "sword.png",
    paralyze: "paralyze.png", potion: "potion.png", bomb: "bomb.png", ironskin: "ironSkin.png",
    magnet: "magnet.png", rampage: "rampage.png", ninja: "ninja.png", volt: "volt.png",
    vortexAmp: "vortex.png",
    spearOverflow: "spearOverflow.png",
    snowSword: "snowSword.png",   // R122 凛冽：冰雪之刃刀体贴图
    absoluteZero: "snow.png",     // R122 绝对零度：道具图标
    scytheDance: "blade.png",
    blade1: "blade1.png", blade2: "blade2.png",
    flash: "flash.png",
    pierce: "bullet.png", scroll: "scroll.png",
    torch: "torch.png",
    // 海岛场景：潜水装置图标 + 岛上装饰 + 食人鱼
    dive: "dive.png", conch: "conch.png", starfish: "starfish.png", shell: "shell.png",
    fish: "fish.png",
    // R138 大肥鲸：鲸鱼本体 + 鱼群弹 / 蓄力汇聚的小鱼
    whale: "whale.png", fishBullet: "fishBullet.png",
    shenWhale: "whale2.png",      // R147 道具「神鲸」图标（键名 = 道具 kind，见 drawImageFit 的 IMG[kind]）
    // 暗夜鬼行
    darkness: "darkness.png", darkness2: "darkness2.png"
  };
  for (const [name, file] of Object.entries(files)) {
    const img = new Image();
    img.src = window.__assetURL("image/" + file);
    IMG[name] = img;
  }
})();

// 按原比例把图片完整放入 size×size 的方框内居中绘制；图片未就绪时返回 false（调用方画兜底图形）
function drawImageFit(img, x, y, size) {
  if (!img || !img.complete || !img.naturalWidth || !img.naturalHeight) return false;
  const k = Math.min(size / img.naturalWidth, size / img.naturalHeight);
  const w = img.naturalWidth * k, h = img.naturalHeight * k;
  ctx.drawImage(img, x - w / 2, y - h / 2, w, h);
  return true;
}

// R140：受击白闪的「白」= 带 CONFIG.fx.hitFlashAlpha 透明度的白（默认 0.75）
// —— 直接与本体/底色线性混合，不再整片死白；贴图与手绘形状共用同一个强度口径
function flashWhite() {
  return "rgba(255,255,255," + CONFIG.fx.hitFlashAlpha + ")";
}

// 贴图「白闪版」：把素材先画进离屏画布，再用 source-atop 只给「素材自己的像素」整片染白
// —— 受击白闪应该是整张贴图变白，而不是在贴图上盖一个椭圆/矩形（那会露出兜底形状）；
//    结果按尺寸缓存到 img.__flash，之后每帧零开销
function flashSpriteCanvas(img, size) {
  const s = Math.max(2, Math.ceil(size));
  const a = CONFIG.fx.hitFlashAlpha;
  if (img.__flash && img.__flash.width === s && img.__flashAlpha === a) return img.__flash;
  const cv = document.createElement("canvas");
  cv.width = s; cv.height = s;
  const g = cv.getContext("2d");
  const k = Math.min(s / img.naturalWidth, s / img.naturalHeight);
  const w = img.naturalWidth * k, h = img.naturalHeight * k;
  g.drawImage(img, (s - w) / 2, (s - h) / 2, w, h);
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = flashWhite();   // R140：半透明白 → 与原色混出「75% 白闪」，保留一点本体轮廓
  g.fillRect(0, 0, s, s);
  img.__flash = cv;
  img.__flashAlpha = a;
  return cv;
}
// 画「白闪版」贴图（与 drawImageFit 同尺寸、同中心点）；素材未就绪返回 false（由调用方兜底）
function drawImageFlash(img, x, y, size) {
  if (!img || !img.complete || !img.naturalWidth || !img.naturalHeight) return false;
  const s = Math.max(2, Math.ceil(size));
  ctx.drawImage(flashSpriteCanvas(img, s), x - s / 2, y - s / 2);
  return true;
}

// R138 贴图「压暗版」：source-atop 只给素材自身像素染黑（黑度 0~1），按 (尺寸, 0.05 档位) 缓存
// —— 大肥鲸的鱼群弹 / 蓄力小鱼每条黑度随机，缓存后每帧零开销
function darkSpriteCanvas(img, size, dark) {
  const s = Math.max(2, Math.ceil(size));
  img.__darkCache = img.__darkCache || {};
  const q = Math.round(clamp(dark, 0, 1) * 20);
  const key = s + "_" + q;
  if (img.__darkCache[key]) return img.__darkCache[key];
  const cv = document.createElement("canvas");
  cv.width = s; cv.height = s;
  const g = cv.getContext("2d");
  const k = Math.min(s / img.naturalWidth, s / img.naturalHeight);
  const w = img.naturalWidth * k, h = img.naturalHeight * k;
  g.drawImage(img, (s - w) / 2, (s - h) / 2, w, h);
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = "rgba(0,0,0," + (q / 20).toFixed(2) + ")";
  g.fillRect(0, 0, s, s);
  img.__darkCache[key] = cv;
  return cv;
}
// 画「压暗版」贴图（可绕中心旋转）；素材未就绪返回 false（由调用方兜底）
function drawImageDark(img, x, y, size, dark, ang) {
  if (!img || !img.complete || !img.naturalWidth || !img.naturalHeight) return false;
  const s = Math.max(2, Math.ceil(size));
  ctx.save();
  ctx.translate(x, y);
  if (ang) ctx.rotate(ang);
  ctx.drawImage(darkSpriteCanvas(img, s, dark), -s / 2, -s / 2, s, s);
  ctx.restore();
  return true;
}

// 基础音效（沿用原函数名，既有调用点无需改动；内部改为播放对应音频文件）
function sfxShoot()  { playSfx("shoot"); }
function sfxKill()   { playSfx("kill"); }
function sfxHit()    { playSfx("hit"); }
function sfxDash()   { playSfx("dash"); }
function sfxBlade()  { playSfx("sword"); }   // 能量剑挥砍（剑刃舞者普攻同款）
function sfxSpearThrow() { playSfx("sword"); } // 至尊征戮之矛：投掷长矛（沿用 sword.mp3）
function sfxLaser()  { playSfx("laser"); }
function sfxPickup() { playSfx("levelUp"); } // 拾取道具 / 使用消耗品
// Boss / 新敌怪专属音效
function sfxDeadlyCut()    { playSfx("deadlyCut"); }
// 攻城玩法专属音效
function sfxLevelUp()      { playSfx("levelUp"); }      // 成功打破资源包（与升级/拾取同音）
function sfxPackBreak()    { playSfx("packBreak"); }    // 离开区域时资源包自动炸裂
// 成就解锁音效（同时解锁多个成就时按 0.12s 节流，避免叠炸）
function sfxAchievement()  { playSfx("achievement", 1, 0.12); }
function sfxCoreCrystal()  { playSfx("coreCrystal"); }  // 核心水晶：强化档位 / 被攻破
// 新敌怪专属音效（节流 0.12s：同种怪同时开火时只响一声，避免叠炸）
function sfxStormStrike()  { playSfx("stormStrike", 1, 0.12); } // 风暴战士落雷放电
function sfxFrostWave()    { playSfx("frostWave", 1, 0.12); }   // 雪花精发射寒霜波
// R141：场景专属迷你 boss 音效（大肥鲸三种时机可能挨得很近 → 0.12s 节流防叠炸）
function sfxGolemBomb()    { playSfx("golem", 1, 0.12); }       // 地宫巨石：轰炸房间
function sfxWhale()        { playSfx("whale", 1, 0.12); }       // 大肥鲸：生成 / 转阶段 / 冲刺前预警
// 暗夜鬼行专属音效
function sfxDarknessRoar() { playSfx("darknessRoar", 1, 0.5); } // 暗影漩涡到达 25 波 / 释放技能
function sfxTransfer() { playSfx("transfer", 1, 0.7); }          // 「暗魇」瞬移
function sfxSuperAttack() { playSfx("superAttack"); }             // 「暗魇」尾杀蓄力警告（终灭暗影射线）
// 货币拾取音效（多枚货币连续落到货币条上时按 0.04s 节流，避免同时入账十几枚时音效叠炸）
function sfxCoinPick()    { playSfx("coinPick", 1, 0.04); }    // 拾取金点
function sfxCrystalPick() { playSfx("crystalPick", 1, 0.04); } // 拾取晶标
// 局外武器等级解锁的音效
function sfxGun()          { playSfx("gun", 1, 0.04); }         // 粒子枪 5 级：射击
function sfxSuperLaser()   { playSfx("superLaser"); }           // 激光炮 4 级：巨型超量激光
function sfxBladeThrow()   { playSfx("sword"); }                // 能量剑 4 级：扔剑旋砍（每圈一次，沿用 sword.mp3）
function sfxSuperLaserFire() {                                    // 激光炮 4 级：发射巨型激光的屏幕震动（强度/时长取自武器 cfg）
  const S = CONFIG.growth.superLaser;
  addShake(S.shakePower, S.shakeTime);
}

/* ============================================================
 * 开发者模式（隐藏功能，界面上不提供任何入口）
 * 开启效果：① 玩家永久无敌；② 玩家输出伤害倍率可调（[ 减半 / ] 翻倍 / 0 重置）
 * ============================================================ */
const DEV_SECRET = "zzhengllu";
const DEV = { on: false, damageMult: 10, min: 1, max: 4096 };
let devBuf = "";                 // 键入序列缓冲（只保留末尾 DEV_SECRET.length 个字母）
// 玩家输出伤害倍率（战前准备增益 × 开发者模式倍率）：所有玩家伤害来源统一从这里取
// R123：再乘上「弹雨之伞」的蓄能加成（每 5% 能量 → +1% 伤害，满能量 +20%）
function outMul() {
  return player.mods.outgoingDamageMult * (DEV.on ? DEV.damageMult : 1) * (1 + umbrellaBonus());
}
// 「弹雨之伞」的蓄能加成比例：每 perStep% 能量提供 bonusPerStep（不足一档不计，向下取整）
function umbrellaBonus() {
  if (!player.mods.umbrella) return 0;
  const U = CONFIG.gadget.rainUmbrella;
  return Math.floor((player.mods.umbrellaEnergy || 0) / U.perStep) * U.bonusPerStep;
}
// 冲刺撞击伤害（R123）：「撞死他们」奖励（dashDamage）与「冲锋之盾」挂件（coreDashDamage）
// 是两条独立的来源，取较大值结算 —— 谁都不会覆盖谁（重复选奖励照样能超过 200）
function dashDamageTotal() {
  return Math.max(player.mods.dashDamage || 0, player.mods.coreDashDamage || 0);
}
// 记录键入序列，命中暗号即切换（仅字母键参与）
function feedDevKey(k) {
  if (bindingAction) { devBuf = ""; return; }   // 正在绑定按键时不参与
  if (typeof k !== "string" || !/^[a-z]$/.test(k)) { devBuf = ""; return; }
  devBuf = (devBuf + k).slice(-DEV_SECRET.length);
  if (devBuf === DEV_SECRET) {
    devBuf = "";
    DEV.on = !DEV.on;
    sfxPickup();
  }
}
// 开发者热键：调整输出伤害倍率
function devHotkey(k) {
  if (!DEV.on) return false;
  if (k === "[") DEV.damageMult = Math.max(DEV.min, DEV.damageMult / 2);
  else if (k === "]") DEV.damageMult = Math.min(DEV.max, DEV.damageMult * 2);
  else if (k === "0") DEV.damageMult = 1;
  else return false;
  return true;
}
// —— 开发者「生成敌怪」暗号（R118）——
// 局内直接键入拼音首字母，立刻在身边刷 1 只对应敌怪。
const DEV_SPAWN_CODES = {
  zlz: "chaser",
  shsh: "shooter",
  fcg: "dasher",
  jg: "titan",
  jrwz: "bladedancer",
  fbzs: "storm",
  xhj: "snowflake",
  hl: "phantom",
  sry: "piranha",
  hsck: "assassin",
  dfj: "whale"
};
const DEV_SPAWN_NAMES = {
  chaser: "追猎者", shooter: "射手", dasher: "飞驰怪", titan: "巨怪",
  bladedancer: "剑刃舞者", storm: "风暴战士", snowflake: "雪花精",
  phantom: "幻灵", piranha: "食人鱼", assassin: "黑身刺客", whale: "大肥鲸"
};
let devSpawnBuf = ""; // 暗号前缀缓冲（只保留「仍是某个暗号前缀」的部分）
// 在玩家附近（可视范围内）生成一只指定敌怪
function devSpawnEnemy(type) {
  const a = rand(0, TAU), d = 420;
  const x = clamp(player.x + Math.cos(a) * d, 40, CONFIG.arena.width - 40);
  const y = clamp(player.y + Math.sin(a) * d, 40, CONFIG.arena.height - 40);
  const e = createEnemy(type, x, y); // createEnemy 只返回不入队
  enemies.push(e);
  damageTexts.push(new DamageText(x, y - 44, DEV_SPAWN_NAMES[type] || type, "#FF5FD0", { scale: 1.2, life: 1.1 }));
  return e;
}
// 键入一个字母：命中暗号就生成（按住不放的 repeat 不计，避免走路时误触发）
function devSpawnCode(k, isRepeat) {
  if (!DEV.on || state !== STATE.PLAYING || isRepeat) return false;
  if (typeof k !== "string" || k.length !== 1 || k < "a" || k > "z") { devSpawnBuf = ""; return false; }
  const cand = devSpawnBuf + k;
  if (DEV_SPAWN_CODES[cand]) {
    devSpawnBuf = "";
    devSpawnEnemy(DEV_SPAWN_CODES[cand]);
    sfxPickup();
    return true;
  }
  // 仍是某个暗号的前缀 → 继续等下一个字母；否则从头再来（k 本身可能是新前缀）
  const isPrefix = Object.keys(DEV_SPAWN_CODES).some(c => c.startsWith(cand));
  devSpawnBuf = isPrefix ? cand : (Object.keys(DEV_SPAWN_CODES).some(c => c.startsWith(k)) ? k : "");
  return false;
}
// 开发者覆盖层（仅 DEV.on 时绘制）
function drawDevOverlay() {
  if (!DEV.on) return;
  const mult = DEV.damageMult >= 1 ? DEV.damageMult : DEV.damageMult.toFixed(2);
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#FF3B6B";
  ctx.font = "bold 14px monospace";
  ctx.fillText("DEV MODE · 无敌 · 伤害 ×" + mult, 12, 66);
  ctx.fillStyle = "#B07A88";
  ctx.font = "12px monospace";
  ctx.fillText("[ / ] 调整伤害 · 0 重置", 12, 84);
  ctx.restore();
}

// 暗夜鬼行 · 开发者模式：指示暗影漩涡的位置（画在黑暗遮罩之上，黑暗中同样可见）
// 玩家侧一个指向漩涡的箭头 + 距离文字，漩涡中心一个红色准星
function drawDevVortexHint() {
  if (!DEV.on || !inNight() || !darkVortex) return;
  const G = CONFIG.dev.vortexHint;
  const dx = darkVortex.x - player.x, dy = darkVortex.y - player.y;
  const d = Math.hypot(dx, dy) || 1;
  const ang = Math.atan2(dy, dx);
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 到漩涡中心的虚线（指明当前朝向）
  ctx.setLineDash([10, 9]);
  ctx.strokeStyle = "rgba(255,42,42,0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(player.x, player.y);
  ctx.lineTo(darkVortex.x, darkVortex.y);
  ctx.stroke();
  ctx.setLineDash([]);
  // 玩家侧箭头（白描边保证在任何背景上都醒目）
  const ax = player.x + Math.cos(ang) * G.arrowDist;
  const ay = player.y + Math.sin(ang) * G.arrowDist;
  ctx.save();
  ctx.translate(ax, ay);
  ctx.rotate(ang);
  ctx.beginPath();
  ctx.moveTo(G.arrowSize, 0);
  ctx.lineTo(-G.arrowSize * 0.72, G.arrowSize * 0.66);
  ctx.lineTo(-G.arrowSize * 0.28, 0);
  ctx.lineTo(-G.arrowSize * 0.72, -G.arrowSize * 0.66);
  ctx.closePath();
  ctx.fillStyle = "#FF2A2A";
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#FFFFFF";
  ctx.stroke();
  ctx.restore();
  // 距离文字（始终跟着箭头，故一定在屏幕内）；沿连线法线推到「上侧」，避免压住玩家下方的 Buff 文字
  const nx0 = -Math.sin(ang), ny0 = Math.cos(ang);
  const nS = ny0 > 0 ? -1 : 1; // 法线取屏幕朝上的一侧
  const tx = player.x + Math.cos(ang) * (G.arrowDist + 26) + nx0 * nS * 20;
  const ty = player.y + Math.sin(ang) * (G.arrowDist + 26) + ny0 * nS * 20;
  ctx.font = "bold 15px monospace";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(0,0,0,0.85)";
  ctx.strokeText("漩涡 " + Math.round(d) + "px", tx, ty);
  ctx.fillStyle = "#FF6B6B";
  ctx.fillText("漩涡 " + Math.round(d) + "px", tx, ty);
  // 漩涡中心准星
  ctx.strokeStyle = "#FF2A2A";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(darkVortex.x - 26, darkVortex.y); ctx.lineTo(darkVortex.x + 26, darkVortex.y);
  ctx.moveTo(darkVortex.x, darkVortex.y - 26); ctx.lineTo(darkVortex.x, darkVortex.y + 26);
  ctx.stroke();
  ctx.restore();
}

/* ============================================================
 * 浏览器误触防护（CONFIG.guard）
 *   统一在此拦截浏览器级操作：右键菜单 / 文本选择 / 页面缩放 / 快捷键 / 拖放 / 中键滚动。
 *   原则：只拦「浏览器自己的动作」，游戏按键（字母 / 数字 / 方向键 / Esc / Enter /
 *   Space / Shift / Tab 等，含开发者暗号与 [ ] 热键）一律放行，避免误伤玩法。
 * ============================================================ */
// 需要放行的浏览器「裸键」（无修饰键时）：游戏会用到它们
const GUARD_ALLOW_KEYS = new Set([
  "escape", "enter", " ", "tab", "shift", "control", "alt",
  "arrowup", "arrowdown", "arrowleft", "arrowright",
  "backspace", "delete", "capslock", "contextmenu"
]);
// 需要拦截的浏览器「裸键」（功能键 / 开发者工具）
// 注意：F11 不拦 —— 它是原生全屏开关，玩家要用它；页面全屏由 autoFullscreen 负责
const GUARD_BLOCK_FKEYS = new Set([
  "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "f10", "f12"
]);
// 需要拦截的 Ctrl/Cmd 组合键（字母）—— 覆盖常见浏览器动作：
//   A 全选 / C 复制 / X 剪切 / V 粘贴 / P 打印 / S 保存 / U 查看源码 / R·F5 刷新 /
//   N 新窗口 / T 新标签 / W 关标签 / O 打开文件 / D 收藏 / J 下载 / F 页内查找 /
//   H 历史 / K 搜索 / L 地址栏 / G 查找下一个 / B 书签栏 / I·J·C（配 Shift）开发者工具
// 注意：这些只在「按住 Ctrl/Cmd」时拦，游戏自身的裸键（含 R 重来 / F 瞬移 / C 冲刺模式）不受影响。
const GUARD_BLOCK_CTRL_LETTERS = new Set([
  "a", "b", "c", "d", "f", "g", "h", "i", "j", "k", "l", "n", "o", "p", "r", "s", "t", "u", "v", "w", "x"
]);
// Ctrl + 加/减/等号/0：页面缩放
const GUARD_BLOCK_CTRL_ZOOM_KEYS = new Set(["+", "=", "-", "_", "0"]);
// Ctrl + Shift 组合里额外要拦的（开发者工具）
const GUARD_BLOCK_CTRL_SHIFT_LETTERS = new Set(["i", "j", "c", "k", "e", "m"]);

// 判断一个 keydown 是否属于「浏览器动作」应当拦截；返回 true = 吃掉这次按键
function blockedBrowserKey(e) {
  const G = CONFIG.guard;
  if (!G.enabled) return false;
  const k = e.key.toLowerCase();
  // —— 功能键：F1~F12（刷新 / 搜索 / 开发者工具 / 全屏等）——
  if (G.blockHotkeys && GUARD_BLOCK_FKEYS.has(k)) return true;
  // —— 无修饰键：游戏按键一律放行 ——
  const ctrl = e.ctrlKey || e.metaKey; // Cmd 同 Ctrl 处理（macOS）
  if (!ctrl && !e.altKey) {
    // 无修饰键的 + / - / = 必须放行：本作把它们用作「视野缩放」键；
    // 浏览器页面缩放只认 Ctrl+加/减/0（见下方 GUARD_BLOCK_CTRL_ZOOM_KEYS），裸键不会触发缩放
    return false;
  }
  // —— Ctrl/Cmd 组合 ——
  if (G.blockZoomKeys && GUARD_BLOCK_CTRL_ZOOM_KEYS.has(k)) return true;
  if (G.blockHotkeys) {
    if (e.shiftKey && GUARD_BLOCK_CTRL_SHIFT_LETTERS.has(k)) return true; // Ctrl+Shift+I/J/C 开发者工具
    if (GUARD_BLOCK_CTRL_LETTERS.has(k)) return true;
  }
  return false;
}

// 统一安装防护；返回一个用于测试的「是否被拦截」判定表（不依赖真实事件对象）
function installInputGuard() {
  const G = CONFIG.guard;
  if (typeof window === "undefined" || !window.addEventListener) return;
  const blocked = (e) => { if (blockedBrowserKey(e)) e.preventDefault(); };

  // ① 右键菜单：阻止弹出（鼠标右键手势的入口即在此）
  if (G.blockContextMenu) window.addEventListener("contextmenu", (e) => e.preventDefault());

  // ② 快捷键：在捕获阶段拦截，确保早于游戏自身的 keydown 处理（keydown 监听在其后注册）
  if (G.blockHotkeys || G.blockZoomKeys) {
    window.addEventListener("keydown", (e) => {
      if (blockedBrowserKey(e)) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }

  // ③ 页面缩放：Ctrl + 滚轮
  if (G.blockZoom) {
    window.addEventListener("wheel", (e) => { if (e.ctrlKey || e.metaKey) e.preventDefault(); }, { passive: false });
    // 触控板双指捏合在部分环境下走 gesturechange
    window.addEventListener("gesturestart", (e) => e.preventDefault());
    window.addEventListener("gesturechange", (e) => e.preventDefault());
  }

  // ④ 文本选择 / 拖拽：mousedown 阻止默认（避免拖选与图片拖出）+ selectstart / dragstart
  if (G.blockSelection) {
    window.addEventListener("mousedown", (e) => { if (e.button === 0 && e.detail > 1) e.preventDefault(); }, true); // 双击三击不选中
    window.addEventListener("selectstart", (e) => e.preventDefault());
  }
  window.addEventListener("dragstart", (e) => e.preventDefault());
  if (G.blockDragDrop) {
    // 拖入文件/图片到页面：阻止浏览器直接打开它（会顶掉整个游戏）
    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", (e) => e.preventDefault());
  }

  // ⑤ 中键自动滚动
  if (G.blockMiddleClick) {
    window.addEventListener("mousedown", (e) => { if (e.button === 1) e.preventDefault(); });
    window.addEventListener("auxclick", (e) => { if (e.button === 1) e.preventDefault(); });
  }

  // ⑤b 右键手势：手势扩展在「右键按下 → 拖动 → 抬起」时画轨迹线并弹出动作
  //    （如"关闭所有标签页"）。网页无法直接关掉扩展，但把右键按下/抬起/辅助点击的
  //    默认行为吃掉后，绝大多数手势扩展取不到完整的按下-抬起序列，划线与弹窗即失效；
  //    右键菜单本身也已被 ① 拦截。
  if (G.blockRightDrag) {
    window.addEventListener("mousedown", (e) => { if (e.button === 2) e.preventDefault(); }, true);
    window.addEventListener("mouseup", (e) => { if (e.button === 2) e.preventDefault(); }, true);
    window.addEventListener("auxclick", (e) => { if (e.button === 2) e.preventDefault(); });
  }

  // ⑥ 双击选中（补充）
  if (G.blockDoubleClick) window.addEventListener("dblclick", (e) => e.preventDefault());

  // ⑦ 默认全屏：浏览器要求全屏必须由用户手势触发 → 加载时先尝试一次（多数浏览器会拒绝），
  //    失败则在玩家第一次点击 / 按键时自动补上（那是一次真实手势，必然放行）。
  //    Esc 退出全屏后玩家任意再点一下即恢复。F11 原生全屏不受任何影响。
  if (G.autoFullscreen && document.documentElement && document.documentElement.requestFullscreen) {
    const tryFs = () => {
      try {
        if (!document.fullscreenElement) {
          const p = document.documentElement.requestFullscreen();
          if (p && p.catch) p.catch(() => {}); // 被拒绝就静默，等下一次手势
        }
      } catch (err) { /* 静默 */ }
    };
    tryFs(); // 加载当刻先试一次（有手势就能进，没有就等下面）
    // 首次用户手势补全屏：mousedown / keydown 都算手势；进入全屏后自动摘掉监听
    const fsOnGesture = () => {
      if (document.fullscreenElement) {
        window.removeEventListener("mousedown", fsOnGesture, true);
        window.removeEventListener("keydown", fsOnGesture, true);
        return;
      }
      tryFs();
    };
    window.addEventListener("mousedown", fsOnGesture, true);
    window.addEventListener("keydown", fsOnGesture, true);
  }
}
// 立即安装（脚本在 body 末尾，DOM 已就绪）
installInputGuard();

/* ============================================================
 * 输入 —— 键盘状态表 + 鼠标坐标与左键状态
 * ============================================================ */const keys = {};          // keydown/keyup 按键状态表
const mouse = { x: W / 2, y: H / 2, left: false }; // 鼠标：瞄准 + 左键攻击（举盾已改为独立键位，避免浏览器右键手势干扰）

window.addEventListener("keydown", (e) => {
  // 阻止方向键/空格滚动页面
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
  const k = e.key.toLowerCase();
  keys[k] = true;
  feedDevKey(k);          // 隐藏暗号（开发者模式）
  devHotkey(k);           // 开发者热键（仅开启后生效）
  devSpawnCode(k, e.repeat); // 开发者生成敌怪暗号（拼音首字母，仅局内 + 非连发）
  onAnyInteraction();
  if (state === STATE.ANMIAN_END) return;   // R131：收尾演出独占键盘（不吃任何输入）
  if (startWavePromptOn) { startWaveKeyInput(k); return; } // R117：炼狱起始波输入框独占键盘
  handleStateKeys(k);
});
window.addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });
window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  if (sliderDrag) setSliderFromX(e.clientX);       // 拖动难度滑杆
  if (zoomSliderDrag) setZoomFromX(e.clientX);     // 拖动视野缩放滑杆
  if (settingSliderDrag) setSettingFromX(settingSliderDrag, e.clientX); // 拖动设置页滑杆（音量 / 武器特效不透明度）
  if (testSliderDrag !== null) testSetSliderFromX(testSliderDrag === "radius" ? 0 : 1, e.clientX); // 拖动测试场滑杆
  if (achScrollDrag) achScrollToY(e.clientY);      // 拖动成就页滚动条
  if (skinScrollDrag) skinScrollToY(e.clientY);    // 拖动皮肤页滚动条
  if (equipDragPane) equipScrollToY(equipDragPane, e.clientY); // 拖动装备页滚动条
  if (modeSelScroll.drag) modeSubScrollToY(e.clientY); // 拖动玩法选择子页滚动条
  if (sceneSelScroll.drag) sceneScrollToY(e.clientY); // 拖动场景选择页滚动条
});
// 成就页 / 皮肤页 / 装备页：鼠标滚轮浏览列表
window.addEventListener("wheel", (e) => {
  if (state === STATE.ACHIEVEMENTS) {
    e.preventDefault();
    achScroll = clamp(achScroll + e.deltaY * 0.7, 0, achMaxScroll());
  } else if (state === STATE.SKINS) {
    e.preventDefault();
    skinScroll = clamp(skinScroll + e.deltaY * 0.7, 0, skinMaxScroll());
  } else if (state === STATE.EQUIP) {
    e.preventDefault();
    if (slotConfirmOn || buyConfirmId) return; // 确认框打开时不滚动列表
    // R133：全文信息框打开中 → 滚轮滚的是信息框正文，不再滚两栏列表
    if (descModal) { descModal.scroll = clamp(descModal.scroll + e.deltaY, 0, descModalMaxScroll()); return; }
    // 装备页两栏同步滚动
    for (const pane of ["w", "g"]) equipSetScroll(pane, clamp(equipScrollOf(pane) + e.deltaY * 0.7, 0, equipMaxScroll(pane)));
  } else if (state === STATE.START) {
    e.preventDefault();
  } else if (state === STATE.MODE_SELECT) {
    e.preventDefault();
    modeSelScroll.scroll = clamp(modeSelScroll.scroll + e.deltaY * 0.7, 0, modeSubMaxScroll(survivalModes().length));
  } else if (state === STATE.SCENE) {
    e.preventDefault();
    sceneSelScroll.scroll = clamp(sceneSelScroll.scroll + e.deltaY * 0.7, 0, sceneMaxScroll(sceneListItems().length));
  }
}, { passive: false });
window.addEventListener("mousedown", (e) => {
  // 右键：guard 只 preventDefault（掐灭浏览器手势/菜单），事件仍会传到这里 —— 用作「可绑定按键」
  if (e.button === 2) {
    keys["mouse2"] = true;
    onAnyInteraction();
    // 设置页绑定监听中 → 右键捕获为 mouse2；否则如果右键被绑定为某功能，同步状态即可（举盾等读 keys）
    if (state === STATE.CONTROLS && bindingAction) {
      keyBinds[bindingAction] = "mouse2"; saveKeyBinds(); bindingAction = null;
    }
    return;
  }
  if (e.button === 0) {
    const prevState = state; // 记录点击前的状态，用于识别"这次点击是否把游戏推进到了战场"
    mouse.left = true;
    onAnyInteraction();
    // R122：页面引导信息框独占点击（只有「知道了」生效，其余点击一律吃掉）
    if (tipModalOn) { handleTipModalDown(e.clientX, e.clientY); mouse.left = false; return; }
    // R131：收尾演出期间吃掉所有点击（不再有「错误」框可点）
    if (state === STATE.ANMIAN_END) { mouse.left = false; return; }
    // 菜单/界面态：mousedown 当刻就在命中点放涟漪 + 火花（全局层绘制，页面切换也放得完）
    if (state !== STATE.PLAYING && state !== STATE.OUTRO &&
        state !== STATE.GAME_OVER && state !== STATE.VICTORY) {
      uiClickPulse(e.clientX, e.clientY);
    }
    // 首页滑杆优先；未命中滑杆再处理菜单按钮点击
    tutClickSwallowed = false; // 每次点击前复位（由训练场教学 UI 置位）
    let testRangeClick = false; // 这次点击是否落在测试场面板上（落在面板上就一律不算开火）
    // R117：炼狱起始波输入弹窗独占点击（弹窗打开时其它元素一律不响应）
    if (startWavePromptOn) { handleStartWavePromptDown(e.clientX, e.clientY); testRangeClick = true; }
    else if (!handleSliderDown(e.clientX, e.clientY)) {
      // 测试场面板（滑杆 / 勾选 / 「清空伤害」/ 面板本体）：命中即消费，不再往下走
      testRangeClick = handleTestRangeDown(e.clientX, e.clientY);
      if (!testRangeClick && !handlePurgatoryMenuDown(e.clientX, e.clientY)) handleMenuClick(e.clientX, e.clientY);
    }
    // 训练场：点在教学 UI（对话框 /「继续」/「点我回到规则」）上的这次左键不算开火 ——
    // 左键同时是攻击键，否则点「继续」会在切到下一条的下一帧顺带用一次武器
    if (tutClickSwallowed) { tutClickSwallowed = false; mouse.left = false; }
    // 视野缩放滑杆：按住拖动时不算开火（左键同时是攻击键，否则拖滑杆会顺带用武器）
    if (zoomSliderDrag) mouse.left = false;
    // 测试场面板：滑杆 / 勾选 / 「清空伤害」/ 面板本体的这次左键都不算开火（拖动中也一样）
    if (testRangeClick || testSliderDrag !== null) mouse.left = false;
    // 若这次点击把游戏从菜单推进到战场，则吃掉本次左键：否则玩家手指还按着，
    // 切进 PLAYING 的下一帧就会自动开火一次（"刚进战场就自动使用武器"的根因）
    if (prevState !== STATE.PLAYING && state === STATE.PLAYING) mouse.left = false;
  }
});
window.addEventListener("mouseup", (e) => {
  if (e.button === 2) { keys["mouse2"] = false; return; } // 右键抬起：解除按住状态（举盾等）
  if (e.button === 0) {
    mouse.left = false;
    if (sliderDrag) { sliderDrag = false; saveDifficulty(); }
    if (zoomSliderDrag) zoomSliderDrag = false;
    if (settingSliderDrag) { settingSliderDrag = null; saveSettings(); } // 设置页滑杆松手落盘
    testSliderDrag = null;   // 松开测试场滑杆
    if (achScrollDrag) achScrollDrag = false;
    if (skinScrollDrag) skinScrollDrag = false;
    if (equipDragPane) equipDragPane = null;
    modeSelScroll.drag = false;
    sceneSelScroll.drag = false;
  }
});
// 失焦时松开左键，避免攻击状态卡住
window.addEventListener("blur", () => { mouse.left = false; keys["mouse2"] = false; achScrollDrag = false; skinScrollDrag = false; equipDragPane = null; modeSelScroll.drag = false; sceneSelScroll.drag = false; zoomSliderDrag = false; testSliderDrag = null; if (settingSliderDrag) { settingSliderDrag = null; saveSettings(); } });
// 关闭 / 刷新页面：把本局进行中的成绩并入成就数据（玩家可能直接关掉标签页而不是走菜单）
window.addEventListener("beforeunload", () => { achCommitRun(); });

// 移动输入向量（WASD + 方向键）
function moveInput() {
  const ov = window.__ZR_MOVE__;   // ZR 注入点：AI 接管时优先用它的方向
  // 12/10：保留 AI 给的模长（0~1）——它靠近道具时会自己减速，避免转不过来绕着道具转圈
  if (ov && (ov.x || ov.y)) {
    const l = Math.hypot(ov.x, ov.y) || 1;
    const k = l > 1 ? 1 / l : 1;
    return { x: ov.x * k, y: ov.y * k };
  }
  let x = 0, y = 0;
  if (keys["w"] || keys["arrowup"]) y -= 1;
  if (keys["s"] || keys["arrowdown"]) y += 1;
  if (keys["a"] || keys["arrowleft"]) x -= 1;
  if (keys["d"] || keys["arrowright"]) x += 1;
  const len = Math.hypot(x, y);
  return len > 0 ? { x: x / len, y: y / len } : { x: 0, y: 0 };
}

/* ============================================================
 * 实体类
 * ============================================================ */

// —— 粒子（敌人死亡红粒子 / 命中青火花 / 玩家死亡白粒子）——
class Particle {
  constructor(x, y, vx, vy, life, color, baseR, glowHue = null) {
    this.x = x; this.y = y;
    this.vx = vx; this.vy = vy;
    this.life = life; this.maxLife = life;
    this.color = color;
    this.baseR = baseR;
    // 非 null 时：该粒子走「发光弹片」渲染（加法亮核，光晕由 drawGlowLayer 画在其下方）
    this.glowHue = glowHue;
  }
  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.life -= dt;
  }
  get dead() { return this.life <= 0; }
  draw() {
    const k = this.life / this.maxLife;          // 随生命衰减
    if (this.glowHue !== null) {
      // 小怪死亡粒子：加法混合 + 白亮核，与下方的光晕层叠成「发光弹片」
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = k;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(0.5, this.baseR * k), 0, TAU);
      ctx.fill();
      ctx.globalAlpha = Math.min(1, k * 0.9);
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(this.x, this.y, Math.max(0.3, this.baseR * 0.45 * k), 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      return;
    }
    ctx.globalAlpha = k;                          // 淡出
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, Math.max(0.5, this.baseR * k), 0, TAU); // 缩小
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// —— 击杀扩散白圆环 ——
class KillRing {
  constructor(x, y) {
    this.x = x; this.y = y; this.t = 0;
  }
  update(dt) { this.t += dt; }
  get dead() { return this.t >= CONFIG.fx.killRingTime; }
  draw() {
    const k = this.t / CONFIG.fx.killRingTime;
    ctx.globalAlpha = 1 - k;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(this.x, this.y, CONFIG.fx.killRingMaxRadius * k, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// —— 挥砍特效 + 实时判定（一把淡蓝色长剑绕玩家扫半圈：顺/逆时针交替，慢→快→慢）——
// 伤害不再在挥砍前瞬时结算：剑挥到哪里，就判到哪里（每帧只判「本帧扫过的扇形增量」）。
let bladeSwingDir = 1;   // 下一次挥舞的方向：+1 顺时针 / -1 逆时针（交替）
class SwingFx {
  // cfg：武器挥舞参数（默认能量剑；猎命镰刀传入自己的 CONFIG.weapons.scythe）
  // img：刀体贴图（可选；传入时刀体画贴图而不是手绘剑体，如猎命镰刀的 blade1.png）
  constructor(angle, radius, dmg, cfg = CONFIG.weapons.blade, img = null, kb = null) {
    this.W = cfg;                // 挥舞参数来源（swingTime / fadeTime / sword / knockback）
    this.kb = kb ?? cfg.knockback; // 击退力
    this.img = img;              // 刀体贴图（null = 手绘剑体）
    this.angle = angle;          // 挥砍中心朝向（朝鼠标）
    this.radius = radius;        // 挥砍半径（含成长倍率，特效与判定一致）
    this.dmg = dmg;              // 本次挥砍伤害（开局掷定，全程同值）
    this.crit = lastCrit;        // 本次挥砍是否暴击（跳字用）
    this.dir = bladeSwingDir;    // 本次挥舞方向（顺/逆交替）
    bladeSwingDir = -bladeSwingDir;
    this.t = 0;
    this.duration = Math.min(this.W.swingTime, this.W.interval * 0.95);
    this.fadeTime = this.W.fadeTime;
    this.startA = angle - this.dir * Math.PI / 2;  // 起手角：中心朝向 ±90°（由方向决定）
    this.prevA = this.startA;                      // 上一帧剑角（扇形增量判定的起点）
    this.hitPts = new Set();                       // 本次挥砍已命中的命中点（每体节一次）
  }
  // 剑的当前角度：慢→快→慢（正弦半波 ease-in-out），duration 内恰好转半圈
  get bladeAngle() {
    const k = clamp(this.t / this.duration, 0, 1);
    return this.startA + this.dir * Math.PI * (1 - Math.cos(Math.PI * k)) / 2;
  }
  get dead() { return this.t >= this.duration + this.fadeTime; }
  // 「挥砍进度」：把方向角换算成沿挥舞方向的进度 u ∈ [0, TAU)，本帧扫过区间 = [u0, u1]
  sweepU(ang) {
    let u = (ang - this.startA) * this.dir;
    u %= TAU;
    if (u < 0) u += TAU;
    return u;
  }
  update(dt) {
    this.t += dt;
    if (this.t > this.duration) return;          // 淡出尾阶段：剑已停在终点，不再判定
    const cur = this.bladeAngle;
    // 实时判定：只判「本帧剑尖扫过的扇形增量」（距离够近 + 进度落在 [u0, u1] 内）
    const u0 = this.sweepU(this.prevA), u1 = this.sweepU(cur);
    forEachHitPointInCircle(player.x, player.y, this.radius, (e, hp) => {
      if (e.dead || this.hitPts.has(hp)) return; // 中途死亡（如多体节 Boss）不再结算；每体节每次挥砍只吃一次
      const ex = hp.x - player.x, ey = hp.y - player.y;
      const d = Math.hypot(ex, ey) || 1;
      if (d > this.radius + hp.r) return;
      const u = this.sweepU(Math.atan2(ey, ex));
      if (u < u0 || u > u1) return;
      this.hitPts.add(hp);
      e.takeHit(this.dmg, ex / d, ey / d, hp, this.kb);
      pushDmgText(hp.x, hp.y - hp.r - 12, this.dmg, "#FFD700", this.crit);
      recordPlayerDamage(this.dmg); // DPS 统计（每个体节独立结算）
      bladeBurstParticles(hp.x, hp.y, ex / d, ey / d); // 背向玩家迸射能量碎屑
    });
    if (inSiege()) damageStructuresSweep(this, u0, u1); // 攻城玩法：扇形增量判定同样打结构物
    this.prevA = cur;
  }
  draw() {
    const B = this.W, F = B.fx, S = B.sword;
    const a = this.bladeAngle;
    const radius = this.radius;
    // 挥砍始终跟随玩家当前位置（而不是特效生成时的屏幕坐标）
    const cx = player.x, cy = player.y;
    const startA = this.startA, ccw = this.dir < 0;
    // 挥舞全程剑体保持全亮（不渐隐）；只有挥完之后的淡出尾才整体变淡
    const fadeK = this.t <= this.duration ? 1 : clamp(1 - (this.t - this.duration) / this.fadeTime, 0, 1);
    // ① 扫过轨迹：一笔「粗弧描边」画出已扫过的环形扇带（线宽 = 外半径 − 内半径），
    //    只有一次 stroke —— 没有分段接缝，也就不存在拖尾断开；
    //    角向衰减用 conic（以玩家为中心的角向渐变）：严格「离剑锋越远越透明」。
    //    （旧的沿弦线性渐变在挥过 ~180° 时弦恰好穿过玩家中心，会退化成一块贴着剑的对称半圆盘）
    //    （butt 帽在起止角处正好是径向平切，与扇面的两条直边吻合）
    const inner = CONFIG.player.radius + F.trailInnerPad;
    const mid = (radius + inner) / 2, band = radius - inner;
    const swept = (a - startA) * this.dir;   // 已扫角度 ∈ [0, π]（有向差 × 方向）
    let g;
    if (ctx.createConicGradient) {
      g = ctx.createConicGradient(this.dir > 0 ? startA : a, cx, cy);
      const f = swept / TAU;
      if (this.dir > 0) {
        g.addColorStop(0.00, "rgba(155,217,255,0)");        // 起手角：全透明
        g.addColorStop(0.55 * f, "rgba(155,217,255,0.55)");
        g.addColorStop(f, "rgba(223,243,255,1)");           // 剑锋：最亮
      } else {
        g.addColorStop(0.00, "rgba(223,243,255,1)");        // 剑锋（conic 0 点）：最亮
        g.addColorStop(0.45 * f, "rgba(155,217,255,0.55)");
        g.addColorStop(f, "rgba(155,217,255,0)");           // 起手角：全透明
      }
    } else {
      // 兜底（无 conic 的环境）：沿弦方向的线性渐变
      const gx0 = cx + Math.cos(startA) * mid, gy0 = cy + Math.sin(startA) * mid;
      const gx1 = cx + Math.cos(a) * mid, gy1 = cy + Math.sin(a) * mid;
      g = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
      g.addColorStop(0.00, "rgba(155,217,255,0)");
      g.addColorStop(0.55, "rgba(155,217,255,0.55)");
      g.addColorStop(1.00, "rgba(223,243,255,1)");
    }
    ctx.lineCap = "butt";
    ctx.globalAlpha = fadeK * F.trailAlpha;
    ctx.strokeStyle = g;
    ctx.lineWidth = band;
    ctx.beginPath();
    ctx.arc(cx, cy, mid, startA, a, ccw);
    ctx.stroke();
    // ② 刀体：贴图（猎命镰刀 blade1.png：原始刀尖朝上，再转 90° 使刀尖指向剑角）或手绘完整剑体
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    const r0 = CONFIG.player.radius + 2;   // 从玩家边缘出发
    if (this.img) {
      // 贴图刀体：贴图「高度方向」= 刀全长，从玩家边缘 (r0) 一直画到挥舞半径 (radius)；
      // 贴图原始刀尖朝上 (-y)，故需 rotate(+90°) 把它转到局部 +x（剑角方向）
      const img = this.img;
      const L = radius - r0;                   // 贴图绘制长度（= 挥舞半径 − 玩家半径）
      if (img.complete && img.naturalWidth) {
        const k = L / img.height;              // 贴图高度映射到绘制长度
        const iw = img.width * k;
        ctx.save();
        // 镜像：逆时针挥舞（dir<0）时上下翻转贴图 → 镰刀刃口左右手对称换向
        // （顺时针用原图，逆时针用镜像图；每次挥舞方向交替，贴图随之交替镜像）
        if (this.dir < 0) ctx.scale(1, -1);
        ctx.rotate(Math.PI / 2);               // 贴图原始「朝上」(-y) → 转到局部 +x（剑角方向）
        ctx.globalAlpha = fadeK;
        ctx.drawImage(img, -iw / 2, -L, iw, L);
        ctx.restore();
      } else {
        // 贴图未就绪兜底：细长杆
        ctx.globalAlpha = fadeK;
        ctx.fillStyle = "#9BD9FF";
        ctx.fillRect(r0, -4, radius - r0, 8);
      }
      ctx.restore();
      // 淡出尾阶段整体压暗已由 globalAlpha 处理；贴图分支到此结束（无剑格 / 剑身等结构）
      ctx.globalAlpha = 1;
      return;
    }
    // 手绘完整剑体（与扔剑共用同一函数，保证两处外观一致）
    ctx.globalAlpha = fadeK;
    drawBladeBody(r0, radius, B);
    ctx.globalCompositeOperation = "source-over";   // 辉光用的是加法混合，画完复位
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}

// —— 能量剑「手绘剑体」：在**已 translate 到剑柄末端、已 rotate 到剑指方向**的局部坐标里绘制 ——
// 剑身从 (r0, 0) 沿 +x 延伸到 (radius, 0)。挥舞（SwingFx）与扔剑（BladeThrow）共用同一套外观。
// 调用方需自行 save/restore（本函数只画，不改变换）。
function drawBladeBody(r0, radius, cfg = CONFIG.weapons.blade) {
  const S = cfg.sword, F = cfg.fx;
  const guardX = r0 + S.gripLen;         // 剑格位置
  const bladeX = guardX + S.guardH;      // 剑身根部
  // 剑身辉光（加法混合）
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha *= 0.55;
  ctx.strokeStyle = "#9BD9FF";
  ctx.lineWidth = F.bladeGlowWidth;
  ctx.beginPath();
  ctx.moveTo(r0, 0);
  ctx.lineTo(radius, 0);
  ctx.stroke();
  ctx.restore();
  // 剑柄（深色握把）
  ctx.fillStyle = "#46586C";
  ctx.fillRect(r0, -S.gripWidth / 2, S.gripLen, S.gripWidth);
  // 柄尾圆扣（剑首）
  ctx.fillStyle = "#6E8AA4";
  ctx.beginPath();
  ctx.arc(r0 + 2, 0, S.gripWidth * 0.72, 0, TAU);
  ctx.fill();
  // 剑格（十字护手：垂直于剑身的横杆）
  ctx.fillStyle = "#BFE3FF";
  ctx.fillRect(guardX, -S.guardW / 2, S.guardH, S.guardW);
  // 剑身（锥形，越靠近剑尖越亮）
  const bladeGrad = ctx.createLinearGradient(bladeX, 0, radius, 0);
  bladeGrad.addColorStop(0, "#9BD9FF");
  bladeGrad.addColorStop(1, "#EAF8FF");
  ctx.fillStyle = bladeGrad;
  ctx.beginPath();
  ctx.moveTo(bladeX, -S.baseHalf);
  ctx.lineTo(radius, 0);
  ctx.lineTo(bladeX, S.baseHalf);
  ctx.closePath();
  ctx.fill();
  // 白热中脊
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = F.coreWidth;
  ctx.beginPath();
  ctx.moveTo(bladeX + 2, 0);
  ctx.lineTo(radius - 2, 0);
  ctx.stroke();
  // 剑尖亮点
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(radius - 1, 0, 2.5, 0, TAU);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";   // 辉光层用过 lighter，画完复位
}
// 能量剑命中迸射：粒子朝「背向玩家」的方向喷出（±spreadDeg 浮动），浮动角越小速度越快
function bladeBurstParticles(x, y, ux, uy) {
  const F = CONFIG.weapons.blade.fx.burst;
  const spread = F.spreadDeg * Math.PI / 180;
  const baseA = Math.atan2(uy, ux);            // 背向玩家的方向（ux/uy 已是「玩家→敌人」单位向量）
  const hue = hexHue("#9BD9FF");
  for (let i = 0; i < F.count; i++) {
    const j = rand(-spread, spread);           // 迸射角浮动
    const a = baseA + j;
    // 浮动角越小 → 越贴近「正后方」→ 速度越快（线性映射到 [minSpeed, speed]）
    const edge = Math.abs(j) / spread;         // 0 正中 → 1 边缘
    const sp = F.minSpeed + (F.speed - F.minSpeed) * (1 - edge);
    const life = F.life * rand(0.7, 1.3);
    particles.push(new Particle(x, y,
      Math.cos(a) * sp, Math.sin(a) * sp, life,
      "hsla(" + hue + ", 90%, 70%, 1)", F.size * rand(0.7, 1.3), hue));
  }
}

// —— 激光特效（淡黄色光束，快速淡出）——
// opts.duration：渐隐时长 (s)，默认取激光炮的 fadeTime；
// opts.widthMult：光束视觉宽度倍率（默认 1）——「至尊能量溢出」用 2 = 宽度翻倍。
class BeamFx {
  constructor(x, y, angle, opts = {}) {
    this.x = x; this.y = y;
    this.angle = angle;
    this.length = 2000;          // 足够长贯穿全屏
    this.t = 0;
    this.duration = opts.duration ?? CONFIG.weapons.laser.fadeTime;
    this.widthMult = opts.widthMult ?? 1;
  }
  update(dt) { this.t += dt; }
  get dead() { return this.t >= this.duration; }
  draw() {
    const F = CONFIG.weapons.laser.fx;
    const k = 1 - this.t / this.duration;
    const ex = this.x + Math.cos(this.angle) * this.length;
    const ey = this.y + Math.sin(this.angle) * this.length;
    ctx.lineCap = "round";
    // ① 外发光（加法混合，宽而淡）：光束能量感的主要来源
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = F.glowAlpha * k;
    ctx.strokeStyle = F.glowColor;
    ctx.lineWidth = F.glowWidth * this.widthMult * (0.55 + 0.45 * k);
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    // ② 主束（淡黄，随时间变细）
    ctx.globalAlpha = k;
    ctx.strokeStyle = "#FFF0A0";
    ctx.lineWidth = (2 + 4 * k) * this.widthMult;   // 随时间变细（宽度倍率同步放大）
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    // ③ 白热内芯
    ctx.globalAlpha = Math.min(1, k * 1.2);
    ctx.strokeStyle = F.coreColor;
    ctx.lineWidth = F.coreWidth * this.widthMult;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    // ④ 枪口光斑：开炮瞬间的能量释放点
    ctx.globalCompositeOperation = "lighter";
    const mr = F.muzzleR * this.widthMult * (0.45 + 0.55 * k);
    const mg = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, mr);
    mg.addColorStop(0, "rgba(255,255,255,0.95)");
    mg.addColorStop(0.4, "rgba(255,214,120,0.55)");
    mg.addColorStop(1, "rgba(255,200,80,0)");
    ctx.globalAlpha = F.muzzleAlpha * k;
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(this.x, this.y, mr, 0, TAU);
    ctx.fill();
    // ⑤ 流动能量点：沿光束向外跑的亮点，读出「光束在持续输出」
    const spacing = this.length / F.flowCount;
    const off = (globalTime * F.flowSpeed) % spacing;
    ctx.fillStyle = F.coreColor;
    for (let i = 0; i < F.flowCount; i++) {
      const d = off + i * spacing;
      if (d > this.length) continue;
      ctx.globalAlpha = F.glowAlpha * k * (1 - d / this.length);
      ctx.beginPath();
      ctx.arc(this.x + Math.cos(this.angle) * d, this.y + Math.sin(this.angle) * d, F.flowR, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    ctx.lineCap = "butt";
  }
}

// —— 剑气弹体（道具玩法「剑气」）：新月形，匀减速飞行 distance 后渐隐消失 ——
/* ============================================================
 * R122 凛冽：冰雾（每次挥舞生成） + 玩家版寒霜波（4 级起 / 「雪花之舞」奖励）
 * ============================================================ */
// 冰雾：朝光标方向（±spreadDeg 浮动）缓慢飘行并膨胀的雾团
//   每 tick 秒对「接触到的所有敌人」结算一次伤害并施加冻伤；存在 life 秒后消散
class FrostMist {
  constructor(x, y, angle, dmgMult) {
    const M = CONFIG.weapons.frostblade.mist;
    this.x = x; this.y = y;
    this.vx = Math.cos(angle) * M.speed;
    this.vy = Math.sin(angle) * M.speed;
    this.r = M.r0;
    this.life = M.life;
    this.maxLife = M.life;
    this.tickT = M.tick;        // 出生即结算第一跳
    // 伤害 = 基础 × 武器等级伤害倍率 × 道具「绝对零度」（只加冰雾）
    this.dmg = Math.max(1, Math.round(M.dmg * dmgMult * (player.mods.frostMistDmgMult || 1)));
    this.angle = angle;
    this.spin = rand(0, TAU);
    this.dead = false;
    // 内部装饰雾点（纯视觉，不参与判定）：数量少、尺寸小，避免中心堆成白团
    this.puffs = [];
    const pn = (M.fx && M.fx.puffCount) || 5;
    for (let i = 0; i < pn; i++) {
      this.puffs.push({ a: rand(0, TAU), d: rand(0.2, 0.8), s: rand(0.16, 0.32), sp: rand(-0.7, 0.7) });
    }
  }
  update(dt) {
    const M = CONFIG.weapons.frostblade.mist;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.r = Math.min(M.rMax, this.r + M.growRate * dt);
    this.life -= dt;
    this.spin += dt * 0.55;
    this.tickT -= dt;
    if (this.tickT <= 0) {
      this.tickT += M.tick;
      // 范围内所有敌人的每个命中点各结算一次（多体节 Boss 逐体节吃伤害）
      forEachHitPointInCircle(this.x, this.y, this.r, (e, hp) => {
        if (e.dead) return;
        const dx = hp.x - this.x, dy = hp.y - this.y;
        const dd = Math.hypot(dx, dy) || 1;
        // ⚠ forEachHitPointInCircle 是「宽相位」（半径 = r + 网格最大命中点半径，会多返回远处命中点）
        //   → 必须再做一次精确判定：雾团圆 与 命中点圆 相交才算命中
        if (dd > this.r + hp.r) return;
        e.takeHit(this.dmg, dx / dd, dy / dd, hp, 0);
        pushDmgText(hp.x, hp.y - hp.r - 12, this.dmg, "#BEEBFF");
        recordPlayerDamage(this.dmg);
        debuffEnemy(e, "frostbite", M.debuffDur);
      });
      // 攻城玩法（R123）：冰雾的每一次伤害节拍同样震伤所在区域的结构物（资源包 / 水晶 / 本区墙）
      if (inSiege()) {
        for (const st of siegeStructures()) {
          if (st.destroyed || !siegeCanDamage(st)) continue;
          const px = st.x, py = st.kind === "wall" ? this.y : st.y;
          const reach = st.kind === "wall" ? st.half : st.r;
          if (dist(px, py, this.x, this.y) <= reach + this.r) st.takeDamage(this.dmg, px, py);
        }
      }
    }
    const A = CONFIG.arena;
    if (this.life <= 0 || this.x < -this.r * 3 || this.x > A.width + this.r * 3 ||
        this.y < -this.r * 3 || this.y > A.height + this.r * 3) this.dead = true;
  }
  draw() {
    const FX = CONFIG.weapons.frostblade.mist.fx;
    const k = clamp(this.life / this.maxLife, 0, 1);
    // R122b：整体透明度压低（场上堆几团也不再糊成一片白），最后 1/4 生命开始淡出
    const fade = FX.alpha * Math.min(1, k * 4);
    ctx.save();
    // ① 雾团主体：柔和的径向渐变（外淡内亮），视觉半径 = 判定半径 × drawScale（略大一圈）
    const drawR = this.r * FX.drawScale;
    ctx.globalCompositeOperation = "lighter";
    const gr = ctx.createRadialGradient(this.x, this.y, drawR * 0.1, this.x, this.y, drawR);
    // 5 档缓慢衰减（不是「实心圆盘 + 薄软边」）：边缘一路淡到看不见，越往外越柔和
    gr.addColorStop(0, "rgba(226,246,255," + (fade * FX.coreAlpha).toFixed(3) + ")");
    gr.addColorStop(0.35, "rgba(180,228,255," + (fade * FX.midAlpha).toFixed(3) + ")");
    gr.addColorStop(0.62, "rgba(156,218,255," + (fade * FX.softAlpha).toFixed(3) + ")");
    gr.addColorStop(0.84, "rgba(140,212,255," + (fade * FX.edgeStopAlpha).toFixed(3) + ")");
    gr.addColorStop(1, "rgba(120,200,255,0)");
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(this.x, this.y, drawR, 0, TAU);
    ctx.fill();
    // ② 内部雾点：只作质感，压得很淡（原来是堆白的主因）
    ctx.globalCompositeOperation = "lighter";
    for (const p of this.puffs) {
      const a = p.a + this.spin * p.sp;
      const px = this.x + Math.cos(a) * drawR * p.d;
      const py = this.y + Math.sin(a) * drawR * p.d;
      ctx.globalAlpha = fade * FX.puffAlpha;
      ctx.fillStyle = "#DFF6FF";
      ctx.beginPath();
      ctx.arc(px, py, drawR * p.s * (0.85 + 0.15 * Math.sin(this.spin * 2 + p.a)), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
}

// 玩家版寒霜波：雪花精同款新月弹体（速度 / 半径沿用 CONFIG.snowflake.frost）
//   · 无限穿透：每个敌人只结算一次，命中后继续飞行
//   · opts.life > 0 → 限时存在（「雪花之舞」的 2 秒）；opts.turn → 持续右转 (rad/s)
class PlayerFrostWave {
  constructor(x, y, angle, dmg, knockback, opts = {}) {
    const F = CONFIG.snowflake.frost;
    this.x = x; this.y = y;
    this.angle = angle;
    this.speed = F.speed;
    this.r = F.radius;
    this.dmg = dmg;
    this.kb = knockback;
    this.turn = opts.turn || 0;
    this.life = opts.life || CONFIG.bullets.life;   // 0 = 未指定 → 用统一存在时长（R123：不再「飞出场外才消失」）
    this.hitSet = new Set();            // 每个敌怪只结算一次（无限穿透）
    this.structHit = new Set();         // 攻城玩法：每个结构物只结算一次（R123）
    this.trail = [];
    this.trailT = 0;
    this.dead = false;
  }
  update(dt) {
    if (this.turn) this.angle += this.turn * dt;
    const F = CONFIG.snowflake.frost;
    this.x += Math.cos(this.angle) * this.speed * dt;
    this.y += Math.sin(this.angle) * this.speed * dt;
    this.trailT -= dt;
    if (this.trailT <= 0) {
      this.trailT = F.trailInterval;
      const max = F.trailInterval * F.trailCount;
      this.trail.push({ x: this.x, y: this.y, life: max, max: max });
      while (this.trail.length > F.trailCount) this.trail.shift();
    }
    for (const t of this.trail) t.life -= dt;
    while (this.trail.length && this.trail[0].life <= 0) this.trail.shift();
    // 命中：接触到的敌人每个只结算一次
    forEachHitPointInCircle(this.x, this.y, this.r, (e, hp) => {
      if (e.dead || this.hitSet.has(e)) return;
      const dx = hp.x - this.x, dy = hp.y - this.y;
      const dd = Math.hypot(dx, dy) || 1;
      // ⚠ 宽相位查询会多返回远处命中点 → 精确判定：波体圆 与 命中点圆 相交
      if (dd > this.r + hp.r) return;
      this.hitSet.add(e);
      e.takeHit(this.dmg, dx / dd, dy / dd, hp, this.kb);
      pushDmgText(hp.x, hp.y - hp.r - 12, this.dmg, "#9FE8FF");
      recordPlayerDamage(this.dmg);
      debuffEnemy(e, "frostbite", CONFIG.weapons.frostblade.wave.debuffDur);
    });
    // 攻城玩法（R123）：寒霜波同样穿击结构物（每个结构物只结算一次；仅限玩家所在区域）
    if (inSiege()) {
      for (const st of siegeStructures()) {
        if (st.destroyed || !siegeCanDamage(st) || this.structHit.has(st)) continue;
        const px = st.x, py = st.kind === "wall" ? this.y : st.y;
        const reach = st.kind === "wall" ? st.half : st.r;
        if (dist(px, py, this.x, this.y) <= reach + this.r) {
          this.structHit.add(st);
          st.takeDamage(this.dmg, px, py);
        }
      }
    }
    if (this.life > 0) { this.life -= dt; if (this.life <= 0) this.dead = true; }
    // R123：取消出界清除（弹幕统一按存在时长回收）
  }
  draw() {
    const FX = CONFIG.weapons.frostblade.wave.fx;
    // 拖尾（越旧越淡）
    for (const t of this.trail) {
      const k = clamp(t.life / t.max, 0, 1);
      frostCrescentPath(t.x, t.y, this.r * (0.3 + 0.5 * k), this.angle);
      ctx.globalAlpha = 0.35 * k;
      ctx.fillStyle = "#BFE9FF";
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    // R122b：判定是半径 r 的整圆，而新月只是其中一条弧带 → 先铺一层覆盖整圆的柔光，
    //        让「看着多大就打到多大」（原来视觉比碰撞箱小一圈）
    const drawR = this.r * FX.drawScale;
    const gr = ctx.createRadialGradient(this.x, this.y, drawR * 0.15, this.x, this.y, drawR);
    gr.addColorStop(0, "rgba(200,242,255," + FX.glowAlpha.toFixed(3) + ")");
    gr.addColorStop(0.75, "rgba(150,220,255," + FX.glowMidAlpha.toFixed(3) + ")");
    gr.addColorStop(1, "rgba(130,210,255,0)");
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(this.x, this.y, drawR, 0, TAU);
    ctx.fill();
    // 本体新月（同样按视觉半径放大）
    frostCrescentPath(this.x, this.y, drawR, this.angle);
    ctx.shadowColor = "#7FD8FF";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#EAFBFF";
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

class SwordWaveFx {
  constructor(angle, dmg) {
    const S = CONFIG.items.swordWave;
    this.x = player.x; this.y = player.y;
    this.angle = angle;
    this.dmg = dmg;
    this.crit = lastCrit;                    // 剑气是否暴击（跟随本次挥砍的暴击判定）
    this.v0 = 2 * S.distance / S.duration;   // 匀减速到 0：初速 v0 = 2s/t
    this.decel = this.v0 / S.duration;       // 减速度
    this.t = 0;
    this.hitSet = new Set();                 // 每个敌怪只结算一次
    this.structHit = new Set();              // 攻城玩法：每个结构物只结算一次
    this.dead = false;
  }
  update(dt) {
    const S = CONFIG.items.swordWave;
    const prev = Math.min(this.t, S.duration);
    this.t += dt;
    const cur = Math.min(this.t, S.duration);
    // 匀减速位移 s(τ) = v0·τ - a·τ²/2（时间段差分前进）
    const sAt = (τ) => this.v0 * τ - 0.5 * this.decel * τ * τ;
    const move = sAt(cur) - sAt(prev);
    if (move > 0) {
      this.x += Math.cos(this.angle) * move;
      this.y += Math.sin(this.angle) * move;
    }
    // 命中：新月弧线附近的敌怪（垂直于飞行方向、宽 S.width 内，前沿掠过即结算）
    const cosA = Math.cos(this.angle), sinA = Math.sin(this.angle);
    // 宽相位：用「覆盖整条弧线」的圆查询（外接圆），精确条件仍在回调里判定 → 结果与全量遍历一致
    const maxR = useEnemyGrid() ? enemyGrid.maxR : 40;
    const reach = Math.hypot(Math.max(30, maxR), S.width / 2 + maxR) + maxR;
    forEachHitPointInCircle(this.x, this.y, reach, (e, hp) => {
      if (e.dead || this.hitSet.has(e)) return;
      const dx = hp.x - this.x, dy = hp.y - this.y;
      const along = dx * cosA + dy * sinA;        // 沿飞行方向的前后偏移
      const perp = Math.abs(-dx * sinA + dy * cosA); // 到弹道中线的垂距
      if (along >= -hp.r && along <= 30 && perp <= S.width / 2 + hp.r) {
        this.hitSet.add(e);
        // 剑气同样施加击退，击退力与能量剑本体一致
        e.takeHit(this.dmg, cosA, sinA, hp, CONFIG.weapons.blade.knockback);
        pushDmgText(hp.x, hp.y - hp.r - 12, this.dmg, "#FFD700", this.crit);
        recordPlayerDamage(this.dmg);
      }
    });
    // 攻城玩法：剑气同样命中结构物（每道剑气每个结构物只结算一次；仅限玩家所在区域）
    if (inSiege()) {
      for (const st of siegeStructures()) {
        if (st.destroyed || !siegeCanDamage(st) || this.structHit.has(st)) continue;
        const px = st.x, py = st.kind === "wall" ? this.y : st.y;
        const reach = st.kind === "wall" ? st.half : st.r;
        if (dist(px, py, this.x, this.y) <= reach + S.width / 2) {
          this.structHit.add(st);
          st.takeDamage(this.dmg, px, py);
        }
      }
    }
    if (this.t >= S.duration + S.fadeTime) this.dead = true; // 飞完距离后渐隐消失
  }
  draw() {
    const S = CONFIG.items.swordWave;
    const k = this.t <= S.duration ? 1 : clamp(1 - (this.t - S.duration) / S.fadeTime, 0, 1); // 渐隐系数
    const r = S.width / 2;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.globalAlpha = 0.5 * k;
    ctx.fillStyle = "#9BD9FF";
    // 新月形：前凸外弧 + 后凹内弧
    ctx.beginPath();
    ctx.arc(0, 0, r, -1.1, 1.1);
    ctx.arc(r * 0.45, 0, r * 0.82, 0.95, -0.95, true);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.9 * k;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}

// —— 伤害跳字（玩家造成伤害为黄色，敌方为红色）——
// opts.scale：字号倍数；opts.riseDistance：匀减速上浮总距离(px)；opts.blinks / opts.blinkPeriod：平滑明暗呼吸次数与周期
// opts.life：直接指定存活时间 (s)，优先级最高（攻城玩法的长跳字用它延长到 2s）
class DamageText {
  constructor(x, y, value, color, opts = {}) {
    this.x = x + rand(-8, 8); // 轻微随机偏移，避免重叠
    this.y = y;
    this.text = String(value);
    this.color = color;
    this.scale = opts.scale || 1;
    this.blinks = opts.blinks || 0;
    this.blinkPeriod = opts.blinkPeriod || CONFIG.fx.playerHurtTextBlinkPeriod;
    // 呼吸型跳字：存活时间 = 明暗次数 × 周期；显式 life 最优先；否则用默认寿命
    const life = opts.life || (this.blinks > 0 ? this.blinks * this.blinkPeriod : CONFIG.fx.damageTextLife);
    this.life = life;
    this.maxLife = life;
    this.riseDistance = opts.riseDistance || (life >= CONFIG.fx.damageTextFloatMinLife ? CONFIG.fx.damageTextFloatRise : 0);
    if (this.riseDistance > 0) {
      // 匀减速上浮（玩家受伤跳字 / 长寿命跳字）：初速 v0 = 2d/T、减速度 a = v0/T，正好在 T 内走完 d 并停在顶点
      this.v0 = 2 * this.riseDistance / life;
      this.vy = -this.v0;
      this.accel = this.v0 / life;  // 正值：vy 由 -v0 线性趋近 0
      this.vx = 0;
      this.gravity = 0;
    } else {
      // 普通短跳字（玩家造成的伤害 / 敌怪buff）：**抛物线轨迹**
      // 初速斜向上抛 + 恒定重力 → 先升后落；水平分速度带随机浮动 → 一排跳字呈扇形散开不重叠
      this.vy = -CONFIG.fx.damageTextRiseSpeed;
      this.accel = 0;                                        // 抛物线的加速度由 gravity 提供
      this.gravity = CONFIG.fx.damageTextGravity;
      const sp = CONFIG.fx.damageTextVxSpread;
      this.vx = rand(-sp, sp);
    }
  }
  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (this.accel) this.vy += this.accel * dt;
    if (this.gravity) this.vy += this.gravity * dt;
    this.life -= dt;
  }
  get dead() { return this.life <= 0; }
  draw() {
    if (this.blinks > 0) {
      // 平滑明暗呼吸：不透明度在 [min, max] 间按余弦往复（起步最亮、每半周期一次最暗）
      const A = CONFIG.fx;
      const mid = (A.playerHurtTextAlphaMax + A.playerHurtTextAlphaMin) / 2;
      const amp = (A.playerHurtTextAlphaMax - A.playerHurtTextAlphaMin) / 2;
      const elapsed = this.maxLife - this.life;
      ctx.globalAlpha = mid + amp * Math.cos(TAU * elapsed / this.blinkPeriod);
    } else {
      ctx.globalAlpha = clamp(this.life / this.maxLife, 0, 1); // 普通跳字随时间淡出
    }
    ctx.fillStyle = this.color;
    ctx.font = "bold " + Math.round(CONFIG.fx.damageTextBaseScale * this.scale) + "px Consolas, 'Microsoft YaHei', monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.text, this.x, this.y);
    ctx.globalAlpha = 1;
  }
}

// 玩家受伤跳字：字号放大 + 匀减速上浮 + 明暗呼吸后消失（数值见 CONFIG.fx.playerHurtText*）
function pushPlayerHurtText(x, y, dealt) {
  damageTexts.push(new DamageText(x, y, dealt, "#FF2A3C", {
    scale: CONFIG.fx.playerHurtTextScale,
    blinks: CONFIG.fx.playerHurtTextBlinks,
    blinkPeriod: CONFIG.fx.playerHurtTextBlinkPeriod,
    riseDistance: CONFIG.fx.playerHurtTextRise
  }));
}

// 通用跳字（可直接传文本）：字号放大 + 匀减速上浮 + 明暗呼吸后消失
function pushHurtText(x, y, text, fontPx) {
  damageTexts.push(new DamageText(x, y, text, "#FF2A3C", {
    scale: fontPx / CONFIG.fx.damageTextBaseScale,
    blinks: CONFIG.fx.playerHurtTextBlinks,
    blinkPeriod: CONFIG.fx.playerHurtTextBlinkPeriod,
    riseDistance: CONFIG.fx.playerHurtTextRise
  }));
}

// —— 玩家子弹 ——
// —— 玩家子弹（粒子枪 / 霰弹枪共用；霰弹枪的弹体外观与粒子枪完全一致）——
// damageBonus：该武器的成长伤害加成；speedMult：速度倍率（霰弹枪每发 ±20% 浮动）
// baseDamage：基础伤害来源（默认粒子枪）；pierce：可继续穿透的敌怪数（「穿身」道具，0 = 命中即消失）
class PlayerBullet {
  // radiusMult：子弹半径倍率（粒子枪 5 级 = ×5）；splash：命中溅射 { radius, pct }（霰弹枪 4/5 级）
  // canSplit：命中后是否爆裂出子弹（霰弹枪 4/5 级母弹 = true；爆出的子子弹 = false，不再二次分裂）
  constructor(x, y, dirX, dirY, damageBonus = 0, speedMult = 1, baseDamage = CONFIG.weapons.particle.damage, pierce = 0, knockback = CONFIG.weapons.particle.knockback, radiusMult = 1, splash = null, canSplit = false, debuffKind = null, debuffDur = 0, color = null) {
    const W0 = CONFIG.weapons.particle; // 外观与基准速度统一取粒子枪
    this.x = x; this.y = y;
    this.speed = W0.bulletSpeed * speedMult;
    this.vx = dirX * this.speed;
    this.vy = dirY * this.speed;
    this.radiusMult = radiusMult;                    // 供爆裂子子弹继承
    this.r = W0.bulletRadius * radiusMult;
    this.splashRadius = splash ? splash.radius : 0;  // 命中溅射半径（0 = 无溅射）
    this.splashPct = splash ? splash.pct : 0;        // 溅射伤害比例（1 = 等值伤害）
    this.knockback = knockback;                      // 击退力（由发射它的武器决定：粒子枪 / 霰弹枪各有自己的配置）
    // 伤害 = (基础 + 成长加成) × 输出伤害倍率，叠加 0.75x ~ 1.3x 浮动（发射时确定，命中时结算）
    this.damage = playerDamage(baseDamage + damageBonus);
    this.crit = lastCrit;                            // 本次伤害是否暴击（跳字用）
    this.canSplit = canSplit;                        // 命中后是否爆裂（霰弹枪 4/5 级）
    // 命中时给敌怪挂的buff（霰弹枪 = 着火；子子弹继承母弹的 debuffKind / debuffDur）
    this.debuffKind = debuffKind;
    this.debuffDur = debuffDur;
    // 弹体颜色：霰弹枪 = 橙黄（与粒子枪的淡青区分），其余武器沿用粒子枪默认色
    this.color = color || CONFIG.weapons.particle.bulletColor;
    // 拖尾 / 光晕的色相跟随弹体色（霰弹枪 = 橙黄、粒子枪 = 淡青），不再统一成淡青
    this.glowHue = hexHue(this.color);
    // 「精准凝视」挂件：按概率让这发子弹自动追踪最近敌怪（速度大小不变，方向始终指向最近敌怪）
    this.homing = Math.random() < player.mods.homingChance;
    this.pierce = pierce;                            // 剩余穿透次数（每命中一只 -1）
    this.hitSet = pierce > 0 ? new Set() : null;      // 穿透弹：记录已命中的敌怪，避免同一只被反复结算
    this.life = CONFIG.bullets.life;                  // R123：存在时长（不再飞出边界即清除）
    this.dead = false; // 命中标记（普通属性，碰撞时可赋值）
  }
  update(dt) {
    if (this.homing) {
      // 瞄准「离子弹最近的命中点」（与伤害判定共用同一套 hitPoints 数据）：
      // 多体节 Boss（灭生灾虫）也能精确锁到离子弹最近的体节，而不是瞄准敌怪「本体坐标」
      const t = nearestEnemyHit(this.x, this.y);
      if (t) {
        const dx = t.hp.x - this.x, dy = t.hp.y - this.y;
        const d = Math.hypot(dx, dy) || 1;
        this.vx = dx / d * this.speed;
        this.vy = dy / d * this.speed;
      }
    }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // R123：取消「飞出边界即清除」，改为存在时长耗尽后回收（默认 15 秒）
    this.life -= dt;
    if (this.life <= 0) this.dead = true;
  }
  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, TAU);
    ctx.fill();
  }
}

// —— 敌方子弹 ——
class EnemyBullet {
  // color：子弹颜色；bounces：可边界反弹次数（默认 0 = 不反弹）；radius：子弹半径
  // centerFade：由中心向四周变透明的圆（径向渐变，巨怪环型弹幕用）
  constructor(x, y, dirX, dirY, speed, damage, color, bounces = 0, radius = CONFIG.shooter.bulletRadius, shape = "circle", centerFade = false) {
    this.x = x; this.y = y;
    this.vx = dirX * speed; this.vy = dirY * speed;
    this.r = radius;
    this.shape = shape; // "circle" 圆形 | "tri" 三角形（血弹）
    this.damage = damage;
    this.color = color || "#FF2A3C";
    this.centerFade = centerFade;
    this.bouncesLeft = bounces;
    // R123：存在时长。反弹弹幕（巨怪反弹大子弹）在反弹次数用尽之后才开始计时
    this.life = CONFIG.bullets.life;
    this.dead = false; // 命中标记（普通属性，碰撞时可赋值）
    this.homing = null; // 可选追踪：{ time: 剩余秒数, turnRate: rad/s }
    this.abyssWaterHoming = false; // R117 深渊水弹：追踪条件每帧按「在水中」现算（水面生效、上岸直线）
    // R117 深渊水弹：长拖尾（{step, max, pts:[]}；每 step 秒记一个采样点）
    this.trail = null;
    this.accel = 0; // R117：沿飞行方向的加速度 (px/s²)，0 = 匀速
  }
  update(dt) {
    // R117：沿飞行方向的加速度（巨怪静止弹幕：200px/s 初速 + 800px/s² 加速）
    if (this.accel) {
      const sp = Math.hypot(this.vx, this.vy) || 1;
      const ns = sp + this.accel * dt;
      this.vx = this.vx / sp * ns;
      this.vy = this.vy / sp * ns;
    }
    // 拖尾采样（先记再移动，避免首个点与本体重合）
    if (this.trail) {
      this.trail.acc = (this.trail.acc || 0) + dt;
      if (this.trail.acc >= this.trail.step) {
        this.trail.acc = 0;
        this.trail.pts.push({ x: this.x, y: this.y });
        if (this.trail.pts.length > this.trail.max) this.trail.pts.shift();
      }
    }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // 追踪尖刺：限时限速转向朝玩家
    // R117 深渊水弹：追踪是「按需现算」的 —— 只要弹体或玩家还在水里就一直咬人，
    // 弹体飞到陆地（或玩家上岸）就恢复直线，符合「在水中时可追踪，否则直线移动」。
    if (this.abyssWaterHoming && !this.homing) this.homing = { time: Infinity, turnRate: CONFIG.purgatory.piranha.abyss.turnRate };
    const homingOn = this.homing && this.homing.time > 0
      && (!this.abyssWaterHoming || islandWaterAt(this.x, this.y) || islandWaterAt(player.x, player.y));
    if (homingOn) {
      if (this.homing.time !== Infinity) this.homing.time -= dt;
      const sp = Math.hypot(this.vx, this.vy);
      const cur = Math.atan2(this.vy, this.vx);
      const target = Math.atan2(player.y - this.y, player.x - this.x);
      const diff = Math.atan2(Math.sin(target - cur), Math.cos(target - cur));
      const na = cur + clamp(diff, -this.homing.turnRate * dt, this.homing.turnRate * dt);
      this.vx = Math.cos(na) * sp;
      this.vy = Math.sin(na) * sp;
    }
    // 边界反弹（剩余反弹次数 > 0 时，以战场边框为准）
    const A = CONFIG.arena;
    if (this.bouncesLeft > 0) {
      let bounced = false;
      if (this.x < this.r && this.vx < 0) { this.vx = -this.vx; bounced = true; }
      else if (this.x > A.width - this.r && this.vx > 0) { this.vx = -this.vx; bounced = true; }
      if (this.y < this.r && this.vy < 0) { this.vy = -this.vy; bounced = true; }
      else if (this.y > A.height - this.r && this.vy > 0) { this.vy = -this.vy; bounced = true; }
      if (bounced) {
        this.bouncesLeft--;
        // 位置钳回战场内，避免卡在边界
        this.x = clamp(this.x, this.r, A.width - this.r);
        this.y = clamp(this.y, this.r, A.height - this.r);
      }
    }
    // R123：取消「飞出边界即清除」，改为存在时长耗尽后回收（默认 15 秒）；
    //       还能反弹的弹幕（巨怪反弹大子弹）先把反弹次数用完，从用尽那一刻才开始计时
    if (this.bouncesLeft <= 0) {
      this.life -= dt;
      if (this.life <= 0) this.dead = true;
    }
  }
  draw() {
    // R117 深渊水弹：先画长拖尾（越旧越淡越细）
    if (this.trail && this.trail.pts.length > 1) {
      const n = this.trail.pts.length;
      for (let i = 0; i < n; i++) {
        const p = this.trail.pts[i], k = (i + 1) / n;
        ctx.globalAlpha = 0.42 * k;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, this.r * (0.25 + 0.7 * k), 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    if (this.shape === "spike") {
      // 尖刺（边长10正三角形）：尖端朝飞行方向
      const a = Math.atan2(this.vy, this.vx);
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(a);
      ctx.fillStyle = this.color;
      const R = this.r; // 外接圆半径
      ctx.beginPath();
      ctx.moveTo(R, 0);
      ctx.lineTo(R * Math.cos(2 * Math.PI / 3), R * Math.sin(2 * Math.PI / 3));
      ctx.lineTo(R * Math.cos(4 * Math.PI / 3), R * Math.sin(4 * Math.PI / 3));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      return;
    }
    if (this.shape === "tri") {
      // 三角形子弹（Boss 血弹）：尖端朝飞行方向
      const a = Math.atan2(this.vy, this.vx);
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(a);
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.moveTo(this.r, 0);
      ctx.lineTo(-this.r * 0.8, this.r * 0.8);
      ctx.lineTo(-this.r * 0.8, -this.r * 0.8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      return;
    }
    if (this.centerFade) {
      // 由中心向四周变透明的圆：径向渐变（中心实心 → 边缘全透明）
      const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r);
      g.addColorStop(0, this.color);
      g.addColorStop(1, withAlpha(this.color, 0));
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = this.color;
    }
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, TAU);
    ctx.fill();
  }
}

/* ============================================================
 * 道具玩法：场上道具 / 图标 / 电场 / 投掷炸弹
 * ============================================================ */

// —— 场上可拾取道具 ——
class FieldItem {
  constructor(kind, x, y) {
    this.kind = kind;   // CONFIG.items.permanent / consumable 的键名
    this.x = x; this.y = y;
    this.r = 16;              // 视觉半径
    this.bobT = rand(0, TAU); // 上下浮动动画相位
    this.age = 0;             // 场上存在时间（超过 expireTime 消失）
    this.dead = false;
  }
  get isConsumable() { return !!CONFIG.items.consumable[this.kind]; }
  get name() { return (this.isConsumable ? CONFIG.items.consumable : CONFIG.items.permanent)[this.kind].name; }
  get desc() { return (this.isConsumable ? CONFIG.items.consumable : CONFIG.items.permanent)[this.kind].desc; }
  get typeTag() { return this.isConsumable ? "消耗类" : "永久提升类"; }
  update(dt) {
    this.bobT += dt;
    this.age += dt;
    if (this.age >= CONFIG.items.expireTime) this.dead = true; // 场上超时消失
  }
  draw() {
    const bob = Math.sin(this.bobT * 2.5) * 3; // 缓慢上下浮动
    const x = this.x, y = this.y + bob;
    const left = CONFIG.items.expireTime - this.age;
    ctx.globalAlpha = left < 1 ? clamp(left, 0, 1) : 1; // 最后 1s 渐隐
    // 道具素材图（自带底圆；素材未就绪时画灰色圆兜底）
    if (!drawImageFit(IMG[this.kind], x, y, this.r * 2)) {
      ctx.fillStyle = "#888888";
      ctx.beginPath();
      ctx.arc(x, y, this.r, 0, TAU);
      ctx.fill();
    }
    // 剩余寿命环形指示：细环（与玩家冲刺冷却同款），剩余越少颜色越暖（青→黄→红）
    const frac = clamp(left / CONFIG.items.expireTime, 0, 1);
    ctx.strokeStyle = `hsl(${(190 * frac).toFixed(0)}, 90%, 60%)`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, this.r + 5, -Math.PI / 2, -Math.PI / 2 + TAU * frac);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// —— 麻痹球电场：淡蓝圆 + 旋转虚线边框 ——
function drawShockField(f) {
  const fade = clamp(f.life / 2, 0, 1); // 最后 2s 渐隐
  ctx.globalAlpha = 0.2 * fade;
  ctx.fillStyle = "#7FC4FF";
  ctx.beginPath();
  ctx.arc(f.x, f.y, f.r, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 0.75 * fade;
  ctx.strokeStyle = "#BFE3FF";
  ctx.lineWidth = 2;
  ctx.setLineDash([14, 10]);
  ctx.lineDashOffset = -globalTime * 60; // 虚线流动，暗示电场运转
  ctx.beginPath();
  ctx.arc(f.x, f.y, f.r, 0, TAU);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
}

// 敌怪减速查询：电场减速 × 寒冰屏障减速（「寒冰屏障」挂件：被你击中的敌怪 3s 内移速 -25%）
// e 可省略（省略时只算电场）
function slowMultOf(x, y, e) {
  let m = 1;
  for (const f of shockFields) {
    if (dist(x, y, f.x, f.y) <= f.r) { m = CONFIG.items.paralyze.slowMult; break; }
  }
  // 石头类（地宫巨石）：不吃冷冻 / 冻伤减速
  if (e && !e.slowImmune) {
    if (e.frostTimer > 0) m *= 1 - CONFIG.gadget.frost.slow;
    // R122：冻伤（凛冽冰雾 / 寒霜波）—— 移速降低 slow 比例，与上面两类减速乘算
    if (e.db && e.db.frostbite > 0) m *= 1 - CONFIG.debuffs.frostbite.slow;
    // R147：稀饭（白饭发射器）—— 移速降低 slow 比例（与其它减速乘算）
    if (e.db && e.db.congee > 0) m *= 1 - CONFIG.debuffs.congee.slow;
  }
  // 海岛：陆生敌怪泡在水里时受到额外的阻尼（食人鱼是水生怪，不受影响）
  if (islands.length > 0 && (!e || e.type !== "piranha") && islandWaterAt(x, y)) m *= CONFIG.scene.island.enemyWaterMult;
  return m;
}

// —— 投掷炸弹（子弹类：直线飞行，碰到敌怪爆炸，范围伤害）——
class BombBullet {
  constructor(x, y, dirX, dirY) {
    this.x = x; this.y = y;
    this.vx = dirX * CONFIG.items.bombSpeed;
    this.vy = dirY * CONFIG.items.bombSpeed;
    this.r = 9;
    this.isBomb = true; // 玩家子弹主循环按此跳过普通子弹逻辑
    this.life = CONFIG.bullets.life; // R123：存在时长（不再飞出边界即清除）
    this.dead = false;
  }
  update(dt) {
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // R123：存在时长耗尽后回收（取消「飞出战场边界即清除」）
    this.life -= dt;
    if (this.life <= 0) this.dead = true;
  }
  // 爆炸：对半径内所有敌怪各结算一次伤害（多命中点敌怪按最近判定点测距）
  explode() {
    this.dead = true;
    const B = CONFIG.items.bomb;
    forEachNearestHitInRange(this.x, this.y, B.radius, (e, hp, d) => {
      const hx = hp.x, hy = hp.y;
      if (d <= B.radius + (e.r || 20)) {
        rollCrit();
        const bd = applyCrit(Math.max(1, Math.round(B.damage * outMul())));
        e.takeHit(bd, (hx - this.x) / (d || 1), (hy - this.y) / (d || 1));
        pushDmgText(hx, hy - (e.r || 20) - 12, bd, "#FFD700", lastCrit);
        recordPlayerDamage(bd);
      }
    });
    // 爆炸特效：橙色粒子 + 白色扩散环 + 震屏
    for (let i = 0; i < 24; i++) {
      const a = rand(0, TAU), sp = rand(120, 420);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp, 0.5, i % 2 ? "#FFA040" : "#FFE080", 3.5));
    }
    rings.push(new KillRing(this.x, this.y));
    addShake(8, 0.3);
    sfxKill();
  }
  draw() {
    // 飞行炸弹素材图（assets/image/bomb.png，自带底圆与引线）
    drawImageFit(IMG.bomb, this.x, this.y, this.r * 2);
  }
}

// 「副手武器」当前触发间隔（秒）：随已选次数缩短，有下限（定义在 Player 类之外，供 updateOffhand 调用）
// 第 1 次 = interval；每多选一次再减 step（未获得时返回 0）
function offhandIntervalSec() {
  const O = CONFIG.growth.offhand, picks = player.mods.offhandPicks;
  if (!(picks > 0)) return 0;
  return Math.max(O.minInterval, O.interval - (picks - 1) * O.step);
}

// —— 玩家 ——
class Player {
  constructor() {
    this.reset();
  }
  reset() {
    // 初始位置：攻城玩法在「安全区」正中央，其余模式在战场正中心
    if (playStyle === "siege") {
      this.x = siegeZoneRect(0).cx; this.y = CONFIG.arena.height / 2;
    } else {
      this.x = CONFIG.arena.width / 2; this.y = CONFIG.arena.height / 2;
    }
    this.vx = 0; this.vy = 0;
    this.mods = {                    // 升级奖励成长修正值（重置为初始）
      fireRateMult: 1,               // 粒子枪射速倍率
      particleDmgBonus: 0,           // 粒子枪伤害加成
      bladeDmgMult: 1,               // 能量剑伤害倍率
      bladeRadiusMult: 1,            // 能量剑范围倍率
      // —— 凛冽（R122）——
      frostbladeDmgMult: 1,          // 凛冽伤害倍率（含冰雾；奖励「刺骨」×1.1/次）
      frostbladeRateMult: 1,         // 凛冽挥舞速度倍率（间隔的除数）
      frostWaveInterval: 0,          // 寒霜波发射间隔 (s)：0 = 未解锁（4 级起 0.4 / 5 级 0.3）
      frostWaveT: 0,                 // 寒霜波距下一发的计时 (s)
      frostMistDmgMult: 1,           // 冰雾伤害倍率（道具「绝对零度」×1.15/次）
      frostbiteDmgMult: 1,           // 冻伤 buff 伤害倍率（道具「绝对零度」×1.15/次）
      snowDance: false,              // 奖励「雪花之舞」：每 5 秒朝四周发射 3 道寒霜波
      snowDanceT: 0,                 // 「雪花之舞」距下一轮的计时 (s)
      snowDancePicks: 0,             // R124：「雪花之舞」已选次数（重复选择 → 发射间隔 -0.5s，最低 1s）
      laserDmgBonus: 0,              // 激光炮主激光伤害加成
      sideLasers: 0,                 // 副激光道数（0 = 未获得）
      sideLaserDmg: 2,               // 副激光伤害（重复选择 +2）
      maxHpBonus: 0,                 // 最大生命「固定」加成（道具 / 奖励：直接加数值）
      maxHpPct: 0,                   // 最大生命「百分比」加成（「生命胶质」）：在「基础 + 固定加成」之上乘算
      moveSpeedMult: 1,              // 移速倍率
      dashDamage: 0,                 // 冲刺撞击伤害（0 = 未获得；初始 20，重复 +10）
      knockbackMult: 1,              // 击退力倍率（「力量十足 / 泰坦之拳」：倍率 = multBase-(multBase-当前)×multDecay）
      armor: 0,                      // 防御：受击时抵消等量敌怪伤害（每次选择 +4）
      critChance: 0,                 // 暴击率（「暴力手套」+0.18 / 「特种头盔」+0.08）；暴击伤害 2 倍
      currencyPickupRange: 0,        // 货币吸附半径下限（「吸金磁」= 120px；与原半径取较大值）
      goldDropBonus: 0,              // 敌怪金点掉落数量加成（「贪婪证」= 0.25）
      crystalDropBonus: 0,           // 敌怪晶标掉落概率加成（「至尊化险核心」= 0.25，乘在掉率上）
      // —— 至尊四件套带来的开关 / 覆盖值（R118b）——
      coreDebuffMult: 1,             // 「至尊野蛮核心」：buff（buff）伤害倍率（= 3，与邪恶臂环乘算）
      baseHpOverride: 0,             // 「至尊统御核心」：覆盖基础生命值（>0 时替代 CONFIG.player.maxHp）
      shieldFullBlock: false,        // 「至尊统御核心」：举盾方向伤害全部抵消（抵消率 100%）
      phantomCdOverride: 0,          // 「至尊闪灵核心」：瞬移冷却覆盖值 (s)（0 = 用幻影护符的配置）
      waterDragIgnore: false,        // 「至尊化险核心」：无视水中阻力（等同鱼人 buff 的水下手感）
      nightVisMult: 1,               // 「至尊化险核心」：暗夜可见度倍率（= 2，圆形可见区与手电筒射程同放大）
      // —— 炼狱区两件（R123）——
      dashImmune: false,             // 「冲锋之盾」：冲刺期间免疫所有伤害
      coreDashDamage: 0,             // 「冲锋之盾」：冲刺撞击伤害（与 dashDamage 取较大值）
      umbrella: false,               // 「弹雨之伞」：擦弹蓄能开启
      umbrellaEnergy: 0,             // 「弹雨之伞」：当前能量（0 ~ maxEnergy）
      gongBrick: false,              // 「地宫之砖」(R142)：地宫机关三件套开启（火珠 / 毒炮 / 激光机关）
      regenRate: 0,                  // 持续回血速度 HP/s（道具玩法「活力胶囊」+0.5/个，挂件「自愈手环」+0.5）
      outgoingDamageMult: 1,         // 输出伤害倍率（挑战模式「战前准备」增益，对所有玩家伤害来源生效）
      swordBodyBonus: 0,             // 「剑气」带来的能量剑本体伤害加成（每次重复拾取 +10%）
      swordWaveActive: false,        // 「剑气」：挥砍时发射新月形剑气
      swordWavePct: 0,               // 剑气伤害占挥砍伤害比例（首次 0.2，重复拾取 +0.1）
      prismActive: false,            // 「三棱镜」：激光炮 ±15° 副激光已解锁
      prismSideDmg: 2,               // 三棱镜副激光伤害（首次 2，重复拾取 +1）
      shieldPicks: 0,                // 「盾牌」已选次数（0 = 未获得；每次 +1，抵消率逐档提升）
      xpMult: 1,                     // 经验获取倍率
      // —— 敌怪buff相关（第 102 轮）——
      poisonOnHit: false,            // 「淬毒」：所有攻击附带中毒
      poisonDmgMult: 1,              // R124：「淬毒」重复选择 → 中毒这一种 buff 的伤害倍率（每次 ×1.2）
      debuffDamageMult: 1,           // 「dot流」：buff伤害倍率（每次 ×1.2）
      debuffDurBonus: 0,             // 「dot流」：buff持续时间加成（每次 +0.05，即 +5%）
      evilBracer: false,             // 「邪恶臂环」：buff伤害翻倍（倍率读 CONFIG.gadget.evilBracer）
      offhandPicks: 0,               // 「副手武器」：已选次数（0 = 未获得；间隔随次数缩短）
      offhandTimer: 0,               // 距下一次触发副手武器的倒计时 (s)
      offhandLeft: 0,                // 副手武器本次剩余使用时间 (s)
      offhandWeapon: "",             // 副手武器本次使用的武器 id
      damageReduce: 0,               // 「高效续航」：伤害减免比例（每次 +8%，上限 80%）
      steelSkinReduce: 0,            // 「耐磨钢皮」：伤害减免比例（挂件固定 14%，与上面的奖励减免各自独立乘算）
      // —— 装备系统：后三把武器（雷霆万钧 / 猎命镰刀 / 黑漩 / 至尊征戮之矛）的成长修正 ——
      thunderDmgMult: 1,             // 雷霆万钧伤害倍率（升级奖励「增压器」×1.15）
      thunderRateMult: 1,            // 雷霆万钧射击间隔倍率（升级奖励「高频交流电」×0.9）
      thunderDmgBonus: 0,            // 雷霆万钧伤害加成（道具「百万伏特」+6）
      shotgunRateMult: 1,            // 霰弹枪射击间隔倍率（升级奖励「瞬发」×1.1 → 间隔缩短约 10%）
      shotgunDmgBonus: 0,            // 霰弹枪伤害加成（升级奖励「爆发」+3 / 道具「穿身」+1）
      bulletPierce: 0,               // 子弹最大穿透敌怪数（道具「穿身」+1；粒子枪与霰弹枪共用）
      vortexDmgBonus: 0,             // 黑漩伤害加成（道具「漩涡强化剂」+3）
      vortexDmgMult: 1,              // 黑漩伤害倍率（升级奖励「绞肉机」×1.1）
      vortexSizeMult: 1,             // 黑漩尺寸倍率（升级奖励「巨噬漩涡」×1.1）
      // —— 装备系统：猎命镰刀的成长修正 ——
      scytheRateMult: 1,             // 挥舞间隔倍率（道具「耍刀诀」×0.85）
      scytheSplitBonus: 0,           // 「刀舞」：分裂小刀片数量 +1/次（上限 splitMax-splitMin 次生效）
      scytheDmgBonus: 0,             // 「夺命之志」：本体（挥舞）和刀片伤害 +3/次
      scytheHoming: false,           // 「夺命之志」首次选择：大小刀片获得追踪能力
      // —— 装备系统：至尊征戮之矛的成长修正 ——
      spearHoming: false,            // 「追杀至死」：长矛追踪最近的敌怪
      spearLifeBonus: 0,             // 「追杀至死」重复选择：长矛存在时长 +0.2s/次
      spearCountBonus: 0,            // 「分裂投矛」：每次投射长矛数 +1/次（上限 splitMax-1 次生效）
      spearOverflow: false,          // 「至尊能量溢出」：爆炸时朝两侧射出垂直激光
      spearDmgBonus: 0,              // 「至尊能量溢出」重复拾取：本体 / 爆炸 / 激光各 +4
      // —— 装备系统：白饭发射器（R147，炼狱专属）——
      riceCountBonus: 0,             // 升级奖励「更多白饭」：每次发射的饭粒数 +1/次
      riceDmgMult: 1,                // 饭粒 / 小肥鲸冲撞伤害倍率（局外等级）
      riceWhaleSpeedMult: 1,         // 小肥鲸行为速度倍率（冲撞速度 ×k、冲撞时长 ÷k）
      riceWhaleCount: 1,             // 小肥鲸数量（4 级 2 条 / 5 级 3 条）
      riceWhaleDmgMult: 1,           // 小肥鲸冲撞伤害倍率（道具「神鲸」×1.1/次）
      whaleGoldMult: 1,              // 升级奖励「爆鲸币啦」：被小肥鲸撞死的敌怪金点 ×1.1/次
      // —— 装备系统：挂件（装备即生效）——
      homingChance: 0,               // 「精准凝视」：弹幕自动追踪最近敌怪的概率
      frostAura: false,              // 「寒冰屏障」：被击中的敌怪减速 + 受击冰爆
      phantom: false,                // 「幻影护符」：可瞬移到光标位置（冷却见 CONFIG.gadget.phantom）
      // —— 局外武器等级（由 applyWeaponLevels() 按 equipData.levels 赋值）——
      bladeThrow: false,             // 能量剑 4 级：每挥舞 5 次扔剑旋砍
      bladeThrowCount: 0,            // 距下次扔剑还差几次挥砍
      bladeThrowMult: 1,             // 5 级：扔剑旋砍的伤害与范围额外倍率
      particleSpeedMult: 1,          // 粒子枪弹速倍率
      particleBulletMult: 1,         // 粒子枪 5 级：子弹大小倍率（×5）
      particleRamp: false,           // 粒子枪 3 级：连续射击射速渐增
      particleRampT: 0,              // 连续射击已持续时间 (s)
      multiFire: false,              // 挂件「无限」（R148f）：按住左键时，装备栏全部武器同时开火
      particleGun: false,            // 粒子枪 5 级：射击音效改为 gun.mp3
      laserRateMult: 1,              // 激光炮射速倍率
      laserSuper: false,             // 激光炮 4 级：固定循环「3s 常规 → 1.5s 巨型 → 1s 冷却」
      laserPhase: "normal",          // 激光炮循环阶段：normal（常规）/ super（巨型）/ cool（冷却）
      laserCycleT: 0,                // 激光炮当前阶段已持续时间 (s)
      shotgunCountBonus: 0,          // 霰弹枪单次射弹数增量
      shotgunSplashRadius: 0,        // 霰弹枪 4 级：命中溅射半径（0 = 无）
      shotgunSplashPct: 0,           // 溅射伤害比例（5 级 = 1，等值伤害）
      thunderOrb: false,             // 雷霆万钧 4 级：分裂时生成闪烁电球
      scytheLvDmgMult: 1,            // 猎命镰刀等级伤害倍率（本体与刀片共用）
      scytheTravelMult: 1,           // 猎命镰刀飞行距离倍率
      scytheLingerTime: 0,           // 4 级：小刀片残留时长 (s)
      scytheTrackSpeed: 0,           // 5 级：残留刀片追踪速度 (px/s)
      vortexBolt: false,             // 黑漩 4 级：漩涡周期发射追踪暗影弹
      spearLvDmgMult: 1,             // 至尊征戮之矛等级伤害倍率
      spearRateMult: 1,              // 至尊征戮之矛射速倍率
      // —— 海岛场景 ——
      breathBonus: 0,                // 「肺活量训练」：水下呼吸时间加成 (s)，每级 +breathStep
    };
    this.dashId = 0;                 // 冲刺计数（用于冲刺撞击每只敌怪每次冲刺只结算一次）
    this.hp = this.maxHpTotal;
    this.fireTimer = 0;
    this.weapon = "blade";            // 当前武器：blade / particle / laser（开局由 defaultWeaponId() 覆写）
    this.invincible = 0;              // 剩余无敌时间
    this.timeSinceHit = 0;            // 距上次受击时间（用于回血判定）
    this.regenTimer = 0;              // 回血计时器
    // 冲刺状态
    this.dashTimer = 0;               // 剩余冲刺时间
    this.dashCd = 0;                  // 剩余冷却时间
    this.dashCdMax = CONFIG.player.dashCooldown; // 冷却上限（「忍术秘籍」可降低，下限 0.5s）
    this.phantomCd = 0;               // 「幻影护符」瞬移剩余冷却 (s)
    this.dashDirX = 1; this.dashDirY = 0;
    this.dashMode = dashModeValue(); // 冲刺方向模式：1 = 朝光标，2 = 沿移动方向（首页-设置里选，不再有快捷键）
    this.dotAcc = 0;                  // buff持续掉血的累计值（满 1 点才扣血，保证血量始终为整数）
    this.suffAcc = 0;                 // 海岛窒息掉血的累计值（合并跳字用；掉血本身是连续结算）
    this.chargedEmitTimer = 0;        // 带电buff的天蓝色粒子散发计时 (s)
    // —— 皮肤（纯外观）——
    this.hist = [];                   // 轨迹采样点（最新在前）：霓虹拖尾 / 灾虫朝向判定
    this.skinEmitTimer = 0;           // 「风暴」皮肤的天蓝色粒子散发计时 (s)
    this.faceA = 0;                   // 朝向角（灾虫头部朝向）：按速度方向更新，静止时保持
    this.wormSegs = null;             // 「猎魂灾虫」体节（boss 同款跟随；null = 尚未初始化）
  }
  get dashing() { return this.dashTimer > 0; }
  // 有效生命上限 = 基础 + 奖励加成
  // 生命上限 = (基础生命 + 固定加成) × (1 + 百分比加成)
  // 「生命胶质」提供百分比加成：先加完所有固定加成（道具 / 奖励），再整体乘算
  // 「至尊统御核心」用 baseHpOverride 直接把「基础生命」改成 150（其余加成照旧）
  get maxHpTotal() { return Math.round(((this.mods.baseHpOverride || CONFIG.player.maxHp) + this.mods.maxHpBonus) * (1 + this.mods.maxHpPct)); }
  // 有效防御 = 常驻防御 + 铁皮药剂临时加成（道具玩法）
  get armorTotal() { return this.mods.armor + (ironSkinTimer > 0 ? CONFIG.items.ironskin.armor : 0); }
  // 「盾牌」抵消率（未获得时为 0）；「至尊统御核心」直接拉满到 100%
  get shieldBlock() {
    const n = this.mods.shieldPicks;
    if (n <= 0) return 0;
    if (this.mods.shieldFullBlock) return 1;
    return Math.min(CONFIG.shield.maxBlock, CONFIG.shield.baseBlock + CONFIG.shield.stepBlock * (n - 1));
  }
  // 举盾中：按住举盾键（默认 F，可在首页-设置中自定义）且已获得盾牌；举盾期间无法攻击
  get shielding() { return !!keys[keyBinds.shield] && this.shieldBlock > 0; }
  // 「盾牌」方向判定：伤害来源位于举盾一侧（举盾方向 = 瞄准方向）时返回 true
  blockFrom(srcDir) {
    if (!srcDir) return false;
    const len = Math.hypot(srcDir.x, srcDir.y);
    if (len < 1e-6) return false;
    const d = aimDir();
    return (srcDir.x / len) * d.x + (srcDir.y / len) * d.y > 0;
  }

  update(dt) {
    const P = CONFIG.player;

    // ---- buff倒计时（中毒 / 冷冻 / 带电）----
    const BF = CONFIG.buffs;
    if (poisonTimer > 0) poisonTimer = Math.max(0, poisonTimer - dt);
    if (chillTimer > 0) chillTimer = Math.max(0, chillTimer - dt);
    if (chargedTimer > 0) chargedTimer = Math.max(0, chargedTimer - dt);
    if (burnTimer > 0) burnTimer = Math.max(0, burnTimer - dt);
    // 带电：身上不断喷出风暴战士同款天蓝色粒子（与风暴战士共用 emitInterval）
    if (chargedTimer > 0) {
      this.chargedEmitTimer -= dt;
      if (this.chargedEmitTimer <= 0) {
        this.chargedEmitTimer = CONFIG.storm.emitInterval;
        const a = rand(0, TAU), es = rand(20, 90);
        particles.push(new Particle(this.x, this.y, Math.cos(a) * es, Math.sin(a) * es, 0.5, "#7FDFFF", 2.5));
      }
    } else {
      this.chargedEmitTimer = 0;
    }

    // ---- 冲刺 ----
    // 海岛：进海里时改用场景指定的加速度与阻尼（水里更「黏」，起步与刹车都更快）；
    //「鱼人」buff（潜水装置）期间不受水中阻尼影响，按陆地手感移动
    const inWater = islands.length > 0 && islandWaterAt(this.x, this.y);
    const waterDrag = inWater && mermanTimer <= 0 && !this.mods.waterDragIgnore; // 「至尊化险核心」：无视水中阻力
    if (this.dashCd > 0) this.dashCd -= dt;
    if (rampageTimer > 0) {
      // 所向披靡：恒速冲向光标，忽略普通输入与冲刺（免伤见 takeDamage，秒杀见接触判定）
      rampageTimer -= dt;
      const m = worldMouse();
      const dx = m.x - this.x, dy = m.y - this.y;
      const len = Math.hypot(dx, dy);
      if (len > 1) {
        this.vx = dx / len * CONFIG.items.rampage.speed;
        this.vy = dy / len * CONFIG.items.rampage.speed;
      } else { this.vx = 0; this.vy = 0; } // 光标就在身上：原地停住
    } else if (this.dashTimer > 0) {
      // 冲刺中：固定方向固定速度，忽略普通输入（水中冲刺速度减半 → 距离同样减半）
      this.dashTimer -= dt;
      const sp = P.maxSpeed * P.dashSpeedMult * (inWater ? CONFIG.scene.island.dashMult : 1);
      this.vx = this.dashDirX * sp;
      this.vy = this.dashDirY * sp;
    } else {
      // 触发冲刺：仅绑定键（默认 Shift）；方向取决于冲刺模式（1 朝光标 / 2 沿移动方向，无输入时退回朝光标）
      if (keys[keyBinds.dash] && this.dashCd <= 0) {
        let dx, dy;
        if (this.dashMode === 2) {
          const inp = moveInput();
          if (inp.x || inp.y) { dx = inp.x; dy = inp.y; }
        }
        if (dx === undefined) {
          const m = worldMouse();
          dx = m.x - this.x; dy = m.y - this.y;
        }
        const len = Math.hypot(dx, dy) || 1;
        this.dashDirX = dx / len; this.dashDirY = dy / len;
        this.dashTimer = P.dashDuration;
        this.dashCd = this.dashCdMax;
        this.dashId++; // 新的一次冲刺（冲刺撞击按此判定每只敌怪只结算一次）
        sfxDash();
      }

      // ---- 常规移动：加速度 + 帧率无关阻尼 ----
      // 注意：本移动模型的稳态速度由「加速度 ↔ 阻尼」的平衡决定（v* = a·dt·d/(1-d)），
      // 低于 maxSpeed 上限，因此只乘限速倍率是无效的（限速分支永不触发）。
      // 移速倍率必须同时缩放加速度，才能线性提升实际移速（1.0 倍时与原始手感完全一致）。
      // 冷冻buff：移速 -35%（同样同时缩放加速度与限速，冲刺速度不受影响）
      const inp = moveInput();
      // 冰雪天：站在结冰湖泊上时改用场景指定的加速度与阻尼（湖面更滑），并额外获得 +25% 移速
      const onLake = snowLakes.length > 0 && !!snowLakeAt(this.x, this.y);
      const spMult = this.mods.moveSpeedMult * (chillTimer > 0 ? 1 - BF.chill.slow : 1)
        * (onLake ? CONFIG.scene.snow.lakeSpeedMult : 1);
      const accel = onLake ? CONFIG.scene.snow.lakeAccel : (waterDrag ? CONFIG.scene.island.waterAccel : P.acceleration);
      const damping = onLake ? CONFIG.scene.snow.lakeDamping : (waterDrag ? CONFIG.scene.island.waterDamping : P.damping);
      this.vx += inp.x * accel * spMult * dt;
      this.vy += inp.y * accel * spMult * dt;
      // 阻尼：0.86/帧@60fps → pow(0.86, dt*60)，与帧率无关
      const damp = Math.pow(damping, dt * 60);
      this.vx *= damp;
      this.vy *= damp;
    // 限速（含移速成长倍率）：作为安全上限保留
    const maxSp = P.maxSpeed * spMult;
    const speed = Math.hypot(this.vx, this.vy);
    if (speed > maxSp) {
      this.vx = this.vx / speed * maxSp;
      this.vy = this.vy / speed * maxSp;
    }
    }

    const prevX = this.x; // 攻城玩法墙壁碰撞需要「进入前的位置」判断推向哪一侧
    const prevY = this.y;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // 限制在战场内（留出半径）；摄像机锁定玩家，玩家始终在屏幕中央
    this.x = clamp(this.x, P.radius, CONFIG.arena.width - P.radius);
    this.y = clamp(this.y, P.radius, CONFIG.arena.height - P.radius);
    // 攻城玩法：未摧毁的墙阻挡玩家（弹幕与敌怪可穿过；冲刺也无法穿越）
    if (siegeWalls.length > 0) {
      const half = CONFIG.siege.wall.thickness / 2 + P.radius;
      for (const w of siegeWalls) {
        if (w.destroyed) continue;
        if (Math.abs(this.x - w.x) < half) {
          this.x = prevX <= w.x ? w.x - half : w.x + half;
          this.vx = 0; // 撞墙：水平速度清零，避免持续嵌入
        }
      }
    }
    // 机关地宫：房间 / 走廊之外不可通行（弹幕与敌怪随意；冲刺也穿不过）
    // 分轴回退 → 贴墙时仍能沿墙滑动，而不是被完全粘住
    if (gongL && !gongPlayerFits(this.x, this.y)) {
      if (gongPlayerFits(prevX, this.y)) { this.x = prevX; this.vx = 0; }
      else if (gongPlayerFits(this.x, prevY)) { this.y = prevY; this.vy = 0; }
      else { this.x = prevX; this.y = prevY; this.vx = 0; this.vy = 0; }
    }

    // ---- 「幻影护符」：瞬移到光标位置（冷却 15s；瞬移后镜头在 camTime 内匀减速追上，不瞬切）----
    if (this.phantomCd > 0) this.phantomCd -= dt;
    if (this.mods.phantom && keys[keyBinds.phantom] && this.phantomCd <= 0) {
      const m = worldMouse();
      const fromX = this.x, fromY = this.y;   // 镜头过渡的起点 = 瞬移前的玩家位置
      const tx = clamp(m.x, P.radius, CONFIG.arena.width - P.radius);
      const ty = clamp(m.y, P.radius, CONFIG.arena.height - P.radius);
      // 起点 / 终点各留一撮残影粒子（纯视觉，无伤害）
      const A = CONFIG.gadget.phantom.afterimage;
      for (let i = 0; i < A; i++) {
        const a = rand(0, TAU), sp = rand(30, 140);
        particles.push(new Particle(fromX, fromY, Math.cos(a) * sp, Math.sin(a) * sp, 0.4, "#B98CFF", rand(2, 4)));
        particles.push(new Particle(tx, ty, Math.cos(a) * sp, Math.sin(a) * sp, 0.4, "#7FE7FF", rand(2, 4)));
      }
      this.x = tx; this.y = ty;
      // 「至尊闪灵核心」用 phantomCdOverride 覆盖冷却（幻影护符本体仍走配置值）
      this.phantomCd = this.mods.phantomCdOverride || CONFIG.gadget.phantom.cooldown;
      camFx = { t: 0, dur: CONFIG.gadget.phantom.camTime, fromX: fromX, fromY: fromY };
    }

    // ---- 攻击：按住左键使用当前武器（举盾期间无法攻击）----
    if (this.weapon === "vortex") {
      // 黑漩：按住左键生成「维持在光标处」的迷你漩涡；松开（或改为举盾）即炸裂成粒子消失
      if (mouse.left && !this.shielding) {
        if (!miniVortex) { const m = worldMouse(); miniVortex = new MiniVortex(m.x, m.y); }
      } else if (miniVortex) {
        miniVortex.explode();
        miniVortex = null;
      }
    } else {
      // 换武器 / 改用其它武器开火：黑漩的迷你漩涡立即炸裂消失（否则会一直悬在场上）
      if (miniVortex) { miniVortex.explode(); miniVortex = null; }
      this.fireTimer -= dt;
      // 局外等级：连续射击计时（粒子枪射速渐增 5s 拉满 / 激光炮 3s 蓄出巨型超量激光）
      // 「射击中断」（松开左键 / 换武器）即清空；受击清空见 takeDamage
      const firing = mouse.left && !this.shielding;
      if (firing && this.weapon === "particle") this.mods.particleRampT += dt;
      else if (this.weapon === "particle") this.mods.particleRampT = 0;
      // —— 激光炮 4/5 级：固定攻击循环「3s 常规激光 → 1.5s 巨型激光 → 1s 冷却」——
      // （未到 4 级 / 未按住左键 → 循环重置回「常规」阶段，走原逻辑）
      const laserSuper = this.weapon === "laser" && this.mods.laserSuper;
      let laserPhase = "normal";        // 本帧所处阶段（决定是否发射普通激光）
      if (laserSuper && firing) {
        const S = CONFIG.growth.superLaser;
        this.mods.laserCycleT += dt;
        if (this.mods.laserPhase === "normal") {
          if (this.mods.laserCycleT >= S.chargeTime) {   // 3s 常规结束 → 进入巨激光阶段
            this.mods.laserPhase = "super"; this.mods.laserCycleT = 0; fireSuperLaser();
          }
        } else if (this.mods.laserPhase === "super") {
          if (this.mods.laserCycleT >= S.duration) {     // 1.5s 巨激光结束 → 冷却
            this.mods.laserPhase = "cool"; this.mods.laserCycleT = 0;
          }
        } else {                                          // 1s 冷却结束 → 回到常规
          if (this.mods.laserCycleT >= S.cooldown) { this.mods.laserPhase = "normal"; this.mods.laserCycleT = 0; }
        }
        laserPhase = this.mods.laserPhase;
      } else if (laserSuper) {
        this.mods.laserPhase = "normal"; this.mods.laserCycleT = 0; laserPhase = "normal";
      }
      // 巨激光存在期间 / 冷却期间：不发射普通激光
      const canNormalLaser = !laserSuper || laserPhase === "normal";
      if (firing && canNormalLaser && this.fireTimer <= 0) {
        // 射击间隔：基础间隔 ÷ 该武器的射速倍率（粒子枪「超频枪管」/ 雷霆万钧「高频交流电」/ 局外等级）
        let rateMult = 1;
        if (this.weapon === "particle") rateMult = this.mods.fireRateMult * particleRampMult();
        else if (this.weapon === "shotgun") rateMult = this.mods.shotgunRateMult;
        else if (this.weapon === "thunder") rateMult = this.mods.thunderRateMult;
        else if (this.weapon === "scythe") rateMult = this.mods.scytheRateMult;
        else if (this.weapon === "laser") rateMult = this.mods.laserRateMult;
        else if (this.weapon === "spear") rateMult = this.mods.spearRateMult;
        else if (this.weapon === "frostblade") rateMult = this.mods.frostbladeRateMult;
        this.fireTimer = CONFIG.weapons[this.weapon].interval / rateMult;
        fireWeapon(this.weapon);
      }
      // R122 凛冽 4 级起：挥舞期间每 frostWaveInterval 秒朝光标发射一道寒霜波
      if (this.weapon === "frostblade" && firing && this.mods.frostWaveInterval > 0) {
        this.mods.frostWaveT -= dt;
        if (this.mods.frostWaveT <= 0) {
          this.mods.frostWaveT = this.mods.frostWaveInterval;
          const fd = aimDir();
          firePlayerFrostWave(Math.atan2(fd.y, fd.x));
        }
      } else if (this.weapon !== "frostblade") {
        this.mods.frostWaveT = 0;   // 换武器：重新蓄力
      }
      // 奖励「雪花之舞」：朝四周均匀发射寒霜波（只存在 2.4 秒，并以 150°/s 右转）
      // R124：间隔由 snowDanceInterval() 给出 —— 重复选择每次 -0.5s，最低 1s
      if (this.mods.snowDance) {
        this.mods.snowDanceT -= dt;
        if (this.mods.snowDanceT <= 0) {
          const SD = CONFIG.weapons.frostblade.snowDance;
          this.mods.snowDanceT = snowDanceInterval();
          for (let i = 0; i < SD.count; i++) {
            firePlayerFrostWave(i * TAU / SD.count, { life: SD.life, turn: SD.turnDeg * Math.PI / 180 });
          }
        }
      }
    }

    // ---- R148f 挂件「无限」：按住左键时，装备栏里的全部武器（≤3 件）同时开火 ----
    // 当前武器已由上方主逻辑开火（黑漩的迷你漩涡全场唯一，仍只跟当前武器走，不重复生成），
    // 这里给「其余武器」各自维护独立计时器，按各自 interval ÷ 射速倍率补开火。
    if (this.mods.multiFire && mouse.left && !this.shielding) {
      if (!this.multiFireT) this.multiFireT = {};
      for (const wid of equipData.weapons) {
        if (wid === this.weapon || wid === "vortex") continue;
        this.multiFireT[wid] = (this.multiFireT[wid] || 0) - dt;
        if (this.multiFireT[wid] <= 0) {
          let rateMult = 1;
          if (wid === "particle") rateMult = this.mods.fireRateMult * particleRampMult();
          else if (wid === "shotgun") rateMult = this.mods.shotgunRateMult;
          else if (wid === "thunder") rateMult = this.mods.thunderRateMult;
          else if (wid === "scythe") rateMult = this.mods.scytheRateMult;
          else if (wid === "laser") rateMult = this.mods.laserRateMult;
          else if (wid === "spear") rateMult = this.mods.spearRateMult;
          else if (wid === "frostblade") rateMult = this.mods.frostbladeRateMult;
          this.multiFireT[wid] = CONFIG.weapons[wid].interval / rateMult;
          fireWeapon(wid);
        }
      }
    }

    // ---- buff持续掉血（中毒 -1HP/s、燃烧 -2HP/s、带电 -3HP/s）----
    // 生命流失：不吃防御、不触发无敌帧；开发者模式同样免伤（只保留跳字反馈）
    // 多源叠加（各buff的 dps 相加），跳字颜色取「优先级最高」的那个（中毒 > 燃烧 > 带电）
    let dotRate = 0, dotColor = null;
    if (poisonTimer > 0) { dotRate += BF.poison.dps; dotColor = dotColor || BF.poison.color; }
    if (burnTimer > 0) { dotRate += BF.burn.dps; dotColor = dotColor || BF.burn.color; }
    if (chargedTimer > 0) { dotRate += BF.charged.dps; dotColor = dotColor || BF.charged.color; }
    if (dotRate > 0) {
      this.dotAcc += dotRate * dt;
      // 容差 1e-9：抵消 1/120 逐步累加的浮点误差（否则每秒会少扣一点血）
      while (this.dotAcc >= 1 - 1e-9) {
        this.dotAcc -= 1;
        if (!DEV.on) this.hp -= 1;
        damageTexts.push(new DamageText(this.x + rand(-10, 10), this.y - 30, DEV.on ? 0 : 1,
          dotColor, { scale: 0.9 }));
      }
    } else {
      this.dotAcc = 0;
    }

    // ---- 无敌与回血 ----
    if (this.invincible > 0) this.invincible -= dt;
    this.timeSinceHit += dt;
    // 中毒 / 燃烧 / 带电：暂停生命自然恢复（自带回血与活力胶囊回血一并暂停）
    // 海岛「窒息」同样暂停回血（掉血由 updateIslandScene 直接结算，不走这里的整数 DoT）
    const regenBlocked = poisonTimer > 0 || burnTimer > 0 || chargedTimer > 0 || suffocating;
    if (!regenBlocked && this.timeSinceHit >= P.regenDelay && this.hp < this.maxHpTotal) {
      this.regenTimer += dt;
      if (this.regenTimer >= P.regenInterval) {
        this.regenTimer -= P.regenInterval;
        this.hp = Math.min(this.maxHpTotal, this.hp + 1);
      }
    } else {
      this.regenTimer = 0;
    }
    // 活力胶囊：持续回血，与自带回血共用同一个 regenDelay 计时器
    // （即同样需要连续 regenDelay 秒不受击才开始回血）
    if (!regenBlocked && this.mods.regenRate > 0 && this.hp < this.maxHpTotal && this.timeSinceHit >= P.regenDelay) {
      this.hp = Math.min(this.maxHpTotal, this.hp + this.mods.regenRate * dt);
    }

    // ---- 皮肤（纯外观）：朝向 / 轨迹采样 / 「风暴」粒子喷发 ----
    // 副手武器（「副手武器」升级奖励）：到点后额外使用另一把已装备武器 duration 秒，主武器照常攻击
    this.updateOffhand(dt);
    const skin = skinEquippedId();
    const spd = Math.hypot(this.vx, this.vy);
    if (spd > 10) this.faceA = Math.atan2(this.vy, this.vx); // 灾虫头部朝速度方向；静止时保持上一次朝向
    if (this.hist.length) this.hist.length = 0; // 《征戮》现役皮肤不需要拖尾轨迹

    if (skin === "storm") {
      this.skinEmitTimer -= dt;
      if (this.skinEmitTimer <= 0) {
        this.skinEmitTimer = CONFIG.storm.emitInterval;
        const a = rand(0, TAU), es = rand(20, 90);
        particles.push(new Particle(this.x, this.y, Math.cos(a) * es, Math.sin(a) * es, 0.5, "#7FDFFF", 2.5));
      }
    } else {
      this.skinEmitTimer = 0;
    }
  }

  // 「副手武器」：每隔 interval 秒从**其它**已装备武器里随机挑一把，用它攻击 duration 秒
// 规则要点：
//   · 使用的那 1 秒**不占用**间隔计时（触发瞬间就把倒计时重置成完整间隔）；
//   · 使用期间主武器照常攻击（不抢占 fireTimer，两把武器同时输出）；
//   · 重复选择时间隔缩短 step（下限 minInterval）。
updateOffhand(dt) {
  const O = CONFIG.growth.offhand, m = this.mods;
  if (!(m.offhandPicks > 0)) { m.offhandLeft = 0; m.offhandWeapon = ""; return; }
  // 正在使用副手：期间每到该武器自己的间隔就再打一次（不动主武器 fireTimer，两把同时输出）
  if (m.offhandLeft > 0) {
    m.offhandLeft -= dt;
    m.offhandFireTimer = (m.offhandFireTimer || 0) - dt;
    if (m.offhandFireTimer <= 0 && m.offhandWeapon && m.offhandWeapon !== this.weapon) {
      const W = CONFIG.weapons[m.offhandWeapon];
      // 黑漩是「按住型」武器（主武器靠 mouse.left 维持），副手期间每 tick 刷新一次迷你漩涡
      if (m.offhandWeapon === "vortex") {
        const m2 = worldMouse();
        if (!miniVortex) miniVortex = new MiniVortex(m2.x, m2.y);
      } else {
        m.offhandFireTimer = W.interval;
        fireWeapon(m.offhandWeapon);
      }
    }
    if (m.offhandLeft <= 0) {
      m.offhandLeft = 0; m.offhandWeapon = ""; m.offhandFireTimer = 0;
      if (miniVortex) { miniVortex.explode(); miniVortex = null; } // 副手黑漩到期即炸
    }
  }
  m.offhandTimer -= dt;
  if (m.offhandTimer > 0) return;
  // 候选 = 已装备武器里排除当前主武器的那几把（不足 2 把武器时没有副手可上）
  const others = equippedWeapons().filter(id => id !== this.weapon);
  m.offhandTimer = offhandIntervalSec();
  if (others.length === 0) return;
  const pick = others[Math.floor(Math.random() * others.length)];
  m.offhandWeapon = pick;
  m.offhandLeft = O.duration;
  m.offhandFireTimer = 0;   // 下一帧立即打出第一发
}

  // 受到伤害（含敌方浮动系数），返回实际造成的伤害
  // srcDir（可选）= 从玩家指向伤害来源的方向（无需归一化）：用于「盾牌」判定伤害是否来自举盾方向
  // 结算顺序：浮动 → 「盾牌」按举盾方向抵消 → 防御（armor）抵消 → 至少 1 点
  takeDamage(baseDamage, isContact = false, srcDir = null) {
    if (this.invincible > 0) return 0;
    // 「冲锋之盾」：冲刺期间免疫**所有**伤害（不只接触伤害）
    if (this.mods.dashImmune && this.dashing) return 0;
    if (isContact && this.dashing) return 0;
    let raw = baseDamage * damageVariance();
    // 「盾牌」：举盾中且伤害来自举盾一侧（与举盾方向同侧）时按抵消率减免
    if (this.shielding && this.blockFrom(srcDir)) raw *= 1 - this.shieldBlock;
    // 「高效续航」：按累计伤害减免比例削减（上限 CONFIG.growth.sustain.max）
    if (this.mods.damageReduce > 0) raw *= 1 - this.mods.damageReduce;
    // 「耐磨钢皮」（挂件）：独立的一层伤害减免（与「高效续航」互不影响，各自乘算）
    if (this.mods.steelSkinReduce > 0) raw *= 1 - this.mods.steelSkinReduce;
    this.mods.particleRampT = 0;   // 受击清空粒子枪「射速渐增」（局外 3 级）
    const dmg = Math.max(1, Math.round(raw) - this.armorTotal);
    try {   // 铁皮药剂（+25 防御）单独挡下的伤害：供道具表估值（记净掉血时被抹掉的那部分）
      if (window.ZR && ironSkinTimer > 0) {
        var _dmgNoSkin = Math.max(1, Math.round(raw) - (this.armorTotal - CONFIG.items.ironskin.armor));
        window.ZR._dmgBlocked = (window.ZR._dmgBlocked || 0) + Math.max(0, _dmgNoSkin - dmg);
      }
    } catch (e) {}
    if (DEV.on) {
      // 开发者模式：无敌不掉血，但保留完整的受伤反馈（0 伤害跳字 + 震屏）；
      // 无敌帧照常刷新，防止毒云/穿透弹幕每帧刷屏
      this.invincible = CONFIG.player.invincibleTime;
      this.timeSinceHit = 0;
      addShake(CONFIG.fx.shakeOnPlayerHit, CONFIG.fx.shakeTimeOnPlayerHit);
      pushPlayerHurtText(player.x, player.y - 34, 0);
      triggerSkinHurtFx(); // 皮肤受击特效（开发者模式也保留完整受击反馈）
      if (this.mods.frostAura) triggerFrostBurst(); // 「寒冰屏障」：受击即放冰爆
      if (this.mods.gongBrick) fireGongVenomRetaliate(); // R142「地宫之砖」：受击发射复仇毒炮
      return 0;
    }
    if (rampageTimer > 0) return 0;                          // 所向披靡：免疫所有伤害
    // 「弹雨之伞」：能量攒满 → 这一次受击的伤害强制降为 0（随后能量清空，重新积累）
    if (this.mods.umbrella && this.mods.umbrellaEnergy >= CONFIG.gadget.rainUmbrella.maxEnergy) {
      this.mods.umbrellaEnergy = 0;
      this.invincible = CONFIG.player.invincibleTime;
      this.timeSinceHit = 0;
      addShake(CONFIG.fx.shakeOnPlayerHit, CONFIG.fx.shakeTimeOnPlayerHit);
      triggerUmbrellaBlockFx();
      return 0;
    }
    // R124：只要真的挨了一下，无论能量有没有攒满都会清空（挨打就泄能，攒满才有免伤）
    if (this.mods.umbrella) this.mods.umbrellaEnergy = 0;
    this.hp -= dmg;
    try { if (window.ZR) window.ZR._dmgIn = (window.ZR._dmgIn || 0) + dmg; } catch (e) {}
    achRun.tookDamage = true;                                // 成就「无伤，大雅」：本局受过伤
    this.invincible = CONFIG.player.invincibleTime;
    this.timeSinceHit = 0;
    addShake(CONFIG.fx.shakeOnPlayerHit, CONFIG.fx.shakeTimeOnPlayerHit);
    sfxHit();
    triggerSkinHurtFx(); // 皮肤受击特效（纯视觉）
    if (this.mods.frostAura) triggerFrostBurst(); // 「寒冰屏障」：受击即放冰爆
    if (this.mods.gongBrick) fireGongVenomRetaliate(); // R142「地宫之砖」：受击发射复仇毒炮
    return dmg;
  }

  draw() {
    const P = CONFIG.player;
    // 无敌期间 8Hz 闪烁（透明度 0.2 ↔ 1）；开发者模式虽刷新无敌帧但不闪烁
    if (this.invincible > 0 && !DEV.on) {
      const phase = Math.floor(this.invincible * P.invincibleFlickerHz) % 2;
      ctx.globalAlpha = phase === 0 ? 1 : 0.2;
    }
    ctx.globalAlpha = 1;

    // 本体外观：由当前装备的皮肤决定（默认皮肤 = 一个白圆）；
    // 朝向角：灾虫头部朝速度方向（没移动过则朝光标）；瞄准角供射手箭头 / 晶状体瞳孔使用
    const aim = aimDir();
    const aimAng = Math.atan2(aim.y, aim.x);
    const faceA = (this.hist.length > 1 || Math.hypot(this.vx, this.vy) > 10) ? this.faceA : aimAng;
    // wormSegs 持久保存的是世界坐标，画之前必须换算成相对本体的局部坐标——
    // drawSkinBody 内部已 translate 到玩家位置，直接传世界坐标会双重平移，
    // 把整条虫画到屏幕外（「换了灾虫皮肤直接看不见了」的根因）
    const segsLocal = this.wormSegs
      ? this.wormSegs.map(s => ({ x: s.x - this.x, y: s.y - this.y, ang: s.ang }))
      : null;
    drawSkinBody(skinEquippedId(), this.x, this.y, 1, faceA, globalTime, this.hist, aimAng, segsLocal);

    // 冲刺冷却环形进度条（细环，围绕玩家）
    if (this.dashCd > 0) {
      const k = 1 - this.dashCd / this.dashCdMax; // 恢复进度
      ctx.strokeStyle = "#7FE7FF";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(this.x, this.y, P.radius + 6, -Math.PI / 2, -Math.PI / 2 + TAU * k);
      ctx.stroke();
    }
    // 所向披靡：紫红色辉光环（随剩余时间淡出）
    if (rampageTimer > 0) {
      ctx.globalAlpha = clamp(rampageTimer / CONFIG.items.rampage.duration, 0, 1) * 0.8 + 0.2;
      ctx.strokeStyle = "#C77DFF";
      ctx.lineWidth = 3;
      ctx.shadowColor = "#8A2BE2";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(this.x, this.y, P.radius + 10, 0, TAU);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }
    // 「盾牌」：举盾中在瞄准方向外侧罩一段灰色 1/3 圆弧，中点嵌一颗迷你红色菱形宝石
    if (this.shielding) {
      const S = CONFIG.shield;
      const d = aimDir();
      const ma = Math.atan2(d.y, d.x);                 // 举盾方向 = 瞄准方向
      const R = P.radius + S.radiusGap;                // 罩在玩家外侧
      const half = S.arcDeg * Math.PI / 180 / 2;
      ctx.strokeStyle = S.color;
      ctx.lineWidth = S.lineWidth;
      ctx.beginPath();
      ctx.arc(this.x, this.y, R, ma - half, ma + half);
      ctx.stroke();
      const gx = this.x + Math.cos(ma) * R, gy = this.y + Math.sin(ma) * R, gs = S.gemSize;
      ctx.fillStyle = S.gemColor;
      ctx.beginPath();
      ctx.moveTo(gx, gy - gs);
      ctx.lineTo(gx + gs, gy);
      ctx.lineTo(gx, gy + gs);
      ctx.lineTo(gx - gs, gy);
      ctx.closePath();
      ctx.fill();
    }
  }
}

// —— 屏幕坐标 → 世界坐标（摄像机锁定玩家：玩家恒在屏幕中央）——
// 镜头中心：默认锁定玩家；「幻影护符」瞬移后用 camFx 在 camTime 内匀减速（ease-out）追上，避免镜头瞬切
let camFx = null;   // { t, dur, fromX, fromY }：瞬移后的镜头平滑过渡状态（null = 正常锁玩家）
// 视野缩放（战场右下角滑杆 /「+」「-」键）：viewZoom = 世界放大倍率。
// 1.5x → 放大（看到更少、更近）；0.5x → 拉远（看到更多、更远）；1 = 默认
let viewZoom = 1;
let zoomSliderDrag = false;   // 视野滑杆是否正在拖动
function camCenter() {
  let cx = player.x, cy = player.y;
  if (camFx) {
    const k = clamp(camFx.t / camFx.dur, 0, 1);
    const e = 1 - (1 - k) * (1 - k);                       // 匀减速：起步快、末段慢（ease-out quad）
    cx = camFx.fromX + (player.x - camFx.fromX) * e;       // 目标点跟随玩家实时移动，过渡结束正好对齐
    cy = camFx.fromY + (player.y - camFx.fromY) * e;
  }
  // R125：剧情镜头（暗魇登场）—— 按 k 把镜头中心从玩家平滑挪向指定世界坐标
  if (cineCam) {
    const k = clamp(cineCam.k, 0, 1);
    cx += (cineCam.x - cx) * k;
    cy += (cineCam.y - cy) * k;
  }
  return { x: cx, y: cy };
}
// 镜头左上角（缩放 = 1 时的拓扑）：供世界层裁剪 / 世界→屏幕换算等旧调用使用
function camera() {
  const c = camCenter();
  return { x: c.x - W / 2, y: c.y - H / 2 };
}
// 世界 ↔ 屏幕（屏幕中心为缩放锚点，缩放永远以玩家 / 镜头中心为中心）
function worldToScreen(x, y) {
  const c = camCenter();
  return { x: (x - c.x) * viewZoom + W / 2, y: (y - c.y) * viewZoom + H / 2 };
}
function screenToWorld(x, y) {
  const c = camCenter();
  return { x: c.x + (x - W / 2) / viewZoom, y: c.y + (y - H / 2) / viewZoom };
}
function worldMouse() {
  // ZR 接管时用 AI 自己的瞄准点，玩家鼠标不再影响它
  const za = window.__ZR_AIM__;
  if (za && typeof za.x === "number" && typeof za.y === "number") return za;
  return screenToWorld(mouse.x, mouse.y);
}

// —— 玩家瞄准方向（朝鼠标的单位向量）——
function aimDir() {
  const m = worldMouse();
  const dx = m.x - player.x, dy = m.y - player.y;
  const len = Math.hypot(dx, dy) || 1;
  return { x: dx / len, y: dy / len };
}

// —— 武器开火逻辑（按当前武器分发），所有伤害均叠加 0.75~1.3x 浮动，含升级成长加成 ——
// 凛冽 4 级起的寒霜波 / 「雪花之舞」的周期发射：统一从这里出（角度由调用方给）
// R124：「雪花之舞」当前发射间隔 = 基础 interval − 0.5s ×（已选次数 − 1），下限 minInterval(1s)
function snowDanceInterval() {
  const S = CONFIG.weapons.frostblade.snowDance;
  const picks = Math.max(1, player.mods.snowDancePicks || 1);
  return Math.max(S.minInterval, S.interval - (picks - 1) * S.step);
}
function firePlayerFrostWave(angle, opts) {
  const W = CONFIG.weapons.frostblade.wave;
  // 伤害 = 基础 × 等级伤害倍率（与挥砍同源成长）
  const dmg = playerDamage(W.dmg, player.mods.frostbladeDmgMult * wlNum("frostblade", "dmg"));
  frostWaves.push(new PlayerFrostWave(player.x, player.y, angle, dmg, W.knockback, opts || {}));
  sfxFrostWave();
}
function fireWeapon(type) {
  const dir = aimDir();
  const mods = player.mods;
  if (type === "particle") {
    // 粒子枪：发射普通子弹（伤害 = 基础 + 成长加成，浮动在构造时确定）
    // 局外等级：弹速倍率（mods.particleSpeedMult）+ 5 级子弹大小 ×5 + 5 级射击音效改 gun.mp3
    playerBullets.push(new PlayerBullet(
      player.x + dir.x * (CONFIG.player.radius + 4),
      player.y + dir.y * (CONFIG.player.radius + 4),
      dir.x, dir.y, mods.particleDmgBonus, mods.particleSpeedMult,
      CONFIG.weapons.particle.damage, 0, CONFIG.weapons.particle.knockback, mods.particleBulletMult
    ));
    if (mods.particleGun) sfxGun(); else sfxShoot();
  } else if (type === "shotgun") {
    // 霰弹枪：朝光标一次喷出 count 发子弹（外观与粒子枪一致）
    // 每发独立带 ±spreadDeg 发射角浮动与 ±speedVar 速度浮动；「穿身」道具让子弹可穿透更多敌怪
    // 局外等级：单次射弹数 +N（mods.shotgunCountBonus）+ 4/5 级命中溅射
    const S = CONFIG.weapons.shotgun;
    const base = Math.atan2(dir.y, dir.x);
    const off = CONFIG.player.radius + 4;
    const n = S.count + mods.shotgunCountBonus;
    const splash = mods.shotgunSplashRadius > 0 ? { radius: mods.shotgunSplashRadius, pct: mods.shotgunSplashPct } : null;
    // 4/5 级（有溅射即视为 4 级起）：命中后爆裂出子子弹；更早等级不爆裂
    const canSplit = mods.shotgunSplashRadius > 0;
    for (let i = 0; i < n; i++) {
      const a = base + rand(-S.spreadDeg, S.spreadDeg) * Math.PI / 180;
      const dx = Math.cos(a), dy = Math.sin(a);
      const speedMult = 1 + rand(-S.speedVar, S.speedVar);
      playerBullets.push(new PlayerBullet(
        player.x + dx * off, player.y + dy * off, dx, dy,
        mods.shotgunDmgBonus, speedMult, S.damage, mods.bulletPierce, S.knockback, 1, splash, canSplit,
        "burn", CONFIG.growth.shotgunDebuff, S.bulletColor
      ));
    }
    sfxShoot();
  } else if (type === "blade") {
    // 能量剑：只创建挥舞特效，伤害随剑挥到哪里判到哪里（SwingFx.update 逐帧扇形增量判定）
    const B = CONFIG.weapons.blade;
    const radius = B.radius * mods.bladeRadiusMult;
    const angle = Math.atan2(dir.y, dir.x);
    // 「剑气」道具：本体伤害含剑气奖励加成（每次拾取 +10%）
    const dmg = playerDamage(B.damage, mods.bladeDmgMult * (1 + mods.swordBodyBonus)); // 每次挥砍统一浮动值
    swings.push(new SwingFx(angle, radius, dmg)); // 特效与判定一体，跟随玩家实时位置
    if (mods.swordWaveActive) {
      // 「剑气」道具：挥砍时发射一道新月形剑气（造成挥砍伤害的 swordWavePct 比例）
      swordWaves.push(new SwordWaveFx(angle, Math.max(1, Math.round(dmg * mods.swordWavePct))));
    }
    // 局外等级 4 级起：每挥舞 everySwings 次 → 把剑扔到光标处旋砍 laps 圈后收回
    if (mods.bladeThrow) {
      mods.bladeThrowCount = (mods.bladeThrowCount || 0) + 1;
      if (mods.bladeThrowCount >= CONFIG.growth.bladeThrow.everySwings) {
        mods.bladeThrowCount = 0;
        const m = worldMouse();
        bladeThrows.push(new BladeThrow(
          m.x, m.y, angle,
          Math.max(1, Math.round(dmg * mods.bladeThrowMult)),
          radius * mods.bladeThrowMult
        ));
      }
    }
    sfxBlade(); // 能量剑专属音效
  } else if (type === "frostblade") {
    // 凛冽（R122）：挥砍同能量剑（冰雪之刃贴图）+ 每次挥舞朝光标喷出一团冰雾
    const B = CONFIG.weapons.frostblade, M = B.mist;
    const angle = Math.atan2(dir.y, dir.x);
    const dmg = playerDamage(B.damage, mods.frostbladeDmgMult * wlNum("frostblade", "dmg"));
    swings.push(new SwingFx(angle, B.radius, dmg, B, IMG.snowSword, B.knockback));
    // 冰雾：发射角 ±spreadDeg 浮动（伤害与挥砍同源，吃等级倍率与「绝对零度」）
    const mistAng = angle + rand(-M.spreadDeg, M.spreadDeg) * Math.PI / 180;
    frostMists.push(new FrostMist(player.x, player.y, mistAng, mods.frostbladeDmgMult * wlNum("frostblade", "dmg")));
    sfxFrostWave(); // 挥舞音效：snowWave.mp3（与雪花精寒霜波同款；0.25s 间隔下不会被节流吃掉）
    // 4 级起：挥舞期间按 frostWaveInterval 周期朝光标发射寒霜波（计时与发射见 Player.update）
  } else if (type === "scythe") {
    // 猎命镰刀：挥舞大镰刀（挥舞逻辑同能量剑，刀体为 blade1.png 贴图）+ 朝光标抛出大刀片
    const B = CONFIG.weapons.scythe;
    const angle = Math.atan2(dir.y, dir.x);
    // 局外等级：本体（挥舞）与刀片伤害统一乘 scytheLvDmgMult
    const dmg = playerDamage(B.damage + mods.scytheDmgBonus, mods.scytheLvDmgMult);
    swings.push(new SwingFx(angle, B.radius, dmg, B, IMG.blade1, B.knockback));
    const off = CONFIG.player.radius + 4;
    scytheBlades.push(new ScytheBlade(player.x + dir.x * off, player.y + dir.y * off, angle, B, false));
    sfxBlade(); // 挥舞音效（sword.mp3，与能量剑同款）
  } else if (type === "laser") {
    // 激光炮：瞬时射线，无限穿透；主激光伤害 = 基础 + 成长加成
    const angle = Math.atan2(dir.y, dir.x);
    laserHitScan(angle, CONFIG.weapons.laser.damage + mods.laserDmgBonus);
    // 副激光（经典奖励）：与主激光成 ±15°，伤害独立（重复选择奖励时成长）；击退力与主激光一致
    if (mods.sideLasers > 0) {
      laserHitScan(angle - Math.PI / 12, mods.sideLaserDmg, CONFIG.weapons.laser.knockback);
      laserHitScan(angle + Math.PI / 12, mods.sideLaserDmg, CONFIG.weapons.laser.knockback);
    }
    // 「三棱镜」道具：额外 2 道成 15° 夹角的副激光（伤害独立成长）；击退力与主激光一致
    if (mods.prismActive) {
      const pa = CONFIG.items.prism.angleDeg * Math.PI / 180;
      laserHitScan(angle - pa, mods.prismSideDmg, CONFIG.weapons.laser.knockback);
      laserHitScan(angle + pa, mods.prismSideDmg, CONFIG.weapons.laser.knockback);
    }
    sfxLaser(); // 激光炮专属音效
  } else if (type === "thunder") {
    // 雷霆万钧：朝光标射出一道四分支闪电（轨迹划过即电击，每个命中点只结算一次）
    const angle = Math.atan2(dir.y, dir.x);
    const off = CONFIG.player.radius + 6;
    playerThunders.push(new PlayerThunder(player.x + dir.x * off, player.y + dir.y * off, angle));
    sfxStormStrike(); // 落雷放电（lightening.mp3，带节流）
  } else if (type === "spear") {
    // 至尊征戮之矛：朝光标投出毁世长矛（「分裂投矛」多矛均匀铺满光标侧 120° 角）
    const S = CONFIG.weapons.spear;
    const n = 1 + player.mods.spearCountBonus;
    const base = Math.atan2(dir.y, dir.x);
    const arc = S.splitArc * Math.PI / 180;
    for (let i = 0; i < n; i++) {
      // n=1：正对光标；n≥2：均匀铺满整个 120°（首尾落在角的两条边上，奇数时正中一根正对光标）
      const a = n === 1 ? base : base + (i / (n - 1) - 0.5) * arc;
      spears.push(new SpearProjectile(a));
    }
    sfxSpearThrow(); // 投掷音效（sword.mp3）
  } else if (type === "rice") {
    // 白饭发射器（R147）：每次朝光标抛 count(+奖励) 颗饭粒，每颗独立 ±spreadDeg 发射角浮动
    const R = CONFIG.weapons.rice;
    const base = Math.atan2(dir.y, dir.x);
    const off = CONFIG.player.radius + 4;
    const n = R.count + mods.riceCountBonus;
    for (let i = 0; i < n; i++) {
      const a = base + rand(-R.spreadDeg, R.spreadDeg) * Math.PI / 180;
      riceShots.push(new RiceShot(player.x + Math.cos(a) * off, player.y + Math.sin(a) * off, a));
    }
    sfxGun();   // R147b：发射饭粒改用枪声（gun.mp3，与粒子枪 5 级同款）
  }
}

// —— 激光束伤害扫描（主激光与副激光共用）——
// kbForce：击退力，默认与武器本体（激光炮）一致
function laserHitScan(angle, baseDamage, kbForce = CONFIG.weapons.laser.knockback) {
  const L = CONFIG.weapons.laser;
  const dirX = Math.cos(angle), dirY = Math.sin(angle);
  const dmg = playerDamage(baseDamage); // 统一伤害结算（武器成长已含在 baseDamage 里）
  // 射线长度：从玩家到战场外框（激光无限穿透，但只需扫到战场边界）
  const A = CONFIG.arena;
  const reach = Math.hypot(A.width, A.height) + CONFIG.perf.gridCell;
  // 宽相位：沿射线逐格前进（DDA），只访问射线经过的格子
  forEachHitPointNearRay(player.x, player.y, dirX, dirY, L.width, reach, (e, hp) => {
    const ex = hp.x - player.x, ey = hp.y - player.y;
    const proj = ex * dirX + ey * dirY;
    if (proj <= 0) return;                                  // 只判定光束前方
    const perp = Math.abs(ex * dirY - ey * dirX);           // 到光束中心线的垂距
    if (perp > hp.r + L.width) return;
    e.takeHit(dmg, dirX, dirY, hp, kbForce);
    pushDmgText(hp.x, hp.y - hp.r - 12, dmg);
    recordPlayerDamage(dmg); // DPS 统计（每个体节独立结算）
  });
  if (inSiege()) damageStructuresRay(dirX, dirY, dmg, L.width); // 攻城玩法：激光无限穿透结构物
  beams.push(new BeamFx(player.x, player.y, angle));
}

// —— 霰弹枪 4/5 级：命中溅射（半径内逐命中点各结算一次，排除被直接命中那只敌怪）——
// 5 级改为等值伤害（pct = 1）；带橙色扩散环 + 火花特效
function shotgunSplash(x, y, radius, dmg, exclude, crit) {
  forEachHitPointInCircle(x, y, radius, (e, hp) => {
    if (e.dead || e === exclude) return;
    const dd = dist(hp.x, hp.y, x, y);
    if (dd > radius + hp.r) return;                            // 宽相位半径偏大 → 精确判定
    e.takeHit(dmg, (hp.x - x) / (dd || 1), (hp.y - y) / (dd || 1), hp, CONFIG.weapons.shotgun.knockback * 0.5, CONFIG.weapons.shotgun.bulletColor);
    pushDmgText(hp.x, hp.y - hp.r - 12, dmg, "#FFB86B", crit);
    recordPlayerDamage(dmg);
  });
  // 攻城玩法：溅射同样震伤范围内的结构物
  if (inSiege()) {
    for (const st of siegeStructures()) {
      if (st.destroyed || !siegeCanDamage(st)) continue;
      if (!structureOverlap(st, x, y, radius)) continue;
      st.takeDamage(dmg, st.x, st.kind === "wall" ? y : st.y);
    }
  }
  blastRings.push({ x: x, y: y, t: 0, life: 0.28, r: radius, color: "#FFB86B" });
  for (let i = 0; i < 10; i++) {
    const a = rand(0, TAU), sp = rand(80, 320);
    particles.push(new Particle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, rand(0.2, 0.4), "#FFB86B", rand(2, 4)));
  }
}

// —— 霰弹枪 4/5 级：命中后爆出子弹（「分裂弹」）——
// 从命中点朝随机方向飞出 CONFIG.growth.shotgunSplit.min~max 颗；子子弹与母弹「本体伤害 + 溅射」完全一致，
// 但 canSplit = false，因此不会再二次分裂（避免无限爆裂）。
// hitR：母弹命中的那个「命中点」的半径；子子弹沿各自方向先推开 hitR + 子弹半径 + spawnOffset，
//       否则一出生就压在母弹打中的那只敌怪体内 → 立刻又结算回同一只，表现就是「根本没溅出去」。
function shotgunSplitBurst(x, y, parent, hitR = 0) {
  const S = CONFIG.growth.shotgunSplit;
  const n = S.min + Math.floor(Math.random() * (S.max - S.min + 1));
  const splash = parent.splashRadius > 0 ? { radius: parent.splashRadius, pct: parent.splashPct } : null;
  const off = hitR + parent.r + S.spawnOffset;   // 推到该命中点的判定圈之外
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU;
    const cb = new PlayerBullet(x + Math.cos(a) * off, y + Math.sin(a) * off, Math.cos(a), Math.sin(a), 0, 1,
      CONFIG.weapons.particle.damage, parent.pierce, parent.knockback, parent.radiusMult, splash, false,
      parent.debuffKind, parent.debuffDur, parent.color);
    cb.damage = parent.damage;   // 本体伤害与母弹一致（不再重新浮动 / 暴击）
    cb.crit = parent.crit;
    playerBullets.push(cb);
  }
}

/* ============================================================
 * 判定加速层：敌怪命中点空间网格 + 统一伤害结算
 * ------------------------------------------------------------
 * 为什么需要：武器变多后「逐弹 × 逐敌怪命中点」的全量遍历是 O(弹幕数 × 命中点数)。
 * 灭生灾虫一只就有 30+ 个命中点，几十发弹幕同屏时这一项会明显吃掉帧时间。
 * 做法：按固定边长把命中点分格（宽相位），弹幕/射线/范围伤害只查自己周围的格子，
 * 再做精确判定（窄相位）。
 * 正确性约束（结果必须与全量遍历逐位一致）：
 *   1. 命中点按「圆的外接正方形」登记进所有覆盖到的格子；查询时按查询序号去重。
 *   2. 网格每帧只重建一次（frameId 变化时）；帧内新建 / 死亡敌怪会置脏标记立即重建。
 *   3. 查询时跳过已死亡敌怪 —— 同一帧内先被打死的怪不该再吃后续弹幕。
 *   4. CONFIG.perf.useGrid = false 时全部退回全量遍历（两条路径必须给出相同结果，
 *      冒烟测试就是用这一点做 A/B 互证的）。
 * ============================================================ */
let frameId = 0;              // 逻辑帧计数（每步 update +1）：网格按帧重建
let enemyGrid = null;         // { cell, cols, rows, maxR, frame, cells: [{e, hp}, ...][] }
let enemyGridDirty = true;    // 敌怪集合发生变化（新建 / 死亡 / 换战场）→ 下次查询前重建

function markEnemyGridDirty() { enemyGridDirty = true; }

function rebuildEnemyGrid() {
  const cell = Math.max(32, CONFIG.perf.gridCell);
  const A = CONFIG.arena;
  const cols = Math.max(1, Math.ceil(A.width / cell) + 1);
  const rows = Math.max(1, Math.ceil(A.height / cell) + 1);
  if (!enemyGrid || enemyGrid.cols !== cols || enemyGrid.rows !== rows || enemyGrid.cell !== cell) {
    enemyGrid = { cell, cols, rows, maxR: 0, maxBodyR: 0, stamp: 0, frame: -1, cells: new Array(cols * rows) };
    for (let i = 0; i < enemyGrid.cells.length; i++) enemyGrid.cells[i] = [];
  } else {
    for (const b of enemyGrid.cells) b.length = 0;
    enemyGrid.maxR = 0;
    enemyGrid.maxBodyR = 0;
  }
  enemyGrid.frame = frameId;
  enemyGridDirty = false;
  // 记录敌怪在 enemies 中的次序：让网格查询能还原「逐怪遍历」的命中顺序（见 firstHitPointInCircle）
  for (let gi = 0; gi < enemies.length; gi++) {
    if (!enemies[gi].dead) enemies[gi]._gi = gi;
  }
  for (const e of enemies) {
    if (e.dead) continue;
    const bodyR = e.r || 0;
    if (bodyR > enemyGrid.maxBodyR) enemyGrid.maxBodyR = bodyR; // 本体半径（范围伤害按「距最近命中点 ≤ R + 本体半径」判定）
    for (const hp of e.hitPoints()) {
      if (hp.r > enemyGrid.maxR) enemyGrid.maxR = hp.r;
      const x0 = clamp(Math.floor((hp.x - hp.r) / cell), 0, cols - 1);
      const x1 = clamp(Math.floor((hp.x + hp.r) / cell), 0, cols - 1);
      const y0 = clamp(Math.floor((hp.y - hp.r) / cell), 0, rows - 1);
      const y1 = clamp(Math.floor((hp.y + hp.r) / cell), 0, rows - 1);
      for (let cy = y0; cy <= y1; cy++) {
        for (let cx = x0; cx <= x1; cx++) enemyGrid.cells[cy * cols + cx].push({ e, hp });
      }
    }
  }
  // 暗夜鬼行：暗影漩涡可受击期也登记进判定网格（非 Enemy 子类，单独补登记）
  if (darkVortex) {
    for (const hp of darkVortex.hitPoints()) {
      if (hp.r > enemyGrid.maxR) enemyGrid.maxR = hp.r;
      const x0 = clamp(Math.floor((hp.x - hp.r) / cell), 0, cols - 1);
      const x1 = clamp(Math.floor((hp.x + hp.r) / cell), 0, cols - 1);
      const y0 = clamp(Math.floor((hp.y - hp.r) / cell), 0, rows - 1);
      const y1 = clamp(Math.floor((hp.y + hp.r) / cell), 0, rows - 1);
      for (let cy = y0; cy <= y1; cy++) {
        for (let cx = x0; cx <= x1; cx++) enemyGrid.cells[cy * cols + cx].push({ e: darkVortex, hp });
      }
    }
  }
  // 测试场：靶子同样单独补登记（非 Enemy 子类）——「被追踪」开关只影响追踪查询，不影响这里
  if (trainingTarget) {
    for (const hp of trainingTarget.hitPoints()) {
      if (hp.r > enemyGrid.maxR) enemyGrid.maxR = hp.r;
      const x0 = clamp(Math.floor((hp.x - hp.r) / cell), 0, cols - 1);
      const x1 = clamp(Math.floor((hp.x + hp.r) / cell), 0, cols - 1);
      const y0 = clamp(Math.floor((hp.y - hp.r) / cell), 0, rows - 1);
      const y1 = clamp(Math.floor((hp.y + hp.r) / cell), 0, rows - 1);
      for (let cy = y0; cy <= y1; cy++) {
        for (let cx = x0; cx <= x1; cx++) enemyGrid.cells[cy * cols + cx].push({ e: trainingTarget, hp });
      }
    }
  }
}
// 取用网格（必要时重建）；返回 false 表示应退回全量遍历
function useEnemyGrid() {
  if (!CONFIG.perf.useGrid) return false;
  if (!enemyGrid || enemyGridDirty || enemyGrid.frame !== frameId) rebuildEnemyGrid();
  return true;
}
// 遍历全部命中点（回退路径 / 需要全量的场合）；顺带刷新 _gi（敌怪在 enemies 中的次序）
function forEachHitPointAll(fn) {
  for (let gi = 0; gi < enemies.length; gi++) {
    const e = enemies[gi];
    if (e.dead) continue;
    e._gi = gi;
    for (const hp of e.hitPoints()) fn(e, hp);
  }
  // 测试场靶子（非 Enemy 实体）：与网格路径保持一致，回退路径也必须能命中它
  if (trainingTarget && !trainingTarget.dead) {
    for (const hp of trainingTarget.hitPoints()) fn(trainingTarget, hp);
  }
  // 暗夜鬼行：暗影漩涡 / 暗魇（非 Enemy 子类）——与网格路径同样补登记，
  // 否则「追踪类武器」（精准凝视 / 追杀至死 / 黑漩暗影弹 / 复仇毒炮 / 饭粒）会锁不到它。
  // 它的 hitPoints() 在登场动画、瞬移、免伤期本来就返回空数组，因此不可受击期自然也不会被锁定。
  if (darkVortex) {
    for (const hp of darkVortex.hitPoints()) fn(darkVortex, hp);
  }
}
// 命中点 × 圆形范围（圆盘 [x,y,r] 的宽相位）：回调 (e, hp)，同一点在一次查询中只回调一次
function forEachHitPointInCircle(x, y, r, fn) {
  if (!useEnemyGrid()) { forEachHitPointAll(fn); return; }
  const G = enemyGrid, cell = G.cell;
  const pad = r + G.maxR;                       // 命中点自身有半径，扩大到 maxR 才能不漏
  const x0 = clamp(Math.floor((x - pad) / cell), 0, G.cols - 1);
  const x1 = clamp(Math.floor((x + pad) / cell), 0, G.cols - 1);
  const y0 = clamp(Math.floor((y - pad) / cell), 0, G.rows - 1);
  const y1 = clamp(Math.floor((y + pad) / cell), 0, G.rows - 1);
  const stamp = ++G.stamp;
  for (let cy = y0; cy <= y1; cy++) {
    const row = cy * G.cols;
    for (let cx = x0; cx <= x1; cx++) {
      const bucket = G.cells[row + cx];
      for (let i = 0; i < bucket.length; i++) {
        const it = bucket[i], hp = it.hp;
        if (it.e.dead || hp._q === stamp) continue; // 去重：同一命中点会登记进多个格子
        hp._q = stamp;
        fn(it.e, hp);
      }
    }
  }
}
// 范围内「每个敌怪只回调一次」，附上该敌怪最近的命中点与距离（爆炸 / 范围伤害用）。
// 宽相位半径 = baseR + 最大命中点半径/本体半径，保证不漏；精确条件（如 baseR + e.r）由回调自己判定。
// 回调顺序还原为敌怪在 enemies 中的次序，与全量遍历一致。
function forEachNearestHitInRange(x, y, baseR, fn) {
  let r = 0;
  if (useEnemyGrid()) r = baseR + Math.max(enemyGrid.maxR, enemyGrid.maxBodyR);
  const best = new Map();
  forEachHitPointInCircle(x, y, r, (e, hp) => {
    const d = Math.hypot(hp.x - x, hp.y - y);
    const cur = best.get(e);
    if (!cur || d < cur.d) best.set(e, { hp, d });
  });
  const list = Array.from(best.entries());
  list.sort((a, b) => (a[0]._gi == null ? 1e9 : a[0]._gi) - (b[0]._gi == null ? 1e9 : b[0]._gi));
  for (let i = 0; i < list.length; i++) fn(list[i][0], list[i][1].hp, list[i][1].d);
}
// 命中点 × 射线（原点到 maxLen，带宽 width）：DDA 逐格前进，只走射线经过的格子
function forEachHitPointNearRay(ox, oy, dx, dy, width, maxLen, fn) {
  if (!useEnemyGrid()) {
    forEachHitPointAll((e, hp) => {
      const ex = hp.x - ox, ey = hp.y - oy;
      if (ex * dx + ey * dy > 0) fn(e, hp);
    });
    return;
  }
  const G = enemyGrid, cell = G.cell;
  const stamp = ++G.stamp;
  const rad = Math.ceil((width + G.maxR) / cell); // 法向邻域格数（覆盖宽度与命中点半径）
  const stepX = dx > 0 ? 1 : (dx < 0 ? -1 : 0);
  const stepY = dy > 0 ? 1 : (dy < 0 ? -1 : 0);
  let cx = clamp(Math.floor(ox / cell), 0, G.cols - 1);
  let cy = clamp(Math.floor(oy / cell), 0, G.rows - 1);
  const tDeltaX = dx !== 0 ? Math.abs(cell / dx) : Infinity;
  const tDeltaY = dy !== 0 ? Math.abs(cell / dy) : Infinity;
  let tMaxX = dx !== 0 ? ((stepX > 0 ? (cx + 1) * cell - ox : ox - cx * cell) / Math.abs(dx)) : Infinity;
  let tMaxY = dy !== 0 ? ((stepY > 0 ? (cy + 1) * cell - oy : oy - cy * cell) / Math.abs(dy)) : Infinity;
  let t = 0;
  while (t <= maxLen) {
    for (let gy = cy - rad; gy <= cy + rad; gy++) {
      if (gy < 0 || gy >= G.rows) continue;
      const row = gy * G.cols;
      for (let gx = cx - rad; gx <= cx + rad; gx++) {
        if (gx < 0 || gx >= G.cols) continue;
        const bucket = G.cells[row + gx];
        for (let i = 0; i < bucket.length; i++) {
          const it = bucket[i], hp = it.hp;
          if (it.e.dead || hp._q === stamp) continue;
          hp._q = stamp;
          // 只判定射线前方：DDA 从起点所在格出发，会顺带扫到起点「后方」的格，
          // 必须像全量遍历那样过滤掉，否则两条路径结果不一致（A/B 互证会失败）
          if ((hp.x - ox) * dx + (hp.y - oy) * dy <= 0) continue;
          fn(it.e, hp);
        }
      }
    }
    if (tMaxX < tMaxY) { t = tMaxX; cx += stepX; tMaxX += tDeltaX; }
    else { t = tMaxY; cy += stepY; tMaxY += tDeltaY; }
    if (cx < 0 || cy < 0 || cx >= G.cols || cy >= G.rows) break;
  }
}
// 单点判定：落在圆盘内且通过 test 的「第一个」命中点。
// 顺序 = 敌怪在 enemies 中的次序 → 命中点在敌怪内的次序，与逐怪遍历完全一致
// （网格会打乱格子遍历顺序，所以这里按 _gi / seg 重新排序，保证两条路径结果相同）
function firstHitPointInCircle(x, y, r, test) {
  let bestE = null, bestHp = null, bestKey = Infinity;
  forEachHitPointInCircle(x, y, r, (e, hp) => {
    if (test && !test(e, hp)) return;
    const key = (e._gi == null ? 1e9 : e._gi) * 4096 + (hp.seg == null ? 0 : hp.seg);
    if (key < bestKey) { bestKey = key; bestE = e; bestHp = hp; }
  });
  return bestHp ? { e: bestE, hp: bestHp } : null;
}
// 距 (x, y) 最近的命中点及其所属敌怪（无敌人时返回 null）
// 仅供「追踪类武器」使用（精准凝视 / 追杀至死 / 黑漩追踪弹）：被关掉追踪的实体（测试场靶子）直接跳过
function nearestEnemyHit(x, y) {
  let best = null, bestD2 = Infinity;
  forEachHitPointAll((e, hp) => {
    if (e.noTrack) return;   // 测试场靶子可勾选「不可被追踪」
    const d2 = (hp.x - x) * (hp.x - x) + (hp.y - y) * (hp.y - y);
    if (d2 < bestD2) { bestD2 = d2; best = { e, hp }; }
  });
  return best;
}

// —— 统一的「玩家输出伤害」结算 ——
// 基础值 × 武器成长倍率 × 输出伤害倍率（挂件 / 老战前增益 / 开发者模式）× 0.75~1.3 浮动，最低 1 点。
// 暴击（critChance 由「暴力手套」「特种头盔」提供）：本次伤害 × crit.mult，并把 lastCrit 置位供跳字用。
// 所有玩家伤害来源（子弹 / 挥砍 / 激光 / 雷电 / 剑气 / 冲刺撞击 / 冰爆 / 巨激光 / 暗影弹 …）
// 都必须走这里，保证任何新加成都能一次性接入。
let lastCrit = false;   // 最近一次暴击判定结果（供跳字上色；实体伤害另存 this.crit）
// 掷一次暴击（critChance 由「暴力手套」「特种头盔」提供；R123 追加「弹雨之伞」的蓄能暴击加成）
function rollCrit() { lastCrit = Math.random() < ((player.mods.critChance || 0) + umbrellaBonus()); return lastCrit; }
// 按最近一次暴击判定放大伤害（暴击 = crit.mult 倍，向下取整且至少 1 点）
function applyCrit(dmg) { return lastCrit ? Math.max(1, Math.round(dmg * CONFIG.crit.mult)) : dmg; }
function playerDamage(base, mult = 1) {
  const dmg = Math.max(1, Math.round(base * mult * outMul() * damageVariance()));
  rollCrit();
  return applyCrit(dmg);
}
// 玩家伤害跳字：暴击时用亮黄色 + 1.5 倍字号（crit 缺省取 lastCrit，实体子弹可传入自身 this.crit）
function pushDmgText(x, y, dmg, color, crit) {
  const isCrit = (crit === undefined) ? lastCrit : !!crit;
  if (isCrit) damageTexts.push(new DamageText(x, y, dmg, CONFIG.crit.color, { scale: CONFIG.crit.textScale }));
  else damageTexts.push(new DamageText(x, y, dmg, color || "#FFD700"));
}
// —— 粒子枪 3 级：连续射击射速渐增（连续射击 rampTime 秒后 +maxBonus，线性；受击 / 断火清空）——
function particleRampMult() {
  const m = player.mods;
  if (!m.particleRamp) return 1;
  const R = CONFIG.growth.particleRamp;
  return 1 + R.maxBonus * clamp(m.particleRampT / R.rampTime, 0, 1);
}

// —— 敌人基类 ——
class Enemy {
  constructor(x, y) {
    this.x = x; this.y = y;
    this.vx = 0; this.vy = 0;
    this.flashTimer = 0;    // 受击白闪剩余时间
    // 击退速度矢量：方向为玩家→怪物（命中瞬间确定后固定），大小线性衰减到 0
    this.kbVx = 0; this.kbVy = 0;
    this.kbTimer = 0;       // 矢量剩余衰减时间 (s)
    this.kbResist = 0;      // 击退抗性 0~1（各敌怪构造器覆写；1 = 完全免疫）
    // 暗影漩涡「投掷脉冲」速度矢量：指向玩家，初值 CONFIG.night.vortex.throwSpeed，
    // throwTimer 秒内线性衰减到 0（与击退矢量相互独立，二者位移叠加）
    this.throwVx = 0; this.throwVy = 0;
    this.throwTimer = 0;    // 矢量剩余衰减时间 (s)
    this.frostTimer = 0;    // 「寒冰屏障」挂件的减速剩余时间 (s)：>0 时移速 ×(1-frost.slow)
    // 敌怪身上的buff（Debuff / DoT）：{ buff键: 剩余时间 (s) }，空对象 = 无buff
    // 由玩家的攻击 / 道具施加；不在敌怪下方显示名称与时长（只有跳字与血量变化作为反馈）
    this.db = Object.create(null);
    this.dbAcc = Object.create(null); // 每种buff各自的 DoT 累积器：{ buff键: 累计伤害 }
    this.dbSpreadCd = 0;    // 「着火」传染节流计时 (s)：每秒最多传染 CONFIG.debuffs.burn.spreadPerSec 只
  }
  // 可被命中的判定点列表（蠕虫类多体节 Boss 覆写）
  // 复用同一个数组 / 对象：位置每次调用都重新写入（永远是最新的），只省掉每帧的分配与 GC；
  // 网格登记的是这些对象本身，因此「每帧重建网格」时读到的就是当帧坐标。
  hitPoints() {
    let arr = this._hpArr;
    if (!arr) arr = this._hpArr = [{ x: 0, y: 0, r: 0 }];
    const o = arr[0];
    o.x = this.x; o.y = this.y; o.r = this.r;
    return arr;
  }
  // 加法泛光色相：每只小怪取「自身颜色」的色相 + 轻微随机浮动（见 ENEMY_GLOW_HUE）。
  // 惰性求值 —— this.type 由子类构造器在 super() 之后才赋值，所以不能放在基类构造器里。
  // 未登记的类型（Boss / 蠕虫）返回 null = 不发光。
  glowHueOf() {
    if (this._glowHue === undefined) {
      const key = this.type === "shooter" && this.blue ? "shooterBlue" : this.type;
      const base = ENEMY_GLOW_HUE[key];
      if (base === undefined) {
        this._glowHue = null;
      } else {
        this._glowHue = base + rand(-CONFIG.fx.glowHueJitter, CONFIG.fx.glowHueJitter);
        this._glowSeed = rand(0, TAU);   // 呼吸脉动相位：同类小怪不同步
      }
    }
    return this._glowHue;
  }
  takeHit(damage, dirX, dirY, hit, kbForce = 0, sparkColor = null) {
    // R147：「稀饭」—— 带着这个减益的敌怪受到的伤害 +10%（所有伤害源都从 takeHit 进，一处生效）
    if (this.db && this.db.congee > 0) damage = Math.max(1, Math.round(damage * congeeDmgTakenMult(this)));
    this.hp -= damage;
    this.flashTimer = CONFIG.fx.hitFlashTime;
    // 「寒冰屏障」挂件：被玩家击中即附着「冷冻」减速（持续 slowTime 秒，移速 ×(1-frost.slow)）
    if (player.mods.frostAura) debuffEnemy(this, "freeze", CONFIG.gadget.frost.slowTime);
    // 升级奖励「淬毒」：玩家的**所有**攻击都附带「中毒」（统一入口：所有伤害源最终都走 takeHit）
    if (player.mods.poisonOnHit) debuffEnemy(this, "poison", CONFIG.growth.poisonOnHit.duration);
    // 击退：叠加速度矢量，初值 = sqrt(击退力×击退力倍率×forceScale)×(1-抗性)；新击退清除残留矢量
    if (kbForce > 0 && this.kbResist < 1) {
      const kdx = this.x - player.x, kdy = this.y - player.y;
      const kd = Math.hypot(kdx, kdy) || 1;
      const v0 = Math.sqrt(kbForce * player.mods.knockbackMult * CONFIG.knockback.forceScale) * (1 - this.kbResist);
      this.kbVx = kdx / kd * v0;
      this.kbVy = kdy / kd * v0;
      this.kbTimer = CONFIG.knockback.duration;
    }
    // 命中点 4 个小粒子（颜色跟随伤害来源：霰弹枪 = 橙黄，其余默认淡青）
    const px = hit ? hit.x : this.x, py = hit ? hit.y : this.y;
    for (let i = 0; i < CONFIG.fx.hitSparkParticles; i++) {
      const a = rand(0, TAU), sp = rand(60, 180);
      particles.push(new Particle(px, py, Math.cos(a) * sp, Math.sin(a) * sp, 0.3, sparkColor || "#7FE7FF", 2));
    }
    if (this.hp <= 0) this.die();
  }
  // 击退位移：速度大小随剩余时间线性衰减（匀速减到 0），由主循环每步调用
  applyKnockback(dt) {
    if (this.kbTimer <= 0) return;
    this.kbTimer -= dt;
    if (this.kbTimer <= 0) { this.kbTimer = 0; this.kbVx = 0; this.kbVy = 0; return; }
    const k = this.kbTimer / CONFIG.knockback.duration;
    this.x += this.kbVx * k * dt;
    this.y += this.kbVy * k * dt;
  }
  // 暗影漩涡「投掷脉冲」：把敌怪扔向玩家的速度矢量位移
  // 大小随剩余时间线性衰减（初速 throwSpeed → 0，历时 throwTime），方向在施加当刻固定
  applyThrow(dt) {
    if (this.throwTimer <= 0) return;
    this.throwTimer -= dt;
    if (this.throwTimer <= 0) { this.throwTimer = 0; this.throwVx = 0; this.throwVy = 0; return; }
    const k = this.throwTimer / CONFIG.night.vortex.throwTime;
    this.x += this.throwVx * k * dt;
    this.y += this.throwVy * k * dt;
  }
  // 施加buff：同名buff取「剩余时间较长者」（刷新而非叠加），持续时间吃「dot流」的延长加成
  applyDebuff(kind, dur) {
    const D = CONFIG.debuffs[kind];
    if (!D || !(dur > 0)) return;
    const t = dur * debuffDurMult();
    if (!(this.db[kind] > t)) this.db[kind] = t;
    // 「冷冻」减速沿用既有的 frostTimer 字段（slowMultOf / 各敌怪 update 都读它），这里做镜像同步
    if (kind === "freeze") this.frostTimer = this.db.freeze;
  }
  // buff推进：倒计时 + 每 tickRate 秒结算一次 DoT 伤害（走 recordPlayerDamage 计入 DPS）
  // 「着火」额外做半径内传染（全局每秒最多 spreadPerSec 只，见 spreadBurn）
  updateDebuff(dt) {
    const D = CONFIG.debuffs;
    // 每种buff**各自独立**累计与跳字：多buff同挂时屏幕上会同时出现多种颜色的跳字
    const mult = debuffDamageMult() * outMul();
    for (const k in this.db) {
      const cfg = D[k];
      if (!cfg) { delete this.db[k]; continue; }   // 防御：配置里删掉的旧键直接清掉
      // buff已到期（值为 0）→ 不再参与任何结算（既不减速也不掉血）
      if (!(this.db[k] > 0)) continue;
      this.db[k] -= dt;
      if (this.db[k] <= 0) { this.db[k] = 0; continue; } // 本帧刚到期的这一 tick 不再扣血
      if (!cfg.dps) continue;
      // 每秒伤害 → 本次跳字代表的伤害值
      // R122：「绝对零度」只提升「冻伤」这一种 buff 的伤害；R124：「淬毒」重复选择只提升「中毒」
      const kindMult = debuffKindMult(k);
      // R147：「稀饭」同时放大 DoT 伤害（受到的伤害 +10% 对持续伤害同样生效）
      const rate = cfg.dps * mult * kindMult * congeeDmgTakenMult(this);
      // 跳字频率 = 每秒跳几次（按「每次跳 1 点」估算）。
      // 频率过高（间隔 < 1/30 秒）说明跳字会刷屏 → 把「间隔与单次数值」一起 ×2，
      // 并**反复判定**直到间隔达标（频率极高时会翻多次，不是只翻一次）
      let perText = 1;                                  // 每次跳字代表的伤害
      let iv = 1 / (rate / perText);                    // 单点间隔（秒）
      while (iv < CONFIG.fx.debuffTextMinInterval) { perText *= CONFIG.fx.debuffTextMergeMul; iv = 1 / (rate / perText); }
      const step = Math.max(1, Math.round(perText));
      let acc = (this.dbAcc[k] || 0) + rate * dt;
      while (acc >= step) {
        acc -= step;
        this.hp -= step;
        // ⚠ 持续伤害**不触发白闪**（flashTimer）：DoT 每秒都在扣，一直闪会像被连续击中
        damageTexts.push(new DamageText(this.x + rand(-8, 8), this.y - this.r - 10, step, cfg.color, { scale: CONFIG.fx.debuffTextScale }));
        recordPlayerDamage(step);
        if (this.hp <= 0 && !this.dead) this.die();
      }
      this.dbAcc[k] = this.dead ? 0 : acc;   // 死后不再累积；否则保留余量继续攒
    }
    if (this.db.freeze !== this.frostTimer) this.frostTimer = this.db.freeze || 0; // 冷冻镜像回写
    // 着火传染：自身有着火且节流计时归零时，向半径内的其它敌怪各传染一份
    if (this.db.burn > 0) {
      this.dbSpreadCd -= dt;
      if (this.dbSpreadCd <= 0) { this.dbSpreadCd = 1; spreadBurn(this); }
    }
  }
  // 血条：条式，位于敌怪下方；满血不显示，血量越低颜色由绿渐变到红
  drawHealthBar() {
    if (this.hp >= this.maxHp) return; // 满血时不显示
    const frac = clamp(this.hp / this.maxHp, 0, 1);
    const w = this.r * 2, h = 4;
    const x = this.x - w / 2, y = this.y + this.r + 6;
    ctx.fillStyle = "rgba(255,255,255,0.15)"; // 血条底
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = hpFracColor(frac); // 色相 120(绿) → 0(红) 随血量线性变化
    ctx.fillRect(x, y, w * frac, h);
  }
  die() {
    this.dead = true;
    markEnemyGridDirty(); // 判定网格：敌怪集合变了，下次查询前重建
    // 死亡粒子：颜色取该小怪自身主色（色相带随机浮动），走新泛光特效（加法亮核 + 光晕）；
    // Boss / 灭生灾虫未登记取色表 → glowHueOf() 返回 null → 保留原来的红色粒子、不发光
    const hue = this.glowHueOf();
    for (let i = 0; i < CONFIG.fx.enemyDeathParticles; i++) {
      const a = rand(0, TAU);
      const sp = rand(CONFIG.fx.enemyParticleMinSpeed, CONFIG.fx.enemyParticleMaxSpeed);
      if (hue === null) {
        particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp,
          CONFIG.fx.enemyParticleLife, "#FF2A3C", 3));
      } else {
        const h = hue + rand(-CONFIG.fx.glowHueJitter, CONFIG.fx.glowHueJitter);
        particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp,
          CONFIG.fx.enemyParticleLife, glowColorStr(h, 1), 3.4, h));
      }
    }
    // R117：攻城炼狱：击杀墙体迷你 boss → 解除锁血
    releaseWallLock(this);
    if (this.purgMiniBoss) miniBossKills++; // 迷你 boss 计数（本局刷出的第几个）
    rings.push(new KillRing(this.x, this.y)); // 快速扩散白圆环
    kills++;
    // R118b：迷你 boss 的「击杀价值」×5 —— 得分 / 经验 / 金点三处同源，都按放大后的基数折算
    const miniValMult = this.purgMiniBoss ? CONFIG.purgatory.miniBoss.killValueMult : 1;
    const killValue = this.scoreValue * miniValMult;
    // R117：炼狱模式击杀得分翻倍（作用在放大后的基数上）
    const killScore = killValue * (purgatoryRun ? CONFIG.purgatory.scoreMult : 1);
    score += killScore;
    if (gameMode === "survival" && (playStyle === "classic" || playStyle === "siege")) {
      // 经典玩法：击杀得分的 5% 转为经验；攻城玩法：按所在区域的比例（2%/5%/8%/10%）转为经验
      gainXp(killValue * (this.killXpRatio != null ? this.killXpRatio : CONFIG.xp.killScoreRatio));
    }
    if (this.type === "shooter" || this.type === "titan") {
      addShake(CONFIG.fx.shakeOnHeavyKill, CONFIG.fx.shakeTimeOnHeavyKill);
    }
    this.deathSfx(); // 死亡音效（幻灵覆写为空实现 → 死亡静默）
    // R150：红标掉率折扣看「击杀前」的击败记录 —— 下面的 achOnKill 会立刻把本次击杀写进 achData.miniBosses，
    //   快照必须放在它之前，否则首次击杀也会被当成「已击败过」而打折
    const mbDefeatedBefore = (this.purgMiniBoss && purgatoryRun)
      ? !!(achData.miniBosses && achData.miniBosses[this.miniBossType]) : false;
    achOnKill(this.type, (this.purgMiniBoss && purgatoryRun) ? this.miniBossType : null); // 成就：累计击杀 / 小怪种类 / 炼狱迷你 boss / Boss 击败与无伤
    // 货币掉落：所有小怪死亡都掉金点（数量按击杀得分折算，受难度影响）；
    // 晶标只在非攻城玩法里由小怪掉（攻城玩法的晶标由资源包掉落，见 makeSiegePack）
    // R147「爆鲸币啦」：被小肥鲸撞死的敌怪金点 ×（1+10%）—— 小肥鲸结算伤害前会把倍率写在 whaleGoldMult 上
    grantKillCurrency(this.x, this.y, killValue * (this.whaleGoldMult || 1));
    if (!inSiege()) grantCrystalDrops(this.x, this.y);
    // 迷你 boss：红标（90% × 难度 × 未击败 1.0 / 已击败 0.25，R150）；一个红标都没掉时补 1 个紫标（R151 保底）
    if (this.purgMiniBoss) grantMiniBossRedCrystals(this.x, this.y, mbDefeatedBefore);
  }
  // 死亡音效钩子：默认播通用击杀音；个别敌怪（幻灵）覆写为空实现即静默死亡
  deathSfx() { sfxKill(); }
}

// —— 敌怪buff（Debuff / DoT）全局辅助 ——
// buff伤害倍率：挂件「邪恶臂环」翻倍 × 升级奖励「dot流」的 +20%/次 × 「至尊野蛮核心」的 ×3
function debuffDamageMult() {
  return (player.mods.debuffDamageMult || 1) * (player.mods.evilBracer ? CONFIG.gadget.evilBracer.debuffMult : 1)
    * (player.mods.coreDebuffMult || 1);
}
// buff持续时间倍率：升级奖励「dot流」的 +5%/次（乘算叠加）
function debuffDurMult() {
  return 1 + (player.mods.debuffDurBonus || 0);
}
// 单种 buff 的专属伤害倍率：目前只有「冻伤」（绝对零度）与「中毒」（淬毒重复选择）有专属加成
function debuffKindMult(kind) {
  if (kind === "frostbite") return player.mods.frostbiteDmgMult || 1;
  if (kind === "poison") return player.mods.poisonDmgMult || 1;
  return 1;
}
// R147「稀饭」：受到的伤害倍率（1 = 没挂；挂了则为 1 + dmgTaken）。所有直接伤害（takeHit）与 DoT 都走这里
function congeeDmgTakenMult(e) {
  return (e && e.db && e.db.congee > 0) ? 1 + CONFIG.debuffs.congee.dmgTaken : 1;
}
// 给一只敌怪挂buff（各伤害源的统一入口）
function debuffEnemy(e, kind, dur) {
  if (!e || e.dead || typeof e.applyDebuff !== "function") return; // 暗影漩涡等无buff容器的对象跳过
  e.applyDebuff(kind, dur);
}
// 「着火」传染：半径 CONFIG.debuffs.burn.spreadRadius 内、尚未着火的敌怪各挂一份
// 节流：每 1 秒最多传染 CONFIG.debuffs.burn.spreadPerSec 只（src 自身已在燃烧，不重复传染）
function spreadBurn(src) {
  const B = CONFIG.debuffs.burn;
  let left = B.spreadPerSec;
  forEachHitPointInCircle(src.x, src.y, B.spreadRadius, (e, hp) => {
    if (left <= 0) return;
    if (e === src || e.dead || e.db.burn > 0) return;
    const d = Math.hypot(hp.x - src.x, hp.y - src.y);
    if (d > B.spreadRadius) return;
    debuffEnemy(e, "burn", src.db.burn); // 传染继承来源的剩余时长
    left--;
  });
}

// —— CHASER 追猎者：红色实心圆 + 内部同色系小三角指向玩家 ——
class Chaser extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "chaser";
    this.r = CONFIG.chaser.radius;
    this.kbResist = CONFIG.chaser.kbResist;
    this.hp = this.maxHp = Math.ceil(CONFIG.chaser.hp * difficulty * waveScale * siegeHpScale * purgHpMult()); // 血量 × 难度 × 波次成长 × 攻城分区倍率
    this.scoreValue = CONFIG.chaser.score;
    // R117 炼狱：移速翻倍 + 周期性「感叹号预警 → 0.6s 直线冲刺 300px」
    this.purgDashT = 0;      // 冲刺剩余时间（>0 时正在冲刺）
    this.purgDashDx = 0; this.purgDashDy = 0;
    this.purgMarkT = rand(CONFIG.purgatory.chaser.markGapMin, CONFIG.purgatory.chaser.markGapMax); // 距下次预警
    this.purgMarked = false; // 已跳感叹号、正在蓄力
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    // 直线追击玩家（处于麻痹电场内时移速降低）
    const m = slowMultOf(this.x, this.y, this);
    const dx = player.x - this.x, dy = player.y - this.y;
    const len = Math.hypot(dx, dy) || 1;
    // R117 炼狱：冲刺 / 预警 / 常规追击三态
    if (purgatoryRun) {
      const P = CONFIG.purgatory.chaser;
      if (this.purgDashT > 0) {
        // 冲刺中：锁定方向匀速推进，期间不重新瞄准
        this.purgDashT -= dt;
        const sp = P.dashDist / Math.max(0.01, P.dashTime);
        this.x += this.purgDashDx * sp * dt;
        this.y += this.purgDashDy * sp * dt;
      } else if (this.purgMarked) {
        // 蓄力：站定不动，等感叹号跳完（markLead）再起冲
        this.purgMarkT -= dt;
        if (this.purgMarkT <= 0) {
          this.purgMarked = false;
          this.purgDashT = P.dashTime;
          this.purgDashDx = dx / len; this.purgDashDy = dy / len;
          this.purgMarkT = rand(P.markGapMin, P.markGapMax); // 下一轮间隔
        }
      } else {
        // 常规追击：移速 ×2
        this.x += dx / len * CONFIG.chaser.speed * P.speedMult * m * dt;
        this.y += dy / len * CONFIG.chaser.speed * P.speedMult * m * dt;
        this.purgMarkT -= dt;
        if (this.purgMarkT <= 0) {
          this.purgMarked = true;
          this.purgMarkT = P.markLead;
          // 头顶跳出感叹号跳字（预警）
          damageTexts.push(new DamageText(this.x, this.y - this.r - 14, "！", "#FF3B30",
            { scale: 1.6, life: P.markLead + 0.15, riseDistance: 6 }));
        }
      }
      return;
    }
    this.x += dx / len * CONFIG.chaser.speed * m * dt;
    this.y += dy / len * CONFIG.chaser.speed * m * dt;
  }
  draw() {
    // 外观互换后：追猎者为纯实心红圆（无内部三角）
    const white = this.flashTimer > 0;
    ctx.fillStyle = white ? flashWhite() : "#FF2A3C";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, TAU);
    ctx.fill();
    this.drawHealthBar();
  }
}

// —— ASSASSIN 黑身刺客（R136）——
//   只在「炼狱 + 机关地宫」刷出（见 rollEnemyType）；通体纯黑，径直以 speed 朝玩家走，血薄但接触伤害高。
//   数值（hp 60 / 接触 28 / 击退抗性 0.25 / 得分 120）都是「未吃炼狱加成前」的基础值：
//   血量与接触伤害仍走公共通道 × 难度 × 波次 × 炼狱倍率，所以它和其它小怪一样自然吃到炼狱加成。
class Assassin extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "assassin";
    this.r = CONFIG.assassin.radius;
    this.kbResist = CONFIG.assassin.kbResist;
    this.hp = this.maxHp = Math.ceil(CONFIG.assassin.hp * difficulty * waveScale * siegeHpScale * purgHpMult());
    this.scoreValue = CONFIG.assassin.score;
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    // 径直朝玩家走（受麻痹电场 / 寒冰屏障 / 海水等公共减速影响）
    const m = slowMultOf(this.x, this.y, this);
    const dx = player.x - this.x, dy = player.y - this.y;
    const len = Math.hypot(dx, dy) || 1;
    const sp = CONFIG.assassin.speed;
    this.x += dx / len * sp * m * dt;
    this.y += dy / len * sp * m * dt;
  }
  draw() {
    // 通体纯黑（受击时白闪，便于确认打中了）；不登记泛光色相 → 没有光晕
    const white = this.flashTimer > 0;
    ctx.fillStyle = white ? flashWhite() : "#000000";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, TAU);
    ctx.fill();
    this.drawHealthBar();
  }
}

// —— SHOOTER 射手：红色空心圆（线宽2）+ 中心点，保持距离射击 ——
class Shooter extends Enemy {
  constructor(x, y, blue = false) {
    super(x, y);
    this.type = "shooter";
    this.blue = blue; // 蓝色变种（灭生灾虫召唤）
    this.r = CONFIG.shooter.radius;
    this.kbResist = CONFIG.shooter.kbResist;
    this.hp = this.maxHp = Math.ceil(CONFIG.shooter.hp * difficulty * waveScale * siegeHpScale * purgHpMult()); // 血量 × 难度 × 波次成长 × 攻城分区倍率
    this.fireTimer = CONFIG.shooter.fireInterval * rand(0.5, 1); // 首次开火错开
    this.scoreValue = CONFIG.shooter.score;
    this.bulletSpeed = CONFIG.shooter.bulletSpeed; // 子弹速度不随波次增长
    this.purgMoving = false; // R117 炼狱：本帧是否在移动（决定射击间隔是否减半）
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    // 与玩家保持 260px：过远靠近，过近则停下（不后退）
    const dx = player.x - this.x, dy = player.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    const S = CONFIG.shooter;
    const m = slowMultOf(this.x, this.y, this); // 麻痹电场 + 寒冰屏障减速
    if (d > S.keepDistance + S.distanceSlack) {
      this.x += dx / d * S.speed * m * dt;
      this.y += dy / d * S.speed * m * dt;
      this.purgMoving = true;
    } else {
      this.purgMoving = false;
    }
    // 处于保持距离内（过近或合适距离）：原地站定射击
    // 定时朝玩家发射 1 发子弹（同屏敌方子弹上限 120，保证可躲避）
    this.fireTimer -= dt;
    if (this.fireTimer <= 0 && enemyBullets.length < CONFIG.fx.maxEnemyBullets) {
      // R117 炼狱：静止时射击间隔减半；弹幕速度翻倍
      const PG = CONFIG.purgatory.shooter;
      this.fireTimer = S.fireInterval * (purgatoryRun && !this.purgMoving ? PG.restFireMult : 1);
      const bspd = this.bulletSpeed * (purgatoryRun ? PG.bulletSpeedMult : 1);
      enemyBullets.push(new EnemyBullet(
        this.x, this.y,
        dx / d, dy / d,
        bspd,
        Math.round(S.bulletDamage * difficulty * waveDmgScale * purgDmgMult() * (this.siegeDmg || 1)) // 伤害 × 难度 × 波次成长（减半）× 攻城分区倍率
      ));
    }
  }
  draw() {
    // 外观互换后：射手为实心圆 + 内部三角指向玩家（原追猎者外观）；蓝色变种为灾虫召唤
    const white = this.flashTimer > 0;
    const bodyColor = this.blue ? "#4A9BFF" : "#FF2A3C";
    const triColor = this.blue ? "#16407F" : "#8A0F1B";
    ctx.fillStyle = white ? flashWhite() : bodyColor;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, TAU);
    ctx.fill();
    if (!white) {
      // 内部小三角指向玩家
      const dx = player.x - this.x, dy = player.y - this.y;
      const a = Math.atan2(dy, dx);
      ctx.fillStyle = triColor;
      ctx.beginPath();
      const r = this.r * 0.55;
      ctx.moveTo(this.x + Math.cos(a) * r, this.y + Math.sin(a) * r);
      ctx.lineTo(this.x + Math.cos(a + 2.5) * r, this.y + Math.sin(a + 2.5) * r);
      ctx.lineTo(this.x + Math.cos(a - 2.5) * r, this.y + Math.sin(a - 2.5) * r);
      ctx.closePath();
      ctx.fill();
    }
    this.drawHealthBar();
  }
}

// —— DASHER 飞驰怪：高速逼近，转向角速度受限（120°/s），带残影 ——
class Dasher extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "dasher";
    const D = CONFIG.dasher;
    this.r = D.radius;
    this.kbResist = D.kbResist;
    this.hp = this.maxHp = Math.ceil(D.hp * difficulty * waveScale * siegeHpScale * purgHpMult()); // 血量 × 难度 × 波次成长 × 攻城分区倍率
    this.heading = Math.atan2(player.y - y, player.x - x); // 初始朝向玩家
    // 移速吃波次成长加成，但 15 波起封顶不再加速；挑战模式 waveScale 恒为 1 不受影响
    this.speed = D.speed * Math.min(waveScale,
      Math.pow(1 + CONFIG.wave.enemyGrowthPerWave, D.speedCapWave - 1));
    this.trail = [];       // 残影采样点
    this.trailTimer = 0;
    // R117 炼狱：拖尾增长到 300px，且拖尾本身造成伤害（每个采样点独立 tick）
    this.purgTrailLen = purgatoryRun ? CONFIG.purgatory.dasher.trailLen : 0;
    this.purgTrailDmg = purgatoryRun ? CONFIG.purgatory.dasher.trailDamage : 0;
    this.purgTrailCd = 0;
    this.scoreValue = D.score;
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    const D = CONFIG.dasher;
    // 朝玩家转向，但角速度受限（最大 120°/s）
    const target = Math.atan2(player.y - this.y, player.x - this.x);
    let diff = target - this.heading;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff)); // 归一化到 [-π, π]
    const maxTurn = D.turnRate * dt;
    this.heading += clamp(diff, -maxTurn, maxTurn);
    // 沿当前朝向匀速移动（可绕到玩家侧后方），移速含波次成长与麻痹电场减速
    const m = slowMultOf(this.x, this.y, this);
    this.x += Math.cos(this.heading) * this.speed * m * dt;
    this.y += Math.sin(this.heading) * this.speed * m * dt;
    // 残影采样（炼狱：采样点多到能覆盖 300px 拖尾）
    this.trailTimer -= dt;
    if (this.trailTimer <= 0) {
      this.trailTimer = D.trailInterval;
      this.trail.push({ x: this.x, y: this.y });
      const maxPts = D.trailLength + (purgatoryRun ? CONFIG.purgatory.dasher.trailExtraPts : 0);
      if (this.trail.length > maxPts) this.trail.shift();
    }
    // R117 炼狱：拖尾伤害（玩家贴着拖尾也会掉血；按 tick 结算，避免每帧连伤）
    if (this.purgTrailDmg > 0) {
      const T = CONFIG.purgatory.dasher;
      if (this.purgTrailCd > 0) this.purgTrailCd -= dt;
      const pr = CONFIG.player.coreRadius;
      let hitTrail = false;
      for (const p of this.trail) {
        if (dist(p.x, p.y, player.x, player.y) < this.r * 0.6 + pr) { hitTrail = true; break; }
      }
      if (hitTrail && this.purgTrailCd <= 0) {
        this.purgTrailCd = T.trailTick;
        const dealt = player.takeDamage(Math.round(this.purgTrailDmg * purgDmgMult()), false,
          { x: player.x - this.x, y: player.y - this.y });
        if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt); // 受伤跳字（新攻击方式必须补）
      }
    }
  }
  draw() {
    const D = CONFIG.dasher;
    // 残影：越旧的越淡越小
    for (let i = 0; i < this.trail.length; i++) {
      const p = this.trail[i];
      const k = (i + 1) / this.trail.length;
      ctx.globalAlpha = 0.18 * k;
      ctx.fillStyle = this.purgTrailDmg > 0 ? "#FF7A3C" : "#FF4136"; // 炼狱：拖尾偏橙以示「有伤害」
      ctx.beginPath();
      ctx.arc(p.x, p.y, this.r * (0.5 + 0.4 * k), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // 本体：实心圆 + 朝向指示线
    const white = this.flashTimer > 0;
    ctx.fillStyle = white ? flashWhite() : "#FF4136";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, TAU);
    ctx.fill();
    if (!white) {
      ctx.strokeStyle = "rgba(255,255,255,0.8)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(this.x + Math.cos(this.heading) * this.r * 0.4, this.y + Math.sin(this.heading) * this.r * 0.4);
      ctx.lineTo(this.x + Math.cos(this.heading) * (this.r + 5), this.y + Math.sin(this.heading) * (this.r + 5));
      ctx.stroke();
    }
    this.drawHealthBar();
  }
}

// —— 剑刃舞者的飞旋刀片：初速 100 加速 1600 前进，同时以 1260°/s 自转（浅蓝发光菱形刃）
//      R123：统一按存在时长回收（CONFIG.bullets.life，默认 15 秒），不再「飞出战场边界即清除」——
class BladeDancerBlade {
  // siegeDmg：掷刀者自身的攻城伤害倍率（分区倍率 × 水晶增幅）；非攻城玩法传 1
  constructor(x, y, angle, siegeDmg = 1) {
    const B = CONFIG.bladeDancer.blade;
    this.x = x; this.y = y;
    this.dirX = Math.cos(angle); this.dirY = Math.sin(angle);
    this.speed = B.speed0;
    this.angle = angle;
    this.spin = B.spinDeg * Math.PI / 180;
    this.r = B.radius;
    // 伤害 × 难度 × 波次成长 × 攻城分区/水晶倍率 —— 与接触伤害、射手子弹、半圈切割同一套；
    // 注意：必须由掷刀者传入自身倍率（生成期的 siegeDmgScale 在掷刀时早已复位为 1，用它会导致刀片永不成长）
    this.damage = Math.round(B.damage * difficulty * waveDmgScale * purgDmgMult() * siegeDmg);
    this.life = CONFIG.bullets.life; // R123：存在时长（不再飞出边界即清除）
    this.dead = false;
    // R117 炼狱：刀片 / 巨型刀片
    this.age = 0;             // 存活时间 (s)
    this.purgSplit = false;   // 小刀片（分裂产物）：不再二次分裂
    this.purgCanSplit = false;// 由剑刃舞者标记：0.8s 后分裂
    this.onSplit = null;      // 分裂回调（扔出小刀片）
    this.purgGiant = false;   // 巨型刀片：碰限制圈后转向玩家、300px/s 直线 5s 后消失
    this.purgHoming = false;  // 巨型刀片是否已进入追踪段
    this.homingDir = 0;       // 巨型刀片碰圈时的朝向（用于初始重定向）
    this.homeX = 0; this.homeY = 0; // 限制圈圆心（刀片出手时的剑刃舞者位置）
  }
  update(dt) {
    const B = CONFIG.bladeDancer.blade;
    this.age += dt;
    // R123：存在时长（弹幕统一限时回收；巨型刀片另有自己的巨刀时长，两者先到先消失）
    this.life -= dt;
    if (this.life <= 0) { this.dead = true; return; }
    if (purgatoryRun) {
      const P = CONFIG.purgatory.bladeDancer;
      // ① 普通刀片：0.8s 后分裂成 6 枚小刀片
      if (this.purgCanSplit && !this.purgSplit && this.age >= P.splitDelay) {
        this.dead = true;
        if (typeof this.onSplit === "function") this.onSplit(this);
        return;
      }
      // ② 巨型刀片：先 1200px/s 匀速直线；碰到限制圈那一刻「朝向玩家当时的位置」，之后沿该方向直线飞
      if (this.purgGiant) {
        if (!this.purgHoming) {
          this.x += this.dirX * this.speed * dt;
          this.y += this.dirY * this.speed * dt;
          this.angle += this.spin * dt;
          const d = Math.hypot(this.x - this.homeX, this.y - this.homeY);
          if (d >= P.ringRadius) {
            this.purgHoming = true;
            this.age = 0;
            this.speed = P.giantAfterSpeed;
            // 只瞄准「一次」：取碰圈瞬间玩家所在方向锁定，之后不再修正（直线飞行，不追踪）
            const a0 = Math.atan2(player.y - this.y, player.x - this.x);
            this.dirX = Math.cos(a0); this.dirY = Math.sin(a0);
          }
        } else {
          // 锁定方向后直线推进（不做任何转向）
          this.x += this.dirX * this.speed * dt;
          this.y += this.dirY * this.speed * dt;
          this.angle += this.spin * dt;
          if (this.age >= P.giantLife) this.dead = true;
        }
        return;
      }
    }
    this.speed += B.accel * dt;
    this.x += this.dirX * this.speed * dt;
    this.y += this.dirY * this.speed * dt;
    this.angle += this.spin * dt;
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    // 刀片：blade2.png 贴图（无柄弯刃，随飞行自转）；未就绪时画菱形兜底
    const img = IMG.blade2;
    if (img.complete && img.naturalWidth) {
      const size = this.r * 2.6;               // 贴图最长边（按原比例完整放入）
      const k = size / Math.max(img.width, img.height);
      ctx.shadowColor = "#7FDFFF";
      ctx.shadowBlur = 10;
      ctx.drawImage(img, -img.width * k / 2, -img.height * k / 2, img.width * k, img.height * k);
    } else {
      ctx.shadowColor = "#7FDFFF";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#CFEFFF";
      ctx.beginPath();
      ctx.moveTo(this.r * 1.6, 0);
      ctx.lineTo(0, this.r * 0.55);
      ctx.lineTo(-this.r * 1.6, 0);
      ctx.lineTo(0, -this.r * 0.55);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

// —— 剑刃舞者：深蓝球 + 浅蓝发光镰刀。循环：3~5 次「接近(>200px 时匀减速靠近)→掷刀片」，
//      然后面朝玩家蓄力 1s（镰刀变大）→ 快速挥动半圈切割 600px 内区域，进入下一轮 ——
class BladeDancer extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "bladedancer";
    const B = CONFIG.bladeDancer;
    this.r = B.radius;
    this.kbResist = B.kbResist;
    this.hp = this.maxHp = Math.ceil(miniBossBaseHp("bladedancer", B.hp) * difficulty * waveScale * siegeHpScale); // 血量 × 难度 × 波次成长 × 攻城分区倍率（炼狱固定基础血量，不翻 8 倍）
    this.scoreValue = B.score;
    this.faceAngle = Math.atan2(player.y - y, player.x - x);
    this.fired = false;          // 本次挥镰是否已掷出刀片
    this.swingT = -1;            // 挥舞动画剩余时间（>=0 = 挥舞中：镰刀匀减速转半圈）
    this.slashFxT = -1;          // 挥砍半圈特效剩余时间（<0 = 无特效）
    this.slashFxAngle = 0;
    this.cycleLen = B.swingsMin + Math.floor(Math.random() * (B.swingsMax - B.swingsMin + 1)); // 本轮掷刀 3~5 次
    this.swingCount = 0;
    // R117 炼狱：血量 ≤75% 后 —— 限制圈 + 「挥舞射刀 → 4 轮巨型刀片 → 等待 5s → 蓄力切割」循环
    this.purgPhase = false;   // 是否已进入炼狱第二阶段
    this.purgStage = "swing"; // swing（普通挥舞射分裂刀片）/ giant（巨刀）/ wait（等待）/ charge（蓄力切割）
    this.purgGiantRound = 0;  // 本次巨刀环节已发几轮
    this.purgGiantT = 0;      // 距下一轮巨型刀片的计时
    this.purgWaitT = 0;       // 巨刀环节结束后的等待计时
    this.startStep();
  }
  // 限制圈：玩家在圈外 → 施加指向圈心的 1000px/s 速度
  applyPurgRing(dt) {
    const P = CONFIG.purgatory.bladeDancer;
    const d = dist(this.x, this.y, player.x, player.y);
    if (d <= P.ringRadius) return;
    const k = (P.outPullSpeed * dt) / Math.max(1, d);
    player.x += (this.x - player.x) * k;
    player.y += (this.y - player.y) * k;
  }
  // 一轮 8 枚巨型刀片：均匀向四周发射
  firePurgGiantRing(P) {
    for (let i = 0; i < P.giantCount; i++) {
      const a = i * TAU / P.giantCount + rand(-0.04, 0.04);
      const b = new BladeDancerBlade(this.x, this.y, a, this.siegeDmg || 1);
      b.purgGiant = true;
      b.homeX = this.x; b.homeY = this.y;
      b.homingDir = Math.atan2(player.y - this.y, player.x - this.x); // 碰圈后朝玩家
      b.speed = P.giantSpeed;            // 先以 1200px/s 匀速飞出
      b.r = P.giantRadius;
      b.damage = Math.max(1, b.damage);  // 巨型刀片沿用刀片伤害公式（已是炼狱 ×3）
      enemyBullets.push(b);
    }
  }
  // 刀片分裂：运动 0.8s 后炸成 6 枚小刀片（其中 1 枚总是指向玩家）
  spawnPurgSplit(src) {
    const P = CONFIG.purgatory.bladeDancer;
    const aim = Math.atan2(player.y - src.y, player.x - src.x);
    for (let i = 0; i < P.splitCount; i++) {
      // 第 0 枚固定指向玩家，其余均匀散开
      const a = i === 0 ? aim : aim + i * TAU / P.splitCount;
      const b = new BladeDancerBlade(src.x, src.y, a, this.siegeDmg || 1);
      b.purgSplit = true;
      b.r = src.r * 0.55;
      enemyBullets.push(b);
    }
  }
  // 当前普通刀片是否走「0.8s 后分裂」（仅炼狱第二阶段）
  purgBladeSplitActive() { return purgatoryRun && this.purgPhase; }
  // 下一步：离玩家 >200px 则匀减速接近（0.5s 走 距离-165 px），否则直接挥镰
  startStep() {
    const B = CONFIG.bladeDancer;
    const d = dist(this.x, this.y, player.x, player.y);
    this.t = 0;
    if (d > B.approachTriggerDist) {
      const dx = player.x - this.x, dy = player.y - this.y;
      this.moveDist = d - B.approachStopGap;
      this.moveDir = { x: dx / d, y: dy / d };
      this.moveFrom = { x: this.x, y: this.y };
      this.state = "approach";
    } else {
      this.state = "swing";
    }
  }
  update(dt) {
    this.t += dt;
    if (this.flashTimer > 0) this.flashTimer -= dt;
    const B = CONFIG.bladeDancer;
    this.faceAngle = Math.atan2(player.y - this.y, player.x - this.x); // 始终面朝玩家
    if (this.slashFxT >= 0 && (this.slashFxT -= dt) < 0) this.slashFxT = -1;
    if (this.swingT >= 0 && (this.swingT -= dt) < 0) this.swingT = -1;
    // —— R117 炼狱：血量 ≤75% → 限制圈常驻 + 固定攻击循环 ——
    //   ① 普通挥舞射刀片（刀片 0.8s 后分裂成 6 枚），挥 3~5 次
    //   ② 4 轮、每轮 8 枚巨型刀片（边以 100px/s 逼近玩家边发，每 1.5s 一轮）
    //   ③ 原地等待 5s
    //   ④ 蓄力切割（原大招）→ 回到 ①
    if (purgatoryRun) {
      const P = CONFIG.purgatory.bladeDancer;
      if (!this.purgPhase && this.hp <= this.maxHp * P.phaseHpFrac) {
        this.purgPhase = true;
        this.purgStage = "swing";
        this.purgGiantRound = 0;
        this.purgGiantT = 0;
        this.purgWaitT = 0;
      }
      if (this.purgPhase) {
        this.applyPurgRing(dt);
        if (this.purgStage === "giant") {
          // 环节②：以 100px/s 朝玩家移动，每 1.5s 发射一轮 8 枚巨型刀片；满 4 轮转等待
          const dx = player.x - this.x, dy = player.y - this.y;
          const d = Math.hypot(dx, dy) || 1;
          this.x += dx / d * P.moveSpeed * dt;
          this.y += dy / d * P.moveSpeed * dt;
          this.purgGiantT -= dt;
          if (this.purgGiantT <= 0) {
            this.purgGiantT += P.giantGap;
            this.firePurgGiantRing(P);
            this.purgGiantRound++;
            if (this.purgGiantRound >= P.giantRounds) {
              this.purgStage = "wait";
              this.purgWaitT = P.giantWait;
            }
          }
          return;
        }
        if (this.purgStage === "wait") {
          // 环节③：原地静止 5s（限制圈照常生效）
          this.purgWaitT -= dt;
          if (this.purgWaitT <= 0) {
            this.purgStage = "charge";
            this.state = "charge";
            this.t = 0;
          }
          return;
        }
        // swing / charge：交给下面原有的行为（挥舞射刀 / 蓄力切割）
      }
    }
    if (this.state === "approach") {
      // 匀减速位移用位置式积分：s(τ) = v0·τ − a·τ²/2（v0 = 2d/T，a = 2d/T²，T 内恰好走完 d）
      const T = B.approachTime, tau = Math.min(this.t, T);
      const v0 = 2 * this.moveDist / T, a = 2 * this.moveDist / (T * T);
      const s = v0 * tau - 0.5 * a * tau * tau;
      this.x = this.moveFrom.x + this.moveDir.x * s;
      this.y = this.moveFrom.y + this.moveDir.y * s;
      if (this.t >= T) { this.state = "swing"; this.t = 0; }
      return;
    }
    if (this.state === "swing") {
      // 挥镰：带 0.3s 匀减速转半圈的挥舞动画，朝玩家掷出一个自转刀片
      if (!this.fired) {
        this.fired = true;
        this.swingT = B.swingAnim;
        sfxBlade(); // 剑刃舞者普攻：与能量剑同款音效
        const a = this.faceAngle;
        const bd = new BladeDancerBlade(
          this.x + Math.cos(a) * (this.r + 14),
          this.y + Math.sin(a) * (this.r + 14), a, this.siegeDmg || 1);
        // R117 炼狱第二阶段：刀片 0.8s 后分裂成 6 枚小刀片（1 枚指向玩家）
        if (this.purgBladeSplitActive()) {
          bd.purgCanSplit = true;
          bd.onSplit = (src) => this.spawnPurgSplit(src);
        }
        enemyBullets.push(bd);
      }
      if (this.t >= B.swingTime) {
        this.fired = false;
        this.swingCount++;
        if (this.purgPhase) {
          // 炼狱：挥舞 3~5 次（每次射出的刀片都会分裂）→ 转「4 轮巨型刀片」环节
          if (this.swingCount >= this.cycleLen) {
            this.purgStage = "giant";
            this.purgGiantRound = 0;
            this.purgGiantT = 0;
            this.state = "idle"; this.t = 0;
          } else this.startStep();
        } else if (this.swingCount >= this.cycleLen) { this.state = "charge"; this.t = 0; }
        else this.startStep();
      }
      return;
    }
    if (this.state === "charge") {
      // 蓄力 1s（镰刀渐大），随后带 0.3s 挥舞动画快速挥动半圈，切割 600px 内区域
      if (this.t >= B.slash.chargeTime) {
        this.swingT = B.swingAnim;
        this.slashFxT = B.slash.sweepTime;
        sfxDeadlyCut(); // 大范围切割音效
        this.slashFxAngle = this.faceAngle;
        if (dist(this.x, this.y, player.x, player.y) <= B.slash.radius + CONFIG.player.radius) {
          const dealt = player.takeDamage(Math.round(B.slash.damage * difficulty * waveDmgScale * purgDmgMult() * (this.siegeDmg || 1)), false, { x: this.x - player.x, y: this.y - player.y });
          if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
        }
        this.cycleLen = B.swingsMin + Math.floor(Math.random() * (B.swingsMax - B.swingsMin + 1));
        this.swingCount = 0;
        if (this.purgPhase) this.purgStage = "swing"; // 炼狱：蓄力切割结束 → 回到「挥舞射刀」重新循环
        this.startStep();
      }
    }
  }
  draw() {
    const B = CONFIG.bladeDancer;
    // R117 炼狱第二阶段：限制圈（半径 1000px 的淡蓝圆环，玩家出圈会被拽回）
    if (purgatoryRun && this.purgPhase) {
      const R = CONFIG.purgatory.bladeDancer.ringRadius;
      const out = dist(this.x, this.y, player.x, player.y) > R;
      ctx.globalAlpha = out ? 0.5 : 0.28;
      ctx.strokeStyle = "#7FDFFF";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(this.x, this.y, R, 0, TAU);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    // 镰刀（跟随面朝方向，蓄力时渐大；挥舞动画：绕本体匀减速转半圈）
    let sc = 1;
    if (this.state === "charge") sc = 1 + clamp(this.t / B.slash.chargeTime, 0, 1) * 0.8;
    let swingOff = 0;
    if (this.swingT >= 0) {
      const p = 1 - this.swingT / B.swingAnim;      // 0→1
      swingOff = Math.PI * (2 * p - p * p);         // 匀减速转半圈：θ(τ)=ω0τ−aτ²/2，T 内恰好转 π
    }
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.faceAngle + swingOff);
    ctx.save();
    ctx.translate(this.r * 0.5, -this.r * 0.55);
    ctx.scale(sc, sc);
    // 刀：blade1.png 贴图（原始素材刀尖朝上、刀柄朝下，与原手绘姿态一致，无需额外旋转）；
    // 挥舞时（swingOff 过半圈）上下镜像 → 刃口随挥舞方向翻转，与猎命镰刀同一套对称逻辑；
    // 未就绪时画简化镰刀兜底
    const img = IMG.blade1;
    if (img.complete && img.naturalWidth) {
      const len = 110;                         // 刀全长 (px)（约等于原手绘柄 + 刃总长）
      const k = len / img.height;
      const iw = img.width * k;
      ctx.save();
      if (swingOff > Math.PI / 2) ctx.scale(1, -1);  // 挥舞过半 → 镜像（刃口对称换向）
      ctx.drawImage(img, -iw / 2 + 8, -64, iw, len); // 刀身横向微前移（刃朝面朝方向）
      ctx.restore();
    } else {
      ctx.strokeStyle = "#7A8BA8"; // 长柄（长度翻倍，尾端持在身后）
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-42, 70);
      ctx.lineTo(30, -18);
      ctx.stroke();
      ctx.shadowColor = "#7FDFFF"; // 浅蓝发光刃：弧线一端恰接在柄端 (30,-18)，向前上方弯出
      ctx.shadowBlur = 14;
      ctx.strokeStyle = "#CFEFFF";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(49, -11.8, 20, -Math.PI * 0.9, -Math.PI * 0.1);
      ctx.stroke();
    }
    ctx.restore();
    // 本体：深蓝色球
    ctx.fillStyle = this.flashTimer > 0 ? flashWhite() : "#17337F";
    ctx.beginPath();
    ctx.arc(0, 0, this.r, 0, TAU);
    ctx.fill();
    ctx.restore();
    // 挥砍半圈特效：前向半圆弧快速扫过并淡出
    if (this.slashFxT >= 0) {
      const k = 1 - this.slashFxT / B.slash.sweepTime;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.slashFxAngle);
      ctx.globalAlpha = 1 - k;
      ctx.strokeStyle = "#BFEFFF";
      ctx.lineWidth = 10;
      ctx.shadowColor = "#7FDFFF";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(0, 0, B.slash.radius * (0.3 + 0.7 * k), -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      ctx.restore();
      ctx.globalAlpha = 1;
    }
    this.drawHealthBar();
  }
}

/* ============================================================
 * 雪花精：白色六角雪花，悬停在玩家上方，周期性发射新月型寒霜波；
 * 死亡时向 6 个方向各迸发 1 发寒霜波（道具玩法 18 波起替换剑刃舞者）
 * ============================================================ */

// 新月型寒霜波路径（局部坐标，+x 朝行进方向）：外凸弧朝前、凹弧朝后，两支角拖在身后
function frostCrescentPath(x, y, r, angle) {
  const d = r * 0.42, Ri = r * 0.78;             // 内切圆：圆心后移 d、半径 Ri（切出肥新月）
  const xi = (d * d + r * r - Ri * Ri) / (2 * d); // 内外圆交点的 x 坐标
  const yi = Math.sqrt(Math.max(0, r * r - xi * xi));
  const aOut = Math.atan2(yi, xi);                // 交点在外圆上的角
  const aIn = Math.atan2(yi, xi - d);             // 交点在内圆上的角
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.arc(0, 0, r, -aOut, aOut, false);  // 外凸弧（经过 +x 前缘）
  ctx.arc(-d, 0, Ri, aIn, -aIn, true);   // 内凹弧（反向经过 +x 侧）
  ctx.closePath();
  ctx.restore();
}

// —— 新月型寒霜波：直线飞行 + 渐隐拖尾；进 enemyBullets 统一结算命中 ——
class FrostWave {
  constructor(x, y, angle, siegeDmg = 1) {
    const F = CONFIG.snowflake.frost;
    this.x = x; this.y = y;
    this.vx = Math.cos(angle) * F.speed;
    this.vy = Math.sin(angle) * F.speed;
    this.angle = angle;
    this.r = F.radius;
    // 伤害 × 难度 × 波次成长 × 攻城倍率（与刀片同一套：倍率由发射者传入，勿读生成期全局）
    this.damage = Math.round(F.damage * difficulty * waveDmgScale * purgDmgMult() * siegeDmg);
    this.trail = [];       // 拖尾采样点 { x, y, life, max }
    this.trailTimer = 0;
    this.life = CONFIG.bullets.life; // R123：存在时长（不再飞出边界即清除）
    this.dead = false;
    this.isFrost = true;   // 命中玩家时附加「冷冻」buff
  }
  update(dt) {
    const F = CONFIG.snowflake.frost;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.trailTimer -= dt;
    if (this.trailTimer <= 0) {
      this.trailTimer = F.trailInterval;
      const max = F.trailInterval * F.trailCount; // 拖尾总残留时长
      this.trail.push({ x: this.x, y: this.y, life: max, max });
      while (this.trail.length > F.trailCount) this.trail.shift();
    }
    for (const t of this.trail) t.life -= dt;
    while (this.trail.length && this.trail[0].life <= 0) this.trail.shift();
    // R123：存在时长耗尽后回收（不再飞出边界即清除）
    this.life -= dt;
    if (this.life <= 0) this.dead = true;
  }
  draw() {
    const F = CONFIG.snowflake.frost;
    // 拖尾：越旧越靠后、越小越淡
    for (const t of this.trail) {
      const k = clamp(t.life / t.max, 0, 1);
      frostCrescentPath(t.x, t.y, this.r * (0.3 + 0.5 * k), this.angle);
      ctx.globalAlpha = 0.4 * k;
      ctx.fillStyle = "#BFE9FF";
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    // 本体新月
    frostCrescentPath(this.x, this.y, this.r, this.angle);
    ctx.shadowColor = "#9FDFFF";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#E8FAFF";
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

// —— 雪花精本体：白色六角雪花（自转），悬停在玩家上方 hoverDist 处 ——
class Snowflake extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "snowflake";
    const B = CONFIG.snowflake;
    this.r = B.radius;
    this.kbResist = B.kbResist;
    this.hp = this.maxHp = Math.ceil(miniBossBaseHp("snowflake", B.hp) * difficulty * waveScale * siegeHpScale); // 血量 × 难度 × 波次成长 × 攻城分区倍率（炼狱固定基础血量，不翻 8 倍）
    this.scoreValue = B.score;
    this.angle = rand(0, TAU);  // 自转角
    this.fireTimer = B.fireInterval;
    // R117 炼狱：血量 ≤75% 后 —— 最大速度翻倍、寒霜波间隔减半、每 3s 降下一排 20 个寒霜波
    this.purgRainT = CONFIG.purgatory.snowflake.rainGap;
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    const B = CONFIG.snowflake;
    const PG = CONFIG.purgatory.snowflake;
    const active = purgatoryRun && this.hp <= this.maxHp * PG.phaseHpFrac; // 炼狱二阶段
    const spdMax = B.maxSpeed * (active ? PG.maxSpeedMult : 1);
    this.angle += B.spin * dt; // 自转
    // 悬停：目标点 = 玩家上方 hoverDist；arrive 行为（接近减速）+ 加速度/速度双封顶
    const dx = player.x - this.x, dy = (player.y - B.hoverDist) - this.y;
    const d = Math.hypot(dx, dy) || 1;
    const desired = spdMax * clamp(d / B.slowRadius, 0, 1); // 期望速度：远处全速、近处线性减速
    let ax = (dx / d * desired - this.vx) * B.steerGain;        // 速度误差 × 增益 = 加速度指令（下限封顶）
    let ay = (dy / d * desired - this.vy) * B.steerGain;
    const al = Math.hypot(ax, ay);
    if (al > B.maxAccel) { ax = ax / al * B.maxAccel; ay = ay / al * B.maxAccel; }
    this.vx += ax * dt;
    this.vy += ay * dt;
    const sp = Math.hypot(this.vx, this.vy);
    if (sp > spdMax) { this.vx = this.vx / sp * spdMax; this.vy = this.vy / sp * spdMax; }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // 周期性朝玩家发射新月型寒霜波
    this.fireTimer -= dt;
    if (this.fireTimer <= 0 && enemyBullets.length < CONFIG.fx.maxEnemyBullets) {
      this.fireTimer = B.fireInterval * (active ? PG.fireIntervalMult : 1);
      const a = Math.atan2(player.y - this.y, player.x - this.x);
      enemyBullets.push(new FrostWave(this.x, this.y, a, this.siegeDmg || 1));
      sfxFrostWave(); // 发射寒霜波音效（snowWave.mp3；死亡迸发的 6 发不重复播放）
    }
    // R117 炼狱二阶段：每隔 rainGap 秒从上方降下一排寒霜波（血量 <40% 时两排，速度 900 + 600）
    if (active) {
      this.purgRainT -= dt;
      if (this.purgRainT <= 0) {
        this.purgRainT += PG.rainGap;
        // 两排共用同一个方向抖动：视觉上平行落下，不会「一排歪到天边」
        const jitter = rand(-1, 1) * PG.rainJitterDeg * Math.PI / 180;
        this.purgRainRow(PG.rainSpeed, PG, jitter);
        if (this.hp <= this.maxHp * PG.lowHpFrac) this.purgRainRow(PG.rainSpeed2, PG, jitter);
      }
    }
  }
  // 降下一排寒霜波：整排方向统一（竖直向下 ± jitter）
  // ★ 横向必须「以玩家为中心」铺开：旧写法以雪花精为中心，雪花精被拉到一侧时整排会完全打不到人
  // ★ 纵向从「玩家上方的画面外」落下：旧写法用雪花精上方 520px，boss 在下半场时整排会从画面中间冒出来
  purgRainRow(speed, PG, jitter) {
    const n = PG.rainCount, A = CONFIG.arena;
    const rowW = (n - 1) * PG.rainSpacing;
    // 行宽 ≥ 战场宽 → 以战场中心铺满；否则以玩家为中心并夹在战场内（保证整排都在场里，不会一出生就判死）
    const cx = rowW >= A.width - 160
      ? A.width / 2
      : clamp(player.x, rowW / 2 + 40, A.width - rowW / 2 - 40);
    const topY = Math.max(20, player.y - 620);
    const baseAng = Math.PI / 2 + jitter; // 竖直向下
    if (enemyBullets.length + n > CONFIG.fx.maxEnemyBullets) return; // 余量不足就整排都不降（避免只降半排）
    for (let i = 0; i < n; i++) {
      const x = cx + (i - (n - 1) / 2) * PG.rainSpacing;
      if (x < -30 || x > A.width + 30) continue; // 战场外的不生成（FrostWave 出生即判死）
      const w = new FrostWave(x, topY, baseAng, this.siegeDmg || 1);
      // 覆盖速度（FrostWave 构造器用配置速度，这里按整排要求改写）
      w.vx = Math.cos(baseAng) * speed;
      w.vy = Math.sin(baseAng) * speed;
      w.purgRain = true;
      enemyBullets.push(w);
    }
  }
  die() {
    super.die();
    // 死亡迸发：向 6 个方向各发射 1 发寒霜波
    const B = CONFIG.snowflake;
    for (let i = 0; i < B.deathWaves; i++) {
      enemyBullets.push(new FrostWave(this.x, this.y, i * TAU / B.deathWaves, this.siegeDmg || 1));
    }
  }
  draw() {
    const B = CONFIG.snowflake;
    const white = this.flashTimer > 0;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.strokeStyle = white ? flashWhite() : "#EAF7FF";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.shadowColor = "#BFE9FF";
    ctx.shadowBlur = 10;
    const R = this.r;
    for (let i = 0; i < 6; i++) { // 6 条主臂 + 两档侧枝
      const a = i * Math.PI / 3;
      const ca = Math.cos(a), sa = Math.sin(a);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(ca * R, sa * R);
      for (const t of [0.5, 0.78]) {
        const bx = ca * R * t, by = sa * R * t, bl = R * 0.3;
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a + 0.95) * bl, by + Math.sin(a + 0.95) * bl);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a - 0.95) * bl, by + Math.sin(a - 0.95) * bl);
      }
      ctx.stroke();
    }
    // 中心小六边形（雪花芯）
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 + Math.PI / 6;
      const px = Math.cos(a) * R * 0.2, py = Math.sin(a) * R * 0.2;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
    this.drawHealthBar();
  }
}

// —— PIRANHA 食人鱼（海岛场景专属）：贴图 fish.png（素材本身朝右，故 spriteAngle = 0）——
// 在水中且玩家也在水中 → 进攻：加速度 accel 始终指向玩家「以当前速度行进 leadTime 秒后」的位置（预判追踪），
//                            身体高频小幅度摆动（摆尾）
// 在水中且玩家不在水中 → 巡游：慢速直线前进，前方 probeDist 处是岛就调整方向
// 在岛上 → 陆地摩擦减速 + 保持摆动（挣扎），并把朝向钉在「朝前撞」的方向上
class Piranha extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "piranha";
    const P = CONFIG.piranha;
    this.r = P.radius;
    this.kbResist = P.kbResist;
    this.hp = this.maxHp = Math.ceil(P.hp * difficulty * waveScale * siegeHpScale * purgHpMult()); // 血量 × 难度 × 波次成长 × 攻城分区倍率
    this.scoreValue = P.score;
    const a = rand(0, TAU);
    this.ang = a;                          // 朝向（贴图旋转角）
    this.vx = Math.cos(a) * P.patrolSpeed;
    this.vy = Math.sin(a) * P.patrolSpeed;
    this.wigT = rand(0, TAU);              // 摆尾相位
    this.wiggle = 0;                       // 当前摆尾角偏移（绘制用）
    this.patrolT = 0;                      // 连续处于「水中巡游」状态的时长 (s)
    this.turnSign = 0;                     // 避岛转向方向（±1，选定后保持到避开为止 → 缓缓转向不抖）
    this.avoidT = 0;                       // 避岛已累积的转角 (rad)
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    const P = CONFIG.piranha;
    const onLand = islandOnLand(this.x, this.y);
    const hunting = !playerDead && !onLand && islandWaterAt(player.x, player.y);
    let ax = 0, ay = 0;
    if (onLand) {
      // 落在岛上：陆地摩擦（速度自然衰减），不再主动加速
      this.patrolT = 0;
      const keep = Math.pow(P.landFriction, dt * 60);
      this.vx *= keep; this.vy *= keep;
    } else if (hunting) {
      // 进攻：预判追踪（目标 = 玩家以当前速度行进 leadTime 秒后的位置）
      this.patrolT = 0;
      const tx = player.x + player.vx * P.leadTime;
      const ty = player.y + player.vy * P.leadTime;
      const dx = tx - this.x, dy = ty - this.y;
      const len = Math.hypot(dx, dy) || 1;
      ax = dx / len * P.accel;
      ay = dy / len * P.accel;
    } else {
      // 水中巡游：不追玩家、只保持慢速直线缓行；连续巡游 patrolLife 秒后自行消失（不发击杀奖励）
      this.patrolT += dt;
      if (this.patrolT >= P.patrolLife) { this.despawn(); return; }
      // 前方 probeDist 处是岛 → 主动避开：朝「更远离岛心」的一侧缓缓转向
      //（转角随 time 累积 → 不会一帧掉头；避开后转向状态归零）
      const sp = Math.hypot(this.vx, this.vy) || 1;
      const px = this.x + this.vx / sp * P.probeDist, py = this.y + this.vy / sp * P.probeDist;
      const head = Math.atan2(this.vy, this.vx);
      let want = head;
      const ahead = islandAt(px, py);
      if (ahead) {
        const awayAng = Math.atan2(this.y - ahead.y, this.x - ahead.x); // 岛心 → 自己 = 远离岛心的方向
        if (!this.turnSign) {
          let dAng = awayAng - head;
          while (dAng > Math.PI) dAng -= TAU;
          while (dAng < -Math.PI) dAng += TAU;
          this.turnSign = dAng >= 0 ? 1 : -1;   // 往「更远离岛心」的那一侧转
        }
        this.avoidT = Math.min(P.avoidTurnMax, this.avoidT + P.avoidTurnRate * dt);
        want = head + this.turnSign * this.avoidT;
      } else {
        this.turnSign = 0; this.avoidT = 0;
      }
      ax = (Math.cos(want) * P.patrolSpeed - this.vx) * P.patrolSteer;
      ay = (Math.sin(want) * P.patrolSpeed - this.vy) * P.patrolSteer;
    }
    // 麻痹电场 / 寒冰屏障减速（水体阻尼对食人鱼无效，见 slowMultOf）
    const m = slowMultOf(this.x, this.y, this);
    this.vx += ax * m * dt;
    this.vy += ay * m * dt;
    const cap = P.maxSpeed * m * (purgatoryRun ? CONFIG.purgatory.piranha.speedMult : 1); // R117：炼狱移速 +50%
    const sp2 = Math.hypot(this.vx, this.vy);
    if (sp2 > cap) { this.vx = this.vx / sp2 * cap; this.vy = this.vy / sp2 * cap; }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // 朝向跟随速度方向；摆尾：进攻（高频）与岛上挣扎（低频）才有 —— 水中巡游不摆尾
    const spd = Math.hypot(this.vx, this.vy);
    if (spd > 4) this.ang = Math.atan2(this.vy, this.vx);
    const wiggleHz = hunting ? P.huntWiggleHz : (onLand ? P.idleWiggleHz : 0);
    if (wiggleHz > 0) {
      this.wigT += TAU * wiggleHz * dt;
      this.wiggle = Math.sin(this.wigT) * P.wiggleAmp;
    } else {
      this.wiggle = 0;
    }
    // 兜底：别游出战场太远（边缘钳制）
    this.x = clamp(this.x, this.r, CONFIG.arena.width - this.r);
    this.y = clamp(this.y, this.r, CONFIG.arena.height - this.r);
  }
  // 自行刷没：只从场上抹掉（不计击杀、不给分、不爆粒子），与「被打死」区分开
  despawn() {
    this.dead = true;
    markEnemyGridDirty();
  }
  // R117 炼狱：死亡射出「深渊水弹」——半径 10 / 速度 400 / 伤害 25（基础值）× 炼狱伤害倍率，在水中可追踪玩家，否则直线
  die() {
    if (purgatoryRun) this.spawnAbyssBolt();
    super.die();
  }
  spawnAbyssBolt() {
    const A = CONFIG.purgatory.piranha.abyss;
    let dx = 1, dy = 0;
    const spd = Math.hypot(this.vx, this.vy);
    if (spd > 1) { dx = this.vx / spd; dy = this.vy / spd; }   // 沿鱼的当前朝向射出
    else { const a = rand(0, TAU); dx = Math.cos(a); dy = Math.sin(a); }
    // R137：伤害照常吃炼狱伤害倍率（purgDmgMult，通常 ×3）——之前漏乘，导致高护甲下只剩 1 点
    const dmg = Math.round(A.damage * purgDmgMult());
    const b = new EnemyBullet(this.x, this.y, dx, dy, A.speed, dmg, A.color, 0, A.radius);
    // 长拖尾（视觉）：每 trailStep 秒记一点，共 trailLen 点
    b.trail = { step: A.trailStep, max: A.trailLen, pts: [], acc: 0 };
    // 追踪条件每帧现算（见 EnemyBullet.update）：弹体或玩家任一在水里就追踪，飞到陆地上则走直线。
    // 旧写法只在生成瞬间按玩家位置判一次 → 玩家踩着岛边打鱼、或子弹还在水面上空时都不追踪。
    if (A.homing) b.abyssWaterHoming = true;
    enemyBullets.push(b);
  }
  draw() {
    const P = CONFIG.piranha;
    const white = this.flashTimer > 0;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.ang + P.spriteAngle + this.wiggle);
    // 受击白闪：画「贴图自身染白」的版本（整条鱼变白），素材未就绪才退回椭圆兜底
    const size = this.r * P.imgScale;
    const ok = white ? drawImageFlash(IMG.fish, 0, 0, size) : drawImageFit(IMG.fish, 0, 0, size);
    if (!ok) {
      ctx.fillStyle = white ? flashWhite() : "#3E6FA8";
      ctx.beginPath(); ctx.ellipse(0, 0, this.r * 1.3, this.r * 0.72, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();
    this.drawHealthBar();
  }
}

/* ============================================================
 * 风暴战士：深蓝闪烁球，加速冲向玩家；死亡 1s 后在原地
 * 落下一道四分支闪电（经典玩法 18 波起加入刷怪池）
 * ============================================================ */

// 点到线段的最短距离（闪电轨迹 × 玩家判定用）
function distToSeg(px, py, x0, y0, x1, y1) {
  const dx = x1 - x0, dy = y1 - y0;
  const l2 = dx * dx + dy * dy;
  const t = l2 === 0 ? 0 : clamp(((px - x0) * dx + (py - y0) * dy) / l2, 0, 1);
  return Math.hypot(px - (x0 + dx * t), py - (y0 + dy * t));
}

// 风暴战士落雷推进：倒计时归零 → 从死亡位置朝记录的玩家位置生成一道闪电（收尾期间也复用）
// 倒计时期间（= strikeDelay 1s）从死亡位置持续喷发粒子，预警「雷电将从此处发射」
function updateStormStrikes(dt) {
  const S = CONFIG.storm;
  for (const s of stormStrikes) {
    s.timer -= dt;
    if (s.timer > 0) {
      s.emitTimer = (s.emitTimer || 0) - dt;
      while (s.emitTimer <= 0) {
        s.emitTimer += S.strikeEmitInterval;
        const a = rand(0, TAU), es = rand(S.strikeEmitSpeedMin, S.strikeEmitSpeedMax);
        particles.push(new Particle(s.x, s.y, Math.cos(a) * es, Math.sin(a) * es,
          S.strikeEmitLife, S.strikeEmitColor, S.strikeEmitRadius));
      }
    }
  }
  for (let i = stormStrikes.length - 1; i >= 0; i--) {
    if (stormStrikes[i].timer <= 0) {
      const s = stormStrikes[i];
      sfxStormStrike(); // 落雷放电音效（lightening.mp3）
      lightningBolts.push(new LightningBolt(s.x, s.y, s.tx, s.ty));
      stormStrikes.splice(i, 1);
    }
  }
}

// —— 四分支闪电：白色推进头（半径逐段变小）以 4000px/s 前进，身后留下等宽同色轨迹；
//      每帧方向随机偏转 ±jitter；走完本段距离后分裂成左右各 ±splitDeg 的两个子头；
//      末段走完后消失，全部轨迹残留 trailLife 且可伤害玩家 ——
// —— 闪电绘制（风暴战士亡语落雷与「雷霆万钧」共用同一套渲染，保证两个特效长得一样）——
// segs: 轨迹段 { x0, y0, x1, y1, r, life, bid }；heads: 推进头 { x, y, gen, ... }
// ① 辉光层按「分支 + 半径」把相邻轨迹段连成折线一次画完（lineJoin=round）：
//    逐段描边在转折处会留下楔形缺口，圆帽又会在接缝叠加出亮珠 —— 折线一次画完两个都避开。
function drawBoltFx(segs, heads, cfg) {
  const kLife = (s) => clamp(s.life / cfg.trailLife, 0, 1);
  // 圆帽 + 圆连接：首末端与每个拐角都圆润（旧的平帽在首末两端露出矩形棱角，干硬）
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  // 按分支分组（分裂后的每条支路一笔画完；同一条 stroke 内部的重叠不会叠加亮度）
  const runs = new Map();
  for (const s of segs) {
    if (!runs.has(s.bid)) runs.set(s.bid, []);
    runs.get(s.bid).push(s);
  }
  // ①② 辉光层（加法混合）：外辉光（宽而淡）+ 内辉光（中宽更亮的「等离子体」感）
  ctx.globalCompositeOperation = "lighter";
  ctx.strokeStyle = cfg.glowColor;
  for (const list of runs.values()) {
    ctx.globalAlpha = cfg.glowAlpha * kLife(list[0]);
    ctx.lineWidth = list[0].r * 2 * cfg.glowWidthMult;
    ctx.beginPath();
    ctx.moveTo(list[0].x0, list[0].y0);
    for (let i = 1; i < list.length; i++) ctx.lineTo(list[i].x0, list[i].y0);
    ctx.lineTo(list[list.length - 1].x1, list[list.length - 1].y1);
    ctx.stroke();
    ctx.globalAlpha = Math.min(1, cfg.glowAlpha * 2.1) * kLife(list[0]);
    ctx.lineWidth = list[0].r * 2 * cfg.glowWidthMult * 0.42;
    ctx.stroke();
  }
  // ③ 白热内芯：同样按分支一笔画完（圆帽圆连接 → 首末圆润；单次 stroke 无接缝亮珠）
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = "#FFFFFF";
  for (const list of runs.values()) {
    ctx.globalAlpha = kLife(list[0]);
    ctx.lineWidth = list[0].r * 1.2;
    ctx.beginPath();
    ctx.moveTo(list[0].x0, list[0].y0);
    for (let i = 1; i < list.length; i++) ctx.lineTo(list[i].x0, list[i].y0);
    ctx.lineTo(list[list.length - 1].x1, list[list.length - 1].y1);
    ctx.stroke();
  }
  // ④ 推进头：贴图光晕（青白）+ 亮核（替代 shadowBlur，更便宜也更亮）
  for (const h of heads) {
    drawGlowSprite(BOLT_GLOW_HUE, h.x, h.y, cfg.headGlowSize, 0.9);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(h.x, h.y, cfg.gens[h.gen].r, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.lineJoin = "miter";
}

class LightningBolt {
  constructor(x, y, tx, ty) {
    const C = CONFIG.storm.bolt;
    this.segs = [];  // 轨迹段 { x0, y0, x1, y1, r, life, bid }
    this.heads = [{ x, y, angle: Math.atan2(ty - y, tx - x), gen: 0, left: C.gens[0].dist, bid: 0 }];
    this.done = false; // 整道闪电是否已生成完毕（完毕后轨迹统一开始残留倒计时）
  }
  update(dt) {
    const C = CONFIG.storm.bolt;
    const step = C.speed * dt;
    const next = [];
    for (const h of this.heads) {
      const g = C.gens[h.gen];
      const move = Math.min(step, h.left);
      const x1 = h.x + Math.cos(h.angle) * move, y1 = h.y + Math.sin(h.angle) * move;
      this.segs.push({ x0: h.x, y0: h.y, x1, y1, r: g.r, life: Infinity, bid: h.bid }); // 生成期不倒计时（统一消失）
      h.x = x1; h.y = y1; h.left -= move;
      h.angle += rand(-C.jitterDeg, C.jitterDeg) * Math.PI / 180; // 每帧随机偏转
      if (h.left <= 0) {
        // 本段走完：分裂（末段不分裂，直接消失）
        if (h.gen + 1 < C.gens.length) {
          for (const s of [-1, 1]) {
            next.push({ x: h.x, y: h.y, angle: h.angle + s * C.splitDeg * Math.PI / 180,
              gen: h.gen + 1, left: C.gens[h.gen + 1].dist, bid: h.bid * 2 + (s < 0 ? 0 : 1) });
          }
        }
      } else {
        next.push(h);
      }
    }
    this.heads = next;
    // 整道闪电生成完毕 → 全部轨迹统一开始残留倒计时（先画出的部分不再提前消失）
    if (this.heads.length === 0 && !this.done) {
      this.done = true;
      for (const s of this.segs) s.life = C.trailLife;
    }
    for (const s of this.segs) if (s.life !== Infinity) s.life -= dt;
    while (this.segs.length && this.segs[0].life <= 0) this.segs.shift();
  }
  get dead() { return this.heads.length === 0 && this.segs.length === 0; }
  // 轨迹 × 玩家：任意一段贴近玩家即造成轨迹伤害（无敌帧防重复），并附着「带电」buff
  hitPlayer() {
    const C = CONFIG.storm.bolt;
    for (const s of this.segs) {
      if (distToSeg(player.x, player.y, s.x0, s.y0, s.x1, s.y1) < s.r + CONFIG.player.coreRadius) {
        chargedTimer = CONFIG.buffs.charged.duration; // 带电：3s（-3HP/s + 粒子）
        const dealt = player.takeDamage(C.damage, false, { x: s.x0 - s.x1, y: s.y0 - s.y1 });
        if (dealt > 0) {
          pushPlayerHurtText(player.x, player.y - 34, dealt);
          return true;
        }
      }
    }
    return false;
  }
  draw() {
    drawBoltFx(this.segs, this.heads, CONFIG.storm.bolt);
  }
}

// —— 风暴战士本体 ——
class StormWarrior extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "storm";
    const B = CONFIG.storm;
    this.r = B.radius;
    this.kbResist = B.kbResist;
    this.hp = this.maxHp = Math.ceil(B.hp * difficulty * waveScale * siegeHpScale * purgHpMult()); // 血量 × 难度 × 波次成长 × 攻城分区倍率
    this.scoreValue = B.score;
    this.flicker = rand(0, TAU);  // 闪烁相位
    this.emitTimer = 0;           // 天蓝色粒子散发计时
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    const B = CONFIG.storm;
    // 初速 0、加速度恒指向玩家、速度封顶；阻尼让它收敛到稳态速度（不会一路飙车到上限）
    // damping = 每秒保留下来的速度比例（0.25 = 每秒衰减到 1/4），
    // 稳态速度 v* = accel·dt·k/(1-k)（k = damping^dt）≈ accel/(-ln damping) = 750/1.386 ≈ 538px/s
    const dx = player.x - this.x, dy = player.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    this.vx += dx / d * B.accel * dt;
    this.vy += dy / d * B.accel * dt;
    const damp = Math.pow(B.damping, dt); // 帧率无关：按时间连续衰减
    this.vx *= damp;
    this.vy *= damp;
    const sp = Math.hypot(this.vx, this.vy);
    if (sp > B.maxSpeed) { this.vx = this.vx / sp * B.maxSpeed; this.vy = this.vy / sp * B.maxSpeed; }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // 不断散发天蓝色粒子
    this.emitTimer -= dt;
    if (this.emitTimer <= 0) {
      this.emitTimer = B.emitInterval;
      const a = rand(0, TAU), es = rand(20, 90);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * es, Math.sin(a) * es, 0.5, "#7FDFFF", 2.5));
    }
  }
  die() {
    super.die();
    // 死亡：立刻记录玩家位置，1s 后从死亡位置朝该点落雷
    stormStrikes.push({ x: this.x, y: this.y, tx: player.x, ty: player.y, timer: CONFIG.storm.strikeDelay });
  }
  draw() {
    const B = CONFIG.storm;
    const white = this.flashTimer > 0;
    const flick = 0.55 + 0.45 * Math.sin(globalTime * 12 + this.flicker); // 闪烁系数
    ctx.save();
    ctx.shadowColor = "#2A6BD8";
    ctx.shadowBlur = 16;
    ctx.fillStyle = white ? flashWhite() : `rgba(22, 44, 128, ${0.45 + 0.55 * flick})`;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, TAU);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = white ? flashWhite() : `rgba(130, 190, 255, ${0.35 + 0.65 * flick})`;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    this.drawHealthBar();
  }
}

// —— PHANTOM 幻灵（暗夜鬼行专属）：蛰伏在黑暗中的深灰圆 + 发光红眼 ——
// 生成时静止在远处且不可受击（蛰伏）；玩家靠近 wakeDist 才惊醒并追击（风暴战士同款行为）；
// 生成后 idleLife 秒内未被惊醒则自行消散（不算击杀、不得分）。生命 / 伤害 / 得分均不随难度与波次成长。
class Phantom extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "phantom";
    const P = CONFIG.night.phantom;
    this.r = P.radius;
    this.kbResist = P.kbResist;
    this.hp = this.maxHp = P.hp;
    this.scoreValue = P.score;
    this.awake = false;               // 蛰伏：静止 + 不可受击 + 不可锁定
    this.idleTimer = P.idleLife;      // 蛰伏剩余时间
    this.trail = [];                  // 红眼拖尾采样点（黑暗中可见）
    this.trailTimer = 0;
    this._eyes = [{ x: 0, y: 0 }, { x: 0, y: 0 }];
  }
  // 蛰伏期返回空命中点列表 → 不可受击 + 不可被追踪单位锁定（同时不进判定网格）
  hitPoints() {
    if (!this.awake) return [];
    return super.hitPoints();
  }
  // 双眼位置：始终正立（相对身体中心左右对称的水平一双，不随玩家方向旋转）
  // —— 否则玩家在侧方时双眼会跟着转向，看起来像「歪头/趴着」，正下方还会被误认成一张嘴
  eyePositions() {
    const off = this.r * 0.34, up = this.r * 0.2;
    for (let i = 0; i < 2; i++) {
      const e = this._eyes[i];
      e.x = this.x + (i === 0 ? -off : off);
      e.y = this.y - up;
    }
    return this._eyes;
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    const P = CONFIG.night.phantom;
    if (!this.awake) {
      // 蛰伏：静止不动。既无拖尾也不采样（拖尾是「移动留下的痕迹」，静止时不该出现红点）
      this.trail.length = 0;
      this.idleTimer -= dt;
      if (this.idleTimer <= 0) { // 超时自消：不走 die()（不计击杀 / 不得分 / 不出粒子）
        this.dead = true;
        markEnemyGridDirty();
        return;
      }
      if (dist(this.x, this.y, player.x, player.y) < P.wakeDist) this.awake = true;
      return;
    }
    // 红眼拖尾采样（惊醒后才有）
    this.trailTimer -= dt;
    if (this.trailTimer <= 0) {
      this.trailTimer = P.trailStep;
      this.trail.push({ x: this.x, y: this.y });
      if (this.trail.length > P.trailLen) this.trail.shift();
    }
    // 惊醒后：风暴战士同款追击（加速度指向玩家 + 帧率无关阻尼收敛 + 限速）
    const S = CONFIG.storm;
    const dx = player.x - this.x, dy = player.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    const m = slowMultOf(this.x, this.y, this);
    this.vx += dx / d * S.accel * m * dt;
    this.vy += dy / d * S.accel * m * dt;
    const damp = Math.pow(S.damping, dt);
    this.vx *= damp;
    this.vy *= damp;
    const sp = Math.hypot(this.vx, this.vy);
    if (sp > S.maxSpeed) { this.vx = this.vx / sp * S.maxSpeed; this.vy = this.vy / sp * S.maxSpeed; }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }
  draw() {
    const P = CONFIG.night.phantom;
    const white = this.flashTimer > 0;
    ctx.fillStyle = white ? flashWhite() : P.bodyColor;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, TAU);
    ctx.fill();
    this.drawEyes(); // 红眼：光照半径内正常可见
    this.drawHealthBar();
  }
  drawEyes() {
    const P = CONFIG.night.phantom;
    ctx.save();
    ctx.shadowColor = P.eyeGlow;
    ctx.shadowBlur = 10;
    ctx.fillStyle = P.eyeGlow;
    for (const e of this.eyePositions()) {
      ctx.beginPath();
      ctx.arc(e.x, e.y, 3, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
  // 夜视层（画在黑暗遮罩之上）：红眼拖尾 + 红眼本体，黑暗中也可见
  nightVisionDraw() {
    for (let i = 0; i < this.trail.length; i++) {
      const t = this.trail[i];
      const a = (i + 1) / this.trail.length * 0.5;
      ctx.fillStyle = "rgba(255,42,42," + a.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(t.x, t.y, 2, 0, TAU);
      ctx.fill();
    }
    this.drawEyes();
  }
  // 死亡静默：幻灵是「自爆」而不是被杀，不播通用击杀音效
  deathSfx() {}
  die() {
    super.die();
    const P = CONFIG.night.phantom;
    // 死亡自爆：半径内对玩家造成固定伤害（不随难度 / 波次成长，与接触伤害同源逻辑）
    if (dist(this.x, this.y, player.x, player.y) <= P.deathBlastRadius) {
      const dealt = player.takeDamage(P.deathBlastDamage, false, { x: this.x - player.x, y: this.y - player.y });
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
    }
    addShake(CONFIG.fx.shakeOnHeavyKill, CONFIG.fx.shakeTimeOnHeavyKill);
    // 冲击环（纯视觉）：半径与伤害范围一致，方便玩家判断爆炸边缘
    blastRings.push({ x: this.x, y: this.y, t: 0, life: P.deathBlastLife, r: P.deathBlastRadius, color: P.eyeGlow });
  }
}

// —— 终极 boss「暗魇」数值口径（R125）——
// 只吃难度加成：不吃炼狱 8 倍血量、不吃波数成长（对比普通敌怪：血量 × difficulty × waveScale × 8）
function anmianMaxHp() { return Math.max(1, Math.round(CONFIG.night.anmian.hp * difficulty)); }
function anmianDamage(base) { return Math.max(1, Math.round(base * difficulty)); }
// 「暗魇」是否已经登场（登场动画 / boss 战期间都要冻结波次与刷怪）
function anmianActive() {
  return !!darkVortex && (darkVortex.phase === "intro" || darkVortex.phase === "boss");
}

// —— 暗魇招式①「虚空弹」：白色弹体 ——
// 出生时定一个「距玩家 50~600px 的随机落点」，用 0.5s 匀减速飞过去 → 引信 0.5s → 150px 内爆炸 85 伤。
// 弹体本身没有伤害（只有爆炸有），带白色拖尾。
// 虚空弹爆炸：大号「鼠标点击涟漪」——双层白环扩散 + 内圈闪光 + 白色碎片（明显、醒目）
class VoidBoomRing {
  constructor(x, y, maxR, dur, delay, width) {
    this.x = x; this.y = y;
    this.maxR = maxR; this.dur = dur;
    this.delay = delay; this.t = 0;
    this.width = width;
    this.dead = false;
  }
  update(dt) {
    if (this.delay > 0) { this.delay -= dt; return; }
    this.t += dt;
    if (this.t >= this.dur) this.dead = true;
  }
  draw() {
    if (this.delay > 0) return;
    const k = clamp(this.t / this.dur, 0, 1);
    const r = this.maxR * (1 - Math.pow(1 - k, 2.4));   // 与 uiRipples 同款缓出
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = (1 - k) * 0.75;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = Math.max(1, this.width * (1 - k));
    ctx.beginPath(); ctx.arc(this.x, this.y, r, 0, TAU); ctx.stroke();
    // 内圈的亮闪白盘（前 30% 快速淡出 → 爆的一瞬有「白闪」感）
    if (k < 0.3) {
      const fk = 1 - k / 0.3;
      ctx.globalAlpha = fk * 0.5;
      const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.maxR * 0.5);
      g.addColorStop(0, "rgba(255,255,255," + (0.85 * fk).toFixed(3) + ")");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.maxR * 0.5, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
}
// R140：地宫巨石轰炸用的橙色爆炸环 —— 快速炸开 + 前段内圈橙色火球梯度 + 白色热芯
class BombRing {
  constructor(x, y, maxR, dur, delay) {
    this.x = x; this.y = y;
    this.maxR = maxR; this.dur = dur;
    this.delay = delay || 0;
    this.t = 0; this.dead = false;
  }
  update(dt) {
    if (this.delay > 0) { this.delay -= dt; return; }
    this.t += dt;
    if (this.t >= this.dur) this.dead = true;
  }
  draw() {
    if (this.delay > 0) return;
    const Gm = CONFIG.golem;
    const k = clamp(this.t / this.dur, 0, 1);
    const r = this.maxR * (1 - Math.pow(1 - k, 2.6));   // 缓出：先猛地炸开，再慢慢收尾
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    // 外圈橙色冲击环
    ctx.globalAlpha = (1 - k) * 0.9;
    ctx.strokeStyle = Gm.bombColor;
    ctx.lineWidth = Math.max(1.5, Gm.bombRingWidth * (1 - k));
    ctx.beginPath(); ctx.arc(this.x, this.y, r, 0, TAU); ctx.stroke();
    // 内圈橙色火球（前 45% 最亮 → 收尾淡出）
    if (k < 0.45) {
      const fk = 1 - k / 0.45;
      ctx.globalAlpha = fk * 0.8;
      const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.maxR * 0.72);
      g.addColorStop(0, "rgba(255,246,222," + (0.95 * fk).toFixed(3) + ")");
      g.addColorStop(0.42, "rgba(255,138,30," + (0.72 * fk).toFixed(3) + ")");
      g.addColorStop(1, "rgba(255,86,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.maxR * 0.72, 0, TAU); ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}
class VoidBolt {
  constructor(x, y) {
    const C = CONFIG.night.anmian.voidShot;
    this.x = x; this.y = y;
    const a = rand(0, TAU), d = rand(C.minDist, C.maxDist);
    const tx = player.x + Math.cos(a) * d;
    const ty = player.y + Math.sin(a) * d;
    const dx = tx - x, dy = ty - y;
    const len = Math.hypot(dx, dy) || 1;
    this.dirX = dx / len; this.dirY = dy / len;
    this.v0 = 2 * len / C.travelTime;        // 匀减速到位：s(τ) = v0·τ − a·τ²/2，τ = travelTime 时正好走完 len
    this.decel = this.v0 / C.travelTime;
    this.t = 0;
    this.r = C.r;
    this.trail = [];
    this.trailT = 0;
    this.stage = "move";                      // move → fuse
    this.fuse = C.fuse;
    this.spin = rand(0, TAU);
    this.dead = false;
  }
  update(dt) {
    const C = CONFIG.night.anmian.voidShot;
    if (this.stage === "move") {
      const prev = Math.min(this.t, C.travelTime);
      this.t += dt;
      const cur = Math.min(this.t, C.travelTime);
      const sAt = (tt) => this.v0 * tt - 0.5 * this.decel * tt * tt;
      const move = sAt(cur) - sAt(prev);
      if (move > 0) { this.x += this.dirX * move; this.y += this.dirY * move; }
      this.trailT -= dt;
      if (this.trailT <= 0) {
        this.trailT = 0.03;
        this.trail.push({ x: this.x, y: this.y });
        while (this.trail.length > C.trailLen) this.trail.shift();
      }
      if (this.t >= C.travelTime) { this.stage = "fuse"; this.fuse = C.fuse; }
    } else {
      this.fuse -= dt;
      this.spin += dt * 7;
      if (this.fuse <= 0) this.explode();
    }
  }
  explode() {
    const C = CONFIG.night.anmian.voidShot;
    const d = dist(player.x, player.y, this.x, this.y);
    if (d <= C.boomR + CONFIG.player.coreRadius) {
      const dealt = player.takeDamage(anmianDamage(C.dmg), false,
        { x: this.x - player.x, y: this.y - player.y });
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
    }
    // 视效：大号点击涟漪（双层白环 + 白闪盘）+ 白色碎片
    rings.push(new VoidBoomRing(this.x, this.y, C.boomR * 1.55, 0.55, 0, 7));
    rings.push(new VoidBoomRing(this.x, this.y, C.boomR * 0.95, 0.45, 0.07, 4.5));
    for (let i = 0; i < 30; i++) {
      const a = rand(0, TAU), sp = rand(120, 560);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp,
        rand(0.25, 0.55), i % 3 ? "#FFFFFF" : "#BFD9FF", rand(2, 5.5)));
    }
    this.dead = true;
  }
  draw() {
    const C = CONFIG.night.anmian.voidShot;
    // 拖尾（越旧越淡越小）
    const n = this.trail.length;
    for (let i = 0; i < n; i++) {
      const p = this.trail[i], k = (i + 1) / n;
      ctx.globalAlpha = 0.16 * k;
      ctx.fillStyle = "#DCE9FF";
      ctx.beginPath();
      ctx.arc(p.x, p.y, this.r * (0.25 + 0.55 * k), 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // 引信阶段：白 → 亮白，越接近爆炸越亮越大
    const charge = this.stage === "fuse" ? clamp(1 - this.fuse / Math.max(0.001, C.fuse), 0, 1) : 0;
    const rr = this.r * (1 + 0.35 * charge);
    ctx.save();
    ctx.shadowColor = "#FFFFFF";
    ctx.shadowBlur = 12 + 10 * charge;
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(this.x, this.y, rr, 0, TAU);
    ctx.fill();
    ctx.shadowBlur = 0;
    // 内圈：淡蓝旋转核心（让弹体不那么呆板）
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = "#9FC4FF";
    ctx.beginPath();
    ctx.arc(this.x, this.y, rr * 0.45, this.spin, this.spin + Math.PI * 1.3);
    ctx.fill();
    ctx.restore();
  }
}

// —— 暗魇招式②「暗影吞噬」：红色石头 ——
// 出生后以 700px/s 被吸向暗魇中心，途中撞到玩家造成 105 伤（每颗只结算一次），抵达中心即被吞噬。
class DevourRock {
  constructor(x, y) {
    const C = CONFIG.night.anmian.devour;
    this.x = x; this.y = y;
    this.r = C.rockR;
    this.spin = rand(0, TAU);
    this.born = 0;            // 出生放大动画 0 → 1
    this.hitDone = false;     // 接触伤害只结算一次
    this.dead = false;
  }
  update(dt) {
    const C = CONFIG.night.anmian.devour;
    this.born = Math.min(1, this.born + dt * 8);
    this.spin += dt * 4.5;
    if (!this.hitDone && dist(player.x, player.y, this.x, this.y) <= this.r + CONFIG.player.coreRadius) {
      const dealt = player.takeDamage(anmianDamage(C.dmg), false,
        { x: this.x - player.x, y: this.y - player.y });
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
      this.hitDone = true;
    }
    const v = darkVortex;
    if (!v) { this.dead = true; return; }
    const dx = v.x - this.x, dy = v.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    const step = C.pullSpeed * dt;
    if (d <= Math.max(v.r * 0.5, step)) { this.absorb(); return; }
    this.x += dx / d * step;
    this.y += dy / d * step;
  }
  absorb() {
    for (let i = 0; i < 8; i++) {
      const a = rand(0, TAU), sp = rand(40, 160);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp,
        rand(0.2, 0.4), i % 2 ? "#FF3B3B" : "#7A0C0C", rand(2, 4)));
    }
    this.dead = true;
  }
  draw() {
    const k = this.born;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.spin);
    ctx.globalAlpha = 0.9;
    // 暗红石头：不规则六边形 + 内亮边
    ctx.shadowColor = "#FF2A2A";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i * TAU / 6;
      const rr = this.r * k * (0.82 + 0.22 * Math.sin(i * 2.7));
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fillStyle = "#5E0A0A";
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "#FF3B3B";
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.restore();
  }
}

// —— 暗魇招式③「暗影射线」：一道竖直光柱（宽 150px，存在 1 秒）——
// 外貌：黑色填充 + 紫色描边荧光，内部大量模糊的紫色 / 白色大粒子快速波浪式涌动
// R127：加了「任意角度 + 自定义粗细」的口子（尾杀斜射的终灭射线复用同一套外貌与涌动粒子）
class AnmianRay {
  constructor(x, opt) {
    const C = CONFIG.night.anmian.ray;
    const o = opt || {};
    this.x = x;
    this.opt = o;
    this.life = (o.life != null) ? o.life : C.life;
    this.maxLife = this.life;
    this.r = ((o.width != null) ? o.width : C.width) / 2;
    this.dlen = Math.hypot(CONFIG.night.arena.width, CONFIG.night.arena.height);
    this.t = 0;
    this.motes = [];          // 内部涌动粒子（纯视效）
    this.dead = false;
  }
  // 生成 / 推进内部涌动粒子：沿射线上行 + 横向正弦「波浪式」摆动
  // R128：数量 / 体积 / 摆幅都随射线粗细等比放大（粗 2000px 的终灭射线要有满屏涌动感）
  moteTarget() {
    const C = CONFIG.night.anmian.ray;
    const perK = (C.moteCountPerKpx != null) ? C.moteCountPerKpx : 0;
    if (!perK) return C.moteCount;
    return Math.max(C.moteCount, Math.round(this.r * 2 / 1000 * perK));
  }
  moteRadiusScale() {
    const C = CONFIG.night.anmian.ray;
    const perK = (C.moteSizePerKpx != null) ? C.moteSizePerKpx : 0;
    return 1 + (perK ? this.r * 2 / 1000 * perK : 0) / Math.max(1, C.moteRMax);
  }
  // R128c：粒子的 y 现在就是「沿射线前进方向的距离 v」（0 = 起点，L = 终点），
  // 因此 m.y += vy * dt 才是「从起点朝终点涌」—— 即由暗魇射向玩家。
  updateMotes(dt) {
    const C = CONFIG.night.anmian.ray;
    const L = this.axisLength();
    const target = this.moteTarget();
    const rs = this.moteRadiusScale();
    const ampK = 1 + ((C.moteAmpPerKpx != null) ? this.r * 2 / 1000 * C.moteAmpPerKpx : 0) / 34;
    while (this.motes.length < target) {
      this.motes.push({
        bx: rand(-this.r * 0.75, this.r * 0.75),           // 相对柱心的横向基准
        y: rand(0, L),
        vy: C.moteSpeed * rand(0.8, 1.3),
        phase: rand(0, TAU),
        amp: rand(10, 34) * ampK,
        waveHz: rand(3.5, 7),
        r: rand(C.moteRMin, C.moteRMax) * rs,
        purple: Math.random() < 0.6
      });
    }
    for (let i = this.motes.length - 1; i >= 0; i--) {
      const m = this.motes[i];
      m.y += m.vy * dt;                                    // 沿前进方向（暗魇 → 玩家）涌动
      m.phase += m.waveHz * dt;
      if (m.y > L + m.r * 3) {
        m.y = -m.r * 3;
        m.bx = rand(-this.r * 0.75, this.r * 0.75);
      }
    }
  }
  // 射线在「自身局部坐标」里的长度：竖直射线覆盖整个战场高度；带角度的射线则覆盖
  // 从起点到战场最远角的距离 —— 这样无论角度怎么偏，光柱都会一直射到视野（画布）之外。
  axisLength() {
    const NA = CONFIG.night.arena;
    const sx = this.ox(), sy = this.oy();
    // 注意用 != null 判：angle === 0（正右方）也是合法角度，不能当「无角度」处理
    if (this.opt.angle != null) return Math.hypot(NA.width + 1800, NA.height + 1800);
    return NA.height + sy;   // 竖直：从 y = -sy 一直到战场底部（= 屏幕外到屏幕外）
  }
  ox() { return (this.opt.dx != null) ? this.opt.dx : this.x; }
  oy() { return (this.opt.dy != null) ? this.opt.dy : 0; }
  // draw / hitsPlayer 共用的「屏幕空间基向量」：[fx, fy, sx, sy]
  //   fwd  = 射线前进方向 = (cos a, sin a)
  //   side = 射线右手方向 = (-sin a, cos a)
  // 两处必须同源 —— 判定几何与画出来的柱体才会永远一致（R128f 重构）
  rayBasis() {
    const a = (this.opt.angle != null) ? this.opt.angle : Math.PI / 2;
    return [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a)];
  }
  // 命中判定：点到线段（射线中心轴）的距离 ≤ 半宽 + 玩家核心半径
  // 恒向（射线固定不动）→ 每帧都可判一次；伤害节流交给玩家的无敌帧，即「持续进行伤害判定」
  // （半径上限取 CONFIG.night.anmian.finisher.rayWidth × 1.5，确保最粗的尾杀射线也能整段判定）
  hitsPlayer() {
    // 与 draw 完全同一套基向量（rayBasis）：fwd = (cos a, sin a)，side = (-sin a, cos a)
    const ex = this.ox(), ey = this.oy();
    const L = this.axisLength();
    const B = this.rayBasis();
    const fx = B[0], fy = B[1], sx = B[2], sy = B[3];
    const px = player.x - ex, py = player.y - ey;
    const proj = px * fx + py * fy;      // 沿射线方向的距离
    if (proj < -this.r || proj > L + this.r) return false;
    const perp = Math.abs(px * sx + py * sy);   // 到中心轴的垂直距离
    return perp <= this.r + CONFIG.player.coreRadius;
  }
  update(dt) {
    const C = CONFIG.night.anmian.ray;
    this.t += dt;
    this.life -= dt;
    if (this.life <= 0) { this.dead = true; return; }
    // R129：死亡收尾期间只推进视效，不再结算伤害（玩家已炸碎，坐标停在漩涡中心）
    if (!playerDead && this.hitsPlayer()) {
      // srcDir 语义（见 takeDamage / blockFrom）=「从玩家指向伤害来源的方向」：
      // 射线来源在前进方向的反侧 → srcDir = -(cos a, sin a)。
      // R128g 修复：之前直接传了前进方向（正负颠倒），举盾朝向来向反而判定不格挡 → 被射线秒杀。
      const a = (this.opt.angle != null) ? this.opt.angle : Math.PI / 2;
      const ux = Math.cos(a), uy = Math.sin(a);
      let nx = -ux, ny = -uy;
      if (this.opt.angle == null) nx = (this.x - player.x) || 1, ny = 0;
      const dm = (this.opt.dmg != null) ? this.opt.dmg : C.dmg;
      const dealt = player.takeDamage(anmianDamage(dm), false, { x: nx, y: ny });
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
      // R129：盾牌扛住时迸射大量反弹粒子（举盾方向正确但没掉血的当帧 = 盾牌生效）
      if (player.shielding && player.blockFrom({ x: nx, y: ny })) this.emitBlockSparks(ux, uy);
    }
    this.updateMotes(dt);
  }
  // R129：盾牌挡住射线时，在盾面（玩家朝向一侧）迸射出大量「被弹开的」粒子。
  // 方向 = 以「射线来向的反向」为轴、±spread 扇形喷出（即朝暗魇那一侧炸开），
  // 速度比射线涌动的粒子更快更散，形成「火花四溅」的格挡反馈。
  emitBlockSparks(ux, uy) {
    const C = CONFIG.night.anmian.ray;
    const n = (C.blockSparks != null) ? C.blockSparks : 14;
    const base = Math.atan2(-uy, -ux);      // 朝来源方向（= 射线来向的反向）
    const pb = CONFIG.player.coreRadius + 14;
    for (let i = 0; i < n; i++) {
      const a = base + rand(-C.blockSparkSpread, C.blockSparkSpread);
      const sp = rand(C.blockSparkSpeedMin, C.blockSparkSpeedMax);
      const d = pb + rand(0, 6);
      particles.push(new Particle(
        player.x + Math.cos(a) * d, player.y + Math.sin(a) * d,
        Math.cos(a) * sp + ux * -140, Math.sin(a) * sp + uy * -140,
        rand(C.blockSparkLifeMin, C.blockSparkLifeMax),
        Math.random() < 0.6 ? "#D6A0FF" : "#FFFFFF",
        rand(C.blockSparkRMin, C.blockSparkRMax)));
    }
    // 盾面位置的紫色小涟漪（挡住的瞬间有个「顶住」的着力点）
    rings.push(new VoidBoomRing(player.x - ux * pb, player.y - uy * pb, 34, 0.22, 0, 4));
  }
  draw() {
    const C = CONFIG.night.anmian.ray;
    const k = clamp(this.life / this.maxLife, 0, 1);
    const grow = clamp(this.t / 0.08, 0, 1);          // 起手 0.08s 迅速拉满宽度
    const half = this.r * grow;
    const flick = 0.82 + 0.18 * Math.sin(this.t * 60);
    // R128c：不再用 ctx.rotate —— 直接用「屏幕空间基向量」把局部 (u, v) 画到屏幕上：
    //   fwd  = 射线前进方向 = (cos a, sin a)
    //   side = 射线右手方向 = (-sin a, cos a)
    //   屏幕点 = O + fwd * v + side * u
    // （之前 rotate 的符号反复搞反，导致整根柱体被镜像、涌动粒子朝反方向流）
    // R128f：基向量收敛到 rayBasis()（与 hitsPlayer 同源，判定与画面永远一致）
    const B = this.rayBasis();
    const fx = B[0], fy = B[1], sx = B[2], sy = B[3];
    const ox = this.ox(), oy = this.oy();
    const L = this.axisLength();
    // 局部 (u, v) → 屏幕坐标
    const P = (u, v) => [ox + fx * v + sx * u, oy + fy * v + sy * u];
    // 一条「沿射线方向、宽 w、从 v0 起长 len」的条带路径
    const band = (cu, v0, w, len) => {
      const p0 = P(cu - w / 2, v0), p1 = P(cu + w / 2, v0), p2 = P(cu + w / 2, v0 + len), p3 = P(cu - w / 2, v0 + len);
      ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.closePath();
    };
    ctx.save();
    ctx.globalAlpha = Math.min(1, k * 2);
    // R131：取消「玩家身后遮挡」—— 射线永远整根绘制（黑色柱体 + 两侧紫色泛光），
    //   不再按玩家位置切段 / 挖月牙（那条路子的绘制方向反复出错，收益也低）
    // ① 黑色填充柱体
    ctx.beginPath();
    band(0, 0, half * 2, L);
    ctx.fillStyle = "#000000";
    ctx.fill();
    // ② 两侧紫色泛光（从柱体外边界向外渐隐）
    for (const sgn of [-1, 1]) {
      const edgeU = sgn * half;
      const outU = edgeU + sgn * half * 0.9;
      const gx = ox + sx * edgeU, gy = oy + sy * edgeU;
      const gx2 = ox + sx * outU, gy2 = oy + sy * outU;
      const g = ctx.createLinearGradient(gx, gy, gx2, gy2);
      g.addColorStop(0, "rgba(170,80,255," + (0.5 * flick).toFixed(3) + ")");
      g.addColorStop(1, "rgba(120,40,220,0)");
      ctx.beginPath();
      band(edgeU + sgn * half * 0.45, 0, half * 0.9, L);
      ctx.fillStyle = g;
      ctx.fill();
    }
    // ③ 两侧亮紫边线（柱体外边界，全程不断）
    ctx.shadowColor = "#B46CFF";
    ctx.shadowBlur = 18;
    ctx.strokeStyle = "rgba(190,120,255," + (0.9 * flick).toFixed(3) + ")";
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (const sgn of [-1, 1]) {
      const p0 = P(sgn * half, 0), p1 = P(sgn * half, L);
      ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
    // ⑤ 内部大量模糊的紫 / 白大粒子，沿射线方向快速涌动（R128：更密、更大、更亮、更快）
    const baseA = (C.moteAlpha != null) ? C.moteAlpha : 0.62;
    const moteAlphaK = Math.min(1, k * 2);
    for (const m of this.motes) {
      const mu = m.bx + Math.sin(m.phase * Math.PI * 2) * m.amp;
      if (mu < -half + m.r || mu > half - m.r) continue;
      if (m.y < 0 || m.y > L) continue;
      const mp = P(mu, m.y);
      ctx.shadowColor = m.purple ? "#B46CFF" : "#FFFFFF";
      ctx.shadowBlur = m.r * 3.0;                       // 模糊发光感
      ctx.globalAlpha = (m.purple ? baseA : baseA * 0.82) * moteAlphaK * (0.72 + 0.28 * Math.sin(m.phase * 3));
      ctx.fillStyle = m.purple ? "#C080FF" : "#FFFFFF";
      ctx.beginPath(); ctx.arc(mp[0], mp[1], m.r, 0, TAU); ctx.fill();
    }
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    ctx.restore();
  }
}

// 招式②：在「暗魇 ↔ 玩家」延长线的「远离玩家」一侧撒一颗红色石头（沿线跨度 + 横向几百像素随机浮动）
// 石头以 700px/s 被吸向暗魇 → 途中必然扫过玩家附近，才有「砸向玩家」的压迫感
function spawnDevourRock(v) {
  const C = CONFIG.night.anmian.devour, NA = CONFIG.night.arena;
  const dx = v.x - player.x, dy = v.y - player.y;
  const d = Math.hypot(dx, dy) || 1;
  const ux = dx / d, uy = dy / d;               // 玩家 → 暗魇 方向
  const along = rand(C.spawnGap * 0.5, C.spawnGap * 1.5);   // 远离玩家一侧铺开
  const side = rand(-C.jitter, C.jitter);
  devourRocks.push(new DevourRock(
    clamp(player.x - ux * along - uy * side, 50, NA.width - 50),
    clamp(player.y - uy * along + ux * side, 50, NA.height - 50)));
}
// 招式④：玩家上下左右各 1500px 处生成 1 只「直接苏醒」的幻灵
function spawnAnmianRitual() {
  const R = CONFIG.night.anmian.ritual, NA = CONFIG.night.arena;
  const pts = [
    { x: player.x, y: player.y - R.dist },
    { x: player.x, y: player.y + R.dist },
    { x: player.x - R.dist, y: player.y },
    { x: player.x + R.dist, y: player.y }
  ];
  for (const p of pts) {
    const ph = new Phantom(clamp(p.x, 60, NA.width - 60), clamp(p.y, 60, NA.height - 60));
    ph.awake = true;   // 直接苏醒（不必等玩家靠近）
    enemies.push(ph);
  }
  markEnemyGridDirty();
  sfxDarknessRoar();
}

// —— 「暗魇」被击败：立刻写入存档 → 进入「征戮 · 光明」战场收尾演出（R131 取消关窗/弹窗） ——
function anmianDefeat() {
  try { localStorage.setItem(ANMIAN_KEY, "1"); } catch (e) { /* 隐私模式忽略 */ }
  playSfx("finalWin");     // R133：击败暗魇的胜利音（素材：assets/audio/finalWin.mp3）
  // R129：成就「光明」——击败暗魇（走 achData.bosses，与 achSyncRun 的追溯刷新同一条路）
  try {
    if (!achData.bosses) achData.bosses = {};
    if (!achData.bosses.anmian) { achData.bosses.anmian = true; saveAch(); }
    checkAchievements();     // 「光明」：达标立刻弹解锁卡
  } catch (e) { /* 忽略 */ }
  // R131：不再关窗口 / 弹「错误」框 —— 改成战场上的「征戮 · 光明」收尾演出
  anmianEndT = 0;
  anmianHintOn = false;
  anmianEndRain.length = 0;
  anmianEndRainAcc = 0;
  anmianEndDone = false;
  state = STATE.ANMIAN_END;
  stopNightHorrorSfx();     // R132：收尾演出是「光明」——正在播的恐怖氛围音立刻掐断（之后也不会再触发）
  mouse.left = false;
  for (const k in keys) keys[k] = false;   // keys 是 const 对象：原地清空，不能整体赋值
  cineCam = null;
  camFx = null;
  player.invincible = 999;   // 收尾期间玩家本体不再掉血/闪烁
  // 停止刷怪：清掉场上残留的敌怪 / 弹幕 / 招式实体（玩家本体留在场上）
  enemies.length = 0;
  enemyBullets.length = 0;
  spawnQueue.length = 0;
  voidBolts.length = 0;
  devourRocks.length = 0;
  anmianRays.length = 0;
  interWaveTimer = 0;
  markEnemyGridDirty();
  return true;
}
function anmianDefeated() {
  try { return localStorage.getItem(ANMIAN_KEY) === "1"; } catch (e) { return false; }
}

/* ============================================================
 * R131：暗魇败亡后的「征戮 · 光明」收尾
 *   ① 尾杀那层泛白渐渐隐去
 *   ② 屏幕上方浮现四个金黄大字「征 戮 · 光 明」
 *   ③ 大字浮现后开始 30s 奖励雨：前 10s 渐大 / 10~20s 最大 / 后 10s 渐小
 *      峰值 60 个/秒：金点 90% / 白晶标 6% / 蓝 3% / 紫 0.8% / 红 0.2%
 *   ④ 雨的最后 3s 屏幕再次泛白 → 结束后直接回首页
 * R132：③ 的奖励不再是屏幕空间动画 —— 它们是战场上的真实实体：
 *      从空中落到地面（h 递减 → 落地），玩家走上去（pickupRadius 内）才会被捡走；
 *      落地后 groundLife 秒内没捡则消失。玩家在演出期间可以自由走动（武器/受击已停）。
 * ============================================================ */
const ANMIAN_RAIN_KINDS = [
  { id: "gold",   p: 0.90,  color: "#FFD34D" },
  { id: "white",  p: 0.06,  color: "#F2F2F2" },
  { id: "blue",   p: 0.03,  color: "#5AC8FF" },
  { id: "purple", p: 0.008, color: "#C77DFF" },
  { id: "red",    p: 0.002, color: "#FF4D4D" }
];
function anmianRainPickKind() {
  let r = Math.random();
  for (const k of ANMIAN_RAIN_KINDS) { if (r < k.p) return k; r -= k.p; }
  return ANMIAN_RAIN_KINDS[0];
}
// 时间轴（s）：大字浮现完 = 开始下雨
function anmianEndTimeline() {
  const E = CONFIG.night.anmian.ending;
  const rainStart = E.titleDelay + E.titleFade;
  return { rainStart: rainStart, rainEnd: rainStart + E.rainDuration, total: rainStart + E.rainDuration };
}
// 生成一颗奖励：落点在玩家周围一圈（战场内），出场高度在头顶上方
function anmianEndSpawnDrop() {
  const E = CONFIG.night.anmian.ending;
  const A = CONFIG.night.arena;
  const kind = anmianRainPickKind();
  for (let t = 0; t < 14; t++) {
    const a = rand(0, TAU), d = rand(E.rainSpawnMin, E.rainSpawnMax);
    const x = player.x + Math.cos(a) * d;
    const y = player.y + Math.sin(a) * d;
    if (x < 40 || x > A.width - 40 || y < 40 || y > A.height - 40) continue; // 采样出战场就重选
    anmianEndRain.push({
      x: x, y: y,
      h: rand(E.rainHeightMin, E.rainHeightMax),      // 离地高度（视觉 + 落地判定）
      vh: rand(E.rainFallSpeedMin, E.rainFallSpeedMax),
      rot: rand(0, TAU), spin: rand(-4, 4),
      kind: kind, landed: false, onGround: 0, dead: false
    });
    return;
  }
}
// 捡走（金点 1 个 / 晶标 1 个）
function anmianEndCollect(d) {
  if (d.kind.id === "gold") { walletAddGold(1); sfxCoinPick(); }
  else { walletAddCrystal(d.kind.id, 1); sfxCrystalPick(); }
  d.dead = true;
}
function updateAnmianEnding(dt) {
  const E = CONFIG.night.anmian.ending;
  const T = anmianEndTimeline();
  // R132：暗魇已消失，战场上只剩玩家 → 演出期间放开走位，玩家自己跑去捡奖励雨
  //       （键盘表照常记录；mouse.left 在 ANMIAN_END 被锁死 → 不会开火）
  player.update(dt);
  anmianEndT += dt;
  // ① 按速率生成奖励雨
  if (anmianEndT >= T.rainStart && anmianEndT < T.rainEnd) {
    const rt = anmianEndT - T.rainStart;
    const k = rt < E.rainRampUp
      ? rt / E.rainRampUp
      : (rt > E.rainDuration - E.rainRampDown ? Math.max(0, (E.rainDuration - rt) / E.rainRampDown) : 1);
    anmianEndRainAcc += E.rainMaxRate * k * dt;
    let guard = 0;
    while (anmianEndRainAcc >= 1 && guard++ < 400) { anmianEndRainAcc -= 1; anmianEndSpawnDrop(); }
  }
  // ② 下落 → 落地 → 玩家走过去捡（落地后 groundLife 秒没捡就消失）
  for (const d of anmianEndRain) {
    if (!d.landed) {
      d.h -= d.vh * dt;
      d.rot += d.spin * dt;
      if (d.h <= 0) { d.h = 0; d.landed = true; d.onGround = 0; }
      continue;
    }
    d.onGround += dt;
    if (d.onGround >= E.groundLife) { d.dead = true; continue; }
    if (dist(d.x, d.y, player.x, player.y) <= E.pickupRadius) anmianEndCollect(d);
  }
  for (let i = anmianEndRain.length - 1; i >= 0; i--) if (anmianEndRain[i].dead) anmianEndRain.splice(i, 1);
  // ③ 收尾：回到首页
  if (!anmianEndDone && anmianEndT >= T.total) {
    anmianEndDone = true;
    anmianEndRain.length = 0;
    try { achCommitRun(); } catch (e) { /* 忽略 */ }
    state = STATE.START;
  }
}
// 单颗奖励本体（世界坐标 +「离地高度」）—— R132 起不再用屏幕坐标
function drawAnmianDrop(d, alphaMult) {
  const h = d.h || 0;
  const x = d.x, y = d.y - h;             // 视觉位置 = 地面点 - 高度
  // R133：沿用「局内掉落物 / 首页货币栏 / 局内货币条」共用的那套图标 ——
  //       金点 = 金色渐变圆 + 左上高光；晶标 = 两层斜 45° 方环（颜色按稀有度）。
  //       之前这里自己画了个「G」圆片和菱形，与别处的货币长得不一样，玩家认不出来。
  const isGold = d.kind.id === "gold";
  const r = isGold ? CONFIG.currency.gold.smallSize / 2 * 1.6 : CONFIG.currency.crystal.size / 2 * 1.2;
  drawCurrencyIcon(isGold ? "gold" : "crystal", isGold ? "" : d.kind.id, x, y, r, alphaMult == null ? 1 : alphaMult);
}
// R132：奖励雨（战场层 · 世界坐标）：地面影子 + 下落光束 + 本体；落地后到时间就淡出
function drawAnmianRainDrops() {
  if (anmianEndRain.length === 0) return;
  const E = CONFIG.night.anmian.ending;
  const hMax = Math.max(1, E.rainHeightMax);
  for (const d of anmianEndRain) {
    // 影子：越接近地面越实、越大（高度感的主要来源）
    const k = clamp(1 - (d.h || 0) / hMax, 0, 1);
    let a = 1;
    if (d.landed && d.onGround > E.groundLife - E.groundFade) {
      a = clamp((E.groundLife - d.onGround) / E.groundFade, 0, 1);
    }
    ctx.save();
    ctx.globalAlpha = (0.12 + 0.26 * k) * a;
    ctx.fillStyle = "#000000";
    ctx.beginPath();
    ctx.ellipse(d.x, d.y, 5 + 9 * k, 2.4 + 4 * k, 0, 0, TAU);
    ctx.fill();
    // 下落轨迹：从本体连到影子上方一小段（不落到地面上，避免看起来像柱子）
    if (!d.landed && d.h > 30) {
      const g = ctx.createLinearGradient(d.x, d.y - d.h, d.x, d.y - d.h * 0.55);
      g.addColorStop(0, d.kind.color);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 0.34 * a;
      ctx.strokeStyle = g;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(d.x, d.y - d.h); ctx.lineTo(d.x, d.y - d.h * 0.55); ctx.stroke();
    }
    ctx.globalAlpha = a;
    drawAnmianDrop(d, a);
    ctx.restore();
  }
}
function drawAnmianEnding() {
  const E = CONFIG.night.anmian.ending;
  const T = anmianEndTimeline();
  const t = anmianEndT;
  ctx.save();
  // ① 金黄大字「征 戮 · 光 明」
  const tk = clamp((t - E.titleDelay) / E.titleFade, 0, 1);
  if (tk > 0) {
    const rise = (1 - tk) * 26;
    const ty = H * E.titleY + rise;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold " + E.titleSize + "px 'Microsoft YaHei', sans-serif";
    ctx.globalAlpha = tk;
    ctx.lineWidth = 9;
    ctx.strokeStyle = "rgba(84,48,0,0.9)";
    ctx.strokeText(E.titleText, W / 2, ty);
    ctx.shadowColor = "#FFD34D";
    ctx.shadowBlur = 34 + 10 * Math.sin(globalTime * 2.4);
    const g = ctx.createLinearGradient(0, ty - E.titleSize * 0.55, 0, ty + E.titleSize * 0.55);
    g.addColorStop(0, "#FFF6C2");
    g.addColorStop(0.45, "#FFD24A");
    g.addColorStop(1, "#D99509");
    ctx.fillStyle = g;
    ctx.fillText(E.titleText, W / 2, ty);
    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
  }
  // ② 奖励雨由 drawAnmianRainDrops() 画在战场层（世界坐标），这里只留大字与泛白
  ctx.restore();
  // ③ 泛白：开场那层渐渐隐去；最后 3s 再次泛白
  let wa = 0;
  if (t < E.whiteFade) wa = 0.92 * Math.pow(1 - clamp(t / E.whiteFade, 0, 1), 1.5);
  const tailStart = T.total - E.rainTailWhite;
  if (t > tailStart) wa = Math.max(wa, Math.pow(clamp((t - tailStart) / E.rainTailWhite, 0, 1), 1.5));
  if (wa > 0) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, wa);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }
}

// —— 暗影漩涡（暗夜鬼行专属）：全程存在的巨型漩涡 ——
// 非 Enemy 子类：不在刷怪池、不计入「剩余敌怪数」。
// 三阶段：25 波前不可受击原地膨胀；15 波起追玩家并吸入道具；25 波起可受击（生命无限，
// 承伤计入最终得分），每受 5000 伤害震屏 1s 并三选一释放技能，随后 3s 免伤。
// R125：炼狱模式里第 30 波会蜕变成终极 boss「暗魇」（见类内的 intro / boss 流程）。
// R124：该波次「应有」的漩涡半径（纯函数）—— 跳波开局时据此直接对齐尺寸
function vortexRadiusForWave(w) {
  const V = CONFIG.night.vortex;
  if (w >= V.lateWave) return V.lateR;
  if (w >= V.midWave) return V.midR;
  return V.r0 + Math.max(0, w - 1) * V.rGrowPerWave;
}
class DarkVortex {
  constructor() {
    const V = CONFIG.night.vortex;
    const A = CONFIG.night.arena;
    // 生成点：靠近任一战场角落，距角落 300~500px（不生成在角上，也不贴边）
    const d = rand(V.cornerInsetMin, V.cornerInsetMax);
    const cx = Math.random() < 0.5 ? 0 : A.width;
    const cy = Math.random() < 0.5 ? 0 : A.height;
    const ix = cx === 0 ? 1 : -1, iy = cy === 0 ? 1 : -1;
    const a = rand(0.25, Math.PI / 2 - 0.25); // 与两条边都保持夹角，避免贴边
    this.x = clamp(cx + ix * Math.cos(a) * d, 0, A.width);
    this.y = clamp(cy + iy * Math.sin(a) * d, 0, A.height);
    this.r = V.r0;          // 碰撞半径
    this.targetR = V.r0;    // 膨胀目标半径
    this.growFrom = V.r0;
    this.growTimer = 0;     // >0 = 正在 growTime 内从 growFrom 渐变到 targetR
    this.lastWave = 1;      // 上次反应过的波次（波次推进 → 触发膨胀）
    this.angle = rand(0, TAU);      // 贴图自转角（红眼不随转）
    this.damageTaken = 0;   // 累计承伤（25 波起计入最终得分）
    this.castStep = 0;      // 已触发技能的 5000 承伤档位
    this.invulnTimer = 0;   // 放招后免伤剩余时间 (s)
    this.chaseTimer = 0;    // 技能③：高速追逐剩余时间 (s)
    // —— R125 终极 boss「暗魇」：phase = vortex（原漩涡）→ intro（登场动画）→ boss（boss 战）——
    this.phase = "vortex";
    this.maxHp = 0;         // boss 血量（登场时按难度算出）
    this.hp = 0;
    this.introStep = 0;
    this.introT = 0;
    this.shrinkFrom = 0;    // 登场收缩动画的起始半径
    this.hpFillK = 0;       // 血条充能进度 0 ~ 1
    this.barOn = false;     // 血条是否已亮出
    this.eyeEmit = false;   // 双眼持续喷红色粒子（登场后常开）
    this.eyeT = 0;
    this.titleT = 0;        // 登场标题「究级存在 暗魇」的播放进度
    this.tele = null;       // 瞬移动画 { phase:"out"|"in", t, tx, ty, fromR }
    this.ai = null;         // 当前招式 { kind, n, timer, t, awaitTele, ... }
    this.idleT = 0;         // 距下一招的等待
    this.bossDead = false;
    this._hpArr = null;
    // R147c：暗魇能挂减益（「稀饭」）—— 它不是 Enemy 子类，自己维护一份计时表
    this.db = Object.create(null);
    this.finisher = null;      // R127 尾杀状态（血量锁到 hpLock 后进入，见 startFinisher）
    this.finisherRay = null;   // R128 尾杀射线的本体引用
    // R129：战斗阶段（1 = 一阶段 / 2 = 二阶段，血量 ≤ phase2HpPct 时切换，见 startStage2）
    this.stage = 1;
  }
  // 可受击性：25 波起且非免伤期（蛰伏语义同幻灵：命中点列表为空 → 打不中 + 锁不了）
  // R125：boss 战期间始终可受击（瞬移的缩没/放大过程除外），登场动画期间完全无敌
  hitPoints() {
    const V = CONFIG.night.vortex;
    if (this.phase === "intro") return [];
    if (this.phase === "boss") {
      if (!this.bossDead && !this.tele) {        let b = this._hpArr;
        if (!b) b = this._hpArr = [{ x: 0, y: 0, r: 0 }];
        b[0].x = this.x; b[0].y = this.y; b[0].r = this.r;
        return b;
      }
      return [];
    }
    if (this.phase === "vortex" && (wave < V.lateWave || this.invulnTimer > 0)) return [];
    let arr = this._hpArr;
    if (!arr) arr = this._hpArr = [{ x: 0, y: 0, r: 0 }];
    arr[0].x = this.x; arr[0].y = this.y; arr[0].r = this.r;
    return arr;
  }
  // R147c：减益的挂载 / 计时 —— 与敌怪同源（同名取较长时长、时长吃「dot流」加成）
  //   暗魇不是 Enemy 子类，DoT（dps）不在它身上结算：漩涡阶段生命无限（hp 恒 0），
  //   boss 阶段的伤害只走 takeHit，所以这里只维护「持续时间」（目前只有「稀饭」这种纯增伤/减速类会挂上来）
  applyDebuff(kind, dur) {
    const D = CONFIG.debuffs[kind];
    if (!D || !(dur > 0)) return;
    const t = dur * debuffDurMult();
    if (!(this.db[kind] > t)) this.db[kind] = t;
  }
  updateDebuff(dt) {
    for (const k in this.db) {
      if (!CONFIG.debuffs[k]) { delete this.db[k]; continue; }   // 配置里删掉的旧键直接清掉
      if (!(this.db[k] > 0)) continue;
      this.db[k] -= dt;
      if (this.db[k] <= 0) this.db[k] = 0;
    }
  }
  // 玩家伤害统一入口（duck-type Enemy.takeHit）
  // · 漩涡阶段：生命无限，只累计承伤，每 scoreStep 承伤放一次技能（炼狱 20000 / 普通 5000）
  // · boss 阶段：真实扣血，归零 → 写入存档并强制结束游戏
  takeHit(damage) {
    const V = CONFIG.night.vortex;
    // R147c：「稀饭」—— 受到的伤害 +10%（暗魇不继承 Enemy.takeHit，这里补同一套修正）
    if (this.db && this.db.congee > 0) damage = Math.max(1, Math.round(damage * congeeDmgTakenMult(this)));
    if (this.phase === "boss") {
      if (this.bossDead || this.tele) return;
      // R127：尾杀锁血 —— 血量降到 finisher.hpLock 即锁住，开始蓄力（蓄力期间完全免伤）
      const F = CONFIG.night.anmian.finisher;
      if (this.finisher) return;
      this.hp -= damage;
      this.damageTaken += damage;       // 「漩涡承伤」得分照旧累计
      // R129：血量跌破 50% → 进入二阶段（技能池全开 + 虚空弹强化 + 射线加横向一组）
      const P = CONFIG.night.anmian;
      if (this.stage < 2 && !this.finisher && this.maxHp > 0 && this.hp <= this.maxHp * P.phase2HpPct) {
        this.startStage2();
      }
      if (this.hp <= F.hpLock) {
        this.hp = F.hpLock;
        this.startFinisher();
      }
      return;
    }
    if (this.phase === "intro") return;
    if (wave < V.lateWave || this.invulnTimer > 0) return;
    this.damageTaken += damage;
    const step = Math.floor(this.damageTaken / (purgatoryRun ? V.scoreStepPurg : V.scoreStep));
    if (step > this.castStep) { this.castStep = step; this.castSkill(); }
  }
  // 每 5000 承伤：剧烈震屏 1s + 三选一技能 + 3s 免伤
  castSkill() {
    const V = CONFIG.night.vortex;
    addShake(V.punishShakePower, V.punishShakeTime);
    this.invulnTimer = V.invulnAfterCast;
    sfxDarknessRoar();
    const roll = Math.floor(Math.random() * 3);
    if (roll === 0) {
      // 技能①：朝玩家方向瞬间喷出 40 发凝视之瞳同款血弹（±30° 浮动，200~600px/s）
      const base = Math.atan2(player.y - this.y, player.x - this.x);
      const jit = V.bloodAngleJitterDeg * Math.PI / 180;
      for (let i = 0; i < V.bloodBullets; i++) {
        const a = base + rand(-jit, jit);
        const sp = rand(V.bloodSpeedMin, V.bloodSpeedMax);
        enemyBullets.push(new EnemyBullet(
          this.x, this.y, Math.cos(a), Math.sin(a), sp,
          V.bloodDamage,
          "#C0142E", 0, CONFIG.boss.bulletRadius, "tri"));
      }
    } else if (roll === 1) {
      // 技能②：漩涡附近生成 4 只直接惊醒的幻灵
      const A = CONFIG.night.arena;
      for (let i = 0; i < V.summonPhantoms; i++) {
        const a = rand(0, TAU), d = rand(this.r * 1.2, this.r * 2);
        const p = new Phantom(
          clamp(this.x + Math.cos(a) * d, 50, A.width - 50),
          clamp(this.y + Math.sin(a) * d, 50, A.height - 50));
        p.awake = true;
        enemies.push(p);
      }
      markEnemyGridDirty();
    } else {
      // 技能③：以 330px/s 追逐玩家 5 秒
      this.chaseTimer = V.chaseTime;
    }
  }
  /* ============================================================
   * R125 终极 boss「暗魇」
   *   登场动画：2s 缩到 400 → 瞬移到玩家上方 600 → 等 1s → 血条 0→满 → 等 1s →
   *             镜头拉向漩涡（剧烈震动 / 双眼喷粒子 / roar）→ 镜头拉回 → boss 战
   *   招式：虚空弹 / 暗影吞噬 / 暗影射线 / 幻灵仪式（随机，每招先瞬移）
   *   招与招之间以 200px/s 缓慢逼近玩家
   * ============================================================ */
  startIntro() {
    const A = CONFIG.night.anmian;
    this.phase = "intro";
    this.introStep = 0;
    this.introT = 0;
    this.shrinkFrom = this.r;
    this.maxHp = anmianMaxHp();
    this.hp = this.maxHp;
    this.hpFillK = 0;
    this.barOn = false;
    this.eyeEmit = false;
    this.tele = null;
    this.ai = null;
    this.invulnTimer = 0;
    this.chaseTimer = 0;
    this.growTimer = 0;
    cineCam = null;
  }
  nextIntro(step) {
    this.introStep = step;
    this.introT = 0;
  }
  // 瞬移：原地 0.1s 缩没 → 换位置 → 0.1s 从 0 放大（伴随 transfer 音效 + 震屏）
  // R143：落点先做合法性检查 —— 之前玩家贴边时「玩家 ± spawnOffset」落在场外，
  //   updateTele 里那句 clamp 会把它压到玩家脸上（瞬移到脸上就是这么来的）。越界就绕玩家镜像到另一侧。
  startTeleport(tx, ty) {
    const A = CONFIG.night.anmian;
    const NA = CONFIG.night.arena;
    const pad = A.telePad;
    const inside = (x, y) => x >= pad && x <= NA.width - pad && y >= pad && y <= NA.height - pad;
    if (!inside(tx, ty)) {
      const mx = 2 * player.x - tx, my = 2 * player.y - ty;   // 以玩家为轴对称翻到另一侧（与玩家的距离不变）
      if (inside(mx, my)) { tx = mx; ty = my; }
      else if (inside(tx, my)) { ty = my; }                   // 只翻 Y
      else if (inside(mx, ty)) { tx = mx; }                   // 只翻 X
      else { tx = clamp(tx, pad, NA.width - pad); ty = clamp(ty, pad, NA.height - pad); }
    }
    this.tele = { phase: "out", t: 0, tx: tx, ty: ty, fromR: this.r };
  }
  // 返回 true = 本次瞬移已完成
  updateTele(dt) {
    const A = CONFIG.night.anmian;
    const T = this.tele;
    if (!T) return true;
    T.t += dt;
    if (T.phase === "out") {
      const k = clamp(T.t / Math.max(0.001, A.teleOutTime), 0, 1);
      this.r = T.fromR * (1 - k);
      if (k >= 1) {
        const NA = CONFIG.night.arena;
        this.x = clamp(T.tx, 80, NA.width - 80);
        this.y = clamp(T.ty, 80, NA.height - 80);
        T.phase = "in";
        T.t = 0;
        this.r = 0;
        sfxTransfer();
        addShake(A.teleShakePower, A.teleShakeTime);
      }
      return false;
    }
    const k = clamp(T.t / Math.max(0.001, A.teleInTime), 0, 1);
    this.r = A.bossR * k;
    if (k >= 1) { this.r = A.bossR; this.tele = null; return true; }
    return false;
  }
  updateIntro(dt) {
    const A = CONFIG.night.anmian;
    const V = CONFIG.night.vortex;
    this.introT += dt;
    // R127：登场动画期间贴图也要自转（之前整段 intro 都不转，看起来像张静止的图）
    this.angle += V.spinSpeed * Math.PI / 180 * dt;
    const step = this.introStep;
    if (step === 0) {
      // ① 2 秒内把半径收缩到 bossR
      const k = clamp(this.introT / Math.max(0.001, A.introShrinkTime), 0, 1);
      this.r = this.shrinkFrom + (A.bossR - this.shrinkFrom) * k;
      if (k >= 1) { this.r = A.bossR; this.nextIntro(1); }
      return;
    }
    if (step === 1) {
      // ② 瞬移到玩家上方 600px
      if (!this.tele) this.startTeleport(player.x, player.y - A.spawnOffset);
      if (this.updateTele(dt)) this.nextIntro(2);
      return;
    }
    if (step === 2) {
      // ③ 等 1 秒 → 亮出血条
      if (this.introT >= A.introWait) { this.barOn = true; this.hpFillK = 0; this.nextIntro(3); }
      return;
    }
    if (step === 3) {
      // ④ 镜头花 lookTime 拉向暗魇 + 血条同步充能 hpFillTime（两者同时进行）
      const k = clamp(this.introT / Math.max(0.001, A.lookTime), 0, 1);
      const ease = 1 - Math.pow(1 - k, 2.2);            // 缓出：先快后慢地推近
      cineCam = { x: this.x, y: this.y, k: ease * A.lookK };
      this.hpFillK = clamp(this.introT / Math.max(0.001, A.hpFillTime), 0, 1);
      if (this.introT >= Math.max(A.lookTime, A.hpFillTime)) this.nextIntro(4);
      return;
    }
    if (step === 4) {
      // ⑤ 充满后再等 1 秒
      cineCam = { x: this.x, y: this.y, k: A.lookK };   // 镜头停住在暗魇身上
      if (this.introT >= A.introWait) this.nextIntro(5);
      return;
    }
    if (step === 5) {
      // ⑥ 剧烈震屏 + 双眼开始持续喷红粒子 + roar +「究级存在 暗魇」标题（右入 → 停 2s → 左出）
      if (!this.eyeEmit) {
        this.eyeEmit = true;
        addShake(22, 1.1);
        sfxDarknessRoar();
      }
      cineCam = { x: this.x, y: this.y, k: A.lookK };
      const T = A.title, total = T.flyTime * 2 + T.holdTime;
      this.titleT = this.introT;
      if (this.introT >= total) this.nextIntro(6);
      return;
    }
    if (step === 6) {
      // ⑦ 镜头拉回玩家，随后正式开战
      const k = clamp(this.introT / Math.max(0.001, A.lookBackTime), 0, 1);
      cineCam = { x: this.x, y: this.y, k: A.lookK * (1 - k) };
      if (k >= 1) { cineCam = null; this.nextIntro(7); }
      return;
    }
    // ⑧ 正式开战
    this.phase = "boss";
    cineCam = null;
    this.idleT = 0.5;
    this.ai = null;
  }
  // 双眼持续喷射红色粒子（纯色大红、大半径、喷得远；喷射点按贴图里红色眼块的实测中心）
  emitEyes(dt) {
    if (!this.eyeEmit) return;
    const E = CONFIG.night.anmian.eyeFx;
    this.eyeT -= dt;
    if (this.eyeT > 0) return;
    this.eyeT = 0.03;
    for (const s of [-1, 1]) {
      const ex = this.x + s * this.r * E.dx, ey = this.y + this.r * E.dy;
      const a = (s < 0 ? Math.PI : 0) + rand(-0.55, 0.55);
      const sp = rand(E.speedMin, E.speedMax);
      particles.push(new Particle(ex, ey, Math.cos(a) * sp, Math.sin(a) * sp,
        rand(E.lifeMin, E.lifeMax), E.color, rand(E.rMin, E.rMax)));
    }
  }
  pickSkill() {
    const A = CONFIG.night.anmian;
    // R129：一阶段技能池不含「暗影吞噬」（二阶段才全开）
    const kinds = (this.stage < 2)
      ? ["voidShot", "ray", "ritual"]
      : ["voidShot", "devour", "ray", "ritual"];
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    // R126：射线出招瞬间锁定起始位置（之后不再跟随玩家 → 射线不会必然命中）
    // R131：originY 也必须一起锁定 —— 否则二阶段横向射线会按玩家的实时 y 生成（跟着玩家走）
    const ai = { kind: kind, n: 0, timer: 0, t: 0, awaitTele: true, side: Math.random() < 0.5 ? -1 : 1, originX: player.x, originY: player.y };
    this.ai = ai;
    // 每招都先瞬移：虚空弹 / 射线 → 玩家上或下 600px；吞噬 / 仪式 → 玩家左或右 600px
    if (kind === "voidShot" || kind === "ray") {
      const up = Math.random() < 0.5;
      this.startTeleport(player.x, player.y + (up ? -A.spawnOffset : A.spawnOffset));
    } else {
      this.startTeleport(player.x + ai.side * A.spawnOffset, player.y);
    }
  }
  endSkill() {
    this.ai = null;
    this.idleT = 0.2;
  }
  // R129：二阶段切换（血量 ≤ maxHp × phase2HpPct）
  //   技能池全开（含暗影吞噬）+ 虚空弹数量翻倍 / 间隔减半 + 暗影射线额外加一组横向的
  startStage2() {
    this.stage = 2;
    addShake(22, 0.8);
    sfxDarknessRoar();
    // 场上刷一圈红色粒子，做「暴走」的视觉宣告
    for (let i = 0; i < 90; i++) {
      const a = rand(0, TAU), sp = rand(200, 900);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp,
        rand(0.4, 0.9), Math.random() < 0.6 ? "#FF2A3C" : "#B46CFF", rand(3, 8)));
    }
    rings.push(new VoidBoomRing(this.x, this.y, this.r * 3.2, 0.7, 0, 9));
  }
  updateBoss(dt) {
    const A = CONFIG.night.anmian;
    const V = CONFIG.night.vortex;
    this.emitEyes(dt);
    // R126：boss 阶段漩涡贴图同样自转（之前只有 vortex 阶段转，登场后贴图是僵住的）
    this.angle += V.spinSpeed * Math.PI / 180 * dt;
    // R127：尾杀（终灭暗影射线）—— 锁血后走独立流程，不再瞬移 / 不再放常规招式
    if (this.finisher) { this.updateFinisher(dt); return; }
    // 瞬移中：只推进瞬移动画（位置固定、不移动、不出招）
    if (this.tele) {
      if (this.updateTele(dt) && this.ai && this.ai.awaitTele) {
        this.ai.awaitTele = false;
        // R127：瞬移落地后先等 skillDelay 秒再起手（之前落地当帧就出招，显得太突兀）
        this.ai.t = -A.skillDelay;
        this.ai.timer = 0;
      }
      return;
    }
    this.r = A.bossR;
    // 招与招之间 / 出招期间都以 200px/s 缓慢逼近玩家
    const dx = player.x - this.x, dy = player.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    this.x += dx / d * A.chaseSpeed * dt;
    this.y += dy / d * A.chaseSpeed * dt;
    if (A.contactDamage > 0 && d < this.r + CONFIG.player.coreRadius) {
      const dealt = player.takeDamage(anmianDamage(A.contactDamage), true, { x: dx / d, y: dy / d });
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
      // R127：boss 阶段的接触致死同样要播「被吸入炸碎」的专属死亡动画（之前只有 vortex 阶段设标记）
      if (player.hp <= 0) vortexKillByContact = true;
    }
    if (!this.ai) {
      this.idleT -= dt;
      if (this.idleT <= 0) this.pickSkill();
      return;
    }
    if (this.ai.awaitTele) return;
    this.runSkill(dt);
  }
  /* ============================================================
   * R127 尾杀「终灭暗影射线」
   *   血量降到 hpLock（1）→ 锁血 + 蓄力 chargeTime(6s)：大量粒子朝暗魇汇聚
   *   → 完成前 warnLead(2s)：播 superAttack.mp3 + 玩家头顶跳字「准备举盾！」
   *   → 射出：始终瞄准玩家、粗 rayWidth(1000px)、伤害 rayDamage(280) 的终灭射线
   *     （与「暗影射线」同一套外貌；每帧持续判定伤害，靠无敌帧节流 → 必须举盾朝向来向）
   *   → 射出 orbitDelay(3s) 后开始绕玩家缓缓转、角速度渐增
   *   → 全程 rayLife(12s)，最后 whiteout(2s) 整屏泛白
   * ============================================================ */
  startFinisher() {
    const F = CONFIG.night.anmian.finisher;
    // R128d：尾杀要独占镜头 —— 清掉幻影护符的镜头过渡（camFx）与剧情镜头，
    // 否则 camCenter() 会把镜头钉在 camFx.fromX/fromY（瞬移前的位置），看起来「摄像机飞走了」
    camFx = null;
    cineCam = null;
    // R128g：绕转角速度从 0 开始（射出 3s 后才开始绕，绕起来后由 orbitOmegaAccel 缓增）
    this.finisher = { phase: "charge", t: 0, warned: false, angle: 0, orbitT: 0, omega: 0, emit: 0 };
    this.finisherRay = null;         // R128：尾杀射线的本体引用（每帧重新瞄准时同步 opt）
    this.hp = F.hpLock;              // 锁血
    this.ai = null;
    this.tele = null;
    this.r = CONFIG.night.anmian.bossR;
    this.idleT = 0;
    // 把场上残留的常规招式实体清掉（避免玩家在尾杀期间还在躲旧弹幕）
    voidBolts = [];
    devourRocks = [];
    anmianRays = [];
    addShake(12, 0.6);
    sfxDarknessRoar();
  }
  // 蓄力期：每帧持续吐出「朝暗魇汇聚」的粒子（越到后面越密）
  emitChargeParticles(dt, k) {
    const F = CONFIG.night.anmian.finisher;
    const R = Math.max(320, this.r * 1.9);
    this.finisher.emit += dt * F.chargeParticles * 120 * (0.6 + 1.4 * k);
    let n = Math.floor(this.finisher.emit);
    if (n <= 0) return;
    this.finisher.emit -= n;
    n = Math.min(n, 40);
    for (let i = 0; i < n; i++) {
      const a = rand(0, TAU);
      const d = rand(R * 0.55, R);
      const sx = this.x + Math.cos(a) * d, sy = this.y + Math.sin(a) * d;
      // 速度朝暗魇中心（越远越快，形成「被吸进去」的加速感）
      const sp = rand(260, 620);
      particles.push(new Particle(sx, sy, (this.x - sx) / d * sp, (this.y - sy) / d * sp,
        rand(0.35, 0.7), Math.random() < 0.55 ? "#B46CFF" : "#FF2A3C", rand(2.5, 5.5)));
    }
  }
  // R128：重算终灭射线的「瞄准角 + 出战起点」，并把结果同步写回射线本体
  // （之前只在射出当刻算一次，暗魇绕玩家转起来之后射线就停在原方向，看着像脱节）
  aimFinisherRay() {
    const S = this.finisher, F = CONFIG.night.anmian.finisher;
    if (!S) return null;
    // 射线方向 = 暗魇 → 玩家。angle 统一为「屏幕空间角」（+X 轴为 0、朝 +Y 顺时针），
    // 与 AnmianRay 内部方向向量 (cos a, sin a) 一致 —— 这是「由暗魇指向玩家」的唯一正确解。
    const tx = player.x - this.x, ty = player.y - this.y;
    const td = Math.hypot(tx, ty) || 1;
    const ux = tx / td, uy = ty / td;                       // 单位方向（暗魇 → 玩家）
    S.angle = Math.atan2(ty, tx);
    const NA = CONFIG.night.arena;
    // 起点沿「反方向」（背离玩家）外推出视野；步长 30，最多推到 rayWidth 半宽 + 600，且不越出战场
    const far = F.rayWidth * 0.5 + 600;
    let L = 0;
    while (L < far && this.x - ux * L > 60 && this.x - ux * L < NA.width - 60 &&
      this.y - uy * L > 60 && this.y - uy * L < NA.height - 60) L += 30;
    this.anmianRayOrigin = { x: this.x - ux * L, y: this.y - uy * L };
    S.originX = this.anmianRayOrigin.x;
    S.originY = this.anmianRayOrigin.y;
    // 同步给射线本体：角度 + 起点（hitsPlayer / draw 都实时读这三个字段）
    const ray = this.finisherRay;
    if (ray && !ray.dead) {
      ray.opt.angle = S.angle;
      ray.opt.dx = S.originX;
      ray.opt.dy = S.originY;
    }
    return S.angle;
  }
  updateFinisher(dt) {
    const A = CONFIG.night.anmian, F = A.finisher, S = this.finisher;
    S.t += dt;
    this.emitEyes(dt);
    // ---- ① 蓄力：粒子汇聚 ----
    if (S.phase === "charge") {
      const k = clamp(S.t / Math.max(0.001, F.chargeTime), 0, 1);
      this.emitChargeParticles(dt, k);
      // 蓄力期间暗魇原地微微震动（蓄力的紧迫感）
      this.r = A.bossR + Math.sin(S.t * 26) * 6;
      if (!S.warned && S.t >= F.chargeTime - F.warnLead) {
        S.warned = true;
        S.warnT = 0;
        sfxSuperAttack();
        pushHurtText(player.x, player.y - 90, F.warnText, F.warnSize);
      }
      if (S.warned) S.warnT += dt;
      if (S.t >= F.chargeTime) {
        // ---- ② 射出终灭暗影射线 ----
        S.phase = "fire";
        S.t = 0;
        this.aimFinisherRay();      // R128：算一次初值（之后每帧继续跟随）
        this.r = A.bossR;
        const ray = new AnmianRay(0, {
          angle: S.angle, width: F.rayWidth, life: F.rayLife, dmg: F.rayDamage,
          dx: S.originX, dy: S.originY
        });
        // 起点已挪到视野之外：粒子从一开始就铺满整根柱体，不会「射出后才慢慢长出来」
        ray.updateMotes(0);
        this.finisherRay = ray;
        anmianRays.push(ray);
        addShake(F.shake * 2.4, 0.5);
        sfxDarknessRoar();
      }
      return;
    }
    // ---- ③ 射线已射出：轻微持续震动 + 瞄准 + 绕转 ----
    addShake(F.shake, 0.09);
    if (S.t >= F.rayLife) {
      // R128：射线走完 12 秒 = 尾杀成功扛过去 → 暗魇真正败亡（之前只是清掉尾杀状态，
      //       血量仍锁在 1，boss 回到常规流程挨一下又触发一次尾杀，永远不结算）
      this.finishFinisher();
      return;
    }
    if (S.t >= F.orbitDelay) {
      S.orbitT += dt;
      S.omega = Math.min(F.orbitOmegaMax, S.omega + F.orbitOmegaAccel * dt);
      // 绕玩家转：角度绕玩家推进（角速度渐增），半径收敛到 orbitDist
      const rel = Math.atan2(this.y - player.y, this.x - player.x) + S.omega * dt;
      const cd = Math.hypot(this.x - player.x, this.y - player.y) || 1;
      const nd = cd + (F.orbitDist - cd) * Math.min(1, dt * 1.6);
      this.x = player.x + Math.cos(rel) * nd;
      this.y = player.y + Math.sin(rel) * nd;
    } else {
      // 射出后 3 秒内：暗魇停在原地（射线从屏幕外射入，本体只做视觉存在）
      this.r = A.bossR;
    }
    // R132：终灭射线「全程」瞄准玩家 —— 之前只有绕转阶段（3s 后）才重算朝向，
    //       于是开头 3 秒是一根固定角度的光柱，玩家侧向跑两步就躲到射线外了。
    //       现在射出后每一帧都按「暗魇 → 玩家」重算朝向与起点，跑不掉。
    this.aimFinisherRay();
  }
  // R128：尾杀收束 —— 暗魇败亡，进入「征戮 · 光明」战场收尾演出
  finishFinisher() {
    const A = CONFIG.night.anmian;
    this.finisher = null;
    this.finisherRay = null;
    this.ai = null;
    this.tele = null;
    this.bossDead = true;
    this.hp = 0;
    this.r = A.bossR;
    anmianRays = [];              // 终灭射线随暗魇一起消散（避免结算把玩家带走）
    camFx = null;                 // 镜头锁回玩家（结算画面不该被任何过渡 / 剧情镜头带偏）
    cineCam = null;
    // R132：本体「炸散」——否则会像贴图被瞬间抠掉；爆散后 draw() 因 bossDead 不再绘制
    for (let i = 0; i < 90; i++) {
      const a = rand(0, TAU), sp = rand(260, 1100);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp,
        rand(0.5, 1.2), Math.random() < 0.55 ? "#B46CFF" : "#20121F", rand(4, 11)));
    }
    rings.push(new VoidBoomRing(this.x, this.y, this.r * 3.0, 0.9, 0, 9));
    addShake(26, 1.0);
    sfxDarknessRoar();
    anmianDefeat();
  }
  runSkill(dt) {
    const A = CONFIG.night.anmian, S = this.ai;
    if (!S) return;    // 招式已结束（防御：避免外部直接调用推进空招式）
    S.t += dt;
    if (S.kind === "voidShot") {
      // ① 中心连喷虚空弹；喷完等 afterVoid 进入下一招
      //    R129 二阶段：数量 ×voidCountMult(2)、间隔 ×voidIntervalMult(0.5)
      const C = A.voidShot;
      const P2 = A.phase2;
      const cnt = (this.stage >= 2) ? Math.round(C.count * P2.voidCountMult) : C.count;
      const itv = (this.stage >= 2) ? C.interval * P2.voidIntervalMult : C.interval;
      S.timer -= dt;
      while (S.timer <= 0 && S.n < cnt) { S.timer += itv; voidBolts.push(new VoidBolt(this.x, this.y)); S.n++; }
      if (S.n >= cnt) {
        S.afterT = (S.afterT || 0) + dt;
        if (S.afterT >= A.afterVoid) this.endSkill();
      }
      return;
    }
    if (S.kind === "devour") {
      // ② 延长线附近连生 50 颗红色石头；等最后一颗被吸走才进入下一招
      const C = A.devour;
      S.timer -= dt;
      while (S.timer <= 0 && S.n < C.count) { S.timer += C.interval; spawnDevourRock(this); S.n++; }
      if (S.n >= C.count && devourRocks.length === 0) this.endSkill();
      return;
    }
    if (S.kind === "ray") {
      // ③ 从「出招瞬间锁定的起始位置」一侧起，每隔 step 竖一道，共 count 道（不跟随玩家）
      //    R130 二阶段：每一拍「一竖 + 一横」同时生成（不是竖组放完再放横组）
      const C = A.ray;
      const P2 = A.phase2;
      S.timer -= dt;
      const ox = (S.originX === undefined) ? player.x : S.originX;
      const oy = (S.originY === undefined) ? player.y : S.originY;
      const dual = (this.stage >= 2 && P2.rayExtraAxis);
      const total = C.count;                       // 拍数（二阶段每拍额外加一横）
      while (S.timer <= 0 && S.n < total) {
        S.timer += C.interval;
        const d = C.startDist - S.n * C.step;
        // 竖向：沿 X 轴错开，光柱竖直（angle = π/2，朝 +Y）
        const rx = ox + S.side * d;
        anmianRays.push(new AnmianRay(rx, { angle: Math.PI / 2, dx: rx, dy: -800 }));
        if (dual) {
          // 横向：同一拍同时生成（沿 Y 轴错开，光柱水平，angle = 0 朝 +X）
          const ry = oy + S.side * d;
          anmianRays.push(new AnmianRay(-800, { angle: 0, dx: -800, dy: ry }));
        }
        S.n++;
      }
      if (S.n >= total) this.endSkill();
      return;
    }
    // ④ 幻灵仪式：上下左右各 1500px 生 1 只直接苏醒的幻灵，5 秒后进入下一招
    if (!S.spawned) { S.spawned = true; spawnAnmianRitual(); }
    if (S.t >= A.ritual.wait) this.endSkill();
  }
  startGrow(target) {
    const V = CONFIG.night.vortex;
    this.growFrom = this.r;
    this.targetR = target;
    this.growTimer = V.growTime;
  }
  update(dt) {
    const V = CONFIG.night.vortex;
    // R147c：减益剩余时间推进（放在所有 phase 分支之前：登场 / boss 战期间也会自然到期）
    this.updateDebuff(dt);
    // R125：终极 boss「暗魇」——登场动画 / boss 战走独立流程
    if (this.phase === "intro") { this.updateIntro(dt); return; }
    if (this.phase === "boss") { this.updateBoss(dt); return; }
    // 炼狱 + 暗夜鬼行：到达约定波次 → 立刻进入登场动画（本帧不再走漩涡逻辑）
    if (purgatoryRun && inNight() && wave >= CONFIG.night.anmian.bossWave) { this.startIntro(); return; }
    // 波次推进 → 设定膨胀目标（midWave / lateWave 为大膨胀并播 roar）
  // R124：起始波跳转（炼狱开战可输入波数）时 wave 会一次跳过很多波 —— 旧写法只认「恰好等于 midWave / lateWave / < midWave」
  //       三档，跳过去之后一个分支都不命中 → 漩涡一直停在 r0。现在跳波时直接对齐到该波应有的尺寸（不做逐波动画）。
  if (wave > this.lastWave) {
    const fromWave = this.lastWave;
    this.lastWave = wave;
    if (wave - fromWave > 1) {
      this.growTimer = 0;
      this.targetR = vortexRadiusForWave(wave);
      this.r = this.targetR;
      if (fromWave < V.lateWave && wave >= V.lateWave) sfxDarknessRoar();
    }
    else if (wave === V.midWave) this.startGrow(V.midR);
    else if (wave === V.lateWave) { this.startGrow(V.lateR); sfxDarknessRoar(); }
    else if (wave < V.midWave) this.startGrow(vortexRadiusForWave(wave));
  }
    // 膨胀插值：growTime 内从 growFrom 匀速渐变到 targetR
    if (this.growTimer > 0) {
      this.growTimer = Math.max(0, this.growTimer - dt);
      const k = 1 - this.growTimer / V.growTime;
      this.r = this.growFrom + (this.targetR - this.growFrom) * k;
    }
    // 贴图自转（红眼不自转，直接按屏幕方向绘制）
    this.angle += V.spinSpeed * Math.PI / 180 * dt;
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    // 移动：15 波起追玩家（50px/s 起每波 +5，25 波起固定 125）；技能③追逐期 330px/s
    if (wave >= V.midWave) {
      const dx = player.x - this.x, dy = player.y - this.y;
      const d = Math.hypot(dx, dy) || 1;
      const chase = this.chaseTimer > 0;
      if (chase) this.chaseTimer -= dt;
      const sp = chase ? V.chaseSpeed
        : (wave >= V.lateWave ? V.lateSpeed
          : Math.min(V.lateSpeed, V.midSpeed + (wave - V.midWave) * V.speedPerWave));
      this.x += dx / d * sp * dt;
      this.y += dy / d * sp * dt;
    }
    // 吸道具（15 波起）：靠近的道具被拉入漩涡摧毁
    if (wave >= V.midWave) {
      const pullR = this.r * V.texScale + 60;
      for (const it of fieldItems) {
        if (it.dead) continue;
        const d = dist(it.x, it.y, this.x, this.y);
        if (d < this.r) { it.dead = true; continue; }
        if (d < pullR) {
          const k = Math.min(1, 300 * dt / (d || 1));
          it.x += (this.x - it.x) * k;
          it.y += (this.y - it.y) * k;
        }
      }
    }
    // 投掷脉冲：把「距离漩涡中心较近」的敌怪扔向玩家
    // 给敌怪叠加一个指向玩家的速度矢量（初速 throwSpeed，throwTime 秒内线性衰减完）
    if (wave >= V.throwMinWave) {
      const throwR = this.r * V.throwR;
      for (const e of enemies) {
        if (e.dead) continue;
        const dx = player.x - e.x, dy = player.y - e.y;
        const d = Math.hypot(dx, dy) || 1;
        if (dist(e.x, e.y, this.x, this.y) > throwR) continue;  // 只作用于近处敌怪
        e.throwVx = dx / d * V.throwSpeed;   // 方向：敌怪 → 玩家（施加当刻固定）
        e.throwVy = dy / d * V.throwSpeed;
        e.throwTimer = V.throwTime;          // 重新施加即重置衰减计时
      }
    }
    // 接触伤害 210（固定值，不随难度/波次成长）
    const dcx = player.x - this.x, dcy = player.y - this.y;
    const dc = Math.hypot(dcx, dcy) || 1;
    if (dc < this.r + CONFIG.player.coreRadius) {
      const dealt = player.takeDamage(V.contactDamage, true, { x: dcx / dc, y: dcy / dc });
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
      if (player.hp <= 0) vortexKillByContact = true; // 死因标记：死亡判定（updateGame 末尾）会据此播放「被吸入炸碎」动画
    }
  }
  draw() {
    const V = CONFIG.night.vortex;
    // R132：败亡后暗魇本体彻底消失（收尾演出期间战场上只留玩家 + 奖励雨）
    if (this.bossDead) return;
    const tr = this.r * V.texScale; // 贴图半径 = 碰撞半径 × 2.0
    // 瞬移的「缩没」瞬间（半径 ≈ 0）不画，避免 0 尺寸贴图
    if (tr <= 0.5) return;
    // 漩涡贴图（自转）
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    if (!drawImageFit(IMG.darkness, 0, 0, tr * 2)) {
      // 素材未就绪：深灰漩涡兜底（多层暗环）
      for (let i = 4; i >= 1; i--) {
        ctx.fillStyle = i % 2 ? "#101014" : "#1B1B22";
        ctx.beginPath();
        ctx.arc(0, 0, tr * i / 4, 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
    // 25 波起（R125：暗魇登场后无条件）：中心叠加红眼贴图（不随漩涡自转）
    if (wave >= V.lateWave || this.phase !== "vortex") {
      if (!drawImageFit(IMG.darkness2, this.x, this.y, this.r)) {
        ctx.save();
        ctx.shadowColor = "#FF2A2A";
        ctx.shadowBlur = 12;
        ctx.fillStyle = "#FF2A2A";
        for (const s of [-1, 1]) {
          ctx.beginPath();
          ctx.arc(this.x + s * this.r * 0.14, this.y, this.r * 0.06, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }
  // 夜视层（画在黑暗遮罩之上）：红眼在黑暗中也可见
  nightVisionDraw() {
    const V = CONFIG.night.vortex;
    if (this.bossDead) return;   // R132：败亡后红眼也不再出现在夜视层
    if (this.r <= 0.5) return;
    if (wave >= V.lateWave || this.phase !== "vortex") drawImageFit(IMG.darkness2, this.x, this.y, this.r);
  }
}

/* ============================================================
 * R138 炼狱迷你 boss：大肥鲸（海岛场景专属）
 *  · >75% 血：洄游 —— 400px/s 追玩家，最大转向角速度 30°/s
 *  · 30%~75%：本体继续保持洄游，每 1s 喷 2 发鱼群弹（1 发瞄准玩家当前位置、
 *    1 发预判玩家以当前速度运动 1s 后的位置）。每发 = 1 主体鱼（25px，基础伤害 26，
 *    初速 100 + 200px/s² 沿直线加速）+ 6 条装饰鱼（10px，生成在主体鱼 50px 内随机位置，
 *    1200px/s² 加速度始终指向主体鱼；主体鱼消失装饰鱼跟着消失）。贴图 fishBullet.png，
 *    每条鱼黑度随机（darkSpriteCanvas 染黑缓存）。
 *  · <30% 血：鲸冲循环 = 蓄力 2s（静止、实时面向「玩家以当前速度运动 0.5s 后的位置」、
 *    转向 120°/s、大量小鱼汇聚特效）→ 朝面向方向直线冲出（冲刺距离 = 离玩家距离 + 600px，
 *    1s 内匀减速到 0；冲出位置生成垂直冲刺方向的椭圆冲击波特效）→ 洄游 2s → 再蓄力。
 *  · 贴图 whale.png（头朝上）；判定 = 4 个沿体轴排布的圆（总覆盖 ≈ 体长 700px）；
 *    受击白闪 = 整张贴图染白（drawImageFlash，不是白椭圆）。
 *    图层：本体画在场景层（海岛）之下 + 海水覆盖层之下（见 drawIslandScene 开头的 drawWhaleUnder）。
 * ============================================================ */
let whaleFishes = [];  // 鱼群弹（主体鱼，装饰鱼挂在主体鱼上）
let whaleFx = [];      // 大肥鲸的椭圆冲击波特效 { x, y, ang, t, life }
let whaleTrail = [];   // R140：鲸冲拖尾残影 { x, y, ang, t, life }（半透明本体贴图，随生命淡出）

class WhaleFish {
  constructor(x, y, ang, owner) {
    const F = CONFIG.purgatory.whale.fish;
    this.x = x; this.y = y;
    this.ang = ang;
    this.spd = F.speed;
    this.r = F.mainR;
    this.t = 0;
    this.dead = false;
    this.owner = owner;          // 发射者（大肥鲸）—— 攻城敌区伤害倍率用（海岛不会攻城，保底兼容）
    this.dark = rand(F.darkMin, F.darkMax);   // 主体鱼贴图黑度随机
    // 装饰鱼：主体鱼附近 50px 内随机位置，各自黑度随机
    this.escorts = [];
    for (let i = 0; i < F.escortCount; i++) {
      const a = rand(0, TAU), d = rand(0, F.escortSpread);
      this.escorts.push({
        x: x + Math.cos(a) * d, y: y + Math.sin(a) * d,
        vx: 0, vy: 0,
        dark: rand(F.darkMin, F.darkMax),
        ph: rand(0, TAU)
      });
    }
  }
  // 命中伤害：基础 26 × 难度 × 波次 × 炼狱 3 倍（公共倍率链）
  hitDmg() {
    const F = CONFIG.purgatory.whale.fish;
    return Math.round(F.damage * difficulty * waveDmgScale * purgDmgMult() * ((this.owner && this.owner.siegeDmg) || 1));
  }
  update(dt) {
    const F = CONFIG.purgatory.whale.fish;
    this.t += dt;
    this.spd += F.accel * dt;
    this.x += Math.cos(this.ang) * this.spd * dt;
    this.y += Math.sin(this.ang) * this.spd * dt;
    // 装饰鱼：加速度始终指向主体鱼（自由积分，不限速 → 会逐渐追上并挤在主体鱼周围）
    for (const s of this.escorts) {
      const dx = this.x - s.x, dy = this.y - s.y;
      const d = Math.hypot(dx, dy) || 1;
      s.vx += dx / d * F.escortAccel * dt;
      s.vy += dy / d * F.escortAccel * dt;
      s.x += s.vx * dt; s.y += s.vy * dt;
    }
    // 命中玩家（命中即散）
    if (!playerDead && player.invincible <= 0 && dist(this.x, this.y, player.x, player.y) < this.r + CONFIG.player.coreRadius) {
      const dmg = this.hitDmg();
      const dealt = player.takeDamage(dmg, false, { x: -Math.cos(this.ang), y: -Math.sin(this.ang) });
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
      this.dead = true;
      for (let i = 0; i < 6; i++) {
        const a = rand(0, TAU), sp = rand(40, 160);
        particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp, rand(0.2, 0.4), "#7FA8D8", 2));
      }
      return;
    }
    if (this.t > F.maxLife || this.x < -60 || this.y < -60
      || this.x > CONFIG.arena.width + 60 || this.y > CONFIG.arena.height + 60) this.dead = true;
  }
  draw() {
    const F = CONFIG.purgatory.whale.fish;
    // 主体鱼白色荧光（加法混合）：海水里深色小鱼看不清，先铺一层白晕
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const gl = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, F.glowSize);
    gl.addColorStop(0, "rgba(255,255,255," + F.glowAlpha + ")");
    gl.addColorStop(0.55, "rgba(255,255,255," + (F.glowAlpha * 0.35).toFixed(3) + ")");
    gl.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gl;
    ctx.beginPath(); ctx.arc(this.x, this.y, F.glowSize, 0, TAU); ctx.fill();
    ctx.restore();
    // 装饰鱼（贴图 + 随机黑度；朝向 = 各自速度方向；未就绪兜底小灰圆）
    for (const s of this.escorts) {
      const a = Math.atan2(s.vy, s.vx);
      if (!drawImageDark(IMG.fishBullet, s.x, s.y, F.escortSize, s.dark, a)) {
        ctx.fillStyle = "#23324A";
        ctx.beginPath(); ctx.arc(s.x, s.y, F.escortSize / 2, 0, TAU); ctx.fill();
      }
    }
    // 主体鱼
    if (!drawImageDark(IMG.fishBullet, this.x, this.y, F.mainSize, this.dark, this.ang)) {
      ctx.fillStyle = "#2B3F5E";
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, TAU); ctx.fill();
    }
  }
}

class Whale extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "whale";
    const Wc = CONFIG.whale;
    this.length = Wc.length;
    this.r = Wc.hitR;
    this.hp = this.maxHp = Math.ceil(miniBossBaseHp("whale", Wc.hp) * difficulty * waveScale * siegeHpScale); // 迷你 boss 固定基础血量（不翻 8 倍）
    this.kbResist = Wc.kbResist;
    this.scoreValue = Wc.score;
    this.ang = Math.atan2(player.y - y, player.x - x);  // 初始朝向玩家（贴图头朝上，绘制时 +90°）
    this.schoolT = Wc.schoolGap;
    this.rushState = null;      // null = 未进入鲸冲（血量 >30%）；"charge" / "dash" / "rest"
    this.rushT = 0;
    this.dashAng = 0;
    this.dashV0 = 0;
    this.chargeSeed = rand(0, 1000);   // 蓄力小鱼的位置/黑度种子（每次蓄力换一批）
    this.trailT = 0;                   // R140：鲸冲拖尾残影的生成节流计时
    this.sfxPhase = 0;                 // R141：已播过音的阶段（0 = 洄游 / 1 = 鱼群弹 / 2 = 鲸冲）
    this.rushWarned = false;           // R141：本次蓄力是否已播过「冲刺前」预警音
    this._hpPts = null;
    sfxWhale();                        // R141：大肥鲸生成
  }
  // 4 个沿体轴排布的命中圆（覆盖 ≈ 体长 700px，与贴图尺寸匹配）
  hitPoints() {
    const Wc = CONFIG.whale;
    if (!this._hpPts) this._hpPts = Wc.hitOffsets.map(() => ({ x: 0, y: 0, r: 0 }));
    const ca = Math.cos(this.ang), sa = Math.sin(this.ang);
    for (let i = 0; i < this._hpPts.length; i++) {
      const o = this._hpPts[i], off = Wc.hitOffsets[i] * this.length;
      o.x = this.x + ca * off; o.y = this.y + sa * off; o.r = Wc.hitR;
    }
    return this._hpPts;
  }
  // 把朝向转向 want，最大 maxDeg °/s
  turnToward(want, maxDeg, dt) {
    let d = want - this.ang;
    while (d > Math.PI) d -= TAU;
    while (d < -Math.PI) d += TAU;
    const maxTurn = maxDeg * Math.PI / 180 * dt;
    this.ang += clamp(d, -maxTurn, maxTurn);
  }
  clampArena() {
    const pad = this.length * 0.4;
    this.x = clamp(this.x, pad, CONFIG.arena.width - pad);
    this.y = clamp(this.y, pad, CONFIG.arena.height - pad);
  }
  // R141：阶段编号（0 = 洄游 / 1 = 鱼群弹 / 2 = 鲸冲），阈值全部取自 CONFIG.whale
  phaseOf(frac) {
    const Wc = CONFIG.whale;
    if (frac < Wc.rushHpFrac) return 2;
    if (frac <= Wc.schoolHpFrac) return 1;
    return 0;
  }
  // R141：阶段音 —— 每次「转阶段」播一次 whale.mp3；鲸冲蓄力到「冲刺前 sfxRushLead 秒」再播一次预警音
  //   阶段可能被一记高伤直接跨两级：只对齐到当前阶段、只播一次（不会补播中间阶段）
  updatePhaseSfx(frac) {
    const Wc = CONFIG.whale;
    const ph = this.phaseOf(frac);
    if (ph > this.sfxPhase) { this.sfxPhase = ph; sfxWhale(); }
    if (this.rushState === "charge" && !this.rushWarned
      && Wc.rushChargeTime - this.rushT <= Wc.sfxRushLead) {
      this.rushWarned = true;
      sfxWhale();
    }
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    const Wc = CONFIG.whale;
    const frac = this.hp / this.maxHp;
    this.updatePhaseSfx(frac);   // R141：转阶段 / 冲刺前预警
    const m = slowMultOf(this.x, this.y, this);
    // —— 鲸冲循环（血量 <30%）——
    if (frac < Wc.rushHpFrac) {
      if (this.rushState === null) { this.rushState = "charge"; this.rushT = 0; this.chargeSeed = rand(0, 1000); this.rushWarned = false; }
      if (this.rushState === "charge") {
        // 蓄力：站定不动，实时面向「玩家以当前速度运动 0.5s 后的位置」，最大 120°/s
        this.rushT += dt;
        const tx = player.x + player.vx * Wc.rushLeadTime;
        const ty = player.y + player.vy * Wc.rushLeadTime;
        this.turnToward(Math.atan2(ty - this.y, tx - this.x), Wc.rushTurnRate, dt);
        if (this.rushT >= Wc.rushChargeTime) {
          // 冲出：冲刺距离 = 当前离玩家距离 + 600 → 1s 匀减速到 0 → v0 = 2D
          this.rushState = "dash";
          this.rushT = 0;
          this.dashAng = this.ang;
          const D = dist(this.x, this.y, player.x, player.y) + Wc.rushExtra;
          this.dashV0 = 2 * D / Wc.rushTime;
          // 冲出位置生成一个垂直冲刺方向的椭圆冲击波特效（三层粗描边）+ 冲刺震屏
          whaleFx.push({ x: this.x, y: this.y, ang: this.dashAng, t: 0, life: 0.55 });
          addShake(Wc.dashShake, Wc.dashShakeTime);
        }
        return;   // 蓄力期间不动
      }
      if (this.rushState === "dash") {
        this.rushT += dt;
        const k = 1 - this.rushT / Wc.rushTime;   // 线性匀减速 → 0
        if (k <= 0) { this.rushState = "rest"; this.rushT = 0; return; }
        const v = this.dashV0 * k;
        this.x += Math.cos(this.dashAng) * v * dt;
        this.y += Math.sin(this.dashAng) * v * dt;
        this.clampArena();
        // R140：冲刺拖尾 —— 每 trailGap 秒留一个半透明本体残影（随生命淡出）
        this.trailT -= dt;
        if (this.trailT <= 0) {
          this.trailT = Wc.trailGap;
          whaleTrail.push({ x: this.x, y: this.y, ang: this.ang, t: 0, life: Wc.trailLife });
        }
        return;
      }
      // rest：冲刺完洄游 2s，再开启下一次蓄力
      this.rushT += dt;
      this.migrate(dt, m);
      if (this.rushT >= Wc.rushRest) { this.rushState = "charge"; this.rushT = 0; this.chargeSeed = rand(0, 1000); this.rushWarned = false; }
      return;
    }
    // —— 洄游（>75% 主行为；30%~75% 时作为本体的移动方式继续）——
    this.migrate(dt, m);
    // —— 鱼群弹（30%~75%）：每 1s 两发 ——
    if (frac <= Wc.schoolHpFrac) {
      this.schoolT -= dt;
      if (this.schoolT <= 0 && enemyBullets.length < CONFIG.fx.maxEnemyBullets) {
        this.schoolT += Wc.schoolGap;
        this.fireSchool();
      }
    }
  }
  // 洄游：400px/s 追玩家，最大转向 30°/s
  migrate(dt, m) {
    const Wc = CONFIG.whale;
    this.turnToward(Math.atan2(player.y - this.y, player.x - this.x), Wc.turnRate, dt);
    const sp = Wc.speed * m;
    this.x += Math.cos(this.ang) * sp * dt;
    this.y += Math.sin(this.ang) * sp * dt;
    this.clampArena();
  }
  // 鱼群弹：1 发瞄准玩家位置 + 1 发预判玩家以当前速度运动 schoolLeadTime 秒后的位置
  fireSchool() {
    const Wc = CONFIG.whale;
    const a1 = Math.atan2(player.y - this.y, player.x - this.x);
    const px = player.x + player.vx * Wc.schoolLeadTime;
    const py = player.y + player.vy * Wc.schoolLeadTime;
    const a2 = Math.atan2(py - this.y, px - this.x);
    whaleFishes.push(new WhaleFish(this.x, this.y, a1, this));
    whaleFishes.push(new WhaleFish(this.x, this.y, a2, this));
  }
  // 本体绘制：画在场景层（海岛）之上、海水覆盖层之下（由 drawIslandScene 末尾的 drawWhaleAbove 调用），
  // 白闪 = 整张贴图染白（drawImageFlash），不是白椭圆
  drawBody() {
    const Wc = CONFIG.whale;
    const size = this.length * 1.16;          // 贴图鲸体约占画布 86% → 画布 ≈ 810 时鲸体实际 ≈ 700px
    const ang = this.ang + Math.PI / 2;       // 贴图头朝上 → 朝向修正
    const white = this.flashTimer > 0;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(ang);
    const ok = white ? drawImageFlash(IMG.whale, 0, 0, size) : drawImageFit(IMG.whale, 0, 0, size);
    if (!ok) {   // 素材未就绪兜底（深蓝长椭圆）
      ctx.fillStyle = white ? flashWhite() : "#2B3A8F";
      ctx.beginPath();
      ctx.ellipse(0, 0, this.length * 0.36, this.length * 0.17, 0, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
    // 蓄力特效：大量小鱼（fishBullet 贴图，黑度随机）朝大肥鲸汇聚
    if (this.rushState === "charge") {
      const Wp = CONFIG.whale, C = CONFIG.purgatory.whale.chargeFish;
      const k = clamp(this.rushT / Wp.rushChargeTime, 0, 1);
      const rr = C.ringR0 + (C.ringR1 - C.ringR0) * k;
      for (let i = 0; i < C.count; i++) {
        const sd = this.chargeSeed + i * 37.7;
        const a = (sd % TAU) + this.rushT * 1.6;               // 缓慢绕圈
        const d = rr * (0.72 + 0.5 * Math.abs(Math.sin(sd)));  // 各鱼半径错开
        const fs = C.size * (0.7 + 0.6 * Math.abs(Math.sin(sd * 3.1)));
        const fx = this.x + Math.cos(a) * d, fy = this.y + Math.sin(a) * d;
        if (!drawImageDark(IMG.fishBullet, fx, fy, fs, 0.3 + 0.4 * Math.abs(Math.sin(sd * 5.9)), a + Math.PI)) {
          ctx.fillStyle = "#23324A";
          ctx.beginPath(); ctx.arc(fx, fy, fs / 2, 0, TAU); ctx.fill();
        }
      }
    }
    this.drawHealthBar();
  }
  // 普通敌怪绘制循环里不画（本体在场景层之上、海水之下，见 drawIslandScene 末尾）
  draw() { /* 本体由 drawWhaleAbove 画在海岛之上、海水之下 */ }
}

// R138：把场上所有大肥鲸的本体画在场景层（海岛）之上、海水覆盖层之下 —— 压在岛上也看得见
function drawWhaleAbove() {
  if (!sceneIs("island")) return;
  drawWhaleTrail();
  for (const e of enemies) {
    if (e && e.type === "whale" && !e.dead) e.drawBody();
  }
}

// R140：鲸冲拖尾 —— 一串半透明的本体残影（越老越淡越小），冲刺时才有内容
function drawWhaleTrail() {
  if (!whaleTrail.length) return;
  const Wc = CONFIG.whale;
  const base = Wc.length * 1.16;
  for (const s of whaleTrail) {
    const alive = 1 - clamp(s.t / s.life, 0, 1);      // 1 → 0
    const size = base * (Wc.trailScale + 0.1 * (1 - alive));   // 越老越小
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.ang + Math.PI / 2);                  // 与本体同款朝向修正
    ctx.globalAlpha = Wc.trailAlpha * alive * alive;  // 二次淡出，尾巴收得干净
    if (!drawImageFit(IMG.whale, 0, 0, size)) {
      ctx.fillStyle = "#2B3A8F";
      ctx.beginPath();
      ctx.ellipse(0, 0, Wc.length * 0.36, Wc.length * 0.17, 0, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.globalAlpha = 1;   // 无头测试里 restore 是空实现，这里显式还原
}

// R139：鲸冲的冲击波 —— 多层更粗的椭圆（外层延迟启动 + 更大更淡更细，一层层推出去）
function drawWhaleFx() {
  const Wc = CONFIG.whale;
  for (const s of whaleFx) {
    const k = clamp(s.t / s.life, 0, 1);
    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.ang);            // 冲刺方向为局部 x 轴 → 长轴（y）垂直于冲刺方向
    ctx.strokeStyle = "#CFE9FF";
    for (let i = 0; i < Wc.shockLayers; i++) {
      const kk = clamp(k - i * 0.08, 0, 1);
      ctx.globalAlpha = Math.max(0, (1 - kk) * 0.85 * (1 - i * 0.2));
      ctx.lineWidth = Math.max(Wc.shockWidthMin, Wc.shockWidth * (1 - kk) * (1 - i * 0.22));
      ctx.beginPath();
      ctx.ellipse(0, 0, (30 + 90 * kk) * (1 + i * 0.16), (150 + 260 * kk) * (1 + i * 0.1), 0, 0, TAU);
      ctx.stroke();
    }
    ctx.restore();
  }
}

/* ============================================================
 * R138 炼狱迷你 boss：地宫巨石（机关地宫场景专属）
 *  · 浑身长刺的正方形巨石，边长 = 机关地宫走廊宽（scene.gong.corridor）；
 *    判定 = 中心大圆 + 四角 4 圆（覆盖正方形）。
 *  · 只沿走廊移动：每次到达一个房间中心 → 决策下一步（玩家象限里「偏移大的轴」优先，
 *    例：玩家在右下且偏右多 → 向右；选中方向没路 → 再试另一轴 → 都没路随机）。
 *    血量 >75% 移速 300 / ≤75% 400 / <25% 狂暴 600。
 *  · 不受机关（激光 / 毒炮 / 火珠）伤害，也不吃冷冻 / 冻伤减速（石头）。
 *  · 每次到达房间：轰炸必放 + 其余三种攻击随机一种：
 *    (1) 朝上下左右各射一道激光机关同款激光（0.5s，伤害 28 基础）；
 *    (2) 朝玩家发射一发毒炮机关同款毒炮（伤害 18 基础 + 同款中毒 buff）；
 *    (3) 自身房间 + 上下左右 4 个房间各瞬间生成 orbCount 颗火珠机关同款火球
 *        （伤害 24 基础 + 同款燃烧 buff）；
 *    (4) R140 轰炸（必放）：在「所在房间」内同时选 bombPoints 个爆点，每个爆点一个大范围
 *        橙色爆炸圆环 + 粒子迸射，bombDelay 后对仍站在爆点范围内的玩家结算 32 基础伤害。
 *    伤害走公共倍率链（× 难度 × 波次 × 炼狱 3 倍）。
 * ============================================================ */
class Golem extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "golem";
    const Gm = CONFIG.golem;
    this.side = CONFIG.scene.gong.corridor;   // 边长 = 走廊宽
    this.r = this.side / 2;
    this.hp = this.maxHp = Math.ceil(miniBossBaseHp("golem", Gm.hp) * difficulty * waveScale * siegeHpScale);
    this.kbResist = Gm.kbResist;
    this.scoreValue = Gm.score;
    // 石头做的：不受机关（激光 / 毒炮 / 火珠）伤害，也不吃冷冻 / 冻伤减速
    this.gongImmune = true;
    this.slowImmune = true;
    // 吸附到最近的房间中心开局
    this.room = this.nearestRoom(x, y);
    if (this.room) { this.x = this.room.cx; this.y = this.room.cy; }
    this.move = null;       // { tx, ty }：正前往的下一个房间中心
    this.laser = null;      // { t, clock, segs }：四方向激光（0.5s）
    this.bomb = null;       // R140 轰炸：{ t, dmg, pts }（生成后倒计时结算一次伤害）
    this._hpPts = null;
  }
  nearestRoom(x, y) {
    let best = null, bd = Infinity;
    for (const r of gongRooms) {
      const d = dist(x, y, r.cx, r.cy);
      if (d < bd) { bd = d; best = r; }
    }
    return best;
  }
  // 判定 = 中心大圆（内切）+ 四角 4 圆（盖住正方形四角）
  hitPoints() {
    const s = this.side;
    if (!this._hpPts) {
      this._hpPts = [
        { fx: 0, fy: 0, r: 0.5 },
        { fx: 0.25, fy: 0.25, r: 0.37 }, { fx: -0.25, fy: 0.25, r: 0.37 },
        { fx: 0.25, fy: -0.25, r: 0.37 }, { fx: -0.25, fy: -0.25, r: 0.37 }
      ].map(o => ({ x: 0, y: 0, r: 0, fx: o.fx, fy: o.fy, fr: o.r }));
    }
    for (const o of this._hpPts) {
      o.x = this.x + o.fx * s; o.y = this.y + o.fy * s; o.r = o.fr * s;
    }
    return this._hpPts;
  }
  // 伤害公共倍率链：基础 × 难度 × 波次 × 炼狱 3 倍 × 攻城分区（兼容）
  dmgOf(base) {
    return Math.round(base * difficulty * waveDmgScale * purgDmgMult() * (this.siegeDmg || 1));
  }
  // 移速三档：血量 > 75% 慢速 / ≤ 75% 快速 / < 25% 狂暴
  speedNow(frac) {
    const Gm = CONFIG.golem;
    if (frac > Gm.speedHpFrac) return Gm.speedHigh;
    if (frac > Gm.speedRageHpFrac) return Gm.speedLow;
    return Gm.speedRage;
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    // 激光机关持续结算（0.5s）
    if (this.laser) this.updateLaser(dt);
    // R140 轰炸：延迟结算（bombDelay 内跑出爆点范围就躲掉了）
    if (this.bomb) this.updateBomb(dt);
    const frac = this.hp / this.maxHp;
    const sp = this.speedNow(frac) * slowMultOf(this.x, this.y, this);
    if (!this.room || !gongL) return;   // 不在地宫（异常情况）：原地不动
    if (!this.move) this.decide();
    if (this.move) {
      const remain = dist(this.x, this.y, this.move.tx, this.move.ty);
      const step = sp * dt;
      if (remain <= step) {
        this.x = this.move.tx; this.y = this.move.ty;
        this.room = gongRoomAt(this.x, this.y) || this.room;
        this.move = null;
        this.attack();   // 每次到达一个房间 → 随机释放一种攻击
      } else {
        const a = Math.atan2(this.move.ty - this.y, this.move.tx - this.x);
        this.x += Math.cos(a) * step;
        this.y += Math.sin(a) * step;
      }
    }
  }
  // 房间决策：先看玩家在哪个象限，再按「偏移量大的轴」优先
  // 例：玩家在右下且偏右的量 > 偏下的量 → 下一步向右；选中方向没路 → 再试另一轴 → 四面都没路就原地
  decide() {
    const L = gongL, G = CONFIG.scene.gong;
    if (!L || !this.room) return;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];   // 右 / 左 / 下 / 上
    const dx = player.x - this.x, dy = player.y - this.y;
    const hDir = [dx >= 0 ? 1 : -1, 0];
    const vDir = [0, dy >= 0 ? 1 : -1];
    const pref = Math.abs(dx) >= Math.abs(dy) ? [hDir, vDir] : [vDir, hDir];
    const has = (d) => {
      const i = this.room.i + d[0], j = this.room.j + d[1];
      return i >= 0 && i < L.nx && j >= 0 && j < L.ny;
    };
    let pick = null;
    if (has(pref[0])) pick = pref[0];
    else if (has(pref[1])) pick = pref[1];
    else {
      const rest = dirs.filter(d => !pref.some(p => p[0] === d[0] && p[1] === d[1]) && has(d));
      if (rest.length) pick = rest[Math.floor(Math.random() * rest.length)];
    }
    if (!pick) return;   // 四面都没路（网格 1×1 时）：原地
    this.move = { tx: this.room.cx + pick[0] * G.pitch, ty: this.room.cy + pick[1] * G.pitch };
  }
  // 到达房间：轰炸必放 + 其余三种攻击随机一种（R140 修正：轰炸不是四选一里的一个选项）
  attack() {
    this.fireGolemBomb();
    const roll = Math.random();
    if (roll < 1 / 3) this.fireGolemLaser();
    else if (roll < 2 / 3) this.fireGolemVenom();
    else this.fireGolemOrbs();
  }
  // (1) 朝上下左右各射一道激光机关同款激光（撞墙反射一次），持续 0.5s
  fireGolemLaser() {
    const G = CONFIG.scene.gong;
    const segs = [];
    for (const d of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
      const a = gongRayWalk(this.x, this.y, d[0], d[1], G.laser.maxSeg, G.laser.step);
      segs.push({ x1: this.x, y1: this.y, x2: a.x, y2: a.y });
      if (!a.out) {
        let rdx = d[0], rdy = d[1];
        if (a.vert) rdx = -rdx;
        if (a.horz) rdy = -rdy;
        const b = gongRayWalk(a.x, a.y, rdx, rdy, G.laser.maxSeg, G.laser.step);
        segs.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
      }
    }
    this.laser = { t: CONFIG.golem.laserTime, clock: 0, segs: segs };
  }
  updateLaser(dt) {
    const Lz = CONFIG.scene.gong.laser;
    this.laser.t -= dt;
    this.laser.clock += dt;
    if (this.laser.t <= 0) { this.laser = null; return; }
    const halfW = Lz.width / 2;
    if (!playerDead && player.invincible <= 0) {
      for (const s of this.laser.segs) {
        if (distToSeg(player.x, player.y, s.x1, s.y1, s.x2, s.y2) <= halfW + CONFIG.player.coreRadius) {
          const dealt = player.takeDamage(this.dmgOf(CONFIG.golem.laserDamage), true, null);
          if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
          break;
        }
      }
    }
  }
  // (2) 毒炮机关同款毒炮（伤害 18 基础 + 同款中毒 buff）
  fireGolemVenom() {
    const a = Math.atan2(player.y - this.y, player.x - this.x);
    gongShots.push(new VenomMissile(this.x, this.y, Math.cos(a), Math.sin(a), this.dmgOf(CONFIG.golem.venomDamage)));
  }
  // (3) 火珠机关同款火球：自身房间 + 上下左右 4 个房间各瞬间生成 orbCount 颗（伤害 24 基础 + 同款燃烧 buff）
  fireGolemOrbs() {
    const G = CONFIG.scene.gong, Gm = CONFIG.golem;
    const dmg = this.dmgOf(Gm.orbDamage);
    const spread = G.room / 2 * 0.6;
    const targets = [this.room];
    for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (targets.length >= Gm.orbRooms) break;
      const r = gongRooms.find(o => o.i === this.room.i + d[0] && o.j === this.room.j + d[1]);
      if (r) targets.push(r);
    }
    for (const rm of targets) {
      for (let i = 0; i < Gm.orbCount; i++) {
        const ox = rm.cx + rand(-spread, spread), oy = rm.cy + rand(-spread, spread);
        const a = rand(0, TAU);
        // 弹体的反弹边界以「房间中心」为锚（传一个房间锚点对象即可复用机关火球的房间反弹逻辑）
        gongShots.push(new FireOrb(ox, oy, Math.cos(a), Math.sin(a), { x: rm.cx, y: rm.cy }, dmg));
      }
    }
  }
  // (4) R140 轰炸：轰炸范围 = 整个正方形房间（600×600）—— bombPoints 个爆点撒满全房
  //     每个爆点一个橙色爆炸圆环 + 粒子迸射；伤害在 bombDelay 后结算（updateBomb），
  //     只对仍站在任一爆点范围内的玩家结算一次
  fireGolemBomb() {
    const Gm = CONFIG.golem, G = CONFIG.scene.gong;
    if (!this.room) return;
    sfxGolemBomb();   // R141：轰炸房间的音效（与首个爆炸圆环同一帧）
    const dmg = this.dmgOf(Gm.bombDamage);
    // 爆点撒满整个房间：pad = 房间半边长（600×600 的边到边全覆盖）
    const pad = G.room / 2;
    const pts = [];
    for (let i = 0; i < Gm.bombPoints; i++) {
      const bx = this.room.cx + rand(-pad, pad);
      const by = this.room.cy + rand(-pad, pad);
      pts.push({ x: bx, y: by });
      rings.push(new BombRing(bx, by, Gm.bombMaxR, Gm.bombLife, i * 0.012));   // 略错开一点，别糊成一坨
      for (let k = 0; k < Gm.bombParticles; k++) {
        const a = rand(0, TAU), sp = rand(70, 340);
        particles.push(new Particle(bx, by, Math.cos(a) * sp, Math.sin(a) * sp,
          rand(0.22, 0.55), k % 3 === 0 ? "#FFD9A0" : Gm.bombColor, rand(2.5, 5.5)));
      }
    }
    this.bomb = { t: Gm.bombDelay, dmg: dmg, pts: pts };
    addShake(Gm.bombShake, Gm.bombLife);
  }
  updateBomb(dt) {
    const Gm = CONFIG.golem;
    if (!this.bomb) return;
    this.bomb.t -= dt;
    if (this.bomb.t > 0) return;
    const b = this.bomb;
    this.bomb = null;
    if (playerDead || player.invincible > 0) return;
    for (const p of b.pts) {
      if (dist(player.x, player.y, p.x, p.y) <= Gm.bombRadius + CONFIG.player.coreRadius) {
        const dealt = player.takeDamage(b.dmg, true, null);
        if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
        break;   // 整片轰炸只结算一次伤害
      }
    }
  }
  draw() {
    const white = this.flashTimer > 0;
    const s = this.side, h = s / 2;
    ctx.save();
    ctx.translate(this.x, this.y);
    // 石身：正方形（深灰）+ 描边
    ctx.fillStyle = white ? flashWhite() : "#4A4A52";
    ctx.strokeStyle = white ? flashWhite() : "#26262C";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.rect(-h, -h, s, s);
    ctx.fill();
    ctx.stroke();
    // 浑身长刺：每边 5 根三角形（白闪时整片变白）
    ctx.fillStyle = white ? flashWhite() : "#6A6A74";
    const n = 5, len = 26;
    // 每边：u = 沿边方向，n = 外法线
    const edges = [
      { u: [0, 1], n: [1, 0] },    // 右
      { u: [0, 1], n: [-1, 0] },   // 左
      { u: [1, 0], n: [0, 1] },    // 下
      { u: [1, 0], n: [0, -1] }    // 上
    ];
    for (let e2 = 0; e2 < 4; e2++) {
      const ux = edges[e2].u[0], uy = edges[e2].u[1];
      const nrm = edges[e2].n;
      for (let i = 0; i < n; i++) {
        const t0 = -h + s * (i + 0.5) / n;
        const txp = ux * t0 + nrm[0] * (h + len), typ = uy * t0 + nrm[1] * (h + len);
        const p1x = ux * (t0 - 12) + nrm[0] * h, p1y = uy * (t0 - 12) + nrm[1] * h;
        const p2x = ux * (t0 + 12) + nrm[0] * h, p2y = uy * (t0 + 12) + nrm[1] * h;
        ctx.beginPath();
        ctx.moveTo(p1x, p1y); ctx.lineTo(txp, typ); ctx.lineTo(p2x, p2y);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
    // 激光（四方向，世界坐标）
    if (this.laser) this.drawLaser();
    this.drawHealthBar();
  }
  drawLaser() {
    const Lz = CONFIG.scene.gong.laser;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const s of this.laser.segs) {
      ctx.strokeStyle = Lz.color;
      ctx.globalAlpha = 0.30;
      ctx.lineWidth = Lz.width * 2.1;
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.lineWidth = Lz.width;
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = Lz.width * 0.4;
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
      ctx.strokeStyle = Lz.color;
    }
    ctx.restore();
  }
}

// —— TITAN 巨怪：缓慢逼近，周期性释放弹幕招式（放招时站定不动）——
class Titan extends Enemy {
  constructor(x, y) {
    super(x, y);
    this.type = "titan";
    const T = CONFIG.titan;
    this.r = T.radius;
    this.hp = this.maxHp = Math.ceil(miniBossBaseHp("titan", T.hp) * difficulty * waveScale * siegeHpScale); // 血量 × 难度 × 波次成长 × 攻城分区倍率（炼狱固定基础血量，不翻 8 倍）
    this.kbResist = T.kbResist; // 巨怪：击退抗性 90%
    this.skillTimer = T.skillInterval * rand(0.6, 1); // 首次放招稍作等待
    this.casting = null; // 正在释放的招式 {type, shotsLeft, shotTimer, interval}
    this.scoreValue = T.score;
    // R117 炼狱：血量 ≤75% 后进入「追击 / 静止弹幕」两行为循环
    this.purgMode = null;   // null = 原行为；"chase" / "rain"
    this.purgT = 0;         // 当前行为已持续时间
    this.purgVx = 0; this.purgVy = 0; // 追击时的速度（阻尼用）
    this.purgFireT = 0;     // 追击期「每秒一颗大子弹」计时
    this.purgRain = null;   // 静止弹幕状态 {round, group, timer}
    this.purgDR = 0;        // 当前减伤（0.5 = 减 50%）
  }
  // 受到伤害：炼狱静止行为期间有 50% 减伤（返回值为父类的实际结算结果）
  takeHit(damage, dirX, dirY, hit, kbForce = 0, sparkColor = null) {
    if (this.purgDR > 0 && this.purgMode === "rain") damage = Math.max(1, Math.round(damage * (1 - this.purgDR)));
    return super.takeHit(damage, dirX, dirY, hit, kbForce, sparkColor);
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    const T = CONFIG.titan;
    // R117 炼狱：血量降到 75% 以下 → 改为两行为循环
    if (purgatoryRun) {
      const P = CONFIG.purgatory.titan;
      if (this.purgMode === null && this.hp <= this.maxHp * P.phaseHpFrac) {
        this.purgMode = "chase";
        this.purgT = 0;
        this.purgVx = 0; this.purgVy = 0;
        this.purgFireT = P.chaseBulletGap;
        this.casting = null;
        return;
      }
      if (this.purgMode) { this.updatePurg(dt, P); return; }
    }
    if (this.casting) {
      // 放招期间站定不动，按间隔逐发子弹；放招时间不计入 5s 间隔
      this.casting.shotTimer -= dt;
      if (this.casting.shotTimer <= 0) {
        this.casting.shotTimer += this.casting.interval;
        this.castShot(this.casting.type);
        if (--this.casting.shotsLeft <= 0) {
          this.casting = null;
          this.skillTimer = T.skillInterval; // 放完招才开始计下一个 5s
        }
      }
      return; // 放招时不移动
    }
    // 缓慢直线逼近玩家（麻痹电场减速）
    const dx = player.x - this.x, dy = player.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    const m = slowMultOf(this.x, this.y, this);
    this.x += dx / d * T.speed * m * dt;
    this.y += dy / d * T.speed * m * dt;
    // 计时到 → 随机选择招式开始释放
    this.skillTimer -= dt;
    if (this.skillTimer <= 0) {
      const type = Math.random() < 0.5 ? "burst" : "ring";
      this.casting = {
        type,
        shotsLeft: type === "burst" ? T.burstCount : T.ringCount,
        shotTimer: 0,
        interval: type === "burst" ? T.burstInterval : T.ringInterval
      };
    }
  }
  castShot(type) {
    if (enemyBullets.length >= CONFIG.fx.maxEnemyBullets) return;
    const T = CONFIG.titan;
    if (type === "burst") {
      // 招式1：朝玩家方向连发，发射角 ±10° 浮动（属性同射手子弹，颜色紫红）
      const base = Math.atan2(player.y - this.y, player.x - this.x);
      const a = base + rand(-T.burstSpread, T.burstSpread);
      enemyBullets.push(new EnemyBullet(
        this.x, this.y, Math.cos(a), Math.sin(a),
        CONFIG.shooter.bulletSpeed, Math.round(CONFIG.shooter.bulletDamage * difficulty * waveDmgScale * purgDmgMult() * (this.siegeDmg || 1)), "#C724B5"
      ));
    } else {
      // 招式2：随机方向大子弹（半径 8、速度 200、可边界反弹 2 次；外观 = 由中心向四周变透明的圆）
      const a = rand(0, TAU);
      enemyBullets.push(new EnemyBullet(
        this.x, this.y, Math.cos(a), Math.sin(a),
        T.ringBulletSpeed, Math.round(CONFIG.shooter.bulletDamage * difficulty * waveDmgScale * purgDmgMult() * (this.siegeDmg || 1)), "#C724B5", T.ringBounces, T.ringBulletRadius,
        "circle", true
      ));
    }
  }
  /* —— R117 炼狱：两行为循环 ——
   * 行为一 chase（10s）：追踪「玩家以目前速度移动 2s 后的位置」，加速度 500、阻尼 0.7；每 1s 一颗大子弹
   * 行为二 rain ：静止 + 50% 减伤，8 轮 × 每轮 15 组 × 每组 4 颗四周均匀发射；
   *               组间隔 0.04s、轮间隔 0.5s、每轮首组朝向随机、之后每组顺时针 +3°；
   *               子弹 200px/s 初速 + 800px/s² 加速度。 */
  updatePurg(dt, P) {
    const dmgOf = () => Math.round(CONFIG.shooter.bulletDamage * difficulty * waveDmgScale * purgDmgMult() * (this.siegeDmg || 1));
    if (this.purgMode === "chase") {
      this.purgDR = 0;
      this.purgT += dt;
      // 目标点：玩家以当前速度移动 chaseLeadTime 秒后的位置
      const tx = player.x + player.vx * P.chaseLeadTime;
      const ty = player.y + player.vy * P.chaseLeadTime;
      let ax = tx - this.x, ay = ty - this.y;
      const len = Math.hypot(ax, ay) || 1;
      ax = ax / len * P.chaseAccel;
      ay = ay / len * P.chaseAccel;
      // 速度积分 + 阻尼（每秒衰减到 chaseDamping 倍）
      this.purgVx += ax * dt;
      this.purgVy += ay * dt;
      const keep = Math.pow(P.chaseDamping, dt);
      this.purgVx *= keep; this.purgVy *= keep;
      this.x += this.purgVx * dt;
      this.y += this.purgVy * dt;
      // 每 chaseBulletGap 秒朝玩家发射一颗大子弹
      this.purgFireT -= dt;
      if (this.purgFireT <= 0 && enemyBullets.length < CONFIG.fx.maxEnemyBullets) {
        this.purgFireT += P.chaseBulletGap;
        const a = Math.atan2(player.y - this.y, player.x - this.x);
        enemyBullets.push(new EnemyBullet(this.x, this.y, Math.cos(a), Math.sin(a),
          CONFIG.titan.ringBulletSpeed, dmgOf(), "#C724B5", 0, CONFIG.titan.ringBulletRadius, "circle", true));
      }
      if (this.purgT >= P.chaseTime) {
        this.purgMode = "rain";
        this.purgT = 0;
        this.purgVx = 0; this.purgVy = 0;
        this.purgDR = P.restingDR;
        this.purgRain = { round: 0, group: 0, timer: 0, baseAng: rand(0, TAU) };
      }
      return;
    }
    // 行为二：静止弹幕（原地不动，减伤保持）
    this.purgDR = P.restingDR;
    const R = this.purgRain;
    R.timer -= dt;
    while (R.timer <= 0) {
      // 同屏子弹余量不足就先不发（否则一组只挤进几颗 → 看起来是「零散子弹」而不是完整环形）
      if (enemyBullets.length + P.ringPerGroup > CONFIG.fx.maxEnemyBullets) { R.timer += 0.05; return; }
      if (R.group === 0) R.baseAng = rand(0, TAU);        // 每轮首组朝向随机
      const ang = R.baseAng + R.group * (P.ringTurnDeg * Math.PI / 180); // 每组顺时针偏转 3°
      this.purgRingVolley(ang, P, dmgOf());
      R.group++;
      if (R.group >= P.ringGroups) {
        R.group = 0;
        R.round++;
        R.timer += P.ringRoundGap;
        if (R.round >= P.ringRounds) {
          // 一轮弹幕结束 → 回到行为一
          this.purgMode = "chase";
          this.purgT = 0;
          this.purgDR = 0;
          this.purgFireT = P.chaseBulletGap;
          this.purgRain = null;
          return;
        }
      } else {
        R.timer += P.ringGroupGap;
      }
    }
  }
  // 一次性向四周均匀发射 ringPerGroup 颗（带初速与加速度）；半径与射手子弹一致、实心绘制（不淡化边缘）
  purgRingVolley(baseAng, P, dmg) {
    const n = P.ringPerGroup;
    for (let i = 0; i < n; i++) {
      const a = baseAng + i * TAU / n;
      const b = new EnemyBullet(this.x, this.y, Math.cos(a), Math.sin(a),
        P.ringBulletSpeed, dmg, "#C724B5", 0, CONFIG.shooter.bulletRadius, "circle", false);
      b.accel = P.ringBulletAccel; // 由 EnemyBullet.update 读取：沿飞行方向加速
      enemyBullets.push(b);
    }
  }
  draw() {
    const white = this.flashTimer > 0;
    // 巨怪本体：实心紫红大圆 + 深色内圈
    ctx.fillStyle = white ? flashWhite() : "#C724B5";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, TAU);
    ctx.fill();
    if (!white) {
      ctx.strokeStyle = "rgba(0,0,0,0.4)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r - 3, 0, TAU);
      ctx.stroke();
    }
    this.drawHealthBar();
  }
}

/* ============================================================
 * BOSS 霓虹之灵：闪光 / 彩虹弹 / 绚丽彩虹五角星 / 空灵长枪
 * ============================================================ */

// 彩虹色工具：hue 0~360
const hslColor = (hue, sat = 95, light = 62, alpha = 1) =>
  `hsla(${((hue % 360) + 360) % 360}, ${sat}%, ${light}%, ${alpha})`;

// 十六进制颜色 → rgba（alpha 0~1）；供径向渐变等需要同色不同透明度的场景
const withAlpha = (hex, alpha) => {
  let h = String(hex).replace("#", "");
  if (h.length === 3) h = h.split("").map(c => c + c).join("");
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

/* ============================================================
 * 游戏版本
 * 版本号展示：规则页「存档常见问题」/ 存档页右上角 / 导出的存档文件（gameVersion）
 * 注意：这是「游戏版本」，与「存档格式版本」SAVE_VERSION 是两回事，别混用。
 * ============================================================ */
const GAME_VERSION = "1.6";

/* ============================================================
 * 游戏状态
 * ============================================================ */
const STATE = { START: 0, PLAYING: 1, OUTRO: 2, GAME_OVER: 3, PAUSED: 4, RULES: 5, CONTROLS: 7, LEVELUP: 8, WEAPON_SELECT: 11, ACHIEVEMENTS: 13, SAVE: 14, SKINS: 15, EQUIP: 16, LEVEL_DETAIL: 17, EXCHANGE: 18, SCENE: 19, MODE_SELECT: 20, ANMIAN_END: 21 };
let state = STATE.START;
let globalTime = 0;        // 全局时间（用于界面闪烁动画）
let exitNoticeT = 0;       // 「退出游戏」失败提示剩余时间 (s)（浏览器禁止脚本关页时显示，引导玩家手动关闭）
let outroTimer = 0;        // 收尾计时（s）
let playerDead = false;    // 玩家已阵亡（收尾/结算期间不再绘制玩家本体）
// —— 结算页奖励（R115）：死亡时按玩法入账金点，结算页数字滚动+金粒子特效 ——
let settleGold = 0;        // 额外金点奖励总额
let settleGoldShown = 0;   // 当前滚动显示值
let settleGoldT = 0;       // 滚动计时 (s)
let settleGoldDone = false; // 数字是否已滚到位（到位才爆金粒子）
let settleSparks = [];     // 金粒子池（屏幕坐标）
let settlePurgCrystal = 0; // R117：炼狱结算额外红晶标数量（>0 才在奖励行右侧显示）
// —— 炼狱模式（R117）：开关 / 滑块动画 / 起始波输入 / 迷你 boss 计数 ——
let purgatoryOn = false;       // 玩家在首页菜单里选中的是否为「炼狱」（需解锁才能选中）
let purgatoryUnlockedEver = false; // 炼狱是否已「永久解锁」（一旦解锁，之后武器降级也不回锁）
let purgatorySlideT = 0;       // 滑块位置动画进度 0 = 普通，1 = 炼狱（按时间线性插值到目标）
let purgatoryRun = false;      // 本局是否按炼狱规则进行（开局时从 purgatoryOn 拷贝，局中不变）
let purgatoryStartWave = 1;    // 本局起始波（自定起始波；攻城恒为 1）
let purgatoryWavesPassed = 0;  // 本局「经过的波数」= 最终波 - 起始波（结算按此口径）
let purgatoryLockedTipT = 0;   // 「需要满级武器」提示的剩余显示时间 (s)
// R120：首页「普通 → 炼狱」切换特效（红闪 + 标题变体）
let purgFlashT = 0;            // 屏幕红闪剩余时间 (s)，0 = 不显示
let purgTitleHeld = false;     // 标题是否处于「全新的旅途。」变体（= 首页选中炼狱；切回普通立刻变回「征戮」）
let miniBossKills = 0;         // 本局已刷出的迷你 boss 个数（统计用；R146 起不再参与抽取规则）
let miniBossLockWall = null;   // 攻城炼狱：当前因 10% 锁血而禁止继续受伤的墙（击败迷你 boss 后释放）
// 起始波输入框（非攻城玩法开局弹出）
let startWavePromptOn = false; // 输入框是否显示（显示时冻结游戏逻辑）
let startWavePromptFor = null; // 确认后要从哪个玩法开局（"classic" / "item" / "night"）
let startWaveNextState = STATE.PLAYING; // 输入框关闭后要恢复的目标（实际上总是直接开局）
let startWaveText = "";        // 玩家已输入的字符
let startWaveMsg = "";         // 输入非法时的提示
let startWaveMsgTimer = 0;     // 提示剩余时间 (s)
let startWavePromptT = 0;      // 弹层淡入进度计时 (s)
let startWaveMaxRecord = 0;    // 当前玩法炼狱最高「经过波数」纪录（输入上限 = 该值）

// —— 键位绑定（localStorage 持久化，首页-设置中自定义）——
const KEYBINDS_KEY = "zhenglu_keybinds";
let keyBinds = {
  dash: CONFIG.controls.dash,
  shield: CONFIG.controls.shield,
  phantom: CONFIG.controls.phantom,
  pause: CONFIG.controls.pause,
  restart: CONFIG.controls.restart
};
try {
  const savedBinds = JSON.parse(localStorage.getItem(KEYBINDS_KEY) || "null");
  if (savedBinds && typeof savedBinds === "object") Object.assign(keyBinds, savedBinds);
  // 迁移：旧存档里还没有 phantom（「幻影护符」）键位 —— 若举盾仍留在「旧默认 F」，
  // 就把它挪到新默认（右键），把 F 让给幻影护符，避免两个设置抢同一个键。
  // 注意：这里不能调用 saveKeyBinds()（它依赖在其后声明的 storageWriteLocked，会 TDZ 报错），直接写盘。
  if (savedBinds && typeof savedBinds === "object" && savedBinds.phantom === undefined && keyBinds.shield === "f") {
    keyBinds.shield = CONFIG.controls.shield;
    try { localStorage.setItem(KEYBINDS_KEY, JSON.stringify(keyBinds)); } catch (e) { /* 写入失败静默忽略 */ }
  }
  // 迁移：举盾默认键 G → 鼠标右键（v1.3 起 guard 已拦掉右键默认行为，右键可以安全用作游戏按键）。
  // 只迁移「还停留在旧默认 G」的存档；玩家自定义过的其它键不动。
  if (savedBinds && typeof savedBinds === "object" && savedBinds.shield !== undefined && savedBinds.shield === "g" && CONFIG.controls.shield === "mouse2") {
    keyBinds.shield = "mouse2";
    try { localStorage.setItem(KEYBINDS_KEY, JSON.stringify(keyBinds)); } catch (e) { /* 写入失败静默忽略 */ }
  }
  delete keyBinds.dashMode;   // R135：冲刺模式改成设置页的下拉选项，旧存档里的切换键字段直接丢弃
} catch (e) { /* 读取失败用默认值 */ }
function saveKeyBinds() {
  if (storageWriteLocked) return;
  try { localStorage.setItem(KEYBINDS_KEY, JSON.stringify(keyBinds)); } catch (e) { /* 写入失败静默忽略 */ }
}

/* —— R135：游戏设置（音量 / 冲刺模式 / 武器特效不透明度 / 震屏）——
 * 与键位同级的第二条 localStorage 记录：进出游戏、重开浏览器都保留。
 * 读取时机与键位一致（启动 + 每次开局 reloadStorageState），见 loadSettings()。 */
const SETTINGS_KEY = "zhenglu_settings";
// R145：设置存档版本 —— 升到 v2（音量默认 80% 等新默认值）。老版本存档（无 v 或 v≠2）打开游戏一律重置为新默认，
//   用户改过之后 saveSettings 会写入 v=2，之后的存档照常保留。
const SETTINGS_VERSION = 2;
let userSettings = Object.assign({}, CONFIG.controls.defaults);
function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
    if (raw && typeof raw === "object" && raw.v === SETTINGS_VERSION) {
      // 逐项校验类型与范围：坏存档（手改 / 旧版本）不能把游戏搞出 NaN 或除零
      if (typeof raw.volume === "number" && isFinite(raw.volume)) userSettings.volume = clamp(raw.volume, 0, 1);
      if (raw.dashMode === "cursor" || raw.dashMode === "move") userSettings.dashMode = raw.dashMode;
      if (typeof raw.weaponFxAlpha === "number" && isFinite(raw.weaponFxAlpha)) userSettings.weaponFxAlpha = clamp(raw.weaponFxAlpha, 0, 1);
      if (typeof raw.shakeOn === "boolean") userSettings.shakeOn = raw.shakeOn;
    }
  } catch (e) { /* 读取失败保持默认值 */ }
}
function saveSettings() {
  if (storageWriteLocked) return;
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(Object.assign({ v: SETTINGS_VERSION }, userSettings))); } catch (e) { /* 写入失败静默忽略 */ }
}
loadSettings();
// 冲刺方向模式：player.dashMode 用 1（朝光标）/ 2（沿移动方向）两个数值
function dashModeValue() { return userSettings.dashMode === "move" ? 2 : 1; }
// 玩家武器 / 弹幕 / 特效的绘制不透明度（1 = 原样；<1 走离屏合成）
function weaponFxAlpha() { return clamp(userSettings.weaponFxAlpha, 0, 1); }
let bindingAction = null;  // 正在等待绑定新按键的设置（null = 未在绑定中）
// 按键显示名美化
function keyLabel(k) {
  const map = { " ": "Space", shift: "Shift", control: "Ctrl", alt: "Alt", escape: "Esc", enter: "Enter", mouse2: "右键",
    arrowup: "↑", arrowdown: "↓", arrowleft: "←", arrowright: "→" };
  return map[k] || (k.length === 1 ? k.toUpperCase() : k);
}

// —— 模式与玩法（必须在构造 Player 之前声明：Player.reset 会按玩法决定出生点）——
let gameMode = "survival";    // survival 生存模式 | boss 挑战模式
let playStyle = "classic";    // 生存玩法：classic 经典（经验升级）| item 道具 | siege 攻城
let trainingMode = false;     // 训练场（规则第 1 页「点我熟悉操作」进入）：空地练习键位，无刷怪/Boss/波次/经验
// 测试场（装备页「测试场」按钮进入）：同为空旷训练场，额外放置一个可调参数的圆形靶子用于试武器伤害。
// 与训练场的区别：不跑沉浸式教学（无对话框/动作推进），改为显示靶子数据面板。
let testRangeOn = false;
let trainingTarget = null;    // 测试场靶子（非 Enemy 实体，单独登记进判定网格，见 rebuildEnemyGrid）
let testSliderDrag = null;    // 正在拖动的测试场滑杆："radius" | "contact" | null
let bossType = "eye";         // 当前挑战的 Boss：eye 凝视之瞳 | worm 灭生灾虫 | spirit 霓虹之灵
let itemWeapon = "blade";     // 道具玩法开局选择的武器（R 重开时沿用；兜底 = 初始武器）

let player = new Player();
let playerBullets = [];
let enemyBullets = [];
let enemies = [];
let particles = [];
let rings = [];
let swings = [];           // 能量剑挥砍特效
let swordWaves = [];       // 剑气弹体（道具玩法「剑气」）
let frostMists = [];       // R122 凛冽：冰雾团（每次挥舞生成）
let frostWaves = [];       // R122 凛冽：玩家版寒霜波（4 级 / 「雪花之舞」）
let beams = [];            // 激光炮光束特效
let damageTexts = [];      // 伤害跳字
// 风暴战士落雷：stormStrikes = 待落雷（死亡位置 + 记录的玩家位置 + 倒计时）；
// lightningBolts = 活动中的四分支闪电（推进头 + 可伤害玩家的残留轨迹）
let stormStrikes = [];
let lightningBolts = [];
let skinFx = [];           // 皮肤受击特效（纯视觉：雷劈 / 毒雾 / 彩虹，只画不结算伤害）
// —— 装备系统：玩家侧实体 ——
let playerThunders = [];   // 雷霆万钧：四分支闪电（沿轨迹电击敌怪）
let scytheBlades = [];     // 猎命镰刀：抛出的自转刀片（大刀片 + 分裂后的小刀片）
let spears = [];           // 至尊征戮之矛：毁世长矛（无限穿透，沿途每 0.1s 爆炸一次）
let spearBooms = [];       // 至尊征戮之矛：沿途爆炸冲击环（纯视觉）
let miniVortex = null;     // 黑漩：按住左键期间存在的迷你暗影漩涡（松开炸裂消失；全局唯一）
let frostBursts = [];      // 寒冰屏障：受击冰爆特效（伤害在触发瞬间已结算）
let blastRings = [];       // 幻灵死亡自爆冲击环（纯视觉：伤害在死亡瞬间已结算）

// —— 道具玩法（仅生存-道具玩法生效）——
let fieldItems = [];          // 场上可拾取道具
let inventory = {};           // 背包：{ 道具kind: 数量 }
let invOrder = [];            // 背包槽位顺序（最多 inventorySlots 种）
let shockFields = [];         // 麻痹球电场 { x, y, r, life }
let ironSkinTimer = 0;        // 铁皮药剂剩余时间 (s)
let magnetTimer = 0;          // 超级磁铁剩余时间 (s)
let rampageTimer = 0;         // 所向披靡剩余时间 (s)：恒速冲向光标 + 免伤 + 秒杀接触
// —— buff（Buff 系统）剩余时间 ——
let poisonTimer = 0;          // 中毒 (s)：-1HP/s 且暂停生命自然恢复（灭生灾虫毒雾）
let chillTimer = 0;           // 冷冻 (s)：移速 -35%（雪花精接触伤害 / 寒霜波）
let chargedTimer = 0;         // 带电 (s)：-3HP/s + 暂停自然恢复 + 身上喷风暴战士同款粒子（风暴战士接触 / 闪电）
let burnTimer = 0;            // 燃烧 (s)：-2HP/s + 暂停自然恢复（机关地宫「火珠」命中）
let suffocating = false;      // 海岛「窒息」标记：为 true 时暂停生命自然恢复（掉血在 updateIslandScene 里直接结算）
let invFullMsgCd = 0;         // 「背包已满」提示冷却 (s)：避免站在道具上时每帧刷屏

// —— DPS 统计：队列维护过去 1s 玩家造成的伤害 ——
// 只在「玩家造成伤害」的那一刻刷新显示数字；没有新伤害时保留上一次的 DPS 数字（不随窗口衰减归零）
let dmgLog = [];           // { t: playTime, d: 伤害值 }
let dps = 0;               // 当前 DPS（最近一次造成伤害时，过去 1s 的伤害总和）
function recordPlayerDamage(d) {
  dmgLog.push({ t: playTime, d });
  // 剔除超过 1s 的旧记录，并只在本次伤害发生时重算 DPS
  while (dmgLog.length > 0 && dmgLog[0].t < playTime - 1) dmgLog.shift();
  dps = dmgLog.reduce((s, e) => s + e.d, 0);
}

// —— 本局当前得分 ——
// 攻城玩法：得分 = 杀怪得分 + 核心水晶承伤（水晶挨打越多分数越高）；其余模式就是杀怪得分
function currentScore() {
  if (inSiege() && siegeCrystal) return score + Math.max(0, Math.round(siegeCrystal.totalDamage));
  if (inNight() && darkVortex) return score + Math.max(0, Math.round(darkVortex.damageTaken)); // 暗夜鬼行：得分 = 积分 + 漩涡承伤
  return score;
}

// —— 历史最高分（localStorage 持久化）——
// 生存模式三种玩法分开记录（classic / item / siege），挑战模式（Boss）另用一份；
// highScore 是「当前这一局所属榜单」的镜像（HUD / 结算页直接读它），开新局时由 syncHighScore() 同步。
const HIGH_SCORES_KEY = "zhenglu_highscores";   // 四种玩法最高分：{ classic, item, siege, night }
const PLAY_STYLE_IDS = ["classic", "item", "siege", "night"];
let highScores = { classic: 0, item: 0, siege: 0, night: 0 };
let highScore = 0;                              // 当前局对应榜单的最高分
try {
  const raw = localStorage.getItem(HIGH_SCORES_KEY);
  if (raw) {
    const d = JSON.parse(raw) || {};
    for (const s of PLAY_STYLE_IDS) highScores[s] = Number(d[s]) || 0;
  }
} catch (e) { /* 隐私模式等场景下读取失败则视为 0 */ }
highScore = boardHighScore(); // 首页显示用：指向当前玩法榜
/* ============================================================
 * 写盘闸门
 * 导入存档成功后、页面刷新前，必须禁止任何模块再写 localStorage：
 * 内存里各模块（成就 / 最高分 / 按键 / 难度）拿的还是导入前的旧数据，
 * 而刷新会触发 beforeunload（里面会 achCommitRun() 把本局成绩并回存档），
 * 于是刚导入的数据会立刻被内存旧数据覆盖回去——表现就是"导入 0 存档后成就没重置"。
 * 四个写盘函数（saveKeyBinds / saveHighScores / saveAch / saveDifficulty）都要先看这道闸门。
 * ============================================================ */
let storageWriteLocked = false;
function lockStorageWrites() { storageWriteLocked = true; }

function saveHighScores() {
  if (storageWriteLocked) return;
  try {
    localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(highScores));
  } catch (e) { /* 写入失败静默忽略 */ }
}
// 所有榜单里的最高分（首页「历史最高分」用）
function maxHighScore() {
  return Math.max(highScores.classic, highScores.item, highScores.siege, highScores.night);
}
// 当前局对应的榜：按玩法取（classic / item / siege / night）
function boardHighScore() {
  return highScores[playStyle] || 0;
}
// 开新局时调用（resetGame 里）：把 highScore 镜像到当前榜
function syncHighScore() { highScore = boardHighScore(); }
// 记分：超过当前榜第一才更新并持久化
function submitScore(v) {
  if (!(v > highScore)) return false;
  highScore = v;
  highScores[playStyle] = v;
  saveHighScores();
  return true;
}

/* ============================================================
 * 成就系统
 * 数据持久化在 localStorage（zhenglu_achievements）；
 * 触发条件只用于程序判断，卡片上依次显示：成就名 / 成就介绍 / 完成进度。
 * ============================================================ */
const ACH_KEY = "zhenglu_achievements";
// 9 种小怪（「专业杀手」要求每种都杀过一次）；phantom 仅在暗夜鬼行刷新，piranha 仅在海岛的水里刷新
const ACH_MONSTERS = ["chaser", "shooter", "dasher", "titan", "bladedancer", "storm", "snowflake", "phantom", "piranha"];
const ACH_MONSTER_NAMES = { chaser: "追猎者", shooter: "射手", dasher: "飞驰怪", titan: "巨怪", bladedancer: "剑刃舞者", storm: "风暴战士", snowflake: "雪花精", phantom: "幻灵", piranha: "食人鱼" };

function achDefaults() {
  return {
    kills: 0,              // 累计击杀任意怪物（含 Boss）
    bestSurvive: 0,        // 生存模式单局最长存活 (s)
    bestClassicLevel: 0,   // 经典玩法最高等级
    bestWaveMaxDiff: 0,    // 最高难度（1.5x）下，经典 / 道具 / 暗夜鬼行玩法达到过的最高波次
    itemPicks: 0,          // 道具玩法累计拾取道具数
    bestCrystalDamage: 0,  // 攻城玩法单局对核心水晶造成的最高伤害
    bestNightScore: 0,     // 暗夜鬼行单局最高得分（「黑夜恐惧」）
    bestNightWave: 0,      // 暗夜鬼行达到过的最高波次（武器「黑漩」的解锁条件）
    goldSpent: 0,          // 累计消费的金点（成就「大富翁」）
    purpleGot: 0,          // 累计获得过的紫色晶标数（成就「稀世之宝」；历史持有量也计入）
    redGot: 0,             // 累计获得过的红色晶标数（成就「初到炼狱」；历史持有量也计入）
    monsters: {},          // 已击杀的小怪种类
    monstersPurg: {},      // R122：炼狱模式下已击杀的小怪种类（武器「凛冽」的解锁依据）
    bosses: {},            // R129：已击败的 Boss（成就「光明」= bosses.anmian）
    miniBosses: {},        // R141：炼狱里已击败过的迷你 boss 类型（成就「无可匹敌」= 5 种全清）
    done: {}               // 已解锁成就：{ 成就id: 解锁时间戳 }
  };
}
let achData = achDefaults();
try {
  const raw = localStorage.getItem(ACH_KEY);
  if (raw) {
    const d = JSON.parse(raw) || {};
    achData = Object.assign(achDefaults(), d);
    achData.monsters = Object.assign({}, d.monsters || {});
    achData.monstersPurg = Object.assign({}, d.monstersPurg || {});   // R122：炼狱击杀记录
    achData.bosses = Object.assign({}, d.bosses || {});
    achData.miniBosses = Object.assign({}, d.miniBosses || {});   // R141：炼狱迷你 boss 击败记录
    achData.done = Object.assign({}, d.done || {});
  }
} catch (e) { /* 隐私模式等场景下读取失败则从零开始 */ }
function saveAch() {
  if (storageWriteLocked) return; // 导入存档后到刷新前不写盘，避免覆盖刚导入的数据
  try { localStorage.setItem(ACH_KEY, JSON.stringify(achData)); } catch (e) { /* 写入失败静默忽略 */ }
}

// —— 成就清单：progress() 返回当前进度，goal 为达标值（卡片显示「进度 x / goal」）——
// 「最高难度」判定：首页难度滑杆的最大值（1.5x），容差 1e-9 抵消量化误差
function isMaxDifficulty() { return difficulty >= 1.5 - 1e-9; }
const ACHIEVEMENTS = [
  { id: "firstKill", name: "初来乍到", desc: "杀死你的第一只怪物！", goal: 1,
    progress: () => achData.kills },
  { id: "survivor", name: "偷生者", desc: "在生存模式中存活3分钟！你已经有些会玩了呢~", goal: 180,
    progress: () => Math.max(achData.bestSurvive, gameMode === "survival" ? playTime : 0) },
  { id: "level25", name: "经验达人", desc: "去经典玩法里面，试着升到25级！", goal: 25,
    progress: () => Math.max(achData.bestClassicLevel, (gameMode === "survival" && playStyle === "classic") ? level : 0) },
  { id: "item100", name: "道具狂人", desc: "累计在道具玩法中捡100个道具！", goal: 100,
    progress: () => achData.itemPicks },
  { id: "crystal20k", name: "偷袭", desc: "在攻城之战中，掏出你至少20000的伤害重创核心水晶！", goal: 20000,
    progress: () => Math.max(achData.bestCrystalDamage, (inSiege() && siegeCrystal) ? Math.max(0, Math.round(siegeCrystal.totalDamage)) : 0) },
  { id: "nightFear", name: "黑夜恐惧", desc: "在暗夜鬼行中达到30000分，迎接无边的恐惧吧！", goal: 30000,
    // 持久值由 achSyncRun 在局内写入；局内额外读实时得分，跨过 30000 当帧即可弹卡
    progress: () => Math.max(achData.bestNightScore, (achRunActive() && inNight()) ? currentScore() : 0) },
  { id: "total100k", name: "十万分", desc: "生存模式的所有玩法最高分加起来，能有十万么？", goal: 100000,
    progress: () => highScores.classic + highScores.item + highScores.siege + highScores.night },
  { id: "tycoon", name: "大富翁", desc: "累计消费 2500 金点！花钱也是一门学问。", goal: 2500,
    progress: () => achData.goldSpent },
  { id: "rareTreasure", name: "稀世之宝", desc: "在较高的难度下，你可能会遇到稀有的紫色晶标。", goal: 1,
    progress: () => achData.purpleGot },
  { id: "allMonsters", name: "专业杀手", desc: "这个游戏共有9种小怪，把它们都杀一次！", goal: 9,
    progress: () => ACH_MONSTERS.filter(t => achData.monsters[t]).length },
  //「光明」——击败暗夜鬼行的终极 boss「暗魇」（anmianDefeat 会写入 achData.bosses.anmian）
  // 归入炼狱分区（暗魇只在炼狱模式的暗夜鬼行里出现）
  
  { id: "lastStand", name: "绝境生存", desc: "开启最高难度并活到25波！你最好先弄到上好的装备。", goal: 25,
    // ★ 只认「最高难度下真打出来过」的持久记录（bestWaveMaxDiff，由 achSyncRun 在局内写入）。
    //   这里绝不能读实时 wave 或 isMaxDifficulty()：那会让首页的难度滑杆一拉满，
    //   就把上一局（低难度）打出的波数当成进度显示出来。
    progress: () => achData.bestWaveMaxDiff },
  // —— 炼狱区成就（R119）：成就页「炼狱」页签下才显示 ——
  { id: "purgeWelcome", name: "新的开始", cat: "purgatory", desc: "欢迎来到炼狱！！", goal: 1,
    progress: () => purgatoryUnlockedEver ? 1 : 0 },
  { id: "purgeFirstRed", name: "初到炼狱", cat: "purgatory", desc: "拿到1个炼狱专属的稀有物品：红色晶标。", goal: 1,
    progress: () => achData.redGot },
  { id: "purgeInvincible", name: "感觉自己无敌了", cat: "purgatory", desc: "有了4大至尊核心挂件，目前想不到怎么输~", goal: 4,
    progress: () => CORE_GADGET_IDS.filter(id => gadgetUnlocked(id)).length },
  // R141：「无可匹敌」——击败炼狱里出没的全部迷你 boss（种类表直接取 CONFIG.purgatory.miniBoss.types，
  //   即 巨怪 / 剑刃舞者 / 雪花精 / 大肥鲸 / 地宫巨石；记录由 achOnKill 的第二个参数写入 achData.miniBosses）
  { id: "purgeMinis", name: "无可匹敌", cat: "purgatory", desc: "击败出没在炼狱的5个迷你boss", goal: CONFIG.purgatory.miniBoss.types.length,
    progress: () => CONFIG.purgatory.miniBoss.types.filter(t => achData.miniBosses && achData.miniBosses[t]).length },
  { id: "light", name: "光明", cat: "purgatory", desc: "最终考验：击败隐匿于暗夜中的究极存在！", goal: 1,
    progress: () => (achData.bosses && achData.bosses.anmian) ? 1 : 0 }
];

// —— 本局临时状态（不持久化）——
let achRun = { tookDamage: false };  // 本局是否受过伤（「无伤，大雅」判定）
let achFlushTimer = 5;               // 累计数据定期落盘计时
const achPopups = [];                // 待展示的解锁卡片（依次滑入：滑入 → 打钩 → 停留 3s → 滑出）
let achScroll = 0;                   // 成就页列表滚动偏移 (px)
let achScrollDrag = false;           // 是否正在拖动滚动条
let achScrollGrabOffset = 0;         // 拖动时光标相对滑块顶部的偏移

function achDone(id) { return !!achData.done[id]; }
function achDoneCount() { return ACHIEVEMENTS.filter(a => achDone(a.id)).length; }
// 进度显示值（取整、不超过目标）
function achProgressOf(a) { return clamp(Math.floor(a.progress()), 0, a.goal); }
function achIsFull(a) { return achDone(a.id) || a.progress() >= a.goal; }

// 检查所有成就：新达标的立即解锁、存档、并推入展示队列
// silent = true 时只补发解锁不弹卡不响（用于启动加载 / 追溯老存档：新成就上线后老玩家静默补齐）
function checkAchievements(silent) {
  let changed = false;
  for (const a of ACHIEVEMENTS) {
    if (achDone(a.id) || a.progress() < a.goal) continue;
    achData.done[a.id] = Date.now();
    if (!silent) achPopups.push({ a, t: 0 });
    changed = true;
  }
  if (changed) { if (!silent) sfxAchievement(); saveAch(); } // 解锁音效 + 立即落盘
  skinSyncUnlocks(); // 皮肤解锁条件依赖成就数 / Boss 击败记录，成就结算后同步一次
  equipSyncUnlocks(); // 装备（武器 / 挂件）解锁条件同上
  return changed;
}

// —— 事件挂钩 ——
// 击杀任意怪物（含 Boss）：累计击杀、记录小怪种类 / Boss 击败与无伤
// miniBossType 由调用方在「被杀的确实是炼狱迷你 boss」时传入（成就「无可匹敌」按类型去重计数）
function achOnKill(type, miniBossType) {
  achData.kills++;
  if (ACH_MONSTERS.indexOf(type) >= 0) {
    achData.monsters[type] = true; // 8 种小怪击杀记录（「专业杀手」）
    // R122：炼狱局再记一份 —— 武器「凛冽」的解锁条件是「在炼狱模式下击败 1 只雪花精」
    //   注意：checkAchievements 只在「有成就变化」时落盘，这里必须自己存一次，否则退出就丢
    if (purgatoryRun && !achData.monstersPurg[type]) { achData.monstersPurg[type] = true; saveAch(); }
  }
  // R141：炼狱迷你 boss 的击败记录（成就「无可匹敌」）——同样必须自己落盘
  if (miniBossType) {
    if (!achData.miniBosses) achData.miniBosses = {};
    if (!achData.miniBosses[miniBossType]) { achData.miniBosses[miniBossType] = true; saveAch(); }
  }
  checkAchievements();
}
// 道具玩法拾取道具
function achOnItemPickup() {
  achData.itemPicks++;
  checkAchievements();
}
// 本局结束（阵亡 / 胜利 / 中途退出）：把本局的最好成绩并入持久数据
// 另注：本局"实时成长"的成绩（存活时长 / 等级 / 水晶承伤）必须在局中不断并入，
//       否则玩家中途退出（暂停→Esc 回首页 / 直接关页面）会丢掉全部未达标进度。
// 是否处于「一局游戏进行中」：首页与各菜单页（规则/设置/成就/存档/皮肤/装备/各类选择页）都不算。
// 成就的「并入本局成绩」只能在局内进行 —— 否则上一局残留的 wave / playTime / level 会被当成本局成绩，
// 尤其在首页把难度滑杆拉满后（isMaxDifficulty() 立刻为真）会凭空产生「绝境生存」进度。
function achRunActive() {
  return state === STATE.PLAYING || state === STATE.PAUSED || state === STATE.LEVELUP ||
         state === STATE.OUTRO || state === STATE.GAME_OVER;
}
function achSyncRun() {
  if (!achRunActive()) return; // 局外（首页 / 菜单 / 成就页…）不得并入本局成绩
  achData.bestSurvive = Math.max(achData.bestSurvive, playTime);
  if (playStyle === "classic") achData.bestClassicLevel = Math.max(achData.bestClassicLevel, level);
  // 「绝境生存」：只有最高难度下的经典 / 道具 / 暗夜鬼行玩法才计入波次进度（训练场不算，波次恒为 1）
  if (!trainingMode && (playStyle === "classic" || playStyle === "item" || inNight()) && isMaxDifficulty()) {
    achData.bestWaveMaxDiff = Math.max(achData.bestWaveMaxDiff, wave);
  }
  if (inSiege() && siegeCrystal) achData.bestCrystalDamage = Math.max(achData.bestCrystalDamage, Math.max(0, Math.round(siegeCrystal.totalDamage)));
  if (inNight()) {
    achData.bestNightScore = Math.max(achData.bestNightScore, currentScore()); // 「黑夜恐惧」：暗夜鬼行得分
    achData.bestNightWave = Math.max(achData.bestNightWave, wave);            // 武器「黑漩」解锁条件：暗夜鬼行波次
  }
}
function achCommitRun() {
  achSyncRun();
  checkAchievements();
  saveAch();
}

// —— 解锁卡片的滑入/滑出推进（只在最前面那张推进，逐张展示）——
function updateAchPopups(dt) {
  if (achPopups.length === 0) return;
  const P = CONFIG.achievements.popup;
  const total = P.slideTime + P.checkTime + P.holdTime + P.slideTime;
  achPopups[0].t += dt;
  if (achPopups[0].t >= total) achPopups.shift();
}
// 卡片当前横向偏移（0 = 停在目标位置；正数 = 位于屏幕右侧外）
function achPopupOffsetX(t) {
  const P = CONFIG.achievements.popup;
  if (t < P.slideTime) {                       // 滑入：右侧屏外 → 目标位置
    const k = t / P.slideTime;
    return (1 - (k * k * (3 - 2 * k))) * (P.w + P.marginRight + 40);
  }
  const outStart = P.slideTime + P.checkTime + P.holdTime;
  if (t < outStart) return 0;                  // 打钩 + 停留
  const k = clamp((t - outStart) / P.slideTime, 0, 1); // 滑出：目标位置 → 右侧屏外
  const e = k * k * (3 - 2 * k);
  return e * (P.w + P.marginRight + 40);
}

/* ============================================================
 * 皮肤系统 —— 只改变玩家「外观」，不影响任何数值与判定
 * 解锁条件由成就完成数 / Boss 击败记录实时推导，结果与当前装备写入 localStorage。
 * 所有皮肤一律按「玩家尺寸」绘制（基准半径 = CONFIG.player.radius）。
 * ============================================================ */
const SKIN_KEY = "zhenglu_skins";
// 皮肤清单：cond() 返回是否满足解锁条件；unlockText 是未解锁时悬停显示的解锁条件
const SKINS = [
  { id: "default", name: "默认", desc: "一个白圆。",
    cond: () => true, unlockText: "默认获得。" },
  { id: "archer", name: "射手", desc: "白圆上画着和敌怪射手同款的箭头。",
    cond: () => achDoneCount() >= 4, unlockText: "完成 4 个成就后解锁。" },
  { id: "spirit", name: "腾灵", desc: "三个黄色小圆绕着玩家旋转，带拖尾。",
    cond: () => achDoneCount() >= 7, unlockText: "完成 7 个成就后解锁。" },
  { id: "storm", name: "风暴", desc: "与风暴战士同款的外观与粒子喷发效果。",
    cond: () => achDoneCount() >= 12, unlockText: "完成 12 个成就后解锁。" },
  // R136：「永恒」—— 列表末尾；完成「全部」成就才解锁
  { id: "eternal", name: "永恒", desc: "每 0.1 秒随机换一种高亮颜色，身后拖着不断抖动的残影——不过别担心，判定箱稳如磐石。",
    cond: () => achDoneCount() >= ACHIEVEMENTS.length, unlockText: "完成全部 " + ACHIEVEMENTS.length + " 个成就后解锁。" }
];
function skinById(id) { return SKINS.filter(s => s.id === id)[0] || SKINS[0]; }

function skinDefaults() { return { unlocked: { default: true }, equipped: "default" }; }
let skinData = skinDefaults();
try {
  const raw = localStorage.getItem(SKIN_KEY);
  if (raw) {
    const d = JSON.parse(raw) || {};
    skinData = skinDefaults();
    skinData.unlocked = Object.assign({ default: true }, d.unlocked || {});
    if (typeof d.equipped === "string" && skinById(d.equipped).id === d.equipped) skinData.equipped = d.equipped;
  }
} catch (e) { /* 读取失败则从默认（仅解锁「默认」）开始 */ }
function saveSkins() {
  if (storageWriteLocked) return; // 与其它写盘函数共用闸门：导入存档后到刷新前不写盘
  try { localStorage.setItem(SKIN_KEY, JSON.stringify(skinData)); } catch (e) { /* 写入失败静默忽略 */ }
}
// 同步解锁状态：条件满足即获得（写入 localStorage 作缓存）。
// 条件本身是单调的（成就只会变多、Boss 只会被击败），所以「退回未解锁」只会发生在导入存档时。
function skinSyncUnlocks() {
  let changed = false;
  for (const s of SKINS) {
    const ok = !!s.cond();
    if (!!skinData.unlocked[s.id] !== ok) { skinData.unlocked[s.id] = ok; changed = true; }
  }
  if (!skinUnlocked(skinData.equipped)) { skinData.equipped = "default"; changed = true; }
  if (changed) saveSkins();
  return changed;
}
// 开发者模式：所有皮肤直接可用（无需解锁）
function skinUnlocked(id) { return DEV.on || !!skinData.unlocked[id]; }
function skinEquippedId() { return skinData.equipped; }
// 卡片按钮三态：locked 未解锁 / using 使用中 / enable 可启用
function skinStateOf(s) { return !skinUnlocked(s.id) ? "locked" : (skinData.equipped === s.id ? "using" : "enable"); }
function skinOwnedCount() { return SKINS.filter(s => skinUnlocked(s.id)).length; }
function skinEquip(id) {
  if (!skinUnlocked(id) || skinData.equipped === id) return false;
  skinData.equipped = id;
  saveSkins();
  return true;
}

/* ============================================================
 * 装备系统（武器 / 挂件）
 * 武器：最多装备 3 件，用 1/2/3 数字键切换（道具玩法开局选定其中一件，之后不切换）
 * 挂件：最多装备 3 个，装备即生效
 * 解锁条件是「单调」的（成就只会变多、Boss/小怪击杀记录只会新增），所以一旦解锁就永久保留；
 * 条件满足时由 equipSyncUnlocks() 写入 localStorage 缓存（与皮肤同一套做法）
 * ============================================================ */
const EQUIP_KEY = "zhenglu_equipment";

// 武器清单：desc 简介（卡片显示；未解锁不显示）/ cond 解锁条件 / unlockText 未解锁提示
// upgrades = 该武器对应的升级奖励 id；items = 该武器对应的道具 kind（两个奖励池都只出已装备武器的）
const WEAPONS = [
  { id: "blade", name: "能量剑", desc: "挥动能量之剑斩击近距离的一片敌怪",
    cond: () => true, unlockText: "默认获得。",
    upgrades: ["bladeDmg", "bladeRange"], items: ["sword"] },
  { id: "particle", name: "粒子枪", desc: "射出单体粒子流轰击敌怪",
    cond: () => achDoneCount() >= 1, unlockText: "完成 1 个成就后解锁。",
    upgrades: ["particleRate", "particleDmg"], items: ["bullet"] },
  { id: "laser", name: "激光炮", desc: "射出瞬发激光穿透直线上的敌人",
    cond: () => achDoneCount() >= 2, unlockText: "完成 2 个成就后解锁。",
    upgrades: ["laserDmg", "sideLaser"], items: ["prism"] },
  { id: "shotgun", name: "霰弹枪", desc: "一次喷射4发子弹，并点燃敌人",
    cond: () => achDoneCount() >= 3, unlockText: "完成 3 个成就后解锁。",
    upgrades: ["shotgunRate", "shotgunDmg"], items: ["pierce"] },
  { id: "thunder", name: "雷霆万钧", desc: "操控雷电之力电击敌人",
    cond: () => !!achData.monsters.storm, unlockText: "击杀 1 只风暴战士后解锁。它出没在经典玩法的大后期，小心它的雷电。",
    upgrades: ["thunderDmg", "thunderRate"], items: ["volt"] },
  { id: "scythe", name: "猎命镰刀", desc: "挥舞大镰刀，并抛出分裂刀片",
    cond: () => !!achData.monsters.bladedancer, unlockText: "击杀 1 只剑刃舞者后解锁。你可以去经典玩法和攻城玩法的后期找找它。",
    upgrades: ["scytheSplit", "scytheMight"], items: ["scytheDance"] },
  { id: "vortex", name: "黑漩", desc: "释放暗影漩涡伤害敌人，并削弱敌人的接触伤害",
    cond: () => achData.bestNightWave >= 20, unlockText: "在暗夜鬼行中达到 20 波后解锁。",
    upgrades: ["vortexSize", "vortexDmg"], items: ["vortexAmp"] },
  { id: "frostblade", name: "凛冽", desc: "挥动寒气四溢的冰雪之刃",
    cond: () => !!achData.monstersPurg.snowflake,
    unlockText: "在炼狱模式中击败 1 只雪花精后解锁。只有炼狱的冰雪天里才会遇到它。",
    upgrades: ["frostbladeDmg", "snowDance"], items: ["absoluteZero"] },
  { id: "rice", name: "白饭发射器", desc: "朝敌人抛射大白饭，白饭会吸引一条小肥鲸冲撞沾着饭的敌怪",
    cond: () => !!achData.miniBosses.whale,
    unlockText: "在炼狱模式中击败大肥鲸后解锁。只有炼狱的海岛里才会遇到她。",
    upgrades: ["riceCount", "whaleGold"], items: ["shenWhale"] },
  { id: "spear", name: "至尊征戮之矛", desc: "强者的证明，投掷出毁世之矛",
    cond: () => achDoneCount() >= 14, unlockText: "完成 14 个成就后解锁。",
    upgrades: ["spearHunt", "spearSplit"], items: ["spearOverflow"] }
];

// 挂件清单：装备即生效，最多 3 个。带数字/键位的简介用 getter 生成，避免文案与配置脱节
// price 非空的挂件不吃成就条件，改为「花货币购买」：cond() = 已购买标记（购买后写入 equipData.purchased）
const GADGETS = [
  { id: "shoes", name: "疾风跑鞋", desc: "移速增加 20%",
    cond: () => achDoneCount() >= 1, unlockText: "完成 1 个成就后解锁。" },
  { id: "medal", name: "力量勋章", desc: "伤害增加 10%",
    cond: () => achDoneCount() >= 2, unlockText: "完成 2 个成就后解锁。" },
  { id: "gloves", name: "暴力手套",
    get desc() { return `暴击率增加 ${Math.round(CONFIG.gadget.gloves.crit * 100)}%，暴击造成 ${CONFIG.crit.mult} 倍伤害`; },
    price: { gold: 800 }, priceText: "800 金点购买",
    cond: () => !!equipData.purchased.gloves, unlockText: "花费 800 金点购买后解锁。" },
  { id: "evilBracer", name: "邪恶臂环",
    get desc() { return `你对敌怪造成的buff（持续伤害）伤害翻 ${CONFIG.gadget.evilBracer.debuffMult} 倍`; },
    cond: () => maxHighScore() >= CONFIG.gadget.evilBracer.unlockScore,
    unlockText: `任意玩法最高分达到 ${CONFIG.gadget.evilBracer.unlockScore} 分后解锁。` },
  { id: "armor", name: "粗制铠甲", desc: `获得 ${CONFIG.gadget.armor.armor} 防御，每次受击时防御可抵消同等敌方伤害`,
    cond: () => achDoneCount() >= 3, unlockText: "完成 3 个成就后解锁。" },
  { id: "fineArmor", name: "精制铠甲",
    get desc() { return `获得 ${CONFIG.gadget.fineArmor.armor} 防御，每次受击时防御可抵消同等敌方伤害`; },
    price: { crystal: { blue: 1 } }, priceText: "1 蓝色晶标购买",
    cond: () => !!equipData.purchased.fineArmor, unlockText: "花费 1 蓝色晶标购买后解锁。" },
  { id: "remedy", name: "自愈手环",
    get desc() { return `每秒恢复 ${CONFIG.gadget.remedy.regen} 点生命`; },
    price: { gold: 400 }, priceText: "400 金点购买",
    cond: () => !!equipData.purchased.remedy, unlockText: "花费 400 金点购买后解锁。" },
  { id: "gel", name: "生命胶质",
    get desc() { return "最大生命值增加 " + Math.round(CONFIG.gadget.gel.maxHpPct * 100) + "%"; },
    cond: () => achDoneCount() >= 3, unlockText: "完成 3 个成就后解锁。" },
  { id: "steelSkin", name: "耐磨钢皮",
    get desc() { return "受到的所有伤害减少 " + Math.round(CONFIG.gadget.steelSkin.damageReduce * 100) + "%"; },
    cond: () => achDoneCount() >= 5, unlockText: "完成 5 个成就后解锁。" },
  { id: "shield", name: "盾牌",
    get desc() { return `按 ${keyLabel(keyBinds.shield)} 可举盾，可减少来自盾牌方向的伤害`; },
    cond: () => achDoneCount() >= 3, unlockText: "完成 3 个成就后解锁。" },
  { id: "goldMagnet", name: "吸金磁",
    get desc() { return "货币拾取范围提升" },
    price: { crystal: { white: 1 } }, priceText: "1 白色晶标购买",
    cond: () => !!equipData.purchased.goldMagnet, unlockText: "花费 1 白色晶标购买后解锁。" },
  { id: "greed", name: "贪婪证",
    get desc() { return `敌怪掉落金点的数量增加 ${Math.round(CONFIG.gadget.greed.goldDrop * 100)}%`; },
    price: { crystal: { white: 1 } }, priceText: "1 白色晶标购买",
    cond: () => !!equipData.purchased.greed, unlockText: "花费 1 白色晶标购买后解锁。" },
  { id: "phantom", name: "幻影护符",
    get desc() { return `按 ${keyLabel(keyBinds.phantom)} 瞬移到光标位置，冷却${CONFIG.gadget.phantom.cooldown}秒`; },
    cond: () => !!achData.monsters.phantom, unlockText: "击杀 1 只幻灵后解锁。它潜伏在暗夜中，静待你的靠近……" },
  { id: "frost", name: "寒冰屏障",
    get desc() { return `被你击中的敌人移速降低 ${Math.round(CONFIG.gadget.frost.slow * 100)}%，你受击时释放冰爆`; },
    cond: () => !!achData.monsters.snowflake, unlockText: "击杀 1 只雪花精后解锁。" },
  { id: "helmet", name: "特种头盔",
    get desc() {
      const H = CONFIG.gadget.helmet;
      return `获得 ${H.armor} 防御，伤害增加 ${Math.round((H.damageMult - 1) * 100)}%，暴击率增加 ${Math.round(H.crit * 100)}%`;
    },
    price: { crystal: { purple: 1 } }, priceText: "1 紫色晶标购买",
    cond: () => !!equipData.purchased.helmet, unlockText: "花费 1 紫色晶标购买后解锁。" },
  // —— 至尊四件套（R118b）：彩虹卡；效果复用既有挂件机制，需先集齐对应挂件才能买 ——
  { id: "barbarianCore", name: "至尊野蛮核心", rainbow: true,
    get desc() {
      const C = CONFIG.gadget.barbarianCore;
      return `融合了全部进攻利器的力量。+${Math.round((C.damageMult - 1) * 100)}%伤害，+${Math.round(C.crit * 100)}%暴击率，你的所有攻击可造成中毒buff，你造成的所有buff伤害翻${C.debuffMult}倍。`;
    },
    reqs: ["medal", "gloves", "evilBracer", "helmet"],
    price: { crystal: { red: 1 } }, priceText: "1 红色晶标购买",
    cond: () => !!equipData.purchased.barbarianCore,
    unlockText: "先获得「力量勋章」「暴力手套」「邪恶臂环」「特种头盔」，再花费 1 红色晶标购买。" },
  { id: "sovereignCore", name: "至尊统御核心", rainbow: true,
    get desc() {
      const C = CONFIG.gadget.sovereignCore;
      return `融合了全部坚韧防具的坦度。+${C.armor}防御，每秒额外回复${C.regen}生命，基础最大生命值改为${C.baseHp}，最大生命值增加${Math.round(C.maxHpPct * 100)}%，所有受到的伤害减少${Math.round(C.damageReduce * 100)}%，按${keyLabel(keyBinds.shield)}可举盾抵挡来自盾牌方向的全部伤害。`;
    },
    reqs: ["armor", "fineArmor", "remedy", "gel", "steelSkin", "shield", "helmet"],
    price: { crystal: { red: 1 } }, priceText: "1 红色晶标购买",
    cond: () => !!equipData.purchased.sovereignCore,
    unlockText: "先获得「粗制铠甲」「精制铠甲」「自愈手环」「生命胶质」「耐磨钢皮」「盾牌」「特种头盔」，再花费 1 红色晶标购买。" },
  { id: "flashCore", name: "至尊闪灵核心", rainbow: true,
    get desc() {
      const C = CONFIG.gadget.flashCore;
      return `融合了全部灵活闪身的装备。+${Math.round((C.speedMult - 1) * 100)}%移速，冲刺冷却减半，按${keyLabel(keyBinds.phantom)}可瞬移到光标位置，冷却${C.phantomCd}秒。`;
    },
    reqs: ["shoes", "phantom"],
    price: { crystal: { red: 1 } }, priceText: "1 红色晶标购买",
    cond: () => !!equipData.purchased.flashCore,
    unlockText: "先获得「疾风跑鞋」「幻影护符」，再花费 1 红色晶标购买。" },
  { id: "utilityCore", name: "至尊化险核心", rainbow: true,
    get desc() {
      const C = CONFIG.gadget.utilityCore;
      return `融合了全部有用工具的灵魂。货币拾取范围提升，敌怪掉落金点数量加${Math.round(C.goldDrop * 100)}%，敌怪掉落晶标概率加${Math.round(C.crystalDrop * 100)}%，被你击中的敌人移速降低${Math.round(CONFIG.gadget.frost.slow * 100)}%，你受击时释放冰爆，水下呼吸时长延长${C.breath}秒，无视水中阻力，暗夜中的可见度翻倍。`;
    },
    reqs: ["goldMagnet", "greed", "frost"],
    price: { crystal: { red: 1 } }, priceText: "1 红色晶标购买",
    cond: () => !!equipData.purchased.utilityCore,
    unlockText: "先获得「吸金磁」「贪婪证」「寒冰屏障」，再花费 1 红色晶标购买。" },
  // —— 炼狱区新增两件（R123）：解锁只看「炼狱模式击杀记录」，不需要购买 ——
  { id: "chargeShield", name: "冲锋之盾", rainbow: true,
    get desc() {
      const C = CONFIG.gadget.chargeShield;
      return `提供${C.armor}防御，冲刺期间免疫所有伤害，冲刺可造成${C.dashDamage}伤害`;
    },
    cond: () => !!achData.monstersPurg.bladedancer,
    unlockText: "在炼狱模式下击败 1 只剑刃舞者后解锁。" },
  { id: "rainUmbrella", name: "弹雨之伞", rainbow: true,
    get desc() { return "你可以通过擦弹积攒能量，能量可以为你提供伤害和暴击率加成，至多20%，攒满后可以帮你抵消下一次伤害"; },
    cond: () => !!achData.monstersPurg.titan,
    unlockText: "在炼狱模式下击败 1 只巨怪后解锁。" },
  // —— R142：炼狱区新挂件「地宫之砖」——击败地宫巨石后，召唤地宫机关三件套保护玩家 ——
  { id: "gongBrick", name: "地宫之砖", rainbow: true,
    get desc() { return "借助强大的地宫机关之力保护你：火球抵挡子弹并燃烧敌人，毒炮会复仇攻击你的敌人，激光助你消灭大群敌人"; },
    cond: () => !!(achData.miniBosses && achData.miniBosses.golem),
    unlockText: "在炼狱模式下击败1只地宫巨石。你只能在炼狱的机关地宫遇到他。" },
  // —— R131：终极挂件「无限」（炼狱区列表最后一件）：其余全部挂件效果之和 ——
  { id: "infinite", name: "无限", rainbow: true, wild: true,
    get desc() {
      const G = CONFIG.gadget, U = G.utilityCore, F = G.frost, RB = G.rainUmbrella;
      const dmg = G.medal.damageMult * G.helmet.damageMult * G.barbarianCore.damageMult;
      const crit = G.gloves.crit + G.helmet.crit + G.barbarianCore.crit;
      const armor = G.armor.armor + G.fineArmor.armor + G.helmet.armor + G.sovereignCore.armor + G.chargeShield.armor;
      const regen = G.remedy.regen + G.sovereignCore.regen;
      const hpPct = G.gel.maxHpPct + G.sovereignCore.maxHpPct;
      const reduce = G.steelSkin.damageReduce + G.sovereignCore.damageReduce;
      const speed = G.shoes.speedMult * G.flashCore.speedMult;
      const goldDrop = G.greed.goldDrop + U.goldDrop;
      const debuff = G.evilBracer.debuffMult * G.barbarianCore.debuffMult;
      const umbBonus = Math.round((RB.maxEnergy / RB.perStep) * RB.bonusPerStep * 100);
      return "· 整 · 个 · 征 · 戮 · 世 ·界 · 不 · 得 · 不 · 向 · 你 · 的 · 力 · 量 · 俯 · 首 · 屈 · 膝 ·  伤害 +" + Math.round((dmg - 1) * 100) + "%，暴击率 +" + Math.round(crit * 100) +
        "%，防御 +" + armor + "，每秒回复 " + regen.toFixed(1) + " 生命，基础最大生命值 " + G.sovereignCore.baseHp +
        "，最大生命值 +" + Math.round(hpPct * 100) + "%，受到的所有伤害减少 " + Math.round(reduce * 100) +
        "%，移速 +" + Math.round((speed - 1) * 100) + "%；货币拾取范围提升至 " + G.goldMagnet.pickupRange +
        "px，金点掉落 +" + Math.round(goldDrop * 100) + "%，晶标掉落概率 +" + Math.round(U.crystalDrop * 100) +
        "%，被你击中的敌人移速降低 " + Math.round(F.slow * 100) + "%（持续 " + F.slowTime + "s），你受击时释放冰爆（半径 " +
        F.burstRadius + "，伤害 " + F.burstDamage + "）；所有攻击附带中毒，你造成的 buff 伤害 ×" + debuff +
        "；冲刺冷却减半，冲刺期间免疫所有伤害且撞击造成 " + G.chargeShield.dashDamage + " 伤害，按 " +
        keyLabel(keyBinds.phantom) + " 瞬移到光标位置（冷却 " + G.flashCore.phantomCd + " 秒），按 " +
        keyLabel(keyBinds.shield) + " 举盾可完全抵挡来自盾牌方向的伤害；擦弹积攒能量（最多 +" + umbBonus +
        "% 伤害与暴击率），攒满后可抵消下一次伤害；水下呼吸 +" + U.breath + " 秒、无视水中阻力、暗夜可见度 ×" +
        U.nightVisMult + "；地宫机关随行：环绕火珠点燃敌人并消除敌方弹幕，受击发射复仇毒炮，迷你激光机关持续照射；按住左键时，你装备的全部武器同时开火。";
    },
    cond: () => achDoneCount() >= ACHIEVEMENTS.length,
    unlockText: "完成全部成就后解锁。" },
];
function weaponById(id) { return WEAPONS.filter(w => w.id === id)[0] || WEAPONS[0]; }
function gadgetById(id) { return GADGETS.filter(g => g.id === id)[0] || null; }

/* ============================================================
 * 局外成长数据：武器升级，每件武器 5 级升级
 * costs[i]  = 从 (i+1) 级升到 (i+2) 级所需货币（金点 / 晶标）
 * dmg/range/speed… = 各级的实际倍率（index 0 = 1 级，恒为 1）
 * effects[i] = 升到 (i+2) 级后的效果说明；base = 1 级的基础效果
 * 说明：所有「增强效果」都相对 1 级，不是相对上一级（与设计规格一致）
 * ============================================================ */
const WEAPON_LEVEL_GROWTH = {
  blade: {
    costs: [{ gold: 200 }, { gold: 400 }, { gold: 300, crystal: { white: 2 } }, { gold: 350, crystal: { blue: 1 } }],
    dmg: [1, 1.25, 1.5, 1.75, 2],      // 伤害倍率
    range: [1, 1.25, 1.5, 1.75, 2],    // 范围倍率
    base: "挥砍能量之剑，斩击近距离的一片敌怪",
    effects: [
      "伤害 +25%，范围 +25%",
      "伤害 +50%，范围 +50%",
      "伤害 +75%，范围 +75%；每挥舞 5 次将剑掷出并切割光标处的敌人",
      "伤害 +100%，范围 +100%；延续掷剑效果，且扔剑挥砍的伤害与范围额外 +50%"
    ]
  },
  particle: {
    costs: [{ gold: 300 }, { gold: 500, crystal: { white: 1 } }, { gold: 300, crystal: { blue: 1 } }, { gold: 400, crystal: { white : 1, blue: 1 } }],
    dmg: [1, 1.25, 1.5, 2, 2.5],      // 伤害倍率
    speed: [1, 1.25, 1.5, 1.75, 2.5],  // 弹速倍率（子弹移速）
    base: "射出单体粒子流轰击敌怪",
    effects: [
      "伤害 +25%，弹速 +25%",
      "伤害 +50%，弹速 +50%",
      "伤害 +100%，弹速 +75%；连续射击时射速逐渐提升，受击或射击中断会恢复",
      "伤害 +150%，弹速 +150%；延续射速提升，且子弹变得更大"
    ]
  },
  laser: {
    costs: [{ gold: 300 }, { gold: 500, crystal: { white: 1 } }, { gold: 300, crystal: { blue: 1 } }, { gold: 400, crystal: { white : 1, blue: 1 } }],
    dmg: [1, 1.25, 1.5, 1.75, 2],      // 伤害倍率
    rate: [1, 1.25, 1.5, 1.75, 2],     // 射速倍率（间隔的除数）
    base: "射出瞬发激光，穿透直线上的敌人",
    effects: [
      "伤害 +25%，射速 +25%",
      "伤害 +50%，射速 +50%",
      "伤害 +75%，射速 +75%；连续射击 3 秒后射出一发毁灭性的巨型魔激光",
      "伤害 +100%，射速 +100%；延续巨型魔激光"
    ]
  },
  shotgun: {
    costs: [{ gold: 200, crystal: { white: 1 } }, { gold: 400, crystal: { blue: 1 } },
            { gold: 300, crystal: { white : 1, blue: 1 } }, { gold: 500, crystal: { purple: 1 } }],
    dmg: [1, 1.25, 1.5, 1.75, 2],              // 伤害倍率
    count: [0, 1, 2, 3, 5],                    // 单次射弹数增量
    base: "一次喷射 4 发子弹，并点燃敌人",
    effects: [
      "伤害 +25%，单次射弹数 +1",
      "伤害 +50%，单次射弹数 +2",
      "伤害 +75%，单次射弹数 +3；子弹击中敌怪可以造成半伤溅射和裂弹",
      "伤害 +100%，单次射弹数 +5；溅射改为等值伤害溅射"
    ]
  },
  thunder: {
    costs: [{ gold: 350 }, { gold: 600 }, { gold: 300, crystal: { white: 2 } }, { gold: 500, crystal: { blue: 1 } }],
    dmg: [1, 1.25, 1.5, 1.75, 2],   // 伤害倍率
    rate: [1, 1.25, 1.5, 1.75, 2],  // 射速倍率（间隔的除数）
    base: "操控雷电之力电击敌人",
    effects: [
      "伤害 +25%，射速 +25%",
      "伤害 +50%，射速 +50%",
      "伤害 +75%，射速 +75%；闪电行进时生成闪烁电球电击敌人",
      "伤害 +100%，射速 +100%；延续闪烁电球效果"
    ]
  },
  scythe: {
    costs: [{ gold: 250, crystal: { white: 1 } }, { gold: 500, crystal: { blue: 1 } },
            { gold: 250, crystal: { white : 1, purple: 1 } }, { gold: 600, crystal: { blue : 1, purple: 1 } }],
    dmg: [1, 1.25, 1.5, 2, 2.5],          // 伤害倍率
    travel: [1, 1.1, 1.2, 1.35, 1.5],      // 飞行距离倍率（大刀片与小刀片共用）
    base: "挥舞大镰刀，并抛出分裂刀片",
    effects: [
      "伤害 +25%，飞行距离 +10%",
      "伤害 +50%，飞行距离 +20%",
      "伤害 +100%，飞行距离 +35%；小刀片会在场上残留 5 秒，伤害碰到的敌人",
      "伤害 +150%，飞行距离 +50%；延续刀片残留效果，且残留期间会缓慢追踪附近的敌人"
    ]
  },
  vortex: {
    costs: [{ gold: 250, crystal: { white: 2 } }, { gold: 500, crystal: { blue: 1 } },
            { gold: 250, crystal: { white: 1, purple : 1 } }, { gold: 600, crystal: { blue : 1, purple: 1 } }],
    dmg: [1, 1.3, 1.6, 2, 2.5],   // 伤害倍率（黑漩每级固定比例）
    base: "释放暗影漩涡伤害敌人，并削弱敌人的接触伤害",
    effects: [
      "伤害 +30%",
      "伤害 +60%",
      "伤害 +100%；漩涡中会快速喷出追踪暗影弹",
      "伤害 +150%；延续暗影弹喷射"
    ]
  },
  // —— 凛冽（R122，炼狱专属）：挥砍伤害 / 挥舞速度同步成长，4 级起解锁寒霜波 ——
  frostblade: {
    costs: [{ gold: 400, crystal: { blue: 1 } },
            { gold: 700, crystal: { purple: 1, blue: 2 } },
            { gold: 500, crystal: { red: 1, blue: 1, white: 1 } },
            { gold: 900, crystal: { red: 2, purple: 3, blue: 3 } }],
    dmg: [1, 1.25, 1.5, 1.75, 2],   // 挥砍 / 冰雾伤害倍率
    rate: [1, 1.25, 1.5, 1.75, 2],  // 挥舞速度倍率（间隔的除数）
    base: "挥动寒气四溢的冰雪之刃",
    effects: [
      "伤害 +25%，挥舞速度 +25%",
      "伤害 +50%，挥舞速度 +50%",
      "伤害 +75%，挥舞速度 +75%；挥舞时发射强力的穿透寒霜波",
      "伤害 +100%，挥舞速度 +100%；延续寒霜波，发射间隔缩短"
    ]
  },
  // —— 白饭发射器（R147，炼狱专属）：饭粒 / 小肥鲸伤害同步成长，行为速度 = 冲撞速度 ×k、时长 ÷k ——
  rice: {
    costs: [{ gold: 500, crystal: { white: 1, blue: 1 } },
            { gold: 750, crystal: { blue: 1, purple: 1 } },
            { gold: 600, crystal: { purple: 1, red: 1 } },
            { gold: 900, crystal: { white: 1, blue: 1, purple: 2, red: 2 } }],
    dmg: [1, 1.25, 1.5, 2.0, 2.5],      // 饭粒与小肥鲸冲撞伤害倍率
    speed: [1, 1.25, 1.5, 1.75, 2],    // 小肥鲸行为速度倍率（冲撞速度 ×k / 冲撞时长 ÷k）
    whales: [1, 1, 1, 2, 4],           // 小肥鲸数量
    base: "朝敌人抛射大白饭，白饭会吸引一条小肥鲸冲撞沾着饭的敌怪",
    effects: [
      "伤害 +25%，小肥鲸行为速度 +25%",
      "伤害 +50%，小肥鲸行为速度 +50%",
      "伤害 +100%，小肥鲸行为速度 +75%；小肥鲸数量 +1",
      "伤害 +150%，小肥鲸行为速度 +100%；小肥鲸数量 +3"
    ]
  },
  spear: {
    costs: [{ gold: 1000, crystal: { white : 3, blue: 2 } }, { gold: 1500, crystal: { white : 2, blue : 1, purple: 2 } }, { gold: 1200, crystal: { blue : 3, purple : 2, red: 2 } }, { gold: 2400, crystal: { white : 8, blue : 5, purple : 3, red: 3 } }],
    dmg: [1, 1.25, 1.5, 2, 2.5],     // 伤害倍率（本体 / 爆炸 / 激光同步）
    rate: [1, 1.25, 1.5, 2, 2.5],    // 射速倍率（间隔的除数）
    base: "强者的证明，投掷出毁世之矛",
    effects: [
      "伤害 +25%，射速 +25%",
      "伤害 +50%，射速 +50%",
      "伤害 +100%，射速 +100%",
      "伤害 +150%，射速 +150%。机制？什么机制？跟我的数值说去吧！"
    ]
  }
};
// 当前武器等级（1 ~ CONFIG.growth.maxWeaponLevel）
function wlMaxLevel() { return CONFIG.growth.maxWeaponLevel; }
function weaponLevel(id) {
  return clamp(Math.floor(Number(equipData.levels[id]) || 1), 1, wlMaxLevel());
}
function wlGrowth(id) { return WEAPON_LEVEL_GROWTH[id] || null; }
// 取该武器当前等级的某项倍率（未定义 / 无该项时返回 1）
function wlNum(id, key) {
  const G = wlGrowth(id);
  const arr = G && G[key];
  if (!arr || !arr.length) return 1;
  const v = arr[clamp(weaponLevel(id) - 1, 0, arr.length - 1)];
  return v == null ? 1 : v;
}
// 升到 lv 级（lv >= 2）所需的货币；lv 超范围返回 null
function wlCost(id, lv) {
  const G = wlGrowth(id);
  if (!G || lv < 2 || lv > G.costs.length + 1) return null;
  return G.costs[lv - 2];
}
// 某一等级的效果说明（lv = 1 时返回基础说明）
function wlEffectText(id, lv) {
  const G = wlGrowth(id);
  if (!G) return "";
  if (lv <= 1) return G.base;
  return G.effects[lv - 2] || "";
}
// 货币是否够付；付 / 退（降级返还）。开发者模式下由调用方跳过，不做货币操作
function walletHasCost(c) {
  if (!c) return true;
  if (wallet.gold < (c.gold || 0)) return false;
  if (c.crystal) for (const r in c.crystal) if (walletCrystal(r) < c.crystal[r]) return false;
  return true;
}
function walletPayCost(c) {
  if (!walletHasCost(c)) return false;
  spendGold(c.gold || 0);
  if (c.crystal) for (const r in c.crystal) wallet.crystal[r] -= c.crystal[r];
  saveWallet();
  return true;
}
// 扣金点：所有「花金点」的地方都走这里，顺带累计成就「大富翁」的消费额
//（口径为「累计消费」：降级返还等回冲不扣减，只统计花出去的部分）
function spendGold(n) {
  n = n || 0;
  if (n <= 0) return;
  wallet.gold -= n;
  achData.goldSpent += n;
  checkAchievements(); // 消费达标（如「大富翁」）即时解锁，不等下一次击杀/开局检查
}
function walletRefundCost(c) {
  if (!c) return;
  wallet.gold += (c.gold || 0);
  if (c.crystal) for (const r in c.crystal) wallet.crystal[r] = walletCrystal(r) + c.crystal[r];
  saveWallet();
}

// 默认装备：初始只有能量剑（武器列表第 1 件）+ 不预装挂件；其余装备靠成就 / 击杀记录解锁
// levels = 各武器的局外等级（缺省 1 级）；gadgetSlots = 挂件栏位数（初始 = CONFIG.equipment.maxGadgets）
function equipDefaults() {
  return {
    unlocked: { blade: true },
    purchased: {},                 // 花货币买下的挂件标记（「暴力手套」「精制铠甲」等）
    weapons: ["blade"],
    gadgets: [],
    levels: {},
    gadgetSlots: CONFIG.equipment.maxGadgets
  };
}
let equipData = equipDefaults();
try {
  const raw = localStorage.getItem(EQUIP_KEY);
  if (raw) {
    const d = JSON.parse(raw) || {};
    equipData = parseEquipSave(d);
  }
} catch (e) { /* 读取失败则从默认装备开始 */ }
// 解析装备存档 → 新 equipData（首次加载与 reloadStorageState 共用同一套规则）：
// 白名单收 id、栏位先恢复再截断、武器按 CONFIG.equipment.maxWeapons 截断
function parseEquipSave(d) {
  const base = equipDefaults();
  const eq = base;
  eq.unlocked = Object.assign({}, base.unlocked, d.unlocked || {});
  // 已购买标记：只收合法且确实带价格的挂件 id（防止外部改存档解锁道具）
  const pur = (d.purchased && typeof d.purchased === "object") ? d.purchased : {};
  for (const g of GADGETS) if (g.price && pur[g.id]) eq.purchased[g.id] = true;
  // 只收合法 id，并各自按上限截断
  const wIds = (Array.isArray(d.weapons) ? d.weapons : []).filter(id => WEAPONS.some(w => w.id === id));
  const gIds = (Array.isArray(d.gadgets) ? d.gadgets : []).filter(id => GADGETS.some(g => g.id === id));
  // ⚠ 挂件栏位必须先恢复再截断 gadgets：截断上限依赖 gadgetSlots，
  //   顺序反了会让「已升到 4/5/6 槽」的玩家每次重读存档都丢掉多出来的挂件
  eq.gadgetSlots = clamp(Math.floor(Number(d.gadgetSlots) || CONFIG.equipment.maxGadgets),
    CONFIG.equipment.maxGadgets, CONFIG.growth.gadgetSlotMax);
  if (wIds.length) eq.weapons = wIds.slice(0, CONFIG.equipment.maxWeapons);
  // ⚠ gadgetSlotMax 必须显式传 eq.gadgetSlots：此时全局 equipData 还是旧值（未写回），
  //   读全局会让「已升到 4/5/6 槽」的存档每次重读都被截回 3 个挂件
  eq.gadgets = gIds.slice(0, gadgetSlotMax(eq.gadgetSlots));
  // 武器等级：只收已知武器，钳到 1 ~ 上限
  const lv = (d.levels && typeof d.levels === "object") ? d.levels : {};
  for (const w of WEAPONS) {
    const n = Math.floor(Number(lv[w.id]) || 1);
    if (n > 1) eq.levels[w.id] = clamp(n, 1, wlMaxLevel());
  }
  return eq;
}
// 挂件栏位上限（基础 3，可在装备页花金点升到 4/5/6）
// slots 可选：解析存档时全局 equipData 还没写回，必须显式传入刚解析出的栏位数
function gadgetSlotMax(slots) {
  return clamp(Math.floor(Number(slots !== undefined ? slots : equipData.gadgetSlots) || CONFIG.equipment.maxGadgets),
    CONFIG.equipment.maxGadgets, CONFIG.growth.gadgetSlotMax);
}
// 下一次提升挂件栏位所需的金点（已满则返回 null）
function gadgetSlotNextCost() {
  const i = gadgetSlotMax() - CONFIG.equipment.maxGadgets;
  const arr = CONFIG.growth.gadgetSlotCosts;
  return i < arr.length && gadgetSlotMax() < CONFIG.growth.gadgetSlotMax ? arr[i] : null;
}
function saveEquipment() {
  if (storageWriteLocked) return; // 与其它写盘函数共用闸门：导入存档后到刷新前不写盘
  try { localStorage.setItem(EQUIP_KEY, JSON.stringify(equipData)); } catch (e) { /* 写入失败静默忽略 */ }
}
// 同步解锁状态：条件满足即获得（写入 localStorage 作缓存）。
// 未解锁的装备会被移出装备栏（只有导入存档能造成「退回未解锁」，开发者模式下不做移除）
function equipSyncUnlocks() {
  let changed = false;
  for (const w of WEAPONS) {
    const ok = !!w.cond();
    if (!!equipData.unlocked[w.id] !== ok) { equipData.unlocked[w.id] = ok; changed = true; }
  }
  for (const g of GADGETS) {
    const ok = !!g.cond();
    if (!!equipData.unlocked[g.id] !== ok) { equipData.unlocked[g.id] = ok; changed = true; }
  }
  if (!DEV.on) {
    const w2 = equipData.weapons.filter(id => !!equipData.unlocked[id]);
    const g2 = equipData.gadgets.filter(id => !!equipData.unlocked[id]);
    if (w2.length !== equipData.weapons.length) { equipData.weapons = w2; changed = true; }
    if (g2.length !== equipData.gadgets.length) { equipData.gadgets = g2; changed = true; }
    if (equipData.weapons.length === 0) { equipData.weapons = ["blade"]; changed = true; } // 至少留 1 件武器（兜底 = 初始武器）
  }
  if (changed) saveEquipment();
  return changed;
}
// 开发者模式：所有装备直接可用（无需解锁）
function weaponUnlocked(id) { return DEV.on || !!equipData.unlocked[id]; }
// 挂件解锁：带 price 的走「已购买」标记（不依赖 equipSyncUnlocks 的写入时机），其余走成就解锁缓存
function gadgetUnlocked(id) {
  if (DEV.on) return true;
  const g = gadgetById(id);
  if (g && g.price) return !!equipData.purchased[id];
  // 普通挂件：优先读「成就 / 记录」推导的实时解锁条件，再退回同步缓存。
  // （R119：成就「感觉自己无敌了」要能立刻感知至尊四件套的解锁，不能等 equipSyncUnlocks 的写入时机）
  if (g && typeof g.cond === "function") return !!g.cond();
  return !!equipData.unlocked[id];
}
// 挂件的购买价（非购买制挂件返回 null）
function gadgetPrice(id) { const g = gadgetById(id); return (g && g.price) ? g.price : null; }
// 挂件的前置挂件（reqs：必须先「获得」这些挂件才能购买，例如至尊四件套）
function gadgetReqsOf(g) { return (g && g.reqs) ? g.reqs : []; }
function gadgetReqsMet(g) {
  return gadgetReqsOf(g).every(id => gadgetUnlocked(id));
}
// 花货币买下挂件：成功后置 purchased 标记（cond() 随之成立）→ 解锁
// 开发者模式下跳过扣费（标记照样写入）
function gadgetBuy(id) {
  const price = gadgetPrice(id);
  if (!price) return { ok: false, msg: "该挂件无需购买" };
  if (gadgetUnlocked(id)) return { ok: false, msg: "已拥有该挂件" };
  const g = gadgetById(id);
  if (!gadgetReqsMet(g)) {
    const miss = gadgetReqsOf(g).filter(x => !gadgetUnlocked(x)).map(x => (gadgetById(x) || { name: x }).name);
    return { ok: false, msg: "还需先获得：" + miss.join("、") };
  }
  if (!DEV.on) {
    if (!walletHasCost(price)) return { ok: false, msg: "货币不足，无法购买" };
    walletPayCost(price);
  }
  equipData.purchased[id] = true;
  equipSyncUnlocks();   // 让 unlocked[id] 与 cond() 同步（并顺带落盘）
  saveEquipment();
  checkAchievements();  // R119：买下第 4 件至尊核心 → 即时补发「感觉自己无敌了」
  return { ok: true, msg: "" };
}
// 价格文案里的货币项（用于确认框逐项绘制图标 + 数量）
function priceItems(price) {
  const out = [];
  if (!price) return out;
  if (price.gold) out.push({ kind: "gold", rarity: "", n: price.gold });
  if (price.crystal) for (const r of CONFIG.currency.crystal.rarities) {
    if (price.crystal[r]) out.push({ kind: "crystal", rarity: r, n: price.crystal[r] });
  }
  return out;
}
function weaponEquipped(id) { return equipData.weapons.indexOf(id) >= 0; }
function gadgetEquipped(id) { return equipData.gadgets.indexOf(id) >= 0; }
function equippedWeapons() { return equipData.weapons; }
function equippedGadgets() { return equipData.gadgets; }
function weaponOwnedCount() { return WEAPONS.filter(w => weaponUnlocked(w.id)).length; }
function gadgetOwnedCount() { return GADGETS.filter(g => gadgetUnlocked(g.id)).length; }
// 开局默认武器 = 装备栏第 1 件
function defaultWeaponId() { return equipData.weapons[0] || "blade"; }
// 武器键位映射：装备的第 i 件 → 数字键 (i+1)
function weaponKeyMap() {
  const m = {};
  equipData.weapons.slice(0, CONFIG.equipment.maxWeapons).forEach((id, i) => { m[String(i + 1)] = id; });
  return m;
}
// 装备 / 卸下武器：返回 { ok, msg }（失败时 msg 为提示文案，页面据此弹出警告）
function equipToggleWeapon(id) {
  if (!weaponUnlocked(id)) return { ok: false, msg: "该武器尚未解锁" };
  const i = equipData.weapons.indexOf(id);
  if (i >= 0) {
    if (equipData.weapons.length <= 1) return { ok: false, msg: "至少需要装备 1 件武器" };
    equipData.weapons.splice(i, 1);
  } else {
    const max = CONFIG.equipment.maxWeapons;
    if (equipData.weapons.length >= max) return { ok: false, msg: `武器至多装备 ${max} 件，请先卸下一件` };
    equipData.weapons.push(id);
  }
  saveEquipment();
  return { ok: true, msg: "" };
}
// 装备 / 卸下挂件：返回 { ok, msg }
function equipToggleGadget(id) {
  if (!gadgetUnlocked(id)) return { ok: false, msg: "该挂件尚未解锁" };
  const i = equipData.gadgets.indexOf(id);
  if (i >= 0) {
    equipData.gadgets.splice(i, 1);
  } else {
    const max = gadgetSlotMax();
    if (equipData.gadgets.length >= max) return { ok: false, msg: `挂件至多装备 ${max} 个，请先卸下一个` };
    equipData.gadgets.push(id);
  }
  saveEquipment();
  return { ok: true, msg: "" };
}
// —— 局外成长：武器升级 / 降级 / 挂件栏位提升 ——
// 返回 { ok, msg }：货币不足 / 已满级 / 已 1 级 等失败原因交给页面弹提示
// 开发者模式下升降级都不做货币操作（等级照样变）
function weaponLevelUp(id) {
  const lv = weaponLevel(id);
  if (lv >= wlMaxLevel()) return { ok: false, msg: "该武器已是最高等级" };
  const cost = wlCost(id, lv + 1);
  if (!DEV.on) {
    if (!walletHasCost(cost)) return { ok: false, msg: "货币不足，无法升级" };
    walletPayCost(cost);
  }
  equipData.levels[id] = lv + 1;
  saveEquipment();
  maybeUnlockPurgatory();   // R120b：只有在「真的升级了武器」这一刻判定炼狱解锁（getter 不再带副作用）
  return { ok: true, msg: "" };
}
function weaponLevelDown(id) {
  const lv = weaponLevel(id);
  if (lv <= 1) return { ok: false, msg: "该武器已是最低等级" };
  const cost = wlCost(id, lv);              // 降级返还升到该级时花掉的货币
  if (!DEV.on) walletRefundCost(cost);
  if (lv - 1 <= 1) delete equipData.levels[id]; else equipData.levels[id] = lv - 1;
  saveEquipment();
  return { ok: true, msg: "" };
}
// 提升挂件栏位：花金点 +1（上限 CONFIG.growth.gadgetSlotMax）
function gadgetSlotUpgrade() {
  const cost = gadgetSlotNextCost();
  if (cost == null) return { ok: false, msg: CONFIG.growth.slotCard.maxText };
  if (!DEV.on) {
    if (wallet.gold < cost) return { ok: false, msg: "金点不足，无法增加挂件栏位" };
    spendGold(cost);
    saveWallet();
  }
  equipData.gadgetSlots = gadgetSlotMax() + 1;
  saveEquipment();
  return { ok: true, msg: "" };
}
// 应用单个挂件效果（须在 resetGame 之后调用：resetGame 会把 mods 复位）
function applyGadgetEffect(id) {
  const G = CONFIG.gadget, m = player.mods;
  if (id === "shoes") m.moveSpeedMult *= G.shoes.speedMult;
  else if (id === "medal") m.outgoingDamageMult *= G.medal.damageMult;
  else if (id === "gloves") m.critChance += G.gloves.crit;
  else if (id === "evilBracer") m.evilBracer = true; // 倍率读 CONFIG.gadget.evilBracer.debuffMult（走 debuffDamageMult）
  else if (id === "armor") m.armor += G.armor.armor;
  else if (id === "fineArmor") m.armor += G.fineArmor.armor;
  else if (id === "remedy") m.regenRate += G.remedy.regen;
  else if (id === "gel") m.maxHpPct += G.gel.maxHpPct; // 百分比加成：在「基础 + 固定加成」之上乘算
  else if (id === "steelSkin") m.steelSkinReduce += G.steelSkin.damageReduce; // 独立一层伤害减免（见 takeDamage）
  else if (id === "shield") m.shieldPicks += G.shield.picks;
  else if (id === "goldMagnet") m.currencyPickupRange = Math.max(m.currencyPickupRange, G.goldMagnet.pickupRange);
  else if (id === "greed") m.goldDropBonus += G.greed.goldDrop;
  else if (id === "phantom") m.phantom = true;
  else if (id === "frost") m.frostAura = true;
  else if (id === "helmet") {
    m.armor += G.helmet.armor;
    m.outgoingDamageMult *= G.helmet.damageMult;
    m.critChance += G.helmet.crit;
  }
  // —— 至尊四件套：效果全部复用既有机制，这里只做「参数合并」——
  else if (id === "barbarianCore") {
    const C = G.barbarianCore;
    m.outgoingDamageMult *= C.damageMult;
    m.critChance += C.crit;
    m.poisonOnHit = true;              // 所有攻击附带中毒（与「淬毒」同一入口）
    m.coreDebuffMult = C.debuffMult;   // 所有 buff（buff）伤害 ×3，见 debuffDamageMult()
  }
  else if (id === "sovereignCore") {
    const C = G.sovereignCore;
    m.armor += C.armor;
    m.regenRate += C.regen;
    m.baseHpOverride = C.baseHp;       // 基础生命值改为 150（见 maxHpTotal）
    m.maxHpPct += C.maxHpPct;
    m.steelSkinReduce += C.damageReduce;
    m.shieldPicks += 1;                // 自带举盾能力（不依赖是否装备「盾牌」）
    m.shieldFullBlock = true;          // 举盾方向伤害全部抵消（见 shieldBlock）
  }
  else if (id === "flashCore") {
    const C = G.flashCore;
    m.moveSpeedMult *= C.speedMult;
    player.dashCdMax = Math.max(CONFIG.items.ninja.cdMin, player.dashCdMax * C.dashCdMult); // 冷却上限直接减半（HUD 环形进度同步）
    m.phantom = true;                  // 复用「幻影护符」的瞬移实现
    m.phantomCdOverride = C.phantomCd; // 但冷却改 5s
  }
  else if (id === "utilityCore") {
    const C = G.utilityCore;
    m.currencyPickupRange = Math.max(m.currencyPickupRange, C.pickupRange);
    m.goldDropBonus += C.goldDrop;
    m.crystalDropBonus += C.crystalDrop;
    m.frostAura = true;                // 复用「寒冰屏障」的减速 + 受击冰爆
    m.breathBonus += C.breath;
    m.waterDragIgnore = true;
    m.nightVisMult = C.nightVisMult;
  }
  // —— 炼狱区两件（R123）——
  else if (id === "chargeShield") {
    const C = G.chargeShield;
    m.armor += C.armor;
    m.dashImmune = true;               // 冲刺期间免疫所有伤害（见 takeDamage）
    // 冲刺撞击伤害单独记一层：与「撞死他们」取较大值（不互相覆盖，见 dashDamageTotal）
    m.coreDashDamage = C.dashDamage;
  }
  else if (id === "rainUmbrella") {
    m.umbrella = true;                 // 擦弹蓄能（细圆环 / 能量加成 / 满能量免伤）
    m.umbrellaEnergy = 0;
  }
  // —— R142：炼狱区「地宫之砖」——机关三件套实体在 updatePlaying 惰性生成（挂上即召唤）——
  else if (id === "gongBrick") {
    m.gongBrick = true;
  }
  // —— R131：终极挂件「无限」= 其余全部挂件（普通 + 炼狱）效果之和 ——
  else if (id === "infinite") {
    for (const g of GADGETS) if (g.id !== "infinite") applyGadgetEffect(g.id);
    m.multiFire = true;   // R148f：按住左键时装备的全部武器同时开火
  }
}
// 应用全部已装备挂件（生命上限加成之后再统一补满生命）
function applyGadgets() {
  for (const id of equipData.gadgets) applyGadgetEffect(id);
  player.hp = player.maxHpTotal;
}
// 应用「局外武器等级」加成（须在 resetGame 之后调用：mods 刚被复位）
// 数值倍率一次性乘进 mods；机制开关（扔剑 / 超量激光 / 溅射 / 电球 / 残留 / 暗影弹 / 射速渐增）在此置位
function applyWeaponLevels() {
  const m = player.mods, G = CONFIG.growth;
  // (1) 能量剑：伤害 / 范围倍率；4 级起每挥舞 5 次扔剑旋砍
  m.bladeDmgMult *= wlNum("blade", "dmg");
  m.bladeRadiusMult *= wlNum("blade", "range");
  m.bladeThrow = weaponLevel("blade") >= 4;
  m.bladeThrowCount = 0;
  m.bladeThrowMult = weaponLevel("blade") >= 5 ? G.bladeThrow.extraMult : 1;
  // (1b) 凛冽（R122）：伤害 / 挥舞速度倍率；4 级起解锁寒霜波（5 级缩短间隔）
  {
    const FB = CONFIG.weapons.frostblade, lvFB = weaponLevel("frostblade");
    m.frostbladeDmgMult *= wlNum("frostblade", "dmg");
    m.frostbladeRateMult *= wlNum("frostblade", "rate");
    m.frostWaveInterval = lvFB >= 5 ? FB.wave.interval5 : (lvFB >= 4 ? FB.wave.interval4 : 0);
    m.frostWaveT = 0;
  }
  // (2) 粒子枪：伤害 / 弹速倍率 + 5 级巨型子弹 + 3 级起射速渐增
  m.particleDmgBonus += CONFIG.weapons.particle.damage * (wlNum("particle", "dmg") - 1);
  m.particleSpeedMult = wlNum("particle", "speed");
  m.particleBulletMult = weaponLevel("particle") >= 5 ? G.particleBigBullet : 1;
  m.particleGun = weaponLevel("particle") >= 5;
  m.particleRamp = weaponLevel("particle") >= 3;
  m.particleRampT = 0;
  // (3) 激光炮：伤害加成 + 射速倍率 + 4 级起连续射击触发巨型超量激光
  m.laserDmgBonus += CONFIG.weapons.laser.damage * (wlNum("laser", "dmg") - 1);
  m.laserRateMult = wlNum("laser", "rate");
  m.laserSuper = weaponLevel("laser") >= 4;
  m.laserPhase = "normal";
  m.laserCycleT = 0;
  // (4) 霰弹枪：伤害加成 + 射弹数增量 + 4 级起命中溅射
  m.shotgunDmgBonus += CONFIG.weapons.shotgun.damage * (wlNum("shotgun", "dmg") - 1);
  m.shotgunCountBonus = wlNum("shotgun", "count");
  const sl = weaponLevel("shotgun");
  m.shotgunSplashRadius = sl >= 4 ? CONFIG.growth.shotgunSplash.radius : 0;
  m.shotgunSplashPct = sl >= 5 ? 1 : (sl >= 4 ? CONFIG.growth.shotgunSplash.softPct : 0);
  // (5) 雷霆万钧：伤害 / 射速倍率 + 4 级起分裂时生电球
  m.thunderDmgMult *= wlNum("thunder", "dmg");
  m.thunderRateMult *= wlNum("thunder", "rate");
  m.thunderOrb = weaponLevel("thunder") >= 4;
  // (6) 猎命镰刀：伤害倍率 + 飞行距离倍率 + 4/5 级残留与追踪
  m.scytheLvDmgMult = wlNum("scythe", "dmg");
  m.scytheTravelMult = wlNum("scythe", "travel");
  const sc = weaponLevel("scythe");
  m.scytheLingerTime = sc >= 4 ? CONFIG.growth.scytheLinger.time : 0;
  m.scytheTrackSpeed = sc >= 5 ? CONFIG.growth.scytheLinger.trackSpeed : 0;
  // (7) 黑漩：伤害倍率 + 4 级起漩涡周期发射追踪暗影弹
  m.vortexDmgMult *= wlNum("vortex", "dmg");
  m.vortexBolt = weaponLevel("vortex") >= 4;
  // (8) 至尊征戮之矛：伤害 / 射速倍率
  m.spearLvDmgMult = wlNum("spear", "dmg");
  m.spearRateMult = wlNum("spear", "rate");
  // (9) 白饭发射器（R147）：饭粒 + 小肥鲸冲撞伤害 / 小肥鲸行为速度（冲撞速度 ×k、时长 ÷k）/ 小肥鲸数量
  m.riceDmgMult *= wlNum("rice", "dmg");
  m.riceWhaleSpeedMult *= wlNum("rice", "speed");
  m.riceWhaleCount = Math.max(1, Math.round(wlNum("rice", "whales")));
}

/* ============================================================
 * 货币系统：金点 / 晶标
 * 数量持久化在 localStorage（CONFIG.currency.signInGold 同段配置里），首页右上角常驻显示；
 * 局内拾取时右下角滑入一条货币条（停留 3s 后滑出）。
 * 掉落入口：grantKillCurrency()（小怪死亡）/ grantSiegeCrystalDrops()（攻城资源包被击破）
 * ============================================================ */
const WALLET_KEY = "zhenglu_wallet"; // 与其它存档键同前缀 → 自动进入导出存档
function walletDefaults() {
  return { gold: 0, crystal: { white: 0, blue: 0, purple: 0, red: 0 }, lastSignIn: "" };
}
// 规范化读入的存档：数值一律取非负整数，稀有度只收已知键
function normalizeWallet(d) {
  const base = walletDefaults();
  if (!d || typeof d !== "object") return base;
  base.gold = Math.max(0, Math.floor(Number(d.gold) || 0));
  const c = (d.crystal && typeof d.crystal === "object") ? d.crystal : {};
  for (const r of CONFIG.currency.crystal.rarities) base.crystal[r] = Math.max(0, Math.floor(Number(c[r]) || 0));
  base.lastSignIn = typeof d.lastSignIn === "string" ? d.lastSignIn : "";
  return base;
}
let wallet = walletDefaults();
try { wallet = normalizeWallet(JSON.parse(localStorage.getItem(WALLET_KEY) || "null")); } catch (e) { /* 读取失败用默认值 */ }
function saveWallet() {
  if (storageWriteLocked) return; // 与其它写盘函数共用闸门：导入存档后到刷新前不写盘
  try { localStorage.setItem(WALLET_KEY, JSON.stringify(wallet)); } catch (e) { /* 写入失败静默忽略 */ }
}
function walletCrystal(rarity) { return wallet.crystal[rarity] || 0; }
// 本地日期键（YYYY-MM-DD）：每日签到判定用（按玩家本地时区，不用 UTC）
function todayKey() {
  const d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

// —— 局内右下角货币条 / 每日签到弹层的状态 ——
let currencyDrops = [];   // 场上的货币掉落物（金点 / 晶标）
let walletHudT = 0;       // 货币条剩余显示时间（含滑入滑出；<=0 视为隐藏）
let walletHudRows = [];   // 当前要显示的货币种类（去重；显示数量取 wallet 现值）
let signInPopupOn = false;// 每日签到弹层是否显示
let signInPopupT = 0;     // 弹层出现后的时间（入场动画用）

// 拾取到某种货币 → 记入货币条（同类合并，重置停留计时；显示的是「当前持有总数」）
function walletHudPush(kind, rarity) {
  const key = kind + ":" + (rarity || "");
  if (!walletHudRows.some(r => r.key === key)) walletHudRows.push({ key: key, kind: kind, rarity: rarity || "" });
  walletHudT = CONFIG.currency.hud.holdTime + CONFIG.currency.hud.slideTime;
}
function walletAddGold(n) {
  n = Math.floor(n);
  if (n <= 0) return;
  wallet.gold += n;
  saveWallet();
  walletHudPush("gold", "");
}
function walletAddCrystal(rarity, n) {
  n = Math.floor(n);
  if (n <= 0 || wallet.crystal[rarity] === undefined) return;
  wallet.crystal[rarity] += n;
  saveWallet();
  walletHudPush("crystal", rarity);
  achOnCrystal(rarity, n);   // R119：紫色晶标（稀世之宝）/ 红色晶标（初到炼狱）
}
// 获得晶标 → 成就计数（累计值，花掉也不会回退）
function achOnCrystal(rarity, n) {
  n = Math.floor(n);
  if (n <= 0) return;
  if (rarity === "purple") { achData.purpleGot += n; checkAchievements(); }
  else if (rarity === "red") { achData.redGot += n; checkAchievements(); }
}
// 老玩家追溯（R119）：只按「当前持有量」补一次下限 ——
// 历史「拿到又花掉」的晶标无法回溯，所以这里取 max(已记录, 当前持有)，不会把进度越补越少。
// 由 achRetroCrystals() 在启动 / 重读存档时调用。
function achRetroCrystals() {
  achData.purpleGot = Math.max(achData.purpleGot || 0, walletCrystal("purple"));
  achData.redGot = Math.max(achData.redGot || 0, walletCrystal("red"));
}
// 晶标 → 金点 兑换：花掉 n 个 rarity 晶标，换成 n × 比率 的金点（返回是否成功）
// 比率见 CONFIG.currency.exchange（白 100 / 蓝 300 / 紫 600 / 红 1000）；数量不足则不兑换
function walletExchange(rarity, n = 1) {
  const rate = CONFIG.currency.exchange[rarity] || 0;
  n = Math.floor(n);
  if (rate <= 0 || n <= 0) return false;
  if (walletCrystal(rarity) < n) return false;
  wallet.crystal[rarity] -= n;
  wallet.gold += rate * n;
  saveWallet();
  return true;
}
// 每日签到：跨天则发一次金点并弹出提示卡（返回是否本次签到成功）
function walletCheckSignIn() {
  const today = todayKey();
  if (wallet.lastSignIn === today) return false;
  wallet.lastSignIn = today;
  wallet.gold += CONFIG.currency.signInGold;
  saveWallet();
  signInPopupOn = true;
  signInPopupT = 0;
  return true;
}

// —— 掉落：难度统一乘子（掉落量与掉率都随难度线性放大）——
function currencyDiffMult() { return CONFIG.currency.drop.scaleByDifficulty ? difficulty : 1; }
// 小怪死亡：掉落金点。数量 = floor(击杀得分 / perScore) × 浮动(0.7~1.3) × 难度，取整；
// 再乘上「贪婪证」的金点掉落加成（+25%）与炼狱模式的金点倍率，最后才拆成大小金点。
function grantKillCurrency(x, y, scoreValue) {
  const G = CONFIG.currency.gold;
  const bonus = (typeof player !== "undefined" && player && player.mods) ? (player.mods.goldDropBonus || 0) : 0;
  const pg = purgatoryRun ? CONFIG.purgatory.goldMult : 1; // R117：炼狱金点翻倍
  const n = Math.round(Math.floor(scoreValue / G.perScore) * rand(G.multMin, G.multMax) * currencyDiffMult() * (1 + bonus) * pg);
  if (n <= 0) return;
  const big = Math.floor(n / G.largePer);
  for (let i = 0; i < big; i++) currencyDrops.push(new CoinDrop(x, y, true));
  for (let i = 0; i < n - big * G.largePer; i++) currencyDrops.push(new CoinDrop(x, y, false));
}
// 晶标掉率加成（「至尊化险核心」+25%）：乘在每一条掉率上（不是加在掷骰结果上）
function crystalDropBonusMult() {
  const b = (typeof player !== "undefined" && player && player.mods) ? (player.mods.crystalDropBonus || 0) : 0;
  return 1 + b;
}
// 晶标稀有度升级表（炼狱：掉落的白/蓝/紫依次升级为蓝/紫/红；红再往上仍为红）
const PURG_CRYSTAL_UP = { white: "blue", blue: "purple", purple: "red", red: "red" };
function purgUpgradeRarity(r) { return (purgatoryRun && CONFIG.purgatory.crystalUpgrade) ? (PURG_CRYSTAL_UP[r] || r) : r; }
// 非攻城玩法：按当前波次 + 难度判定晶标（各稀有度独立掷骰，可同时掉落）
function grantCrystalDrops(x, y) {
  const N = CONFIG.currency.drop.normal, k = currencyDiffMult() * crystalDropBonusMult();
  const P = CONFIG.purgatory;
  // 炼狱：白色晶标改成「全程 2%」由敌怪掉落（无波次与难度门槛），并同样享受稀有度升级
  if (purgatoryRun && Math.random() < P.whiteAlwaysChance * k) currencyDrops.push(new CrystalDrop(x, y, purgUpgradeRarity("white")));
  for (const r of CONFIG.currency.crystal.rarities) {
    const cfg = N[r];
    if (!cfg) continue;                                          // 红色晶标暂无获取途径
    if (wave < cfg.wave) continue;
    if (cfg.minDifficulty != null && difficulty < cfg.minDifficulty) continue;
    if (Math.random() < cfg.chance * k) currencyDrops.push(new CrystalDrop(x, y, purgUpgradeRarity(r)));
  }
}
// 攻城玩法：资源包被击破时判定晶标（二 / 三级敌区才出蓝、三级敌区且高难度才出紫）
function grantSiegeCrystalDrops(x, y, zoneIdx) {
  const S = CONFIG.currency.drop.siege, k = currencyDiffMult() * crystalDropBonusMult();
  const P = CONFIG.purgatory;
  if (purgatoryRun && Math.random() < P.whiteAlwaysChance * k) currencyDrops.push(new CrystalDrop(x, y, purgUpgradeRarity("white")));
  for (const r of CONFIG.currency.crystal.rarities) {
    const cfg = S[r];
    if (!cfg) continue;
    if (cfg.zones && cfg.zones.indexOf(zoneIdx) < 0) continue;
    if (cfg.minDifficulty != null && difficulty < cfg.minDifficulty) continue;
    if (Math.random() < cfg.chance * k) currencyDrops.push(new CrystalDrop(x, y, purgUpgradeRarity(r)));
  }
}
// 迷你 boss 击杀奖励（R118b）：每次击杀掷一次「红色晶标」——
//   p = redCrystalChance × 难度 ×（未击败过 1.0 / 已击败过 redDropDefeatMult，R150）；p > 100% 时整数部分必掉、
//   小数部分再掷一次（例如 1.35 → 必定 1 个 + 35% 再掉 1 个）。
//   defeatedBefore 由调用方传「击杀前」的击败记录快照 —— achOnKill 会先把本次击杀写进记录，不能让本次掉落给自己打折。
//   R151：一个红标都没掉出来时改补 1 个紫标（保底，紫色稀有度与紫色掉落在其他玩法里一致）——已击败过 ×0.25 之后
//   经常不足 1 个，紫标保底能维持「打过迷你 boss 必有收获」的手感。
function grantMiniBossRedCrystals(x, y, defeatedBefore) {
  const M = CONFIG.purgatory.miniBoss;
  const mult = defeatedBefore && M.redDropDefeatMult != null ? M.redDropDefeatMult : 1;
  const p = Math.max(0, M.redCrystalChance * currencyDiffMult() * mult);
  let n = Math.floor(p);
  if (Math.random() < p - n) n++;
  // R151：没掉红标 → 补 1 个紫标（按掉落事件算：整次击杀一次保底，不是每个红标位置都补）
  if (n <= 0) { currencyDrops.push(new CrystalDrop(x, y, "purple")); return; }
  for (let i = 0; i < n; i++) currencyDrops.push(new CrystalDrop(x, y, "red"));
}

// 货币吸附半径：基础值 与「吸金磁」提供的下限取较大值（挂件只提升，不缩小）
function pickupRangeWith(base) {
  const extra = (typeof player !== "undefined" && player && player.mods) ? (player.mods.currencyPickupRange || 0) : 0;
  return Math.max(base, extra);
}

// —— 金点掉落物：朝四周抛物线弹跳数次后静止，静止后轻微上下浮动，5 秒后消失 ——
// 世界坐标 (x, y) 只受水平速度影响；z 为「视觉高度」（抛物线），拾取只看世界坐标
class CoinDrop {
  constructor(x, y, big) {
    const G = CONFIG.currency.gold;
    this.kind = "gold";
    this.big = !!big;                       // 大金点 = 10 个（20px），小金点 = 1 个（10px）
    this.value = this.big ? G.largePer : 1;
    this.r = (this.big ? G.largeSize : G.smallSize) / 2;
    this.x = x; this.y = y;
    const a = rand(0, TAU);                 // 朝四周散开
    const sp = rand(G.leapSpeed * 0.35, G.leapSpeed);
    this.vx = Math.cos(a) * sp;
    this.vy = Math.sin(a) * sp;
    this.z = 0;                             // 视觉高度 (px)
    this.vz = rand(G.leapSpeed * 0.6, G.leapSpeed); // 初始竖直上抛速度
    this.bounceLeft = G.leapCount;          // 剩余弹跳次数
    this.rest = false;                      // 弹跳结束 → 静止
    this.bobT = rand(0, TAU);
    this.age = 0;
    this.dead = false;
    this.phase = "drop";                    // drop（场上）→ attract（吸向玩家）→ fly（飞向货币条）
    this.flyT = 0;                          // fly 阶段已飞行时间 (s)
    this.flyFrom = null; this.flyTo = null; // fly 阶段的屏幕坐标起点 / 终点
  }
  update(dt) {
    const G = CONFIG.currency.gold;
    if (this.phase !== "drop") { currencyUpdatePickupFx(this, dt); return; } // 吸附 / 飞行交给通用拾取特效
    this.age += dt;
    this.bobT += dt;
    if (this.age >= goldLife(this.x, this.y)) { this.dead = true; return; } // 超时消失（冰雪天：翻倍；海岛落水：减半）
    if (!this.rest) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.z += this.vz * dt;
      this.vz -= G.leapGravity * dt;
      if (this.z <= 0) {                    // 落地：反弹 or 静止
        this.z = 0;
        if (this.bounceLeft > 0 && this.vz < -60) {
          this.bounceLeft--;
          this.vz = -this.vz * G.leapKeep;
          this.vx *= G.leapKeep;
          this.vy *= G.leapKeep;
        } else {
          this.rest = true;
          this.vx = 0; this.vy = 0; this.vz = 0;
        }
      }
    }
    // 进入吸附半径 → 被吸向玩家（此后不再弹跳、不再计时消失）
    if (dist(this.x, this.y, player.x, player.y) <= this.pickupDist) currencyBeginAttract(this);
  }
  get pickupDist() { return pickupRangeWith(CONFIG.currency.gold.pickupDist); }
  pickup() { sfxCoinPick(); walletAddGold(this.value); }
  draw() {
    const G = CONFIG.currency.gold;
    if (this.phase === "fly") return;               // 飞行阶段由屏幕空间图层绘制（见 drawCurrencyFly）
    const left = goldLife(this.x, this.y) - this.age;
    const fade = left < 1 ? clamp(left, 0, 1) : 1;   // 最后 1s 渐隐
    const bob = this.rest ? Math.sin(this.bobT * G.bobSpeed) * G.bobAmp : 0;
    const drawY = this.y + bob - this.z;             // 空中阶段抬高本体
    if (this.z > 1) {                                // 空中：地面投影（半径随高度收缩）
      const k = clamp(1 - this.z / (G.leapSpeed * 1.2), 0.35, 1);
      ctx.globalAlpha = 0.22 * fade * k;
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.ellipse(this.x, this.y, this.r * k, this.r * 0.35 * k, 0, 0, TAU);
      ctx.fill();
    }
    // 呼吸缩放 + 中心不透明、向四周衰减的金色圆
    const breathe = 1 + Math.sin(this.bobT * G.bobSpeed) * 0.12;
    const rad = this.r * breathe;
    ctx.globalAlpha = fade;
    const gr = ctx.createRadialGradient(this.x, drawY, 0, this.x, drawY, rad);
    gr.addColorStop(0, "rgba(255,240,170,1)");
    gr.addColorStop(0.45, "rgba(255,205,60,0.92)");
    gr.addColorStop(1, "rgba(255,170,0,0)");
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(this.x, drawY, rad, 0, TAU);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.85)"; // 高光
    ctx.beginPath();
    ctx.arc(this.x - rad * 0.28, drawY - rad * 0.28, Math.max(1, rad * 0.22), 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// —— 晶标掉落物：缓慢上下浮动 + 圆环扩散特效；不过期（拾取/离开才消失）——
class CrystalDrop {
  constructor(x, y, rarity) {
    this.kind = "crystal";
    this.rarity = rarity;
    this.x = x; this.y = y;
    this.bobT = rand(0, TAU);
    this.age = 0;
    this.dead = false;
    this.phase = "drop";                    // drop（场上）→ attract（吸向玩家）→ fly（飞向货币条）
    this.flyT = 0;                          // fly 阶段已飞行时间 (s)
    this.flyFrom = null; this.flyTo = null; // fly 阶段的屏幕坐标起点 / 终点
  }
  update(dt) {
    if (this.phase !== "drop") { currencyUpdatePickupFx(this, dt); return; } // 吸附 / 飞行交给通用拾取特效
    this.age += dt;
    this.bobT += dt;
    // 进入吸附半径 → 被吸向玩家
    if (dist(this.x, this.y, player.x, player.y) <= this.pickupDist) currencyBeginAttract(this);
  }
  get color() { return CONFIG.currency.crystal.colors[this.rarity] || "#FFFFFF"; }
  get pickupDist() { return pickupRangeWith(CONFIG.currency.crystal.pickupDist); }
  pickup() { sfxCrystalPick(); walletAddCrystal(this.rarity, 1); }
  draw() {
    const C = CONFIG.currency.crystal;
    if (this.phase === "fly") return;               // 飞行阶段由屏幕空间图层绘制（见 drawCurrencyFly）
    const bob = Math.sin(this.bobT * C.bobSpeed) * C.bobAmp;
    const x = this.x, y = this.y + bob;
    const col = this.color;
    // 圆环扩散特效：按 ringLife 循环的多个环
    const period = C.ringLife;
    for (let k = 0; k < 2; k++) {
      const t = ((this.age + k * period / 2) % period) / period;   // 0 → 1
      const rr = 6 + (C.ringMax - 6) * t;
      ctx.globalAlpha = (1 - t) * 0.55;
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, rr, 0, TAU);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // 两层斜 45° 正方形空环（内层大小呼吸）—— 与首页 / 局内货币条共用同一套绘制
    drawCurrencyIcon("crystal", this.rarity, x, y, C.size / 2);
  }
}

/* ============================================================
 * 货币拾取特效：吸附 → 飞向右下角货币条
 * drop（场上弹跳 / 浮动）→ attract（吸到玩家身上）→ fly（屏幕空间飞向货币条，落到那一刻才入账）
 * ============================================================ */
// 进入吸附半径：清掉视觉高度与残余速度，转为「吸向玩家」
function currencyBeginAttract(d) {
  if (d.phase !== "drop") return;
  d.phase = "attract";
  d.z = 0;
  d.rest = true;
  d.vx = 0; d.vy = 0; d.vz = 0;
}
// 吸附 / 飞行两阶段推进（金点与晶标共用）
function currencyUpdatePickupFx(d, dt) {
  const F = CONFIG.currency.pickupFx;
  if (d.phase === "attract") {
    const dx = player.x - d.x, dy = player.y - d.y;
    const dd = Math.hypot(dx, dy);
    const step = F.attractSpeed * dt;
    if (dd <= Math.max(step, F.arriveDist)) { d.x = player.x; d.y = player.y; currencyBeginFly(d); return; }
    d.x += dx / dd * step;
    d.y += dy / dd * step;
    return;
  }
  // fly：屏幕空间飞行，飞满 flyTime 即落到货币条上 → 入账
  d.flyT += dt;
  if (d.flyT >= F.flyTime) { d.pickup(); d.dead = true; }
}
// 吸到玩家身上后起飞：记录屏幕坐标起点与货币条落点，并让货币条先滑入（数字在落点那一刻才跳）
function currencyBeginFly(d) {
  const from = worldToScreen(d.x, d.y);   // 视野缩放感知的世界→屏幕换算
  d.phase = "fly";
  d.flyT = 0;
  d.flyFrom = { x: from.x, y: from.y };
  walletHudPush(d.kind, d.rarity || "");   // 先让货币条出现（同时确定飞行目标行）
  const key = d.kind + ":" + (d.rarity || "");
  const idx = walletHudRows.findIndex(r => r.key === key);
  d.flyTo = walletHudRowPos(idx < 0 ? 0 : idx);
}
// 屏幕空间绘制飞行中的货币（在战场与货币条之上）：起步原大小 → 落到货币条时缩小
function drawCurrencyFly() {
  const F = CONFIG.currency.pickupFx;
  for (const d of currencyDrops) {
    if (d.phase !== "fly" || !d.flyFrom || !d.flyTo) continue;
    const k = clamp(d.flyT / F.flyTime, 0, 1);
    const e = 1 - Math.pow(1 - k, 2);                  // easeOutQuad：起步快、末段缓（像被吸过去）
    const dxs = d.flyTo.x - d.flyFrom.x, dys = d.flyTo.y - d.flyFrom.y;
    const len = Math.hypot(dxs, dys) || 1;
    const arc = Math.sin(Math.PI * k) * F.flyArc;      // 垂直于飞行方向的弧线偏移
    const x = d.flyFrom.x + dxs * e - dys / len * arc;
    const y = d.flyFrom.y + dys * e + dxs / len * arc;
    const r0 = d.kind === "gold"
      ? (d.big ? CONFIG.currency.gold.largeSize : CONFIG.currency.gold.smallSize) / 2
      : CONFIG.currency.crystal.size / 2;
    const r = r0 * (1 + (F.flyScale - 1) * k);
    ctx.globalAlpha = 1 - 0.3 * k;
    drawCurrencyIcon(d.kind, d.rarity || "", x, y, r);
  }
  ctx.globalAlpha = 1;
}

/* ============================================================
 * 货币显示：图标绘制 / 首页右上角 / 局内右下角货币条 / 每日签到弹层
 * ============================================================ */

// 货币图标（首页、局内货币条、签到卡共用）
//   gold    → 金色圆（中心不透明、向四周衰减，整体呼吸缩放）
//   crystal → 两层斜 45° 正方形空环（内层呼吸），颜色按稀有度
function drawCurrencyIcon(kind, rarity, x, y, r, alphaMult) {
  const am = alphaMult == null ? 1 : alphaMult;   // 可选整体透明度（奖励雨落地淡出时用）
  if (kind === "gold") {
    const G = CONFIG.currency.gold;
    const rad = r * (1 + Math.sin(globalTime * G.bobSpeed) * 0.12);
    const gr = ctx.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, "rgba(255,244,180,1)");
    gr.addColorStop(0.45, "rgba(255,205,60,0.92)");
    gr.addColorStop(1, "rgba(255,170,0,0)");
    ctx.globalAlpha = am;
    ctx.fillStyle = gr;
    ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath(); ctx.arc(x - rad * 0.28, y - rad * 0.28, Math.max(1, rad * 0.22), 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;
    return;
  }
  const C = CONFIG.currency.crystal;
  const col = C.colors[rarity] || "#FFFFFF";
  const inner = C.innerMin + (C.innerMax - C.innerMin) * (0.5 + 0.5 * Math.sin(globalTime * C.bobSpeed * 1.6));
  for (const k of [1, inner]) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = col;
    ctx.lineWidth = k === 1 ? 2.2 : 1.8;
    ctx.globalAlpha = (k === 1 ? 1 : 0.75) * am;
    ctx.strokeRect(-r * k, -r * k, r * 2 * k, r * 2 * k);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

// 首页右上角：金点一行（数字右侧带「+」兑换按钮）+ 四种晶标一行
// （晶标即使为 0 也显示，让玩家知道有这种货币）
function drawWalletHome() {
  const HM = CONFIG.currency.home;
  const R = CONFIG.currency.crystal.rarities;
  const right = W - HM.marginRight;
  const top = HM.top;
  const rowH = HM.rowH;
  const pg = walletPlusGeom();                 // 「+」按钮：金点数字右侧
  const goldRight = pg.cx - pg.w / 2 - HM.plusGap; // 金点数字的右边界（给按钮让位）
  ctx.save();
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  // 第一行：金点（数字在左，右侧「+」按钮 → 点击进入晶标兑换页）
  const gt = String(wallet.gold);
  ctx.font = "bold 18px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillStyle = "#FFD24A";
  ctx.fillText(gt, goldRight, top);
  drawCurrencyIcon("gold", "", goldRight - ctx.measureText(gt).width - 15, top, 9);
  drawWalletPlusButton(pg);
  // 第二行：晶标（右起依次为 红 / 紫 / 蓝 / 白）
  let x = right;
  ctx.font = "bold 15px Consolas, 'Microsoft YaHei', monospace";
  for (const r of R.slice().reverse()) {
    const txt = String(walletCrystal(r));
    ctx.fillStyle = CONFIG.currency.crystal.colors[r];
    ctx.fillText(txt, x, top + rowH);
    x -= ctx.measureText(txt).width + 15;
    drawCurrencyIcon("crystal", r, x, top + rowH, 7.5);
    x -= 23;
  }
  ctx.restore();
}

// 「+」按钮几何（同时用于绘制与点击判定）：贴在首页右上角、金点数字的右侧
function walletPlusGeom() {
  const HM = CONFIG.currency.home;
  const right = W - HM.marginRight;
  return { cx: right - HM.plusSize / 2, cy: HM.top, w: HM.plusSize, h: HM.plusSize };
}
// 首页右上角的「+」按钮：点击进入「晶标兑换金点」子页
function drawWalletPlusButton(g) {
  const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.w, g.h);
  const col = "#FFD24A";
  const rr = g.w * 0.28;
  const fx = uiFxBack("wallet-plus",
    (gg, k) => uiRoundRectPath(gg, g.cx - g.w * k / 2, g.cy - g.h * k / 2, g.w * k, g.h * k, rr),
    g.cx, g.cy, g.w, g.h, { hex: col, hovered, r: rr, scale: 0.02, pool: 0.3 });
  ctx.fillStyle = hovered ? "rgba(255,210,74,0.24)" : "rgba(255,210,74,0.10)";
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.6;
  fx.path(ctx);
  ctx.fill();
  ctx.stroke();
  uiFxFront(fx, g.cx, g.cy, col);
  // 十字「+」
  const a = g.w * 0.24;
  ctx.strokeStyle = col;
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(g.cx - a, g.cy); ctx.lineTo(g.cx + a, g.cy);
  ctx.moveTo(g.cx, g.cy - a); ctx.lineTo(g.cx, g.cy + a);
  ctx.stroke();
}

// 货币条某一行的「图标落点」（屏幕坐标）：拾取飞行物的目标；几何与 drawWalletHud 的绘制保持一致
function walletHudRowPos(index) {
  const HC = CONFIG.currency.hud;
  const pb = pauseBtnGeom();
  const y = pb.cy - pb.h / 2 - HC.bottomGap - HC.lineH / 2 - index * HC.lineH;
  const row = walletHudRows[index];
  let textW = 24;
  if (row) {
    const n = row.kind === "gold" ? wallet.gold : walletCrystal(row.rarity);
    ctx.save();
    ctx.font = "bold 18px Consolas, 'Microsoft YaHei', monospace";
    textW = ctx.measureText(String(n)).width;
    ctx.restore();
  }
  return { x: W - HC.marginRight - textW - 15, y: y };
}

// 局内右下角货币条：拾取到货币时滑入，停留 holdTime 后滑出
// 位置锚在「暂停」按钮上边缘之上，保证两者不重叠
function drawWalletHud() {
  if (walletHudT <= 0 || walletHudRows.length === 0) return;
  const HC = CONFIG.currency.hud;
  const total = HC.holdTime + HC.slideTime;
  const elapsed = total - walletHudT;
  let k = 1;
  if (elapsed < HC.slideTime) k = elapsed / HC.slideTime;              // 滑入
  else if (walletHudT < HC.slideTime) k = walletHudT / HC.slideTime;   // 滑出
  k = clamp(k, 0, 1);
  const ease = 1 - Math.pow(1 - k, 3);                                 // easeOutCubic
  const shift = (1 - ease) * (HC.marginRight + 220);                   // 未出现时整体在屏幕右侧之外
  const pb = pauseBtnGeom();
  const right = W - HC.marginRight + shift;
  let y = pb.cy - pb.h / 2 - HC.bottomGap - HC.lineH / 2;              // 自下而上排（第一行贴按钮）
  ctx.save();
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.globalAlpha = 0.35 + 0.65 * ease;
  ctx.font = "bold 18px Consolas, 'Microsoft YaHei', monospace";
  for (const row of walletHudRows) {
    const n = row.kind === "gold" ? wallet.gold : walletCrystal(row.rarity);
    const txt = String(n);
    ctx.fillStyle = row.kind === "gold" ? "#FFD24A" : (CONFIG.currency.crystal.colors[row.rarity] || "#FFFFFF");
    ctx.fillText(txt, right, y);
    drawCurrencyIcon(row.kind, row.rarity, right - ctx.measureText(txt).width - 15, y, HC.iconR);
    y -= HC.lineH;
  }
  ctx.restore();
}

/* ---- 晶标兑换金点子页（首页右上角金点右侧「+」按钮进入）----
 * 比率：1 白 = 100 / 1 蓝 = 300 / 1 紫 = 600 / 1 红 = 1000（CONFIG.currency.exchange）
 * 每行两个按钮：「兑换」= 兑 1 个；「全部」= 兑该稀有度的全部持有量 */
let exchangeMsg = "";         // 最近一次兑换结果文案
let exchangeMsgTimer = 0;     // 剩余显示时间 (s)
let exchangeMsgOk = true;     // 提示颜色：成功（绿）/ 失败（红）
let exchangeReturnState = STATE.START; // 「返回」回到哪个页面（首页 / 装备页 —— 装备页右上角也能点「+」进来）

// 兑换页 4 行（白 / 蓝 / 紫 / 红）的几何：同时用于绘制与点击判定
function exchangeRowGeom() {
  const R = CONFIG.currency.crystal.rarities;
  const w = 560, h = 76, gap = 16;
  const total = R.length * h + (R.length - 1) * gap;
  const y0 = H / 2 - total / 2 + 12;
  return R.map((r, i) => ({ rarity: r, cx: W / 2, cy: y0 + i * (h + gap) + h / 2, w: w, h: h }));
}
// 每行右侧的两个按钮：「兑换」（1 个）/「全部」
function exchangeBtnGeom(row) {
  const bw = 96, bh = 46;
  const right = row.cx + row.w / 2 - 18;      // 按钮区右边界
  return {
    one: { cx: right - bw - 12 - bw / 2, cy: row.cy, w: bw, h: bh },
    all: { cx: right - bw / 2, cy: row.cy, w: bw, h: bh }
  };
}
// 执行兑换：n 为个数（null / 省略 = 该稀有度全部）；结果写入提示文案
function doExchange(rarity, n) {
  const rate = CONFIG.currency.exchange[rarity] || 0;
  const cnt = (n == null) ? walletCrystal(rarity) : Math.floor(n);
  const cn = CONFIG.currency.crystal.names[rarity] || rarity;
  if (rate <= 0) { exchangeMsg = "该晶标暂不支持兑换"; exchangeMsgOk = false; exchangeMsgTimer = CONFIG.equipment.msgTime; return false; }
  if (!(cnt > 0)) { exchangeMsg = "没有可兑换的" + cn + "晶标"; exchangeMsgOk = false; exchangeMsgTimer = CONFIG.equipment.msgTime; return false; }
  if (!walletExchange(rarity, cnt)) { exchangeMsg = "兑换失败：晶标不足"; exchangeMsgOk = false; exchangeMsgTimer = CONFIG.equipment.msgTime; return false; }
  exchangeMsg = "已兑换 " + cn + "晶标 ×" + cnt + " → +" + (rate * cnt) + " 金点";
  exchangeMsgOk = true;
  exchangeMsgTimer = CONFIG.equipment.msgTime;
  return true;
}

function drawExchangeButton(g, label, enabled) {
  const hovered = enabled && inRect(mouse.x, mouse.y, g.cx, g.cy, g.w, g.h);
  const col = enabled ? "#FFD24A" : "#5A5A5A";
  const rr = Math.min(10, g.h / 2);
  const fx = uiFxBack("exc:" + label + ":" + Math.round(g.cx) + "," + Math.round(g.cy),
    (gg, k) => uiRoundRectPath(gg, g.cx - g.w * k / 2, g.cy - g.h * k / 2, g.w * k, g.h * k, rr),
    g.cx, g.cy, g.w, g.h, { hex: col, hovered, r: rr, scale: 0.02, pool: 0.3 });
  ctx.fillStyle = enabled ? (hovered ? "rgba(255,210,74,0.24)" : "rgba(255,210,74,0.10)") : "rgba(255,255,255,0.04)";
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.6;
  fx.path(ctx);
  ctx.fill();
  ctx.stroke();
  uiFxFront(fx, g.cx, g.cy, col);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = enabled ? "#FFD24A" : "#6E6E6E";
  ctx.font = "bold 19px 'Microsoft YaHei', sans-serif";
  ctx.fillText(label, g.cx, g.cy);
  ctx.textBaseline = "alphabetic";
}

function drawExchangeScreen() {
  const C = CONFIG.currency.crystal;
  const EX = CONFIG.currency.exchange;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#FFD24A";
  ctx.font = "40px 'Microsoft YaHei', sans-serif";
  ctx.fillText("晶标兑换", W / 2, 70);
  ctx.fillStyle = "#AAAAAA";
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  ctx.fillText("把用不上的晶标兑换成金点", W / 2, 106);
  // 当前持有：金点（图标 + 「当前金点」+ 数字，整体在标题下方水平居中）
  const gt = String(wallet.gold);
  const label = "当前金点 ";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.font = "16px 'Microsoft YaHei', sans-serif";
  const lw = ctx.measureText(label).width;
  ctx.font = "bold 20px Consolas, 'Microsoft YaHei', monospace";
  const gw = ctx.measureText(gt).width;
  const startX = W / 2 - (lw + gw + 26) / 2;
  drawCurrencyIcon("gold", "", startX + 9, 140, 9);
  ctx.fillStyle = "#999999";
  ctx.font = "16px 'Microsoft YaHei', sans-serif";
  ctx.fillText(label, startX + 26, 140);
  ctx.fillStyle = "#FFD24A";
  ctx.font = "bold 20px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillText(gt, startX + 26 + lw, 140);
  ctx.textBaseline = "alphabetic";

  // 4 行兑换项
  for (const row of exchangeRowGeom()) {
    const r = row.rarity;
    const have = walletCrystal(r);
    const rate = EX[r] || 0;
    const col = C.colors[r] || "#FFFFFF";
    const xLeft = row.cx - row.w / 2;
    // 卡片底
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.5;
    uiRoundRectPath(ctx, xLeft, row.cy - row.h / 2, row.w, row.h, 14);
    ctx.fill();
    ctx.stroke();
    // 晶标图标 + 名称 + 持有量
    drawCurrencyIcon("crystal", r, xLeft + 40, row.cy, 16);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = col;
    ctx.font = "bold 20px 'Microsoft YaHei', sans-serif";
    ctx.fillText((C.names[r] || r) + "晶标", xLeft + 72, row.cy - 6);
    ctx.fillStyle = have > 0 ? "#CCCCCC" : "#777777";
    ctx.font = "15px 'Microsoft YaHei', sans-serif";
    ctx.fillText("持有 " + have + " 个", xLeft + 72, row.cy + 20);
    // 兑换比率（右对齐到按钮区左侧）
    const bg = exchangeBtnGeom(row);
    ctx.textAlign = "right";
    ctx.fillStyle = "#999999";
    ctx.font = "15px 'Microsoft YaHei', sans-serif";
    ctx.fillText("1 个 = " + rate + " 金点", bg.one.cx - bg.one.w / 2 - 16, row.cy + 5);
    // 按钮
    const enabled = have > 0;
    drawExchangeButton(bg.one, "兑换", enabled);
    drawExchangeButton(bg.all, "全部", enabled);
  }

  // 兑换结果提示
  if (exchangeMsgTimer > 0 && exchangeMsg) {
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    const P = CONFIG.equipment;
    const alpha = clamp(exchangeMsgTimer / (P.msgTime * 0.4), 0, 1);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = exchangeMsgOk ? "#5BE07A" : "#FF6B6B";
    ctx.font = "18px 'Microsoft YaHei', sans-serif";
    ctx.fillText(exchangeMsg, W / 2, H - 118);
    ctx.globalAlpha = 1;
  }

  // 返回
  ctx.textAlign = "center";
  const by = H - 54;
  const hovered = inRect(mouse.x, mouse.y, W / 2, by, 160, 44);
  drawButton("返回", W / 2, by, 160, 44, hovered);
}

// 每日签到弹层（几何同时用于绘制与点击判定）
function signInOkGeom() { return { cx: W / 2, cy: H / 2 + 84, w: 168, h: 46 }; }
function drawSignInPopup() {
  if (!signInPopupOn) return;
  const t = clamp(signInPopupT / 0.3, 0, 1);
  const ease = 1 - Math.pow(1 - t, 3);
  ctx.save();
  ctx.globalAlpha = 0.55 * ease;
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = ease;
  const cardW = 420, cardH = 240;
  const x0 = W / 2 - cardW / 2, y0 = H / 2 - cardH / 2;
  ctx.fillStyle = "rgba(24,26,34,0.96)";
  ctx.strokeStyle = "#FFD24A";
  ctx.lineWidth = 2;
  uiRoundRectPath(ctx, x0, y0, cardW, cardH, 18);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#FFD24A";
  ctx.font = "bold 30px 'Microsoft YaHei', sans-serif";
  ctx.fillText("每日签到", W / 2, y0 + 52);
  ctx.fillStyle = "#DDDDDD";
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  ctx.fillText("今日金点已到账", W / 2, y0 + 94);
  const rt = " +" + CONFIG.currency.signInGold;
  ctx.font = "bold 32px Consolas, 'Microsoft YaHei', monospace";
  const tw = ctx.measureText(rt).width;
  drawCurrencyIcon("gold", "", W / 2 - tw / 2 - 17, y0 + 140, 15);
  ctx.fillStyle = "#FFD24A";
  ctx.fillText(rt, W / 2 + 17, y0 + 140);
  const b = signInOkGeom();
  const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h);
  const r2 = Math.min(10, b.h / 2);
  const fx = uiFxBack("signin|ok",
    (gg, k) => uiRoundRectPath(gg, b.cx - b.w * k / 2, b.cy - b.h * k / 2, b.w * k, b.h * k, r2 * k),
    b.cx, b.cy, b.w, b.h, { hex: "#FFD24A", hovered, r: r2, scale: 0.05 });
  ctx.fillStyle = hovered ? "rgba(255,210,74,0.22)" : "rgba(255,210,74,0.10)";
  ctx.strokeStyle = "#FFD24A";
  ctx.lineWidth = 1.8;
  fx.path(ctx); ctx.fill(); ctx.stroke();
  uiFxFront(fx, b.cx, b.cy, "#FFD24A");
  ctx.fillStyle = "#FFD24A";
  ctx.font = "bold 19px 'Microsoft YaHei', sans-serif";
  ctx.fillText("确定", b.cx, b.cy);
  ctx.restore();
}

/* ============================================================
 * 装备系统：新武器的弹体 / 挂件的随从（均为玩家侧实体）
 * 所有伤害一律走 playerDamage()，保证升级奖励 / 道具 / 挂件 / 开发者倍率一次性接入
 * ============================================================ */

// —— 雷霆万钧：朝光标射出「风暴战士同款」四分支闪电，沿轨迹电击敌怪 ——
// 一道闪电对同一只敌怪的每个命中点只结算一次（hit 集合按命中点对象去重）
class PlayerThunder {
  constructor(x, y, angle) {
    const B = CONFIG.weapons.thunder.bolt;
    this.cfg = B;
    this.segs = [];   // 轨迹段 { x0, y0, x1, y1, r, life, bid }
    this.heads = [{ x, y, angle, gen: 0, left: B.gens[0].dist, bid: 0, homing: true, tgtHp: null }];
    this.hit = new Set();
    this.hitStruct = new Set();   // 攻城玩法：已电过的结构物（每道闪电每个结构物只结算一次）
    this.done = false;            // 整道闪电是否已生成完毕（完毕后轨迹统一开始残留倒计时）
    this.dead = false;
  }
  // 追踪检测（仅武器闪电）：推进头 homingRadius 内发现敌怪 → 记录目标，下一帧闪电转向它
  // 每个推进头最多成功锁定一次；未发现则保持可用、下一帧继续找；分裂出的子头重新可用
  detectHoming(h) {
    const B = this.cfg;
    let best = null, bd = Infinity;
    // 注意：forEachHitPointInCircle 是宽相位查询（半径会额外加上全局最大命中点半径），
    // 命中点半径较大时可能查到 homingRadius 之外的敌怪 → 这里必须再做一次精确距离判定
    forEachHitPointInCircle(h.x, h.y, B.homingRadius, (e, hp) => {
      if (e.dead || e.noTrack) return;   // 不可追踪的实体（测试场靶子）不锁定
      const d = dist(hp.x, hp.y, h.x, h.y);
      if (d > B.homingRadius) return; // 精确判定：超出追踪半径的目标不锁定
      if (d < bd) { bd = d; best = hp; }
    });
    if (best) h.tgtHp = best; // 下一帧指向该命中点的实时位置（敌怪可能在间隙里移动，转瞬即达）
  }
  update(dt) {
    const B = this.cfg, T = CONFIG.weapons.thunder;
    const step = B.speed * dt;
    // 帧首：上一帧锁定的追踪目标 → 本帧（"下一帧"）闪电转向它；转向后该头不再追踪
    for (const h of this.heads) {
      if (h.tgtHp) {
        h.angle = Math.atan2(h.tgtHp.y - h.y, h.tgtHp.x - h.x);
        h.tgtHp = null;
        h.homing = false;
      }
    }
    const next = [];
    for (const h of this.heads) {
      if (h.homing) this.detectHoming(h);
      const g = B.gens[h.gen];
      const move = Math.min(step, h.left);
      const x1 = h.x + Math.cos(h.angle) * move, y1 = h.y + Math.sin(h.angle) * move;
      const seg = { x0: h.x, y0: h.y, x1, y1, r: g.r, life: Infinity, bid: h.bid }; // 生成期不倒计时（统一消失）
      this.segs.push(seg);
      this.hitSegment(seg, T);
      this.hitStructures(seg, T);
      h.x = x1; h.y = y1; h.left -= move;
      h.angle += rand(-B.jitterDeg, B.jitterDeg) * Math.PI / 180; // 每帧随机偏转
      if (h.left <= 0) {
        if (h.gen + 1 < B.gens.length) {
          for (const s of [-1, 1]) {
            next.push({ x: h.x, y: h.y, angle: h.angle + s * B.splitDeg * Math.PI / 180,
              gen: h.gen + 1, left: B.gens[h.gen + 1].dist, bid: h.bid * 2 + (s < 0 ? 0 : 1),
              homing: true, tgtHp: null }); // 子闪电重新获得追踪机会
          }
          // 局外 4 级：每次分裂额外生成 2 个闪烁电球，朝随机方向飘去（伤害 30）
          if (player.mods.thunderOrb) {
            for (let i = 0; i < CONFIG.growth.thunderOrb.count; i++) thunderOrbs.push(new ThunderOrb(h.x, h.y));
          }
        }
      } else next.push(h);
    }
    this.heads = next;
    // 整道闪电生成完毕（所有推进头走完/到末段）→ 全部轨迹统一开始残留倒计时
    if (this.heads.length === 0 && !this.done) {
      this.done = true;
      for (const s of this.segs) s.life = B.trailLife;
    }
    for (const s of this.segs) if (s.life !== Infinity) s.life -= dt;
    while (this.segs.length && this.segs[0].life <= 0) this.segs.shift();
    if (this.heads.length === 0 && this.segs.length === 0) this.dead = true;
  }
  // 单段轨迹 × 敌怪：线段—命中点判定（宽相位走 DDA，精确判定用点到线段距离）
  hitSegment(s, T) {
    const dx = s.x1 - s.x0, dy = s.y1 - s.y0;
    const len = Math.hypot(dx, dy);
    if (len < 1e-6) return;
    const ux = dx / len, uy = dy / len;
    forEachHitPointNearRay(s.x0, s.y0, ux, uy, s.r + T.hitRadiusPad, len + s.r + T.hitRadiusPad, (e, hp) => {
      if (this.hit.has(hp)) return;
      if (distToSeg(hp.x, hp.y, s.x0, s.y0, s.x1, s.y1) >= s.r + hp.r + T.hitRadiusPad) return;
      this.hit.add(hp);
      const dmg = playerDamage(T.damage + player.mods.thunderDmgBonus, player.mods.thunderDmgMult);
      e.takeHit(dmg, ux, uy, hp, CONFIG.weapons.thunder.knockback);
      debuffEnemy(e, "shock", CONFIG.growth.thunderDebuff); // 「带电」：-8HP/s
      pushDmgText(hp.x, hp.y - hp.r - 12, dmg);
      recordPlayerDamage(dmg);
    });
  }
  // 单段轨迹 × 攻城结构物（资源包 / 水晶 / 本区墙）：把结构物当「不会动的敌人」电击，
  // 每道闪电对每个结构物只结算一次（与敌怪的 hit 集合同一套去重语义）
  hitStructures(s, T) {
    if (!inSiege()) return;
    const ddx = s.x1 - s.x0, ddy = s.y1 - s.y0;
    const len2 = ddx * ddx + ddy * ddy || 1;
    for (const st of siegeStructures()) {
      if (st.destroyed || !siegeCanDamage(st) || this.hitStruct.has(st)) continue;
      // 取段上离结构物最近的点：t = 投影长度比，钳到 [0,1]；墙按「x 向距离」判（贯穿全场，不判 y）
      let hx, hy, hit;
      if (st.kind === "wall") {
        const t = Math.abs(ddx) > 1e-6 ? clamp((st.x - s.x0) / ddx, 0, 1) : 0;
        hx = s.x0 + ddx * t; hy = s.y0 + ddy * t;
        hit = Math.abs(hx - st.x) <= st.half + s.r;
      } else {
        const t = clamp(((st.x - s.x0) * ddx + (st.y - s.y0) * ddy) / len2, 0, 1);
        hx = s.x0 + ddx * t; hy = s.y0 + ddy * t;
        hit = dist(hx, hy, st.x, st.y) <= st.r + s.r;
      }
      if (!hit) continue;
      this.hitStruct.add(st);
      const dmg = playerDamage(T.damage + player.mods.thunderDmgBonus, player.mods.thunderDmgMult);
      st.takeDamage(dmg, hx, hy);
    }
  }
  draw() {
    drawBoltFx(this.segs, this.heads, this.cfg);   // 与风暴战士亡语落雷同一套渲染
  }
}

// —— 猎命镰刀：抛出的自转刀片（大刀片 / 分裂后的小刀片同伤害同运动）——
// 匀加速直线飞行：初速 speed0、0.6s 走完 travelDist（加速度由运动学推导），同时以 800°/s 自转；
// 大刀片走完射程 → 分裂成数枚小刀片均匀飞出（其中 1 枚必然指向最近的敌怪）；小刀片走完即消失；
// 「夺命之志」：追踪最近的敌怪命中点（最大转向角速度 homingDeg，只转方向不改速度）——
class ScytheBlade {
  constructor(x, y, angle, B, isChild) {
    this.B = B;
    this.x = x; this.y = y;
    this.angle = angle;            // 运动方向（追踪时会转向）
    this.rot = angle;              // 贴图自转角（与运动方向独立）
    this.speed = B.blade.speed0;
    // 匀加速：travelDist = speed0·T + a·T²/2 → a = 2·(dist − speed0·T)/T²（从 CONFIG 推导，勿硬编码）
    this.accel = 2 * (B.blade.travelDist - B.blade.speed0 * B.blade.travelTime) / (B.blade.travelTime * B.blade.travelTime);
    this.spin = B.blade.spinDeg * Math.PI / 180;
    this.r = B.blade.radius;
    // 局外等级：伤害倍率 + 飞行距离倍率（大刀片与小刀片共用同一份射程）
    this.travelDist = B.blade.travelDist * (player.mods.scytheTravelMult || 1);
    this.dmg = Math.max(1, Math.round(playerDamage(B.blade.damage + player.mods.scytheDmgBonus, player.mods.scytheLvDmgMult)));
    this.crit = lastCrit;               // 刀片伤害是否暴击（跳字用）
    this.isChild = isChild;
    this.homing = player.mods.scytheHoming; // 夺命之志：锁定后整个飞行期持续追踪
    this.traveled = 0;
    this.lingering = false;        // 局外 4 级：小刀片飞完射程后残留场上
    this.lingerT = 0;              // 残留剩余时间 (s)
    this.lingerTickT = 0;          // 残留期间距下一次伤害判定的时间 (s)
    this.hit = new Set();          // 已命中的命中点（每个命中点一次，穿透式）
    this.hitStruct = new Set();    // 攻城玩法：已结算过的结构物
    this.life = CONFIG.bullets.life; // R123：存在时长（不再飞出边界即清除）
    this.dead = false;
  }
  update(dt) {
    const B = this.B.blade;
    // 局外等级 4/5 级：小刀片飞完射程后残留场上，持续伤害碰到的敌人（5 级还会以 150px/s 追踪最近敌人）
    if (this.lingering) {
      this.lingerT -= dt;
      this.rot += this.spin * dt * 0.5;
      // 残留期间的伤害判定：每 tick 秒 1 次 —— 清空「已命中」集合，让同一敌怪每 tick 能再受击一次；
      // 两次 tick 之间集合持续累积，因此同一敌怪在 1 个 tick 内只会被结算 1 次。
      this.lingerTickT -= dt;
      if (this.lingerTickT <= 0) {
        this.lingerTickT += CONFIG.growth.scytheLinger.tick;   // 用 += 而非 = ：节奏不随帧率漂移
        this.hit.clear();
        this.hitStruct.clear();
      }
      const ts = player.mods.scytheTrackSpeed || 0;
      if (ts > 0) {
        let best = null, bd = Infinity;
        forEachHitPointInCircle(this.x, this.y, B.homingRadius, (e, hp) => {
          if (e.dead || e.noTrack) return;   // 不可追踪的实体（测试场靶子）不锁定
          const d = dist(hp.x, hp.y, this.x, this.y);
          if (d < bd) { bd = d; best = hp; }
        });
        if (best) {
          let da = Math.atan2(best.y - this.y, best.x - this.x) - this.angle;
          while (da > Math.PI) da -= TAU;
          while (da < -Math.PI) da += TAU;
          const maxTurn = 360 * Math.PI / 180 * dt;   // 残留刀片转向很快（视觉上「飘向」敌人）
          this.angle += clamp(da, -maxTurn, maxTurn);
        }
        this.x += Math.cos(this.angle) * ts * dt;
        this.y += Math.sin(this.angle) * ts * dt;
      }
      this.hitEnemies(B);
      if (this.lingerT <= 0) this.dead = true;
      return;
    }
    // 追踪（夺命之志）：朝搜索半径内最近的敌怪命中点转向，每帧最多转 homingDeg°/s × dt
    if (this.homing) {
      let best = null, bd = Infinity;
      forEachHitPointInCircle(this.x, this.y, B.homingRadius, (e, hp) => {
        if (e.dead || e.noTrack) return;   // 不可追踪的实体（测试场靶子）不锁定
        const d = dist(hp.x, hp.y, this.x, this.y);
        if (d < bd) { bd = d; best = hp; }
      });
      if (best) {
        let da = Math.atan2(best.y - this.y, best.x - this.x) - this.angle;
        while (da > Math.PI) da -= TAU;
        while (da < -Math.PI) da += TAU;
        const maxTurn = B.homingDeg * Math.PI / 180 * dt;
        this.angle += clamp(da, -maxTurn, maxTurn);
      }
    }
    const step = this.speed * dt;
    this.x += Math.cos(this.angle) * step;
    this.y += Math.sin(this.angle) * step;
    this.traveled += step;
    this.speed += this.accel * dt;
    this.rot += this.spin * dt;
    // 命中判定 + 攻城结构物（穿透式：同一命中点只结算一次）
    this.hitEnemies(B);
    // R123：存在时长耗尽后回收（取消「飞出战场边界即消失」）
    this.life -= dt;
    if (this.life <= 0) { this.dead = true; return; }
    // 走完射程：大刀片分裂成小刀片（快照外 push，下一帧才开始推进）；
    // 小刀片在 4 级起转入「残留」状态（5 秒，5 级期间追踪最近敌人），否则直接消失
    if (this.traveled >= this.travelDist) {
      if (!this.isChild) this.split();
      else if (player.mods.scytheLingerTime > 0) {
        this.lingering = true;
        this.lingerT = player.mods.scytheLingerTime;
        this.lingerTickT = 0;   // 进入残留立刻结算第 1 次，之后每 CONFIG.growth.scytheLinger.tick 秒一次
        this.speed = 0;
        this.accel = 0;
        return;
      }
      this.dead = true;
    }
  }
  // 命中判定：圆 × 敌怪命中点（穿透式，同一命中点只结算一次）+ 攻城结构物
  // 残留刀片（lingering）期间「已命中」集合每 tick 清空一次 → 同一敌怪每 tick 可再受击一次
  hitEnemies(B) {
    forEachHitPointInCircle(this.x, this.y, this.r + 60, (e, hp) => {
      if (e.dead || this.hit.has(hp)) return;
      if (dist(hp.x, hp.y, this.x, this.y) >= this.r + hp.r) return;
      this.hit.add(hp);
      const d = Math.hypot(hp.x - this.x, hp.y - this.y) || 1;
      e.takeHit(this.dmg, (hp.x - this.x) / d, (hp.y - this.y) / d, hp, B.knockback);
      pushDmgText(hp.x, hp.y - hp.r - 12, this.dmg, "#FFD700", this.crit);
      recordPlayerDamage(this.dmg);
    });
    // 攻城玩法：结构物（墙 / 资源包 / 水晶）受击（每个结构物一次）
    if (inSiege()) {
      const st = siegeStructAt(this.x, this.y, this.r);
      if (st && !this.hitStruct.has(st)) {
        this.hitStruct.add(st);
        st.takeDamage(this.dmg, this.x, this.y);
      }
    }
  }
  split() {
    const B = this.B;
    const n = Math.min(B.splitMax, B.splitMin + player.mods.scytheSplitBonus);
    // 其中 1 枚必然指向最近的敌怪（splitRadius 内取最近命中点；没有则继承大刀片方向）
    let ta = this.angle, bd = Infinity;
    forEachHitPointInCircle(this.x, this.y, B.blade.splitRadius, (e, hp) => {
      if (e.dead) return;
      const d = dist(hp.x, hp.y, this.x, this.y);
      if (d < bd) { bd = d; ta = Math.atan2(hp.y - this.y, hp.x - this.x); }
    });
    for (let i = 0; i < n; i++) {
      scytheBlades.push(new ScytheBlade(this.x, this.y, ta + i * TAU / n, B, true));
    }
  }
  draw() {
    const img = IMG.blade2;
    ctx.save();
    // 残留状态：随剩余时间淡出（4/5 级）
    if (this.lingering) ctx.globalAlpha = 0.4 + 0.6 * clamp(this.lingerT / Math.max(0.001, player.mods.scytheLingerTime), 0, 1);
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    if (img.complete && img.naturalWidth) {
      const size = this.r * 2.6;               // 贴图最长边（按原比例完整放入）
      const k = size / Math.max(img.width, img.height);
      ctx.drawImage(img, -img.width * k / 2, -img.height * k / 2, img.width * k, img.height * k);
    } else {
      // 贴图未就绪兜底：菱形刃
      ctx.fillStyle = "#CFEFFF";
      ctx.beginPath();
      ctx.moveTo(this.r * 1.6, 0);
      ctx.lineTo(0, this.r * 0.55);
      ctx.lineTo(-this.r * 1.6, 0);
      ctx.lineTo(0, -this.r * 0.55);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

/* ============================================================
 * 局外武器等级解锁的实体
 * 能量剑 4 级：扔剑旋砍 / 激光炮 4 级：巨型超量激光
 * 雷霆万钧 4 级：闪烁电球 / 黑漩 4 级：追踪暗影弹
 * ============================================================ */
let bladeThrows = [];   // 能量剑扔出的剑（飞向光标 → 原地绕一端旋砍 → 收回）
let superLasers = [];   // 巨型超量激光（宽 500px，持续 1.5s）
let thunderOrbs = [];   // 雷霆万钧分裂时生成的闪烁电球
let vortexBolts = [];   // 黑漩发射的追踪暗影弹
let gongBrickOrbs = []; // R142「地宫之砖」：环绕玩家的机关火珠
let gongVenoms = [];    // R142「地宫之砖」：受击发射的复仇毒炮
let gongTurret = null;  // R142「地宫之砖」：跟随玩家的迷你激光机关

// —— 能量剑 4 级：每挥舞 5 次把剑扔到光标处，原地绕「剑柄一端」旋转挥砍 3 圈（每圈 0.2s）后收回 ——
// 枢轴 = 落点处的剑柄末端；剑身从枢轴向外延伸 radius；每满一圈对半径内命中点结算一次
class BladeThrow {
  constructor(targetX, targetY, angle, dmg, spinRadius) {
    this.x = player.x; this.y = player.y;      // 枢轴（= 剑柄末端）位置
    this.angle = angle;                        // 剑身指向
    this.dmg = dmg;
    this.crit = lastCrit;                      // 扔剑伤害是否暴击（跳字用）
    this.radius = spinRadius;                  // 旋砍半径（已含 5 级额外倍率）
    this.tx = clamp(targetX, 20, CONFIG.arena.width - 20);
    this.ty = clamp(targetY, 20, CONFIG.arena.height - 20);
    this.phase = "fly";                        // fly → spin → return
    this.t = 0;
    this.lap = 0;
    this.hitSet = new Set();                   // 本圈已结算的命中点
    this.dead = false;
  }
  update(dt) {
    const T = CONFIG.growth.bladeThrow;
    if (this.phase === "fly") {
      const dx = this.tx - this.x, dy = this.ty - this.y;
      const d = Math.hypot(dx, dy);
      const step = T.flySpeed * dt;
      if (d <= step) { this.x = this.tx; this.y = this.ty; this.angle = 0; this.phase = "spin"; this.t = 0; this.lap = 0; sfxBladeThrow(); return; }
      this.x += dx / d * step; this.y += dy / d * step;
      this.angle = Math.atan2(dy, dx);
      return;
    }
    if (this.phase === "spin") {
      this.t += dt;
      this.angle += T.spinDir * TAU * dt / T.lapTime;   // 每 lapTime 秒转一圈（方向由 spinDir 决定）
      const done = Math.floor(this.t / T.lapTime);
      while (this.lap < done && this.lap < T.laps) {   // 每满一圈：剑刃扫过整圈 → 结算 + 挥砍音效
        this.lap++;
        this.sweep();
        sfxBladeThrow();
      }
      if (this.lap >= T.laps) this.phase = "return";
      return;
    }
    // return：剑飞回玩家（追玩家实时位置）
    const dx = player.x - this.x, dy = player.y - this.y;
    const d = Math.hypot(dx, dy);
    const step = T.returnSpeed * dt;
    if (d <= step) { this.dead = true; return; }
    this.x += dx / d * step; this.y += dy / d * step;
    this.angle = Math.atan2(dy, dx);
  }
  // 一圈的伤害：半径内逐命中点各一次（宽相位查询必须再做精确距离判定）
  sweep() {
    this.hitSet.clear();
    forEachHitPointInCircle(this.x, this.y, this.radius, (e, hp) => {
      if (e.dead || this.hitSet.has(hp)) return;
      const dd = dist(hp.x, hp.y, this.x, this.y);
      if (dd > this.radius + hp.r) return;
      this.hitSet.add(hp);
      e.takeHit(this.dmg, (hp.x - this.x) / (dd || 1), (hp.y - this.y) / (dd || 1), hp, CONFIG.weapons.blade.knockback);
      pushDmgText(hp.x, hp.y - hp.r - 12, this.dmg, "#FFD700", this.crit);
      recordPlayerDamage(this.dmg);
    });
    if (inSiege()) {   // 攻城玩法：旋砍同样震伤范围内的结构物
      for (const st of siegeStructures()) {
        if (st.destroyed || !siegeCanDamage(st)) continue;
        if (!structureOverlap(st, this.x, this.y, this.radius)) continue;
        st.takeDamage(this.dmg, st.x, st.kind === "wall" ? this.y : st.y);
      }
    }
  }
  draw() {
    const B = CONFIG.weapons.blade, F = B.fx;
    const R = this.radius;
    // 旋砍阶段：画与「挥舞能量剑」同款的 conic 角向拖尾扇带（绕着枢轴转一周 = 一整圈轨迹）
    if (this.phase === "spin") {
      const inner = CONFIG.player.radius + F.trailInnerPad;
      const mid = (R + inner) / 2, band = R - inner;
      const trailLen = CONFIG.growth.bladeThrow.trailArc * Math.PI / 180;  // 拖尾覆盖的角长 (rad)
      const ccw = CONFIG.growth.bladeThrow.spinDir < 0;
      const a0 = this.angle - trailLen;        // 拖尾起点（剑角后方）
      const a1 = this.angle;                   // 拖尾终点 = 剑锋
      let g;
      if (ctx.createConicGradient) {
        g = ctx.createConicGradient(a1, this.x, this.y);
        g.addColorStop(0.00, "rgba(223,243,255,1)");          // 剑锋（conic 0 点）：最亮
        g.addColorStop((trailLen / TAU) * 0.55, "rgba(155,217,255,0.55)");
        g.addColorStop(trailLen / TAU, "rgba(155,217,255,0)"); // 拖尾末端：全透明
      } else {
        const gx0 = this.x + Math.cos(a0) * mid, gy0 = this.y + Math.sin(a0) * mid;
        const gx1 = this.x + Math.cos(a1) * mid, gy1 = this.y + Math.sin(a1) * mid;
        g = ctx.createLinearGradient(gx0, gy0, gx1, gy1);
        g.addColorStop(0.00, "rgba(155,217,255,0)");
        g.addColorStop(0.55, "rgba(155,217,255,0.55)");
        g.addColorStop(1.00, "rgba(223,243,255,1)");
      }
      ctx.save();
      ctx.lineCap = "butt";
      ctx.globalAlpha = F.trailAlpha;
      ctx.strokeStyle = g;
      ctx.lineWidth = band;
      ctx.beginPath();
      ctx.arc(this.x, this.y, mid, a0, a1, ccw);
      ctx.stroke();
      ctx.restore();
    }
    // 剑体：与挥舞能量剑同款手绘剑体（枢轴 = 剑柄末端，剑尖朝 +x 延伸 radius）
    // 飞向落点的这段画几层残影，强化「被扔出去」的手感
    if (this.phase === "fly") {
      const sp = clamp(CONFIG.growth.bladeThrow.flySpeed * 0.012, 1, 10);
      for (let i = 3; i >= 1; i--) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.globalAlpha = 0.22 * (1 - i * 0.18);
        ctx.translate(-sp * (4 - i), 0);
        drawBladeBody(0, R, B);
        ctx.restore();
      }
    }
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    drawBladeBody(0, R, B);
    ctx.restore();
  }
}

// —— 激光炮 4 级：巨型超量激光（发射处 flash.png 闪光；对接触单位每 tick 秒结算 25 + 加成 的白板伤害）——
class SuperLaser {
  constructor(x, y, angle) {
    this.x = x; this.y = y;      // 发射点（发射瞬间的玩家位置）
    this.angle = angle;
    this.t = 0;
    this.tickT = 0;
    this.hitSet = new Set();
    this.dead = false;
  }
  update(dt) {
    const S = CONFIG.growth.superLaser;
    this.t += dt;
    // 发射点与闪光**相对玩家静止**：每帧跟随玩家当前位置（不相对地图固定）
    this.x = player.x;
    this.y = player.y;
    // 实时瞄准光标：朝当前光标角旋转，但角速度上限 = S.turnRate (°/s)
    const aim = aimDir();
    const want = Math.atan2(aim.y, aim.x);
    let diff = want - this.angle;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));    // 归一化到 (-π, π]
    const maxStep = (S.turnRate * Math.PI / 180) * dt;
    this.angle += clamp(diff, -maxStep, maxStep);
    this.tickT += dt;
    if (this.tickT >= S.tick) { this.tickT -= S.tick; this.hitSet.clear(); this.tickDamage(); }
    if (this.t >= S.duration) this.dead = true;
  }
  // 一次伤害节拍：整条巨激光带内的逐命中点各结算一次（多体节 Boss 逐体节）
  tickDamage() {
    const S = CONFIG.growth.superLaser, half = S.width / 2;
    const dirX = Math.cos(this.angle), dirY = Math.sin(this.angle);
    const A = CONFIG.arena;
    const reach = Math.hypot(A.width, A.height) + CONFIG.perf.gridCell;
    const dmg = playerDamage(S.damage + player.mods.laserDmgBonus);   // 白板 25 + 激光炮伤害加成
    forEachHitPointNearRay(this.x, this.y, dirX, dirY, half, reach, (e, hp) => {
      if (e.dead || this.hitSet.has(hp)) return;
      const ex = hp.x - this.x, ey = hp.y - this.y;
      if (ex * dirX + ey * dirY <= 0) return;                 // 只判定光束前方
      if (Math.abs(ex * dirY - ey * dirX) > half + hp.r) return;
      this.hitSet.add(hp);
      e.takeHit(dmg, dirX, dirY, hp, CONFIG.weapons.laser.knockback);
      pushDmgText(hp.x, hp.y - hp.r - 12, dmg, "#FFE24A");
      recordPlayerDamage(dmg);
    });
    if (inSiege()) damageStructuresRay(dirX, dirY, dmg, half);
  }
  // 把 #RRGGBB 解析成 "r,g,b"（供 rgba() 拼接）
  static rgbOf(hex) {
    return parseInt(hex.slice(1, 3), 16) + "," + parseInt(hex.slice(3, 5), 16) + "," + parseInt(hex.slice(5, 7), 16);
  }
  draw() {
    const S = CONFIG.growth.superLaser, half = S.width / 2;
    const A = CONFIG.arena;
    const len = Math.hypot(A.width, A.height);
    const fade = clamp(this.t / 0.08, 0, 1) * clamp((S.duration - this.t) / 0.25, 0, 1);
    const rgb = SuperLaser.rgbOf(S.color);
    const cs = clamp(S.coreStop, 0.02, 0.45);
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.globalAlpha = fade;
    ctx.lineCap = "round";                       // 两端圆头（发射端因此呈圆头端）
    // 垂直于光束的线性渐变：边缘透明 → 主体色 → 白热芯 → 主体色 → 透明（过渡连续无色带）
    const grad = ctx.createLinearGradient(0, -half, 0, half);
    grad.addColorStop(0, "rgba(" + rgb + ",0)");
    grad.addColorStop(0.22, "rgba(" + rgb + ",0.55)");
    grad.addColorStop(0.5 - cs, "rgba(" + rgb + ",0.92)");
    grad.addColorStop(0.5, S.core);
    grad.addColorStop(0.5 + cs, "rgba(" + rgb + ",0.92)");
    grad.addColorStop(0.78, "rgba(" + rgb + ",0.55)");
    grad.addColorStop(1, "rgba(" + rgb + ",0)");
    // 外层柔光（更宽、更淡）
    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = grad;
    ctx.globalAlpha = fade * S.glowAlpha;
    ctx.lineWidth = S.width * S.glowMult;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len, 0); ctx.stroke();
    // 主体光束
    ctx.globalAlpha = fade;
    ctx.lineWidth = S.width;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len, 0); ctx.stroke();
    ctx.restore();

    // ② 发射端闪光：直接用贴图素材 flash.png（尺寸由 CONFIG.growth.superLaser.flashSize 控制）
    const k = clamp(1 - this.t / S.duration, 0, 1);
    const size = S.flashSize * (0.62 + 0.38 * k);
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.t * S.flashSpin);
    ctx.globalAlpha = fade;
    ctx.globalCompositeOperation = "lighter";
    const fi = IMG.flash;
    if (fi && fi.complete && fi.naturalWidth) {
      ctx.drawImage(fi, -size / 2, -size / 2, size, size);
    } else {
      // 贴图未就绪兜底：柔和光斑（无棱角）
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, size / 2);
      g.addColorStop(0, "rgba(255,255,255,0.95)");
      g.addColorStop(0.45, "rgba(255,226,74,0.55)");
      g.addColorStop(1, "rgba(255,226,74,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, size / 2, 0, TAU); ctx.fill();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}
function fireSuperLaser() {
  const dir = aimDir();
  superLasers.push(new SuperLaser(player.x, player.y, Math.atan2(dir.y, dir.x)));
  sfxSuperLaser();
  sfxSuperLaserFire();
}

// —— 雷霆万钧 4 级：闪电每次分裂时生成的闪烁电球（朝随机方向飘去，接触逐命中点结算一次）——
class ThunderOrb {
  constructor(x, y) {
    const O = CONFIG.growth.thunderOrb;
    this.x = x; this.y = y;
    const a = rand(0, TAU);
    this.vx = Math.cos(a) * O.speed;
    this.vy = Math.sin(a) * O.speed;
    this.life = O.life;
    this.dmg = playerDamage(O.damage, player.mods.thunderDmgMult);
    this.crit = lastCrit;               // 电球伤害是否暴击（跳字用）
    this.hit = new Set();
    this.flick = rand(0, TAU);
    this.dead = false;
  }
  update(dt) {
    const O = CONFIG.growth.thunderOrb;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.life -= dt;
    this.flick += dt * 34;                                   // 闪烁相位
    forEachHitPointInCircle(this.x, this.y, O.radius, (e, hp) => {
      if (e.dead || this.hit.has(hp)) return;
      const dd = dist(hp.x, hp.y, this.x, this.y);
      if (dd > O.radius + hp.r) return;
      this.hit.add(hp);
      e.takeHit(this.dmg, (hp.x - this.x) / (dd || 1), (hp.y - this.y) / (dd || 1), hp, CONFIG.weapons.thunder.knockback);
      pushDmgText(hp.x, hp.y - hp.r - 12, this.dmg, "#BFE9FF", this.crit);
      recordPlayerDamage(this.dmg);
    });
    if (this.life <= 0) this.dead = true;
  }
  draw() {
    const O = CONFIG.growth.thunderOrb;
    const r = O.radius * (0.72 + 0.28 * Math.abs(Math.sin(this.flick)));
    ctx.save();
    ctx.globalAlpha = clamp(this.life / 0.4, 0, 1);
    ctx.fillStyle = O.color;
    ctx.beginPath(); ctx.arc(this.x, this.y, r, 0, TAU); ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(this.x, this.y, r * 0.45, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}

// —— 黑漩 4 级：漩涡每 interval 秒朝随机方向发射一枚追踪暗影弹（2000px/s² 加速度指向敌人）——
class VortexBolt {
  constructor(x, y) {
    const B = CONFIG.growth.vortexBolt;
    this.x = x; this.y = y;
    const a = rand(0, TAU);
    this.vx = Math.cos(a) * B.speed;
    this.vy = Math.sin(a) * B.speed;
    this.life = B.life;
    this.dmg = playerDamage(B.damage, player.mods.vortexDmgMult);
    this.crit = lastCrit;               // 暗影弹伤害是否暴击（跳字用）
    this.dead = false;
  }
  update(dt) {
    const B = CONFIG.growth.vortexBolt;
    this.life -= dt;
    // 追踪：每帧按 2000px/s² 的加速度朝最近的敌怪命中点加速
    const t = nearestEnemyHit(this.x, this.y);
    if (t) {
      const dx = t.hp.x - this.x, dy = t.hp.y - this.y;
      const d = Math.hypot(dx, dy) || 1;
      this.vx += dx / d * B.accel * dt;
      this.vy += dy / d * B.accel * dt;
    }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // 挥发暗红粒子
    if (Math.random() < 0.75) {
      const a = rand(0, TAU), sp = rand(10, 60);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp, 0.35, B.color, rand(1.6, 3.2)));
    }
    // 攻城玩法（R123）：暗影弹同样能命中结构物（与普通子弹一致：先判结构物，命中即爆）
    if (inSiege()) {
      let st = null;
      for (const s of siegeStructures()) {
        if (structureOverlap(s, this.x, this.y, B.radius) && siegeCanDamage(s)) { st = s; break; }
      }
      if (st) {
        st.takeDamage(this.dmg, st.x, st.kind === "wall" ? this.y : st.y);
        this.explode();
        this.dead = true;
        return;
      }
    }
    // 命中：爆炸消失（对命中的那一点结算伤害）
    const hit = firstHitPointInCircle(this.x, this.y, B.radius, (e, hp) =>
      dist(this.x, this.y, hp.x, hp.y) < hp.r + B.radius);
    if (hit) {
      const d = Math.hypot(hit.hp.x - this.x, hit.hp.y - this.y) || 1;
      hit.e.takeHit(this.dmg, (hit.hp.x - this.x) / d, (hit.hp.y - this.y) / d, hit.hp, CONFIG.weapons.vortex.knockback);
      debuffEnemy(hit.e, "shade", CONFIG.growth.vortexDebuff); // 黑漩 4 级暗影弹同样附带「影蚀」
      pushDmgText(hit.hp.x, hit.hp.y - hit.hp.r - 12, this.dmg, "#FF5C6E", this.crit);
      recordPlayerDamage(this.dmg);
      this.explode();
      this.dead = true;
      return;
    }
    if (this.life <= 0) { this.explode(); this.dead = true; }
  }
  explode() {
    const B = CONFIG.growth.vortexBolt;
    for (let i = 0; i < 14; i++) {
      const a = rand(0, TAU), sp = rand(60, 260);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp, rand(0.25, 0.5), B.color, rand(2, 4)));
    }
  }
  draw() {
    const B = CONFIG.growth.vortexBolt;
    ctx.save();
    ctx.fillStyle = B.color;
    ctx.beginPath(); ctx.arc(this.x, this.y, B.radius, 0, TAU); ctx.fill();
    ctx.fillStyle = B.core;
    ctx.beginPath(); ctx.arc(this.x, this.y, B.radius * 0.45, 0, TAU); ctx.fill();
    ctx.restore();
  }
}

// —— 「寒冰屏障」：玩家受击瞬间释放冰爆（对半径内敌怪各结算一次），并留下扩散冰环 ——
function triggerFrostBurst() {
  const F = CONFIG.gadget.frost;
  const dmg = playerDamage(F.burstDamage);
  forEachNearestHitInRange(player.x, player.y, F.burstRadius, (e, hp, d) => {
    if (d > F.burstRadius + (e.r || 20)) return;
    e.takeHit(dmg, (hp.x - player.x) / (d || 1), (hp.y - player.y) / (d || 1), hp);
    pushDmgText(hp.x, hp.y - hp.r - 12, dmg, "#9FE8FF");
    recordPlayerDamage(dmg);
  });
  // 攻城玩法：冰爆同样震伤玩家所在区域的结构物（资源包/水晶/本区墙）
  if (inSiege()) {
    for (const st of siegeStructures()) {
      if (st.destroyed || !siegeCanDamage(st)) continue;
      if (!structureOverlap(st, player.x, player.y, F.burstRadius)) continue;
      st.takeDamage(dmg, st.x, st.kind === "wall" ? player.y : st.y);
    }
  }
  frostBursts.push({ x: player.x, y: player.y, t: 0, life: 0.45, r: F.burstRadius });
}

/* ============================================================
 * R142「地宫之砖」：地宫机关三件套（环绕火珠 / 复仇毒炮 / 迷你激光机关）
 * 外观与判定全部对齐机关地宫的三种机关（CONFIG.scene.gong.orb / venom / laser），
 * 伤害走 playerDamage 公共通道（吃输出倍率 / 浮动 / 暴击），攻城玩法接入结构物受击，
 * 绘制全部在玩家武器层（drawWeaponFxRange 内）→ 跟随「武器特效不透明度」。
 * ============================================================ */
// R142：地宫之砖 / 冰爆等玩家范围伤害的攻城结构物结算（资源包 / 水晶 / 本区墙，与冰雾同口径）
//   cdMap / cd 可选：传入时按「每结构物受击冷却」节流（Map 由调用方持有并逐帧递减）——
//   每帧调用的持续伤害源（如环绕火珠贴着墙公转）必须传，否则结构物会被每帧一跳地拆掉。
function gongStructHit(x, y, r, dmg, cdMap, cd) {
  if (!inSiege()) return;
  for (const st of siegeStructures()) {
    if (st.destroyed || !siegeCanDamage(st)) continue;
    if (!structureOverlap(st, x, y, r)) continue;
    if (cdMap) {
      if ((cdMap.get(st) || 0) > 0) continue;
      cdMap.set(st, cd);
    }
    st.takeDamage(dmg, st.x, st.kind === "wall" ? y : st.y);
  }
}

// R144：可被「挡子弹」效果清除的敌方弹体统一入口（地宫之砖的环绕火珠走这里）
//   之前火珠只遍历 enemyBullets —— 鱼群弹 / 暗魇的虚空弹与红色石头 / 机关的火珠毒炮都挂在各自的
//   独立数组里（都有 x / y / r / dead，主循环按 dead 统一回收），所以一个都消不掉。
//   以后再加新的敌方弹体容器，登记到这里即可（别只加 enemyBullets）。
function clearEnemyShotsAt(x, y, r, color) {
  let n = 0;
  const pop = (s) => {
    s.dead = true;
    for (let i = 0; i < 6; i++) {
      const a = rand(0, TAU), sp = rand(40, 160);
      particles.push(new Particle(s.x, s.y, Math.cos(a) * sp, Math.sin(a) * sp, rand(0.2, 0.4), color, rand(1.5, 3)));
    }
    n++;
  };
  const sweep = (list) => {
    for (const s of list) {
      if (s.dead) continue;
      if (dist(s.x, s.y, x, y) < r + s.r) pop(s);
    }
  };
  sweep(enemyBullets);   // 普通敌方弹幕
  sweep(whaleFishes);    // 大肥鲸的鱼群弹（主体鱼；装饰鱼随主体一起消失）
  sweep(voidBolts);      // 暗魇招式① 虚空弹
  sweep(devourRocks);    // 暗魇招式② 红色石头
  sweep(gongShots);      // 机关火珠 / 剧毒导弹（含地宫巨石召唤的）
  return n;
}

// (1) 环绕火珠：机关火珠同款火球，绕玩家公转；触碰敌怪 → 伤害 + 着火，并消除碰到的敌方弹幕
class GongOrb {
  constructor(idx) {
    const O = CONFIG.gadget.gongBrick.orbs;
    this.idx = idx;
    this.ang = idx * (TAU / O.count);          // 多颗错开相位
    this.r = CONFIG.scene.gong.orb.radius;     // 机关同款半径
    this.x = player.x; this.y = player.y;
    this.growT = 0;                            // 生成动画（机关火珠同款由小放大）
    this.hitCd = new Map();                    // 敌怪 → 剩余冷却（同一敌怪间隔 hitCd 才再吃一次）
    this.structCd = new Map();                 // 攻城结构物 → 剩余冷却（火珠贴着墙公转时不能每帧震伤）
  }
  update(dt) {
    const O = CONFIG.gadget.gongBrick.orbs, Go = CONFIG.scene.gong.orb;
    this.growT = Math.min(1, this.growT + dt / Go.spawnGrow);
    this.ang += O.spin * Math.PI / 180 * dt;
    this.x = player.x + Math.cos(this.ang) * O.orbitR;
    this.y = player.y + Math.sin(this.ang) * O.orbitR;
    for (const [e, t] of this.hitCd) {
      const nt = t - dt;
      if (nt <= 0) this.hitCd.delete(e); else this.hitCd.set(e, nt);
    }
    for (const [st, t] of this.structCd) {
      const nt = t - dt;
      if (nt <= 0) this.structCd.delete(st); else this.structCd.set(st, nt);
    }
    // 命中敌怪（逐命中点 + 精确判定）
    forEachHitPointInCircle(this.x, this.y, this.r, (e, hp) => {
      if (e.dead || this.hitCd.has(e)) return;
      const dd = dist(hp.x, hp.y, this.x, this.y);
      if (dd > this.r + hp.r) return;
      this.hitCd.set(e, O.hitCd);
      const dmg = playerDamage(O.damage);
      e.takeHit(dmg, (hp.x - this.x) / (dd || 1), (hp.y - this.y) / (dd || 1), hp, 0, Go.color);
      debuffEnemy(e, "burn", O.burn);
      pushDmgText(hp.x, hp.y - hp.r - 12, dmg, Go.color);
      recordPlayerDamage(dmg);
    });
    // 消除碰到的敌方弹幕（火球挡子弹）—— R144：走统一入口（鱼群弹 / 暗魇虚空弹与红石头 / 机关弹体一起清）
    if (O.bulletClear) clearEnemyShotsAt(this.x, this.y, this.r, Go.color);
    gongStructHit(this.x, this.y, this.r, O.damage, this.structCd, O.hitCd);   // 攻城：火珠同样震伤结构物（与敌怪同节奏——间隔 hitCd 才再结算，否则贴墙公转每帧一跳拆家）
  }
  draw() {
    const Go = CONFIG.scene.gong.orb;
    const growK = 0.12 + 0.88 * (1 - Math.pow(1 - this.growT, 3));   // 机关火珠同款生成动画
    const R = this.r * growK;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, R);
    g.addColorStop(0, "rgba(255,255,255,0.95)");
    g.addColorStop(0.35, Go.core);
    g.addColorStop(0.75, Go.color);
    g.addColorStop(1, "rgba(255,120,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(this.x, this.y, R, 0, TAU); ctx.fill();
    ctx.restore();
    // 火舌外缘（抖动圆环，机关火珠同款）
    ctx.strokeStyle = Go.color;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) {
      const a = i / 10 * TAU, rr = R * (0.82 + Math.sin(this.ang * 14 + i * 2.3) * 0.14);
      const px = this.x + Math.cos(a) * rr, py = this.y + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// (2) 复仇毒炮：玩家受击瞬间发射，机关毒炮同款外观，恒速 250px/s 追踪最近的敌怪
class GongVenom {
  constructor() {
    const V = CONFIG.gadget.gongBrick.venom, Gv = CONFIG.scene.gong.venom;
    this.x = player.x; this.y = player.y;
    this.r = Gv.radius;                        // 机关同款弹体半径
    this.ang = rand(0, TAU);
    const t = nearestEnemyHit(this.x, this.y); // 初始朝向最近的敌怪（没有就随机方向飞）
    if (t) this.ang = Math.atan2(t.hp.y - this.y, t.hp.x - this.x);
    this.t = 0;
    this.dead = false;
  }
  update(dt) {
    const V = CONFIG.gadget.gongBrick.venom;
    this.t += dt;
    // 追踪：每帧重新锁「最近的敌怪命中点」，转向不超过 turnRate（机关毒炮同款转向逻辑）
    const t = nearestEnemyHit(this.x, this.y);
    if (t) {
      const want = Math.atan2(t.hp.y - this.y, t.hp.x - this.x);
      let d = want - this.ang;
      while (d > Math.PI) d -= TAU;
      while (d < -Math.PI) d += TAU;
      this.ang += clamp(d, -V.turnRate * Math.PI / 180 * dt, V.turnRate * Math.PI / 180 * dt);
    }
    this.x += Math.cos(this.ang) * V.speed * dt;
    this.y += Math.sin(this.ang) * V.speed * dt;
    // 命中敌怪（逐命中点 + 精确判定）
    let hitE = null, hitHp = null;
    forEachHitPointInCircle(this.x, this.y, this.r, (e, hp) => {
      if (e.dead || hitE) return;
      const dd = dist(hp.x, hp.y, this.x, this.y);
      if (dd <= this.r + hp.r) { hitE = e; hitHp = hp; }
    });
    if (hitE) { this.detonate(hitE, hitHp); return; }
    // 超时 / 飞出战场：原地炸掉（视觉）
    const A = CONFIG.arena;
    if (this.t > V.life || this.x < -60 || this.y < -60 || this.x > A.width + 60 || this.y > A.height + 60) {
      this.detonate(null, null);
    }
  }
  detonate(e, hp) {
    if (this.dead) return;
    this.dead = true;
    const V = CONFIG.gadget.gongBrick.venom, Gv = CONFIG.scene.gong.venom;
    if (e && !e.dead) {
      const dmg = playerDamage(V.damage);
      e.takeHit(dmg, -Math.cos(this.ang), -Math.sin(this.ang), hp, 0, Gv.glow);
      debuffEnemy(e, "poison", V.poison);
      pushDmgText(hp.x, hp.y - hp.r - 12, dmg, Gv.glow);
      recordPlayerDamage(dmg);
    }
    // 爆炸环（视觉，缩小版毒炮爆炸）+ 结构物受击（攻城接入）
    blastRings.push({ x: this.x, y: this.y, t: 0, life: 0.32, r: V.blastR, color: Gv.glow });
    for (let i = 0; i < 16; i++) {
      const a = rand(0, TAU), sp = rand(60, 300);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp, rand(0.25, 0.55), Gv.glow, rand(2, 4.5)));
    }
    gongStructHit(this.x, this.y, V.blastR, V.damage);
  }
  draw() {
    const Gv = CONFIG.scene.gong.venom;   // 机关毒炮同款：绿色辉光 + 黑色本体
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 2.6);
    g.addColorStop(0, "rgba(87,245,138,0.85)");
    g.addColorStop(0.5, "rgba(87,245,138,0.30)");
    g.addColorStop(1, "rgba(87,245,138,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r * 2.6, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.fillStyle = Gv.body;
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, TAU); ctx.fill();
    ctx.strokeStyle = Gv.glow;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
// R142：受击复仇入口（与「寒冰屏障」受击冰爆同一个挂钩：takeDamage 的两个真实受击分支）
function fireGongVenomRetaliate() {
  gongVenoms.push(new GongVenom());
}

// (3) 迷你激光机关：跟随玩家（光之侍卫同款运动：加速度 + 阻尼收敛到玩家上方跟随点），
//     按住左键时朝光标持续照射，每 tick 秒对「碰到的所有敌怪」各结算一次伤害
class GongTurret {
  constructor() {
    const L = CONFIG.gadget.gongBrick.laser;
    this.x = player.x; this.y = player.y + L.offsetY;
    this.vx = 0; this.vy = 0;
    this.t = 0;
    this.tickT = 0;
    this.ang = 0;
    this.segs = null;      // 开火时 = [{ x1, y1, x2, y2 }]，否则 null
  }
  update(dt) {
    const L = CONFIG.gadget.gongBrick.laser;
    this.t += dt;
    // 跟随运动（光之侍卫同款）
    const tx = player.x, ty = player.y + L.offsetY;
    const dx = tx - this.x, dy = ty - this.y;
    const d = Math.hypot(dx, dy) || 1;
    this.vx += dx / d * L.accel * dt;
    this.vy += dy / d * L.accel * dt;
    const damp = Math.pow(L.damping, dt);
    this.vx *= damp; this.vy *= damp;
    const sp = Math.hypot(this.vx, this.vy);
    if (sp > L.maxSpeed) { this.vx = this.vx / sp * L.maxSpeed; this.vy = this.vy / sp * L.maxSpeed; }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // 开火：与玩家开火同口径（按住左键；举盾不打；收尾 / 非局内不打）
    const firing = state === STATE.PLAYING && !playerDead && mouse.left && !player.shielding;
    this.segs = null;
    if (!firing) { this.tickT = 0; return; }
    const m = worldMouse();
    this.ang = Math.atan2(m.y - this.y, m.x - this.x);
    const ex = this.x + Math.cos(this.ang) * L.range, ey = this.y + Math.sin(this.ang) * L.range;
    this.segs = [{ x1: this.x, y1: this.y, x2: ex, y2: ey }];
    // 每 tick 秒结算一次：碰到的所有敌怪各吃一次
    this.tickT += dt;
    if (this.tickT < L.tick) return;
    this.tickT = 0;
    const halfW = L.width / 2;
    for (const e of enemies) {
      if (e.dead) continue;
      for (const hp of e.hitPoints()) {
        if (distToSeg(hp.x, hp.y, this.x, this.y, ex, ey) <= halfW + hp.r) {
          const dmg = playerDamage(L.damage);
          e.takeHit(dmg, Math.cos(this.ang), Math.sin(this.ang), hp, 0, L.color);
          pushDmgText(hp.x, hp.y - hp.r - 12, dmg, L.color);
          recordPlayerDamage(dmg);
          break;   // 每只敌怪每次 tick 只结算一次
        }
      }
    }
    gongStructHit(ex * 0.5 + this.x * 0.5, ey * 0.5 + this.y * 0.5, L.range * 0.5, L.damage); // 攻城：激光中点粗判结构物
  }
  draw() {
    const L = CONFIG.gadget.gongBrick.laser;
    // 底座：机关同款小号圆盘（暗色盘 + 亮芯）
    ctx.save();
    ctx.fillStyle = "#1C1C1C";
    ctx.beginPath(); ctx.arc(this.x, this.y, L.baseR, 0, TAU); ctx.fill();
    ctx.strokeStyle = L.color;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = L.color;
    ctx.beginPath(); ctx.arc(this.x, this.y, L.baseR * 0.45, 0, TAU); ctx.fill();
    ctx.restore();
    // 激光：外辉光 + 主束 + 白芯（机关激光同款三层）
    if (!this.segs) return;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const s of this.segs) {
      ctx.strokeStyle = L.color;
      ctx.globalAlpha = 0.30;
      ctx.lineWidth = L.width * 2.1;
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.lineWidth = L.width;
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = Math.max(2, L.width * 0.34);
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
    }
    ctx.restore();
  }
}

// R142：地宫之砖三件套的统一推进（生成 + 更新）；updatePlaying / 收尾（updateOutro）都调用
function updateGongBrick(dt) {
  if (player.mods.gongBrick) {
    if (gongBrickOrbs.length !== CONFIG.gadget.gongBrick.orbs.count) {
      gongBrickOrbs = [];
      for (let i = 0; i < CONFIG.gadget.gongBrick.orbs.count; i++) gongBrickOrbs.push(new GongOrb(i));
    }
    if (!gongTurret) gongTurret = new GongTurret();
  }
  for (const o of gongBrickOrbs) o.update(dt);
  for (const v of gongVenoms) v.update(dt);
  gongVenoms = gongVenoms.filter(v => !v.dead);
  if (gongTurret) gongTurret.update(dt);
}

/* ============================================================
 * R147：白饭发射器（炼狱专属最后一把武器）
 * 饭粒：白色椭圆 15×10、600px/s、发射角 ±10°、追踪最近的敌怪、单体 22 伤害 + 6s「稀饭」
 * 小肥鲸：whale.png 白色荧光、鲸体约 100px，跟随玩家（光之侍卫同款「加速度 + 阻尼收敛」）；
 *         场上出现带「稀饭」减益的敌怪时，身体瞬间转向它、沿直线以 800px/s 冲撞 0.5s，然后循环往复
 * ============================================================ */
let riceShots = [];     // 饭粒（玩家武器实体，画在武器层 → 跟随「武器特效不透明度」）
let riceWhales = [];    // 随身小肥鲸（多条时按不同方位跟随，防止行为重叠）

// 场上「最近的、带着稀饭减益的敌怪命中点」；没有则返回 null（多体节 Boss 取最近的体节）
// R147b：测试场的靶子不在 enemies 数组里（单独登记进判定网格），这里也要扫一遍，
//        否则在测试场把靶子「稀饭」了，小肥鲸也找不到目标、永远不冲撞
function nearestCongeeEnemy(x, y) {
  let best = null, bd = Infinity;
  const scan = (e) => {
    if (!e || e.dead || !e.db || !(e.db.congee > 0)) return;
    for (const hp of e.hitPoints()) {
      const d = dist(hp.x, hp.y, x, y);
      if (d < bd) { bd = d; best = { e: e, hp: hp }; }
    }
  };
  for (const e of enemies) scan(e);
  if (trainingTarget) scan(trainingTarget);
  // R147c：终极 boss 暗魇也是独立对象（只登记进判定网格）→ 同样要扫，否则小肥鲸不会去撞它
  if (darkVortex) scan(darkVortex);
  // R147d：攻城结构物（墙 / 资源包 / 水晶）也不是 Enemy —— 带「稀饭」的、且本区可受伤的才算目标
  if (inSiege()) {
    for (const st of siegeStructures()) {
      if (!st || st.destroyed || !st.db || !(st.db.congee > 0)) continue;
      if (!siegeCanDamage(st)) continue;
      // 墙是竖直长条：取「离小肥鲸最近的那个点」（同 x、同 y）；资源包 / 水晶就是中心
      const px = st.x, py = st.kind === "wall" ? clamp(y, 0, CONFIG.arena.height) : st.y;
      const d = dist(px, py, x, y);
      if (d < bd) { bd = d; best = { e: st, hp: { x: px, y: py, r: st.kind === "wall" ? st.half : st.r } }; }
    }
  }
  return best;
}

// —— 饭粒：追踪最近敌怪的白色椭圆，命中即消失（单体伤害 + 稀饭减益）——
class RiceShot {
  constructor(x, y, ang) {
    const R = CONFIG.weapons.rice;
    this.x = x; this.y = y;
    this.ang = ang;
    this.r = R.radius;
    this.life = R.life;
    this.spin = rand(-0.6, 0.6);          // 外观轻微倾斜：同一批发出的饭粒不完全一样
    this.dmg = playerDamage(R.damage, player.mods.riceDmgMult);
    this.crit = lastCrit;
    this.dead = false;
  }
  update(dt) {
    const R = CONFIG.weapons.rice;
    // 追踪：每帧朝「最近的敌怪命中点」转向，转速受 turnRate 限制（不做瞬时对准，弹道才有弧线）
    const t = nearestEnemyHit(this.x, this.y);
    if (t) {
      const want = Math.atan2(t.hp.y - this.y, t.hp.x - this.x);
      let d = want - this.ang;
      while (d > Math.PI) d -= TAU;
      while (d < -Math.PI) d += TAU;
      const maxT = R.turnRate * Math.PI / 180 * dt;
      this.ang += clamp(d, -maxT, maxT);
    }
    this.x += Math.cos(this.ang) * R.speed * dt;
    this.y += Math.sin(this.ang) * R.speed * dt;
    this.life -= dt;
    if (this.life <= 0) { this.dead = true; return; }
    // 命中敌怪（宽相位 + 精确判定）：单体 → 打完即消失
    let hitE = null, hitHp = null;
    forEachHitPointInCircle(this.x, this.y, this.r, (e, hp) => {
      if (e.dead || hitE) return;
      if (dist(hp.x, hp.y, this.x, this.y) <= this.r + hp.r) { hitE = e; hitHp = hp; }
    });
    if (hitE) { this.hit(hitE, hitHp); return; }
    // 攻城玩法：打到本区结构物同样消失（与其它武器一样能拆墙）；结构物也能挂「稀饭」→ 小肥鲸会来撞
    if (inSiege()) {
      const st = siegeStruckAt(this.x, this.y, this.r);   // 只认「本区、未摧毁」的结构物
      if (st) {
        st.takeDamage(this.dmg, this.x, this.y);
        debuffEnemy(st, "congee", R.debuffDur);
        this.dead = true;
      }
    }
  }
  hit(e, hp) {
    this.dead = true;
    const R = CONFIG.weapons.rice;
    const d = Math.hypot(hp.x - this.x, hp.y - this.y) || 1;
    e.takeHit(this.dmg, (hp.x - this.x) / d, (hp.y - this.y) / d, hp, R.knockback, R.glow);
    debuffEnemy(e, "congee", R.debuffDur);   // 6s「稀饭」：移速 -20% / 受到的伤害 +10%
    pushDmgText(hp.x, hp.y - hp.r - 12, this.dmg, R.glow, this.crit);
    recordPlayerDamage(this.dmg);
    for (let i = 0; i < 6; i++) {
      const a = rand(0, TAU), sp = rand(40, 150);
      particles.push(new Particle(hp.x, hp.y, Math.cos(a) * sp, Math.sin(a) * sp, 0.28, R.glow, rand(1.6, 3)));
    }
  }
  draw() {
    const R = CONFIG.weapons.rice;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.ang + this.spin);
    ctx.fillStyle = R.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, R.w / 2, R.h / 2, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
}

// —— 随身小肥鲸：跟随玩家；有「稀饭」敌怪时循环「瞬间转向 → 直线冲撞」——
class MiniWhale {
  constructor(i, n) {
    const W = CONFIG.weapons.rice.whale;
    this.i = i; this.n = n;
    this.x = player.x; this.y = player.y;
    this.vx = 0; this.vy = 0;
    this.ang = -Math.PI / 2;      // 初始朝向：贴图头朝上（与大肥鲸同款朝向修正）
    this.state = "follow";        // follow（跟随玩家）/ dash（直线冲撞）
    this.dashT = 0;
    this.dashDmg = 0;             // 本次冲撞的伤害（冲撞开始时掷一次，暴击/浮动只掷一次）
    this.dashCrit = false;
    this.hitSet = new Set();      // 本次冲撞已结算的敌怪（每只每冲撞只吃一次）
    this.hitStruct = new Set();   // 本次冲撞已结算的攻城结构物
    this.bobT = rand(0, TAU);     // 跟随时的轻微上下浮动（纯视觉）
  }
  // 跟随点：多条鲸围绕「玩家身后（-90°）」按 followArc 均匀铺开 → 行为不重叠
  followPoint() {
    const W = CONFIG.weapons.rice.whale;
    const spread = W.followArc * Math.PI / 180;
    const k = this.n > 1 ? (this.i / (this.n - 1) - 0.5) : 0;
    const a = -Math.PI / 2 + k * spread;
    return {
      x: player.x + Math.cos(a) * W.followDist,
      y: player.y + Math.sin(a) * W.followDist + Math.sin(this.bobT) * 4
    };
  }
  update(dt) {
    const W = CONFIG.weapons.rice.whale, m = player.mods;
    const spd = m.riceWhaleSpeedMult > 0 ? m.riceWhaleSpeedMult : 1;
    this.bobT += dt * 2.4;
    if (this.state === "dash") {
      this.dashT -= dt;
      this.x += Math.cos(this.ang) * W.dashSpeed * spd * dt;
      this.y += Math.sin(this.ang) * W.dashSpeed * spd * dt;
      this.hitEnemies();
      if (this.dashT <= 0) {
        this.state = "follow"; this.dashT = 0;
        this.hitSet.clear(); this.hitStruct.clear();
      }
      return;
    }
    // —— 跟随：朝跟随点加速 + 阻尼收敛（光之侍卫同款运动逻辑）——
    const fp = this.followPoint();
    const dx = fp.x - this.x, dy = fp.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    this.vx += dx / d * W.accel * dt;
    this.vy += dy / d * W.accel * dt;
    const damp = Math.pow(W.damping, dt);
    this.vx *= damp; this.vy *= damp;
    const sp = Math.hypot(this.vx, this.vy);
    if (sp > W.maxSpeed) { this.vx = this.vx / sp * W.maxSpeed; this.vy = this.vy / sp * W.maxSpeed; }
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    if (sp > 4) this.ang = Math.atan2(this.vy, this.vx);   // 朝向 = 跟随移动方向
    // —— 场上有「稀饭」敌怪：身体瞬间转向它，开始一次直线冲撞（结束后继续循环）——
    const t = nearestCongeeEnemy(this.x, this.y);
    if (t) {
      this.ang = Math.atan2(t.hp.y - this.y, t.hp.x - this.x);
      this.state = "dash";
      this.dashT = W.dashTime / spd;     // 行为速度提升 → 冲撞时长按同倍率缩短（冲撞距离不变）
      this.dashDmg = playerDamage(W.damage, m.riceDmgMult * m.riceWhaleDmgMult);
      this.dashCrit = lastCrit;
      this.hitSet.clear(); this.hitStruct.clear();
    }
  }
  // 冲撞期间的接触伤害：逐命中点判定，每只敌怪每次冲撞只结算一次
  hitEnemies() {
    const W = CONFIG.weapons.rice.whale, m = player.mods;
    if (state !== STATE.PLAYING || playerDead) return;   // 死亡收尾期间只做视觉延续
    const dmg = this.dashDmg;
    if (!(dmg > 0)) return;
    forEachHitPointInCircle(this.x, this.y, W.hitR, (e, hp) => {
      if (e.dead || this.hitSet.has(e)) return;
      if (dist(hp.x, hp.y, this.x, this.y) > W.hitR + hp.r) return;
      this.hitSet.add(e);
      const d = Math.hypot(hp.x - this.x, hp.y - this.y) || 1;
      // 「爆鲸币啦」：只有这一击真的把敌怪撞死，才按加成掉金点（倍率写在敌怪身上，die() 里读）
      e.whaleGoldMult = m.whaleGoldMult;
      e.takeHit(dmg, (hp.x - this.x) / d, (hp.y - this.y) / d, hp, W.knockback, "#FFF1C9");
      e.whaleGoldMult = 1;
      pushDmgText(hp.x, hp.y - hp.r - 12, dmg, "#FFF1C9", this.dashCrit);
      recordPlayerDamage(dmg);
    });
    // 攻城玩法：本区结构物（每个结构物每次冲撞只结算一次）
    if (inSiege()) {
      for (const st of siegeStructures()) {
        if (st.destroyed || !siegeCanDamage(st) || this.hitStruct.has(st)) continue;
        if (!structureOverlap(st, this.x, this.y, W.hitR)) continue;
        this.hitStruct.add(st);
        st.takeDamage(dmg, st.x, st.kind === "wall" ? this.y : st.y);
      }
    }
  }
  draw() {
    const W = CONFIG.weapons.rice.whale, size = W.texSize;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.ang + Math.PI / 2);     // 贴图头朝上 → 朝向修正（与大肥鲸同款）
    // 本体保持 whale.png 原色（深蓝）；「白色荧光」只是它周围的一圈白色外发光，不覆盖本体
    const g = ctx.createRadialGradient(0, 0, size * 0.12, 0, 0, size * 0.78);
    g.addColorStop(0, "rgba(255,255,255,0.42)");
    g.addColorStop(0.55, "rgba(220,240,255,0.22)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, size * 0.78, 0, TAU); ctx.fill();
    ctx.globalAlpha = 0.95;
    const ok = drawImageFit(IMG.whale, 0, 0, size);
    if (!ok) {   // 素材未就绪兜底（深蓝长椭圆，与大肥鲸兜底同色）
      ctx.fillStyle = "#2B3A8F";
      ctx.beginPath(); ctx.ellipse(0, 0, size * 0.34, size * 0.16, 0, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
}

// 白饭发射器的实体推进（updatePlaying 调用；死亡收尾 updateOutro 也调用做视觉延续）
function updateRice(dt) {
  // 随身小肥鲸：装备白饭发射器且对局进行中才存在（数量由局外等级决定；换数量时整体重建）
  if (equippedWeapons().indexOf("rice") >= 0 && state === STATE.PLAYING) {
    const want = Math.max(1, Math.round(player.mods.riceWhaleCount || 1));
    if (riceWhales.length !== want) {
      riceWhales = [];
      for (let i = 0; i < want; i++) riceWhales.push(new MiniWhale(i, want));
    }
  }
  for (const s of riceShots) s.update(dt);
  riceShots = riceShots.filter(s => !s.dead);
  for (const w of riceWhales) w.update(dt);
}

// —— 「弹雨之伞」（R123）：玩家周围半径 50px 的细圆环 ——
// 蓄能：圆环内**每个**敌怪 / 敌方弹幕各提供一次 gain%（同一个目标每秒只提供 1 次）；
// 加成：每 perStep% 能量 → +bonusPerStep 伤害与暴击率（见 umbrellaBonus）；
// 满能量：下一次受击伤害强制降为 0，随后能量清零（见 Player.takeDamage）。
// 计时统一用 globalTime：同一目标的上次提供时刻记在目标自己身上（__umbT），换局自然失效。
function updateUmbrella(dt) {
  const m = player.mods;
  if (!m.umbrella) return;
  const U = CONFIG.gadget.rainUmbrella;
  if (m.umbrellaEnergy >= U.maxEnergy) return;   // 已攒满：等受击消耗后重新积累
  const charge = (target) => {
    if (target.dead) return;
    if (target.__umbT !== undefined && globalTime - target.__umbT < U.sameTargetGap) return;
    target.__umbT = globalTime;
    m.umbrellaEnergy = Math.min(U.maxEnergy, m.umbrellaEnergy + U.gain);
  };
  for (const e of enemies) {
    if (e.dead) continue;
    if (dist(e.x, e.y, player.x, player.y) <= U.radius + (e.r || 0)) charge(e);
  }
  for (const b of enemyBullets) {
    if (b.dead) continue;
    if (dist(b.x, b.y, player.x, player.y) <= U.radius + (b.r || 0)) charge(b);
  }
}
// 蓄满抵消伤害的反馈：白环扩散 + 一圈金色粒子
function triggerUmbrellaBlockFx() {
  const U = CONFIG.gadget.rainUmbrella;
  rings.push(new KillRing(player.x, player.y));
  for (let i = 0; i < 20; i++) {
    const a = i * TAU / 20 + rand(-0.1, 0.1);
    particles.push(new Particle(player.x + Math.cos(a) * U.radius, player.y + Math.sin(a) * U.radius,
      Math.cos(a) * rand(80, 260), Math.sin(a) * rand(80, 260), rand(0.3, 0.55), U.fullColor, rand(2, 4)));
  }
}
// 细圆环：底环常亮，能量进度沿圆环从正上方顺时针填充；攒满 → 整环金色
function drawUmbrellaRing() {
  const m = player.mods;
  if (!m.umbrella) return;
  const U = CONFIG.gadget.rainUmbrella;
  const k = clamp((m.umbrellaEnergy || 0) / U.maxEnergy, 0, 1);
  const full = m.umbrellaEnergy >= U.maxEnergy;
  ctx.save();
  ctx.globalAlpha = U.ringAlpha;
  ctx.strokeStyle = U.ringColor;
  ctx.lineWidth = U.ringWidth;
  ctx.beginPath();
  ctx.arc(player.x, player.y, U.radius, 0, TAU);
  ctx.stroke();
  if (k > 0) {
    ctx.globalAlpha = 1;
    ctx.strokeStyle = full ? U.fullColor : U.ringColor;
    ctx.lineWidth = U.ringWidth * 2;
    ctx.beginPath();
    ctx.arc(player.x, player.y, U.radius, -Math.PI / 2, -Math.PI / 2 + TAU * k);
    ctx.stroke();
  }
  ctx.restore();
}

// —— 黑漩：按住左键期间存在的迷你暗影漩涡（贴图 darkness.png）——
// 运动：加速度恒指向光标 + 帧率无关阻尼收敛（「维持在光标处」，光标移动时像被吸着一路跟过去）；
// 伤害：接触到的每个命中点每 tickInterval 秒结算一次（统一一个浮动值，与能量剑同款；多体节 Boss 逐体节）；
// 结束：松开左键 → explode() 炸成一堆粒子后消失（纯视觉，无伤害）。
// 攻城玩法同样生效：每次伤害节拍同时震伤玩家所在区域的结构物（资源包 / 水晶 / 本区墙）。
class MiniVortex {
  constructor(x, y) {
    const V = CONFIG.weapons.vortex;
    this.x = x; this.y = y;
    this.vx = 0; this.vy = 0;
    this.sizeMult = player.mods.vortexSizeMult;   // 「巨噬漩涡」尺寸倍率（生成时定格）
    this.r = V.radius * this.sizeMult;            // 碰撞半径（贴图半径 = r × texRadius/radius）
    this.angle = rand(0, TAU);                    // 贴图自转角
    this.hitTimer = 0;                            // 伤害节拍计时：<=0 即对接触单位结算一次
    this.boltTimer = 0;                           // 局外 4 级：暗影弹发射计时（<=0 即发射一枚）
    this.dead = false;
  }
  update(dt) {
    const V = CONFIG.weapons.vortex;
    // 加速度恒指向光标（世界坐标）+ 阻尼：与「幻灵追击」同款帧率无关写法
    const m = worldMouse();
    const dx = m.x - this.x, dy = m.y - this.y;
    const d = Math.hypot(dx, dy) || 1;
    this.vx += dx / d * V.accel * dt;
    this.vy += dy / d * V.accel * dt;
    const damp = Math.pow(V.damping, dt);
    this.vx *= damp; this.vy *= damp;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.angle += V.spinSpeed * Math.PI / 180 * dt;
    // 局外 4 级：漩涡每 boltInterval 秒朝随机方向发射一枚追踪暗影弹（追踪见 VortexBolt）
    if (player.mods.vortexBolt) {
      this.boltTimer -= dt;
      if (this.boltTimer <= 0) {
        this.boltTimer += CONFIG.growth.vortexBolt.interval;
        if (this.boltTimer <= 0) this.boltTimer = CONFIG.growth.vortexBolt.interval; // 长帧兜底
        vortexBolts.push(new VortexBolt(this.x, this.y));
      }
    }
    // 伤害节拍：每 tickInterval 秒对「接触到的**每个命中点**」结算一次（多体节 Boss 逐体节掉血）
    this.hitTimer -= dt;
    if (this.hitTimer <= 0) {
      this.hitTimer += V.tickInterval;
      if (this.hitTimer <= 0) this.hitTimer = V.tickInterval; // 长帧兜底：节拍不允许被追平
      const dmg = playerDamage(V.damage + player.mods.vortexDmgBonus, player.mods.vortexDmgMult);
      // ⚠ forEachHitPointInCircle 的宽相位半径 = this.r + 网格最大命中点半径，会多返回远处命中点
      //   → 回调里必须再做一次精确距离判定（不能省）
      forEachHitPointInCircle(this.x, this.y, this.r, (e, hp) => {
        if (e.dead) return;
        const dd = Math.hypot(hp.x - this.x, hp.y - this.y);
        if (dd > this.r + hp.r) return;
        e.takeHit(dmg, (hp.x - this.x) / (dd || 1), (hp.y - this.y) / (dd || 1), hp, V.knockback);
        debuffEnemy(e, "shade", CONFIG.growth.vortexDebuff); // 「影蚀」：-15HP/s + 对玩家接触伤害减半
        pushDmgText(hp.x, hp.y - hp.r - 12, dmg, "#C08BFF");
        recordPlayerDamage(dmg);
      });
      // 攻城玩法：新伤害源必须同样能打结构物（仅限玩家所在区域，与其它武器一致）
      if (inSiege()) {
        for (const st of siegeStructures()) {
          if (st.destroyed || !siegeCanDamage(st)) continue;
          const px = st.x, py = st.kind === "wall" ? this.y : st.y;
          const reach = st.kind === "wall" ? st.half : st.r;
          if (dist(px, py, this.x, this.y) <= reach + this.r) st.takeDamage(dmg, px, py);
        }
      }
    }
  }
  draw() {
    const V = CONFIG.weapons.vortex;
    const tr = this.r * (V.texRadius / V.radius);   // 贴图半径（默认 80 → 120）
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.globalAlpha = 0.92;
    if (!drawImageFit(IMG.darkness, 0, 0, tr * 2)) {
      // 素材未就绪：深灰兜底圆
      ctx.fillStyle = "rgba(10,10,14,0.9)";
      ctx.beginPath(); ctx.arc(0, 0, tr, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }
  // 松开左键：炸裂成一堆粒子后消失（纯视觉，不结算伤害）
  explode() {
    const V = CONFIG.weapons.vortex;
    for (let i = 0; i < V.explodeParticles; i++) {
      const a = rand(0, TAU), sp = rand(V.explodeSpeedMin, V.explodeSpeedMax);
      const c = V.explodeColors[i % V.explodeColors.length];
      particles.push(new Particle(
        this.x + Math.cos(a) * this.r * 0.6, this.y + Math.sin(a) * this.r * 0.6,
        Math.cos(a) * sp, Math.sin(a) * sp,
        V.explodeLife * rand(0.7, 1.3), c, rand(2, 5)));
    }
    this.dead = true;
  }
}

// —— 至尊征戮之矛：毁世长矛（无限穿透，沿途每 0.1s 爆炸一次）——
// 本体：匀速直线飞行，命中敌怪结算一次伤害（无限穿透，hitSet 防同一目标反复结算）；
// 「追杀至死」：速度大小不变，方向每帧转向最近的命中点（与「精准凝视」同款瞄准最近命中点）；
// 爆炸：每 boomInterval 秒在当前位置对半径内所有敌怪结算一次爆炸伤害（可重复炸同一目标）；
// 「至尊能量溢出」：每次爆炸时朝垂直行进方向两侧各射出一发瞬发黄色激光（宽度翻倍，laserFade 秒渐隐）；
// 外形（纯视觉）：细长矩形矛杆 + 三角形矛头（整体宽 width、总长 length），飞行时带拖尾与尾焰粒子；
// 结束：存在 life 秒后消失（「追杀至死」重复选择延长）。
// 攻城玩法：本体（每个结构物只结算一次）/ 爆炸（每拍） / 垂直激光（射线）同样打玩家所在区域的结构物。
class SpearProjectile {
  constructor(angle) {
    const S = CONFIG.weapons.spear;
    this.speed = S.speed;
    this.angle = angle;
    this.vx = Math.cos(angle) * S.speed;
    this.vy = Math.sin(angle) * S.speed;
    this.x = player.x + Math.cos(angle) * (CONFIG.player.radius + 10);
    this.y = player.y + Math.sin(angle) * (CONFIG.player.radius + 10);
    this.life = S.life + player.mods.spearLifeBonus;  // 「追杀至死」重复选择延长
    this.t = 0;
    this.boomTimer = 0;                // <=0 即在当前位置炸一次（首帧就炸，贴脸投掷也有伤害）
    this.hitSet = new Set();           // 本体命中：每个命中点 / 结构物只结算一次
    // 局外等级：本体 / 爆炸 / 激光三种伤害统一乘 spearLvDmgMult（等级效果相对 1 级）
    const lvM = player.mods.spearLvDmgMult || 1;
    this.bodyDmgBase = (S.damage + player.mods.spearDmgBonus) * lvM;
    this.boomDmgBase = (S.boomDamage + player.mods.spearDmgBonus) * lvM;
    this.laserDmgBase = player.mods.spearOverflow ? (S.laserDamage + player.mods.spearDmgBonus) * lvM : 0;
    this.trail = [];                   // 拖尾：最近 trailLife 秒内的位置采样（越靠后越新）
    this.trailTimer = 0;               // 拖尾采样节拍
    this.sparkTimer = 0;               // 尾焰粒子喷射节拍
    this.dead = false;
  }
  // 「至尊征戮之矛」命中敌怪：结算伤害 + 附带「着火」（本体 / 沿途爆炸 / 溢出激光三处伤害统一走这里）
  hitEnemy(e, dmg, dirX, dirY, hp, kbForce) {
    e.takeHit(dmg, dirX, dirY, hp, kbForce);
    debuffEnemy(e, "burn", CONFIG.growth.spearDebuff);
    recordPlayerDamage(dmg);
  }
  // 「至尊能量溢出」的瞬发垂直激光：从长矛位置出发的射线
  // 宽度 = 激光炮 width × laserWidthMult（判定与视觉同宽度），激光特效 laserFade 秒内渐隐消失
  laserHitScanFrom(a, baseDamage) {
    const S = CONFIG.weapons.spear;
    const L = CONFIG.weapons.laser;
    const beamW = L.width * S.laserWidthMult;   // 判定半宽（翻倍）
    const dirX = Math.cos(a), dirY = Math.sin(a);
    const dmg = playerDamage(baseDamage);
    const A = CONFIG.arena;
    const reach = Math.hypot(A.width, A.height) + CONFIG.perf.gridCell;
    forEachHitPointNearRay(this.x, this.y, dirX, dirY, beamW, reach, (e, hp) => {
      const ex = hp.x - this.x, ey = hp.y - this.y;
      const proj = ex * dirX + ey * dirY;
      if (proj <= 0) return;                                 // 只判定射线前方
      const perp = Math.abs(ex * dirY - ey * dirX);          // 到射线中心线的垂距
      if (perp > hp.r + beamW) return;
      this.hitEnemy(e, dmg, dirX, dirY, hp, S.knockback);
      pushDmgText(hp.x, hp.y - hp.r - 12, dmg);
    });
    if (inSiege()) {
      for (const st of siegeStructures()) {
        if (st.destroyed || !siegeCanDamage(st)) continue;
        if (st.kind === "wall") {
          if (Math.abs(dirX) > 1e-6) {
            const t = (st.x - this.x) / dirX;
            if (t > 0) st.takeDamage(dmg, st.x, this.y);
          }
          continue;
        }
        const ex = st.x - this.x, ey = st.y - this.y;
        const proj = ex * dirX + ey * dirY;
        if (proj <= 0) continue;
        const perp = Math.abs(ex * dirY - ey * dirX);
        if (perp <= st.r + beamW) st.takeDamage(dmg, st.x, st.y);
      }
    }
    // 瞬发黄色激光特效：宽度翻倍 + laserFade 秒内渐隐消失
    beams.push(new BeamFx(this.x, this.y, a, { duration: S.laserFade, widthMult: S.laserWidthMult }));
  }
  // 沿途爆炸：半径内**所有命中点**逐个结算（多体节 Boss 逐体节，可重复结算）+ 玩家所在区域的结构物
  explodeOnce() {
    const S = CONFIG.weapons.spear;
    const dmg = playerDamage(this.boomDmgBase);
    // ⚠ 宽相位半径 = S.boomRadius + 网格最大命中点半径，会多返回远处命中点 → 回调里必须再精确判定
    forEachHitPointInCircle(this.x, this.y, S.boomRadius, (e, hp) => {
      if (e.dead) return;
      const d = Math.hypot(hp.x - this.x, hp.y - this.y);
      if (d > S.boomRadius + hp.r) return;
      this.hitEnemy(e, dmg, (hp.x - this.x) / (d || 1), (hp.y - this.y) / (d || 1), hp, S.knockback);
      pushDmgText(hp.x, hp.y - hp.r - 12, dmg);
    });
    if (inSiege()) {
      for (const st of siegeStructures()) {
        if (st.destroyed || !siegeCanDamage(st)) continue;
        if (structureOverlap(st, this.x, this.y, S.boomRadius)) st.takeDamage(dmg, st.x, st.kind === "wall" ? this.y : st.y);
      }
    }
    spearBooms.push({ x: this.x, y: this.y, t: 0, life: 0.35, r: S.boomRadius }); // 爆炸冲击环（纯视觉）
    if (player.mods.spearOverflow) {
      // 「至尊能量溢出」：朝垂直长矛行进的两个方向各射出 1 发瞬发黄色激光
      this.laserHitScanFrom(this.angle + Math.PI / 2, this.laserDmgBase);
      this.laserHitScanFrom(this.angle - Math.PI / 2, this.laserDmgBase);
    }
  }
  update(dt) {
    const S = CONFIG.weapons.spear;
    this.t += dt;
    if (this.t >= this.life) { this.dead = true; return; }
    // 「追杀至死」：速度大小不变，方向朝「离长矛最近的命中点」转过去（多体节 Boss 也能精确锁定体节）
    // R135：转向有最大角速度上限（S.turnRate °/s）—— 目标突然出现在侧后方时不再瞬间掉头，而是弧线兜过去
    if (player.mods.spearHoming) {
      const tgt = nearestEnemyHit(this.x, this.y);
      if (tgt) {
        const dx = tgt.hp.x - this.x, dy = tgt.hp.y - this.y;
        const want = Math.atan2(dy, dx);
        let diff = want - this.angle;
        while (diff > Math.PI) diff -= TAU;          // 归一化到 (-π, π]，保证走「最近的一侧」转
        while (diff < -Math.PI) diff += TAU;
        const maxTurn = S.turnRate * Math.PI / 180 * dt;
        const ang = this.angle + clamp(diff, -maxTurn, maxTurn);
        this.vx = Math.cos(ang) * this.speed;
        this.vy = Math.sin(ang) * this.speed;
      }
    }
    this.angle = Math.atan2(this.vy, this.vx);
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    // 拖尾 + 尾焰粒子（纯视觉）：拖尾按 trailInterval 采样当前位置，超过 trailLife 的旧点每帧丢弃
    this.trailTimer -= dt;
    if (this.trailTimer <= 0) {
      this.trailTimer += S.trailInterval;
      this.trail.push({ x: this.x, y: this.y, t: this.t });
    }
    while (this.trail.length && this.t - this.trail[0].t > S.trailLife) this.trail.shift();
    this.sparkTimer -= dt;
    if (this.sparkTimer <= 0) {
      this.sparkTimer += S.sparkInterval;
      // 从矛尾向后喷出橙黄火星（带随机散射，寿命随拖尾一起消失）
      const back = this.angle + Math.PI;
      const tx = this.x + Math.cos(back) * S.length * 0.35;
      const ty = this.y + Math.sin(back) * S.length * 0.35;
      for (let i = 0; i < 2; i++) {
        const a0 = back + rand(-0.45, 0.45);
        const sp = rand(40, 150);
        particles.push(new Particle(tx + rand(-4, 4), ty + rand(-4, 4),
          Math.cos(a0) * sp, Math.sin(a0) * sp, S.trailLife * 1.2, rand(0, 1) < 0.5 ? "#FFB020" : "#FFE070", rand(2, 4.5)));
      }
    }
    // 本体命中：无限穿透，每个命中点只结算一次（多体节 Boss 逐体节判定，与「无限穿透」语义一致）
    const bodyDmg = playerDamage(this.bodyDmgBase);
    forEachHitPointInCircle(this.x, this.y, S.hitRadius, (e, hp) => {
      if (e.dead || this.hitSet.has(hp)) return;
      const d = Math.hypot(hp.x - this.x, hp.y - this.y);
      if (d > S.hitRadius + hp.r) return;
      this.hitSet.add(hp);
      this.hitEnemy(e, bodyDmg, (hp.x - this.x) / (d || 1), (hp.y - this.y) / (d || 1), hp, S.knockback);
      pushDmgText(hp.x, hp.y - hp.r - 12, bodyDmg);
    });
    // 攻城玩法：本体同样打结构物（每个结构物只结算一次，长矛穿过继续飞）
    if (inSiege()) {
      for (const st of siegeStructures()) {
        if (st.destroyed || !siegeCanDamage(st) || this.hitSet.has(st)) continue;
        if (structureOverlap(st, this.x, this.y, S.hitRadius)) {
          this.hitSet.add(st);
          st.takeDamage(bodyDmg, st.x, st.kind === "wall" ? this.y : st.y);
        }
      }
    }
    // 爆炸节拍：每 boomInterval 秒在当前位置炸一次
    this.boomTimer -= dt;
    if (this.boomTimer <= 0) {
      this.boomTimer += S.boomInterval;
      if (this.boomTimer <= 0) this.boomTimer = S.boomInterval; // 长帧兜底：节拍不允许被追平
      this.explodeOnce();
    }
  }
  // 拖尾：把最近 trailLife 秒内的位置采样连成由细到粗、由淡到实的橙黄尾迹（世界坐标）
  drawTrail() {
    const S = CONFIG.weapons.spear;
    const pts = this.trail;
    if (pts.length < 2) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "#FFB020";
    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1], p1 = pts[i];
      const k = clamp(1 - (this.t - p1.t) / S.trailLife, 0, 1);   // 越新的采样点越实
      if (k <= 0) continue;
      const f = i / pts.length;                                   // 越靠近矛尾越细
      ctx.globalAlpha = k * (0.22 + 0.6 * f);
      ctx.lineWidth = Math.max(1, S.width * 0.6 * (0.15 + 0.85 * f) * k);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }
  draw() {
    const S = CONFIG.weapons.spear;
    this.drawTrail();                       // 先画拖尾，再画矛体（矛体盖在尾迹之上）
    const halfL = S.length * 0.5;           // 总长的一半（矛体以中心为原点，±length/2）
    const halfW = S.width * 0.5;            // 整体宽度的一半
    const headLen = Math.min(S.headLength, S.length * 0.8);  // 三角形矛头长度
    const shaftEnd = halfL - headLen;       // 矛杆末端 = 矛头底边所在 x
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    // ① 矛杆：细长矩形（从 -length/2 到矛头底边）+ 中央亮色高光条
    ctx.fillStyle = "#E58A16";
    ctx.fillRect(-halfL, -S.width * 0.25, shaftEnd + halfL, S.width * 0.50);
    ctx.fillStyle = "#FFC94A";
    ctx.fillRect(-halfL, -S.width * 0.15, shaftEnd + halfL, S.width * 0.30);
    // ② 矛头：三角形（底边 = 整体宽度，尖端朝行进方向）
    ctx.fillStyle = "#FF9C1A";
    ctx.beginPath();
    ctx.moveTo(shaftEnd, -halfW);
    ctx.lineTo(halfL, 0);
    ctx.lineTo(shaftEnd, halfW);
    ctx.closePath();
    ctx.fill();
    // ③ 矛头高光：内层小三角（让长矛在爆炸火光里也一眼可辨）
    ctx.fillStyle = "#FFF2B0";
    ctx.beginPath();
    ctx.moveTo(shaftEnd + headLen * 0.18, -halfW * 0.45);
    ctx.lineTo(halfL - headLen * 0.1, 0);
    ctx.lineTo(shaftEnd + headLen * 0.18, halfW * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

// 长矛沿途爆炸（纯视觉）：从爆炸点向外扩散的实心橙黄圆（半径 = 爆炸伤害半径，方便判断范围）
function drawSpearBooms() {
  for (const b of spearBooms) {
    const k = clamp(b.t / b.life, 0, 1);
    const r = b.r * (0.45 + 0.55 * k);      // 迅速铺到满半径后淡出
    // 外层实心圆（橙）
    ctx.globalAlpha = (1 - k) * 0.45;
    ctx.fillStyle = "#FFB020";
    ctx.beginPath();
    ctx.arc(b.x, b.y, r, 0, TAU);
    ctx.fill();
    // 内层实心圆（亮黄核心）
    ctx.globalAlpha = (1 - k) * 0.45;
    ctx.fillStyle = "#FFE9A8";
    ctx.beginPath();
    ctx.arc(b.x, b.y, r * 0.55, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

// 幻灵死亡自爆：向外扩散并淡出的暗红冲击环（半径 = 伤害半径，方便玩家判断爆炸边缘）
function drawBlastRings() {
  for (const b of blastRings) {
    const k = clamp(b.t / b.life, 0, 1);
    ctx.globalAlpha = (1 - k) * 0.9;
    ctx.strokeStyle = b.color;
    ctx.lineWidth = 4 * (1 - k) + 1;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r * k, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// 冰爆特效：向外扩散并淡出的青色冰环
function drawFrostBursts() {
  for (const f of frostBursts) {
    const k = clamp(f.t / f.life, 0, 1);
    ctx.globalAlpha = (1 - k) * 0.85;
    ctx.strokeStyle = "#9FE8FF";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r * k, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// —— 皮肤受击特效（纯视觉）：玩家真正挨打（含开发者模式的 0 伤反馈）时触发，不结算任何伤害 ——
// 风暴 = 屏幕顶端 3 个随机位置同时降下风暴战士同款雷劈（另两种受击特效已随《战痕》拆出）
function triggerSkinHurtFx() {
  const skin = skinEquippedId();
  const Hu = CONFIG.skins.hurt;
  if (skin === "storm") {
    // 先取屏幕坐标再换算回世界坐标：任何视野缩放下都落在画面内
    for (let i = 0; i < Hu.stormBolts; i++) {
      const sx0 = rand(0.08, 0.92) * W;                 // 视野内随机横向位置
      const a = screenToWorld(sx0, -60);                // 屏幕顶端上沿外
      const b = screenToWorld(sx0 + rand(-180, 180), H * rand(0.55, 0.95));
      skinFx.push(new LightningBolt(a.x, a.y, b.x, b.y));
    }
  }
}
/* —— 皮肤外观绘制 ——
 * drawSkinBody(id, x, y, k, ang, t, hist, aimAng, segs)
 *   k      放大倍率：游戏内恒为 1；皮肤卡片预览放大（仅影响绘制，不影响判定）
 *   ang    朝向角（射手箭头 / 灾虫头部朝向）
 *   t      时间 (s)：旋转 / 闪烁 / 彩虹变色
 *   hist   轨迹采样点（世界坐标、最新在前）：霓虹拖尾用；可为 null
 *   aimAng 瞄准角（射手箭头 / 晶状体瞳孔指向光标）
 *   segs   「猎魂灾虫」体节（**相对本体的局部坐标**：游戏内由 Player.draw 从世界坐标换算传入；
 *          null = 卡片预览，沿轨迹/朝向合成）
 */
function drawSkinBody(id, x, y, k, ang, t, hist, aimAng, segs) {
  const r = CONFIG.player.radius;
  // 轨迹转成「相对玩家」的局部坐标（原点 = 玩家中心），拖尾 / 体节都在局部坐标系里画
  let lt = null;
  if (hist && hist.length) {
    lt = [{ x: 0, y: 0 }];
    for (let i = 0; i < hist.length; i++) lt.push({ x: hist[i].x - x, y: hist[i].y - y });
  }
  ctx.save();
  ctx.translate(x, y);
  if (k !== 1) ctx.scale(k, k);
  if (id === "archer") {
    // 白圆 + 与敌怪射手同款的内部小三角（指向瞄准方向）
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    const rr = r * 0.55;                       // 与射手同款：三角半径 = 本体半径 × 0.55
    ctx.fillStyle = "#8A0F1B";
    ctx.beginPath();
    ctx.moveTo(Math.cos(aimAng) * rr, Math.sin(aimAng) * rr);
    ctx.lineTo(Math.cos(aimAng + 2.5) * rr, Math.sin(aimAng + 2.5) * rr);
    ctx.lineTo(Math.cos(aimAng - 2.5) * rr, Math.sin(aimAng - 2.5) * rr);
    ctx.closePath(); ctx.fill();
  } else if (id === "spirit") {
    // 白圆 + 3 个黄色小圆绕圈（距玩家外侧 orbGap）；按时间相位往前补采样点即为拖尾
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    const S = CONFIG.skins.spirit, R = r + S.orbGap;
    for (let i = 0; i < S.orbs; i++) {
      for (let j = S.trailCount - 1; j >= 0; j--) {  // 由远及近绘制：近处覆盖远处
        const a = (t - j * S.trailStep) * S.spinSpeed + i * TAU / S.orbs;
        const kk = 1 - j / S.trailCount;             // 拖尾越远越小越淡
        ctx.globalAlpha = 0.10 + 0.90 * kk * kk;
        ctx.fillStyle = S.orbColor;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * R, Math.sin(a) * R, S.orbRadius * (0.3 + 0.7 * kk), 0, TAU);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  } else if (id === "storm") {
    // 与风暴战士同款外观：深蓝闪烁球 + 蓝色阴影 + 天蓝描边（粒子喷发见 Player.update）
    const flick = 0.55 + 0.45 * Math.sin(t * 12);
    ctx.shadowColor = "#2A6BD8";
    ctx.shadowBlur = 16;
    ctx.fillStyle = `rgba(22, 44, 128, ${(0.45 + 0.55 * flick).toFixed(3)})`;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(130, 190, 255, ${(0.35 + 0.65 * flick).toFixed(3)})`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  } else if (id === "eternal") {
    // 「永恒」：每 0.1s 随机换一种高亮颜色（与「无限」卡片同一套 wildColor）+ 3 层残影抖动。
    // ★ 抖动只改绘制坐标（局部坐标系里 ±jitter / ±ghostSpread），玩家 x / y 与判定箱完全不参与
    const E = CONFIG.skins.eternal;
    const seed = wildHash("eternal");
    for (let g = 3; g >= 1; g--) {                    // 残影：越外层越淡越大
      const gx = (wildRand(seed + g, 3) * 2 - 1) * E.ghostSpread;
      const gy = (wildRand(seed + g, 4) * 2 - 1) * E.ghostSpread;
      ctx.globalAlpha = Math.max(0.06, E.ghostAlpha - g * E.ghostFade);
      ctx.fillStyle = wildColor(seed + g);
      ctx.beginPath(); ctx.arc(gx, gy, r, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    const ws = wildShake(seed);                       // 本体：随机高亮色 + 小幅抖动（纯视觉）
    ctx.fillStyle = ws.color;
    ctx.beginPath();
    ctx.arc(clamp(ws.dx, -E.jitter, E.jitter), clamp(ws.dy, -E.jitter, E.jitter), r, 0, TAU);
    ctx.fill();
  } else {
    // default：一个白圆
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

// —— 皮肤卡片预览：合成轨迹（皮肤没走过路时也有东西可看）+ 占位尺寸自适应 ——
function skinPreviewTrailLocal(id) {
  return null;                               // 《征戮》现役皮肤都不需要额外合成轨迹
}
// 皮肤占位（未缩放的局部单位）：w/h 用于自适应预览倍率，offX/offY 用于把整体居中
function skinFootprint(id) {
  const r = CONFIG.player.radius, C = CONFIG.skins;
  if (id === "spirit") {
    const R = r + C.spirit.orbGap + C.spirit.orbRadius;
    return { w: R * 2, h: R * 2, offX: 0, offY: 0 };
  }
  if (id === "eternal") {
    // 残影会甩到本体之外 → 占位按「半径 + 残影幅度」算，卡片预览才不会裁掉边角
    const R = r + C.eternal.ghostSpread;
    return { w: R * 2, h: R * 2, offX: 0, offY: 0 };
  }
  return { w: r * 2, h: r * 2, offX: 0, offY: 0 };
}
// 预览几何：把皮肤整体放进 maxW × maxH 的框里（倍率不超过 previewMaxScale）
function skinPreviewGeom(id, cx, cy, maxW, maxH) {
  const fp = skinFootprint(id);
  const k = Math.min(CONFIG.skins.previewMaxScale, maxW / fp.w, maxH / fp.h);
  return { k, x: cx + (fp.offX || 0) * k, y: cy + (fp.offY || 0) * k };
}
// 预览朝向：射手 / 晶状体跟随光标（与游戏内一致），其余固定朝向
function skinPreviewDir(id, cx, cy) {
  if (id === "archer") return Math.atan2(mouse.y - cy, mouse.x - cx);
  return 0;
}
skinSyncUnlocks(); // 开局同步一次：老玩家已有的成就 / Boss 记录立即解锁对应皮肤
equipSyncUnlocks(); // 装备（武器 / 挂件）同样在开局同步一次
// ★ 成就追溯结算不放这里：checkAchievements 会读 wave / playTime 等局内状态变量（在更后面才声明），提前调用会 TDZ 崩溃
//   启动追溯见下方 reloadStorageState 定义之后（所有状态变量初始化完毕处）。

/* ============================================================
 * 存档系统 —— 导出 / 导入 localStorage 全部内容
 * 导出格式：{ game, version, exportedAt, data:{ 键: 值 }, check:"校验码" }
 * 校验码 = SHA-256( 盐值 + 规范化序列化({ version, data }) )：
 *          与存档中每一项数据都挂钩，任何一项被改动都会导致校验码不符 → 导入失败。
 * 说明：单机游戏跑在玩家自己的浏览器里，盐值必然随代码一起下发，
 *       因此这层校验用于挡住"手改存档文件"的普通玩家，无法抵御有能力逆向代码的人。
 * ============================================================ */
const SAVE_VERSION = 1;
const SAVE_SALT = "zhenglu::save::v1::7f3a9c";
const SAVE_FILE_STEM = "征戮存档";

// —— SHA-256（纯 JS 实现；UTF-8 输入 → 64 位小写十六进制字符串）——
const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
];
function sha256Rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
// 字符串 → UTF-8 字节数组（含四字节码点，保证中文存档也能正确参与校验）
function sha256Utf8(str) {
  const out = [];
  for (const ch of str) {
    const cp = ch.codePointAt(0);
    if (cp < 0x80) out.push(cp);
    else if (cp < 0x800) out.push(0xc0 | (cp >> 6), 0x80 | (cp & 63));
    else if (cp < 0x10000) out.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
    else out.push(0xf0 | (cp >> 18), 0x80 | ((cp >> 12) & 63), 0x80 | ((cp >> 6) & 63), 0x80 | (cp & 63));
  }
  return out;
}
function sha256Hex(str) {
  const msg = sha256Utf8(str);
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const len = msg.length;
  const total = Math.ceil((len + 9) / 64) * 64;      // 补 0x80 + 8 字节长度，对齐到 64 字节块
  const m = new Uint8Array(total);
  m.set(msg);
  m[len] = 0x80;
  const bits = len * 8;
  const hi = Math.floor(bits / 4294967296), lo = bits >>> 0;
  m[total - 8] = (hi >>> 24) & 0xff; m[total - 7] = (hi >>> 16) & 0xff;
  m[total - 6] = (hi >>> 8) & 0xff;  m[total - 5] = hi & 0xff;
  m[total - 4] = (lo >>> 24) & 0xff; m[total - 3] = (lo >>> 16) & 0xff;
  m[total - 2] = (lo >>> 8) & 0xff;  m[total - 1] = lo & 0xff;
  const w = new Uint32Array(64);
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = ((m[off + i * 4] << 24) | (m[off + i * 4 + 1] << 16) | (m[off + i * 4 + 2] << 8) | m[off + i * 4 + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const x = w[i - 15], y = w[i - 2];
      const s0 = (sha256Rotr(x, 7) ^ sha256Rotr(x, 18) ^ (x >>> 3)) >>> 0;
      const s1 = (sha256Rotr(y, 17) ^ sha256Rotr(y, 19) ^ (y >>> 10)) >>> 0;
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (let i = 0; i < 64; i++) {
      const S1 = (sha256Rotr(e, 6) ^ sha256Rotr(e, 11) ^ sha256Rotr(e, 25)) >>> 0;
      const ch = ((e & f) ^ (~e & g)) >>> 0;
      const t1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = (sha256Rotr(a, 2) ^ sha256Rotr(a, 13) ^ sha256Rotr(a, 22)) >>> 0;
      const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H.map(v => (v >>> 0).toString(16).padStart(8, "0")).join("");
}

// 规范化序列化：递归按键名排序 → 同一份数据永远得到同一个字符串（保证校验码可复现）
function stableStringify(v) {
  if (v === null || typeof v !== "object") return JSON.stringify(v);
  if (Array.isArray(v)) return "[" + v.map(stableStringify).join(",") + "]";
  return "{" + Object.keys(v).sort().map(k => JSON.stringify(k) + ":" + stableStringify(v[k])).join(",") + "}";
}
// 校验码：与 version + 每一项存档数据挂钩
function saveChecksum(version, data) {
  return sha256Hex(SAVE_SALT + stableStringify({ version: version, data: data }));
}

// 收集 localStorage 全部内容（键 → 字符串值）
function collectLocalStorage() {
  const data = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k != null) data[k] = localStorage.getItem(k);
    }
  } catch (e) { /* 隐私模式等场景读取失败 → 返回已收集到的部分 */ }
  return data;
}
// 打包成存档对象（gameVersion 只是信息标注，不参与校验码，方便玩家辨认存档来自哪个版本）
function buildSaveObject() {
  const data = collectLocalStorage();
  return {
    game: "征戮",
    gameVersion: GAME_VERSION,
    version: SAVE_VERSION,
    exportedAt: new Date().toISOString(),
    data: data,
    check: saveChecksum(SAVE_VERSION, data)
  };
}
// 校验存档对象：返回 null 表示通过，否则返回中文错误原因
function verifySaveObject(obj) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return "文件内容不是有效的存档";
  if (!obj.data || typeof obj.data !== "object" || Array.isArray(obj.data)) return "存档中缺少数据段";
  if (typeof obj.check !== "string" || !obj.check) return "存档中缺少校验码";
  for (const v of Object.values(obj.data)) {
    if (typeof v !== "string") return "存档数据格式不正确";
  }
  if (obj.version != null && !Number.isFinite(obj.version)) return "存档版本号不正确";
  if (obj.version != null && obj.version > SAVE_VERSION) return "存档版本高于当前游戏版本";
  const version = obj.version == null ? SAVE_VERSION : obj.version;
  if (saveChecksum(version, obj.data) !== obj.check) return "校验码不符：存档内容已被篡改或损坏";
  return null;
}
// 应用存档（写入 localStorage）；返回 { ok, error }
function applyImportedSave(obj) {
  const err = verifySaveObject(obj);
  if (err) return { ok: false, error: err };
  let n = 0;
  try {
    for (const k of Object.keys(obj.data)) { localStorage.setItem(k, obj.data[k]); n++; }
    // R148g：导入 = 整体替换而非叠加 —— 本游戏的存档键中，导入数据里没有的一律清掉。
    //   否则旧键残留：比如导入零进度存档后，「暗魇已击败」的旧标记还在 →
    //   首页仍是彩蛋标题、起始波仍能跳 1~99（击败状态跟着旧键走而不是跟着导入档走）。
    const GAME_SAVE_KEYS = [KEYBINDS_KEY, SETTINGS_KEY, HIGH_SCORES_KEY, ACH_KEY, SKIN_KEY, EQUIP_KEY,
      WALLET_KEY, DIFFICULTY_KEY, PURG_KEY, PURG_REC_KEY, ANMIAN_KEY, SEEN_TIPS_KEY];
    for (const k of GAME_SAVE_KEYS) {
      if (!(k in obj.data)) localStorage.removeItem(k);
    }
  } catch (e) { return { ok: false, error: "写入本地存储失败（可能是浏览器限制）" }; }
  return { ok: true, count: n };
}

// 下载文本文件（Blob + 隐藏 <a download>）
function downloadTextFile(filename, text, mime) {
  if (typeof document === "undefined" || !document.createElement || typeof Blob === "undefined") return false;
  const blob = new Blob([text], { type: mime || "application/json" });
  const url = (typeof URL !== "undefined" && URL.createObjectURL) ? URL.createObjectURL(blob) : null;
  if (!url) return false;
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  if (document.body && document.body.appendChild) document.body.appendChild(a);
  a.click();
  if (document.body && document.body.removeChild) document.body.removeChild(a);
  if (typeof setTimeout === "function") setTimeout(() => { if (URL.revokeObjectURL) URL.revokeObjectURL(url); }, 0);
  return true;
}
// 文件名：征戮存档-20261002-103000.json
function saveFileName() {
  const d = new Date(), p = (v) => String(v).padStart(2, "0");
  return SAVE_FILE_STEM + "-" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate())
    + "-" + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) + ".json";
}
// 存档页 / 提示文案状态
let saveMsg = "";
let saveMsgOk = false;
function saveSetMsg(text, ok) { saveMsg = text; saveMsgOk = !!ok; }

// 导出：打包 localStorage 全部内容 → 下载 json
function exportSaveToFile() {
  let obj;
  try { obj = buildSaveObject(); } catch (e) { saveSetMsg("导出失败：" + (e && e.message), false); return false; }
  const text = JSON.stringify(obj, null, 2);
  if (!downloadTextFile(saveFileName(), text, "application/json")) {
    saveSetMsg("当前环境不支持文件下载", false);
    return false;
  }
  saveSetMsg("存档已导出（" + Object.keys(obj.data).length + " 项数据）", true);
  return true;
}
// 导入：读取文件文本 → 解析 → 校验 → 写入 localStorage → 提示并刷新
function importSaveFromText(text) {
  let obj;
  try { obj = JSON.parse(text); } catch (e) { saveSetMsg("导入失败：文件不是有效的 JSON", false); return { ok: false }; }
  const res = applyImportedSave(obj);
  if (!res.ok) { saveSetMsg("导入失败：" + res.error, false); return res; }
  saveSetMsg("导入成功（" + res.count + " 项数据），即将刷新页面…", true);
  // 先关上写盘闸门再刷新：刷新会触发 beforeunload → achCommitRun → saveAch，
  // 那会把内存里导入前的旧成就数据写回去，把刚导入的存档覆盖掉。
  // （导入的数据才是权威 → 无论能否自动刷新都关闸门，宁可要求手动刷新也不能让它被覆盖）
  lockStorageWrites();
  if (typeof location !== "undefined" && location.reload && typeof setTimeout === "function") {
    setTimeout(() => location.reload(), CONFIG.save.reloadDelay * 1000); // 重新载入，让各模块读入新存档
  } else {
    saveSetMsg("导入成功（" + res.count + " 项数据），请刷新页面生效", true);
  }
  return res;
}
function importSaveFromFile(file) {
  if (!file) return;
  if (typeof FileReader === "undefined") { saveSetMsg("当前环境不支持读取文件", false); return; }
  const fr = new FileReader();
  fr.onload = () => importSaveFromText(String(fr.result == null ? "" : fr.result));
  fr.onerror = () => saveSetMsg("导入失败：文件读取错误", false);
  fr.readAsText(file);
}
// 弹出系统文件选择窗口
function pickSaveFile() {
  if (typeof document === "undefined" || !document.createElement) { saveSetMsg("当前环境不支持文件选择", false); return; }
  const inp = document.createElement("input");
  inp.type = "file";
  inp.accept = ".json,application/json";
  if (inp.style) inp.style.display = "none";
  inp.addEventListener("change", () => { if (inp.files && inp.files[0]) importSaveFromFile(inp.files[0]); });
  if (document.body && document.body.appendChild) document.body.appendChild(inp);
  inp.click();
}

// —— 难度系数（localStorage 持久化，0.5x ~ 1.5x，数值不显示）——
// 影响范围：敌怪血量、敌怪伤害、刷怪增长速度、同屏敌人上限（均乘以该系数）
const DIFFICULTY_KEY = "zhenglu_difficulty";
let difficulty = 1.0;
try {
  const v = Number(localStorage.getItem(DIFFICULTY_KEY));
  if (v >= 0.5 && v <= 1.5) difficulty = v;
} catch (e) { /* 读取失败用默认值 */ }
function saveDifficulty() {
  if (storageWriteLocked) return;
  try { localStorage.setItem(DIFFICULTY_KEY, String(difficulty)); } catch (e) { /* 静默忽略 */ }
}

// —— 炼狱模式持久化（R117）——
// ① 首页开关（普通 / 炼狱）② 各玩法在炼狱下的「最高经过波数」纪录（自定起始波的上限）
const PURG_KEY = "zhenglu_purgatory";   // 顶部开关 + 永久解锁：{ on: bool, unlocked: bool }

function savePurgatory() {
  if (storageWriteLocked) return;
  try { localStorage.setItem(PURG_KEY, JSON.stringify({ on: !!purgatoryOn, unlocked: !!purgatoryUnlockedEver })); } catch (e) { /* 静默忽略 */ }
}
function loadPurgatory() {
  try {
    const d = JSON.parse(localStorage.getItem(PURG_KEY) || "{}") || {};
    purgatoryOn = !!d.on;
    purgatoryUnlockedEver = !!d.unlocked;
  } catch (e) { purgatoryOn = false; purgatoryUnlockedEver = false; }
  purgatorySlideT = purgatoryTarget(); // 首帧直接落在正确位置，避免进页面时滑块从左侧滑过来
}

// —— 炼狱「经过波数」纪录（非攻城玩法共用一张表，按玩法 id 记）——
const PURG_REC_KEY = "zhenglu_purgatory_rec";
let purgRecord = {}; // { classic: 12, item: 8, night: 3, ... }
function loadPurgRecord() {
  try {
    const d = JSON.parse(localStorage.getItem(PURG_REC_KEY) || "{}") || {};
    purgRecord = {};
    for (const k in d) { const n = Math.floor(Number(d[k]) || 0); if (n > 0) purgRecord[k] = n; }
  } catch (e) { purgRecord = {}; }
}
function savePurgRecord() {
  if (storageWriteLocked) return;
  try { localStorage.setItem(PURG_REC_KEY, JSON.stringify(purgRecord)); } catch (e) { /* 静默忽略 */ }
}
// 某玩法在炼狱下的最高「达到过的波数」（起始波输入框的上限依据，口径=波数本身，不是波数差）
function purgBestWave(style) { return purgRecord[style] || 0; }
// 本局结束时刷新纪录（只在炼狱局且确实推进了）
// R118b：纪录口径改为「达到过的最高波数」——起始波选 10 打到 25，则上限变成 25（旧口径只记「经过」的 15）
function purgCommitRecord() {
  if (!purgatoryRun || playStyle === "siege") return;
  const reached = Math.max(0, Math.floor(wave));
  if (reached > purgBestWave(playStyle)) { purgRecord[playStyle] = reached; savePurgRecord(); }
}

// —— 线下变更防护：重读一遍 localStorage 并刷新内存里的资源状态 ——
// 玩家可能在会话外直接改存档（devtools / 换文件），而游戏只在启动脚本时读过一次；
// 「每次进游戏」都重读一遍（开局入口 startRun / 切回页面），保证显示与存储一致。
// 只允许在「不在局中」时执行（PLAYING / PAUSED / LEVELUP 除外）——局内重读会把未落盘的本局实时成绩冲掉。
function reloadStorageState() {
  if (state === STATE.PLAYING || state === STATE.PAUSED || state === STATE.LEVELUP) return;
  // 键位
  try { Object.assign(keyBinds, JSON.parse(localStorage.getItem(KEYBINDS_KEY) || "{}")); } catch (e) { /* 保持现状 */ }
  delete keyBinds.dashMode;
  loadSettings();   // R135：游戏设置（音量 / 冲刺模式 / 武器特效不透明度 / 震屏）
  // 生存三玩法最高分 + 挑战最高分
  try {
    const raw = localStorage.getItem(HIGH_SCORES_KEY);
    if (raw) {
      const d = JSON.parse(raw) || {};
      for (const s of PLAY_STYLE_IDS) highScores[s] = Number(d[s]) || 0;
    }
  } catch (e) { /* 保持现状 */ }
  // 成就
  try {
    const raw = localStorage.getItem(ACH_KEY);
    if (raw) {
      const d = JSON.parse(raw) || {};
      achData = Object.assign(achDefaults(), d);
      achData.monsters = Object.assign({}, d.monsters || {});
      achData.monstersPurg = Object.assign({}, d.monstersPurg || {});   // R122：炼狱击杀记录
      achData.bosses = Object.assign({}, d.bosses || {});               // R129：Boss 击败记录（补白名单，与首次加载同口径）
      achData.miniBosses = Object.assign({}, d.miniBosses || {});       // R141：炼狱迷你 boss 击败记录
      achData.done = Object.assign({}, d.done || {});
    }
  } catch (e) { /* 保持现状 */ }
  // 皮肤
  try {
    const raw = localStorage.getItem(SKIN_KEY);
    if (raw) {
      const d = JSON.parse(raw) || {};
      skinData = skinDefaults();
      skinData.unlocked = Object.assign({ default: true }, d.unlocked || {});
      if (typeof d.equipped === "string" && skinById(d.equipped).id === d.equipped) skinData.equipped = d.equipped;
    }
  } catch (e) { /* 保持现状 */ }
  // 装备
  try {
    const raw = localStorage.getItem(EQUIP_KEY);
    if (raw) {
      const d = JSON.parse(raw) || {};
      equipData = parseEquipSave(d);
    }
  } catch (e) { /* 保持现状 */ }
  // 难度滑杆
  try {
    const v = Number(localStorage.getItem(DIFFICULTY_KEY));
    if (v >= 0.5 && v <= 1.5) difficulty = v;
  } catch (e) { /* 保持现状 */ }
  // 炼狱模式：首页开关 + 经过波数纪录（线下改动同样即时生效）
  loadPurgatory();
  loadPurgRecord();
  // 货币（金点 / 晶标）
  try {
    const raw = localStorage.getItem(WALLET_KEY);
    if (raw) wallet = normalizeWallet(JSON.parse(raw));
  } catch (e) { /* 保持现状 */ }
  // 刷新派生状态：高分指针取全榜最大 + 皮肤/装备解锁缓存（成就变化会改变解锁条件）
  // checkAchievements：线下改出来的「进度已满但没打钩」在这里补解锁并弹卡（正常情况是空操作）
  highScore = boardHighScore();
  skinSyncUnlocks();
  equipSyncUnlocks();
  // R148d：炼狱解锁追溯 —— 满级武器数已达标但旗标缺失（老存档 / 线下改动）就在这里补上；
  //   必须在「未解锁则强制关掉开关」之前做，否则达标玩家进游戏仍看到炼狱锁着
  maybeUnlockPurgatory();
  if (!purgatoryUnlocked()) { purgatoryOn = false; purgatorySlideT = 0; }
  achRetroCrystals();   // R119：晶标成就按「当前持有量」补下限（老存档追溯）
  checkAchievements();
}
// 切回页面（从其它窗口 / 标签页回来）：只要不在局中就重读一遍存档状态
window.addEventListener("visibilitychange", () => { if (!document.hidden) reloadStorageState(); });

// —— 开局入口统一走这里：先重读一遍存档状态（线下变更防护），再开新局 ——
// reloadStorageOnStart 仅供无头测试关闭（测试会直接改内存数据，不希望被存档覆盖）
let reloadStorageOnStart = true;
function startRun(mode, bossId, style) {
  if (reloadStorageOnStart) reloadStorageState();
  // R117：炼狱非攻城玩法 → 先弹「你想从第几波开始？」输入框，确定后再真正进战场
  if (mode === "survival" && style !== "siege" && purgatoryOn && purgatoryUnlocked() && !trainingMode) {
    openStartWavePrompt(mode, bossId, style);
    return;
  }
  state = STATE.PLAYING;
  resetGame(mode, bossId, style, trainingMode);  // R120：把「训练局」意图透传给 resetGame
}
// —— Boss 本体行动速度倍率（难度 → 本体速度）——
// 值 = 正常的 (0.4 + 难度×0.5) 倍：难度 0.5 → 0.65 倍，1.0 → 0.9 倍，1.5 → 1.15 倍。
// 用法：在三个 Boss 的 update(dt) 入口把 dt 乘上该倍率 —— 这样「本体移速」与「所有技能计时」一起变速，
// 而弹幕（EnemyBullet 等）由主循环用原始 dt 推进，速度完全不受影响。
function bossSpeedMult() { return CONFIG.boss.speedBase + difficulty * CONFIG.boss.speedPerDiff; }
let sliderDrag = false; // 首页滑杆是否正在拖动

// 首页难度滑杆几何信息（位于三个模式按钮下方）
function sliderGeom() {
  return { left: W / 2 - 110, right: W / 2 + 110, y: homeTopY() + 96 };
}
function setSliderFromX(x) {
  const g = sliderGeom();
  const t = clamp((x - g.left) / (g.right - g.left), 0, 1);
  difficulty = Math.round((0.5 + t) * 20) / 20; // 映射到 0.5~1.5，量化到 0.05
  saveDifficulty();
}
// 按下时命中滑杆则开始拖动（返回 true 表示已消费该点击）
function handleSliderDown(x, y) {
  if (state !== STATE.START) return false;
  const g = sliderGeom();
  if (Math.abs(y - g.y) <= 16 && x >= g.left - 20 && x <= g.right + 20) {
    sliderDrag = true;
    setSliderFromX(x);
    return true;
  }
  return false;
}

let wave = 0;              // 当前波次
let waveScale = 1;         // 敌怪每波成长倍率（血量/飞驰怪移速，挑战模式恒为 1）
let waveDmgScale = 1;      // 敌怪伤害成长倍率（增幅为血量的一半）
let spawnQueue = [];       // 本波待生成敌人类型队列
let spawnTimer = 0;        // 生成节流计时
let interWaveTimer = 0;    // 清场后的波间倒计时
let score = 0;
let kills = 0;
let playTime = 0;          // 存活时间（秒）

// —— 游戏模式相关（gameMode / trainingMode / bossType 的声明见「游戏状态」区，需早于 Player 构造）——
let boss = null;             // 挑战模式的 Boss 引用

// 卡波检测：场上敌人数量连续 10s 无变化且 < 5 时强制进入下一波
let stuckTimer = 0;
let lastStuckCount = -1;

/* ---- 攻城玩法（playStyle === "siege"）专用状态 ---- */
let siegeWalls = [];        // 3 堵墙（挡玩家，不挡弹幕/敌怪；可被玩家打破）
let siegePacks = [];        // 六边形资源包
let siegeCrystal = null;    // 三级敌区中心的核心水晶
let siegeZoneIdx = 0;       // 玩家当前所在区域下标
let siegeDeepestZone = 0;   // 本局到达过的最深区域（结算展示用）
let siegeSpawnTimer = 0;    // 当前区域刷怪计时
let siegePackTimers = [];   // 各区域资源包刷新计时
let siegeBuffSteps = 0;     // 水晶每 5000 承伤推进一档（敌怪属性 +10%）
let siegeHpScale = 1;       // 生成敌怪时的临时血量倍率（分区倍率 × 水晶增幅，仅构造期有效）
// —— R117 炼狱：敌怪全局血量 / 伤害倍率（构造期读取，与 siegeHpScale 相乘）——
function purgHpMult() { return purgatoryRun ? CONFIG.purgatory.hpMult : 1; }
function purgDmgMult() { return purgatoryRun ? CONFIG.purgatory.dmgMult : 1; }
// R117：迷你 boss 不走 hpMult —— 炼狱下用 miniBossHp 的固定基础血量直接替换配置血量
// （需求写明「迷你boss的血量不用再翻8倍」）；非炼狱仍用各自配置血量。
function miniBossBaseHp(type, base) {
  if (!purgatoryRun) return base;
  const m = CONFIG.purgatory.miniBossHp;
  return (m && typeof m[type] === "number") ? m[type] : base;
}
const SIEGE_ZONE_COUNT = 5; // 战场从左到右分为 5 个区域
// 各区域宽度权重（三级敌区横向宽度翻倍，总宽仍 8000 → 其余 4 区各占 1/6）
const SIEGE_ZONE_SHARES = CONFIG.siege.zoneWeights.reduce((a, b) => a + b, 0);

// 区域横向范围（按权重均分当前战场宽度）与中心点
function siegeZoneUnit() { return CONFIG.arena.width / SIEGE_ZONE_SHARES; }
function siegeZoneRect(i) {
  const unit = siegeZoneUnit();
  const k = clamp(i, 0, SIEGE_ZONE_COUNT - 1);
  let before = 0;
  for (let j = 0; j < k; j++) before += CONFIG.siege.zoneWeights[j];
  const w = CONFIG.siege.zoneWeights[k];
  return { x0: before * unit, x1: (before + w) * unit, cx: (before + w / 2) * unit };
}
function siegeZoneIndexAt(x) {
  const s = clamp(Math.floor(x / siegeZoneUnit()), 0, SIEGE_ZONE_SHARES - 1);
  let acc = 0;
  for (let i = 0; i < SIEGE_ZONE_COUNT; i++) {
    acc += CONFIG.siege.zoneWeights[i];
    if (s < acc) return i;
  }
  return SIEGE_ZONE_COUNT - 1;
}
function siegeZoneCfg(i) { return CONFIG.siege.zones[clamp(i, 0, SIEGE_ZONE_COUNT - 1)]; }
// 该区域当前的怪物数量（按敌怪所在位置统计）
function siegeCountInZone(i) {
  return enemies.filter(e => !e.dead && siegeZoneIndexAt(e.x) === i).length;
}
// 水晶增幅：每跨过一档敌怪属性 +10%
function siegeCrystalMult() { return 1 + CONFIG.siege.crystal.enemyBuffPerStep * siegeBuffSteps; }
// 是否处于「生存模式 - 攻城玩法」（结构物判定 / 刷怪 / HUD 分支共用）
function inSiege() { return gameMode === "survival" && playStyle === "siege"; }
// 是否「道具系玩法」（道具玩法 / 暗夜鬼行：共享场上道具、背包、拾取与消耗机制）
function inItemLike() { return playStyle === "item" || playStyle === "night"; }
// 攻城结构物受击统一判定：半径 r 的圆（子弹 / 冲刺 / 剑气）
function siegeStructAt(x, y, r) {
  for (const st of siegeStructures()) if (structureOverlap(st, x, y, r)) return st;
  return null;
}

/* ---- 暗夜鬼行（playStyle === "night"）专用状态 ---- */
let torchTimer = 0;         // 手电筒剩余时间 (s)：照亮鼠标方向锥形区域
let darkVortex = null;      // 暗影漩涡实例（全程序唯一；非 Enemy 子类）
// —— R125 终极 boss「暗魇」的招式实体 ——
let voidBolts = [];         // 招式① 虚空弹
let devourRocks = [];       // 招式② 红色石头
let anmianRays = [];        // 招式③ 暗影射线
let cineCam = null;         // 剧情镜头：{ x, y, k }（k = 0 看玩家 → 1 完全对准目标点）
const ANMIAN_KEY = "zhenglu_anmian_defeated";   // 「暗魇」击败状态（localStorage）
let anmianEndT = 0;         // R131：「征戮 · 光明」收尾计时（s）
let anmianHintOn = false;   // （保留字段：旧版「错误」框的手动关页提示）
let anmianEndRain = [];     // R131：奖励雨颗粒 { x, y, vy, sway, swayAmp, rot, spin, kind, dead, landed }
let anmianEndRainAcc = 0;   // 奖励雨生成累加器（速率 × dt 累积到 1 生成一颗）
let anmianEndDone = false;  // 收尾是否已走完（结束后回首页）
let nightHorrorTimer = 0;   // 恐怖氛围音播放倒计时 (s)
let vortexKillByContact = false; // 本帧致死一击是否来自漩涡接触（updateGame 末尾的死亡判定据此选播专属死亡动画）
let vortexDeath = null;     // 被漩涡吸死的专属死亡动画状态：{ t, x0, y0, dark }（吸入/黑化中非 null；dark=黑化进度 0~1）
let vortexOutroExtra = 0;   // 漩涡死亡动画比普通收尾长出的时长 (s)：OUTRO 结束与亮度缓降都据此后移，防止结算画面提前弹出
let deathByVortex = false;  // 本局是否被暗影漩涡吸死（死亡结算标题用：显示「你被黑暗吞噬了……」，resetGame 清空）
// 是否处于「生存模式 - 暗夜鬼行」（能见度 / 幻灵 / 漩涡 / 氛围音判定共用）
function inNight() { return gameMode === "survival" && playStyle === "night"; }

// —— 经验与等级（仅生存模式）——
let level = 0;             // 当前等级（初始 lv.0）
let xp = 0;                // 当前等级内已积累经验
let xpTimer = 0;           // 时间经验计时器
let pendingLevelUps = 0;   // 待处理的升级次数（可能一帧连升多级）
let rewardChoices = [];    // 当前展示的三选一奖励
let rewardPicked = {};     // 本局各奖励已被选中的次数：{ 奖励id: 次数 }（卡片右上角显示）
let rewardDisliked = {};   // 本局被标记「不感兴趣」的奖励 id 集合（之后不再刷出）

// 当前等级升到下一级所需经验：达到 levelThreshold 后上调为 perLevelHigh
function xpPerLevel(curLevel) {
  return curLevel >= CONFIG.xp.levelThreshold ? CONFIG.xp.perLevelHigh : CONFIG.xp.perLevel;
}

// 获得经验（含经验获取倍率），跨级时累加待处理升级次数
function gainXp(amount) {
  xp += amount * player.mods.xpMult;
  let need = xpPerLevel(level);
  while (xp >= need) {
    xp -= need;
    level++;
    pendingLevelUps++;
    need = xpPerLevel(level); // 跨过等级门槛后，后续每级按高等级需求结算
  }
}

// —— 升级奖励池（任选 3 个展示，全部可重复叠加）——
const REWARD_POOL = [
  {
    id: "particleRate", name: "超频枪管", desc: "粒子枪射击间隔缩短 10%",
    apply() { player.mods.fireRateMult *= 1.1; }
  },
  {
    id: "particleDmg", name: "强化弹头", desc: "粒子枪每发子弹的基础伤害增加 3 点",
    apply() { player.mods.particleDmgBonus += 3; }
  },
  {
    id: "bladeDmg", name: "锋刃磨砺", desc: "能量剑每次挥砍的伤害提高 15%",
    apply() { player.mods.bladeDmgMult *= 1.15; }
  },
  {
    id: "bladeRange", name: "剑刃延展", desc: "能量剑的挥砍半径扩大 20%，可以命中更远的敌人",
    apply() { player.mods.bladeRadiusMult *= 1.2; }
  },
  // —— 凛冽专属（R122）：只在装备凛冽时进入奖励池（upgrades 门控）——
  {
    id: "frostbladeDmg", name: "刺骨", desc: "凛冽的伤害提高 10%",
    apply() { player.mods.frostbladeDmgMult *= 1.1; }
  },
  {
    id: "snowDance", name: "雪花之舞",
    get desc() {
      const S = CONFIG.weapons.frostblade.snowDance;
      return "每隔 " + S.interval + " 秒朝四周均匀发射 " + S.count + " 道寒霜波；重复选择则间隔缩短 " +
        S.step + " 秒（最低 " + S.minInterval + " 秒）";
    },
    apply() {
      player.mods.snowDance = true;
      player.mods.snowDancePicks = (player.mods.snowDancePicks || 0) + 1;
      // 0 → 下一帧立刻发第一轮；重复选择时按新的更短间隔收紧当前计时
      player.mods.snowDanceT = Math.min(player.mods.snowDanceT || 0, snowDanceInterval());
    }
  },
  // —— 白饭发射器专属（R147）：只在装备白饭发射器时进入奖励池（upgrades 门控）——
  {
    id: "riceCount", name: "更多白饭", desc: "白饭发射器每次发射的饭粒数量 +1（可重复选择）",
    apply() { player.mods.riceCountBonus += 1; }
  },
  {
    id: "whaleGold", name: "爆鲸币啦", desc: "被小肥鲸撞死的敌怪掉落金点数量增加 10%（可重复选择）",
    apply() { player.mods.whaleGoldMult *= 1.1; }
  },
  {
    id: "laserDmg", name: "光束聚焦", desc: "激光炮主光束的伤害增加 3 点（副激光不受影响）",
    apply() { player.mods.laserDmgBonus += 3; }
  },
  {
    id: "sideLaser", name: "副激光", desc: "激光炮额外发射 2 道 ±15° 副激光（初始伤害 2）；再次选择时副激光伤害 +2",
    apply() {
      if (player.mods.sideLasers === 0) player.mods.sideLasers = 2;
      else player.mods.sideLaserDmg += 2;
    }
  },
  {
    id: "maxHp", name: "生命扩容", desc: "最大生命上限增加 25 点，并立即回复 25 点生命",
    apply() {
      player.mods.maxHpBonus += 25;
      player.hp = Math.min(player.maxHpTotal, player.hp + 25);
    }
  },
  {
    id: "heal", name: "紧急修复", desc: "立刻恢复 50 点生命值",
    apply() { player.hp = Math.min(player.maxHpTotal, player.hp + 50); }
  },
  {
    id: "moveSpeed", name: "轻量化装甲", desc: "移动速度提高 20%，走位更灵活",
    apply() { player.mods.moveSpeedMult *= 1.2; }
  },
  {
    id: "dashDamage", name: "撞死他们", desc: "冲刺时撞击敌怪可造成 20 点伤害；再次选择时撞击伤害 +15",
    apply() {
      if (player.mods.dashDamage === 0) player.mods.dashDamage = 20;
      else player.mods.dashDamage += 15;
    }
  },
  {
    id: "knockback", name: "力量十足", desc: "强化你的击退能力，但多次选择该选项击退力增加幅度会变小",
    apply() {
      player.mods.knockbackMult = CONFIG.knockback.multBase -
        (CONFIG.knockback.multBase - player.mods.knockbackMult) * CONFIG.knockback.multDecay;
    }
  },
  {
    id: "xpGain", name: "经验直觉", desc: "获得的经验增加 5%",
    apply() { player.mods.xpMult *= 1.05; }
  },
  {
    id: "armor", name: "复合装甲", desc: "防御增加 4 点，受击时抵消等量的敌方伤害",
    apply() { player.mods.armor += 4; }
  },
  {
    id: "shield", name: "盾牌",
    desc: `按住 ${keyLabel(keyBinds.shield)} 举盾（举盾期间无法攻击）：抵消 ${Math.round(CONFIG.shield.baseBlock * 100)}% 来自举盾方向的敌方伤害；重复选择 +${Math.round(CONFIG.shield.stepBlock * 100)}%，至多 ${Math.round(CONFIG.shield.maxBlock * 100)}%`,
    apply() { player.mods.shieldPicks++; }
  },
  // —— 后三把武器（雷霆万钧 / 毒气喷雾 / 虹光）的升级奖励：id 必须与 WEAPONS[].upgrades 一致 ——
  {
    id: "thunderDmg", name: "增压器", desc: "雷霆万钧的伤害提高 15%",
    apply() { player.mods.thunderDmgMult *= 1.15; }
  },
  {
    id: "thunderRate", name: "高频交流电", desc: "雷霆万钧的攻击间隔缩短 10%",
    apply() { player.mods.thunderRateMult *= 0.9; }
  },
  // 注意：毒气喷雾（toxinSize/toxinDmg）与虹光（rainbowCount/rainbowDmg）是《战痕》专属武器，
  // 《征戮》没有这两把武器 → 对应奖励在此处不允许出现（否则会作为「通用选项」弹出，选了却毫无效果）
  // —— 黑漩的升级奖励：id 必须与 WEAPONS[].upgrades 一致 ——
  {
    id: "vortexSize", name: "巨噬漩涡", desc: "黑漩的漩涡尺寸增加 10%",
    apply() { player.mods.vortexSizeMult *= CONFIG.weapons.vortex.sizeStep; }
  },
  {
    id: "vortexDmg", name: "绞肉机", desc: "黑漩的伤害提高 10%",
    apply() { player.mods.vortexDmgMult *= CONFIG.weapons.vortex.dmgStep; }
  },
  // —— 至尊征戮之矛的升级奖励：id 必须与 WEAPONS[].upgrades 一致 ——
  {
    id: "spearHunt", name: "追杀至死", desc: "长矛会追踪最近的敌人；重复选择可使长矛存在时间延长 0.2 秒",
    apply() {
      player.mods.spearHoming = true;
      player.mods.spearLifeBonus += CONFIG.weapons.spear.lifeStep;
    }
  },
  {
    id: "spearSplit", name: "分裂投矛", desc: "每次投射的长矛数 +1（上限 3 个）",
    apply() {
      const S = CONFIG.weapons.spear;
      if (player.mods.spearCountBonus < S.splitMax - 1) player.mods.spearCountBonus++;
    }
  },
  // —— 霰弹枪的升级奖励：id 必须与 WEAPONS[].upgrades 一致 ——
  {
    id: "shotgunRate", name: "瞬发", desc: "霰弹枪射击间隔缩短 10%",
    apply() { player.mods.shotgunRateMult *= CONFIG.weapons.shotgun.rateStep; }
  },
  {
    id: "shotgunDmg", name: "爆发", desc: "霰弹枪每发子弹的基础伤害增加 3 点",
    apply() { player.mods.shotgunDmgBonus += CONFIG.weapons.shotgun.dmgStep; }
  },
  // —— 猎命镰刀的升级奖励：id 必须与 WEAPONS[].upgrades 一致 ——
  {
    id: "scytheSplit", name: "刀舞", desc: "猎命镰刀分裂出的小刀片数量 +1（上限 12 个）",
    apply() {
      const S = CONFIG.weapons.scythe;
      if (player.mods.scytheSplitBonus < S.splitMax - S.splitMin) player.mods.scytheSplitBonus++;
    }
  },
  {
    id: "scytheMight", name: "夺命之志", desc: "猎命镰刀的本体和刀片伤害 +3；首次选择时大小刀片还会获得追踪能力",
    apply() {
      player.mods.scytheDmgBonus += 3;
      player.mods.scytheHoming = true; // 追踪能力只在首次选择时获得（之后重复选择仅 +3 伤害）
    }
  },
  // —— 敌怪buff（Debuff）相关词条：通用项，任何武器组合都可能出现 ——
  {
    id: "poisonOnHit", name: "淬毒",
    get desc() {
      const P = CONFIG.growth.poison;
      return "你的所有攻击都可以使敌怪中毒；重复选择则中毒伤害 +" + Math.round(P.dmgPerPick * 100) + "%";
    },
    apply() {
      const P = CONFIG.growth.poison;
      // 首次：解锁「攻击附带中毒」；之后每次重复选择：只提升「中毒」这一种 buff 的伤害
      if (!player.mods.poisonOnHit) { player.mods.poisonOnHit = true; return; }
      player.mods.poisonDmgMult = (player.mods.poisonDmgMult || 1) * (1 + P.dmgPerPick);
    }
  },
  {
    id: "dotStream", name: "dot流", desc: "你对敌怪造成的所有buff伤害增加 15%，持续时间延长 5%",
    apply() {
      const D = CONFIG.growth.dotStream;
      player.mods.debuffDamageMult *= 1 + D.dmgPerPick;
      player.mods.debuffDurBonus += D.durPerPick;
    }
  },
  {
    id: "offhandWeapon", name: "副手武器", desc: "每隔 5 秒从你装备的其他武器里挑一把使用 1 秒；重复选择则间隔缩短 0.5 秒，最多减至 1 秒",
    apply() { player.mods.offhandPicks++; }
  },
  {
    id: "sustain", name: "高效续航", desc: "增加 8% 伤害减免，最多叠到 80%",
    apply() {
      const S = CONFIG.growth.sustain;
      player.mods.damageReduce = Math.min(S.max, player.mods.damageReduce + S.reduce);
    }
  },
  // —— 海岛场景专属（经典玩法）：只有在该场景下才会进入奖励池（when() 门控）——
  {
    id: "breathTrain", name: "肺活量训练",
    desc: "水下呼吸时间延长 " + CONFIG.scene.island.breathStep + " 秒",
    when: () => sceneIs("island") && playStyle === "classic",
    apply() { player.mods.breathBonus += CONFIG.scene.island.breathStep; }
  }
];

// 奖励池信息：
//   full = 通用项 + 「已装备武器」对应的强化项（未装备武器的专属强化不会出现）
//   pref = full 再排除本局被标记「不感兴趣」的奖励
//   pool = 实际用于抽取的池：偏好池数量足够时用 pref，不够 n 个则退回 full（保证永远有牌可发）
function rewardPoolInfo(n) {
  const weaponOnly = {}; // 哪些奖励 id 属于武器专属
  for (const w of WEAPONS) for (const u of (w.upgrades || [])) weaponOnly[u] = true;
  const owned = {};      // 已装备武器提供的专属奖励
  for (const id of equippedWeapons()) {
    const w = weaponById(id);
    for (const u of (w.upgrades || [])) owned[u] = true;
  }
  // full = 通用项 + 「已装备武器」对应的强化项（未装备武器的专属强化不会出现）；
  //        带 when() 的条目还要满足场景门控（如「肺活量训练」只在海岛 + 经典玩法出现）
  const full = REWARD_POOL.filter(r => (!weaponOnly[r.id] || owned[r.id]) && (!r.when || r.when()));
  const pref = full.filter(r => !rewardDisliked[r.id]);
  const pool = (full.length > n && pref.length >= n) ? pref : full;
  return { full: full, pref: pref, pool: pool };
}
// 从奖励池随机取 n 个不重复选项
function pickRewards(n) {
  const pool = rewardPoolInfo(n).pool;
  const shuffled = pool.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, n);
}
// 「不感兴趣」按钮是否显示：偏好池剩余种类 ≤ 展示张数（3）时**不再显示**。
// 否则点掉一张后池子就不够发牌，只能退回全池、把「不感兴趣」过的奖励又刷回来。
function rewardDislikeShown() { return rewardPoolInfo(3).pref.length > 3; }
// 标记「不感兴趣」：本局不再刷出该奖励；该卡片**直接消失**（不补位、不重抽）
function dislikeReward(i) {
  const rw = rewardChoices[i];
  if (!rw) return;
  rewardDisliked[rw.id] = true;
  rewardChoices[i] = null;
  // 三张全被标记「不感兴趣」→ 本次升级**直接跳过**（不补新卡，玩家这次不拿奖励）
  if (!rewardChoices.some(r => r)) skipLevelUp();
}
// 跳过本次升级：与「选完奖励」同样的推进逻辑（还有连升则进入下一组三选一，否则回到游戏）
function skipLevelUp() {
  if (pendingLevelUps > 0) {
    pendingLevelUps--;
    rewardChoices = pickRewards(3);
  } else {
    rewardChoices = [];
    state = STATE.PLAYING;
  }
}

// 选择奖励：应用效果；若还有未处理的升级则继续三选一，否则恢复游戏
function chooseReward(i) {
  const rw = rewardChoices[i];
  if (!rw) return;
  rw.apply();
  rewardPicked[rw.id] = (rewardPicked[rw.id] || 0) + 1; // 记录本局已选次数（卡片上显示）
  if (pendingLevelUps > 0) {
    pendingLevelUps--;
    rewardChoices = pickRewards(3);
  } else {
    rewardChoices = [];
    state = STATE.PLAYING;
  }
}

// 强制跳过当前波：残余敌人全部保留（惩罚玩家），下一波敌怪直接叠加生成
function forceNextWave() {
  spawnQueue = []; // 本波剩余队列作废
  // 场上残余敌人与敌方子弹原样保留，继续追杀玩家
  stuckTimer = 0;
  lastStuckCount = -1;
  startWave(wave + 1);
}

// 屏幕震动：随机偏移，随时间线性衰减
let shakeStrength = 0, shakeTime = 0;
// 全游戏唯一的震屏入口：设置页关掉震屏后，这里直接拦住（不会再有任何 addShake 生效）
function addShake(strength, time) {
  if (!userSettings.shakeOn) return;
  shakeStrength = Math.max(shakeStrength, strength);
  shakeTime = Math.max(shakeTime, time);
}

// 按权重随机决定普通敌人类型（巨怪不在权重池中，按数量比例另行补充）
// 权重：追猎者 5；射手 3（第2波起）；飞驰怪 2（第5波起）
function rollEnemyType(w) {
  // R117：炼狱模式刷怪池缩为 6 种（追猎者 / 射手 / 飞驰怪 / 风暴战士 / 食人鱼 / 幻灵），
  // 其余原本的「小怪」变成每 5 波刷新的迷你 boss（第 5 波不刷；见 maybeSpawnMiniBoss / 攻城锁血）
  if (purgatoryRun) {
    const P = CONFIG.purgatory, pool = [];
    // 食人鱼只属于海岛的水域：非海岛场景（含炼狱的其它玩法）一律不进池
    const islandNow = sceneIs("island") && islands.length > 0;
    for (const id of P.pool) {
      if (id === "piranha" && !islandNow) continue;
      // R136：黑身刺客只属于机关地宫（同样只在炼狱里出现 —— 本分支本身就在 purgatoryRun 内）
      if (id === "assassin" && !(sceneIs("gong") && gongRooms.length > 0)) continue;
      if (id === "storm" && (playStyle === "siege" ? siegeDeepestZone < P.stormFromZone : w < P.stormFromWave)) continue;
      if (id === "phantom" && !(playStyle === "night" && w >= P.phantomFromWave)) continue;
      pool.push([id, P.poolWeights[id] || 1]);
    }
    const tot = pool.reduce((s, p) => s + p[1], 0);
    let rr = Math.random() * tot;
    for (const [type, weight] of pool) { if ((rr -= weight) < 0) return type; }
    return "chaser";
  }
  const pool = [["chaser", 5]];
  if (w >= 2) pool.push(["shooter", 3]);
  if (w >= CONFIG.dasher.unlockWave) pool.push(["dasher", 2]);
  // 风暴战士：经典玩法 18 波起加入刷怪池（R117+：开发者模式不再提前波次，改用局内暗号生成）
  if (playStyle === "classic" && w >= CONFIG.storm.unlockWave) pool.push(["storm", CONFIG.storm.poolWeight]);
  // 暗夜鬼行：幻灵第 3 波起加入刷怪池（同上：开发者模式不再提前波次）
  if (playStyle === "night" && w >= CONFIG.night.phantom.unlockWave) pool.push(["phantom", CONFIG.night.phantom.poolWeight]);
  const total = pool.reduce((s, p) => s + p[1], 0);
  let r = Math.random() * total;
  for (const [type, weight] of pool) {
    if ((r -= weight) < 0) return type;
  }
  return "chaser";
}

// 波次出怪量曲线：敌人属性不成长，只有数量随波次与难度系数增长
function buildWaveQueue(w) {
  const q = [];
  // R125：炼狱暗夜鬼行第 30 波（暗魇降临）不刷怪 —— 这一波是 boss 专场
  if (purgatoryRun && inNight() && w >= CONFIG.night.anmian.bossWave) return q;
  // 总量：第 1 波固定 2~4 个，之后 = 基数3 + 波次 × growthPerWave × 难度系数（±1 随机），
  //       再整体乘 0.7x~1.3x 刷怪量浮动，有总量上限
  let total = w === 1
    ? 2 + Math.floor(Math.random() * 3) // 2~4
    : Math.min(CONFIG.wave.maxWaveEnemies, Math.round(3 + w * CONFIG.wave.growthPerWave * difficulty + rand(-1, 1)));
  total = Math.max(1, Math.round(total * rand(CONFIG.damage.varianceMin, CONFIG.damage.varianceMax)));
  // R117：炼狱不按普通规则刷巨怪/剑刃舞者/雪花精（它们只作为「迷你 boss」按固定节奏出场）
  if (purgatoryRun) {
    for (let i = 0; i < total; i++) q.push(rollEnemyType(w));
    for (let i = q.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [q[i], q[j]] = [q[j], q[i]];
    }
    return q;
  }
  // 巨怪波（第10波起）：其它怪刷新量减半，巨怪按其它怪数量的 1/10（至少 1 只）另行补充
  const isTitanWave = w >= CONFIG.titan.unlockWave;
  const others = isTitanWave ? Math.ceil(total / 2) : total;
  for (let i = 0; i < others; i++) q.push(rollEnemyType(w));
  if (isTitanWave) {
    const titans = Math.max(1, Math.round(others / CONFIG.titan.weightDiv));
    for (let i = 0; i < titans; i++) q.push("titan");
  }
  // 打乱顺序
  for (let i = q.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [q[i], q[j]] = [q[j], q[i]];
  }
  return q;
}

// 敌人工厂：按类型创建敌人实例
function createEnemy(type, x, y) {
  markEnemyGridDirty(); // 判定网格：有新敌怪入场
  switch (type) {
    case "shooter": return new Shooter(x, y);
    case "dasher": return new Dasher(x, y);
    case "titan": return new Titan(x, y);
    case "bladedancer": return new BladeDancer(x, y);
    case "snowflake": return new Snowflake(x, y);
    // R138：海岛 / 机关地宫专属迷你 boss
    case "whale": return new Whale(x, y);
    case "golem": return new Golem(x, y);
    case "storm": return new StormWarrior(x, y);
    case "phantom": return new Phantom(x, y);
    case "piranha": return new Piranha(x, y);
    case "assassin": return new Assassin(x, y);
    default: return new Chaser(x, y);
  }
}

// 炼狱：场上是否还有活着的迷你 boss
// 它活着的时候「暂停刷怪 + 暂停波次推进」——否则小怪会跟迷你 boss 一起糊上来，还可能在打着 boss 时被强行翻波
function purgMiniBossAlive() {
  for (const e of enemies) if (!e.dead && e.purgMiniBoss) return true;
  return false;
}

// R143：所向披靡「秒杀接触」的免疫名单 —— 迷你 boss（地宫巨石 / 大肥鲸）与终极 boss 暗魇只能吃正常伤害
// 判据全部用现成的标记：purgMiniBoss / miniBossType（炼狱迷你 boss）、type 或实例（暗魇本体 = darkVortex）
function rampageImmune(e) {
  if (!e) return true;
  if (e.purgMiniBoss || e.miniBossType) return true;                        // 炼狱迷你 boss
  if (e === darkVortex || e.type === "anmian" || e.type === "vortex") return true; // 终极 boss 暗魇（非 Enemy 子类，防御性判据）
  return false;
}

// 剑刃舞者：22 波起参与小怪替换（开发者模式不受波次限制）；概率每波 +0.5%
function bladeDancerActive() { return wave >= CONFIG.bladeDancer.unlockWave; }
function bladeDancerChance() {
  const B = CONFIG.bladeDancer;
  if (!bladeDancerActive()) return 0;
  return B.chance + Math.max(0, wave - B.unlockWave) * B.chanceGrowth;
}
// 雪花精：道具玩法 18 波起替换剑刃舞者（开发者模式无视波次），概率公式与剑刃舞者同一套
// 冰雪天场景：任何玩法都从「场景指定的波次」（13）起加入怪物池
function snowflakeWaveMin() {
  return sceneIs("snow") ? Math.min(CONFIG.snowflake.unlockWave, CONFIG.scene.snow.snowflakeWave) : CONFIG.snowflake.unlockWave;
}
function snowflakeActive() { return wave >= snowflakeWaveMin(); }
function snowflakeChance() {
  const B = CONFIG.snowflake;
  if (!snowflakeActive()) return 0;
  return B.chance + Math.max(0, wave - snowflakeWaveMin()) * B.chanceGrowth;
}

// 敌怪生成点：以玩家为中心的圆环上随机取点（默认 1200~1500px），并保证落在屏幕可视区之外。
// ★ 不做战场边界钳制：允许刷在战场外（怪物自行走进来）。
//   旧写法把生成点 clamp 回战场内，玩家贴边时整个圆环几乎都在场外 → 全被钳到身边「怼脸刷新」。
function edgeSpawnPoint() {
  const minViewDist = Math.hypot(W, H) / (2 * viewZoom) + 60; // 可视区半对角线（按视野缩放换算）+ 缓冲：确保刷新点在可视区外
  const d = Math.max(rand(CONFIG.wave.spawnMinDist, CONFIG.wave.spawnMaxDist), minViewDist);
  const a = rand(0, TAU);
  return { x: player.x + Math.cos(a) * d, y: player.y + Math.sin(a) * d };
}

function startWave(w) {
  wave = w;
  // 敌怪每波成长：血量/飞驰怪移速全额复利；伤害增幅减半
  const growth = CONFIG.wave.enemyGrowthPerWave;
  waveScale = Math.pow(1 + growth, w - 1);
  waveDmgScale = Math.pow(1 + growth / 2, w - 1);
  spawnQueue = buildWaveQueue(w);
  spawnTimer = 0;
  interWaveTimer = 0;
  // R117：炼狱「经过波数」= 最终波 - 起始波（结算按此口径；局内仍显示当前波数）
  if (playStyle !== "siege") purgatoryWavesPassed = Math.max(0, w - purgatoryStartWave);
  // 道具 / 暗夜鬼行：每波怪物刷新前，先在场上随机刷新道具
  if (playStyle === "item" || playStyle === "night") spawnFieldItems();
}

/* ============================================================
 * R117 炼狱迷你 boss：非攻城玩法每 5 波刷新一只（第 5 波不刷，从第 10 波开始）
 *  · 类型在 titan / bladedancer / snowflake 中随机；本局第 1 只不能是雪花精
 *  · 迷你 boss 血量不参与 8 倍血量倍率（配置里已按放大后的数值给出）
 * ============================================================ */
function miniBossTypes() { return CONFIG.purgatory.miniBoss.types; }
// 迷你 boss 中文名（血条标题）：配置缺项时退回类型 id，避免标题空白
function miniBossName(type) {
  const n = CONFIG.purgatory.miniBoss.names;
  return (n && n[type]) || type;
}

/* —— 屏幕上方的迷你 boss 血条（R119）——
 * 场上存在迷你 boss 时，屏幕正上方显示一条：上方 boss 名 + 长条圆头血条（条内写「当前/总」）。
 * 场上同时只有一只（刷怪被冻结），多只时取第一只活着的。 */
function activeMiniBoss() {
  for (const e of enemies) {
    if (e && e.purgMiniBoss && !e.dead && e.hp > 0) return e;
  }
  return null;
}
function miniBossBarGeom() {
  const B = CONFIG.purgatory.miniBoss.hpBar;
  return { cx: W / 2, x0: W / 2 - B.w / 2, y0: B.top, w: B.w, h: B.h, r: Math.min(B.r, B.h / 2) };
}
function drawMiniBossHpBar() {
  if (!purgatoryRun) return;
  if (!(state === STATE.PLAYING || state === STATE.PAUSED || state === STATE.LEVELUP)) return;
  const boss = activeMiniBoss();
  if (!boss) return;
  const B = CONFIG.purgatory.miniBoss.hpBar, g = miniBossBarGeom();
  const frac = clamp(boss.hp / Math.max(1, boss.maxHp), 0, 1);
  const cx = g.cx;
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // ① 上方：boss 名
  ctx.font = "bold " + B.nameSize + "px 'Microsoft YaHei', sans-serif";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(0,0,0,0.85)";
  ctx.strokeText(miniBossName(boss.miniBossType), cx, g.y0 - B.nameGap - B.nameSize / 2);
  ctx.fillStyle = "#FFE26B";
  ctx.fillText(miniBossName(boss.miniBossType), cx, g.y0 - B.nameGap - B.nameSize / 2);
  // ② 底槽（圆头长条）
  ctx.fillStyle = B.bgColor;
  ctx.beginPath();
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, g.r);
  ctx.fill();
  // ③ 血量填充：左端保持圆头，右端随血量收窄（裁剪到底槽内）
  ctx.save();
  ctx.beginPath();
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, g.r);
  ctx.clip();
  if (frac > 0) {
    ctx.fillStyle = hpFracColor(frac);
    ctx.fillRect(g.x0, g.y0, g.w * frac, g.h);
  }
  ctx.restore();
  // ④ 描边
  ctx.strokeStyle = B.edgeColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, g.r);
  ctx.stroke();
  // ⑤ 条内：当前血量 / 总血量（黑描边压在血条上也读得清）
  const hpTxt = Math.max(0, Math.ceil(boss.hp)) + " / " + boss.maxHp;
  ctx.font = "bold " + B.hpSize + "px Consolas, 'Microsoft YaHei', monospace";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(0,0,0,0.85)";
  ctx.strokeText(hpTxt, cx, g.y0 + g.h / 2 + 1);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(hpTxt, cx, g.y0 + g.h / 2 + 1);
  ctx.restore();
}
// —— R125：暗魇登场前的预警红字（屏幕上方持续闪烁）——
function drawAnmianWarn() {
  if (!purgatoryRun || !inNight()) return;
  if (!(state === STATE.PLAYING || state === STATE.PAUSED || state === STATE.LEVELUP)) return;
  if (!darkVortex || darkVortex.phase !== "vortex") return;   // 登场后不再提示
  const WN = CONFIG.night.anmian.warn;
  const left = CONFIG.night.anmian.bossWave - wave;
  if (left <= 0) return;
  const blink = 0.35 + 0.65 * Math.abs(Math.sin(globalTime * WN.flashSpeed * 0.5));
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.globalAlpha = blink;
  ctx.font = "bold " + WN.size + "px 'Microsoft YaHei', sans-serif";
  ctx.lineWidth = 5;
  ctx.strokeStyle = "rgba(0,0,0,0.9)";
  const txt = WN.text + left + " 波";
  ctx.strokeText(txt, W / 2, WN.y);
  ctx.fillStyle = WN.color;
  ctx.shadowColor = "#FF2A3C";
  ctx.shadowBlur = 18;
  ctx.fillText(txt, W / 2, WN.y);
  ctx.restore();
}
// —— R126：登场标题「究级存在 暗魇」——从右侧飞入 → 场上停留 2 秒 → 左侧飞出（屏幕层）——
function drawAnmianIntroTitle() {
  const v = darkVortex;
  if (!v || v.phase !== "intro" || v.introStep !== 5) return;
  const T = CONFIG.night.anmian.title;
  const t = v.titleT || 0;
  const fly = Math.max(0.001, T.flyTime);
  // 横向位移：从屏幕右侧外飞入（停在正中）→ 停留 → 向左侧飞出一屏（位移为负 = 向左）
  const span = W / 2 + 260;
  let dx;
  if (t < fly) {
    const e = 1 - Math.pow(1 - t / fly, 2.2);        // 缓出：右屏外 → 正中
    dx = (1 - e) * span;
  } else if (t < fly + T.holdTime) dx = 0;
  else dx = -Math.pow(clamp((t - fly - T.holdTime) / fly, 0, 1), 1.6) * span;   // 正中 → 左屏外
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold " + T.size + "px 'Microsoft YaHei', sans-serif";
  ctx.lineWidth = 7;
  ctx.strokeStyle = "rgba(0,0,0,0.9)";
  ctx.strokeText(T.text, W / 2 + dx, H * 0.36);
  ctx.shadowColor = "#FF2A3C";
  ctx.shadowBlur = 24;
  ctx.fillStyle = T.color;
  ctx.fillText(T.text, W / 2 + dx, H * 0.36);
  ctx.restore();
}
// —— R127：尾杀终灭暗影射线最后 2 秒「整屏泛白」（屏幕层，压在所有 HUD 之上）——
function drawAnmianWhiteout() {
  const v = darkVortex;
  if (!v || !v.finisher || v.finisher.phase !== "fire") return;
  if (!(state === STATE.PLAYING || state === STATE.PAUSED || state === STATE.LEVELUP)) return;
  const F = CONFIG.night.anmian.finisher;
  const left = F.rayLife - v.finisher.t;
  if (left > F.whiteout) return;
  const k = clamp(1 - left / Math.max(0.001, F.whiteout), 0, 1);
  ctx.save();
  ctx.globalAlpha = Math.pow(k, 1.6) * 0.92;
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
// —— R125：暗魇的血条（屏幕正上方，全程暗红色；登场时从 0 充到满）——
function drawAnmianHpBar() {
  const v = darkVortex;
  if (!v || !v.barOn) return;
  if (!(state === STATE.PLAYING || state === STATE.PAUSED || state === STATE.LEVELUP)) return;
  const B = CONFIG.night.anmian.hpBar;
  const g = { cx: W / 2, x0: W / 2 - B.w / 2, y0: B.top, w: B.w, h: B.h, r: Math.min(B.r, B.h / 2) };
  const frac = v.phase === "boss" ? clamp(v.hp / Math.max(1, v.maxHp), 0, 1) : clamp(v.hpFillK, 0, 1);
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // ① 名字
  ctx.font = "bold " + B.nameSize + "px 'Microsoft YaHei', sans-serif";
  ctx.lineWidth = 5;
  ctx.strokeStyle = "rgba(0,0,0,0.9)";
  ctx.strokeText("暗魇", g.cx, g.y0 - B.nameGap - B.nameSize / 2);
  ctx.fillStyle = "#FF5A6A";
  ctx.shadowColor = "#FF2A3C";
  ctx.shadowBlur = 14;
  ctx.fillText("暗魇", g.cx, g.y0 - B.nameGap - B.nameSize / 2);
  ctx.shadowBlur = 0;
  // ② 底槽
  ctx.fillStyle = B.bg;
  ctx.beginPath();
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, g.r);
  ctx.fill();
  // ③ 血量填充（暗红渐变；左端圆头、右端随血量收窄）
  ctx.save();
  ctx.beginPath();
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, g.r);
  ctx.clip();
  if (frac > 0) {
    const fg = ctx.createLinearGradient(0, g.y0, 0, g.y0 + g.h);
    fg.addColorStop(0, B.fillTop);
    fg.addColorStop(1, B.fill);
    ctx.fillStyle = fg;
    ctx.fillRect(g.x0, g.y0, g.w * frac, g.h);
    // 顶部高光（一条细亮线，让暗红也有体积感）
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = "#FF8A96";
    ctx.fillRect(g.x0, g.y0 + 1, g.w * frac, 2);
    ctx.globalAlpha = 1;
  }
  // ④ 充满时的呼吸微光（只在登场动画里出现）
  if (v.phase !== "boss") {
    ctx.globalAlpha = 0.15 + 0.15 * Math.sin(globalTime * 8);
    ctx.fillStyle = "#FF2A3C";
    ctx.fillRect(g.x0, g.y0, g.w, g.h);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // ⑤ 描边
  ctx.strokeStyle = B.edge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, g.r);
  ctx.stroke();
  // ⑥ 条内血量（登场充能期按充能进度显示，boss 战按真实血量）
  const shown = v.phase === "boss" ? v.hp : v.maxHp * frac;
  const txt = Math.max(0, Math.ceil(shown)) + " / " + v.maxHp;
  ctx.font = "bold " + B.hpSize + "px Consolas, 'Microsoft YaHei', monospace";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(0,0,0,0.9)";
  ctx.strokeText(txt, g.cx, g.y0 + g.h / 2 + 1);
  ctx.fillStyle = B.text;
  ctx.fillText(txt, g.cx, g.y0 + g.h / 2 + 1);
  ctx.restore();
}

// R138：当前场景的迷你 boss 池 —— any（巨怪/剑刃舞者）+ 场景专属（冰雪天雪花精 / 海岛大肥鲸 / 机关地宫地宫巨石）
function miniBossPoolForScene() {
  const P = CONFIG.purgatory.miniBoss;
  const S = P.sceneTypes || {};
  const sc = sceneId || "default";
  const list = [].concat(S.any || [], S[sc] || []);
  return list.length ? list : miniBossTypes().slice();
}
function pickMiniBossType() {
  const P = CONFIG.purgatory.miniBoss;
  // R145：按场景权重抽取（sceneWeights；没配权重的场景回落均匀随机）
  // R146：移除「本局第 1 只不刷雪花精」的规则 —— 首只也按权重正常抽取
  const Wt = P.sceneWeights || {};
  let entries = null;
  const table = Wt[sceneId || "default"];
  if (table && typeof table === "object") {
    entries = Object.keys(table).map(t => [t, table[t]]).filter(e => e[1] > 0);
  }
  if (!entries || !entries.length) {
    const list = miniBossPoolForScene();
    return list[Math.floor(Math.random() * list.length)] || "titan";
  }
  let total = 0;
  for (const e of entries) total += e[1];
  let r = Math.random() * total;
  for (const e of entries) { r -= e[1]; if (r <= 0) return e[0]; }
  return entries[entries.length - 1][0];
}
// 在某波开始时判定是否刷迷你 boss（波数为 waveInterval 的倍数；skipWaves 里的波次跳过）
// R121：非攻城玩法只在 5 的倍数波刷迷你 boss，且第 5 波不刷（波次太早，先让玩家成型）；
//       其余波次只刷该玩法 / 场景能刷的小怪（刷怪池见 rollEnemyType 的炼狱分支）。
function maybeSpawnMiniBoss(w) {
  const P = CONFIG.purgatory.miniBoss;
  if (!purgatoryRun || playStyle === "siege") return;
  // R125：暗魇降临的波次起不再刷迷你 boss（boss 专场）
  if (inNight() && w >= CONFIG.night.anmian.bossWave) return;
  if (w <= 0 || w % P.waveInterval !== 0) return;
  if (Array.isArray(P.skipWaves) && P.skipWaves.indexOf(w) >= 0) return;
  const type = pickMiniBossType();
  miniBossKills++;
  const sp = edgeSpawnPoint();
  const e = createEnemy(type, sp.x, sp.y);
  e.purgMiniBoss = true;      // 标记为迷你 boss（不参与普通小怪的额外倍率 / 掉落走普通路径）
  e.miniBossType = type;
  enemies.push(e);            // 注意：createEnemy 只返回不入队，必须手动 push
  markEnemyGridDirty();
}

// 检测并刷新当前波应出现的迷你 boss（由 updatePlaying 每帧调用，波数变化后才真正触发一次）
let lastMiniBossWave = -1;
function updateMiniBossSpawn() {
  if (!purgatoryRun || playStyle === "siege") return;
  if (wave === lastMiniBossWave) return;
  lastMiniBossWave = wave;
  maybeSpawnMiniBoss(wave);
}

/* —— 攻城炼狱：在指定敌区生成一只迷你 boss ——
 * R121 修复：迷你 boss 之前走的是「裸 createEnemy」，完全没吃敌区加成（血量 / 伤害都按 1 倍）。
 *   现在与小怪同一条链路：
 *   · 血量 → 构造期临时全局 siegeHpScale（各迷你 boss 构造器都会乘它）
 *   · 伤害 → 写进 e.siegeDmg（接触 / 弹幕 / 刀片 / 半圈切割全部读它）
 *   · 经验 → e.killXpRatio 跟区域走
 *   zoneIdx 由调用方给出（墙 = 墙所在敌区；资源包 = 资源包所在敌区）。 */
function spawnSiegeMiniBoss(zoneIdx, x, y, wall) {
  const z = siegeZoneCfg(zoneIdx);
  const cm = siegeCrystalMult();
  const type = pickMiniBossType();
  miniBossKills++;
  siegeHpScale = z.hpMult * cm;   // 构造器读取
  const e = createEnemy(type, x, y);
  siegeHpScale = 1;
  e.siegeDmg = z.dmgMult * cm;    // 运行期伤害倍率
  e.killXpRatio = z.killXpRatio;
  e.purgMiniBoss = true;
  e.miniBossType = type;
  e.purgZone = zoneIdx;      // R123：所属敌区（玩家离开该区 → 迷你 boss 直接消失）
  if (wall) {
    e.purgWall = wall;         // 击败后释放这堵墙的锁血
    wall.purgMiniBoss = true;
    wall.purgLocked = true;
    miniBossLockWall = wall;
  }
  enemies.push(e);           // createEnemy 只返回不入队
  markEnemyGridDirty();
  return e;
}

/* —— 攻城炼狱：墙体血量降到 10% → 锁血并刷一只迷你 boss，击败后解除锁血 ——
 * 锁血期间墙体不再掉血；同一时间只允许一堵墙处于锁血（迷你 boss 逐个解决）。 */
function spawnSiegeWallMiniBoss(wall) {
  if (wall.purgLockDone || miniBossLockWall) { wall.purgLocked = false; return; }
  // 墙所在敌区 → 该区域的加成（迷你 boss 与小怪同源）
  const zi = siegeZoneIndexAt(wall.x);
  const boss = spawnSiegeMiniBoss(zi,
    wall.x + rand(-160, 160),
    wall.y == null ? player.y + rand(-260, 260) : wall.y,
    wall);
  // R123：撤离判定的「对应区域」= 能打到这堵墙的那一区（墙索引 + 1，与 siegeCanDamage 同口径）。
  //       ⚠ 墙的 x 落在「墙右侧那一区的起点」，直接 siegeZoneIndexAt(wall.x) 会得到右侧区号，
  //       而玩家实际站在墙左侧那一区 → 用错区号会让迷你 boss 一出生就被判定为「玩家已离区」
  const wi = siegeWalls.indexOf(wall);
  if (boss && wi >= 0) boss.purgZone = wi + 1;
  addShake(8, 0.4);
  return boss;
}
// 迷你 boss 被击败：解除墙体锁血（后续可继续把墙打掉）
function releaseWallLock(e) {
  const wall = e && e.purgWall;
  if (!wall) return;
  if (miniBossLockWall === wall) miniBossLockWall = null;
  wall.purgLocked = false;
  wall.purgMiniBoss = false;
  wall.purgLockDone = true;  // 同一堵墙只锁一次血
  e.purgWall = null;
}

// 道具玩法：每波刷新前在场上随机放置道具（远离玩家，场上总量受限）
// 武器专属道具按开局选择的武器门控（强化子弹→粒子枪 / 三棱镜→激光炮 / 剑气→能量剑 / …）
// 武器专属道具由 WEAPONS[].items 推导，新增武器会自动接入门控
// 武器强化道具与新道具（所向披靡/忍术秘籍）第 7 波起才入池（开发者模式不受波次限制）
function itemPoolKinds() {
  const C = CONFIG.items;
  const advanced = DEV.on || wave >= C.weaponItemWave;
  const owner = {}; // 道具 kind → 所需武器 id
  for (const w of WEAPONS) for (const k of w.items) owner[k] = w.id;
  const advancedPerm = Object.keys(owner).concat(["ninja"]); // 永久池中的 7 波后道具
  const perm = Object.keys(C.permanent).filter(k =>
    (!owner[k] || owner[k] === itemWeapon) &&
    (advanced || !advancedPerm.includes(k)));
  const cons = Object.keys(C.consumable).filter(k =>
    (advanced || k !== "rampage") &&
    (k !== "torch" || playStyle === "night") &&                     // 手电筒：暗夜鬼行专属
    (k !== "dive" || (sceneIs("island") && inItemLike())));         // 潜水装置：海岛场景 + 道具/暗夜鬼行专属
  return perm.concat(cons);
}
function spawnFieldItems() {
  const C = CONFIG.items;
  // R131：炼狱模式下的暗夜鬼行 —— 第 30 波不刷道具，其它波照常
  if (purgatoryRun && playStyle === "night" && wave === CONFIG.night.anmian.bossWave) return;
  // 波次成长：每过 spawnBonusEveryWaves 波，单波刷新量 +1，最多累加 spawnBonusMax 次
  const bonus = Math.min(C.spawnBonusMax, Math.floor(wave / C.spawnBonusEveryWaves));
  const extra = playStyle === "night" ? CONFIG.night.extraItemSpawns : 0; // 暗夜鬼行：刷新量 +2
  const n = Math.min(C.maxOnField - fieldItems.length,
    C.spawnMin + extra + bonus + Math.floor(Math.random() * (C.spawnMax - C.spawnMin + 1)));
  const kinds = itemPoolKinds();
  const A = CONFIG.arena;
  for (let i = 0; i < n; i++) {
    let x = 0, y = 0, ok = false;
    // 拒绝采样：刷新点必须落在以玩家为心的 minPlayerDist ~ maxPlayerDist 圆环带内
    // （太近会贴脸捡、太远够不着；暗夜鬼行 9000² 战场尤其需要上限）
    for (let t = 0; t < 60 && !ok; t++) {
      const a = rand(0, TAU), d = rand(C.minPlayerDist, C.maxPlayerDist);
      x = clamp(player.x + Math.cos(a) * d, 60, A.width - 60);  // 采样到战场外则贴回边界
      y = clamp(player.y + Math.sin(a) * d, 60, A.height - 60);
      const pd = dist(x, y, player.x, player.y);                // 贴边可能缩短距离，再验一次
      // 场景过滤：机关地宫里道具不能落在房间 / 走廊之外（玩家到不了的地方）
      if (pd >= C.minPlayerDist && pd <= C.maxPlayerDist && sceneAllowsSpawn(x, y)) ok = true;
    }
    if (!ok) continue; // 找不到合规位置则放弃该道具
    fieldItems.push(new FieldItem(kinds[Math.floor(Math.random() * kinds.length)], x, y));
  }
}

// 永久增益道具：捡到即本局生效
function applyPermanentItem(kind) {
  const C = CONFIG.items;
  if (kind === "crystal") {
    player.mods.maxHpBonus += 10;
    player.hp = Math.min(player.maxHpTotal, player.hp + 10); // 上限提升同时回复等量生命
  } else if (kind === "swift") {
    player.mods.moveSpeedMult *= 1.05;
  } else if (kind === "guard") {
    player.mods.armor += 2;
  } else if (kind === "vital") {
    player.mods.regenRate += 0.5;
  } else if (kind === "titan") {
    // 泰坦之拳：击退力倍率 = multBase-(multBase-当前)×multDecay（与「力量十足」相同，收益递减）
    player.mods.knockbackMult = CONFIG.knockback.multBase -
      (CONFIG.knockback.multBase - player.mods.knockbackMult) * CONFIG.knockback.multDecay;
  } else if (kind === "bullet") {
    player.mods.particleDmgBonus += C.enhancedBullet.dmg;
  } else if (kind === "prism") {
    if (!player.mods.prismActive) { player.mods.prismActive = true; player.mods.prismSideDmg = C.prism.sideDmg; }
    else player.mods.prismSideDmg += C.prism.sideStep;
    player.mods.laserDmgBonus += C.prism.mainStep;
  } else if (kind === "sword") {
    if (!player.mods.swordWaveActive) { player.mods.swordWaveActive = true; player.mods.swordWavePct = C.swordWave.dmgRatio; }
    else {
      player.mods.swordWavePct += C.swordWave.dmgStep;
      player.mods.swordBodyBonus += C.swordWave.dmgStep;
    }
  } else if (kind === "ninja") {
    // 忍术秘籍：冲刺冷却 -0.2s，下限 0.5s
    player.dashCdMax = Math.max(C.ninja.cdMin, player.dashCdMax - C.ninja.cdReduction);
  } else if (kind === "volt") {    // 百万伏特：雷霆万钧伤害 +6
    player.mods.thunderDmgBonus += C.volt.dmg;
  } else if (kind === "scytheDance") {
    // 耍刀诀：猎命镰刀的挥舞间隔降低 15%（重复拾取继续乘 1/0.85 → 间隔再 ×0.85）
    player.mods.scytheRateMult *= C.scytheDance.rateMult;
  } else if (kind === "vortexAmp") {
    // 漩涡强化剂：黑漩的漩涡伤害 +3
    player.mods.vortexDmgBonus += C.vortexAmp.dmg;
  } else if (kind === "spearOverflow") {
    // 至尊能量溢出：首次拾取开启「爆炸时朝两侧射出垂直激光」；重复拾取本体 / 爆炸 / 激光伤害各 +4
    if (player.mods.spearOverflow) player.mods.spearDmgBonus += C.spearOverflow.dmgStep;
    else player.mods.spearOverflow = true;
  } else if (kind === "pierce") {
    // 穿身：子弹最大穿透敌怪数 +1（粒子枪与霰弹枪共用），霰弹枪伤害 +1
    player.mods.bulletPierce += C.pierce.count;
    player.mods.shotgunDmgBonus += C.pierce.dmg;
  } else if (kind === "absoluteZero") {
    // 「绝对零度」：冰雾伤害 +15%、冻伤 buff 伤害 +15%（重复拾取继续乘算）
    player.mods.frostMistDmgMult *= 1 + C.absoluteZero.mistDmg;
    player.mods.frostbiteDmgMult *= 1 + C.absoluteZero.debuffDmg;
  } else if (kind === "scroll") {
    // 战术卷轴：永久提升输出伤害（对所有玩家伤害来源生效）
    player.mods.outgoingDamageMult *= 1 + C.scroll.dmgMult;
  } else if (kind === "shenWhale") {
    // R147「神鲸」：小肥鲸冲撞伤害 +10%（重复拾取乘算）
    player.mods.riceWhaleDmgMult *= 1 + C.shenWhale.dmg;
  }
}

// 使用背包中的消耗类道具（道具玩法：1/2/3 键对应背包槽位）
function useInventorySlot(i) {
  const kind = invOrder[i];
  if (!kind || !inventory[kind]) return;
  const U = CONFIG.items;
  if (kind === "potion") {
    player.hp = Math.min(player.maxHpTotal, player.hp + U.potionHeal);
    damageTexts.push(new DamageText(player.x, player.y - 34, "+" + U.potionHeal, "#7FE77F"));
  } else if (kind === "bomb") {
    const d = aimDir();
    playerBullets.push(new BombBullet(
      player.x + d.x * (CONFIG.player.radius + 6),
      player.y + d.y * (CONFIG.player.radius + 6), d.x, d.y));
  } else if (kind === "paralyze") {
    shockFields.push({ x: player.x, y: player.y, r: U.paralyze.radius, life: U.paralyze.duration });
  } else if (kind === "ironskin") {
    ironSkinTimer = U.ironskin.duration;
  } else if (kind === "magnet") {
    magnetTimer = U.magnet.duration; // 超级磁铁：5s 内场上道具与货币被吸向玩家
  } else if (kind === "rampage") {
    rampageTimer = U.rampage.duration; // 所向披靡：3s 恒速冲向光标 + 免伤 + 秒杀接触
  } else if (kind === "torch") {
    torchTimer = CONFIG.night.torch.duration; // 手电筒（暗夜鬼行）：照亮鼠标方向 2 分钟
  } else if (kind === "dive") {
    mermanTimer = U.merman.duration; // 潜水装置：获得「鱼人」buff，期间可水下呼吸（海岛场景）
  }
  sfxPickup(); // 使用提示音（复用拾取音色）
  if (--inventory[kind] <= 0) { // 用尽后该槽位腾出
    delete inventory[kind];
    invOrder.splice(i, 1);
  }
}

// 完整重置所有状态（mode: "survival" | "boss"；bossId: "eye" | "worm"；style: "classic" | "item"，仅生存模式有意义）
function resetGame(mode = "survival", bossId = "eye", style = "classic", training = false) {
  // R134：本局场景必须由「本局玩法」决定，不能沿用上一局残留的 sceneId ——
  //   否则在经典里选过海岛，接着开攻城 / 暗夜会被上一局的水淹掉（漏出来的水、氧气、机关房全在）。
  //   放在函数最前面归一化：后面 setupScene / arena 尺寸 / 出生点全都读 sceneId。
  //   注意 mode !== "survival"（挑战 Boss 等）无论 style 传什么都算「无场景玩法」——
  //   它们的 style 只是个默认占位 "classic"，不能因此继承经典玩法选的海岛。
  sceneId = sceneOwnSceneId(mode === "survival" ? style : "");
  gameMode = mode;
  // R120：trainingMode 在第 5 行就被清成 false，所以后面「起始波」判定读不到它 →
  //       由调用方通过 training 入参显式告知「这次重置是给训练场/测试场用的」。
  trainingMode = false;  // 任何正式开局都会清掉训练场标记（训练场在 resetGame 之后单独置位）
  testRangeOn = false;   // 测试场标记同理（靶子在 startTestRange 之后单独生成）
  trainingTarget = null;
  testSliderDrag = null;
  bossType = bossId;
  playStyle = mode === "survival" ? style : "classic";
  // R131：暗夜鬼行不再提供场景选择 → 一律用默认地图（防止沿用上一局选过的场景）
  // R134：归一化已提前到函数开头（sceneOwnSceneId），这里不再重复处理
  // R117：本局是否按炼狱规则进行（开局时锁存，局中不再变；攻城同样生效）
  purgatoryRun = mode === "survival" && purgatoryOn && purgatoryUnlocked();
  if (playStyle === "siege") purgatoryStartWave = 1; // 攻城无起始波概念
  syncHighScore(); // 最高分按玩法分开：把 highScore 切到本局对应的榜单
  achRun = { tookDamage: false }; // 成就：新一局重新统计「是否受伤」（无伤击败 Boss 判定）
  achFlushTimer = 5;              // 成就数据定期落盘计时
  // 战场尺寸：攻城玩法为横 8000 × 纵 1800 的长条战场，其余玩法恢复常规尺寸（含装饰圆数量重建）
  if (playStyle === "siege") {
    CONFIG.arena.width = CONFIG.siege.arena.width;
    CONFIG.arena.height = CONFIG.siege.arena.height;
  } else if (playStyle === "night") {
    // 暗夜鬼行：超大战场 9000 × 9000
    CONFIG.arena.width = CONFIG.night.arena.width;
    CONFIG.arena.height = CONFIG.night.arena.height;
  } else {
    CONFIG.arena.width = DEFAULT_ARENA.width;
    CONFIG.arena.height = DEFAULT_ARENA.height;
  }
  rebuildArenaDots();
  setupScene();        // 场景：重建结冰湖泊 / 机关地宫房间与机关（战场尺寸切换后再建）
  markEnemyGridDirty(); // 判定网格：战场尺寸可能已切换，且敌怪全部清空
  player = new Player();
  // 机关地宫：把玩家挪到出生房间正中心（否则会出生在房间 / 走廊之外）
  // 攻城玩法的出生点由 Player 构造器按安全区自行定位，不要覆盖
  if (sceneIs("gong") && playStyle !== "siege") {
    const spPos = sceneSpawnPos();
    player.x = spPos.x;
    player.y = spPos.y;
  }
  player.weapon = defaultWeaponId(); // 默认武器 = 装备栏第 1 件（道具玩法随后按开局选择覆写）
  playerBullets = [];
  enemyBullets = [];
  enemies = [];
  particles = [];
  rings = [];
  swings = [];
  beams = [];
  damageTexts = [];
  skinFx = [];         // 皮肤受击特效清空
  stormStrikes = [];   // 风暴战士待落雷清空
  lightningBolts = []; // 活动中的闪电清空
  whaleFishes = [];    // R138：大肥鲸的鱼群弹清空
  whaleFx = [];        // R138：大肥鲸的椭圆冲击波特效清空
  whaleTrail = [];     // R140：鲸冲拖尾残影清空
  // 装备系统：武器弹体 / 挂件随从清空
  playerThunders = [];
  scytheBlades = [];
  miniVortex = null;   // 黑漩：迷你漩涡清空
  camFx = null;        // 幻影护符：镜头平滑过渡清空
  cineCam = null;      // R125：剧情镜头（暗魇登场）清空
  voidBolts = [];      // R125：暗魇招式① 虚空弹清空
  devourRocks = [];    // R125：暗魇招式② 红色石头清空
  anmianRays = [];     // R125：暗魇招式③ 暗影射线清空（R127 尾杀终灭射线同容器）
  spears = [];         // 至尊征戮之矛：毁世长矛清空
  bladeThrows = [];    // 局外等级：能量剑扔出的剑清空
  superLasers = [];    // 局外等级：巨型超量激光清空
  thunderOrbs = [];    // 局外等级：闪烁电球清空
  vortexBolts = [];    // 局外等级：追踪暗影弹清空
  gongBrickOrbs = [];  // R142「地宫之砖」：环绕火珠清空（updatePlaying 惰性重建）
  gongVenoms = [];     // R142「地宫之砖」：复仇毒炮清空
  gongTurret = null;   // R142「地宫之砖」：迷你激光机关清空（updatePlaying 惰性重建）
  riceShots = [];      // R147「白饭发射器」：饭粒清空
  riceWhales = [];     // R147「白饭发射器」：随身小肥鲸清空（updatePlaying 惰性重建）
  spearBooms = [];     // 至尊征戮之矛：沿途爆炸冲击环清空
  frostBursts = [];
  blastRings = [];     // 幻灵自爆冲击环清空
  // 道具玩法状态清空
  fieldItems = [];
  // 货币：场上掉落物与右下角货币条清空（钱包余额跨局保留，属局外资产）
  currencyDrops = [];
  walletHudT = 0;
  walletHudRows = [];
  inventory = {};
  invOrder = [];
  shockFields = [];
  ironSkinTimer = 0;
  magnetTimer = 0;
  rampageTimer = 0;
  poisonTimer = 0;   // buff：中毒
  chillTimer = 0;    // buff：冷冻
  chargedTimer = 0;  // buff：带电
  burnTimer = 0;     // buff：燃烧
  breathTimer = 0;   // 海岛：水中连续停留计时
  suffocating = false;
  mermanTimer = 0;   // 海岛：「鱼人」buff（潜水装置）
  invFullMsgCd = 0;
  swordWaves = [];
  frostMists = [];          // R122 凛冽：冰雾
  frostWaves = [];          // R122 凛冽：寒霜波
  score = 0;
  kills = 0;
  playTime = 0;
  shakeStrength = 0;
  shakeTime = 0;
  boss = null;
  outroTimer = 0;       // 收尾计时归零
  playerDead = false;   // 玩家复活
  // 结算页奖励状态归零（R115）
  settleGold = 0; settleGoldShown = 0; settleGoldT = 0; settleGoldDone = false; settleSparks.length = 0;
  settlePurgCrystal = 0; // R117：上局的炼狱结算红晶标不残留到新局
  waveScale = 1;  // 挑战模式无波次成长；生存模式由 startWave 重算
  waveDmgScale = 1;
  dmgLog = [];
  dps = 0;
  level = 0;
  xp = 0;
  xpTimer = 0;
  pendingLevelUps = 0;
  rewardChoices = [];
  rewardPicked = {};      // 本局各奖励已选次数（新局清零）
  rewardDisliked = {};    // 本局「不感兴趣」标记（新局清零）
  if (playStyle === "siege") {
    // 攻城玩法：不刷波次（敌怪由分区逻辑生成），波次固定为 1
    wave = 1;
    spawnQueue = [];
    spawnTimer = 0;
    interWaveTimer = 0;
  } else {
    if (playStyle === "item" || playStyle === "night") player.weapon = itemWeapon; // 道具 / 暗夜：沿用开局选好的武器
    // R117：炼狱开局按「自定起始波」直接开波（局内仍正常显示当前波数）
    // R120：训练场 / 测试场一律从第 1 波、非炼狱开波（它们不是正式玩法，不能吃炼狱的起始波 / 波次成长）
    startWave(purgatoryRun && !training ? Math.max(1, purgatoryStartWave) : 1);
  }
  // R117：炼狱本局状态（非攻城才可能 >1；攻城恒从 1 开始）
  purgatoryWavesPassed = 0;
  miniBossKills = 0;
  miniBossLockWall = null;
  lastMiniBossWave = -1;  // R117：迷你 boss 波次去重（新局重新判定）
  // 暗夜鬼行状态清空：必须无条件执行 —— 上一局的手电筒 buff / 漩涡若只在非攻城分支清空，
  // 「暗夜鬼行打完 → 开攻城」就会把手电筒 buff、黑暗漩涡与漩涡死亡标记残留到下一局
  torchTimer = 0;
  darkVortex = null;
  vortexKillByContact = false;
  vortexDeath = null;
  vortexOutroExtra = 0;
  deathByVortex = false;
  nightHorrorTimer = rand(CONFIG.night.horrorGapMin, CONFIG.night.horrorGapMax);
  stopNightHorrorSfx();     // R132：换局/重开时掐断上一局残留的氛围音
  if (playStyle === "night") darkVortex = new DarkVortex();
  // 挂件：装备即生效（必须在 player 复位之后应用；生命上限加成后统一补满生命）
  applyGadgets();
  // 局外武器等级：在同一时机乘进 mods（数值 + 机制开关）
  applyWeaponLevels();
  initSiege(); // 攻城玩法构建墙 / 核心水晶；其余玩法清空攻城状态
  // 海岛：小岛上的晶标必须在最后投放（中段会清空 currencyDrops）
  if (sceneIs("island")) spawnIslandCrystals();
}

// —— 测试场靶子：不会死、不会移动的圆形靶子（**不是** Enemy 实体）——
// 接入方式与暗影漩涡一致：hitPoints() 提供判定点、由 rebuildEnemyGrid 单独登记进判定网格，
// 于是玩家所有武器（含范围 / 射线 / 追踪类）的命中查询都能打到它；
// 但它不在 enemies 数组里 → 不影响波次、击杀数、成就、掉落与接触伤害表。
class TrainingTarget {
  constructor(x, y) {
    const T = CONFIG.testRange;
    this.x = x; this.y = y;
    this.r = T.radiusDefault;
    this.contactDamage = T.contactDefault;
    this.trackable = true;      // 是否可被「追踪类武器」锁定（面板上的勾选项）
    this.noTrack = false;       // 追踪查询只读这个字段（= !trackable），避免每个查询点都去做取反
    this.dead = false;          // 永不死亡：武器代码多处读 e.dead，恒为 false
    this.db = Object.create(null); // 挂上的buff剩余秒数（键 = buff种类名）
    // R146：靶子现在也能受减益 → 补齐 DoT 结算需要的字段（hp 取极大值兜底：靶子永不死亡）
    this.hp = this.maxHp = 1e9;
    this.dbAcc = Object.create(null); // 每种buff的伤害累计余量（未满一次跳字时不丢小数）
    this.dbSpreadCd = 0;        // 「着火传染」节流计时
    this.frostTimer = 0;        // 「冷冻」减速镜像（靶子不移动 → 只影响外观语义，不参与任何判定）
    this.flashTimer = 0;        // 受击白闪剩余时间 (s)
    this.totalDamage = 0;       // 累计承受的总伤害
    this.firstHitAt = -1;       // 首次受击时刻（playTime；-1 = 尚未受击）
    this.recent = [];           // 最近 dpsWindow 秒内的受击记录：[{ t, d }]
  }
  // 单个圆形判定点（复用同一对象，见 Enemy.hitPoints 的说明）
  hitPoints() {
    let arr = this._hpArr;
    if (!arr) arr = this._hpArr = [{ x: 0, y: 0, r: 0 }];
    const o = arr[0];
    o.x = this.x; o.y = this.y; o.r = this.r;
    return arr;
  }
  // 承受伤害的统一入口：只记录 + 受击反馈，不扣血、不死亡、不被击退（减益走下面的 applyDebuff 单独挂）
  takeHit(damage, dirX, dirY, hit, kbForce = 0, sparkColor = null) {
    this.recordDamage(Math.max(0, damage));
    this.flashTimer = CONFIG.fx.hitFlashTime;
    const px = hit ? hit.x : this.x, py = hit ? hit.y : this.y;
    for (let i = 0; i < CONFIG.fx.hitSparkParticles; i++) {
      const a = rand(0, TAU), sp = rand(60, 180);
      particles.push(new Particle(px, py, Math.cos(a) * sp, Math.sin(a) * sp, 0.3, sparkColor || "#7FE7FF", 2));
    }
  }
  // R146：测试场靶子也能被挂上减益 —— 规则与敌怪同源（同名buff取「剩余时间较长者」而非叠加，
  // 持续时间吃「dot流」的延长加成），否则「着火 / 中毒 / 冻结」类武器在测试场里等于没有效果。
  applyDebuff(kind, dur) {
    const D = CONFIG.debuffs[kind];
    if (!D || !(dur > 0)) return;
    const t = dur * debuffDurMult();
    if (!(this.db[kind] > t)) this.db[kind] = t;
    if (kind === "freeze") this.frostTimer = this.db.freeze; // 与敌怪口径一致：冷冻镜像回写
  }
  recordDamage(d) {
    if (!(d > 0)) return;
    if (this.firstHitAt < 0) this.firstHitAt = playTime; // 自受击以来的统计从这里起算
    this.totalDamage += d;
    this.recent.push({ t: playTime, d: d });
  }
  // 丢弃超出统计窗口的受击记录
  pruneRecent() {
    const cut = playTime - CONFIG.testRange.dpsWindow;
    while (this.recent.length > 0 && this.recent[0].t < cut) this.recent.shift();
  }
  // 过去 dpsWindow 秒受到的伤害 DPS（窗口正好 1 秒 → 窗口内伤害之和即为 DPS）
  dps1s() {
    let s = 0;
    for (const h of this.recent) s += h.d;
    return s;
  }
  // 自受击以来的平均 DPS = 累计伤害 / 从首次受击到现在的时间
  dpsSinceFirstHit() {
    if (this.firstHitAt < 0) return 0;
    const el = playTime - this.firstHitAt;
    return el > 0 ? this.totalDamage / el : 0;
  }
  setRadius(r) {
    this.r = clamp(r, CONFIG.testRange.radiusMin, CONFIG.testRange.radiusMax);
    markEnemyGridDirty();      // 半径变化 = 判定范围变化 → 网格需重建
  }
  setTrackable(v) {
    this.trackable = !!v;
    this.noTrack = !this.trackable;
  }
  // 清空受击统计（面板「清空伤害」按钮）：三项数据全部归零，自受击以来的计时也重新开始
  resetDamage() {
    this.totalDamage = 0;
    this.recent.length = 0;
    this.firstHitAt = -1;
  }
  update(dt) {
    if (this.flashTimer > 0) this.flashTimer -= dt;
    // R146：buff推进复用敌怪的权威实现（DoT 跳字 / 每秒结算 / 着火传染全部同一套逻辑）；
    // 靶子不在 enemies 数组里 → 敌怪那条推进链不会跑到它，这里单独驱动。
    // 靶子 hp 取 1e9 → 永远走不到 die()，因此「不会死」的语义不变。
    const hp0 = this.hp;
    Enemy.prototype.updateDebuff.call(this, dt);
    const dot = hp0 - this.hp;                 // 本帧 DoT 造成的伤害（靶子血量只被 DoT 扣减）
    if (dot > 0) this.recordDamage(dot);       // 计入靶子面板（累计 / DPS / 均值三项一起动）
    this.pruneRecent();
  }
  // 靶子外观：三环同心圆 + 圆心点（受击时整圈白闪）
  draw() {
    const R = this.r, hot = this.flashTimer > 0;
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = "#FFB03C";
    ctx.beginPath();
    ctx.arc(this.x, this.y, R, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 3;
    ctx.strokeStyle = hot ? "#FFFFFF" : "#FFB03C";
    ctx.beginPath(); ctx.arc(this.x, this.y, R, 0, TAU); ctx.stroke();
    ctx.lineWidth = 2;
    ctx.strokeStyle = hot ? "#FFFFFF" : "rgba(255,176,60,0.7)";
    ctx.beginPath(); ctx.arc(this.x, this.y, R * 0.62, 0, TAU); ctx.stroke();
    ctx.beginPath(); ctx.arc(this.x, this.y, R * 0.3, 0, TAU); ctx.stroke();
    ctx.fillStyle = hot ? "#FFFFFF" : "#FFD9A0";
    ctx.beginPath(); ctx.arc(this.x, this.y, Math.max(2, R * 0.1), 0, TAU); ctx.fill();
    // 靶子不移动 → 画一条固定朝向的短线表示「正前方」（纯装饰，方便看清半径基准）
    ctx.restore();
  }
}
// 生成 / 复位靶子：放在距玩家一定距离的随机方向（偏向右侧，方便右侧面板排布）
function spawnTrainingTarget() {
  const T = CONFIG.testRange;
  const a = rand(-Math.PI * 0.6, Math.PI * 0.6);
  const d = rand(T.spawnDistMin, T.spawnDistMax);
  const x = clamp(player.x + Math.cos(a) * d, 80, CONFIG.arena.width - 80);
  const y = clamp(player.y + Math.sin(a) * d, 80, CONFIG.arena.height - 80);
  trainingTarget = new TrainingTarget(x, y);
  markEnemyGridDirty();
}

// —— 测试场（装备页「测试场」按钮进入）：空旷训练场 + 一个可调参数的圆形靶子 ——
// 与训练场的区别：不跑沉浸式教学（没有对话框与动作推进），改为显示靶子的伤害数据面板
function startTestRange() {
  sceneId = DEFAULT_SCENE_ID;   // 测试场固定用默认地图（靶子不会被房间 / 湖泊挡住）
  // R120 离谱 bug 修复：测试场绝不是炼狱局。
  //   before: startRun→resetGame 里 purgatoryRun = purgatoryOn && purgatoryUnlocked()，
  //           于是「首页留着炼狱开关 + 测试场 → 重来/退出再进」仍按炼狱跑（8 倍血 / 起始波 / 迷你 boss）。
  //   训练场 / 沉浸式教学同理（都走 startTraining）。
  purgatoryRun = false;
  trainingMode = true;  // 必须在 startRun 之前置位：startRun 靠它判定「跳过起始波输入框」
  startRun("survival", "eye", "classic");
  purgatoryRun = false;         // resetGame 会重新按开关赋值 → 这里再压一次
  trainingMode = true;
  testRangeOn = true;
  enemies = [];            // 清掉 resetGame 里 1 波的生成结果
  spawnQueue = [];         // 不刷怪
  interWaveTimer = 0;      // 不推进波次
  pendingLevelUps = 0;     // 不弹升级奖励
  rewardChoices = [];
  spawnTrainingTarget();
  state = STATE.PLAYING;
}

// —— 训练场（规则第 1 页「点我熟悉操作」）：一片空旷战场，仅用于熟悉键位手感 ——
// 不刷怪、没有 Boss、没有波次/经验/升级等任何机制，HUD 照常显示（波次固定为 1）
// 规则页的「沉浸式教学」入口也走这里（trainingMode 相同，靠 tutReset() 从第 1 条对话开始）
function startTraining() {
  sceneId = DEFAULT_SCENE_ID;   // 训练场固定用默认地图
  // R120：训练场 / 沉浸式教学同样不吃炼狱规则（见 startTestRange 的说明）
  purgatoryRun = false;
  trainingMode = true;  // 同上：先置位，避免 startRun 弹「起始波」输入框
  startRun("survival", "eye", "classic");
  purgatoryRun = false;
  trainingMode = true;
  testRangeOn = false;
  trainingTarget = null;
  enemies = [];            // 清掉 resetGame 里 1 波的生成结果
  spawnQueue = [];         // 不刷怪
  interWaveTimer = 0;      // 不推进波次
  pendingLevelUps = 0;     // 不弹升级奖励
  rewardChoices = [];
  tutReset();              // 沉浸式教学：从第 1 条对话开始
  state = STATE.PLAYING;
}

/* ============================================================
 * 沉浸式教学：规则第 1 页「进入沉浸式教学」进入
 * 13 条对话，逐条推进：点击「继续 > > >」（或点对话框）→ 下一条；
 * 标了 act 的条目改为「完成指定动作」自动推进（移动 / 按住左键 / 清怪 / 冲刺穿怪）
 * ============================================================ */
// 动作类型
const TUT_MOVE = "move", TUT_HOLD = "hold", TUT_KILL = "kill", TUT_DASH = "dash";
// 对话文案（动态键位用模板串生成，与「设置」页的绑定实时一致）
function tutSteps() {
  return [
    { text: "欢迎来到征戮游戏！这是一款生存+养成的简易小游戏，保证带你享受局内强化和局外加成碰撞出的爽感！" },
    { text: "接下来我将教你一些最基本的操作。很简单的。" },
    { text: "首先，看看这个界面吧。左上，左下，右上，右下的东西你都看看，熟悉熟悉。" },
    { text: "按 WASD 或者方向键可以移动。四处动动吧！", act: TUT_MOVE, hint: "四处移动 2 秒" },
    { text: "按住左键可以使用你的武器。是按住不是按一下哦！", act: TUT_HOLD, hint: "按住左键 2 秒" },
    { text: "很好！这儿有几个小怪，帮我干掉它们。", act: TUT_KILL, hint: "消灭全部 3 只追猎者" },
    { text: "不错不错！刚刚怪物掉的黄点点你都捡起来了吧？" },
    { text: "那是「金点」，游戏的货币。钱嘛，总是好东西！" },
    { text: "接下来，你想不想移动地快一点呢？按 " + keyLabel(keyBinds.dash) + " 可以冲刺。" },
    { text: "我们有两种冲刺模式：朝着光标冲刺，或者沿着当前移动方向冲刺。可以去首页-右下角设置里调整冲刺模式" },
    { text: "冲刺不仅速度快，而且冲刺穿过敌怪是不会受伤的。试试冲刺穿过这个敌怪！", act: TUT_DASH, hint: "冲刺穿过这只追猎者" },
    { text: "很棒哦！！但是冲刺期间还是会吃到弹幕的伤害，你只是不会受到敌怪的接触伤害而已。这个特性或许能在怪潮中救你一命！！" },
    { text: "行了，我要说的就这么多。点下面的「点我回到规则」离开这里吧。规则后面还有几页记得看哈~" }
  ];
}
let tutStep = 0;             // 当前对话序号（0 起）
let tutTyped = 0;            // 打字机已打出的字符数（浮点）
let tutMoveT = 0;            // 「四处动动」累计移动时间 (s)
let tutHoldT = 0;            // 「按住左键」累计按住时间 (s)
let tutGroup = [];           // 教学生成的敌怪（3 只追猎者 / 冲刺靶子）
let tutPhaseSpawned = false; // 当前动作条目的「一次性生成」是否已完成
let tutTarget = null;        // 冲刺靶子（不动的追猎者）
// 本次 mousedown 是否落在教学 UI（对话框 /「继续」/「点我回到规则」）上：
// 左键同时是攻击键，若不置位，点「继续」的这一次按下会在下一帧顺带用一次武器。
let tutClickSwallowed = false;
function tutReset() {
  tutStep = 0; tutTyped = 0; tutMoveT = 0; tutHoldT = 0;
  tutGroup = []; tutPhaseSpawned = false; tutTarget = null;
}
function tutCur() { const s = tutSteps(); return s[clamp(tutStep, 0, s.length - 1)]; }
function tutIsLast() { return tutStep >= tutSteps().length - 1; }
// 清掉教学生成的敌怪（离开训练场时调用）
function tutClearEnemies() {
  for (const e of tutGroup) {
    const i = enemies.indexOf(e);
    if (i >= 0) enemies.splice(i, 1);
  }
  tutGroup = [];
  tutTarget = null;
  markEnemyGridDirty();
}
// 推进到下一条对话
function tutNext() {
  if (tutIsLast()) return;
  tutStep++;
  tutTyped = 0;
  tutPhaseSpawned = false;
}
// 打字机：把已打出的字补完（点击时用）
function tutFinishTyping() { tutTyped = tutCur().text.length; }
function tutTyping() { return tutTyped < tutCur().text.length; }

// 第 6 条：距玩家 chaserDist 的随机方向生成 chaserCount 只追猎者
// （教学期间它们不造成接触伤害，保证教学不会因为玩家被打死而中断）
function tutSpawnChasers() {
  const T = CONFIG.tutorial;
  for (let i = 0; i < T.chaserCount; i++) {
    const a = rand(0, TAU);
    const e = createEnemy("chaser",
      clamp(player.x + Math.cos(a) * T.chaserDist, 40, CONFIG.arena.width - 40),
      clamp(player.y + Math.sin(a) * T.chaserDist, 40, CONFIG.arena.height - 40));
    e.noContactDamage = true;   // 教学怪不伤人（避免教学失败）
    enemies.push(e);
    tutGroup.push(e);
  }
}
// 第 11 条：在玩家前方 targetDist 处生成一只「不动 · 无法受击」的追猎者作为冲刺靶子
function tutSpawnTarget() {
  const T = CONFIG.tutorial;
  const aim = aimDir();
  const e = createEnemy("chaser",
    clamp(player.x + aim.x * T.targetDist, 40, CONFIG.arena.width - 40),
    clamp(player.y + aim.y * T.targetDist, 40, CONFIG.arena.height - 40));
  e.update = function () {};                 // 不动
  e.hitPoints = function () { return []; };  // 无法受击：不参与任何命中判定
  e.noContactDamage = true;                  // 不造成接触伤害
  enemies.push(e);
  tutGroup.push(e);
  tutTarget = e;
}

// 每帧推进：打字机 + 动作检测（仅在战场进行中生效）
function updateTutorial(dt) {
  if (state !== STATE.PLAYING) return;
  const st = tutCur(), T = CONFIG.tutorial;
  // 打字机
  if (tutTyped < st.text.length) tutTyped = Math.min(st.text.length, tutTyped + T.typeSpeed * dt);
  if (!st.act) return;
  if (st.act === TUT_MOVE) {
    const inp = moveInput();
    if (inp.x || inp.y) tutMoveT += dt;
    if (tutMoveT >= T.moveTime) tutNext();
    return;
  }
  if (st.act === TUT_HOLD) {
    if (mouse.left) tutHoldT += dt;
    if (tutHoldT >= T.holdTime) tutNext();
    return;
  }
  if (st.act === TUT_KILL) {
    if (!tutPhaseSpawned) { tutPhaseSpawned = true; tutSpawnChasers(); }
    if (tutGroup.length > 0 && tutGroup.every(e => e.dead)) tutNext();
    return;
  }
  if (st.act === TUT_DASH) {
    if (!tutPhaseSpawned) { tutPhaseSpawned = true; tutSpawnTarget(); }
    if (tutTarget && !tutTarget.dead &&
        dist(player.x, player.y, tutTarget.x, tutTarget.y) < tutTarget.r + CONFIG.player.coreRadius) {
      const i = enemies.indexOf(tutTarget);
      if (i >= 0) enemies.splice(i, 1);
      tutGroup = tutGroup.filter(e => e !== tutTarget);
      tutTarget = null;
      markEnemyGridDirty();
      tutNext();
    }
  }
}

// —— 对话框布局（屏幕空间；固定在画面下方，与「点我回到规则」按钮上下错开不重叠）——
function tutorialBoxGeom() {
  const T = CONFIG.tutorial;
  const w = Math.min(T.boxW, W - 120);
  return { x0: (W - w) / 2, y0: H - T.boxBottomGap - T.boxH, w, h: T.boxH };
}
function tutorialNextGeom() {
  const T = CONFIG.tutorial, g = tutorialBoxGeom();
  return { cx: g.x0 + g.w - T.padX - T.btnW / 2, cy: g.y0 + g.h / 2, w: T.btnW, h: T.btnH };
}

// 对话框：打字机文案 + 动作提示 + 「继续 > > >」（最后一条不显示按钮，改为让玩家点下方按钮）
function drawTutorialDialog() {
  const T = CONFIG.tutorial, g = tutorialBoxGeom(), st = tutCur();
  const hasNext = !tutIsLast() && !st.act;   // 末条 / 需完成动作的条目没有「继续」按钮
  // 文案区宽度：有「继续」按钮时给它留位（文字不会压到按钮上）；无按钮的条目占满整宽
  const textW = hasNext ? (g.w - T.padX * 2 - T.btnW - 34) : (g.w - T.padX * 2);
  const shown = st.text.slice(0, Math.floor(tutTyped)) + (tutTyping() ? "\u258a" : "");
  const lines = wrapText(shown, textW);
  ctx.save();
  // 面板
  ctx.fillStyle = "rgba(8,20,28,0.82)";
  ctx.strokeStyle = "rgba(127,231,255,0.75)";
  ctx.lineWidth = 1.8;
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, 14);
  ctx.fill();
  ctx.stroke();
  // 文案（整体在框内垂直居中）
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.font = T.textSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = "#E8F6FF";
  const n = Math.max(1, lines.length);
  const top = g.y0 + (g.h - n * T.lineH) / 2 + T.lineH / 2;
  for (let k = 0; k < lines.length; k++) ctx.fillText(lines[k], g.x0 + T.padX, top + k * T.lineH);
  // 动作提示（左下角）
  if (st.hint) {
    ctx.fillStyle = "#FFD24A";
    ctx.font = "15px 'Microsoft YaHei', sans-serif";
    ctx.fillText("目标：" + st.hint, g.x0 + T.padX, g.y0 + g.h - 16);
  }
  // 「继续 > > >」
  if (hasNext) {
    const b = tutorialNextGeom();
    const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h);
    const hex = "#7FE7FF";
    const fx = uiFxBack("btn|tut-next",
      (gg, k) => uiRoundRectPath(gg, b.cx - b.w * k / 2, b.cy - b.h * k / 2, b.w * k, b.h * k, Math.min(10, b.h / 2)),
      b.cx, b.cy, b.w, b.h, { hex, hovered, r: 10, scale: 0.05 });
    ctx.fillStyle = hovered ? "rgba(127,231,255,0.18)" : "rgba(255,255,255,0.06)";
    ctx.strokeStyle = hovered ? "#7FE7FF" : "rgba(127,231,255,0.55)";
    ctx.lineWidth = 1.6;
    fx.path(ctx); ctx.fill(); ctx.stroke();
    uiFxFront(fx, b.cx, b.cy, hex);
    ctx.textAlign = "center";
    ctx.fillStyle = hovered ? "#FFFFFF" : "#7FE7FF";
    ctx.font = "bold 18px 'Microsoft YaHei', sans-serif";
    ctx.fillText("继续 > > >", b.cx, b.cy);
  }
  ctx.restore();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
}

/* ============================================================
 * 攻城玩法（playStyle === "siege"）：结构物 / 分区刷怪 / 资源包 / 核心水晶
 * ============================================================ */

// 开局构建：3 堵墙（左→右 2000/5000/10000）+ 核心水晶 + 分区计时；其它玩法清空
function initSiege() {
  siegeWalls = [];
  siegePacks = [];
  siegeCrystal = null;
  siegeZoneIdx = 0;
  siegeDeepestZone = 0;
  siegeSpawnTimer = 0;
  siegePackTimers = CONFIG.siege.zones.map(() => CONFIG.siege.pack.spawnInterval);
  siegeBuffSteps = 0;
  siegeHpScale = 1;
  if (gameMode !== "survival" || playStyle !== "siege") return;
  // 墙位于「过渡|一级」「一级|二级」「二级|三级」三个分界线上
  for (let i = 2; i < SIEGE_ZONE_COUNT; i++) {
    siegeWalls.push(makeSiegeWall(siegeZoneRect(i).x0, CONFIG.siege.wall.hp[i - 2]));
  }
  // 核心水晶：三级敌区中心
  siegeCrystal = makeSiegeCrystal(siegeZoneRect(SIEGE_ZONE_COUNT - 1).cx, CONFIG.arena.height / 2);
}

// —— 结构物统一接口：kind（wall 竖墙 / pack 资源包 / crystal 水晶）、destroyed、takeDamage ——
// 墙用 x + half 描述（纵向贯穿全场），其余用 x/y + r（圆形）
function siegeStructures() {
  const list = siegeWalls.concat(siegePacks);
  if (siegeCrystal && !siegeCrystal.destroyed) list.push(siegeCrystal);
  return list;
}
function structureOverlap(st, x, y, r) {
  if (st.destroyed) return false;
  if (st.kind === "wall") return Math.abs(x - st.x) <= st.half + r;
  return dist(x, y, st.x, st.y) <= st.r + r;
}
// —— 区域归属：结构物只有「玩家所在区域」内的才能受伤 ——
// 资源包 / 核心水晶：与玩家同区；墙：玩家位于墙左侧那一区（即"本区右边的那堵墙"）
function siegeCanDamage(st) {
  if (!st || st.destroyed) return false;
  const pz = siegeZoneIndexAt(player.x);
  if (st.kind === "wall") {
    const wi = siegeWalls.indexOf(st);
    return wi >= 0 && pz === wi + 1;
  }
  return siegeZoneIndexAt(st.x) === pz;
}
// 子弹 / 冲刺撞击：点（圆）命中且可受伤（不可受伤的结构物视为不存在，弹幕直接穿过）
function siegeStruckAt(x, y, r) {
  for (const st of siegeStructures()) {
    if (structureOverlap(st, x, y, r) && siegeCanDamage(st)) return st;
  }
  return null;
}
// 能量剑挥砍：与敌怪一致的半圆判定（墙取「同 y 最近点」）
// 能量剑攻城判定：与 SwingFx 同款「扇形增量」——结构物方向角落在 [u0, u1] 进度区间才结算
function damageStructuresSweep(sw, u0, u1) {
  for (const st of siegeStructures()) {
    if (st.destroyed || !siegeCanDamage(st)) continue;
    const px = st.x, py = st.kind === "wall" ? player.y : st.y;
    const ex = px - player.x, ey = py - player.y;
    const d = Math.hypot(ex, ey) || 1;
    const reach = st.kind === "wall" ? st.half : st.r;
    if (d > sw.radius + reach) continue;
    const u = sw.sweepU(Math.atan2(ey, ex));
    if (u >= u0 && u <= u1) st.takeDamage(sw.dmg, px, py);
  }
}
// 激光：无限穿透（受区域限制：只有玩家所在区域的资源包/水晶、本区右侧的墙会计入伤害）
function damageStructuresRay(dirX, dirY, dmg, width) {
  for (const st of siegeStructures()) {
    if (st.destroyed || !siegeCanDamage(st)) continue;
    if (st.kind === "wall") {
      if (Math.abs(dirX) > 1e-6) {
        const t = (st.x - player.x) / dirX;
        if (t > 0) st.takeDamage(dmg, st.x, player.y);
      }
      continue;
    }
    const ex = st.x - player.x, ey = st.y - player.y;
    const proj = ex * dirX + ey * dirY;
    if (proj <= 0) continue;
    const perp = Math.abs(ex * dirY - ey * dirX);
    if (perp <= st.r + width) st.takeDamage(dmg, st.x, st.y);
  }
}

// 墙：挡玩家（弹幕/敌怪可穿过），可被玩家打破
// R147d：攻城结构物也能挂减益（目前是「稀饭」）—— 小肥鲸只冲撞「带稀饭」的目标，
// 结构物是对象字面量（不是 Enemy 子类、没有 db / applyDebuff）→ 不补这一层的话它永远轮不到小肥鲸
function withSiegeDebuff(st) {
  st.db = Object.create(null);
  st.applyDebuff = function (kind, dur) {
    const D = CONFIG.debuffs[kind];
    if (!D || !(dur > 0)) return;
    const t = dur * debuffDurMult();
    if (!(this.db[kind] > t)) this.db[kind] = t;
  };
  st.updateDebuff = function (dt) {
    for (const k in this.db) {
      if (!CONFIG.debuffs[k]) { delete this.db[k]; continue; }
      if (!(this.db[k] > 0)) continue;
      this.db[k] -= dt;
      if (this.db[k] <= 0) this.db[k] = 0;
    }
  };
  return st;
}
function makeSiegeWall(x, hp) {
  hp = Math.round(hp * purgHpMult()); // R117：炼狱墙体血量 ×8
  return withSiegeDebuff({
    kind: "wall", x, half: CONFIG.siege.wall.thickness / 2,
    hp, maxHp: hp, destroyed: false, dashHitId: -1, purgLocked: false,
    takeDamage(dmg, hx, hy) {
      if (this.destroyed) return;
      // R147d：「稀饭」—— 结构物受到的伤害 +10%（与敌怪同一套）
      if (this.db.congee > 0) dmg = Math.max(1, Math.round(dmg * congeeDmgTakenMult(this)));
      // R117：炼狱锁血 —— 血量降到 10% 时停住，等迷你 boss 被击败才解除
      // R118c 修复两个坑：
      //   ① 锁血成功必须「立刻 return」：旧写法把这次伤害又扣了一遍（血量被减两次）→ 墙当场被判碎
      //   ② 锁血判定不能再套在「!purgLocked」里（旧 else-if 是死代码）→ 锁血期间照样掉血、墙还是被打掉
      if (purgatoryRun) {
        const floor = this.maxHp * CONFIG.purgatory.miniBoss.wallLockFrac;
        if (this.purgLocked) return;                            // 锁血中：墙体完全免伤
        if (!this.purgLockDone && this.hp > floor && this.hp - dmg <= floor) {
          const dealt = Math.max(0, this.hp - floor);            // 这一击只结算到 lock 线
          this.hp = floor;
          this.purgLocked = true;
          spawnSiegeWallMiniBoss(this);                          // 已有别的墙在锁血时，内部会把 purgLocked 撤回
          if (this.purgLocked) { markEnemyGridDirty(); return; } // 锁血成功：本次及后续伤害都不再结算
          this.hp = floor + dealt;                               // 没锁上（别的墙正锁着）→ 还原血量按原伤害继续
        }
      }
      this.hp -= dmg;
      for (let i = 0; i < 4; i++) {
        particles.push(new Particle(hx + rand(-6, 6), hy + rand(-16, 16), rand(-90, 90), rand(-140, 140), 0.3, CONFIG.siege.wall.color, 2.5));
      }
      damageTexts.push(new DamageText(hx, hy - 18, dmg, "#FFD700"));
      recordPlayerDamage(dmg);
      if (this.hp <= 0) {
        this.hp = 0;
        this.destroyed = true;
        // 崩塌：整面墙炸成粒子
        for (let i = 0; i < 60; i++) {
          particles.push(new Particle(this.x + rand(-this.half, this.half), rand(0, CONFIG.arena.height),
            rand(-260, 260), rand(-260, 260), 0.7, CONFIG.siege.wall.color, 3.5));
        }
        addShake(10, 0.5);
        sfxKill();
      }
    }
  });
}

// 资源包：六边形，每损失 33% 血量强制刷一批怪，摧毁给经验
function makeSiegePack(x, y, cfg, zoneIdx) {
  const packHp = Math.round(cfg.hp * purgHpMult()); // R117：炼狱资源包血量 ×8
  return withSiegeDebuff({
    kind: "pack", x, y, r: CONFIG.siege.pack.radius,
    hp: packHp, maxHp: packHp, destroyed: false, zoneIdx, triggers: 0, dashHitId: -1,
    spawnFx: 0, // 生成特效剩余时间（>0 时绘制"由大缩到原位"的六边形轮廓 + 本体弹出）
    // 炸裂（不含：不刷援兵、不给经验、不结算伤害）——用于玩家离开区域时资源包自行碎掉
    breakApart() {
      if (this.destroyed) return;
      this.hp = 0;
      this.destroyed = true;
      for (let i = 0; i < 30; i++) {
        const a = rand(0, TAU), sp = rand(60, 220);
        particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp, 0.6, "#8FA8C8", 3));
      }
    },
    takeDamage(dmg, hx, hy) {
      if (this.destroyed) return;
      // R147d：「稀饭」—— 受到的伤害 +10%（与敌怪同一套）
      if (this.db.congee > 0) dmg = Math.max(1, Math.round(dmg * congeeDmgTakenMult(this)));
      this.hp -= dmg;
      for (let i = 0; i < 4; i++) {
        particles.push(new Particle(hx + rand(-6, 6), hy + rand(-6, 6), rand(-90, 90), rand(-90, 90), 0.3, CONFIG.siege.pack.color, 2.5));
      }
      damageTexts.push(new DamageText(hx, hy - 18, dmg, "#FFD700"));
      recordPlayerDamage(dmg);
      // 每损失 33% 血量强制刷新一批敌怪（摧毁前至多 2 批）
      const step = this.maxHp * CONFIG.siege.pack.damageStepFrac;
      const maxTriggers = Math.max(0, Math.round(1 / CONFIG.siege.pack.damageStepFrac) - 1);
      const lost = this.maxHp - Math.max(0, this.hp);
      while (this.triggers < maxTriggers && lost >= step * (this.triggers + 1)) {
        this.triggers++;
        spawnPackGuards(this);
      }
      if (this.hp <= 0) {
        this.hp = 0;
        this.destroyed = true;
        gainXp(cfg.xp);
        damageTexts.push(new DamageText(this.x, this.y - 30, "资源包 +" + cfg.xp + "经验", "#7FE7FF",
          { scale: 1.3, life: CONFIG.siege.longTextLife }));
        for (let i = 0; i < 30; i++) {
          const a = rand(0, TAU), sp = rand(60, 220);
          particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp, 0.6, "#7FE7FF", 3));
        }
        sfxLevelUp(); // 成功打破资源包
        // 货币掉落：攻城玩法的晶标由资源包掉落（二 / 三级敌区才有蓝色，三级敌区 + 高难度才有紫色）
        // 注意 breakApart()（玩家离开区域自行碎掉）不走这里 → 不掉落
        grantSiegeCrystalDrops(this.x, this.y, this.zoneIdx);
      }
    }
  });
}

// 资源包召唤表：炼狱有专属表（pack.summonPurg），普通照旧用 pack.summon
//   · 二级敌区（炼狱）：飞驰怪 + 射手 + 风暴战士
//   · 三级敌区（炼狱）：追猎者 + 射手 + 飞驰怪 + 任意 1 只迷你 boss
function packSummonList(zone) {
  const pk = zone && zone.pack;
  if (!pk) return [];
  if (purgatoryRun && Array.isArray(pk.summonPurg)) return pk.summonPurg;
  return pk.summon || [];
}
// 资源包被削掉 1/3 血：按区域配置在资源包周围刷一批怪（刷新点同样取屏幕外）
function spawnPackGuards(pack) {
  const z = siegeZoneCfg(pack.zoneIdx);
  for (const type of packSummonList(z)) {
    const p = siegeOffscreenSpawnPoint(pack.zoneIdx);
    // 占位 id → 展开成一只随机迷你 boss（吃该敌区加成），其余按普通敌怪生成
    if (type === PACK_SUMMON_MINIBOSS) spawnSiegeMiniBoss(pack.zoneIdx, p.x, p.y);
    else spawnSiegeEnemy(type, p.x, p.y, pack.zoneIdx);
  }
}

// 核心水晶：三级敌区中心的巨型深红六边形，缓慢自转；每 5000 承伤 → 敌怪属性 +10%
function makeSiegeCrystal(x, y) {
  const C = CONFIG.siege.crystal;
  return withSiegeDebuff({
    kind: "crystal", x, y, r: C.radius,
    hp: 0, maxHp: 0, totalDamage: 0, destroyed: false, angle: 0, dashHitId: -1,
    // 注意：destroyed 恒为 false —— 攻城是无尽模式，水晶生命无限、不可攻破；
    // 该字段只为与「结构物统一接口」保持一致（siegeStructures / siegeCanDamage 会检查它）
    takeDamage(dmg, hx, hy) {
      if (this.destroyed) return;
      // R147d：「稀饭」—— 受到的伤害 +10%（与敌怪同一套）
      if (this.db.congee > 0) dmg = Math.max(1, Math.round(dmg * congeeDmgTakenMult(this)));
      const dmgBefore = this.totalDamage;
      this.totalDamage += dmg;
      for (let i = 0; i < 5; i++) {
        const a = rand(0, TAU), sp = rand(60, 200);
        particles.push(new Particle(hx, hy, Math.cos(a) * sp, Math.sin(a) * sp, 0.4, C.glowColor, 3));
      }
      recordPlayerDamage(dmg);
      // 「偷袭」成就：承伤跨过目标值的当帧立刻结算并弹卡 —— 攻城战里玩家可以全程只轰水晶、
      // 很少杀怪，若只靠 5s 定期并入 / 击杀挂钩，卡片会延迟弹出。目标值从成就表推导（不硬编码）。
      const achCrystal = ACHIEVEMENTS.find(a => a.id === "crystal20k");
      if (achCrystal && dmgBefore < achCrystal.goal && this.totalDamage >= achCrystal.goal) checkAchievements();
      // 跨过承伤档位 → 水晶「震动」并把全场敌怪强化一档（这是水晶唯一的反馈，永远不会有攻破结算）
      const steps = Math.floor(this.totalDamage / C.damageStep);
      if (steps > siegeBuffSteps) {
        siegeBuffSteps = steps;
        damageTexts.push(new DamageText(this.x, this.y - this.r - 40,
          "水晶震动！敌怪强化 ×" + siegeCrystalMult().toFixed(1), "#FF5F5F",
          { scale: 1.5, life: CONFIG.siege.longTextLife }));
        addShake(8, 0.4);
        sfxCoreCrystal();
      }
    }
  });
}

// 区域内取一个离玩家足够远的刷新点（拒绝采样，兜底取区域最远端）
function siegeSpawnPoint(zoneIdx, minDist = 420) {
  const zr = siegeZoneRect(zoneIdx);
  for (let t = 0; t < 30; t++) {
    const x = rand(zr.x0 + 60, zr.x1 - 60);
    const y = rand(60, CONFIG.arena.height - 60);
    if (dist(x, y, player.x, player.y) >= minDist) return { x, y };
  }
  return { x: player.x < zr.cx ? zr.x1 - 60 : zr.x0 + 60, y: rand(60, CONFIG.arena.height - 60) };
}

// 相机视野（世界坐标）：玩家恒在屏幕中央，故视野 = 镜头中心 ± 半屏；margin 为正表示向外扩。
// 视野缩放：拉远（viewZoom<1）时半屏对应的世界范围变大（能看见更多），放大时反之。
function viewRect(margin = 0) {
  const c = camCenter();
  const hw = (W / 2) / viewZoom, hh = (H / 2) / viewZoom;
  return { x0: c.x - hw - margin, y0: c.y - hh - margin, x1: c.x + hw + margin, y1: c.y + hh + margin };
}

// 敌怪刷新点：必须落在「屏幕之外」（留 margin 余量），但 x 仍留在本区域内（区域归属按 x 判定）
// 屏幕外 = 视野上/下/左/右 四条"屏幕外带"；与区域、战场范围求交后仍有效的带按面积加权随机
function siegeOffscreenSpawnPoint(zoneIdx, margin = 40) {
  const A = CONFIG.arena, zr = siegeZoneRect(zoneIdx), v = viewRect(margin);
  const bx0 = zr.x0 + 60, bx1 = zr.x1 - 60;
  const by0 = 60, by1 = A.height - 60;
  const bands = [
    { x0: bx0, x1: bx1, y0: by0, y1: Math.min(by1, v.y0) },   // 上方屏外带
    { x0: bx0, x1: bx1, y0: Math.max(by0, v.y1), y1: by1 },   // 下方屏外带
    { x0: bx0, x1: Math.min(bx1, v.x0), y0: by0, y1: by1 },   // 左侧屏外带
    { x0: Math.max(bx0, v.x1), x1: bx1, y0: by0, y1: by1 }    // 右侧屏外带
  ].filter(b => b.x1 - b.x0 > 1 && b.y1 - b.y0 > 1);
  // 战场纵向(1800)远大于视野(720)，下方/上方屏外带必然存在；此处兜底仅防御极端配置
  if (bands.length === 0) return siegeSpawnPoint(zoneIdx, H / 2 + margin);
  let total = 0;
  for (const b of bands) { b.area = (b.x1 - b.x0) * (b.y1 - b.y0); total += b.area; }
  let t = Math.random() * total, pick = bands[bands.length - 1];
  for (const b of bands) { t -= b.area; if (t <= 0) { pick = b; break; } }
  return { x: rand(pick.x0, pick.x1), y: rand(pick.y0, pick.y1) };
}

// 资源包刷新点：优先落在玩家视野内（生成特效才看得见），且离玩家 >= minDist、不压在墙/水晶/已有资源包上
function siegeOnscreenSpawnPoint(zoneIdx, minDist = 320) {
  const A = CONFIG.arena, zr = siegeZoneRect(zoneIdx), v = viewRect(-60);
  const R = CONFIG.siege.pack.radius;
  const x0 = Math.max(zr.x0 + 60, v.x0), x1 = Math.min(zr.x1 - 60, v.x1);
  const y0 = Math.max(60, v.y0 + 40), y1 = Math.min(A.height - 60, v.y1 - 40);
  if (x1 - x0 > 1 && y1 - y0 > 1) {
    for (let t = 0; t < 60; t++) {
      const x = rand(x0, x1), y = rand(y0, y1);
      if (dist(x, y, player.x, player.y) < minDist) continue;
      if (siegeWalls.some(w => !w.destroyed && Math.abs(x - w.x) < w.half + R + 24)) continue;
      if (siegeCrystal && !siegeCrystal.destroyed && dist(x, y, siegeCrystal.x, siegeCrystal.y) < siegeCrystal.r + R + 30) continue;
      if (siegePacks.some(p => !p.destroyed && dist(x, y, p.x, p.y) < p.r + R + 40)) continue;
      return { x, y };
    }
  }
  return siegeSpawnPoint(zoneIdx, minDist); // 兜底：视野内找不到位置就退回原来的随机点
}

// 资源包生成特效：本体内爆光晕 + 迸射粒子；六边形轮廓的收缩动画由 spawnFx 计时驱动（见 drawSiege）
function spawnPackFx(pack) {
  const P = CONFIG.siege.pack;
  pack.spawnFx = P.spawnFxTime;
  for (let i = 0; i < P.spawnFxParticles; i++) {
    const a = rand(0, TAU), sp = rand(80, 300);
    particles.push(new Particle(pack.x, pack.y, Math.cos(a) * sp, Math.sin(a) * sp,
      0.55, i % 2 ? P.spawnFxColor : pack.color, 3));
  }
}

// 攻城玩法生成敌怪：套用分区生命倍率与水晶增幅（血量走构造期临时全局），
// 伤害倍率写入敌怪自身的 e.siegeDmg —— 运行期所有伤害（弹幕/接触/切割/刀片）都读它，不吃生成期全局
function spawnSiegeEnemy(type, x, y, zoneIdx) {
  const z = siegeZoneCfg(zoneIdx);
  const cm = siegeCrystalMult();
  siegeHpScale = z.hpMult * cm;   // 构造器读取（血量）
  const e = createEnemy(type, x, y);
  siegeHpScale = 1;
  e.siegeDmg = z.dmgMult * cm;    // 运行期伤害（接触 / 弹幕 / 半圈切割 / 剑刃舞者刀片）
  e.killXpRatio = z.killXpRatio;  // 击杀经验 = 分数 × 该比例
  enemies.push(e);
  return e;
}

// —— 攻城玩法主循环：分区刷怪 / 资源包 / 分区经验 / 安全区回血 ——
// R123：炼狱攻城 —— 玩家离开迷你 boss 所在的敌区 → 迷你 boss 直接消失，
//       绑定的墙体解除锁血、血量回升到「满血 × fleeWallFrac」（不给任何击杀 / 得分 / 掉落奖励）。
// 墙的锁血标记同时复位，玩家回到该区继续打墙时会重新触发索血与迷你 boss（可以反复尝试）。
function checkSiegeMiniBossFlee(pz) {
  let changed = false;
  for (const e of enemies) {
    if (e.dead || !e.purgMiniBoss) continue;
    if (e.purgZone == null || e.purgZone === pz) continue;
    const wall = e.purgWall;
    e.purgMiniBoss = false;
    e.purgWall = null;
    e.dead = true;                 // 直接消失：不走 die()，因此不计击杀、不给分、不掉晶标
    changed = true;
    // 遁走特效（纯视觉）
    for (let i = 0; i < 18; i++) {
      const a = rand(0, TAU), sp = rand(60, 220);
      particles.push(new Particle(e.x, e.y, Math.cos(a) * sp, Math.sin(a) * sp, 0.45, "#C724B5", 3));
    }
    if (!wall) continue;
    if (miniBossLockWall === wall) miniBossLockWall = null;
    wall.purgLocked = false;
    wall.purgMiniBoss = false;
    wall.purgLockDone = false;     // 允许再次锁血（玩家回来继续打墙 → 重新刷出迷你 boss）
    wall.hp = Math.round(wall.maxHp * CONFIG.purgatory.miniBoss.fleeWallFrac);
  }
  if (changed) markEnemyGridDirty();
}

function updateSiege(dt) {
  const S = CONFIG.siege;
  const zi = siegeZoneIndexAt(player.x);
  const z = siegeZoneCfg(zi);
  // R147d：结构物上的减益计时（结构物没有自己的 update，统一在攻城主循环里推进）
  for (const st of siegeStructures()) if (st.updateDebuff) st.updateDebuff(dt);
  // R123：玩家离开迷你 boss 所在敌区 → 迷你 boss 直接消失 + 绑定的墙体血量回到满血的 20%
  if (purgatoryRun) checkSiegeMiniBossFlee(zi);
  // 跨区跳字 + 离开区域：留在身后的资源包立刻炸裂（不刷援兵、不给经验）
  if (zi !== siegeZoneIdx) {
    siegeZoneIdx = zi;
    siegeDeepestZone = Math.max(siegeDeepestZone, zi);
    damageTexts.push(new DamageText(player.x, player.y - 64, "您已进入" + z.name, "#FFD700",
      { scale: 1.7, life: CONFIG.siege.longTextLife })); // 跨区跳字与其它长跳字同为 2s
    let broke = 0;
    for (const p of siegePacks) {
      if (p.destroyed || siegeZoneIndexAt(p.x) === zi) continue;
      p.breakApart();
      broke++;
    }
    if (broke > 0) sfxPackBreak();
  }
  // 已炸裂的资源包出列（粒子已留下）
  if (siegePacks.some(p => p.destroyed)) siegePacks = siegePacks.filter(p => !p.destroyed);
  // 资源包生成特效计时（放在刷包之前：当帧新生的资源包保留完整特效时长）
  for (const p of siegePacks) if (p.spawnFx > 0) p.spawnFx = Math.max(0, p.spawnFx - dt);
  // 安全区：不刷怪、无经验，持续回血
  if (z.healRate > 0) player.hp = Math.min(player.maxHpTotal, player.hp + z.healRate * dt);
  // 经验自然上升
  if (z.xpRate > 0) gainXp(z.xpRate * dt);
  // 刷怪：只在玩家所在区域，上限按区域内当前怪物数；间隔 = spawnBase + 当前数量 × spawnPer
  // 刷新点一律取「屏幕外」，敌怪从视野外走进来而不是当场弹出
  if (z.spawnCap > 0) {
    const cnt = siegeCountInZone(zi);
    if (cnt < z.spawnCap) {
      siegeSpawnTimer -= dt;
      if (siegeSpawnTimer <= 0) {
        siegeSpawnTimer = z.spawnBase + cnt * z.spawnPer;
        const p = siegeOffscreenSpawnPoint(zi);
        spawnSiegeEnemy(z.types[Math.floor(Math.random() * z.types.length)], p.x, p.y, zi);
      }
    } else if (siegeSpawnTimer < 0) {
      siegeSpawnTimer = 0; // 已到上限：不累积计时，腾出位置后立即可刷
    }
  }
  // 资源包：只给玩家所在区域计时，每 15s 刷新 1 个（到达上限后保持就绪，一有空位立刻刷新）
  // 刷新点优先取玩家视野内 + 生成特效（让玩家能看见"资源包出现了"）
  if (z.pack) {
    const here = siegePacks.filter(p => !p.destroyed && siegeZoneIndexAt(p.x) === zi).length;
    siegePackTimers[zi] -= dt;
    if (siegePackTimers[zi] <= 0 && here < z.pack.max) {
      siegePackTimers[zi] = S.pack.spawnInterval;
      const p = siegeOnscreenSpawnPoint(zi, 320);
      const pack = makeSiegePack(p.x, p.y, z.pack, zi);
      spawnPackFx(pack);
      siegePacks.push(pack);
    } else if (siegePackTimers[zi] < 0) {
      siegePackTimers[zi] = 0;
    }
  }
  // 核心水晶：缓缓自转
  if (siegeCrystal && !siegeCrystal.destroyed) siegeCrystal.angle += S.crystal.spinRate * dt;
}

/* ============================================================
 * 更新逻辑（固定时间步长 1/120s）
 * ============================================================ */
function updatePlaying(dt) {
  playTime += dt;
  // —— 场景：冰雪天（永久冷冻 + 湖泊扫光）/ 机关地宫（机关与弹体）——
  if (sceneIs("snow")) updateSnowScene(dt);
  if (sceneIs("island")) updateIslandScene(dt);   // 海岛：水中呼吸 / 窒息
  updateWeather(dt);                              // R136：炼狱专属天气（飘雪 / 下雨）
  if (gongMechs.length > 0 || gongShots.length > 0) updateDungeon(dt);
  // R138：大肥鲸的鱼群弹（主体鱼 + 装饰鱼）与椭圆冲击波特效
  if (whaleFishes.length > 0) {
    for (const f of whaleFishes) f.update(dt);
    if (whaleFishes.some(f => f.dead)) whaleFishes = whaleFishes.filter(f => !f.dead);   // 主体鱼消失 → 它的装饰鱼一起消失
  }
  if (whaleFx.length > 0) {
    for (const s of whaleFx) s.t += dt;
    if (whaleFx.some(s => s.t >= s.life)) whaleFx = whaleFx.filter(s => s.t < s.life);
  }
  // R140：鲸冲拖尾残影（寿命到期即回收）
  if (whaleTrail.length > 0) {
    for (const s of whaleTrail) s.t += dt;
    if (whaleTrail.some(s => s.t >= s.life)) whaleTrail = whaleTrail.filter(s => s.t < s.life);
  }
  if (sceneIs("gong")) updateGongCrystals(dt);   // 晶标耐久填充（机关房）
  if (ironSkinTimer > 0) ironSkinTimer -= dt; // 铁皮药剂倒计时
  if (torchTimer > 0) torchTimer -= dt;       // 手电筒倒计时（暗夜鬼行）
  // 成就：定期结算（存活时长 / 等级 / 水晶承伤 / 最高分合计等条件）并把累计数据落盘
  // 关键：这里必须先 achSyncRun() 把本局"进行中"的成绩并入 achData，否则中途退游戏会丢进度
  achFlushTimer -= dt;
  if (achFlushTimer <= 0) { achFlushTimer = 5; achSyncRun(); checkAchievements(); saveAch(); }

  // DPS：不在每帧重算（只在 recordPlayerDamage 里、玩家造成伤害时才刷新），此处仅清理过期记录
  while (dmgLog.length > 0 && dmgLog[0].t < playTime - 1) dmgLog.shift();

  // 沉浸式教学：打字机推进 + 动作检测（仅训练场；测试场不跑教学）
  if (trainingMode && !testRangeOn) updateTutorial(dt);

  // R118：迷你 boss 在场时冻结波次推进（不打完就不翻波，也不往里补小怪）
  // 注意：这个标记要同时给「波间倒计时 / 生成队列 / 波次推进」三处用，
  // 所以必须声明在 updatePlaying 的函数作用域，不能塞进下面任意一个 if 块里
  const miniBossHolding = purgMiniBossAlive() || anmianActive();

  // ---- 波次逻辑（仅生存模式-经典/道具玩法；攻城玩法走分区刷怪；训练场跳过：不刷怪、不给经验、不推进波次）----
  if (!trainingMode && gameMode === "survival" && playStyle !== "siege") {
    updateMiniBossSpawn(); // R117：炼狱每 10 波的迷你 boss（波数变化后触发一次）
    // 时间经验：每过 1s 增加 1 点（×经验获取倍率，仅经典玩法）
    if (playStyle === "classic") {
      xpTimer += dt;
      while (xpTimer >= CONFIG.xp.timeXpInterval) {
        xpTimer -= CONFIG.xp.timeXpInterval;
        gainXp(CONFIG.xp.timeXp);
      }
    }

    // 波间倒计时（迷你 boss 未清完时由外层的 miniBossHolding 冻结）
    if (interWaveTimer > 0 && !miniBossHolding) {
      interWaveTimer -= dt;
      if (interWaveTimer <= 0) startWave(wave + 1);
    }

    // 生成队列：同屏敌人上限（×难度系数），超出部分延迟生成（无预警，直接生成）
    if (spawnQueue.length > 0 && !miniBossHolding) {
      spawnTimer -= dt;
      if (spawnTimer <= 0 && enemies.length < Math.round(CONFIG.wave.maxOnScreen * difficulty)) {
        spawnTimer = CONFIG.wave.spawnInterval;
        const type = spawnQueue.shift();
        const p = edgeSpawnPoint();
        // 海岛：刷怪点落在水里 → 按概率把这次刷怪换成水生怪「食人鱼」（巨怪等特殊怪不参与替换）
        let spawnedType = type;
        if (sceneIs("island") && type !== "titan" && islandWaterAt(p.x, p.y) && Math.random() < CONFIG.piranha.waterChance) {
          spawnedType = "piranha";
        } else if (spawnedType === "piranha" && !islandWaterAt(p.x, p.y)) {
          // 食人鱼只能在水中：刷怪点落在岛上（含炼狱池子抽到它）→ 退回普通小怪
          spawnedType = "chaser";
        } else if (!purgatoryRun && type !== "titan" && type !== "storm" && type !== "phantom") {
          // 特殊怪替换（巨怪与风暴战士不被替换）：道具玩法 / 暗夜鬼行 18 波起 → 雪花精；经典玩法 25 波起 → 剑刃舞者
          // （概率每波 +0.5%；开发者模式不受波次限制）
          // R124：炼狱不做这条替换 —— 炼狱里雪花精 / 剑刃舞者 / 巨怪只作为「迷你 boss」出场，
          //       否则后期波数（如暗夜鬼行 21 波）会混进普通雪花精，与「迷你 boss 独占」的规则冲突
          const itemMode = inItemLike() || sceneIs("snow");
          const active = itemMode ? snowflakeActive() : bladeDancerActive();
          const chance = itemMode ? snowflakeChance() : bladeDancerChance();
          if (active && Math.random() < chance) spawnedType = itemMode ? "snowflake" : "bladedancer";
        }
        enemies.push(createEnemy(spawnedType, p.x, p.y));
      }
    }
  }

  // ---- 实体更新 ----
  player.update(dt);
  updateUmbrella(dt);   // R123「弹雨之伞」：圆环内的敌怪 / 弹幕蓄能

  for (const b of playerBullets) b.update(dt);
  for (const b of enemyBullets) b.update(dt);
  for (const e of enemies) {
    e.update(dt);
    e.applyKnockback(dt); // 击退速度矢量位移（矢量随时间匀速衰减）
    e.applyThrow(dt);     // 暗影漩涡投掷脉冲位移（指向玩家，2s 线性衰减）
    if (e.updateDebuff) e.updateDebuff(dt); // 敌怪buff：DoT 扣血 + 「着火」传染
  }
  if (trainingTarget) trainingTarget.update(dt); // 测试场靶子：白闪计时 + DPS 统计窗口滚动
  for (const p of particles) p.update(dt);
  for (const r of rings) r.update(dt);

  // ---- 攻城玩法主循环：分区刷怪 / 资源包 / 分区经验 / 安全区回血 / 跨区跳字 ----
  if (inSiege()) updateSiege(dt);

  // ---- 玩家侧武器实体：黑漩的迷你漩涡推进（按住左键持续存在）----
  if (miniVortex) miniVortex.update(dt);
  // ---- 玩家侧武器实体：至尊征戮之矛的毁世长矛推进（飞行 + 沿途爆炸）----
  for (const s of spears) s.update(dt);
  // ---- 玩家侧武器实体：猎命镰刀的自转刀片推进（slice 快照：分裂产生的子刀片下一帧才开始推进）----
  for (const b of scytheBlades.slice()) b.update(dt);
  scytheBlades = scytheBlades.filter(b => !b.dead);
  // ---- 局外武器等级实体：扔剑 / 巨型超量激光 / 闪烁电球 / 追踪暗影弹 ----
  for (const b of bladeThrows) b.update(dt);
  bladeThrows = bladeThrows.filter(b => !b.dead);
  for (const s of superLasers) s.update(dt);
  superLasers = superLasers.filter(s => !s.dead);
  for (const o of thunderOrbs) o.update(dt);
  thunderOrbs = thunderOrbs.filter(o => !o.dead);
  for (const b of vortexBolts) b.update(dt);
  vortexBolts = vortexBolts.filter(b => !b.dead);
  updateGongBrick(dt);   // R142「地宫之砖」：机关三件套（生成 + 推进，收尾期间也调用）
  updateRice(dt);        // R147「白饭发射器」：饭粒 + 随身小肥鲸（生成 + 推进）

  // ---- 暗夜鬼行：暗影漩涡推进 + horror 氛围音（随机间隔 12~25s）----
  if (darkVortex) darkVortex.update(dt);
  // R125：暗魇的招式实体
  for (const b of voidBolts) b.update(dt);
  voidBolts = voidBolts.filter(b => !b.dead);
  for (const r of devourRocks) r.update(dt);
  devourRocks = devourRocks.filter(r => !r.dead);
  for (const r of anmianRays) r.update(dt);
  anmianRays = anmianRays.filter(r => !r.dead);
  if (inNight()) {
    nightHorrorTimer -= dt;
    if (nightHorrorTimer <= 0) {
      nightHorrorTimer = rand(CONFIG.night.horrorGapMin, CONFIG.night.horrorGapMax);
      playNightHorrorSfx();
    }
  }

  // ---- 玩家子弹 × 敌人（多命中点敌人逐点判定；炸弹单独处理）----
  for (const b of playerBullets) {
    if (b.dead || b.isBomb) continue;
    // 攻城玩法：先判定结构物（墙/资源包/水晶）；只有玩家所在区域的结构物能被击中，命中后子弹消失
    if (inSiege()) {
      const st = siegeStruckAt(b.x, b.y, b.r);
      if (st) { st.takeDamage(b.damage, b.x, b.y); b.dead = true; continue; }
    }
    // 宽相位：只查子弹周围的网格格；取「第一个」命中的命中点（与逐怪遍历同序）
    // 穿透弹（「穿身」道具）：已命中的敌怪不再结算，命中后子弹不消失，直到剩余穿透次数用尽
    const hit = firstHitPointInCircle(b.x, b.y, b.r, (e, hp) =>
      !(b.hitSet && b.hitSet.has(e)) && dist(b.x, b.y, hp.x, hp.y) < hp.r + b.r);
    if (hit) {
      const hp = hit.hp;
      // 击退方向：用存储的速度大小归一化（霰弹枪的速度浮动不会污染方向矢量）
      hit.e.takeHit(b.damage, b.vx / b.speed, b.vy / b.speed, hp, b.knockback, b.color);
      // 霰弹枪命中 → 附带「着火」（子子弹同样继承，母弹属性已在构造时定下）
      if (b.debuffKind) debuffEnemy(hit.e, b.debuffKind, b.debuffDur);
      // 伤害跳字（暴击时为亮黄 + 1.5 倍字号）
      pushDmgText(hp.x, hp.y - hp.r - 12, b.damage, "#FFD700", b.crit);
      recordPlayerDamage(b.damage); // DPS 统计
      // 霰弹枪 4/5 级：命中后造成半径 150px 的溅射（排除被直接命中的那只敌怪；5 级为等值伤害）
      if (b.splashRadius > 0) shotgunSplash(hp.x, hp.y, b.splashRadius, Math.max(1, Math.round(b.damage * b.splashPct)), hit.e, b.crit);
      // 霰弹枪 4/5 级：命中后爆出 2~4 颗子弹朝随机方向飞出（子子弹不再分裂；本体伤害与溅射与母弹一致）
      if (b.canSplit) shotgunSplitBurst(hp.x, hp.y, b, hp.r);
      if (b.pierce > 0 && b.hitSet) { b.hitSet.add(hit.e); b.pierce--; } // 还能继续穿
      else b.dead = true;
    }
  }

  // ---- 敌方子弹 × 玩家（核心判定半径 8px，擦弹更宽容）----
  // 弹幕命中后不消失，继续穿透飞行（玩家无敌帧防止重复掉血）
  for (const b of enemyBullets) {
    if (b.dead || b.armed === false) continue; // armed === false：空灵长枪的预警阶段不造成伤害
    if (dist(b.x, b.y, player.x, player.y) < CONFIG.player.coreRadius + b.r) {
      // 寒霜波命中：附加「冷冻」buff（4s，移速 -35%）
      if (b.isFrost) chillTimer = CONFIG.buffs.chill.duration;
      // 第三个参数：伤害来源方向（= 弹道反方向），供「盾牌」判定是否来自举盾一侧
      const dealt = player.takeDamage(b.damage, false, { x: -b.vx, y: -b.vy });
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
    }
  }

  // ---- 敌人接触 × 玩家 ----
  const contactMap = {
    chaser: CONFIG.chaser.contactDamage,
    shooter: CONFIG.shooter.contactDamage,
    dasher: CONFIG.dasher.contactDamage,
    titan: CONFIG.titan.contactDamage,
    bladedancer: CONFIG.bladeDancer.contactDamage,
    snowflake: CONFIG.snowflake.contactDamage,
    storm: CONFIG.storm.contactDamage,
    piranha: CONFIG.piranha.contactDamage,
    assassin: CONFIG.assassin.contactDamage,
    // R138：海岛 / 机关地宫专属迷你 boss（走公共接触通道 → 自动 × 炼狱 3 倍）
    whale: CONFIG.whale.contactDamage,
    golem: CONFIG.golem.contactDamage
  };
  // Boss 接触伤害由各 Boss 自行决定（凝视之瞳按阶段/冲刺；霓虹之灵仅冲撞期间有伤害）
  const contactDamageOf = (e) => {
    if (e.noContactDamage) return 0; // 沉浸式教学的敌怪不伤人（保证教学不会失败）
    if (e.type === "phantom") return CONFIG.night.phantom.contactDamage; // 幻灵：伤害不随难度/波次成长
    let dmg = Math.round(contactMap[e.type] * difficulty * waveDmgScale * purgDmgMult() * (e.siegeDmg || 1)); // 攻城玩法叠加该敌怪的分区伤害倍率；炼狱 ×3
    // 「影蚀」：处于影蚀中的敌怪对玩家造成的接触伤害减半
    if (e.db && e.db.shade > 0) dmg = Math.round(dmg * CONFIG.debuffs.shade.contactMult);
    return dmg;
  };
  for (const e of enemies) {
    if (e.dead) continue;
    // R142：接触判定改走「逐命中点」（与弹幕判定同源）——大肥鲸这类长体怪的命中圆沿体轴排布，
    //   之前只用本体中心圆判定 → 玩家贴住鲸头 / 鲸尾都不会受到接触伤害
    const touch = e.hitPoints().some(hp => dist(hp.x, hp.y, player.x, player.y) < hp.r + CONFIG.player.coreRadius);
    // 所向披靡：秒杀接触到的敌怪（R143：迷你 boss 与终极 boss 暗魇不吃秒杀 —— 见 rampageImmune；免伤仍由 takeDamage 拦截）
    if (rampageTimer > 0) {
      if (touch && !rampageImmune(e)) {
        e.die();
        damageTexts.push(new DamageText(e.x, e.y - e.r - 12, "秒杀！！", "#FF5FD0", { scale: 1.4 }));
      }
      continue;
    }
    if (touch) {
      // 冲刺撞击（需先获得"冲撞装药"奖励 / 「冲锋之盾」挂件）：伤害敌怪，每次冲刺每只敌怪只结算一次
      const dashDmg = dashDamageTotal();
      if (player.dashing && dashDmg > 0 && e.dashHitId !== player.dashId) {
        e.dashHitId = player.dashId;
        rollCrit();
        const dd = applyCrit(Math.max(1, Math.round(dashDmg * outMul() * damageVariance())));
        e.takeHit(dd, player.dashDirX, player.dashDirY);
        pushDmgText(e.x, e.y - e.r - 12, dd, "#FFD700", lastCrit);
        recordPlayerDamage(dd); // 撞击伤害计入 DPS
      }
      const base = contactDamageOf(e);
      if (base > 0) { // 无接触伤害的 Boss（如霓虹之灵非冲撞期）跳过判定，避免 0 伤害被抬到 1
        // 接触附着buff：雪花精 → 冷冻（4s）；风暴战士 → 带电（3s）
        if (e.type === "snowflake") chillTimer = CONFIG.buffs.chill.duration;
        if (e.type === "storm") chargedTimer = CONFIG.buffs.charged.duration;
        const dealt = player.takeDamage(base, true, { x: e.x - player.x, y: e.y - player.y });
        if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
      }
    }
  }

  // ---- 测试场靶子：贴身接触伤害（数值由面板滑杆调节，不随难度 / 波次成长）----
  if (trainingTarget) {
    const tt = trainingTarget;
    if (dist(tt.x, tt.y, player.x, player.y) < tt.r + CONFIG.player.coreRadius && tt.contactDamage > 0) {
      const dealt = player.takeDamage(tt.contactDamage, true, { x: tt.x - player.x, y: tt.y - player.y });
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
    }
  }

  // ---- 攻城玩法：冲刺撞击结构物（需先获得"冲撞装药"奖励或「冲锋之盾」；只有玩家所在区域的结构物可被撞，每次冲刺每个结构物只结算一次）----
  // 墙把玩家挡在「墙半厚 + 玩家半径」处，故撞击判定同样放宽到此距离（贴住即算撞上）
  if (inSiege() && player.dashing && dashDamageTotal() > 0) {
    for (const st of siegeStructures()) {
      if (st.destroyed || !siegeCanDamage(st) || st.dashHitId === player.dashId) continue;
      const px = st.x, py = st.kind === "wall" ? player.y : st.y;
      const reach = st.kind === "wall" ? st.half + CONFIG.player.radius : st.r + CONFIG.player.coreRadius;
      if (dist(px, py, player.x, player.y) <= reach) {
        st.dashHitId = player.dashId;
        const dd = Math.max(1, Math.round(dashDamageTotal() * outMul() * damageVariance()));
        st.takeDamage(dd, px, py);
      }
    }
  }


  // ---- 风暴战士落雷：倒计时归零 → 从死亡位置朝记录点生成闪电；闪电推进 + 轨迹 × 玩家 ----
  updateStormStrikes(dt);
  for (const b of lightningBolts) {
    b.update(dt);
    b.hitPlayer(); // 轨迹贴近玩家即结算（无敌帧防重复）
  }
  lightningBolts = lightningBolts.filter(b => !b.dead);

  // ---- 装备系统：新武器弹体 / 挂件随从推进（伤害均在各自 update 内结算）----
  for (const t of playerThunders) t.update(dt);

  // ---- 皮肤受击特效（纯视觉：只推进，不结算任何伤害）----
  for (const f of skinFx) f.update(dt);

  // ---- 道具系玩法（道具玩法 / 暗夜鬼行）：电场持续时间扣血 + 麻痹电场推进 + 道具拾取 ----
  if (inItemLike()) {
    // 电场内的敌怪：每秒扣血（Boss 按头部位置判定）+ 附带「带电」buff
    for (const f of shockFields) {
      for (const e of enemies) {
        if (e.dead) continue;
        const ex = e.x, ey = e.y;
        if (dist(ex, ey, f.x, f.y) <= f.r) {
          e.hp -= CONFIG.items.paralyze.dps * dt;
          debuffEnemy(e, "shock", CONFIG.growth.thunderDebuff);
          if (e.hp <= 0 && !e.dead) e.die();
        }
      }
    }
    shockFields = shockFields.filter(f => (f.life -= dt) > 0);

    // 炸弹：碰到敌怪即爆炸
    for (const b of playerBullets) {
      if (b.dead || !b.isBomb) continue;
      const hit = firstHitPointInCircle(b.x, b.y, b.r, (e, hp) => dist(b.x, b.y, hp.x, hp.y) < hp.r + b.r);
      if (hit) b.explode();
    }

    // 场上道具：靠近即拾取
    if (invFullMsgCd > 0) invFullMsgCd -= dt;
    // 超级磁铁：场上道具被吸向玩家（消耗类在背包满且未拥有时不被吸引）；货币的吸引见下方货币段
    if (magnetTimer > 0) {
      magnetTimer -= dt;
      for (const it of fieldItems) {
        if (it.isConsumable && inventory[it.kind] === undefined &&
            invOrder.length >= CONFIG.items.inventorySlots) continue;
        const dx = player.x - it.x, dy = player.y - it.y;
        const d = Math.hypot(dx, dy) || 1;
        it.x += dx / d * CONFIG.items.magnet.speed * dt;
        it.y += dy / d * CONFIG.items.magnet.speed * dt;
      }
    }
    for (const it of fieldItems) {
      it.update(dt);
      if (dist(it.x, it.y, player.x, player.y) >= CONFIG.items.pickupDist) continue;
      if (it.isConsumable) {
        if (inventory[it.kind] !== undefined || invOrder.length < CONFIG.items.inventorySlots) {
          if (inventory[it.kind] === undefined) { invOrder.push(it.kind); inventory[it.kind] = 0; }
          inventory[it.kind]++;
          it.dead = true;
          sfxPickup();
          damageTexts.push(new DamageText(it.x, it.y - 24, it.name, "#FFD700"));
          achOnItemPickup(); // 成就：道具玩法累计拾取
          if (window.ZR) window.ZR._picked = (window.ZR._picked || 0) + 1; // 拾取计数（样本里算磁铁吸了几件）
        } else if (invFullMsgCd <= 0) {
          // 背包槽位已满且是新模式：留在场上，提示限频弹出
          damageTexts.push(new DamageText(it.x, it.y - 24, "背包已满", "#FF7F7F"));
          invFullMsgCd = 2;
        }
      } else {
        applyPermanentItem(it.kind);
        it.dead = true;
        sfxPickup();
        damageTexts.push(new DamageText(it.x, it.y - 24, it.name, "#FFD700"));
        achOnItemPickup(); // 成就：道具玩法累计拾取（永久增益类同样计数）
        if (window.ZR) window.ZR._picked = (window.ZR._picked || 0) + 1; // 拾取计数（样本里算磁铁吸了几件）
      }
    }
    fieldItems = fieldItems.filter(i => !i.dead);
  }

  // ---- 货币掉落物：全玩法通用（三段式拾取：吸附半径 → 吸到玩家身上 → 0.4s 飞向货币条，落点入账）----
  // 超级磁铁道具：除场上道具外，同样把货币（drop 阶段）吸向玩家
  if (magnetTimer > 0) {
    for (const d of currencyDrops) {
      if (d.phase !== "drop") continue;
      const dx = player.x - d.x, dy = player.y - d.y;
      const dd = Math.hypot(dx, dy) || 1;
      d.x += dx / dd * CONFIG.items.magnet.speed * dt;
      d.y += dy / dd * CONFIG.items.magnet.speed * dt;
    }
  }
  for (const d of currencyDrops) {
    if (d.dead) continue;
    d.update(dt);
  }
  currencyDrops = currencyDrops.filter(d => !d.dead);

  // ---- 清理死亡/出界实体 ----
  playerBullets = playerBullets.filter(b => !b.dead);
  spears = spears.filter(s => !s.dead);
  enemyBullets = enemyBullets.filter(b => !b.dead);
  enemies = enemies.filter(e => !e.dead);
  particles = particles.filter(p => !p.dead);
  rings = rings.filter(r => !r.dead);
  skinFx = skinFx.filter(f => !f.dead);
  // 装备系统实体清理
  playerThunders = playerThunders.filter(t => !t.dead);


  // ---- 波次推进（仅生存模式-经典/道具玩法；攻城玩法无波次；训练场无波次）----
  if (!trainingMode && gameMode === "survival" && playStyle !== "siege" && !miniBossHolding) {
    // 全部清空后间隔 3s 进入下一波
    if (spawnQueue.length === 0 && enemies.length === 0 && interWaveTimer <= 0) {
      interWaveTimer = CONFIG.wave.interWaveDelay;
    }

    // 卡波检测：敌人数量 < 5 且连续 10s 无变化 → 强制进入下一波
    if (enemies.length < CONFIG.wave.stuckEnemyThreshold) {
      if (enemies.length === lastStuckCount) {
        stuckTimer += dt;
      } else {
        lastStuckCount = enemies.length; // 数量发生变化，重新计时
        stuckTimer = 0;
      }
      if (stuckTimer >= CONFIG.wave.stuckTime) forceNextWave();
    } else {
      lastStuckCount = enemies.length;
      stuckTimer = 0;
    }
  }

  // ---- 死亡判定 ----
  if (player.hp <= 0) {
    /* 校准用：记一次"真死亡"（手动重开/中途退出不会走到这里） */
    try { if (window.ZR) window.ZR.deathCount = (window.ZR.deathCount || 0) + 1; } catch (e) {}
    // 死亡瞬间：黑漩的迷你漩涡随之炸裂消散（否则会冻结残留在收尾画面上）
    if (miniVortex) { miniVortex.explode(); miniVortex = null; }
    // 被漩涡接触吸死（暗夜鬼行）→ 专属死亡动画：先螺旋吸入正中心，再黑化，最后炸成碎片
    // R127：暗魇登场后本体同样是漩涡贴图，接触致死也应走这套专属动画（之前只认 vortex 阶段的标记）
    const suckedByVortex = vortexKillByContact && inNight() && darkVortex;
    if (suckedByVortex) {
      deathByVortex = true; // 死亡结算标题：「你被黑暗吞噬了……」
      vortexDeath = { t: 0, x0: player.x, y0: player.y, dark: 0 };
      // 动画总时长（吸入+黑化+炸裂停留）超出普通收尾的部分 → 结算画面与亮度缓降都要后移
      const V = CONFIG.night.vortex;
      vortexOutroExtra = Math.max(0, V.deathSuckTime + V.deathDarkTime + V.deathBoomHold - (CONFIG.outro.holdTime + CONFIG.outro.fadeTime));
    } else {
      vortexOutroExtra = 0; // 普通阵亡：按原节奏出结算
      deathByVortex = false;
    }
    vortexKillByContact = false;
    // 进入死亡收尾：战场继续播放（Boss 会继续朝玩家原地放招），最后才出结算讯息
    startOutro("dead");
    // 结算历史最高分并持久化（按当前模式/玩法各自的榜单）
    submitScore(currentScore());
    achCommitRun(); // 成就：本局成绩并入持久数据并结算
    // 结算页奖励（R115）：按玩法入账金点（0 奖励直接标记完成，按钮不等待滚动）
    settleGold = calcSettleGold();
    settleGoldT = 0; settleGoldShown = 0; settleGoldDone = settleGold <= 0; settleSparks.length = 0;
    if (settleGold > 0) walletAddGold(settleGold);
    // R117：炼狱结算红晶标（独立入账，与金点奖励并行）
    settlePurgCrystal = calcSettlePurgCrystal();
    if (settlePurgCrystal > 0) walletAddCrystal(CONFIG.purgatory.settleCrystal.rarity, settlePurgCrystal);
    purgCommitRecord(); // 刷新炼狱「经过波数」纪录（下一局起始波的上限）
    if (suckedByVortex) {
      playerDead = false; // 吸入动画期间仍绘制玩家本体（他正被拽向漩涡中心）
    } else {
      // 玩家球体炸成 30 个白色粒子
      for (let i = 0; i < CONFIG.player.deathParticles; i++) {
        const a = rand(0, TAU);
        const sp = rand(80, 320);
        particles.push(new Particle(player.x, player.y, Math.cos(a) * sp, Math.sin(a) * sp, 0.7, "#FFFFFF", 3));
      }
    }
    return;
  }

  // ---- 升级奖励（生存-经典玩法 / 攻城玩法）：暂停游戏展示三选一（训练场不弹）----
  if (!trainingMode && gameMode === "survival" && (playStyle === "classic" || playStyle === "siege") && pendingLevelUps > 0) {
    pendingLevelUps--;
    rewardChoices = pickRewards(3);
    state = STATE.LEVELUP;
  }
}

/* ============================================================
 * 收尾（死亡 / 胜利）：战场继续播放 → 画面亮度缓降 → 最后出结算讯息
 * ============================================================ */
function startOutro(kind) {
  state = STATE.OUTRO;
  outroTimer = 0;
  if (kind === "dead") {
    playerDead = true;      // 阵亡后不再绘制玩家本体（已炸成粒子）
    rollGameOverTitle();    // 抽定本次死亡标题（存活达标时可能是额外的宽慰语）
  }
}

// 收尾期间的画面亮度：holdTime 内保持全亮，随后平滑缓降到目标亮度
// （被漩涡吸死时动画更长：holdTime 加上 vortexOutroExtra，黑化全程保持全亮，不被压暗）
function outroBrightness() {
  const O = CONFIG.outro;
  const hold = O.holdTime + vortexOutroExtra;
  if (outroTimer <= hold) return 1;
  const k = clamp((outroTimer - hold) / O.fadeTime, 0, 1);
  const ease = k * k * (3 - 2 * k); // smoothstep：起步与收尾都不突兀
  return 1 - (1 - O.targetBrightness) * ease;
}

// 收尾期间的世界推进：敌怪照常行动（玩家死亡时 Boss 会继续对原地放招"鞭尸"），
// 但玩家本身冻结（不移动、不开火、不再结算受伤），也没有波次/经验逻辑
// 被漩涡吸死：抵达正中心后「在巨大的力量下炸成碎片」（比普通阵亡的量级明显更大）
function explodePlayerIntoFragments(x, y) {
  const V = CONFIG.night.vortex;
  for (let i = 0; i < V.deathFragments; i++) {
    const a = rand(0, TAU);
    const sp = rand(V.deathFragSpeedMin, V.deathFragSpeedMax);
    // 三色碎片：本体白 / 被巨力撕开的血色 / 暗影灰
    const col = i % 3 === 0 ? "#FFFFFF" : (i % 3 === 1 ? "#FF2A3C" : "#8A8A94");
    particles.push(new Particle(x, y, Math.cos(a) * sp, Math.sin(a) * sp, V.deathFragLife, col, rand(2, 5.5)));
  }
  // 两道冲击环：内环白、外环暗红（半径写死在特效对象里，与伤害无关）
  blastRings.push({ x, y, t: 0, life: 0.5, r: 180, color: "#FFFFFF" });
  blastRings.push({ x, y, t: 0, life: 0.75, r: 320, color: "#FF2A2A" });
  addShake(V.deathShakePower, V.deathShakeTime);
  sfxDarknessRoar();
}

// 黑化绘制（暗夜鬼行·被漩涡吸死专属）：叠在玩家本体之上——
// ① 身体被暗影逐渐吞没（黑色剪影 alpha 随进度）② 血红轮缘（最后一点生命感）
// ③ 向外生长的暗影光晕（把漩涡的「力量」具象成缠在身上的黑雾）
function drawVortexDarkening() {
  if (!vortexDeath || !darkVortex || !(vortexDeath.dark > 0)) return;
  const V = CONFIG.night.vortex;
  const p = vortexDeath.dark;
  const R = CONFIG.player.radius;
  ctx.save();
  // ③ 暗影光晕（先画，压在剪影下面）
  const auraR = R + V.deathDarkAura * p;
  const g = ctx.createRadialGradient(player.x, player.y, R * 0.4, player.x, player.y, auraR);
  g.addColorStop(0, "rgba(6,6,10,0.95)");
  g.addColorStop(0.55, "rgba(10,6,14,0.55)");
  g.addColorStop(1, "rgba(10,6,14,0)");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(player.x, player.y, auraR, 0, TAU); ctx.fill();
  // ① 身体压黑（不透明度随进度 → 最后完全成为暗影）
  ctx.globalAlpha = p * 0.92;
  ctx.fillStyle = "#0A0A0E";
  ctx.beginPath(); ctx.arc(player.x, player.y, R, 0, TAU); ctx.fill();
  // ② 血红轮缘（黑化越深越亮，炸裂前一刻最刺眼）
  ctx.globalAlpha = 0.35 + 0.65 * p;
  ctx.strokeStyle = "#FF2A3C";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(player.x, player.y, R + 1, 0, TAU); ctx.stroke();
  ctx.restore();
}

function updateOutro(dt) {
  playTime += dt;
  // —— 被漩涡吸死：螺旋吸入正中心 → 黑化 → 炸成碎片 ——
  // 吸入阶段：半径按 ease-in 收缩（越近越快，像被巨大的力量硬拽进去），同时绕中心旋转 deathSuckSpin 圈
  if (vortexDeath && darkVortex) {
    const V = CONFIG.night.vortex;
    vortexDeath.t += dt;
    const cx = darkVortex.x, cy = darkVortex.y;
    if (vortexDeath.t < V.deathSuckTime) {
      vortexDeath.dark = 0;
      const k = clamp(vortexDeath.t / V.deathSuckTime, 0, 1);
      const r0 = Math.hypot(vortexDeath.x0 - cx, vortexDeath.y0 - cy);
      const a0 = Math.atan2(vortexDeath.y0 - cy, vortexDeath.x0 - cx);
      const ang = a0 + V.deathSuckSpin * TAU * k;
      const r = r0 * (1 - k * k);
      player.x = cx + Math.cos(ang) * r;
      player.y = cy + Math.sin(ang) * r;
      // 被拖行时从身上甩出的碎屑
      if (Math.random() < 0.85) {
        const a = rand(0, TAU), sp = rand(40, 200);
        particles.push(new Particle(player.x, player.y, Math.cos(a) * sp, Math.sin(a) * sp, 0.5, "#FFFFFF", rand(1.5, 3)));
      }
    } else {
      // 黑化阶段：被巨大的力量攥在正中心，身体逐渐被暗影吞没（dark = 0→1 供绘制）
      const dk = clamp((vortexDeath.t - V.deathSuckTime) / V.deathDarkTime, 0, 1);
      vortexDeath.dark = dk;
      const tr = V.deathDarkTremble * dk; // 颤抖随黑化加深
      player.x = cx + rand(-tr, tr);
      player.y = cy + rand(-tr, tr);
      // 生命碎屑被从四周抽走、汇入身体（一半暗影灰、一半暗红）
      if (Math.random() < 0.9) {
        const a = rand(0, TAU), d = rand(50, 120), life = rand(0.18, 0.32);
        particles.push(new Particle(player.x + Math.cos(a) * d, player.y + Math.sin(a) * d,
          -Math.cos(a) * d / life, -Math.sin(a) * d / life, life,
          Math.random() < 0.5 ? "#1A1A22" : "#7A1420", rand(2, 4)));
      }
      if (dk >= 1) { // 黑化完成：炸成碎片，之后不再绘制玩家本体
        explodePlayerIntoFragments(cx, cy);
        vortexDeath = null;
        playerDead = true;
      }
    }
  }
  for (const b of playerBullets) b.update(dt);
  for (const b of enemyBullets) b.update(dt);
  for (const e of enemies) {
    e.update(dt);
    e.applyKnockback(dt);
    e.applyThrow(dt);     // 收尾期间投掷脉冲继续推进（只做视觉，伤害已冻结）
    if (e.frostTimer > 0) e.frostTimer -= dt; // 「寒冰屏障」减速倒计时
  }
  // 风暴战士落雷照常落下（收尾期间玩家冻结，只做视觉推进，不再结算伤害）
  updateStormStrikes(dt);
  for (const b of lightningBolts) b.update(dt);
  lightningBolts = lightningBolts.filter(b => !b.dead);
  // 皮肤受击特效照常播放（纯视觉）
  for (const f of skinFx) f.update(dt);
  skinFx = skinFx.filter(f => !f.dead);
  // 装备系统实体照常推进（收尾期间只做视觉延续）
  for (const t of playerThunders) t.update(dt);
  playerThunders = playerThunders.filter(t => !t.dead);
  for (const b of scytheBlades.slice()) b.update(dt);
  scytheBlades = scytheBlades.filter(b => !b.dead);
  // 局外武器等级实体照常推进（收尾期间只做视觉延续）
  for (const b of bladeThrows) b.update(dt);
  bladeThrows = bladeThrows.filter(b => !b.dead);
  for (const s of superLasers) s.update(dt);
  superLasers = superLasers.filter(s => !s.dead);
  for (const o of thunderOrbs) o.update(dt);
  thunderOrbs = thunderOrbs.filter(o => !o.dead);
  for (const b of vortexBolts) b.update(dt);
  vortexBolts = vortexBolts.filter(b => !b.dead);
  // R142：「地宫之砖」的环绕火珠 / 复仇毒炮收尾期间照常推进（视觉延续，与电球同口径）；
  //   迷你激光机关不再开火（firing 门控 state === PLAYING），本体跟随照常
  updateGongBrick(dt);
  if (gongTurret) gongTurret.segs = null;
  // R147：白饭发射器的饭粒 / 小肥鲸照常推进（收尾期间的伤害结算已在 hitEnemies 内门控 PLAYING）
  updateRice(dt);
  // R129：暗魇的招式实体在收尾期间继续推进（之前漏了 → 死亡瞬间射线/虚空弹/石头「戛然而止」）
  //   只做视觉延续，伤害已冻结（player.invincible 在收尾期间不消耗 / 玩家已炸碎）
  for (const r of anmianRays) r.update(dt);
  anmianRays = anmianRays.filter(r => !r.dead);
  for (const b of voidBolts) b.update(dt);
  voidBolts = voidBolts.filter(b => !b.dead);
  for (const r of devourRocks) r.update(dt);
  devourRocks = devourRocks.filter(r => !r.dead);
  // R141：收尾期间场景专属实体照常播放（之前只在 updatePlaying 里推进 → 玩家一死，
  //   鱼群弹 / 鲸冲冲击波 / 鲸冲拖尾 / 机关地宫的机关与弹体 就「戛然而止」卡在原地）。
  //   只做视觉推进：各实体的伤害判定内部都有 playerDead / invincible 闸门，收尾期间不会再次结算玩家伤害
  if (whaleFishes.length > 0) {
    for (const f of whaleFishes) f.update(dt);
    if (whaleFishes.some(f => f.dead)) whaleFishes = whaleFishes.filter(f => !f.dead);   // R141 收尾版：主体鱼消失 → 装饰鱼一起消失
  }
  if (whaleFx.length > 0) {
    for (const s of whaleFx) s.t += dt;
    if (whaleFx.some(s => s.t >= s.life)) whaleFx = whaleFx.filter(s => s.t < s.life);
  }
  if (whaleTrail.length > 0) {
    for (const s of whaleTrail) s.t += dt;
    if (whaleTrail.some(s => s.t >= s.life)) whaleTrail = whaleTrail.filter(s => s.t < s.life);
  }
  if (gongMechs.length > 0 || gongShots.length > 0) updateDungeon(dt);
  updateWeather(dt);   // R141：飘雪 / 下雨 / 水面涟漪也照常下落（否则死亡瞬间整片雪花定格，很出戏）
  playerBullets = playerBullets.filter(b => !b.dead);
  enemyBullets = enemyBullets.filter(b => !b.dead);
  enemies = enemies.filter(e => !e.dead);
}

function update(dt) {
  globalTime += dt;
  frameId++; // 判定网格按帧重建（见「判定加速层」）
  if (exitNoticeT > 0) exitNoticeT = Math.max(0, exitNoticeT - dt); // 「退出游戏」失败提示倒计时
  updatePurgatoryMenu(dt); // R117：首页「普通 / 炼狱」滑块动画 + 未解锁提示倒计时
  updatePurgEdgeFx(dt);    // R118：选中炼狱时的边缘红光粒子（首页 / 玩法子页）
  updateStartWavePrompt(dt); // R117：起始波输入弹窗计时 + 提示倒计时
  updatePageTips();       // R122：首次进入装备页 / 成就页 → 弹引导信息框

  // 屏幕震动衰减（线性）
  if (shakeTime > 0) {
    shakeTime -= dt;
    if (shakeTime <= 0) shakeStrength = 0;
  }

  switch (state) {
    case STATE.PLAYING:
      updatePlaying(dt);
      break;
    case STATE.PAUSED:
    case STATE.LEVELUP:
      // 暂停/升级选择：完全冻结游戏逻辑（特效也保持静止）
      break;
    case STATE.OUTRO:
      // 死亡/胜利收尾：战场继续播放，亮度缓降，结束后进入结算讯息
      outroTimer += dt;
      updateOutro(dt);
      if (outroTimer >= CONFIG.outro.holdTime + CONFIG.outro.fadeTime + vortexOutroExtra) {
        state = STATE.GAME_OVER;
      }
      break;
    case STATE.GAME_OVER:
      // 结算页：奖励数字滚动 + 金粒子动画（其余界面静止）
      updateSettleReward(dt);
      break;
    case STATE.ANMIAN_END:
      // R131：暗魇败亡收尾（泛白隐去 → 大字 → 30s 奖励雨 → 回首页）
      updateAnmianEnding(dt);
      break;
    // START / VICTORY 状态下无游戏逻辑更新
  }

  // 特效在任何状态下都继续播放（死亡粒子飞散等）；暂停/升级选择时完全冻结
  if (state !== STATE.PAUSED && state !== STATE.LEVELUP) {
    updateAchPopups(dt); // 成就解锁卡片：滑入 / 打钩 / 停留 3s / 滑出
    if (descModal) descModal.t += dt; // R133：装备页「全文信息框」淡入
    if (equipMsgTimer > 0) equipMsgTimer -= dt; // 装备页警告文案倒计时
    // 装备页武器升级子页的提示文案倒计时
    if (equipUpMsgTimer > 0) equipUpMsgTimer -= dt;
    // 晶标兑换页的兑换结果提示倒计时
    if (exchangeMsgTimer > 0) exchangeMsgTimer -= dt;
    // 挂件栏位确认框：确认所需金点不足时的提示倒计时
    if (slotMsgTimer > 0) slotMsgTimer -= dt;
    // 幻影护符瞬移后的镜头平滑过渡推进（t >= dur 即结束，镜头重新锁回玩家）
    if (camFx) { camFx.t += dt; if (camFx.t >= camFx.dur) camFx = null; }
    for (const p of particles) p.update(dt);
    for (const r of rings) r.update(dt);
    for (const s of swings) s.update(dt);
    for (const b of beams) b.update(dt);
    for (const w of swordWaves) w.update(dt);
    for (const m of frostMists) m.update(dt);   // R122 凛冽：冰雾
    for (const w of frostWaves) w.update(dt);  // R122 凛冽：玩家寒霜波
    for (const t of damageTexts) t.update(dt);
    for (const f of frostBursts) f.t += dt; // 寒冰屏障冰爆：纯视觉扩散环
    for (const b of blastRings) b.t += dt;  // 幻灵自爆冲击环：纯视觉扩散环
    for (const b of spearBooms) b.t += dt;  // 长矛沿途爆炸冲击环：纯视觉扩散环
    particles = particles.filter(p => !p.dead);
    rings = rings.filter(r => !r.dead);
    swings = swings.filter(s => !s.dead);
    beams = beams.filter(b => !b.dead);
    swordWaves = swordWaves.filter(w => !w.dead);
    frostMists = frostMists.filter(m => !m.dead);
    frostWaves = frostWaves.filter(w => !w.dead);
    damageTexts = damageTexts.filter(t => !t.dead);
    frostBursts = frostBursts.filter(f => f.t < f.life);
    blastRings = blastRings.filter(b => b.t < b.life);
    spearBooms = spearBooms.filter(b => b.t < b.life);
  }
}

/* ============================================================
 * 渲染
 * ============================================================ */

/* ---------------- 加法泛光（贴图光晕，廉价实现） ----------------
 * 思路（移植自「特效试验场」Demo）：启动时把色相环上的光晕一次性预渲染成贴图，
 * 每帧只做 drawImage + globalCompositeOperation='lighter' —— 不碰 shadowBlur、
 * 不每帧新建渐变。相比 shadowBlur 便宜约一个数量级（2026-10-09 实测 1.30ms → 0.57ms）。
 * ------------------------------------------------------------------ */
// 各小怪泛光取色（= 该小怪自身主色，取自各自 draw() 里的颜色常量）
const ENEMY_GLOW_HEX = {
  chaser:     "#FF2A3C", // 追猎者：红
  shooter:    "#FF2A3C", // 射手：红
  shooterBlue:"#4A9BFF", // 射手·蓝色变种（灭生灾虫召唤）
  dasher:     "#FF4136", // 飞驰怪：红橙
  bladedancer:"#CFEFFF", // 镰刀舞者：冰蓝
  snowflake:  "#BFE9FF", // 雪花精：冰蓝
  storm:      "#2A6BD8", // 风暴战士：深蓝
  phantom:    "#FF2A2A", // 幻灵：红眼
  piranha:    "#4A9BFF", // 食人鱼：海蓝
  titan:      "#C724B5"  // 巨怪：紫红
  // Boss（type = "boss" / "worm"）不登记 → glowHueOf() 返回 null → 不发光
};
// 十六进制 → 色相（度）；光晕的实际饱和度/亮度统一取 CONFIG.fx.glowSat / glowLight
function hexHue(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d === 0) return 0;
  let h;
  if (mx === r) h = ((g - b) / d) % 6;
  else if (mx === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return ((h * 60) % 360 + 360) % 360;
}
const ENEMY_GLOW_HUE = {};
for (const k in ENEMY_GLOW_HEX) ENEMY_GLOW_HUE[k] = hexHue(ENEMY_GLOW_HEX[k]);
// 玩家子弹的泛光色相改为「逐弹计算」（见 PlayerBullet.glowHue = hexHue(this.color)）：
// 霰弹枪 = 橙黄、粒子枪 = 淡青；只有没登记颜色的子弹（炸弹道具）才回退到这里的默认色相。
const DEFAULT_BULLET_GLOW_HUE = hexHue(CONFIG.weapons.particle.bulletColor);
// 闪电（风暴战士亡语落雷 / 雷霆万钧）推进头光晕色相：沿用原 shadowColor #CFEFFF
const BOLT_GLOW_HUE = hexHue("#CFEFFF");

// 色相环光晕贴图：下标 0..glowHueSteps-1 = 各色相，最后一张 = 纯白
const GLOW_SPRITES = [];
function buildGlowSprites() {
  const F = CONFIG.fx;
  if (GLOW_SPRITES.length) return;
  const size = F.glowSpriteSize, h = size / 2;
  for (let i = 0; i <= F.glowHueSteps; i++) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = size;
    const g = cv.getContext("2d");
    const color = (a) => (i === F.glowHueSteps
      ? "rgba(255,255,255," + a + ")"
      : "hsla(" + (i * 360 / F.glowHueSteps) + "," + F.glowSat + "%," + F.glowLight + "%," + a + ")");
    const rg = g.createRadialGradient(h, h, 0, h, h, h);
    // 中间档比 Demo 更亮：Demo 靠「拖尾逐帧累积」抬亮度，游戏每帧清屏重画，光晕只画一次
    rg.addColorStop(0.00, color(1));
    rg.addColorStop(0.18, color(0.8));
    rg.addColorStop(0.45, color(0.3));
    rg.addColorStop(0.72, color(0.07));
    rg.addColorStop(1.00, color(0));
    g.fillStyle = rg;
    g.fillRect(0, 0, size, size);
    GLOW_SPRITES.push(cv);
  }
}
buildGlowSprites();

function glowSpriteIndex(hueDeg) {
  const n = CONFIG.fx.glowHueSteps;
  return Math.round((((hueDeg % 360) + 360) % 360) / (360 / n)) % n;
}
function drawGlowSprite(hueDeg, x, y, size, alpha) {
  const sp = GLOW_SPRITES[glowSpriteIndex(hueDeg)];
  if (!sp) return;
  ctx.globalAlpha = alpha;
  ctx.drawImage(sp, x - size / 2, y - size / 2, size, size);
  ctx.globalAlpha = 1;
}
function glowColorStr(hueDeg, alpha) {
  const F = CONFIG.fx;
  return "hsla(" + hueDeg + "," + F.glowSat + "%," + F.glowLight + "%," + alpha + ")";
}

// —— 泛光层：玩家子弹（粒子枪 / 霰弹枪）+ 全体小怪（不含 Boss）——
// 整层只切换一次合成模式（'lighter'），批量 drawImage；调用点在实体绘制之前（光晕垫在实体之下）。
function drawGlowLayer() {
  const F = CONFIG.fx;
  if (!F.glow) return;
  ctx.globalCompositeOperation = "lighter";
  // 1) 玩家子弹：短拖尾 + 光晕（拖尾 / 光晕色相跟随弹体：霰弹枪 = 橙黄，粒子枪 = 淡青）
  //    按色相分组批量描边，避免整层统一成淡青
  //    R135：玩家子弹的泛光跟随「武器特效不透明度」——否则弹幕变淡了，底下的光晕还亮着
  if (F.glowBullet) {
    const wfx = weaponFxAlpha();
    ctx.lineCap = "round";
    ctx.lineWidth = F.glowBulletTrailWidth;
    const byHue = new Map();
    for (const b of playerBullets) {
      // 无 glowHue 的子弹（炸弹道具 BombBullet）沿用粒子枪的淡青（与改造前一致）
      const h = (b.glowHue != null) ? b.glowHue : DEFAULT_BULLET_GLOW_HUE;
      let arr = byHue.get(h);
      if (!arr) { arr = []; byHue.set(h, arr); }
      arr.push(b);
    }
    for (const [hue, arr] of byHue) {
      ctx.strokeStyle = glowColorStr(hue, 0.85 * wfx);
      ctx.beginPath();
      for (const b of arr) {
        ctx.moveTo(b.x - b.vx * F.glowBulletTrail, b.y - b.vy * F.glowBulletTrail);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();
    }
    for (const b of playerBullets) {
      const h = (b.glowHue != null) ? b.glowHue : DEFAULT_BULLET_GLOW_HUE;
      drawGlowSprite(h, b.x, b.y, b.r * F.glowBulletSizeMult, F.glowBulletAlpha * wfx);
    }
  }
  // 2) 小怪光晕（颜色随各自主色，色相带随机浮动；Boss 的 glowHueOf() 返回 null 被跳过）
  for (const e of enemies) {
    const hue = e.glowHueOf();
    if (hue === null) continue;
    const pulse = 1 + F.glowPulse * Math.sin(globalTime * F.glowPulseSpeed + e._glowSeed);
    drawGlowSprite(hue, e.x, e.y, e.r * F.glowRadiusMult * pulse, F.glowAlpha);
  }
  // 3) 小怪死亡粒子（发光弹片）：光晕取粒子自身色相，随生命衰减 —— 垫在粒子亮核之下
  if (F.glowParticle) {
    for (const p of particles) {
      if (p.glowHue === null) continue;
      const k = p.life / p.maxLife;
      drawGlowSprite(p.glowHue, p.x, p.y, p.baseR * F.glowParticleSizeMult * (0.55 + k * 0.45), F.glowParticleAlpha * k);
    }
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

// —— 战场背景黯淡圆（按当前战场尺寸随开局重建，固定不动）——
const arenaDots = [];
// 彩虹 7 色（色相）：霓虹之灵 Boss 战时装饰圆从中随机取色
const RAINBOW_HUES = [0, 30, 60, 120, 180, 240, 285];
function rebuildArenaDots() {
  const A = CONFIG.arena;
  arenaDots.length = 0;
  // 数量随战场面积等比缩放（保证与常规战场的疏密一致；攻城玩法战场大得多）
  const n = Math.max(1, Math.round(A.bgDots * (A.width * A.height) / (DEFAULT_ARENA.width * DEFAULT_ARENA.height)));
  for (let i = 0; i < n; i++) {
    arenaDots.push({
      x: rand(0, A.width),
      y: rand(0, A.height),
      r: rand(A.bgDotRadiusMin, A.bgDotRadiusMax),
      alpha: rand(A.bgDotAlphaMin, A.bgDotAlphaMax), // 装饰圆不透明度（CONFIG.arena.bgDotAlphaMin/Max）
      hue: RAINBOW_HUES[Math.floor(rand(0, RAINBOW_HUES.length))] // 每个圆固定取一种彩虹色
    });
  }
}
rebuildArenaDots();

/* ============================================================
 * 场景系统（第 109 轮）：默认地图 / 冰雪天 / 机关地宫
 *   · 仅「经典玩法 / 道具玩法 / 暗夜鬼行」有场景池；攻城玩法直接开局
 *   · 解锁条件按「对应玩法自己的最高分」判定
 *   · 场景只改变战场表现与规则，不改变玩法框架（波次 / 结算 / 奖励池等照旧）
 * ============================================================ */
const DEFAULT_SCENE_ID = "default";
const SCENES = [
  {
    id: "default", name: "默认地图",
    desc: "空无一物的战场，最纯粹的生存体验。",
    unlock: () => true
  },
  {
    id: "snow", name: "冰雪天",
    desc: "深蓝寒原，全程冷冻，踩在结冰的湖面上，对付强劲的敌人。",
    unlock: (m) => (highScores[m] || 0) >= CONFIG.scene.snow.unlockScore
  },
  {
    id: "island", name: "海岛",
    desc: "出海远洋，寻找远方岛屿上的宝藏——下水前记得换气。",
    unlock: (m) => (highScores[m] || 0) >= CONFIG.scene.island.unlockScore
  },
  {
    id: "gong", name: "机关地宫",
    desc: "寻找藏着机关的房间，通过考验领取地宫之主的恩赐。",
    unlock: (m) => (highScores[m] || 0) >= CONFIG.scene.gong.unlockScore
  }
];
function sceneById(id) { return SCENES.find(s => s.id === id) || SCENES[0]; }
// 该玩法是否使用场景池（攻城玩法没有场景；R131：暗夜鬼行也取消场景选择，固定默认地图）
function modeHasScenes(modeId) { return modeId === "classic" || modeId === "item"; }
function scenesForMode(modeId) { return modeHasScenes(modeId) ? SCENES : null; }
function sceneUnlocked(id, modeId) { return !!sceneById(id).unlock(modeId); }

let sceneId = DEFAULT_SCENE_ID;                 // 本局场景
let sceneSelectFor = "classic";                 // 场景选择页当前对应的玩法 id
// 各玩法上次选的场景（本会话内记忆；新会话回到默认地图）
const scenePick = { classic: DEFAULT_SCENE_ID, item: DEFAULT_SCENE_ID, night: DEFAULT_SCENE_ID };
function sceneIs(id) { return sceneId === id; }
// R134：某玩法「应该」用的场景 —— 唯一口径。
//   · 场景池玩法（经典 / 道具）：取该玩法上次选的场景，未解锁则退回默认地图
//   · 无场景玩法（攻城 / 暗夜 / 训练场 / 测试场 …）：一律默认地图，绝不沿用上一局
//   开局（startRun → resetGame）与场景页进入（enterMode）共用这一份，避免两处判断走样。
function sceneOwnSceneId(style) {
  if (!modeHasScenes(style)) return DEFAULT_SCENE_ID;
  const sc = scenePick[style] || DEFAULT_SCENE_ID;
  return sceneUnlocked(sc, style) ? sc : DEFAULT_SCENE_ID;
}


// —— 运行时场景数据（每局开局重建）——
let snowLakes = [];        // 结冰湖泊 { x, y, r, a }
let gongRooms = [];        // 房间 { i, j, cx, cy, mech }
let gongMechs = [];        // 机关（DungeonMech）
let gongShots = [];        // 机关弹体（火珠 / 剧毒导弹）
let gongSpawnRoom = null;  // 出生房间
let gongL = null;          // 机关地宫网格布局缓存
// 冰雪天湖泊层：整层画进离屏缓冲再统一合成（保证湖泊重叠处颜色不变深）
let snowLakeCanvas = null, snowLakeCtx = null;
// 海岛：所有岛屿（islands[0] = 出生岛，其余是散落的小岛）；每个岛自带装饰列表
let islands = [];
let breathTimer = 0;        // 玩家在水中连续停留时间 (s)
let mermanTimer = 0;        // 「鱼人」buff 剩余时间 (s)：潜水装置（海岛场景专属）
// 海面覆盖层：整层画进离屏缓冲再统一合成（图层位于玩家 / 敌怪 / 弹幕之上）
let islandWaterCanvas = null, islandWaterCtx = null;

// 战场底色 / 装饰圆颜色（场景会覆盖）
function sceneBgColor() { return sceneIs("snow") ? CONFIG.scene.snow.bgColor : (sceneIs("island") ? CONFIG.scene.island.bgColor : (sceneIs("gong") ? CONFIG.scene.gong.voidColor : CONFIG.arena.bgColor)); }
function sceneDotColor() { return sceneIs("snow") ? CONFIG.scene.snow.dotColor : (sceneIs("island") ? CONFIG.scene.island.dotColor : "#FFFFFF"); }
function sceneShowsDots() { return !sceneIs("gong"); }   // 机关地宫不画装饰圆（会被房间盖住，白费性能）

// 玩家出生点：机关地宫落在出生房间正中心（不会卡在墙里），其余场景落在战场正中
function sceneSpawnPos() {
  if (sceneIs("gong") && gongSpawnRoom) return { x: gongSpawnRoom.cx, y: gongSpawnRoom.cy };
  return { x: CONFIG.arena.width / 2, y: CONFIG.arena.height / 2 };
}
// 金点存在时间（冰雪天：翻倍；海岛：掉在水里的减半）
function goldLife(x, y) {
  let k = sceneIs("snow") ? CONFIG.scene.snow.coinLifeMult : 1;
  if (sceneIs("island") && x !== undefined && islandWaterAt(x, y)) k *= CONFIG.scene.island.goldLifeMult;
  return CONFIG.currency.gold.life * k;
}
// 刷新位置是否合法（机关地宫：只允许落在房间或走廊里）
function sceneAllowsSpawn(x, y) { return !sceneIs("gong") || gongWalkable(x, y); }
// 玩家是否站在结冰湖泊上（冰雪天：改了加速度与阻尼）
function snowLakeAt(x, y) {
  for (const l of snowLakes) if (dist(x, y, l.x, l.y) <= l.r) return l;
  return null;
}

/* —— 海岛：岛屿布局与查询 —— */
// islands[0] = 出生岛（战场正中，半径 spawnIslandR）；其余为散落的小岛（各含装饰与晶标）
// 岛与岛之间保证「边缘间距 ≥ isleMinDist」，小岛不越出战场（留 isleEdgePad）
function buildIslands() {
  const I = CONFIG.scene.island, A = CONFIG.arena;
  islands = [];
  const cx = A.width / 2, cy = A.height / 2;
  islands.push({
    x: cx, y: cy, r: I.spawnIslandR, spawn: true,
    dots: buildIsleDots(cx, cy, I.spawnIslandR),
    decos: buildIsleDecos(cx, cy, I.spawnIslandR)
  });
  let guard = 0;
  while (islands.length < 1 + I.isleCount && guard < 6000) {
    guard++;
    const r = rand(I.isleRadiusMin, I.isleRadiusMax);
    const x = rand(I.isleEdgePad + r, A.width - I.isleEdgePad - r);
    const y = rand(I.isleEdgePad + r, A.height - I.isleEdgePad - r);
    let ok = true;
    for (const o of islands) {
      if (dist(x, y, o.x, o.y) < o.r + r + I.isleMinDist) { ok = false; break; }
    }
    if (!ok) continue;
    islands.push({ x: x, y: y, r: r, spawn: false, dots: buildIsleDots(x, y, r), decos: buildIsleDecos(x, y, r) });
  }
}
// 岛上的背景装饰圆（数量按面积 × dotPerIsleArea；只在岛心一带，避开最外圈过渡带）
function buildIsleDots(x, y, r) {
  const I = CONFIG.scene.island, out = [];
  const n = Math.round(Math.PI * r * r * I.dotPerIsleArea);
  for (let i = 0; i < n; i++) {
    const a = rand(0, TAU), d = Math.sqrt(Math.random()) * (r * 0.9);
    out.push({ x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, r: rand(I.dotMinR, I.dotMaxR), alpha: I.dotAlpha * rand(0.55, 1.25) });
  }
  return out;
}
// 岛上的装饰（海螺 / 贝壳 / 海星）：贴图绘制，色相随机化（按 decoHueStep 均分 + 抖动）
function buildIsleDecos(x, y, r) {
  const I = CONFIG.scene.island, out = [];
  const kinds = ["conch", "starfish", "shell"];
  const n = Math.max(1, Math.round(r / 110 * I.decoDensity));
  for (let i = 0; i < n; i++) {
    const a = rand(0, TAU), d = Math.sqrt(Math.random()) * (r * 0.86);
    out.push({
      kind: kinds[Math.floor(rand(0, kinds.length)) % kinds.length],
      x: x + Math.cos(a) * d, y: y + Math.sin(a) * d,
      size: I.decoSize * rand(0.72, 1.3),
      hue: (i * I.decoHueStep + rand(-12, 12) + 360) % 360,
      rot: rand(0, TAU),
      cv: null
    });
  }
  return out;
}
// 装饰贴图的色相随机化：把原图先画进离屏画布，用 "color" 混合抹上目标色相（保留原图明暗），
// 再用 destination-in 按原图 alpha 裁掉背景 → 得到一张「同形状、换了颜色」的贴图（每件只做一次）
function isleDecoCanvas(deco) {
  const img = IMG[deco.kind];
  if (!img || !img.complete || !img.naturalWidth || !img.naturalHeight) return null;
  if (deco.cv) return deco.cv;
  const s = Math.max(2, Math.ceil(deco.size));
  const cv = document.createElement("canvas");
  cv.width = s; cv.height = s;
  const g = cv.getContext("2d");
  const k = Math.min(s / img.naturalWidth, s / img.naturalHeight);
  const w = img.naturalWidth * k, h = img.naturalHeight * k;
  g.drawImage(img, (s - w) / 2, (s - h) / 2, w, h);
  g.globalCompositeOperation = "color";
  g.fillStyle = hslColor(deco.hue, 72, 52);
  g.fillRect(0, 0, s, s);
  g.globalCompositeOperation = "destination-in";
  g.drawImage(img, (s - w) / 2, (s - h) / 2, w, h);
  g.globalCompositeOperation = "source-over";
  deco.cv = cv;
  return cv;
}
// 点所在的岛（含岛缘过渡带）；不在任何岛上 → null
function islandAt(x, y) {
  for (const s of islands) if (dist(x, y, s.x, s.y) <= s.r) return s;
  return null;
}
// 是否站在岛上（陆地上）：岛上的一切都算陆地（含岛缘过渡带）
function islandOnLand(x, y) { return !!islandAt(x, y); }
// 是否在水里：岛外全都是海（没有岛屿数据时恒为 false → 非海岛场景零开销）
function islandWaterAt(x, y) {
  if (islands.length === 0) return false;
  return !islandAt(x, y);
}
// 小岛晶标刷新池：难度 ≥ hardDiff 时紫色才「加入池子」（只是有概率，不是必然刷紫）
function islandCrystalPool() {
  const I = CONFIG.scene.island;
  return difficulty >= I.hardDiff ? ["white", "blue", "purple"] : ["white", "blue"];
}
function rollIslandCrystalRarity() {
  const pool = islandCrystalPool();
  return pool[Math.floor(rand(0, pool.length)) % pool.length];
}
// 每座小岛上投放 1 颗晶标（出生岛没有）——必须在 resetGame 末尾投放（中段会清空 currencyDrops）
function spawnIslandCrystals() {
  for (const s of islands) {
    if (s.spawn) continue;
    const a = rand(0, TAU), d = Math.sqrt(Math.random()) * s.r * 0.5;
    currencyDrops.push(new CrystalDrop(s.x + Math.cos(a) * d, s.y + Math.sin(a) * d, rollIslandCrystalRarity()));
  }
}
// 玩家在水中的呼吸 / 窒息：连续潜 breathTime 秒（肺活量训练每级 +breathStep）后开始窒息；
// 「鱼人」buff 期间可以自由水下呼吸。窒息时暂停生命自然恢复（regenBlocked）并每秒掉 suffocateDps
function updateIslandScene(dt) {
  const I = CONFIG.scene.island;
  if (mermanTimer > 0) mermanTimer -= dt;
  if (playerDead) { suffocating = false; breathTimer = 0; return; }
  const inWater = islandWaterAt(player.x, player.y);
  if (!inWater || mermanTimer > 0) { suffocating = false; breathTimer = 0; return; }
  breathTimer += dt;
  const limit = I.breathTime + player.mods.breathBonus;
  if (breathTimer <= limit) { suffocating = false; return; }
  suffocating = true;
  if (!DEV.on) player.hp -= I.suffocateDps * dt;
  player.suffAcc += I.suffocateDps * dt;
  if (player.suffAcc >= I.suffocateTextEvery) {
    const n = Math.floor(player.suffAcc / I.suffocateTextEvery) * I.suffocateTextEvery;
    player.suffAcc -= n;
    damageTexts.push(new DamageText(player.x + rand(-10, 10), player.y - 30, DEV.on ? 0 : Math.round(n), I.suffocateColor, { scale: 0.9 }));
  }
}
// 玩家上方的呼吸提示：「距离窒息 - 时间」/「已窒息 - 时间」（字号与格式同 buff 列表）
function drawBreathHint() {
  if (!sceneIs("island") || playerDead || mermanTimer > 0) return;
  if (!islandWaterAt(player.x, player.y)) return;
  const B = CONFIG.buffs, I = CONFIG.scene.island;
  const limit = I.breathTime + player.mods.breathBonus;
  const text = suffocating
    ? "已窒息 - " + (breathTimer - limit).toFixed(1) + B.timeUnit
    : "距离窒息 - " + Math.max(0, limit - breathTimer).toFixed(1) + B.timeUnit;
  ctx.save();
  ctx.font = B.fontSize + "px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const y = player.y - I.breathOffsetY;
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(0,0,0,0.8)";
  ctx.strokeText(text, player.x, y);
  ctx.fillStyle = suffocating ? "#FF5A5A" : I.suffocateColor;
  ctx.fillText(text, player.x, y);
  ctx.restore();
}

// —— 海岛：岛屿本体（背景层）——
// 岛心实色 → 岛缘色 → 透明：与海面（水层羽化挖洞）双向渐隐，实现「岛与水颜色平滑过渡」
function drawIslandScene() {
  const I = CONFIG.scene.island;
  const edgeRgb = hexToRgb(I.islandEdge);
  for (const s of islands) {
    const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
    g.addColorStop(0, I.islandColor);
    g.addColorStop(Math.max(0, 1 - I.shoreWidth), I.islandColor);
    g.addColorStop(Math.max(0.01, 1 - I.shoreWidth * 0.45), I.islandEdge);
    g.addColorStop(1, "rgba(" + edgeRgb[0] + "," + edgeRgb[1] + "," + edgeRgb[2] + ",0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, TAU); ctx.fill();
  }
  // 背景装饰圆（偏暗沙色，稀疏铺在岛心一带）
  ctx.fillStyle = I.islandEdge;
  for (const s of islands) for (const d of s.dots) {
    ctx.globalAlpha = d.alpha;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // 海螺 / 贝壳 / 海星（贴图 + 色相随机化；图未就绪时画同色小圆兜底）
  for (const s of islands) for (const d of s.decos) {
    const cv = isleDecoCanvas(d);
    if (cv) {
      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.rot);
      ctx.drawImage(cv, -cv.width / 2, -cv.height / 2);
      ctx.restore();
    } else {
      ctx.fillStyle = hslColor(d.hue, 70, 60);
      ctx.beginPath(); ctx.arc(d.x, d.y, d.size * 0.32, 0, TAU); ctx.fill();
    }
  }
  // R138-b：大肥鲸本体画在海岛之上（装饰都画完之后），但仍早于海水覆盖层
  drawWhaleAbove();
}

// —— 海岛：海面覆盖层（在玩家 / 敌怪 / 弹幕之上）——
// 与冰雪天湖泊同一套「离屏缓冲 + 整层统一 alpha 合成」：缓冲里铺满不透明水色，
// 再用 destination-out 以径向渐变挖出岛屿（羽化边界 → 岛与水过渡平滑），最后整体按 waterAlpha 合成一次
function drawIslandWater() {
  const I = CONFIG.scene.island, A = CONFIG.arena;
  const w = Math.max(1, Math.round(W)), h = Math.max(1, Math.round(H));
  if (!islandWaterCanvas || islandWaterCanvas.width !== w || islandWaterCanvas.height !== h) {
    islandWaterCanvas = document.createElement("canvas");
    islandWaterCanvas.width = w;
    islandWaterCanvas.height = h;
    islandWaterCtx = islandWaterCanvas.getContext("2d");
  }
  const g = islandWaterCtx;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalCompositeOperation = "source-over";
  g.clearRect(0, 0, w, h);
  g.fillStyle = I.waterColor;
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = "destination-out";
  for (const s of islands) {
    const sp = worldToScreen(s.x, s.y);
    const rr = s.r * viewZoom;
    if (sp.x + rr < -20 || sp.x - rr > w + 20 || sp.y + rr < -20 || sp.y - rr > h + 20) continue;
    const grad = g.createRadialGradient(sp.x, sp.y, rr * (1 - I.shoreWidth), sp.x, sp.y, rr);
    grad.addColorStop(0, "rgba(0,0,0,1)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grad;
    g.beginPath(); g.arc(sp.x, sp.y, rr, 0, TAU); g.fill();
  }
  g.globalCompositeOperation = "source-over";
  // ⚠️ 必须先切回「屏幕坐标系」再贴：本函数在世界变换（translate+scale）里调用，
  //    直接 drawImage(buf,0,0) 会被画到世界原点（跑到屏幕外 → 表现为「整层水都不见了」）
  const dpr = window.devicePixelRatio || 1;
  const tl = worldToScreen(0, 0), br = worldToScreen(A.width, A.height);
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalAlpha = I.waterAlpha;
  ctx.beginPath();
  ctx.rect(tl.x, tl.y, br.x - tl.x, br.y - tl.y); // 只盖战场内部：战场之外保持纯黑
  ctx.clip();
  ctx.drawImage(islandWaterCanvas, 0, 0, w, h);
  ctx.restore();
}

/* ============================================================
 * R136：炼狱专属天气层（纯视觉，不参与任何判定）
 *   · 冰雪天 → 飘雪：屏幕空间白点，尺寸 / 不透明度 / 横向摆动各不相同 → 温柔地飘
 *   · 海岛   → 下雨：整屏压暗模拟天色黯淡 + 斜向雨丝 + 落水涟漪
 *               涟漪按「世界坐标」锚定（镜头移动时不会跟着飘），且只有真正落在水面上才起
 *   只在炼狱模式（purgatoryRun）下开启；普通模式的这两个场景保持原样。
 * ============================================================ */
let snowFlakes = [];      // 飘雪粒子（屏幕空间）
let rainDrops = [];       // 雨丝（屏幕空间）
let rainRipples = [];     // 雨滴落水涟漪（世界坐标 { x, y, t }）
let rainRippleTimer = 0;  // 下一滴「点雨」的倒计时
function weatherSnowOn() { return purgatoryRun && sceneIs("snow"); }
function weatherRainOn() { return purgatoryRun && sceneIs("island"); }
function buildSnowFlakes() {
  const S = CONFIG.scene.snow.weather, out = [];
  for (let i = 0; i < S.count; i++) {
    out.push({
      x: rand(0, Math.max(1, W)), y: rand(0, Math.max(1, H)),
      r: rand(S.sizeMin, S.sizeMax),                 // 半径差异 = 远近感
      spd: rand(S.speedMin, S.speedMax),             // 下落速度
      amp: Math.max(2, S.driftAmp + rand(-S.driftAmpVar, S.driftAmpVar)), // 横向摆幅
      sw: Math.max(0.05, S.driftSpeed + rand(-S.driftSpeedVar, S.driftSpeedVar) * 0.5), // 摆动频率
      ph: rand(0, TAU),                              // 摆动相位（互不同步）
      a: rand(S.alphaMin, S.alphaMax)                // 不透明度
    });
  }
  return out;
}
function buildRainDrops() {
  const R = CONFIG.scene.island.rain, out = [];
  for (let i = 0; i < R.count; i++) {
    out.push({
      x: rand(-80, Math.max(1, W) + 80), y: rand(0, Math.max(1, H)),
      spd: rand(R.speedMin, R.speedMax),
      len: rand(R.lenMin, R.lenMax),
      a: rand(R.alphaMin, R.alphaMax)
    });
  }
  return out;
}
function updateWeather(dt) {
  const snowOn = weatherSnowOn(), rainOn = weatherRainOn();
  // —— 飘雪 ——
  if (snowOn) {
    if (!snowFlakes.length) snowFlakes = buildSnowFlakes();
    const S = CONFIG.scene.snow.weather;
    for (const f of snowFlakes) {
      f.y += f.spd * dt;
      f.ph += f.sw * dt;
      if (f.y > H + S.resetBelow) { f.y = -S.resetBelow; f.x = rand(0, Math.max(1, W)); } // 落到底 → 从顶上再来
    }
  } else if (snowFlakes.length) snowFlakes = [];
  // —— 下雨 + 涟漪 ——
  if (rainOn) {
    if (!rainDrops.length) rainDrops = buildRainDrops();
    const R = CONFIG.scene.island.rain;
    for (const d of rainDrops) {
      d.y += d.spd * dt;
      d.x += R.driftX * dt;
      if (d.y > H + R.resetBelow) { d.y = -R.resetBelow; d.x = rand(-80, Math.max(1, W) + 80); }
      if (d.x < -120) d.x = W + 80; else if (d.x > W + 120) d.x = -80;
    }
    rainRippleTimer -= dt;
    while (rainRippleTimer <= 0) {
      rainRippleTimer += Math.max(0.005, R.rippleEvery);
      if (rainRipples.length >= R.rippleMax) break;
      const wpt = screenToWorld(rand(0, Math.max(1, W)), rand(0, Math.max(1, H)));
      if (!islandWaterAt(wpt.x, wpt.y)) continue;      // 只有落在水面上的雨滴才起涟漪
      rainRipples.push({ x: wpt.x, y: wpt.y, t: 0 });
    }
  } else {
    if (rainDrops.length) rainDrops = [];
    if (rainRipples.length) rainRipples = [];
    rainRippleTimer = 0;
  }
  const life = CONFIG.scene.island.rain.rippleLife;
  for (let i = rainRipples.length - 1; i >= 0; i--) {
    rainRipples[i].t += dt;
    if (rainRipples[i].t >= life) rainRipples.splice(i, 1);
  }
}
// 天气层绘制（屏幕空间：在战场实体之后、HUD 之前）
function drawWeather() {
  const snowOn = weatherSnowOn(), rainOn = weatherRainOn();
  if (!snowOn && !rainOn) return;
  ctx.save();
  if (rainOn) {
    const R = CONFIG.scene.island.rain;
    // ① 整体压暗：天色黯淡（HUD 之后才画，所以只压战场，不影响读数）
    if (R.dimAlpha > 0) {
      ctx.globalAlpha = R.dimAlpha;
      ctx.fillStyle = R.dimColor;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;
    }
    // ② 落水涟漪：世界坐标锚定 → 换算成屏幕坐标画扁椭圆（模拟水面透视）
    if (rainRipples.length) {
      ctx.strokeStyle = "#CFE9FF";
      ctx.lineWidth = 1.6;
      for (const rp of rainRipples) {
        const k = clamp(rp.t / R.rippleLife, 0, 1);
        const sp = worldToScreen(rp.x, rp.y);
        const rad = (R.rippleR0 + (R.rippleR1 - R.rippleR0) * k) * viewZoom;
        if (rad <= 0.5) continue;
        ctx.globalAlpha = R.rippleAlpha * (1 - k);
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y, rad, rad * 0.42, 0, 0, TAU);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    // ③ 雨丝：沿「风速 + 下落」的对角线拉出短线段，不同不透明度 = 远近
    ctx.strokeStyle = "#DCEFFF";
    ctx.lineWidth = R.thickness;
    for (const d of rainDrops) {
      const k = d.len / Math.max(1, d.spd);
      ctx.globalAlpha = d.a;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - R.driftX * k, d.y - d.len);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  if (snowOn) {
    // 飘雪：白点 + 正弦横向摆动（温柔），大小 / 不透明度都随机
    ctx.fillStyle = "#FFFFFF";
    for (const f of snowFlakes) {
      ctx.globalAlpha = f.a;
      ctx.beginPath();
      ctx.arc(f.x + Math.sin(f.ph) * f.amp, f.y, f.r, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// —— 每局开局重建场景（由 resetGame 调用）——
function setupScene() {
  snowLakes = []; gongRooms = []; gongMechs = []; gongShots = []; gongSpawnRoom = null; gongL = null;
  islands = []; breathTimer = 0; mermanTimer = 0; suffocating = false;
  if (sceneIs("snow")) buildSnowLakes();
  else if (sceneIs("island")) buildIslands();
  else if (sceneIs("gong")) buildDungeon();
}
function buildSnowLakes() {
  const S = CONFIG.scene.snow, A = CONFIG.arena;
  for (let i = 0; i < S.lakeCount; i++) {
    snowLakes.push({
      x: rand(260, A.width - 260), y: rand(260, A.height - 260),
      r: rand(S.lakeRadiusMin, S.lakeRadiusMax),
      a: rand(0, 1)                        // 平行扫光的相位（0~1）
    });
  }
}

/* —— 冰雪天场景专属规则 —— */
function updateSnowScene(dt) {
  if (playerDead) return;
  // 全程「冷冻」：每帧把剩余时间续满（永久buff，走既有的移速 -35% 通道）
  chillTimer = Math.max(chillTimer, CONFIG.buffs.chill.duration);
}
function drawSnowLakes() {
  const S = CONFIG.scene.snow;
  const w = Math.max(1, Math.round(W)), h = Math.max(1, Math.round(H));
  if (!snowLakeCanvas || snowLakeCanvas.width !== w || snowLakeCanvas.height !== h) {
    snowLakeCanvas = document.createElement("canvas");
    snowLakeCanvas.width = w;
    snowLakeCanvas.height = h;
    snowLakeCtx = snowLakeCanvas.getContext("2d");
  }
  const g2 = snowLakeCtx;
  g2.setTransform(1, 0, 0, 1, 0, 0);
  g2.clearRect(0, 0, w, h);
  const ux = Math.cos(S.sweepAngle), uy = Math.sin(S.sweepAngle);
  for (const l of snowLakes) {
    const sp = worldToScreen(l.x, l.y);
    const rr = l.r * viewZoom;
    if (sp.x + rr < -20 || sp.x - rr > w + 20 || sp.y + rr < -20 || sp.y - rr > h + 20) continue;
    // 湖面：缓冲里用不透明色填充 → 重叠处由后画的整片覆盖，颜色不会被叠深
    const g = g2.createRadialGradient(sp.x, sp.y, rr * 0.1, sp.x, sp.y, rr);
    g.addColorStop(0, S.lakeFillCore);
    g.addColorStop(0.72, S.lakeFill);
    g.addColorStop(1, S.lakeFill);
    g2.fillStyle = g;
    g2.beginPath(); g2.arc(sp.x, sp.y, rr, 0, TAU); g2.fill();
    // 平行扫光（卡片式）：一条亮带沿 sweepAngle 方向平移，t 由 0 走到 1 循环
    const band = rr * S.sweepBand;
    const t = (((l.a + globalTime * S.sweepSpeed) % 1) + 1) % 1;
    const pos = (t * 2 - 1) * (rr + band);
    const bx = sp.x + ux * pos, by = sp.y + uy * pos;
    const lg = g2.createLinearGradient(bx - ux * band, by - uy * band, bx + ux * band, by + uy * band);
    lg.addColorStop(0, "rgba(255,255,255,0)");
    lg.addColorStop(0.5, "rgba(255,255,255," + S.sweepAlpha + ")");
    lg.addColorStop(1, "rgba(255,255,255,0)");
    g2.save();
    g2.beginPath(); g2.arc(sp.x, sp.y, rr, 0, TAU); g2.clip();
    g2.fillStyle = lg;
    g2.fillRect(sp.x - rr, sp.y - rr, rr * 2, rr * 2);
    g2.restore();
  }
  // 整层统一不透明度合成一次（湖泊之间不再二次叠加）
  // ⚠️ 这里必须切回「屏幕坐标系」再贴：drawSceneLayer 是在世界变换（translate+scale）下调用的，
  //    直接 ctx.drawImage(buf, 0, 0) 会把它画到世界原点（跑到屏幕外）
  const dpr = window.devicePixelRatio || 1;
  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalAlpha = S.lakeAlpha;
  ctx.drawImage(snowLakeCanvas, 0, 0, w, h);
  ctx.restore();
}

/* —— 机关地宫：布局 —— */
// 房间 600×600 排成网格（中心间距 = pitch 1200），走廊宽 300、把相邻房间连起来：
// 走廊长度 = 相邻房间中心距 1200，房间之间 600 的空档里只占中间 300（两侧各 150 是墙）。
function gongLayout() {
  const G = CONFIG.scene.gong, A = CONFIG.arena;
  const nx = Math.max(1, Math.floor((A.width - G.room) / G.pitch) + 1);
  const ny = Math.max(1, Math.floor((A.height - G.room) / G.pitch) + 1);
  return { nx: nx, ny: ny, ox: (A.width - (nx - 1) * G.pitch) / 2, oy: (A.height - (ny - 1) * G.pitch) / 2 };
}
// 该点是否可通行（房间 ∪ 走廊）；房间 / 走廊之外与「战场外」同性质
function gongWalkable(x, y) {
  const G = CONFIG.scene.gong, L = gongL;
  if (!L) return true;
  const hr = G.room / 2, hw = G.corridor / 2;
  const rx = Math.round((x - L.ox) / G.pitch), ry = Math.round((y - L.oy) / G.pitch);
  const cx = L.ox + rx * G.pitch, cy = L.oy + ry * G.pitch;
  if (rx >= 0 && rx < L.nx && ry >= 0 && ry < L.ny && Math.abs(x - cx) <= hr && Math.abs(y - cy) <= hr) return true;
  if (ry >= 0 && ry < L.ny && Math.abs(y - cy) <= hw) {
    const i = Math.floor((x - L.ox) / G.pitch);
    if (i >= 0 && i < L.nx - 1) return true;
  }
  if (rx >= 0 && rx < L.nx && Math.abs(x - cx) <= hw) {
    const j = Math.floor((y - L.oy) / G.pitch);
    if (j >= 0 && j < L.ny - 1) return true;
  }
  return false;
}
// 圆形玩家能否站在 (x, y)（圆心 + 上下左右 4 个半径端点都在可通行区内）
function gongPlayerFits(x, y) {
  const r = CONFIG.player.radius;
  return gongWalkable(x, y) && gongWalkable(x - r, y) && gongWalkable(x + r, y)
    && gongWalkable(x, y - r) && gongWalkable(x, y + r);
}
// 从 (x,y) 沿单位方向 (dx,dy) 推进到第一个不可通行点前的最后位置
// vert / horz 表示「撞到的是竖墙还是横墙」（用于反射）
function gongRayWalk(x, y, dx, dy, maxLen, step) {
  let px = x, py = y;
  const n = Math.ceil(maxLen / step);
  for (let i = 1; i <= n; i++) {
    const nx = x + dx * step * i, ny = y + dy * step * i;
    if (nx < 0 || ny < 0 || nx > CONFIG.arena.width || ny > CONFIG.arena.height) return { x: px, y: py, out: true };
    if (!gongWalkable(nx, ny)) {
      const vert = !gongWalkable(nx, py);
      const horz = !gongWalkable(px, ny);
      return { x: px, y: py, vert: vert, horz: horz, hit: true };
    }
    px = nx; py = ny;
  }
  return { x: px, y: py, out: true };
}
// 点到线段距离（激光命中判定）
function distToSeg(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const l2 = dx * dx + dy * dy;
  const t = l2 > 0 ? clamp(((px - x1) * dx + (py - y1) * dy) / l2, 0, 1) : 0;
  return Math.hypot(px - (x1 + dx * t), py - (y1 + dy * t));
}
function buildDungeon() {
  const G = CONFIG.scene.gong;
  gongL = gongLayout();
  const L = gongL;
  gongRooms = []; gongMechs = []; gongShots = [];
  // 出生房间 = 离战场中心最近的房间（该房间及其相邻 8 个房间都不刷机关）
  let bi = 0, bj = 0, bd = Infinity;
  for (let i = 0; i < L.nx; i++) for (let j = 0; j < L.ny; j++) {
    const d = Math.hypot(L.ox + i * G.pitch - CONFIG.arena.width / 2, L.oy + j * G.pitch - CONFIG.arena.height / 2);
    if (d < bd) { bd = d; bi = i; bj = j; }
  }
  gongSpawnRoom = { i: bi, j: bj, cx: L.ox + bi * G.pitch, cy: L.oy + bj * G.pitch };
  const kinds = ["orb", "laser", "venom"];
  for (let i = 0; i < L.nx; i++) for (let j = 0; j < L.ny; j++) {
    const cx = L.ox + i * G.pitch, cy = L.oy + j * G.pitch;
    // fillT / fillCd / fillColor：晶标「耐久刷新」状态（玩家在房间里待够 crystalFillTime 秒 →
    // 顺时针填充满 → 随机位置生成一颗晶标 → 冷却 crystalCooldown 秒）
    const room = { i: i, j: j, cx: cx, cy: cy, mech: null, fillT: 0, fillCd: 0, fillColor: null };
    const safe = Math.abs(i - bi) <= 1 && Math.abs(j - bj) <= 1;
    if (!safe && Math.random() < G.mechChance) {
      const m = new DungeonMech(cx, cy, kinds[Math.floor(rand(0, kinds.length)) % kinds.length]);
      room.mech = m;
      gongMechs.push(m);
    }
    gongRooms.push(room);
  }
}
// 机关颜色（房间轮廓用对应机关的颜色，一眼看出这个房间是什么机关）
function gongMechColor(kind) {
  const G = CONFIG.scene.gong;
  return kind === "orb" ? G.orb.color : (kind === "laser" ? G.laser.color : G.venom.glow);
}
// 晶标刷新池：难度 ≥ hardDiff 时紫色才「加入池子」（只是有概率，不是必然刷紫）
function gongCrystalPool() {
  const G = CONFIG.scene.gong;
  return difficulty >= G.hardDiff ? ["white", "blue", "purple"] : ["white", "blue"];
}
function rollGongCrystalRarity() {
  const pool = gongCrystalPool();
  return pool[Math.floor(rand(0, pool.length)) % pool.length];
}
// 玩家中心所在的房间（用于晶标耐久填充）
function gongRoomAt(x, y) {
  const G = CONFIG.scene.gong;
  for (const r of gongRooms) {
    if (Math.abs(x - r.cx) <= G.room / 2 && Math.abs(y - r.cy) <= G.room / 2) return r;
  }
  return null;
}
// 晶标「耐久刷新」：玩家待在机关房里 → 该房间顺时针填充（颜色 = 本轮将要刷出的晶标色）；
// 填满 → 清空填充、随机位置生成 1 颗晶标、进入 cooldown 冷却；玩家中途离开 → 进度清空重来
function updateGongCrystals(dt) {
  const G = CONFIG.scene.gong;
  if (playerDead) return;
  const cur = gongRoomAt(player.x, player.y);
  for (const r of gongRooms) {
    if (r.fillCd > 0) r.fillCd = Math.max(0, r.fillCd - dt);
    if (!r.mech) { r.fillT = 0; r.fillColor = null; continue; }   // 只有机关房间会刷晶标
    if (r.fillCd > 0) continue;                                   // 冷却中：不开启新一轮填充
    if (r !== cur) {                                              // 玩家不在这个房间 → 进度清空
      if (r.fillT > 0) { r.fillT = 0; r.fillColor = null; }
      continue;
    }
    if (!r.fillColor) r.fillColor = rollGongCrystalRarity();      // 本轮要刷的晶标色（决定填充色）
    r.fillT += dt;
    if (r.fillT >= G.crystalFillTime) {
      r.fillT = 0; r.fillCd = G.crystalCooldown;
      const a = rand(0, TAU), dd = rand(G.room * 0.12, G.room * 0.36);
      currencyDrops.push(new CrystalDrop(r.cx + Math.cos(a) * dd, r.cy + Math.sin(a) * dd, r.fillColor));
      r.fillColor = null;
    }
  }
}

/* —— 机关：火珠 —— */
// 只在「自己那个房间」内反弹（进不了走廊），反弹 bounces 次后消失；伤害玩家与敌怪
class FireOrb {
  constructor(x, y, dx, dy, mech, dmgOverride) {
    const O = CONFIG.scene.gong.orb;
    const l = Math.hypot(dx, dy) || 1;
    this.x = x; this.y = y;
    this.vx = dx / l * O.speed; this.vy = dy / l * O.speed;
    this.r = O.radius;
    this.left = O.bounces;
    this.mech = mech;
    // R138：地宫巨石召唤的火球带 dmgOverride（已按公共倍率链折算成最终伤害）；机关火珠不传 → 走原公式
    this.dmgOverride = dmgOverride != null ? dmgOverride : null;
    this.dead = false;
    this.hitSet = new Set();      // 两次反弹之间，同一敌怪只结算一次
    this.t = 0;
    this.growT = 0;               // 生成动画进度 0→1（spawnGrow 秒内由小放大到满半径，仅视觉）
  }
  // 本次命中伤害（对玩家 / 敌怪同源）
  hitDmg() {
    const O = CONFIG.scene.gong.orb;
    return this.dmgOverride != null ? this.dmgOverride : Math.round(O.damage * difficulty);
  }
  update(dt) {
    if (this.dead) return;
    const G = CONFIG.scene.gong, O = G.orb;
    this.t += dt;
    this.growT = Math.min(1, this.growT + dt / O.spawnGrow);
    this.x += this.vx * dt; this.y += this.vy * dt;
    // 房间边界反弹（房间 = 以机关为中心的 600×600）
    const hx = G.room / 2 - this.r, hy = G.room / 2 - this.r;
    let bounced = false;
    if (this.x < this.mech.x - hx) { this.x = this.mech.x - hx; this.vx = Math.abs(this.vx); bounced = true; }
    else if (this.x > this.mech.x + hx) { this.x = this.mech.x + hx; this.vx = -Math.abs(this.vx); bounced = true; }
    if (this.y < this.mech.y - hy) { this.y = this.mech.y - hy; this.vy = Math.abs(this.vy); bounced = true; }
    else if (this.y > this.mech.y + hy) { this.y = this.mech.y + hy; this.vy = -Math.abs(this.vy); bounced = true; }
    if (bounced) {
      this.hitSet.clear();
      this.left--;
      if (this.left <= 0) { this.pop(); return; }
    }
    // 玩家
    if (!playerDead && player.invincible <= 0 && dist(this.x, this.y, player.x, player.y) < this.r + CONFIG.player.coreRadius) {
      const dealt = player.takeDamage(this.hitDmg(), true, null);
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
      burnTimer = Math.max(burnTimer, O.debuffTime);
    }
    // 敌怪（逐命中点；同一敌怪两次反弹之间只挨一次）
    forEachHitPointInCircle(this.x, this.y, this.r, (e, hp) => {
      if (e.dead || e.gongImmune || this.hitSet.has(e)) return;
      const dd = dist(hp.x, hp.y, this.x, this.y);
      if (dd > this.r + hp.r) return;
      this.hitSet.add(e);
      const dmg = Math.max(1, this.hitDmg());
      e.takeHit(dmg, (hp.x - this.x) / (dd || 1), (hp.y - this.y) / (dd || 1), hp, 0, O.color);
      debuffEnemy(e, "burn", O.debuffTime);
      pushDmgText(hp.x, hp.y - hp.r - 12, dmg, O.color, false);
    });
    if (this.t > 30) this.dead = true;   // 兜底
  }
  pop() {
    this.dead = true;
    const O = CONFIG.scene.gong.orb;
    for (let i = 0; i < 14; i++) {
      const a = rand(0, TAU), sp = rand(60, 260);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp, rand(0.2, 0.45), O.color, rand(2, 4)));
    }
  }
  draw() {
    const O = CONFIG.scene.gong.orb;
    // 生成动画：0.5s 内从小放大到满半径（easeOutCubic，只影响视觉，不影响判定）
    const growK = 0.12 + 0.88 * (1 - Math.pow(1 - this.growT, 3));
    const R = this.r * growK;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, R);
    g.addColorStop(0, "rgba(255,255,255,0.95)");
    g.addColorStop(0.35, O.core);
    g.addColorStop(0.75, O.color);
    g.addColorStop(1, "rgba(255,120,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(this.x, this.y, R, 0, TAU); ctx.fill();
    ctx.restore();
    // 火舌：抖动的外缘
    ctx.strokeStyle = O.color;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 10; i++) {
      const a = i / 10 * TAU, rr = R * (0.82 + Math.sin(this.t * 14 + i * 2.3) * 0.14);
      const px = this.x + Math.cos(a) * rr, py = this.y + Math.sin(a) * rr;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

/* —— 机关：剧毒导弹 —— */
// 恒定速度；生成后 2 秒内追踪玩家（最大转向角速度 270°/s），随后直线飞行；
// 撞到玩家 / 敌怪 / 墙 → 半径 170 的爆炸（本体与爆炸各 25 伤 + 25 秒中毒）
class VenomMissile {
  constructor(x, y, dx, dy, dmgOverride) {
    const V = CONFIG.scene.gong.venom;
    const l = Math.hypot(dx, dy) || 1;
    this.x = x; this.y = y;
    this.vx = dx / l * V.speed; this.vy = dy / l * V.speed;
    this.r = V.radius;
    this.trackT = V.trackTime;
    // R138：地宫巨石召唤的毒炮带 dmgOverride（已按公共倍率链折算成最终伤害）；机关毒炮不传 → 走原公式
    this.dmgOverride = dmgOverride != null ? dmgOverride : null;
    this.dead = false;
    this.t = 0;
  }
  // 本体 / 爆炸命中伤害（机关配置里两者同为 25）
  hitDmg() {
    const V = CONFIG.scene.gong.venom;
    return this.dmgOverride != null ? this.dmgOverride : Math.round(V.bodyDamage * difficulty);
  }
  update(dt) {
    if (this.dead) return;
    const V = CONFIG.scene.gong.venom;
    this.t += dt;
    if (this.trackT > 0 && !playerDead) {
      this.trackT -= dt;
      // 追踪：朝玩家转向，但不超过最大角速度
      const want = Math.atan2(player.y - this.y, player.x - this.x);
      let cur = Math.atan2(this.vy, this.vx);
      let d = want - cur;
      while (d > Math.PI) d -= TAU;
      while (d < -Math.PI) d += TAU;
      const maxTurn = V.turnRate * Math.PI / 180 * dt;
      cur += clamp(d, -maxTurn, maxTurn);
      this.vx = Math.cos(cur) * V.speed;
      this.vy = Math.sin(cur) * V.speed;
    }
    this.x += this.vx * dt; this.y += this.vy * dt;
    // 撞墙（房间 / 走廊之外）
    if (!gongWalkable(this.x, this.y)) { this.blast(); return; }
    // 撞玩家
    if (!playerDead && dist(this.x, this.y, player.x, player.y) < this.r + CONFIG.player.coreRadius) {
      this.blast({ isPlayer: true });
      return;
    }
    // 撞敌怪
    for (const e of enemies) {
      if (e.dead) continue;
      if (dist(this.x, this.y, e.x, e.y) < this.r + e.r) { this.blast({ enemy: e }); return; }
    }
    if (this.t > 20) this.dead = true;
  }
  blast(direct) {
    if (this.dead) return;
    this.dead = true;
    const V = CONFIG.scene.gong.venom;
    // 本体伤害（直接命中的目标）
    if (direct && direct.isPlayer) {
      if (!playerDead && player.invincible <= 0) {
        const dealt = player.takeDamage(this.hitDmg(), true, null);
        if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
        poisonTimer = Math.max(poisonTimer, V.debuffTime);
      }
    } else if (direct && direct.enemy) {
      const e = direct.enemy;
      if (!e.gongImmune) {   // 地宫巨石免疫机关伤害
        const dmg = Math.max(1, this.hitDmg());
        e.takeHit(dmg, -this.vx / V.speed, -this.vy / V.speed, null, 0, V.glow);
        debuffEnemy(e, "poison", V.debuffTime);
        pushDmgText(e.x, e.y - e.r - 12, dmg, V.glow, false);
      }
    }
    // 爆炸：半径内的玩家与敌怪（逐命中点）
    const R = V.blastRadius;
    if (!playerDead && player.invincible <= 0 && dist(this.x, this.y, player.x, player.y) <= R + CONFIG.player.coreRadius) {
      const dealt = player.takeDamage(this.hitDmg(), true, null);
      if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
      poisonTimer = Math.max(poisonTimer, V.debuffTime);
    }
    forEachHitPointInCircle(this.x, this.y, R, (e, hp) => {
      if (e.dead || e.gongImmune) return;
      const dd = dist(hp.x, hp.y, this.x, this.y);
      if (dd > R + hp.r) return;
      const dmg = Math.max(1, this.hitDmg());
      e.takeHit(dmg, (hp.x - this.x) / (dd || 1), (hp.y - this.y) / (dd || 1), hp, 0, V.glow);
      debuffEnemy(e, "poison", V.debuffTime);
      pushDmgText(hp.x, hp.y - hp.r - 12, dmg, V.glow, false);
    });
    blastRings.push({ x: this.x, y: this.y, t: 0, life: 0.32, r: R, color: V.glow });
    for (let i = 0; i < 22; i++) {
      const a = rand(0, TAU), sp = rand(60, 320);
      particles.push(new Particle(this.x, this.y, Math.cos(a) * sp, Math.sin(a) * sp, rand(0.25, 0.6), V.glow, rand(2, 5)));
    }
  }
  draw() {
    const V = CONFIG.scene.gong.venom;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r * 2.6);
    g.addColorStop(0, "rgba(87,245,138,0.85)");
    g.addColorStop(0.5, "rgba(87,245,138,0.30)");
    g.addColorStop(1, "rgba(87,245,138,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r * 2.6, 0, TAU); ctx.fill();
    ctx.restore();
    ctx.fillStyle = V.body;
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, TAU); ctx.fill();
    ctx.strokeStyle = V.glow;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

/* —— 机关本体：三种（火珠 / 激光 / 毒炮）—— */
class DungeonMech {
  constructor(x, y, kind) {
    this.x = x; this.y = y;
    this.kind = kind;
    this.active = false;         // 玩家进入 activateDist 后才运行
    this.ang = rand(0, TAU);     // 激光朝向
    this.fireT = rand(0.2, 1.2); // 火珠 / 毒炮：下次开火倒计时
    this.pulse = 0;              // 开火闪光
    this.t = 0;
    this.segs = null;            // 激光当前两段（含一次反射）
    this.laserHit = new Map();   // 敌怪 → 上次受击时间（受 hitCd 节流）
  }
  update(dt) {
    const G = CONFIG.scene.gong;
    this.t += dt;
    if (this.pulse > 0) this.pulse = Math.max(0, this.pulse - dt);
    const d = playerDead ? Infinity : dist(this.x, this.y, player.x, player.y);
    this.active = d < G.activateDist;
    if (!this.active) { this.segs = null; return; }
    if (this.kind === "orb") {
      this.fireT -= dt;
      if (this.fireT <= 0) {
        this.fireT += G.orb.interval;
        this.fireOrb();
      }
    } else if (this.kind === "laser") {
      this.ang += G.laser.spin * Math.PI / 180 * dt;
      this.updateLaser(dt);
    } else if (this.kind === "venom") {
      this.fireT -= dt;
      if (this.fireT <= 0) {
        this.fireT += rand(G.venom.intervalMin, G.venom.intervalMax);
        this.fireVenom();
      }
    }
  }
  fireOrb() {
    const G = CONFIG.scene.gong;
    // 玩家在这个房间里 → 朝玩家；否则随机方向
    const inRoom = Math.abs(player.x - this.x) <= G.room / 2 && Math.abs(player.y - this.y) <= G.room / 2;
    const a = inRoom ? Math.atan2(player.y - this.y, player.x - this.x) : rand(0, TAU);
    gongShots.push(new FireOrb(this.x, this.y, Math.cos(a), Math.sin(a), this));
    this.pulse = 0.25;
  }
  fireVenom() {
    const a = Math.atan2(player.y - this.y, player.x - this.x);
    gongShots.push(new VenomMissile(this.x, this.y, Math.cos(a), Math.sin(a)));
    this.pulse = 0.25;
  }
  // 激光：从机关中心射出，撞墙反射一次后继续（可穿过走廊开口）
  computeSegs() {
    const Lz = CONFIG.scene.gong.laser;
    const dx = Math.cos(this.ang), dy = Math.sin(this.ang);
    const a = gongRayWalk(this.x, this.y, dx, dy, Lz.maxSeg, Lz.step);
    const segs = [{ x1: this.x, y1: this.y, x2: a.x, y2: a.y }];
    if (a.out) return segs;
    let rdx = dx, rdy = dy;
    if (a.vert) rdx = -rdx;
    if (a.horz) rdy = -rdy;
    const b = gongRayWalk(a.x, a.y, rdx, rdy, Lz.maxSeg, Lz.step);
    segs.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y });
    return segs;
  }
  updateLaser(dt) {
    const Lz = CONFIG.scene.gong.laser;
    this.segs = this.computeSegs();
    const halfW = Lz.width / 2;
    // 玩家
    if (!playerDead && player.invincible <= 0) {
      for (const s of this.segs) {
        if (distToSeg(player.x, player.y, s.x1, s.y1, s.x2, s.y2) <= halfW + CONFIG.player.coreRadius) {
          const dealt = player.takeDamage(Lz.damage * difficulty, true, null);
          if (dealt > 0) pushPlayerHurtText(player.x, player.y - 34, dealt);
          break;
        }
      }
    }
    // 敌怪（受 hitCd 节流）
    for (const e of enemies) {
      if (e.dead || e.gongImmune) continue;
      let hit = false;
      for (const s of this.segs) {
        if (distToSeg(e.x, e.y, s.x1, s.y1, s.x2, s.y2) <= halfW + e.r) { hit = true; break; }
      }
      if (!hit) continue;
      const last = this.laserHit.get(e);
      if (last != null && this.t - last < Lz.hitCd) continue;
      this.laserHit.set(e, this.t);
      const dmg = Math.max(1, Math.round(Lz.damage * difficulty * damageVariance()));
      e.takeHit(dmg, 0, 0, null, 0, Lz.color);
      pushDmgText(e.x, e.y - e.r - 12, dmg, Lz.color, false);
    }
  }
  draw() {
    const G = CONFIG.scene.gong;
    // 底座：暗色圆盘 + 环；未启动时整体压暗
    const a = this.active ? 1 : 0.42;
    const base = this.kind === "orb" ? G.orb.color : (this.kind === "laser" ? G.laser.color : G.venom.glow);
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = "#1C1C1C";
    ctx.beginPath(); ctx.arc(this.x, this.y, 22, 0, TAU); ctx.fill();
    ctx.strokeStyle = base;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.globalAlpha = a * (0.55 + this.pulse * 1.6);
    ctx.fillStyle = base;
    ctx.beginPath(); ctx.arc(this.x, this.y, 11, 0, TAU); ctx.fill();
    ctx.restore();
    // 激光：两段（含一次反射），外辉光 + 白芯
    if (this.kind === "laser" && this.segs) {
      const Lz = G.laser;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const s of this.segs) {
        ctx.strokeStyle = Lz.color;
        ctx.globalAlpha = 0.30;
        ctx.lineWidth = Lz.width * 2.1;
        ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.lineWidth = Lz.width;
        ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = Math.max(2, Lz.width * 0.34);
        ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
      }
      ctx.restore();
    }
    // 毒炮：绿色指示环呼吸
    if (this.kind === "venom" && this.active) {
      ctx.save();
      ctx.globalAlpha = 0.35 + Math.sin(this.t * 4) * 0.15;
      ctx.strokeStyle = G.venom.glow;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(this.x, this.y, 30, 0, TAU); ctx.stroke();
      ctx.restore();
    }
  }
}

// —— 机关地宫：每帧更新（机关 + 弹体）——
function updateDungeon(dt) {
  for (const m of gongMechs) m.update(dt);
  for (const s of gongShots) s.update(dt);
  if (gongShots.some(s => s.dead)) gongShots = gongShots.filter(s => !s.dead);
}

// —— 机关地宫：可通行区域（房间 ∪ 走廊）的轮廓线段 ——
// 与「每个房间单独描边」的区别：
//   · 房间每条边上，有走廊接过来的方向留出 corridor 宽的开口（连接处不画线）
//   · 走廊两侧长边（两个房间之间露出的那一段）补上线 —— 原来这里完全没有轮廓
//   · 每个线段带颜色（第 5 个元素）：房间用「该房间机关的颜色」，走廊用 lineColor
function gongOutlineSegs() {
  const G = CONFIG.scene.gong, L = gongL;
  if (!L) return [];
  const hr = G.room / 2, hw = G.corridor / 2, segs = [];
  const seg = (x1, y1, x2, y2, color) => segs.push([x1, y1, x2, y2, color || G.lineColor]);
  for (const r of gongRooms) {
    const x0 = r.cx - hr, x1 = r.cx + hr, y0 = r.cy - hr, y1 = r.cy + hr;
    const openL = r.i > 0, openR = r.i < L.nx - 1, openU = r.j > 0, openD = r.j < L.ny - 1;
    const col = r.mech ? gongMechColor(r.mech.kind) : G.lineColor;
    // 上边 / 下边：中间给纵向走廊让出开口
    if (openU) { seg(x0, y0, r.cx - hw, y0, col); seg(r.cx + hw, y0, x1, y0, col); } else seg(x0, y0, x1, y0, col);
    if (openD) { seg(x0, y1, r.cx - hw, y1, col); seg(r.cx + hw, y1, x1, y1, col); } else seg(x0, y1, x1, y1, col);
    // 左边 / 右边：中间给横向走廊让出开口
    if (openL) { seg(x0, y0, x0, r.cy - hw, col); seg(x0, r.cy + hw, x0, y1, col); } else seg(x0, y0, x0, y1, col);
    if (openR) { seg(x1, y0, x1, r.cy - hw, col); seg(x1, r.cy + hw, x1, y1, col); } else seg(x1, y0, x1, y1, col);
  }
  // 走廊两侧长边：两个房间之间那一段（走廊总长 = pitch，露出部分 = pitch - room）
  for (let i = 0; i < L.nx; i++) for (let j = 0; j < L.ny; j++) {
    const cx = L.ox + i * G.pitch, cy = L.oy + j * G.pitch;
    if (i < L.nx - 1) {
      const xa = cx + hr, xb = cx + G.pitch - hr;
      seg(xa, cy - hw, xb, cy - hw);
      seg(xa, cy + hw, xb, cy + hw);
    }
    if (j < L.ny - 1) {
      const ya = cy + hr, yb = cy + G.pitch - hr;
      seg(cx - hw, ya, cx - hw, yb);
      seg(cx + hw, ya, cx + hw, yb);
    }
  }
  return segs;
}
// 装饰圆是否能整个落在地面内（圆心 + 四正 + 四斜，共 8 个采样点）
function gongDotFits(x, y, r) {
  const k = r * 0.7071;
  return gongWalkable(x - r, y) && gongWalkable(x + r, y) && gongWalkable(x, y - r) && gongWalkable(x, y + r)
    && gongWalkable(x - k, y - k) && gongWalkable(x + k, y - k)
    && gongWalkable(x - k, y + k) && gongWalkable(x + k, y + k);
}
// 装饰圆实际画多大：越出地面就逐步缩小，缩到 dotMinR 还不行就不画（保证不越界）
function gongDotRadius(d) {
  const G = CONFIG.scene.gong;
  if (!gongWalkable(d.x, d.y)) return 0;
  let r = d.r;
  while (r >= G.dotMinR && !gongDotFits(d.x, d.y, r)) r -= 4;
  return r >= G.dotMinR ? r : 0;
}

// —— 场景层绘制（世界坐标层；在 drawArena 之后调用）——
function drawSceneLayer() {
  if (sceneIs("snow")) { drawSnowLakes(); return; }
  if (sceneIs("island")) { drawIslandScene(); return; }
  if (!sceneIs("gong") || !gongL) return;
  const G = CONFIG.scene.gong, L = gongL;
  // 房间与走廊地面（深灰）
  ctx.fillStyle = G.floorColor;
  for (const r of gongRooms) ctx.fillRect(r.cx - G.room / 2, r.cy - G.room / 2, G.room, G.room);
  for (let i = 0; i < L.nx; i++) for (let j = 0; j < L.ny; j++) {
    const cx = L.ox + i * G.pitch, cy = L.oy + j * G.pitch;
    if (i < L.nx - 1) ctx.fillRect(cx, cy - G.corridor / 2, G.pitch, G.corridor);          // 水平走廊
    if (j < L.ny - 1) ctx.fillRect(cx - G.corridor / 2, cy, G.corridor, G.pitch);          // 垂直走廊
  }
  // 装饰圆（与默认战场同一批背景圆；只保留整个落在地面内的，越界就缩小）
  ctx.fillStyle = "#FFFFFF";
  for (const d of arenaDots) {
    const rr = gongDotRadius(d);
    if (rr <= 0) continue;
    ctx.globalAlpha = d.alpha * G.dotAlphaScale;
    ctx.beginPath(); ctx.arc(d.x, d.y, rr, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // 晶标「耐久刷新」进度：玩家待在机关房里时顺时针填充（颜色 = 本轮将要刷出的晶标色）
  for (const r of gongRooms) {
    if (!(r.fillT > 0) || !r.fillColor) continue;
    const k = clamp(r.fillT / G.crystalFillTime, 0, 1);
    ctx.save();
    // 裁剪到房间矩形内（扇形半径取外接圆，房间角落也能盖到，但绝不越出房间）
    ctx.beginPath();
    ctx.rect(r.cx - G.room / 2, r.cy - G.room / 2, G.room, G.room);
    ctx.clip();
    ctx.globalAlpha = G.crystalFillAlpha;
    ctx.fillStyle = CONFIG.currency.crystal.colors[r.fillColor] || "#FFFFFF";
    ctx.beginPath();
    ctx.moveTo(r.cx, r.cy);
    // 从正上方起顺时针扫过（canvas 的 y 轴向下 → 角度增大即顺时针）
    ctx.arc(r.cx, r.cy, G.room * G.crystalFillRadius, -Math.PI / 2, -Math.PI / 2 + TAU * k);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  // 可行走区域轮廓（房间与走廊连接处留开口；走廊两侧补线）
  // 房间轮廓用「该房间机关的颜色」（火珠橙 / 激光蓝 / 毒炮绿），没有机关的房间与走廊用白色
  ctx.lineWidth = 2;
  const outlineByColor = new Map();
  for (const s of gongOutlineSegs()) {
    const c = s[4] || G.lineColor;
    if (!outlineByColor.has(c)) outlineByColor.set(c, []);
    outlineByColor.get(c).push(s);
  }
  for (const entry of outlineByColor) {
    ctx.strokeStyle = entry[0];
    ctx.beginPath();
    for (const s of entry[1]) { ctx.moveTo(s[0], s[1]); ctx.lineTo(s[2], s[3]); }
    ctx.stroke();
  }
  // 机关与弹体
  for (const m of gongMechs) m.draw();
  for (const s of gongShots) s.draw();
}

// —— 攻城玩法战场：5 个分区底色（绿/灰/黄/橙/红）+ 墙体 + 资源包 + 核心水晶 ——
// 六边形路径（外接半径 r，起始角 angle）：资源包与核心水晶共用
function siegeHexPath(cx, cy, r, angle) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = angle + i * Math.PI / 3;
    const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

// 结构物血条（以 cx,cy 为中心）：暗底 + 描边 + 按比例的亮色填充
function drawStructHpBar(cx, cy, w, h, frac, color) {
  const x = cx - w / 2, y = cy - h / 2;
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w * clamp(frac, 0, 1), h);
  ctx.strokeStyle = "rgba(255,255,255,0.7)";
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 1.5, y - 1.5, w + 3, h + 3);
}

// —— 砖块布局（绘制与测试共用）：沿墙厚叠 brickLayers 层砖，逐层错缝半块，灰砖/白砖交替 ——
// 只返回 y ∈ [yFrom, yTo] 范围内的砖，避免整面 1800px 高的墙每帧铺满砖块
function siegeWallBricks(w, yFrom, yTo) {
  const W_ = CONFIG.siege.wall;
  const layerW = w.half * 2 / W_.brickLayers;
  const rowH = W_.brickHeight + W_.mortar;
  const out = [];
  for (let c = 0; c < W_.brickLayers; c++) {
    const x0 = w.x - w.half + c * layerW;
    const offset = (c % 2) * rowH / 2;                 // 逐层错缝（相邻层错开半块砖）
    const r0 = Math.floor((yFrom - offset) / rowH);
    for (let r = r0; ; r++) {
      const y = r * rowH + offset;
      if (y > yTo) break;
      out.push({
        x: x0 + W_.mortar / 2, y: y + W_.mortar / 2,
        w: layerW - W_.mortar, h: W_.brickHeight - W_.mortar,
        white: (r + c) % 2 === 0                        // 灰白交替（相邻砖不同色）
      });
    }
  }
  return out;
}

// 巨型砖墙：砖缝底色 + 错缝灰白砖；active=false（当前区域打不到的墙）整体压暗
function drawSiegeWall(w, active) {
  const W_ = CONFIG.siege.wall, A = CONFIG.arena;
  // 可视区裁剪：按视野缩放换算（拉远时可视世界范围更大）
  const c = camCenter(), halfH = (H / 2) / viewZoom;
  const yFrom = Math.max(0, c.y - halfH - 60), yTo = Math.min(A.height, c.y + halfH + 60);
  ctx.save();
  ctx.globalAlpha = active ? 1 : 0.42;
  ctx.beginPath();
  ctx.rect(w.x - w.half, 0, w.half * 2, A.height);
  ctx.clip();
  ctx.fillStyle = W_.mortarColor;                      // 砖缝底色
  ctx.fillRect(w.x - w.half, 0, w.half * 2, A.height);
  for (const b of siegeWallBricks(w, yFrom, yTo)) {
    ctx.fillStyle = b.white ? W_.brickWhite : W_.brickGray;
    ctx.fillRect(b.x, b.y, b.w, b.h);
  }
  // 墙体左右两条描边，强化"墙"的轮廓
  ctx.globalAlpha = (active ? 0.5 : 0.3);
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 2;
  ctx.strokeRect(w.x - w.half, 0, w.half * 2, A.height);
  ctx.restore();
}

function drawSiege() {
  const A = CONFIG.arena, S = CONFIG.siege;
  // 1. 分区底色：左→右 绿 / 灰 / 黄 / 橙 / 红（低明度，作为暗淡环境色）
  for (let i = 0; i < SIEGE_ZONE_COUNT; i++) {
    const z = S.zones[i], zr = siegeZoneRect(i);
    ctx.fillStyle = hslColor(z.hue, z.sat, z.light);
    ctx.fillRect(zr.x0, 0, zr.x1 - zr.x0, A.height);
  }
  // 2. 装饰圆：取所在分区的色调（比底色亮，隐约可见）
  for (const d of arenaDots) {
    const z = S.zones[siegeZoneIndexAt(d.x)];
    ctx.globalAlpha = d.alpha;
    ctx.fillStyle = hslColor(z.hue, Math.max(z.sat, 25), 62);
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // 3. 分区名：淡灰大字，画在靠下位置作为分区标识
  ctx.save();
  ctx.font = "30px 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.20)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 0; i < SIEGE_ZONE_COUNT; i++) {
    ctx.fillText(S.zones[i].name, siegeZoneRect(i).cx, A.height - 76);
  }
  ctx.restore();
  // 3b. 安全区正中央：大号绿字「往右。」
  ctx.save();
  ctx.font = "bold " + S.safeHint.fontSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = hslColor(S.zones[0].hue, 85, 55, S.safeHint.alpha);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(S.safeHint.text, siegeZoneRect(0).cx, A.height / 2);
  ctx.restore();
  // 4. 墙体：巨型砖墙（3 层灰砖/白砖错缝叠成，纵向贯穿全场；画在实体之下）
  //    只有「本区右边那堵墙」会被完整绘制，其余墙体压暗表示当前打不到
  for (const w of siegeWalls) {
    if (w.destroyed) continue;
    drawSiegeWall(w, siegeCanDamage(w));
  }
  // 5. 资源包：六边形（静置微转）；刚生成时播放生成特效（轮廓由大缩回 + 本体弹出 + 青色光晕）
  for (const p of siegePacks) {
    if (p.destroyed) continue;
    const fx = S.pack.spawnFxTime > 0 ? clamp(p.spawnFx / S.pack.spawnFxTime, 0, 1) : 0; // 1 → 0
    const born = 1 - fx;                                                                 // 0 → 1 出现进度
    if (fx > 0) {
      // 边转边缩的青色六边形轮廓，随特效淡出
      ctx.save();
      ctx.globalAlpha = 0.9 * fx;
      ctx.strokeStyle = S.pack.spawnFxColor;
      ctx.lineWidth = 2 + 5 * fx;
      siegeHexPath(p.x, p.y, p.r * (1 + 1.7 * fx), Math.PI / 6 + 0.9 * born);
      ctx.stroke();
      ctx.restore();
    }
    const grow = Math.min(1, born / 0.45); // 前 45% 特效时间内由 0.5 倍弹出到原尺寸
    const bodyR = p.r * (0.5 + 0.5 * grow);
    ctx.save();
    if (fx > 0) { ctx.shadowColor = S.pack.spawnFxColor; ctx.shadowBlur = S.pack.spawnFxGlow * fx; }
    siegeHexPath(p.x, p.y, bodyR, Math.PI / 6);
    ctx.fillStyle = S.pack.color;
    ctx.globalAlpha = 0.82 * (0.35 + 0.65 * grow);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#DCE8F5";
    ctx.lineWidth = 3;
    ctx.stroke();
    // 内部小六边形（装饰）
    siegeHexPath(p.x, p.y, bodyR * 0.52, Math.PI / 6);
    ctx.strokeStyle = "rgba(255,255,255,0.55)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
  // 6. 核心水晶：三级敌区中心的巨型深红六边形，幽红光芒 + 缓缓自转
  const cr = siegeCrystal;
  if (cr && !cr.destroyed) {
    const C = S.crystal;
    ctx.save();
    ctx.shadowColor = C.glowColor;
    ctx.shadowBlur = 70;
    siegeHexPath(cr.x, cr.y, cr.r, cr.angle);
    ctx.fillStyle = C.color;
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = C.glowColor;
    ctx.stroke();
    ctx.shadowBlur = 34;
    siegeHexPath(cr.x, cr.y, cr.r * 0.6, -cr.angle * 0.65); // 反向慢转的内层六边形，强化"自转"观感
    ctx.strokeStyle = "rgba(255,110,130,0.8)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.restore();
    // 水晶上的数字：当前累计承受的总伤害
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#FFE6EA";
    ctx.font = "bold 48px Consolas, 'Microsoft YaHei', monospace";
    ctx.fillText(String(Math.round(cr.totalDamage)), cr.x, cr.y - 6);
    ctx.font = "16px 'Microsoft YaHei', sans-serif";
    ctx.fillStyle = "rgba(255,190,200,0.85)";
    ctx.fillText("累计承伤", cr.x, cr.y + 34);
    ctx.restore();
  }
  // 7. 战场边框（攻城战场同样保留纯白边框）
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, A.width, A.height);
}

// 攻城结构物血条（画在实体之上，保证任何情况下都清晰可读）
// 墙血条：与玩家同一纵坐标、与墙体同一横坐标
function drawSiegeBars() {
  if (!inSiege()) return;
  const S = CONFIG.siege;
  for (const w of siegeWalls) {
    if (w.destroyed) continue;
    const frac = clamp(w.hp / w.maxHp, 0, 1);
    const col = hpFracColor(frac); // 与敌怪血条同一套 绿→红 渐变
    drawStructHpBar(w.x, player.y - 54, 150, 10, frac, col); // 只画血条，不显示血量数值
  }
  for (const p of siegePacks) {
    if (p.destroyed) continue;
    const frac = clamp(p.hp / p.maxHp, 0, 1);
    drawStructHpBar(p.x, p.y - p.r - S.pack.hpBarOffset + 20, 96, 9, frac, hpFracColor(frac));
  }
}

// 战场：内部深灰底 + 黯淡半透明圆；边框纯白；战场外保持纯黑
function drawArena() {
  if (inSiege()) { drawSiege(); return; } // 攻城玩法：分区底色 + 墙体 + 资源包 + 核心水晶
  const A = CONFIG.arena;
  const spiritBattle = gameMode === "boss" && bossType === "spirit";
  ctx.fillStyle = sceneBgColor(); // 战场底色（场景会覆盖：冰雪天深蓝 / 机关地宫灰）
  ctx.fillRect(0, 0, A.width, A.height);
  if (sceneShowsDots()) {
    const dotCol = sceneDotColor();
    for (const d of arenaDots) {
      ctx.globalAlpha = d.alpha;
      ctx.fillStyle = spiritBattle ? hslColor(d.hue, 85, 58) : dotCol; // 霓虹之灵战：暗彩虹色装饰圆
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, TAU);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  drawSceneLayer();          // 场景层：结冰湖泊 / 房间与走廊 + 机关
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, A.width, A.height);
  drawArenaHint();
}

// 生存模式：战场正中央的大号淡灰提示字（画在实体之下，作为背景的一部分）
function drawArenaHint() {
  if (trainingMode) { drawTrainingHint(); return; }
  if (gameMode !== "survival") return;
  const lines = inItemLike()
    ? ["把鼠标挪到道具上可查看其功能"]
    : ["看到下面的经验条了？试着把它攒满吧~", "如果不慎被怪物围攻，试着按冲刺键突出重围"];
  ctx.save();
  ctx.font = "30px 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.16)"; // 淡灰：隐约可见、不抢实体视觉
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const cx = CONFIG.arena.width / 2, cy = CONFIG.arena.height / 2, lh = 48;
  lines.forEach((s, i) => {
    ctx.fillText(s, cx, cy + (i - (lines.length - 1) / 2) * lh);
  });
  ctx.restore();
}

// 训练场：战场正中央的大号淡灰键位说明（内容与规则第 1 页一致，画在实体之下）
function drawTrainingHint() {
  const lines = keybindRows().map(r => r.caps.join(" / ") + " ： " + r.text);
  ctx.save();
  ctx.font = "26px 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.16)"; // 淡灰：隐约可见、不抢实体视觉
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const cx = CONFIG.arena.width / 2, cy = CONFIG.arena.height / 2, lh = 46;
  lines.forEach((s, i) => {
    ctx.fillText(s, cx, cy + (i - (lines.length - 1) / 2) * lh);
  });
  ctx.restore();
}

// 训练场：「点我回到规则」按钮（屏幕空间，固定在画面最下方）——点击返回规则第 1 页
function trainingBackGeom() { return { cx: W / 2, cy: H - 38, w: 220, h: 40 }; }
function drawTrainingBackButton() {
  const g = trainingBackGeom();
  const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.w, g.h);
  const hex = "#7FE7FF";
  const r = Math.min(10, g.h / 2);
  const fx = uiFxBack("btn|training-back",
    (gg, k) => uiRoundRectPath(gg, g.cx - g.w * k / 2, g.cy - g.h * k / 2, g.w * k, g.h * k, r * k),
    g.cx, g.cy, g.w, g.h, { hex, hovered, r, scale: 0.05 });
  ctx.fillStyle = hovered ? "rgba(127,231,255,0.16)" : "rgba(255,255,255,0.06)";
  ctx.strokeStyle = hovered ? "#7FE7FF" : "rgba(127,231,255,0.55)";
  ctx.lineWidth = 1.5;
  fx.path(ctx); ctx.fill(); ctx.stroke();
  uiFxFront(fx, g.cx, g.cy, hex);
  ctx.fillStyle = hovered ? "#FFFFFF" : "#7FE7FF";
  ctx.font = "bold 18px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(testRangeOn ? "返回装备" : "点我回到规则", g.cx, g.cy);
}

/* ============================================================
 * 测试场（装备页「测试场」按钮进入）：靶子右侧的实时数据面板
 *   · 数据：过去 N 秒承受 DPS / 累计承受总伤害 / 自受击以来的平均 DPS
 *   · 选项：靶子半径（滑杆 10~100）/ 靶子接触伤害（滑杆 0~200）/ 可被追踪武器追踪（勾选）
 * 面板画在屏幕空间（锚在靶子的屏幕位置），因此始终贴在靶子右边且不随缩放变形。
 * ============================================================ */
// 面板整体几何（屏幕空间）：默认贴靶子右缘；超出屏幕右缘就翻到左侧，最后兜底钳进屏幕
// ⚠ 横向偏移固定用「最大半径」而不是当前半径：否则拖半径滑杆时面板会跟着左右移动，
//   而轨道又跟着面板动 → 拖动过程中鼠标与轨道的相对位置不断变化（值会自己漂）。
function testPanelGeom() {
  const P = CONFIG.testRange, t = trainingTarget;
  const sp = worldToScreen(t.x, t.y);
  const w = P.panelW;
  const h = P.panelPad * 2 + P.statRowH * 3 + P.sepH + P.rowH * 3 + P.clearGap + P.clearBtnH;
  const off = P.radiusMax * viewZoom + P.panelGap;
  let x = sp.x + off;
  if (x + w > W - 12) x = sp.x - off - w;
  x = clamp(x, 12, Math.max(12, W - w - 12));
  const y = clamp(sp.y - h / 2, 12, Math.max(12, H - h - 12));
  return { x: x, y: y, w: w, h: h };
}
// 选项区顶部 y（数据区 + 分隔之后）
function testOptionsTop() {
  const P = CONFIG.testRange, g = testPanelGeom();
  return g.y + P.panelPad + P.statRowH * 3 + P.sepH;
}
// 第 i 条滑杆（0 = 靶子半径 / 1 = 靶子接触伤害）的轨道行几何
function testSliderRowGeom(i) {
  const P = CONFIG.testRange, g = testPanelGeom();
  const cy = testOptionsTop() + i * P.rowH + P.rowH / 2;
  const left = g.x + P.panelPad + P.labelW;
  return { left: left, right: left + P.sliderW, cy: cy };
}
// 复选框（可被追踪武器追踪）几何
function testCheckRowGeom() {
  const P = CONFIG.testRange, g = testPanelGeom();
  const cy = testOptionsTop() + 2 * P.rowH + P.rowH / 2;
  return { cx: g.x + P.panelPad + P.boxSize / 2, cy: cy, w: P.boxSize, h: P.boxSize };
}
// 「清空伤害」按钮几何（勾选行下方居中）
function testClearBtnGeom() {
  const P = CONFIG.testRange, g = testPanelGeom();
  const cy = testOptionsTop() + 3 * P.rowH + P.clearGap + P.clearBtnH / 2;
  return { cx: g.x + g.w / 2, cy: cy, w: P.clearBtnW, h: P.clearBtnH };
}
// 滑杆位置 → 参数值（i = 0 半径 / 1 接触伤害）
function testSetSliderFromX(i, x) {
  const t = trainingTarget;
  if (!t) return;
  const P = CONFIG.testRange, r = testSliderRowGeom(i);
  const k = clamp((x - r.left) / Math.max(1, r.right - r.left), 0, 1);
  if (i === 0) t.setRadius(P.radiusMin + k * (P.radiusMax - P.radiusMin));
  else t.contactDamage = Math.round(P.contactMin + k * (P.contactMax - P.contactMin));
}
// 按下：命中滑杆 → 开始拖动；命中复选框 → 切换「可被追踪」；命中面板本体 → 仅消费点击
// 返回 true 表示这次 mousedown 已被面板消费（调用方不该再当成开火）
function handleTestRangeDown(x, y) {
  if (!testRangeOn || !trainingTarget) return false;
  if (state !== STATE.PLAYING && state !== STATE.PAUSED) return false;
  for (let i = 0; i < 2; i++) {
    const r = testSliderRowGeom(i);
    if (Math.abs(y - r.cy) <= 14 && x >= r.left - 14 && x <= r.right + 14) {
      testSliderDrag = i === 0 ? "radius" : "contact";
      testSetSliderFromX(i, x);
      return true;
    }
  }
  const c = testCheckRowGeom();
  if (inRect(x, y, c.cx, c.cy, c.w + 12, c.h + 10)) {
    trainingTarget.setTrackable(!trainingTarget.trackable);
    return true;
  }
  // 「清空伤害」按钮：受击数据归零
  const cb = testClearBtnGeom();
  if (inRect(x, y, cb.cx, cb.cy, cb.w, cb.h)) {
    trainingTarget.resetDamage();
    return true;
  }
  const g = testPanelGeom();
  return inRect(x, y, g.x + g.w / 2, g.y + g.h / 2, g.w, g.h);
}
// 数字展示：整数（累计伤害）不带小数；DPS 保留 1 位
function fmtDps(v) { return (Math.round(v * 10) / 10).toFixed(1); }
function drawTestRangePanel() {
  const P = CONFIG.testRange, t = trainingTarget, g = testPanelGeom();
  ctx.save();
  // 面板底
  uiRoundRectPath(ctx, g.x, g.y, g.w, g.h, 12);
  ctx.fillStyle = "rgba(10,14,22,0.82)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,176,60,0.5)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // 标题
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#FFB03C";
  ctx.font = "bold " + P.titleSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("测试靶", g.x + P.panelPad, g.y + P.panelPad + 6);
  ctx.textAlign = "right";
  ctx.fillStyle = "#8FA0B0";
  ctx.font = P.valueSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("半径 " + Math.round(t.r) + "px", g.x + g.w - P.panelPad, g.y + P.panelPad + 6);
  // 三条数据：标签左、大号数字右
  const stats = [
    { label: "过去 " + P.dpsWindow + " 秒 DPS", text: fmtDps(t.dps1s()), color: "#FFD24A" },
    { label: "累计总伤害", text: String(Math.round(t.totalDamage)), color: "#7FE7FF" },
    { label: "自受击以来 DPS", text: fmtDps(t.dpsSinceFirstHit()), color: "#B48CFF" }
  ];
  const statTop = g.y + P.panelPad + 22;
  for (let i = 0; i < stats.length; i++) {
    const cy = statTop + i * P.statRowH + P.statRowH / 2;
    ctx.textAlign = "left";
    ctx.fillStyle = "#9FB0C0";
    ctx.font = P.valueSize + "px 'Microsoft YaHei', sans-serif";
    ctx.fillText(stats[i].label, g.x + P.panelPad, cy);
    ctx.textAlign = "right";
    ctx.fillStyle = stats[i].color;
    ctx.font = "bold " + P.numSize + "px Consolas, 'Microsoft YaHei', monospace";
    ctx.fillText(stats[i].text, g.x + g.w - P.panelPad, cy);
  }
  // 分隔线
  const sepY = testOptionsTop() - P.sepH / 2;
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(g.x + P.panelPad, sepY);
  ctx.lineTo(g.x + g.w - P.panelPad, sepY);
  ctx.stroke();
  // 两条滑杆
  const sliderDefs = [
    { label: "靶子半径", i: 0, val: Math.round(t.r), mult: 1 },
    { label: "接触伤害", i: 1, val: Math.round(t.contactDamage), mult: 1 }
  ];
  for (const sd of sliderDefs) {
    const r = testSliderRowGeom(sd.i);
    const acting = (sd.i === 0 && testSliderDrag === "radius") || (sd.i === 1 && testSliderDrag === "contact");
    ctx.textAlign = "left";
    ctx.fillStyle = "#BFD0E0";
    ctx.font = P.valueSize + "px 'Microsoft YaHei', sans-serif";
    ctx.fillText(sd.label, g.x + P.panelPad, r.cy);
    // 轨道
    ctx.lineCap = "round";
    ctx.lineWidth = P.sliderH;
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath(); ctx.moveTo(r.left, r.cy); ctx.lineTo(r.right, r.cy); ctx.stroke();
    // 已选段
    const k = clamp((sd.val - (sd.i === 0 ? P.radiusMin : P.contactMin)) /
      Math.max(1, (sd.i === 0 ? P.radiusMax - P.radiusMin : P.contactMax - P.contactMin)), 0, 1);
    const kx = r.left + (r.right - r.left) * k;
    ctx.strokeStyle = acting ? "#FFFFFF" : "#FFB03C";
    ctx.beginPath(); ctx.moveTo(r.left, r.cy); ctx.lineTo(kx, r.cy); ctx.stroke();
    // 滑块
    ctx.fillStyle = acting ? "#FFFFFF" : "#FFD9A0";
    ctx.beginPath(); ctx.arc(kx, r.cy, P.sliderKnobR, 0, TAU); ctx.fill();
    // 数值
    ctx.textAlign = "right";
    ctx.fillStyle = acting ? "#FFFFFF" : "#FFD9A0";
    ctx.font = "bold 14px Consolas, 'Microsoft YaHei', monospace";
    ctx.fillText(String(sd.val), g.x + g.w - P.panelPad, r.cy);
  }
  // 勾选：可被追踪武器追踪
  const c = testCheckRowGeom();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = t.trackable ? "#FFB03C" : "#6A7686";
  ctx.fillStyle = t.trackable ? "rgba(255,176,60,0.22)" : "rgba(255,255,255,0.04)";
  uiRoundRectPath(ctx, c.cx - c.w / 2, c.cy - c.h / 2, c.w, c.h, 4);
  ctx.fill(); ctx.stroke();
  if (t.trackable) {
    ctx.strokeStyle = "#FFD9A0";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(c.cx - c.w * 0.28, c.cy);
    ctx.lineTo(c.cx - c.w * 0.05, c.cy + c.h * 0.24);
    ctx.lineTo(c.cx + c.w * 0.3, c.cy - c.h * 0.24);
    ctx.stroke();
  }
  ctx.textAlign = "left";
  ctx.fillStyle = "#BFD0E0";
  ctx.font = P.valueSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("可被追踪武器追踪", c.cx + c.w / 2 + 10, c.cy);
  // 「清空伤害」按钮：点击后三项受击数据全部归零
  const cb = testClearBtnGeom();
  const cbHover = inRect(mouse.x, mouse.y, cb.cx, cb.cy, cb.w, cb.h);
  uiRoundRectPath(ctx, cb.cx - cb.w / 2, cb.cy - cb.h / 2, cb.w, cb.h, 6);
  ctx.fillStyle = cbHover ? "rgba(255,176,60,0.28)" : "rgba(255,255,255,0.07)";
  ctx.fill();
  ctx.strokeStyle = cbHover ? "#FFD9A0" : "rgba(255,176,60,0.6)";
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = cbHover ? "#FFFFFF" : "#FFD9A0";
  ctx.font = "bold " + P.valueSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("清空伤害", cb.cx, cb.cy);
  ctx.restore();
}

// 居中逐字绘制（canvas 不普遍支持 letterSpacing，手动逐字保证字距）
function drawSpacedText(text, cx, cy, font, spacing, color) {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  if (text.length === 1) { ctx.fillText(text, cx, cy); return; }
  const total = ctx.measureText(text).width + spacing * (text.length - 1);
  let x = cx - total / 2;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = "left";
  for (const ch of text) {
    const w = ctx.measureText(ch).width;
    ctx.fillText(ch, x, cy);
    x += w + spacing;
  }
  ctx.textAlign = prevAlign;
}

function drawHUD() {
  const P = CONFIG.player;
  ctx.textBaseline = "alphabetic";
  // 左上：生命值 + 血条
  ctx.font = "16px Consolas, 'Courier New', monospace";
  ctx.textAlign = "left";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText(`生命 ${Math.max(0, Math.ceil(player.hp))}/${player.maxHpTotal}`, 20, 34);
  const barW = 160, barH = 8;
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1;
  ctx.strokeRect(20, 44, barW, barH);
  ctx.fillStyle = "#FFFFFF";
  // 按实际最大生命（含成长加成）计算比例，避免超过 100 时显示错误
  ctx.fillRect(20, 44, barW * clamp(player.hp / player.maxHpTotal, 0, 1), barH);

  // 右上：模式/波次 + 剩余敌怪 + 得分 + 历史最高分 + DPS
  ctx.textAlign = "right";
  if (trainingMode) ctx.fillText("训练场", W - 20, 34);   // 训练场：右上角显示「训练场」而非波次
  else if (playStyle === "siege") ctx.fillText("攻城玩法", W - 20, 34); // 攻城玩法：不显示波次
  else ctx.fillText(`波次 ${wave}`, W - 20, 34);
  ctx.fillText(`剩余敌怪 ${enemies.length}`, W - 20, 58);
  ctx.fillText(`得分 ${currentScore()}`, W - 20, 82);
  ctx.fillStyle = "#AAAAAA";
  ctx.fillText(`最高 ${highScore}`, W - 20, 106);
  ctx.fillText(`DPS ${Math.round(dps)}`, W - 20, 130);
  // 攻城玩法：当前区域 + 核心水晶承伤进度
  if (inSiege()) {
    ctx.fillStyle = "#FFD700";
    ctx.fillText(`当前区域 ${CONFIG.siege.zones[siegeZoneIdx].name}`, W - 20, 154);
    // 核心水晶生命无限（无尽模式，不可攻破）→ 永远只报累计承伤
    if (siegeCrystal) ctx.fillText(`水晶承伤 ${Math.round(siegeCrystal.totalDamage)}`, W - 20, 178);
  }
  // 暗夜鬼行：暗影漩涡累计承伤（25 波起可受击后显示）
  if (inNight() && darkVortex && wave >= CONFIG.night.vortex.lateWave) {
    ctx.fillStyle = "#FF5A5A";
    ctx.fillText(`漩涡承伤 ${Math.round(darkVortex.damageTaken)}`, W - 20, 154);
  }

}

// 左下角：经典玩法为武器列表（数字键 1/2/3 切换）；道具玩法为背包（1/2/3 使用消耗品）
function drawWeaponHUD() {
  if (inItemLike()) { drawInventoryHUD(); return; }
  const order = equippedWeapons(); // 只列出装备栏里的武器，数字键 = 装备栏位置
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = "15px Consolas, 'Microsoft YaHei', monospace";
  let x = 20;
  for (let i = 0; i < order.length; i++) {
    const key = order[i];
    const active = player.weapon === key;
    ctx.fillStyle = active ? "#FFFFFF" : "#666666";
    const label = `[${i + 1}] ${CONFIG.weapons[key].name}`;
    ctx.fillText(label, x, H - 20);
    x += ctx.measureText(label).width + 24;
  }
  // 冲刺模式指示（R135：改为设置页选项，这里只显示当前模式，不再带键帽）
  const mode = player.dashMode === 1 ? "朝光标" : "沿移动方向";
  ctx.fillStyle = "#888888";
  const dashLabel = "冲刺:" + mode;
  ctx.fillText(dashLabel, x, H - 20);
}

// —— 道具玩法：左下角背包（3 个槽位，数字键使用；右上角 × 丢弃）——
function invSlotGeom(i) {
  return { cx: 54 + i * 96, cy: H - 36, w: 84, h: 42 };
}
// 槽位右上角丢弃叉号几何（点击丢弃该组道具）
function invCrossGeom(i) {
  const g = invSlotGeom(i);
  return { x: g.cx + g.w / 2 - 9, y: g.cy - g.h / 2 + 9, r: 9 };
}
function drawInventoryHUD() {
  ctx.textBaseline = "middle";
  for (let i = 0; i < CONFIG.items.inventorySlots; i++) {
    const g = invSlotGeom(i);
    const kind = invOrder[i];
    const count = kind ? inventory[kind] : 0;
    const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.w, g.h);
    ctx.fillStyle = hovered ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)";
    ctx.strokeStyle = count > 0 ? "#AAAAAA" : "#444444";
    ctx.lineWidth = 1.5;
    uiRoundRectPath(ctx, g.cx - g.w / 2, g.cy - g.h / 2, g.w, g.h, Math.min(CONFIG.fx.uiCardRadius, g.h / 2));
    ctx.fill();
    ctx.stroke();
    if (kind) {
      // 槽位左侧小素材图（自带底圆；素材未就绪时画灰色圆兜底）
      if (!drawImageFit(IMG[kind], g.cx - 22, g.cy, 26)) {
        ctx.fillStyle = "#888888";
        ctx.beginPath();
        ctx.arc(g.cx - 22, g.cy, 13, 0, TAU);
        ctx.fill();
      }
      // 右侧：序号 + 数量
      ctx.font = "14px Consolas, 'Microsoft YaHei', monospace";
      ctx.textAlign = "left";
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(`${i + 1}`, g.cx - 4, g.cy - 8);
      ctx.fillStyle = "#FFD700";
      ctx.fillText(`×${count}`, g.cx - 4, g.cy + 8);
      // 右上角丢弃叉号（悬停高亮红色）
      const c = invCrossGeom(i);
      const hov = dist(mouse.x, mouse.y, c.x, c.y) <= c.r;
      ctx.strokeStyle = hov ? "#FF6B6B" : "#777777";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(c.x - 4, c.y - 4);
      ctx.lineTo(c.x + 4, c.y + 4);
      ctx.moveTo(c.x + 4, c.y - 4);
      ctx.lineTo(c.x - 4, c.y + 4);
      ctx.stroke();
    } else {
      ctx.font = "14px Consolas, 'Microsoft YaHei', monospace";
      ctx.textAlign = "center";
      ctx.fillStyle = "#555555";
      ctx.fillText(`[${i + 1}] ─`, g.cx, g.cy);
    }
  }
  ctx.textAlign = "left";
  ctx.font = "14px Consolas, 'Microsoft YaHei', monospace";
  const infoX = invSlotGeom(CONFIG.items.inventorySlots - 1).cx + 60;
  // 铁皮药剂 / 超级磁铁等状态改由玩家下方的 Buff 列表统一显示（见 drawPlayerBuffs）
  // 冲刺模式指示（与经典玩法一致；R135：模式在首页-设置里选，这里不带键帽）
  ctx.fillStyle = "#888888";
  ctx.fillText("冲刺:" + (player.dashMode === 1 ? "朝光标" : "沿移动方向"), infoX, H - 28);
  ctx.textBaseline = "alphabetic";
}

// —— 道具悬浮提示：[名称]（黄）+ 类型标注（浅蓝，第一行末尾）+ 说明（白，另起一行），位于光标右上角 ——
function drawItemTooltip(name, desc, tx, ty, tag) {
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  const nameW = ctx.measureText("[" + name + "]").width;
  let firstLineW = nameW;
  if (tag) firstLineW += 10 + ctx.measureText(tag).width; // 名称后跟类型标注
  const descLines = wrapText(desc, 300);
  let w = firstLineW;
  ctx.font = "13px 'Microsoft YaHei', sans-serif";
  for (const ln of descLines) w = Math.max(w, ctx.measureText(ln).width);
  const boxH = 26 + descLines.length * 18 + 4;
  // 衬底：左边缘在光标右侧 18px，底边在光标上方 12px（右上角）；顶部贴边时下移防出屏
  const bx = tx + 18;
  let by = ty - 12 - boxH;
  if (by < 8) by = 8;
  ctx.fillStyle = "rgba(0,0,0,0.78)";
  uiRoundRectPath(ctx, bx, by, w + 16, boxH, CONFIG.fx.uiTooltipRadius);
  ctx.fill();
  ctx.fillStyle = "#FFD700";
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  ctx.fillText("[" + name + "]", bx + 8, by + 5);
  if (tag) {
    ctx.fillStyle = "#9FD8FF";
    ctx.font = "12px 'Microsoft YaHei', sans-serif";
    ctx.fillText(tag, bx + 8 + nameW + 10, by + 8);
  }
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "13px 'Microsoft YaHei', sans-serif";
  descLines.forEach((ln, i) => ctx.fillText(ln, bx + 8, by + 31 + i * 18));
  ctx.textBaseline = "alphabetic";
}

// 每帧检测：光标悬停在场上的道具或背包槽位上时显示提示
function drawItemTooltips() {
  if (!inItemLike()) return;
  for (const it of fieldItems) {
    const sp = worldToScreen(it.x, it.y);   // 视野缩放感知的世界→屏幕换算
    if (dist(mouse.x, mouse.y, sp.x, sp.y) <= it.r * viewZoom + 6) {
      drawItemTooltip(it.name, it.desc, mouse.x, mouse.y, it.typeTag);
      return;
    }
  }
  for (let i = 0; i < invOrder.length; i++) {
    const g = invSlotGeom(i);
    if (inRect(mouse.x, mouse.y, g.cx, g.cy, g.w, g.h)) {
      const it = CONFIG.items.consumable[invOrder[i]];
      drawItemTooltip(it.name, it.desc, mouse.x, mouse.y, "消耗类");
      return;
    }
  }
}

/* ============================================================
 * UI 按钮 / 卡片特效（移植自「特效试验场」Demo）
 *   待机：呼吸辉光 + 边框流光 + 高光扫过
 *   悬停：弹簧放大 + 光标跟随光池 + 边框骤亮
 *   按下：弹簧下压 + 命中点涟漪 + 火花（加法混合）
 * 状态按 key 缓存（弹簧 / 涟漪 / 随机相位），逐帧在 updateUiFx() 推进。
 * 泛光一律「预渲染柔光贴图 + drawImage」，与战场泛光同一套思路（不碰 shadowBlur）。
 * 卡片（玩法 / 对手选择等）只叠加特效，本体样式仍由各自绘制代码保持原样。
 * ============================================================ */
const uiStates = new Map();
const uiSparks = [];
const uiRipples = [];   // 全局涟漪：在 mousedown 当刻生成、画在界面层之上 —— 页面切换也不会被打断
let uiLastTime = 0;

function hexToRgb(hex) {
  return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
}
function rgbStr(rgb) { return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ","; }
function mixHex(hexA, hexB, t) {
  const A = hexToRgb(hexA), B = hexToRgb(hexB);
  return "rgb(" + Math.round(A[0] + (B[0] - A[0]) * t) + "," +
                  Math.round(A[1] + (B[1] - A[1]) * t) + "," +
                  Math.round(A[2] + (B[2] - A[2]) * t) + ")";
}
function uiRoundRectPath(g, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
// 以 (cx,cy) 为中心、按弹簧倍率 kk 缩放的直角矩形路径（保留旧直角样式的按钮用）
function ctx2RectPath(g, cx, cy, w, h, kk) {
  g.beginPath();
  g.rect(cx - w * kk / 2, cy - h * kk / 2, w * kk, h * kk);
}
function uiState(key) {
  let s = uiStates.get(key);
  if (s) return s;
  if (uiStates.size > 300) uiStates.clear(); // 兜底：键不会无限增长
  s = { hv: 0, hvV: 0, hvT: 0, pv: 0, pvV: 0, pvT: 0, seed: rand(0, TAU) };
  uiStates.set(key, s);
  return s;
}
// 欠阻尼弹簧（有回弹）：与 Demo 同参数（k = 240 / damp = 16）
function uiSpringTo(s, f, target, dt) {
  const a = 240 * (target - s[f]) - 16 * s[f + "V"];
  s[f + "V"] += a * dt;
  s[f] += s[f + "V"] * dt;
  if (Math.abs(s[f] - target) < 0.001 && Math.abs(s[f + "V"]) < 0.01) { s[f] = target; s[f + "V"] = 0; }
}
function updateUiFx(dt) {
  const d = Math.min(Math.max(dt, 0), 1 / 40);
  for (const s of uiStates.values()) {
    uiSpringTo(s, "hv", s.hvT, d);
    uiSpringTo(s, "pv", s.pvT, d);
  }
  for (let i = uiRipples.length - 1; i >= 0; i--) {
    uiRipples[i].t += d;
    if (uiRipples[i].t >= uiRipples[i].dur) uiRipples.splice(i, 1);
  }
  for (let i = uiSparks.length - 1; i >= 0; i--) {
    const p = uiSparks[i];
    p.life -= d;
    if (p.life <= 0) { uiSparks.splice(i, 1); continue; }
    const dr = Math.exp(-p.drag * d);
    p.vx *= dr; p.vy *= dr;
    p.x += p.vx * d; p.y += p.vy * d;
  }
}
function uiSpark(x, y, hue, n, clip) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, TAU), sp = rand(110, 330), life = rand(0.24, 0.5);
    uiSparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life, maxLife: life,
      hue: hue + rand(-14, 14), size: rand(1.6, 3.2), drag: rand(3, 5.5), clip: clip || null });
  }
}
function drawUiSparks() {
  if (!uiSparks.length && !uiRipples.length) return;
  ctx.globalCompositeOperation = "lighter";
  // 全局涟漪：mousedown 当刻生成（命中点处向外扩散的白环），画在界面之上 → 页面切换也能放完
  for (const rp of uiRipples) {
    const kk = rp.t / rp.dur;
    ctx.globalAlpha = (1 - kk) * 0.42;
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = Math.max(1, 3.2 * (1 - kk));
    ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.maxR * (1 - Math.pow(1 - kk, 2.4)), 0, TAU); ctx.stroke();
  }
  for (const p of uiSparks) {
    const k = Math.max(0, p.life / p.maxLife);
    if (p.clip) { ctx.save(); ctx.beginPath(); ctx.rect(p.clip.x, p.clip.y, p.clip.w, p.clip.h); ctx.clip(); }
    ctx.globalAlpha = Math.min(1, k * 1.7);
    ctx.fillStyle = glowColorStr(p.hue, 0.95);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (0.4 + k * 0.8), 0, TAU); ctx.fill();
    ctx.globalAlpha = Math.min(0.5, k * 0.55);
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 3 * (0.4 + k), 0, TAU); ctx.fill();
    if (p.clip) ctx.restore();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}
// 预渲染「圆角柔光」贴图：叠若干层逐渐外扩的低透明圆角矩形 ≈ 柔光（比 shadowBlur 便宜）
const UI_GLOW_CACHE = new Map();
function uiGlowCard(hex, w, h, r, blur) {
  const key = hex + "|" + Math.round(w) + "|" + Math.round(h) + "|" + Math.round(r) + "|" + blur;
  let cv = UI_GLOW_CACHE.get(key);
  if (cv) return cv;
  if (UI_GLOW_CACHE.size > 300) UI_GLOW_CACHE.clear();
  const pad = blur, rgb = hexToRgb(hex), steps = 18;
  cv = document.createElement("canvas");
  cv.width = Math.ceil(w + pad * 2); cv.height = Math.ceil(h + pad * 2);
  const g = cv.getContext("2d");
  g.fillStyle = "rgb(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + ")";
  for (let i = steps; i >= 1; i--) {
    const t = i / steps, grow = pad * t;
    g.globalAlpha = 0.11 * Math.pow(1 - t, 1.7);
    uiRoundRectPath(g, pad - grow, pad - grow, w + grow * 2, h + grow * 2, r + grow);
    g.fill();
  }
  g.globalAlpha = 1; // 复位（测试环境的离屏 ctx 与主 ctx 共用同一个桩，避免污染 alpha 断言）
  UI_GLOW_CACHE.set(key, cv);
  return cv;
}
// 按钮按下 / 悬停状态推进（弹簧用）。涟漪与火花已改为 mousedown 当刻全局生成（uiClickPulse），
// 这样「点击按钮切换页面」时特效也不会被页面切换打断。
function uiPressTick(key, cx, cy, w, h, hovered, hex, clip) {
  const st = uiState(key);
  st.hvT = hovered ? 1 : 0;
  const press = !!(hovered && mouse.left);
  st.pvT = press ? 1 : 0;
  return st;
}
// mousedown 当刻的全局点击反馈：命中点涟漪 + 火花（加法混合，画在界面层之上）
function uiClickPulse(x, y) {
  uiRipples.push({ t: 0, dur: 0.6, x, y, maxR: 52 });
  uiSpark(x, y, hexHue(CONFIG.fx.uiButtonColor), 12, null);
}
// 本体「之下」：外发光 + 悬停光池 + 高光扫过
//   opts = { hex, hovered, clip, r, scale }
//   返回 { st, k, path } —— path(g) 是「已按弹簧缩放」的路径，供本体填充 / 描边 / 裁剪复用
function uiFxBack(key, pathFn, cx, cy, w, h, opts) {
  const st = uiPressTick(key, cx, cy, w, h, opts.hovered, opts.hex, opts.clip);
  const sc = (opts.scale || 0);
  const k = 1 + sc * st.hv - sc * 1.7 * st.pv;
  const path = (g) => pathFn(g, k);
  const rgb = hexToRgb(opts.hex);
  // ① 外发光（呼吸 + 悬停 / 按下骤亮）
  const card = uiGlowCard(opts.hex, w, h, opts.r || 0, Math.round(Math.min(w, h) * 0.45) + 10);
  const energy = (0.34 + 0.15 * Math.sin(globalTime * 1.9 + st.seed)) + st.hv * 0.85 + st.pv * 1.0;
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = Math.min(1, energy * 0.62 * CONFIG.fx.uiGlow);
  ctx.drawImage(card, cx - card.width * k / 2, cy - card.height * k / 2, card.width * k, card.height * k);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  // ② 悬停光池（跟着光标走）
  if (st.hv > 0.01) {
    ctx.save();
    path(ctx); ctx.clip();
    const rad = Math.max(w, h) * (opts.poolR !== undefined ? opts.poolR : 0.95);
    const poolA = (opts.pool !== undefined ? opts.pool : 0.36) * st.hv;
    const pg = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, rad);
    pg.addColorStop(0, rgbStr(rgb) + poolA.toFixed(3) + ")");
    pg.addColorStop(1, rgbStr(rgb) + "0)");
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = pg;
    ctx.fillRect(cx - w * k / 2 - 2, cy - h * k / 2 - 2, w * k + 4, h * k + 4);
    ctx.restore();
    ctx.globalCompositeOperation = "source-over";
  }
  // ③ 周期高光扫过（待机也有；悬停更亮）
  const sp = (globalTime * 0.42 + st.seed * 0.37) % 1;
  if (sp < 0.3) {
    const kk = sp / 0.3;
    const x = cx - w * k / 2, y = cy - h * k / 2, bw = w * k, bh = h * k;
    const bandX = x - bw * 0.6 + kk * (bw * 1.9);
    const amp = (0.16 + st.hv * 0.26) * Math.sin(kk * Math.PI);
    ctx.save();
    path(ctx); ctx.clip();
    const bg = ctx.createLinearGradient(bandX - bw * 0.22, 0, bandX + bw * 0.22, 0);
    bg.addColorStop(0, "rgba(255,255,255,0)");
    bg.addColorStop(0.5, "rgba(255,255,255," + amp.toFixed(3) + ")");
    bg.addColorStop(1, "rgba(255,255,255,0)");
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = bg;
    ctx.fillRect(x, y, bw, bh);
    ctx.restore();
    ctx.globalCompositeOperation = "source-over";
  }
  return { st, k, path };
}
// 本体「之上」（文字之前）：边框流光（涟漪已改为 mousedown 当刻的全局特效，见 drawUiSparks）
function uiFxFront(fx, cx, cy, hex) {
  const st = fx.st, rgb = hexToRgb(hex);
  ctx.save();
  fx.path(ctx);
  ctx.clip();
  if (ctx.createConicGradient) { // 边框流光：conic 渐变绕中心旋转 → 两颗彗星沿边框跑
    const cg = ctx.createConicGradient(globalTime * 0.85 + st.seed, cx, cy);
    cg.addColorStop(0.00, "rgba(255,255,255,0)");
    cg.addColorStop(0.05, "rgba(255,255,255," + (0.55 + st.hv * 0.45).toFixed(3) + ")");
    cg.addColorStop(0.13, "rgba(255,255,255,0)");
    cg.addColorStop(0.50, "rgba(255,255,255,0)");
    cg.addColorStop(0.55, "rgba(255,255,255," + (0.28 + st.hv * 0.35).toFixed(3) + ")");
    cg.addColorStop(0.63, "rgba(255,255,255,0)");
    cg.addColorStop(1.00, "rgba(255,255,255,0)");
    ctx.globalCompositeOperation = "lighter";
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = cg;
    fx.path(ctx);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

// 通用按钮：圆角矩形（深底 + 同色渐层 + 内顶高光），叠 Demo 的泛光 / 流光 / 涟漪 / 火花
// （待机呼吸辉光 / 悬停弹簧放大 + 光标光池 / 按下回弹 + 火化 / 释放过冲）
function drawButton(label, cx, cy, w, h, hovered) {
  const hex = CONFIG.fx.uiButtonColor;
  const r = Math.min(CONFIG.fx.uiButtonRadius, h / 2);
  const key = "btn|" + label + "|" + Math.round(cx) + "," + Math.round(cy) + "," + Math.round(w) + "," + Math.round(h);
  const fx = uiFxBack(key,
    (g, k) => uiRoundRectPath(g, cx - w * k / 2, cy - h * k / 2, w * k, h * k, r * k),
    cx, cy, w, h, { hex, hovered, r, scale: 0.045 });
  const k = fx.k, st = fx.st;
  const x = cx - w * k / 2, y = cy - h * k / 2, bw = w * k, bh = h * k;
  ctx.save();
  fx.path(ctx);
  // 本体：深底 + 同色渐层
  const bg = ctx.createLinearGradient(0, y, 0, y + bh);
  bg.addColorStop(0, mixHex("#12202f", hex, 0.22 + st.hv * 0.16));
  bg.addColorStop(1, mixHex("#080e18", hex, 0.08 + st.hv * 0.10));
  ctx.fillStyle = bg;
  ctx.fillRect(x, y, bw, bh);
  // 内顶高光（玻璃感）
  const hg = ctx.createLinearGradient(0, y, 0, y + bh * 0.55);
  hg.addColorStop(0, "rgba(255,255,255," + (0.12 + st.hv * 0.10).toFixed(3) + ")");
  hg.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = hg;
  ctx.fillRect(x, y, bw, bh * 0.55);
  // 按下：内阴影
  if (st.pv > 0.01) {
    const sg = ctx.createLinearGradient(0, y, 0, y + bh);
    sg.addColorStop(0, "rgba(0,0,0," + (0.30 * st.pv).toFixed(3) + ")");
    sg.addColorStop(0.6, "rgba(0,0,0,0)");
    ctx.fillStyle = sg;
    ctx.fillRect(x, y, bw, bh);
  }
  ctx.restore();
  // 边框（悬停骤亮）
  ctx.strokeStyle = rgbStr(hexToRgb(hex)) + (0.30 + st.hv * 0.50).toFixed(3) + ")";
  ctx.lineWidth = 1.5;
  fx.path(ctx);
  ctx.stroke();
  uiFxFront(fx, cx, cy, hex);
  // 文字
  ctx.fillStyle = st.hv > 0.5 ? "#FFFFFF" : "#E6F5FF";
  ctx.font = "22px 'Microsoft YaHei', sans-serif";
  const prevAlignBtn = ctx.textAlign;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, cx, cy);
  ctx.textAlign = prevAlignBtn;
  ctx.textBaseline = "alphabetic";
}

/* ============================================================
 * 成就界面：首页右下角入口 / 成就页（卡片列表 + 滚动条）/ 游戏内解锁卡片
 * ============================================================ */
// —— 对勾路径（k = 0~1 的书写进度，用于「打钩」特效）——
function drawCheckMark(cx, cy, k, color = "#5BE07A", lw = 3) {
  const s = 9;
  const p1 = { x: cx - s * 0.85, y: cy + s * 0.05 };
  const p2 = { x: cx - s * 0.15, y: cy + s * 0.7 };
  const p3 = { x: cx + s * 0.9, y: cy - s * 0.8 };
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  if (k <= 0.5) {                 // 第一笔：短斜线自上而下
    const t = clamp(k / 0.5, 0, 1);
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p1.x + (p2.x - p1.x) * t, p1.y + (p2.y - p1.y) * t);
  } else {                        // 第二笔：长斜线向右上
    const t = clamp((k - 0.5) / 0.5, 0, 1);
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.lineTo(p2.x + (p3.x - p2.x) * t, p2.y + (p3.y - p2.y) * t);
  }
  ctx.stroke();
  ctx.restore();
}

// —— 首页右下角入口通用几何：index 0 = 最右，向左依次增大 ——
// 从左到右：存档(3) / 设置(2) / 成就(1) / 皮肤(0)
function cornerBadgeGeom(index) {
  const B = CONFIG.achievements.badge;
  return {
    cx: W - B.marginX - B.w / 2 - index * (B.w + B.gap), cy: H - B.marginY - B.h / 2,
    w: B.w, h: B.h,
    hitW: B.w + B.hitPad * 2, hitH: B.h + B.hitPad * 2 // 命中区略放大，方便点击
  };
}
function achBadgeGeom() { return cornerBadgeGeom(CONFIG.achievements.badgeIndex); }
function saveBadgeGeom() { return cornerBadgeGeom(CONFIG.save.badgeIndex); }
function controlsBadgeGeom() { return cornerBadgeGeom(CONFIG.controls.badgeIndex); }
function drawAchBadge() {
  const B = CONFIG.achievements.badge;
  const g = achBadgeGeom();
  const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.hitW, g.hitH);
  const x0 = g.cx - B.w / 2, y0 = g.cy - B.h / 2;
  const icx = x0 + B.w / 2, icy = y0 + B.iconR + 1;
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 勋章素材图（assets/image/achievement.png）
  ctx.filter = hovered ? "brightness(1.4)" : "none"; // 悬停提亮（替代旧的手绘变色）
  if (!drawImageFit(IMG.achievement, icx, icy, B.imgSize)) {
    ctx.fillStyle = "#888888";
    ctx.beginPath(); ctx.arc(icx, icy, B.iconR * 0.8, 0, TAU); ctx.fill();
  }
  ctx.filter = "none";
  // 「成就」小字
  ctx.fillStyle = hovered ? "#FFFFFF" : "#BDBDBD";
  ctx.font = B.textSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("成就", icx, y0 + B.h - B.textSize / 2 - 1);
  ctx.restore();
}

// 右下角「设置」入口：手柄素材图（assets/image/key.png）+ 下方小字
function drawControlsBadge() {
  const B = CONFIG.achievements.badge;
  const g = controlsBadgeGeom();
  const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.hitW, g.hitH);
  const x0 = g.cx - B.w / 2, y0 = g.cy - B.h / 2;
  const icx = x0 + B.w / 2, icy = y0 + B.iconR + 1;
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 手柄素材图
  ctx.filter = hovered ? "brightness(1.4)" : "none";
  if (!drawImageFit(IMG.controls, icx, icy, B.imgSize)) {
    ctx.fillStyle = "#888888";
    ctx.beginPath(); ctx.arc(icx, icy, B.iconR * 0.8, 0, TAU); ctx.fill();
  }
  ctx.filter = "none";
  // 「设置」小字
  ctx.fillStyle = hovered ? "#FFFFFF" : "#BDBDBD";
  ctx.font = B.textSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("设置", icx, y0 + B.h - B.textSize / 2 - 1);
  ctx.restore();
}

// —— 成就页：单列卡片 + 右侧滚动条（拖动 / 滚轮 / ↑↓）——
function achListGeom() {
  const P = CONFIG.achievements.page;
  return {
    listTop: P.top, listBottom: H - P.bottomPad,
    listH: Math.max(1, H - P.bottomPad - P.top),
    cardW: P.cardW, cardH: P.cardH, gap: P.gap,
    x: W / 2 - P.cardW / 2
  };
}
function achContentH() {
  const P = CONFIG.achievements.page;
  return achFiltered().length * (P.cardH + P.gap) - P.gap;
}
function achMaxScroll() {
  return Math.max(0, achContentH() - achListGeom().listH);
}
function achClampScroll() {
  achScroll = clamp(achScroll, 0, achMaxScroll());
  return achScroll;
}
function achCardTop(i) {
  const g = achListGeom(), P = CONFIG.achievements.page;
  return g.listTop - achScroll + i * (P.cardH + P.gap);
}
// 滚动条几何（轨道 + 滑块）
function achScrollbarGeom() {
  const g = achListGeom(), P = CONFIG.achievements.page;
  const content = Math.max(achContentH(), g.listH);
  const thumbH = Math.max(34, g.listH * g.listH / content);
  const max = achMaxScroll();
  const thumbY = g.listTop + (max > 0 ? (achScroll / max) * (g.listH - thumbH) : 0);
  return { x: g.x + g.cardW + 20, w: P.scrollbarW, trackY: g.listTop, trackH: g.listH, thumbY, thumbH };
}
// 拖动滚动条：把光标 y 映射为滚动偏移
function achScrollToY(y) {
  const sb = achScrollbarGeom(), max = achMaxScroll();
  const span = sb.trackH - sb.thumbH;
  if (span <= 0 || max <= 0) { achScroll = 0; return; }
  const k = clamp((y - achScrollGrabOffset - sb.trackY) / span, 0, 1);
  achScroll = k * max;
}
function drawAchScrollbar() {
  const sb = achScrollbarGeom();
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.fillRect(sb.x, sb.trackY, sb.w, sb.trackH);
  ctx.fillStyle = achScrollDrag ? "#FFE066" : "#C9A227";
  ctx.fillRect(sb.x, sb.thumbY, sb.w, sb.thumbH);
}
// 彩虹卡判定（R122）：炼狱区「已完成」的成就 = 流动彩虹（与炼狱挂件 / 炼狱武器同款）
function achCardRainbow(a, full) { return !!full && achCat(a) === 1; }
function drawAchCard(a, i) {
  const P = CONFIG.achievements.page, g = achListGeom();
  const top = achCardTop(i);
  if (top + P.cardH < g.listTop - 2 || top > g.listBottom + 2) return; // 视区外不绘制
  const full = achIsFull(a);
  const x = g.x, y = top;
  // R131：「光明」= 随机高亮色 + 剧烈颤动 + 残影（不走流动彩虹）
  const wildA = !!full && a.id === "light";
  const wsA = wildA ? wildShake(wildHash(a.id)) : null;
  const rainbow = achCardRainbow(a, full) && !wildA;   // R122：炼狱区「已完成」的成就走彩虹卡
  const RC = CONFIG.equipment.rainbowCard;
  if (wsA) {
    drawWildGhost(x, y, P.cardW, P.cardH, P.cardR, wsA.color);
    ctx.save();
    ctx.translate(wsA.dx, wsA.dy);
  }
  ctx.fillStyle = wildA
    ? "rgba(255,255,255,0.10)"
    : (rainbow
      ? "rgba(255,255,255,0.06)"
      : (full ? "rgba(255,215,0,0.10)" : "rgba(255,255,255,0.05)"));
  if (wildA) {
    ctx.strokeStyle = wsA.color;
    ctx.lineWidth = 3;
  } else if (rainbow) {
    ctx.strokeStyle = rainbowCardGrad(x, y, x + P.cardW, y + P.cardH);
    ctx.lineWidth = RC.lineWidth;
  } else {
    ctx.strokeStyle = full ? "#FFD700" : "#5A5A5A";
    ctx.lineWidth = 1.5;
  }
  uiRoundRectPath(ctx, x, y, P.cardW, P.cardH, P.cardR); ctx.fill(); ctx.stroke();
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  // 成就名（彩虹卡：名称也用同一条流动渐变；「光明」：随机高亮色）
  ctx.fillStyle = wildA
    ? wsA.color
    : (rainbow
      ? rainbowCardGrad(x + 24, y + 26, x + P.cardW - 90, y + 26)
      : (full ? "#FFD700" : "#DDDDDD"));
  ctx.font = "bold 22px 'Microsoft YaHei', sans-serif";
  ctx.fillText(a.name, x + 24, y + 26);
  // 成就介绍
  ctx.fillStyle = full ? "#CFCFCF" : "#8C8C8C";
  ctx.font = "14px 'Microsoft YaHei', sans-serif";
  ctx.fillText(a.desc, x + 24, y + 52);
  // 完成进度：进度条 + 文本
  const barW = 170, barH = 6, bx = x + 24, by = y + P.cardH - 22;
  const frac = clamp(a.progress() / a.goal, 0, 1);
  ctx.strokeStyle = "#555555";
  ctx.lineWidth = 1;
  ctx.strokeRect(bx, by, barW, barH);
  ctx.fillStyle = full ? "#5BE07A" : "#7FE7FF";
  ctx.fillRect(bx, by, barW * frac, barH);
  ctx.fillStyle = full ? "#5BE07A" : "#AAAAAA";
  ctx.font = "13px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillText(full ? "已完成" : ("进度 " + achProgressOf(a) + " / " + a.goal), bx + barW + 14, by + barH / 2);
  // 右侧状态：金色打钩 = 已完成，灰圈 = 未完成
  const cxx = x + P.cardW - 42, cyy = y + P.cardH / 2;
  ctx.strokeStyle = full ? "#FFD700" : "#4A4A4A";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cxx, cyy, 16, 0, TAU); ctx.stroke();
  if (full) drawCheckMark(cxx, cyy, 1, "#FFD700", 2.6);
  if (wsA) ctx.restore();   // R131：颤动位移收尾
}
function drawAchievementsScreen() {
  const P = CONFIG.achievements.page, g = achListGeom();
  achClampScroll();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#FFD700";
  ctx.font = P.titleSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("成就", W / 2, 66);
  ctx.fillStyle = "#AAAAAA";
  ctx.font = "18px 'Microsoft YaHei', sans-serif";
  ctx.fillText("已完成成就数 " + achDoneCount() + " / " + ACHIEVEMENTS.length, W / 2, 110);
  // 「普通 | 炼狱」筛选菜单（R119）：标题下方居中，卡片列表只显示当前区
  drawCatMenu(W / 2, achCatMenuGeom().cy, 0.8, catSlideOf("ach"), UI_CAT_LABELS[0], UI_CAT_LABELS[1]);
  const shown = achFiltered();
  if (shown.length === 0) {
    ctx.fillStyle = "#777777";
    ctx.font = "16px 'Microsoft YaHei', sans-serif";
    ctx.fillText("这个区暂时没有内容", W / 2, g.listTop + 40);
  }
  // 列表（裁剪到可视区，卡片从窗口外滚入/滚出）
  ctx.save();
  ctx.beginPath();
  ctx.rect(g.x - 6, g.listTop, g.cardW + 12, g.listH);
  ctx.clip();
  for (let i = 0; i < shown.length; i++) drawAchCard(shown[i], i);
  ctx.restore();
  drawAchScrollbar();
  // 返回
  const by = H - 54;
  const hovered = inRect(mouse.x, mouse.y, W / 2, by, 160, 44);
  drawButton("返回", W / 2, by, 160, 44, hovered);
  ctx.fillStyle = "#555555";
  ctx.font = "13px 'Microsoft YaHei', sans-serif";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("滚轮 / ↑↓ 浏览", W / 2, by + 36);
}

// —— 游戏内解锁卡片：从屏幕右侧偏上滑入 → 打钩 → 停留 3s → 向右滑出 ——
function drawAchPopups() {
  if (achPopups.length === 0) return;
  const P = CONFIG.achievements.popup;
  const pop = achPopups[0], a = pop.a;
  const x = W - P.marginRight - P.w + achPopupOffsetX(pop.t);
  const y = H * P.centerYRatio - P.h / 2;
  ctx.save();
  ctx.fillStyle = "rgba(18,16,4,0.95)";
  ctx.strokeStyle = "#FFD700";
  ctx.lineWidth = 2;
  uiRoundRectPath(ctx, x, y, P.w, P.h, P.cardR); ctx.fill(); ctx.stroke();
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = "#FFD700";
  ctx.font = "11px 'Microsoft YaHei', sans-serif";
  ctx.fillText("成就解锁！", x + 20, y + 18);
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 19px 'Microsoft YaHei', sans-serif";
  ctx.fillText(a.name, x + 20, y + 40);
  ctx.fillStyle = "#B8B8B8";
  ctx.font = "12px 'Microsoft YaHei', sans-serif";
  const lines = wrapText(a.desc, P.w - 118);
  for (let i = 0; i < Math.min(2, lines.length); i++) ctx.fillText(lines[i], x + 20, y + 64 + i * 16);
  // 打钩特效：滑入结束后开始（右侧绿色对勾逐笔写出 + 扩散光环）
  const t = pop.t - P.slideTime;
  if (t > 0) {
    const k = clamp(t / P.checkTime, 0, 1);
    const cx = x + P.w - 50, cy = y + P.h / 2;
    ctx.strokeStyle = "rgba(91,224,122," + (0.85 * (1 - k)).toFixed(3) + ")";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, 17 + 20 * k, 0, TAU); ctx.stroke();
    drawCheckMark(cx, cy, clamp(k * 1.35, 0, 1), "#5BE07A", 4);
  }
  ctx.restore();
}

/* ============================================================
 * 存档界面：首页右下角入口 / 存档页（导出 · 导入）
 * ============================================================ */
// —— 首页右下角「存档」入口：文件素材图（assets/image/file.png）+ 下方小字 ——
function drawSaveBadge() {
  const B = CONFIG.achievements.badge;
  const g = saveBadgeGeom();
  const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.hitW, g.hitH);
  const x0 = g.cx - B.w / 2, y0 = g.cy - B.h / 2;
  const icx = x0 + B.w / 2, icy = y0 + B.iconR + 1;
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 文件素材图
  ctx.filter = hovered ? "brightness(1.4)" : "none";
  if (!drawImageFit(IMG.save, icx, icy, B.imgSize)) {
    ctx.fillStyle = "#888888";
    ctx.beginPath(); ctx.arc(icx, icy, B.iconR * 0.8, 0, TAU); ctx.fill();
  }
  ctx.filter = "none";
  // 「存档」小字
  ctx.fillStyle = hovered ? "#FFFFFF" : "#BDBDBD";
  ctx.font = B.textSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("存档", icx, y0 + B.h - B.textSize / 2 - 1);
  ctx.restore();
}

// —— 存档页：导出 / 导入两个按钮 + 结果提示 ——
function saveButtonGeom() {
  const S = CONFIG.save;
  return [
    { id: "export", label: "导出存档", cx: W / 2, cy: S.btnTop, w: S.btnW, h: S.btnH,
      desc: "把本地全部进度打包，下载到你的电脑" },
    { id: "import", label: "导入存档", cx: W / 2, cy: S.btnTop + S.btnH + S.btnGap, w: S.btnW, h: S.btnH,
      desc: "选择存档文件并导入到游戏中" }
  ];
}
function drawSaveScreen() {
  const S = CONFIG.save;
  ctx.textAlign = "center";
  ctx.fillStyle = "#7FE3FF";
  ctx.font = S.titleSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("存档", W / 2, 66);
  ctx.fillStyle = "#AAAAAA";
  ctx.font = "18px 'Microsoft YaHei', sans-serif";
  ctx.fillText("备份你的全部进度，或还原你的进度", W / 2, 110);
  for (const b of saveButtonGeom()) {
    const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h);
    const main = b.id === "export";
    const col = main ? "#7FE3FF" : "#FFD700";
    // 新特效层（圆角矩形）：泛光 / 光池 / 流光 / 按下弹簧
    const fx = uiFxBack("save:" + b.id,
      (g, kk) => uiRoundRectPath(g, b.cx - b.w * kk / 2, b.cy - b.h * kk / 2, b.w * kk, b.h * kk,
        Math.min(S.btnR, b.h * kk / 2)),
      b.cx, b.cy, b.w, b.h, { hex: col, hovered, r: S.btnR, scale: 0.025, pool: 0.3 });
    ctx.fillStyle = hovered ? (main ? "rgba(127,227,255,0.22)" : "rgba(255,215,0,0.22)")
      : (main ? "rgba(127,227,255,0.10)" : "rgba(255,215,0,0.10)");
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    fx.path(ctx);
    ctx.fill();
    ctx.stroke();
    uiFxFront(fx, b.cx, b.cy, col);
    ctx.fillStyle = col;
    ctx.font = "24px 'Microsoft YaHei', sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText(b.label, b.cx, b.cy);
    ctx.textBaseline = "alphabetic";
    ctx.fillStyle = "#8C8C8C";
    ctx.font = S.descSize + "px 'Microsoft YaHei', sans-serif";
    ctx.fillText(b.desc, b.cx, b.cy + b.h / 2 + 20);
  }
  // 结果提示（导出成功 / 导入失败原因等）
  if (saveMsg) {
    ctx.fillStyle = saveMsgOk ? "#5BE07A" : "#FF6B6B";
    ctx.font = S.msgSize + "px 'Microsoft YaHei', sans-serif";
    ctx.fillText(saveMsg, W / 2, saveButtonGeom()[1].cy + S.btnH / 2 + 56);
  }
  // 提示：校验码说明
  ctx.fillStyle = "#555555";
  ctx.font = "14px 'Microsoft YaHei', sans-serif";
  ctx.fillText("请勿擅自修改存档文件，内容被手动修改过将无法导入", W / 2, H - 96);
  // 当前游戏版本（存档相关问题排查时用得上；版本号也写进导出的存档文件）
  ctx.textAlign = "right";
  ctx.fillStyle = "#4A4A4A";
  ctx.font = "14px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillText("当前版本 v" + GAME_VERSION, W - 24, 30);
  ctx.textAlign = "center";
  // 返回
  const by = H - 54;
  const hovered = inRect(mouse.x, mouse.y, W / 2, by, 160, 44);
  drawButton("返回", W / 2, by, 160, 44, hovered);
  ctx.fillStyle = "#555555";
  ctx.font = "13px 'Microsoft YaHei', sans-serif";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("滚轮 / ↑↓ 浏览", W / 2, by + 36);
}

/* ============================================================
 * 皮肤界面：首页右下角入口（调色盘图标） / 皮肤页（卡片网格 + 滚动条）
 * ============================================================ */
let skinScroll = 0;            // 皮肤页列表滚动偏移 (px)
let skinScrollDrag = false;    // 是否正在拖动滚动条
let skinScrollGrabOffset = 0;  // 拖动时光标相对滑块顶部的偏移

function skinBadgeGeom() { return cornerBadgeGeom(CONFIG.skins.badgeIndex); }

// —— 首页右下角「皮肤」入口：调色盘素材图（assets/image/skin.png）+ 下方小字 ——
function drawSkinBadge() {
  const B = CONFIG.achievements.badge;
  const g = skinBadgeGeom();
  const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.hitW, g.hitH);
  const x0 = g.cx - B.w / 2, y0 = g.cy - B.h / 2;
  const icx = x0 + B.w / 2, icy = y0 + B.iconR + 1;
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 调色盘素材图
  ctx.filter = hovered ? "brightness(1.4)" : "none";
  if (!drawImageFit(IMG.skin, icx, icy, B.imgSize)) {
    ctx.fillStyle = "#888888";
    ctx.beginPath(); ctx.arc(icx, icy, B.iconR * 0.8, 0, TAU); ctx.fill();
  }
  ctx.filter = "none";
  // 「皮肤」小字
  ctx.fillStyle = hovered ? "#FFFFFF" : "#BDBDBD";
  ctx.font = B.textSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("皮肤", icx, y0 + B.h - B.textSize / 2 - 1);
  ctx.restore();
}

// —— 卡片网格几何：5 列 × N 行，整页可滚动 ——
function skinListGeom() {
  const P = CONFIG.skins;
  const gridW = P.cols * P.cardW + (P.cols - 1) * P.gapX;
  return {
    listTop: P.top, listBottom: H - P.bottomPad,
    listH: Math.max(1, H - P.bottomPad - P.top),
    gridW, gridX: W / 2 - gridW / 2
  };
}
function skinRows() { return Math.ceil(SKINS.length / CONFIG.skins.cols); }
function skinContentH() {
  const P = CONFIG.skins;
  return skinRows() * (P.cardH + P.gapY) - P.gapY;
}
function skinMaxScroll() { return Math.max(0, skinContentH() - skinListGeom().listH); }
function skinClampScroll() { skinScroll = clamp(skinScroll, 0, skinMaxScroll()); return skinScroll; }
// 第 i 张卡片的矩形（屏幕坐标，已含滚动偏移）
function skinCardRect(i) {
  const P = CONFIG.skins, g = skinListGeom();
  const col = i % P.cols, row = Math.floor(i / P.cols);
  return {
    x: g.gridX + col * (P.cardW + P.gapX),
    y: g.listTop - skinScroll + row * (P.cardH + P.gapY),
    w: P.cardW, h: P.cardH
  };
}
// 光标所在的卡片（视区外不算）；用于悬停查看解锁条件
function skinCardAt(px, py) {
  const g = skinListGeom();
  if (py < g.listTop || py > g.listBottom) return null;
  for (let i = 0; i < SKINS.length; i++) {
    const r = skinCardRect(i);
    if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return SKINS[i];
  }
  return null;
}
// 卡片内矩形按钮（启用 / 使用中 / 未解锁）
function skinButtonRect(i) {
  const P = CONFIG.skins, r = skinCardRect(i);
  return { cx: r.x + r.w / 2, cy: r.y + r.h - 14 - P.btnH / 2, w: P.btnW, h: P.btnH };
}
function skinScrollbarGeom() {
  const P = CONFIG.skins, g = skinListGeom();
  const content = Math.max(skinContentH(), g.listH);
  const thumbH = Math.max(34, g.listH * g.listH / content);
  const max = skinMaxScroll();
  const thumbY = g.listTop + (max > 0 ? (skinScroll / max) * (g.listH - thumbH) : 0);
  return { x: g.gridX + g.gridW + 20, w: P.scrollbarW, trackY: g.listTop, trackH: g.listH, thumbY, thumbH };
}
function skinScrollToY(y) {
  const sb = skinScrollbarGeom(), max = skinMaxScroll();
  const span = sb.trackH - sb.thumbH;
  if (span <= 0 || max <= 0) { skinScroll = 0; return; }
  const k = clamp((y - skinScrollGrabOffset - sb.trackY) / span, 0, 1);
  skinScroll = k * max;
}
function drawSkinScrollbar() {
  const sb = skinScrollbarGeom();
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.fillRect(sb.x, sb.trackY, sb.w, sb.trackH);
  ctx.fillStyle = skinScrollDrag ? "#D6B8FF" : "#9B7BD4";
  ctx.fillRect(sb.x, sb.thumbY, sb.w, sb.thumbH);
}

// —— 单张皮肤卡片：皮肤名 / 外貌预览（未解锁 = 灰球 + 问号）/ 矩形按钮 ——
function drawSkinCard(s, i) {
  const P = CONFIG.skins, r = skinCardRect(i), g = skinListGeom();
  if (r.y + r.h < g.listTop - 2 || r.y > g.listBottom + 2) return; // 视区外不绘制
  const st = skinStateOf(s);
  const using = st === "using", locked = st === "locked";
  ctx.fillStyle = using ? "rgba(255,215,0,0.10)" : "rgba(255,255,255,0.05)";
  ctx.strokeStyle = using ? P.colors.using : (locked ? "#4A4A4A" : "#5A5A5A");
  ctx.lineWidth = 1.5;
  uiRoundRectPath(ctx, r.x, r.y, r.w, r.h, P.cardR); ctx.fill(); ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 皮肤名
  ctx.fillStyle = using ? P.colors.using : (locked ? "#9A9A9A" : "#DDDDDD");
  ctx.font = "bold " + P.nameSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText(s.name, r.x + r.w / 2, r.y + 26);
  // 外貌预览
  const pcx = r.x + r.w / 2, pcy = r.y + 120;
  if (locked) {
    ctx.fillStyle = P.lockedBall.color;
    ctx.beginPath(); ctx.arc(pcx, pcy, 24, 0, TAU); ctx.fill();
    ctx.fillStyle = P.lockedBall.markColor;
    ctx.font = "bold " + P.lockedBall.markSize + "px 'Microsoft YaHei', sans-serif";
    ctx.fillText("?", pcx, pcy + 1);
  } else {
    const pg = skinPreviewGeom(s.id, pcx, pcy, r.w - 26, 138);
    const dir = skinPreviewDir(s.id, pcx, pcy);
    const local = skinPreviewTrailLocal(s.id);
    // 合成轨迹是「局部单位」，drawSkinBody 收的是世界坐标：以预览原点为中心换算回去
    const hist = local ? local.map(p => ({ x: pg.x + p.x, y: pg.y + p.y })) : null;
    drawSkinBody(s.id, pg.x, pg.y, pg.k, dir, globalTime, hist, dir);
  }
  // 矩形按钮
  const b = skinButtonRect(i);
  const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h);
  const col = P.colors[st];
  const fx = uiFxBack("skinbtn:" + s.id, // 新特效层：泛光 / 光池 / 流光 / 涟漪（未解锁不响应）
    (g2, k) => uiRoundRectPath(g2, b.cx - b.w * k / 2, b.cy - b.h * k / 2, b.w * k, b.h * k, Math.min(8, b.h / 2)),
    b.cx, b.cy, b.w, b.h, { hex: col, hovered: hovered && !locked, r: 8, scale: 0.05 });
  ctx.fillStyle = (hovered && !locked) ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.05)";
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.6;
  fx.path(ctx); ctx.fill(); ctx.stroke();
  uiFxFront(fx, b.cx, b.cy, col);
  ctx.fillStyle = col;
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  ctx.fillText(locked ? "未解锁" : (using ? "使用中" : "启用"), b.cx, b.cy);
}

function drawSkinScreen() {
  const P = CONFIG.skins, g = skinListGeom();
  skinClampScroll();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#C9A6FF";
  ctx.font = P.titleSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("皮肤", W / 2, 66);
  ctx.fillStyle = "#AAAAAA";
  ctx.font = "18px 'Microsoft YaHei', sans-serif";
  ctx.fillText("已获得皮肤 " + skinOwnedCount() + " / " + SKINS.length, W / 2, 110);
  // 卡片网格（裁剪到可视区，滚动时卡片从视区外滚入/滚出）
  ctx.save();
  ctx.beginPath();
  ctx.rect(g.gridX - 6, g.listTop, g.gridW + 12, g.listH);
  ctx.clip();
  for (let i = 0; i < SKINS.length; i++) drawSkinCard(SKINS[i], i);
  ctx.restore();
  drawSkinScrollbar();
  // 返回
  const by = H - 54;
  const hovered = inRect(mouse.x, mouse.y, W / 2, by, 160, 44);
  drawButton("返回", W / 2, by, 160, 44, hovered);
  ctx.fillStyle = "#555555";
  ctx.font = "13px 'Microsoft YaHei', sans-serif";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("滚轮 / ↑↓ 浏览", W / 2, by + 36);
}

// —— 悬停未解锁的皮肤卡片：显示解锁条件（与场上道具提示同一套显示方式）——
function drawSkinTooltips() {
  const s = skinCardAt(mouse.x, mouse.y);
  if (!s || skinUnlocked(s.id)) return;
  drawItemTooltip(s.name, s.unlockText, mouse.x, mouse.y, "皮肤");
}

/* ============================================================
 * 装备页（首页右下角「装备」入口）
 * 左栏「武器」/ 右栏「挂件」，各自 3 列卡片 + 独立滚动条；
 * 卡片 = 名称 + 简介（未解锁不显示简介）+ 按钮（装备 / 卸下 / 未解锁）
 * ============================================================ */
let equipScrollW = 0;       // 左栏（武器）滚动偏移 (px)
let equipScrollG = 0;       // 右栏（挂件）滚动偏移 (px)
let equipDragPane = null;   // 正在拖动的滚动条所属栏："w" | "g" | null
let equipGrabOffset = 0;    // 拖动时光标相对滑块顶部的偏移
let equipMsg = "";          // 警告 / 提示文案（如「装备已满，请先卸下一件」）
let equipMsgTimer = 0;      // 剩余显示时间 (s)
let equipMsgX = 0;          // 警告文案锚点 X（弹字那一刻的鼠标位置，屏幕坐标系）
let equipMsgY = 0;          // 警告文案锚点 Y
// R133：卡片简介区的命中矩形（武器 / 挂件通用，几何与 drawEquipCard 里的简介裁剪区一致）
//   点击它 → 打开「全文信息框」（旧的按住拖拽手动滚动方式已移除）
function equipDescRect(pane, i) {
  const P = CONFIG.equipment, r = equipCardRect(pane, i);
  const lineH = P.descSize + 5, top = r.y + 56;
  return { x: r.x + 4, y: top - lineH / 2 - 2, w: r.w - 8, h: P.descLines * lineH + 4 };
}
// 按下：命中某张「已解锁卡」的简介区 → 打开全文信息框（返回 true 表示已消费本次点击）
function equipDescClick(px, py) {
  for (const pane of ["w", "g"]) {
    const g = equipPaneGeom(pane);
    if (py < g.listTop - 2 || py > g.listBottom + 2) continue;
    const list = equipFiltered(pane);
    for (let i = 0; i < list.length; i++) {
      const entry = list[i];
      if (isSlotCard(entry)) continue;
      const unlocked = (pane === "g") ? gadgetUnlocked(entry.id) : !!equipData.unlocked[entry.id];
      if (!unlocked) continue;                  // 未解锁不显示简介 → 也不可点
      const r = equipDescRect(pane, i);
      if (!inRect(px, py, r.x + r.w / 2, r.y + r.h / 2, r.w, r.h)) continue;
      openDescModal(pane, entry);
      return true;
    }
  }
  return false;
}
// 打开 / 关闭「全文信息框」
let descModal = null;   // { pane, id, name, desc, scroll, t }
function openDescModal(pane, entry) {
  descModal = { pane: pane, id: entry.id, name: entry.name, desc: entry.desc, scroll: 0, t: 0 };
}
function closeDescModal() { descModal = null; }
// 信息框正文的字体串：wrapText 是用「ctx 当前字体」量宽度的 —— 折行与绘制必须用同一档字体，
//   否则折出来的行比实际绘制的窄/宽，正文右侧会被裁剪（R133b 修复：之前 geom 里没设字体，正文看着"显示不全"）
function descModalFont() {
  return CONFIG.equipment.descModal.descSize + "px 'Microsoft YaHei', sans-serif";
}
// 信息框几何与正文行（宽高按内容自适应，尽量一屏看全；正文超出可视高度才出现内部滚动）
//   注意：正文是「按行中线（textBaseline=middle）绘制」的 —— 首行中线必须从 bodyTop + lineH/2 起算，
//   否则首行字形的上半截会压到裁剪区外、又被标题名称的下缘吃掉（R133c 修「第一行被挡住」）
function descModalGeom() {
  const M = CONFIG.equipment.descModal;
  const w = Math.min(M.w, W - 80);            // 窄屏自动收窄，留 40px 边距
  const headH = 40, footH = 30;               // headH：标签 + 名称；footH：底部关闭提示
  const headGap = 26;                         // 名称基线 → 正文首行顶部的间距
  const bodyTop = headH + headGap;            // 正文区顶（相对面板顶）
  ctx.save();
  ctx.font = descModalFont();                 // ★ 量宽度用的字体必须与绘制一致
  const lines = wrapText(descModal.desc, w - M.pad * 2);
  ctx.restore();
  const contentH = lines.length * M.lineH;
  const maxBodyH = H * M.maxHFrac - M.pad - headH - footH;   // 总高（含 pad）不许越过 maxHFrac
  const bodyH = Math.min(contentH, maxBodyH);
  const h = bodyH + M.pad + headH + footH;    // pad 上下一共一份（各半份）
  const maxScroll = Math.max(0, contentH - bodyH);
  return {
    x: (W - w) / 2, y: (H - h) / 2, w: w, h: h,
    bodyTop: bodyTop, bodyH: bodyH, lines: lines, maxScroll: maxScroll, headH: headH, footH: footH
  };
}
// 右上角 ✕ 的几何（左上角坐标 + 宽高）：绘制与点击判定共用这一份，避免两边坐标语义错位
function descModalCloseGeom(g) {
  const gg = g || descModalGeom();
  return { x: gg.x + gg.w - 38, y: gg.y + 14, w: 24, h: 24 };
}
// ✕ 命中判定（inRect 是「中心 + 宽高」语义 → 这里统一换算成中心点）
function descModalCloseHit(px, py, g) {
  const c = descModalCloseGeom(g);
  return inRect(px, py, c.x + c.w / 2, c.y + c.h / 2, c.w, c.h);
}
function descModalMaxScroll() { return descModal ? descModalGeom().maxScroll : 0; }
// R133：全文信息框（游戏内弹窗：遮罩 + 面板 + 标题 + 正文全文 + 内部滚动 + 右上角 ✕）
function drawDescModal() {
  if (!descModal) return;
  if (state !== STATE.EQUIP) { descModal = null; return; }   // 离开装备页 → 信息框自动关闭
  const M = CONFIG.equipment.descModal, g = descModalGeom();
  ctx.save();
  // 淡入（0.15s）
  const k = clamp(descModal.t / 0.15, 0, 1);
  ctx.globalAlpha = k;
  // 遮罩
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.fillRect(0, 0, W, H);
  // 面板
  ctx.fillStyle = "rgba(22,20,10,0.97)";
  ctx.strokeStyle = "#FFD700";
  ctx.lineWidth = 2;
  uiRoundRectPath(ctx, g.x, g.y, g.w, g.h, 12); ctx.fill(); ctx.stroke();
  // 标题：副标签（武器介绍 / 挂件介绍）+ 名称
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#B8B8B8";
  ctx.font = "12px 'Microsoft YaHei', sans-serif";
  ctx.fillText(descModal.pane === "w" ? "武器介绍" : "挂件介绍", g.x + M.pad, g.y + 18);
  ctx.fillStyle = "#FFD700";
  ctx.font = "bold " + M.nameSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText(descModal.name, g.x + M.pad, g.y + 40);
  // 右上角 ✕（几何与点击判定共用 descModalCloseGeom → 不会再出现"能看着点不到"）
  const cb = descModalCloseGeom(g);
  ctx.strokeStyle = descModalCloseHit(mouse.x, mouse.y, g) ? "#FFD700" : "#8A8A8A";
  ctx.lineWidth = 2;
  uiRoundRectPath(ctx, cb.x, cb.y, cb.w, cb.h, 6); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cb.x + 8, cb.y + 8); ctx.lineTo(cb.x + cb.w - 8, cb.y + cb.h - 8);
  ctx.moveTo(cb.x + cb.w - 8, cb.y + 8); ctx.lineTo(cb.x + 8, cb.y + cb.h - 8);
  ctx.stroke();
  // 正文（可滚动区）：首行中线 = bodyTop + lineH/2 → 字形顶部正好落在 bodyTop，不会被裁
  const bodyTop = g.y + g.bodyTop, bodyH = g.bodyH;
  const scroll = clamp(descModal.scroll, 0, g.maxScroll);
  ctx.save();
  ctx.beginPath();
  ctx.rect(g.x + M.pad - 6, bodyTop - 4, g.w - M.pad * 2 + 12, bodyH + 8);
  ctx.clip();
  ctx.font = descModalFont();
  ctx.fillStyle = "#D8D8D8";
  ctx.textAlign = "left";
  for (let i = 0; i < g.lines.length; i++) {
    const y = bodyTop + M.lineH / 2 + i * M.lineH - scroll;
    if (y < bodyTop - M.lineH || y > bodyTop + bodyH + M.lineH) continue;
    ctx.fillText(g.lines[i], g.x + M.pad, y);
  }
  ctx.restore();
  // 内部滚动条（仅当正文超出可视高度）
  if (g.maxScroll > 0) {
    const trackX = g.x + g.w - 14, trackY = bodyTop, trackH = bodyH;
    const th = Math.max(24, trackH * bodyH / (bodyH + g.maxScroll));
    const ty = trackY + (trackH - th) * (scroll / g.maxScroll);
    ctx.fillStyle = "rgba(255,255,255,0.10)";
    ctx.fillRect(trackX, trackY, 6, trackH);
    ctx.fillStyle = "#FFD700";
    uiRoundRectPath(ctx, trackX, ty, 6, th, 3); ctx.fill();
  }
  // 底部提示
  ctx.fillStyle = "#7A7A6A";
  ctx.font = "12px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(g.maxScroll > 0 ? "滚轮翻页 · 点击空白处或 ✕ 关闭" : "点击空白处或 ✕ 关闭", g.x + g.w / 2, g.y + g.h - 12);
  ctx.restore();
}
// —— 局外成长 UI 状态 ——
let equipUpWeapon = "blade";// 武器升级子页当前查看的武器 id
let equipUpMsg = "";        // 武器升级子页提示（货币不足 / 已满级 等）
let equipUpMsgTimer = 0;    // 剩余显示时间 (s)
let slotConfirmOn = false;  // 「增加挂件栏位」确认框是否显示
let buyConfirmId = null;    // 挂件购买确认框正在确认的挂件 id（null = 未打开）
let slotMsg = "";           // 确认框内提示（金点不足等）
let slotMsgTimer = 0;       // 剩余显示时间 (s)
// 升级奖励页「刷新一组奖励」的状态
let levelUpMsg = "";        // 刷新相关提示（金点不足等）
let levelUpMsgTimer = 0;    // 剩余显示时间 (s)

function equipBadgeGeom() { return cornerBadgeGeom(CONFIG.equipment.badgeIndex); }
// 挂件区最前的宝石绿特殊卡片（「增加挂件栏位」）；id 用保留串避免与真实挂件冲突
const GADGET_SLOT_CARD = { id: "__slot__", name: CONFIG.growth.slotCard.title, special: "slot" };
// 成就页 / 装备页顶部的「普通 | 炼狱」筛选状态（R119）
// 0 = 普通区，1 = 炼狱区；两个页面各自记住自己的选择，但**共用同一套**几何与动画函数
const UI_CAT_LABELS = ["普通", "炼狱"];
let achFilterCat = 0;
let equipFilterCat = 0;
// 筛选滑块的过渡进度（与首页炼狱菜单同一套丝滑滑动 + 字色插值）
const catSlideT = { ach: 0, equip: 0 };
function catSlideOf(ns) { return ns === "ach" ? catSlideT.ach : catSlideT.equip; }
function catTargetOf(ns) { return ns === "ach" ? achFilterCat : equipFilterCat; }
function updateCatSlide(ns, dt) {
  const t = catTargetOf(ns), cur = catSlideOf(ns);
  if (cur === t) return;
  const step = dt / Math.max(0.01, CONFIG.purgatory.menu.slideTime);
  const v = t > cur ? Math.min(t, cur + step) : Math.max(t, cur - step);
  if (ns === "ach") catSlideT.ach = v; else catSlideT.equip = v;
}
function setCatFilter(ns, cat) {
  if (ns === "ach") achFilterCat = cat; else equipFilterCat = cat;
}
// 通用几何：给定中心点与缩放系数，返回「普通 | 炼狱」两段（复用首页菜单的衬底/滑块样式）
function catMenuGeom(cx, cy, k) {
  const M = CONFIG.purgatory.menu;
  const w = M.w * k, h = M.h * k, pad = M.pad * k, gap = M.gap * k;
  const x0 = cx - w / 2, y0 = cy - h / 2;
  const inner = h - pad * 2;
  const itemW = (w - pad * 2 - gap) / 2;
  return {
    cx, cy, x0, y0, w, h, r: M.r * k, pad, fontSize: Math.max(11, Math.round(M.fontSize * k)),
    items: [
      { id: "normal", cat: 0, cx: x0 + pad + itemW / 2, cy, w: itemW, h: inner },
      { id: "purg", cat: 1, cx: x0 + pad + itemW + gap + itemW / 2, cy, w: itemW, h: inner }
    ]
  };
}
// 绘制：衬底 + 白色圆角滑块 + 两项文字（颜色按滑块覆盖度插值，与首页菜单完全同一套观感）
function drawCatMenu(cx, cy, k, cur, labelOn, labelOff) {
  const M = CONFIG.purgatory.menu, g = catMenuGeom(cx, cy, k);
  const t = clamp(cur, 0, 1);
  const a = g.items[0], b = g.items[1];
  ctx.save();
  ctx.fillStyle = M.baseColor;
  ctx.beginPath(); uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, g.r); ctx.fill();
  const slideW = a.w + (b.w - a.w) * t;
  const slideCx = a.cx + (b.cx - a.cx) * t;
  ctx.fillStyle = M.sliderColor;
  ctx.beginPath();
  uiRoundRectPath(ctx, slideCx - slideW / 2, a.cy - a.h / 2, slideW, a.h, Math.max(2, g.r - g.pad));
  ctx.fill();
  ctx.font = g.fontSize + "px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = lerpHexColor(M.textOff, M.textOn, 1 - t);
  ctx.fillText(labelOn, a.cx, a.cy + 1);
  ctx.fillStyle = lerpHexColor(M.textOff, M.textOn, t);
  ctx.fillText(labelOff, b.cx, b.cy + 1);
  ctx.restore();
}
// 点击判定：命中返回 0 / 1（已切换），未命中返回 -1（未消费）
function catMenuHit(g, x, y) {
  if (!inRect(x, y, g.cx, g.cy, g.w, g.h)) return -1;
  for (const it of g.items) if (inRect(x, y, it.cx, it.cy, it.w, it.h)) return it.cat;
  return -2; // 点在衬底空白（padding / gap）：消费掉但不切换
}

// —— 页面引导信息框（R122）：首次进入装备页 / 成就页时逐条弹出，看完写 localStorage ——
const SEEN_TIPS_KEY = "zhenglu_seen_tips";
let seenTips = { equip: false, ach: false };
try {
  const raw = localStorage.getItem(SEEN_TIPS_KEY);
  if (raw) {
    const d = JSON.parse(raw) || {};
    seenTips.equip = !!d.equip;
    seenTips.ach = !!d.ach;
  }
} catch (e) { seenTips = { equip: false, ach: false }; }
function saveSeenTips() {
  try { localStorage.setItem(SEEN_TIPS_KEY, JSON.stringify(seenTips)); } catch (e) { /* 静默忽略 */ }
}
let tipModalOn = false;   // 信息框是否显示中（显示时独占点击）
let tipKind = "";         // "equip" | "ach"
let tipIdx = 0;           // 当前第几条（0 起）
let tipPageSeen = "";     // 上一次已处理过引导的页面（防止每帧重复触发）
let tipModalG = null;     // 本帧卡片几何（绘制 / 点击判定共用同一份，保证像素与命中一致）

function tipListOf(kind) {
  const T = CONFIG.tips;
  return kind === "equip" ? T.equip : (kind === "ach" ? T.ach : []);
}
// 打开引导（立刻把「已看过」落盘：玩家中途离开也不会没完没了地弹）
function openPageTips(kind) {
  const list = tipListOf(kind);
  if (!list.length) return;
  tipModalOn = true; tipKind = kind; tipIdx = 0;
  seenTips[kind] = true;
  saveSeenTips();
}
// 每帧检测「刚进入哪个页面」→ 该页面还没看过就弹引导
function updatePageTips() {
  const key = state === STATE.EQUIP ? "equip" : (state === STATE.ACHIEVEMENTS ? "ach" : "");
  if (!key) { tipPageSeen = ""; return; }
  if (tipPageSeen === key) return;
  tipPageSeen = key;
  if (!seenTips[key]) openPageTips(key);
}
// 卡片几何：按当前这条文案的实际行数算高度，永远居中
function tipModalGeom() {
  const T = CONFIG.tips;
  const lines = wrapText(tipListOf(tipKind)[tipIdx] || "", T.cardW - T.padX * 2);
  const lineH = T.textSize + T.lineGap;
  const textH = Math.max(1, lines.length) * lineH;
  const h = T.padTop + T.titleSize + T.titleGap + textH + T.btnGap + T.btnH + T.padBottom;
  return { cx: W / 2, cy: H / 2, x: W / 2 - T.cardW / 2, y: H / 2 - h / 2, w: T.cardW, h: h, lines: lines, lineH: lineH, textTop: H / 2 - h / 2 + T.padTop + T.titleSize + T.titleGap };
}
function tipBtnGeom() {
  const T = CONFIG.tips, g = tipModalGeom();
  return { cx: g.cx, cy: g.y + g.h - T.padBottom - T.btnH / 2, w: T.btnW, h: T.btnH };
}
// 点击：显示中则独占（只有「知道了」生效）；返回 true 表示已消费
function handleTipModalDown(x, y) {
  if (!tipModalOn) return false;
  const b = tipBtnGeom();
  if (inRect(x, y, b.cx, b.cy, b.w, b.h)) {
    if (tipIdx + 1 < tipListOf(tipKind).length) tipIdx++;
    else { tipModalOn = false; tipKind = ""; tipIdx = 0; }
  }
  return true; // 弹窗期间其它点击一律吃掉
}
function drawPageTips() {
  if (!tipModalOn) return;
  const T = CONFIG.tips, g = tipModalGeom(), list = tipListOf(tipKind);
  tipModalG = g;
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0," + T.mask + ")";
  ctx.fillRect(0, 0, W, H);
  // 卡片
  ctx.fillStyle = "rgba(22,22,26,0.97)";
  ctx.strokeStyle = "#7FE3FF";
  ctx.lineWidth = 1.6;
  uiRoundRectPath(ctx, g.x, g.y, g.w, g.h, T.cardR);
  ctx.fill(); ctx.stroke();
  // 标题
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = "#7FE3FF";
  ctx.font = "bold " + T.titleSize + "px 'Microsoft YaHei', sans-serif";
  const title = list.length > 1 ? ("小提示 (" + (tipIdx + 1) + "/" + list.length + ")") : "小提示";
  ctx.fillText(title, g.x + T.padX, g.y + T.padTop + T.titleSize / 2);
  // 正文
  ctx.fillStyle = "#E8E8E8";
  ctx.font = T.textSize + "px 'Microsoft YaHei', sans-serif";
  for (let i = 0; i < g.lines.length; i++) {
    ctx.fillText(g.lines[i], g.x + T.padX, g.textTop + i * g.lineH + T.textSize / 2);
  }
  // 「知道了」按钮
  const b = tipBtnGeom();
  const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h);
  ctx.textAlign = "center";
  ctx.fillStyle = hovered ? "rgba(127,227,255,0.20)" : "rgba(127,227,255,0.10)";
  ctx.strokeStyle = "#7FE3FF";
  ctx.lineWidth = 1.6;
  uiRoundRectPath(ctx, b.cx - b.w / 2, b.cy - b.h / 2, b.w, b.h, 9);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#7FE3FF";
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  ctx.fillText(T.btnText, b.cx, b.cy);
  ctx.restore();
}

// 关卡页 / 装备页 / 成就页共用的「所在区」判定（R119：普通区 / 炼狱区）
// 武器：凛冽 + 白饭发射器 + 至尊征戮之矛属于炼狱区；挂件：四大至尊核心属于炼狱区；成就：cat === "purgatory"
// 顺序取自 WEAPONS 列表本身（凛冽在至尊矛之前）
const CORE_GADGET_IDS = ["barbarianCore", "sovereignCore", "flashCore", "utilityCore"];
// R123：炼狱区挂件 = 四大至尊核心 + 冲锋之盾 / 弹雨之伞 / 地宫之砖（成就「感觉自己无敌了」仍只数四大核心）
const PURG_GADGET_IDS = CORE_GADGET_IDS.concat(["chargeShield", "rainUmbrella", "gongBrick", "infinite"]);
const PURG_WEAPON_IDS = ["frostblade", "rice", "spear"];
function weaponCat(w) { return (w && PURG_WEAPON_IDS.indexOf(w.id) >= 0) ? 1 : 0; }
function gadgetCat(g) { return (g && PURG_GADGET_IDS.indexOf(g.id) >= 0) ? 1 : 0; }
function achCat(a) { return (a && a.cat === "purgatory") ? 1 : 0; }

// —— 筛选菜单几何 ——
// 成就页：标题下方居中（缩放 0.8，不挤压卡片列表）
function achCatMenuGeom() { return catMenuGeom(W / 2, CONFIG.achievements.page.catMenuY, 0.8); }
// 装备页：画在挂件栏标题行上（两栏共用同一个 y，各画一次，互相同步）
function equipCatMenuGeom() {
  const P = CONFIG.equipment;
  return catMenuGeom(W / 2, P.top - 34, 0.62);
}

// —— 筛选后的列表（只影响显示；已装备 / 已解锁的统计仍按全量算）——
function achFiltered() { return ACHIEVEMENTS.filter(a => achCat(a) === achFilterCat); }
function weaponFiltered() { return WEAPONS.filter(w => weaponCat(w) === equipFilterCat); }
function gadgetFiltered() { return GADGETS.filter(g => gadgetCat(g) === equipFilterCat); }
// 挂件栏的「增加挂件栏位」特殊卡片只在普通区出现（它不属于炼狱内容）
function equipFiltered(pane) {
  return pane === "w" ? weaponFiltered() : (equipFilterCat === 0 ? [GADGET_SLOT_CARD].concat(gadgetFiltered()) : gadgetFiltered());
}
// 全量列表（= 原始清单，与筛选无关；判定网格 / 购买 / 存档校验等内部逻辑一律走它）
function equipEntries(pane) { return pane === "w" ? WEAPONS : [GADGET_SLOT_CARD].concat(GADGETS); }
// —— 已解锁 / 已拥有统计（不受顶部筛选影响，永远按全量算）——
// 武器：至尊征戮之矛的解锁条件是「完成全部成就」，而它自己所在的炼狱区里就有成就，
//       因此把刀放在它自己的那一项上：判定「除它自己之外的全满」→ 不会形成「成就凑不齐→武器锁死」的死循环。
function weaponUnlockMet(w) {
  if (!w || !w.cond) return true;
  if (w.id !== "spear") return !!w.cond();
  return ACHIEVEMENTS.every(a => achIsFull(a));
}
function equipScrollOf(pane) { return pane === "w" ? equipScrollW : equipScrollG; }
function equipSetScroll(pane, v) { if (pane === "w") equipScrollW = v; else equipScrollG = v; }

// —— 首页右下角「装备」入口：交叉弯刀素材图（assets/image/equipment.png）+ 下方小字 ——
function drawEquipBadge() {
  const B = CONFIG.achievements.badge;
  const g = equipBadgeGeom();
  const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.hitW, g.hitH);
  const x0 = g.cx - B.w / 2, y0 = g.cy - B.h / 2;
  const icx = x0 + B.w / 2, icy = y0 + B.iconR + 1;
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 弯刀素材图
  ctx.filter = hovered ? "brightness(1.4)" : "none";
  if (!drawImageFit(IMG.equip, icx, icy, B.imgSize)) {
    ctx.fillStyle = "#888888";
    ctx.beginPath(); ctx.arc(icx, icy, B.iconR * 0.8, 0, TAU); ctx.fill();
  }
  ctx.filter = "none";
  // 「装备」小字
  ctx.fillStyle = hovered ? "#FFFFFF" : "#BDBDBD";
  ctx.font = B.textSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("装备", icx, y0 + B.h - B.textSize / 2 - 1);
  ctx.restore();
}

// —— 双栏几何 ——
function equipPaneGeom(pane) {
  const P = CONFIG.equipment;
  const leftX = W / 2 - (P.paneW * 2 + P.paneGap) / 2;
  return {
    x: pane === "w" ? leftX : leftX + P.paneW + P.paneGap,
    w: P.paneW,
    titleY: P.top - 34,
    listTop: P.top,
    listBottom: H - P.bottomPad,
    listH: Math.max(1, H - P.bottomPad - P.top)
  };
}
function equipGridW() { const P = CONFIG.equipment; return P.cols * P.cardW + (P.cols - 1) * P.gapX; }
function equipRows(pane) { return Math.ceil(equipFiltered(pane).length / CONFIG.equipment.cols); }
function equipContentH(pane) {
  const P = CONFIG.equipment;
  return Math.max(0, equipRows(pane) * (P.cardH + P.gapY) - P.gapY);
}
function equipMaxScroll(pane) { return Math.max(0, equipContentH(pane) - equipPaneGeom(pane).listH); }
function equipClampScroll(pane) {
  const v = clamp(equipScrollOf(pane), 0, equipMaxScroll(pane));
  equipSetScroll(pane, v);
  return v;
}
// 第 i 张卡片的矩形（屏幕坐标，已含滚动偏移）
function equipCardRect(pane, i) {
  const P = CONFIG.equipment, g = equipPaneGeom(pane);
  const gridX = g.x + (g.w - equipGridW()) / 2;
  const col = i % P.cols, row = Math.floor(i / P.cols);
  return {
    x: gridX + col * (P.cardW + P.gapX),
    y: g.listTop - equipScrollOf(pane) + row * (P.cardH + P.gapY),
    w: P.cardW, h: P.cardH
  };
}
// 卡片内矩形按钮（装备 / 卸下 / 未解锁）
// 武器卡底部并排两枚（「装备 / 卸下」+「升级」），挂件卡沿用原来的一枚宽按钮
function equipButtonRect(pane, i) {
  const P = CONFIG.equipment, r = equipCardRect(pane, i);
  const entry = equipFiltered(pane)[i];
  if (pane === "w" && !isSlotCard(entry)) {
    const bw = 76, bh = 30, gap = 10;
    return { cx: r.x + r.w / 2 - (bw + gap) / 2, cy: r.y + r.h - 17, w: bw, h: bh };
  }
  if (isSlotCard(entry)) {
    // 特殊卡片按钮文字更长（[金点] N + 增加挂件栏位）→ 加宽到几乎占满卡片，避免文字溢出按钮
    return { cx: r.x + r.w / 2, cy: r.y + r.h - 12 - P.btnH / 2, w: P.btnW + CONFIG.growth.slotCard.btnExtra, h: P.btnH };
  }
  return { cx: r.x + r.w / 2, cy: r.y + r.h - 12 - P.btnH / 2, w: P.btnW, h: P.btnH };
}
// 武器卡的「升级」按钮（与「装备 / 卸下」并排；未解锁时不可按）
function equipUpBtnRect(pane, i) {
  const b = equipButtonRect(pane, i);
  return { cx: b.cx + b.w + 10, cy: b.cy, w: b.w, h: b.h };
}
function isSlotCard(entry) { return !!entry && entry.special === "slot"; }
function equipScrollbarGeom(pane) {
  const P = CONFIG.equipment, g = equipPaneGeom(pane);
  const content = Math.max(equipContentH(pane), g.listH);
  const thumbH = Math.max(34, g.listH * g.listH / content);
  const max = equipMaxScroll(pane);
  const thumbY = g.listTop + (max > 0 ? (equipScrollOf(pane) / max) * (g.listH - thumbH) : 0);
  return { x: g.x + g.w + 10, w: P.scrollbarW, trackY: g.listTop, trackH: g.listH, thumbY, thumbH };
}
function equipScrollToY(pane, y) {
  const sb = equipScrollbarGeom(pane), max = equipMaxScroll(pane);
  const span = sb.trackH - sb.thumbH;
  if (span <= 0 || max <= 0) { equipSetScroll(pane, 0); return; }
  equipSetScroll(pane, clamp((y - equipGrabOffset - sb.trackY) / span, 0, 1) * max);
}
// 卡片按钮三态：locked 未解锁 / unequip 已装备（按钮显示「卸下」）/ equip 可装备
function equipEntryState(pane, id) {
  const unlocked = pane === "w" ? weaponUnlocked(id) : gadgetUnlocked(id);
  if (!unlocked) return "locked";
  const on = pane === "w" ? weaponEquipped(id) : gadgetEquipped(id);
  return on ? "unequip" : "equip";
}
function equipCardColor(state) {
  const C = CONFIG.equipment.colors;
  return state === "locked" ? C.locked : (state === "unequip" ? C.unequip : C.equip);
}
function equipSetMsg(text) {
  equipMsg = text;
  equipMsgTimer = CONFIG.equipment.msgTime;
  // 记下弹字那一刻的鼠标位置（之后即使移动鼠标，字也留在原处上浮淡出）；
  // 鼠标不在窗口内（如摆拍脚本）时退回屏幕中央
  const gx = (mouse.x > 0 && mouse.x < W) ? mouse.x : W / 2;
  const gy = (mouse.y > 0 && mouse.y < H) ? mouse.y : H / 2;
  equipMsgX = clamp(gx, 110, W - 110);
  equipMsgY = clamp(gy - 6, 60, H - 60);
}
// 装备 / 卸下：失败（未解锁 / 数量超限）时弹出警告文案
function equipToggle(pane, id) {
  const r = pane === "w" ? equipToggleWeapon(id) : equipToggleGadget(id);
  if (!r.ok) equipSetMsg(r.msg); else equipMsgTimer = 0;
  return r;
}
// 光标所在的卡片（视区外不算）；用于悬停查看解锁条件
function equipCardAt(px, py) {
  for (const pane of ["w", "g"]) {
    const g = equipPaneGeom(pane);
    if (py < g.listTop || py > g.listBottom) continue;
    const list = equipFiltered(pane);
    for (let i = 0; i < list.length; i++) {
      const r = equipCardRect(pane, i);
      if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) return { pane, entry: list[i] };
    }
  }
  return null;
}

function drawEquipScrollbar(pane) {
  const sb = equipScrollbarGeom(pane);
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.fillRect(sb.x, sb.trackY, sb.w, sb.trackH);
  ctx.fillStyle = equipDragPane === pane ? "#CFEFFF" : "#7FA8C8";
  ctx.fillRect(sb.x, sb.thumbY, sb.w, sb.thumbH);
}

// 购买按钮内容：货币图标（+ 数量）× N + 「购买」；多个货币项时横向排列
function drawBuyLabel(b, price, hex) {
  const items = priceItems(price);
  if (!items.length) return;
  const iconR = 9, gapIcon = 6, gapItem = 12, gapWord = 10;
  const numW = [];
  for (const it of items) {
    ctx.font = "bold 15px Consolas, 'Microsoft YaHei', monospace";
    numW.push(ctx.measureText(String(it.n)).width);
  }
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  const wordW = ctx.measureText("购买").width;
  let total = gapWord + wordW;
  for (let k = 0; k < items.length; k++) total += iconR * 2 + gapIcon + numW[k] + (k ? gapItem : 0);
  let x = b.cx - total / 2;
  ctx.textAlign = "left";
  for (let k = 0; k < items.length; k++) {
    const it = items[k];
    drawCurrencyIcon(it.kind, it.rarity, x + iconR, b.cy, iconR);
    x += iconR * 2 + gapIcon;
    ctx.font = "bold 15px Consolas, 'Microsoft YaHei', monospace";
    ctx.fillStyle = it.kind === "gold" ? "#FFD24A" : (CONFIG.currency.crystal.colors[it.rarity] || "#FFFFFF");
    ctx.fillText(String(it.n), x, b.cy);
    x += numW[k];
    if (k < items.length - 1) x += gapItem;
  }
  ctx.fillStyle = hex;
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  ctx.fillText("购买", x + gapWord, b.cy);
  ctx.textAlign = "center";
}

// 彩虹渐变（至尊四件套卡片专用）：沿卡片对角线铺色，色相随时间平移 → 流动彩虹
function rainbowCardGrad(x0, y0, x1, y1) {
  const R = CONFIG.equipment.rainbowCard;
  const gr = ctx.createLinearGradient(x0, y0, x1, y1);
  const h0 = (globalTime * R.hueSpeed) % 360;
  for (let k = 0; k <= R.stops; k++) {
    const t = k / R.stops;
    gr.addColorStop(t, "hsl(" + ((h0 + t * R.bandDeg) % 360).toFixed(1) + "," + R.sat + "%," + R.light + "%)");
  }
  return gr;
}
// —— R131：「光明」成就卡 /「无限」挂件卡专用特效 ——
//   每 0.1s 随机换一种高亮度颜色（不是流动彩虹），卡片剧烈颤动并拖出残影。
function wildStep() { return Math.floor(globalTime / 0.1); }
function wildRand(seed, salt) {
  const x = Math.sin((wildStep() + 1) * 127.1 + seed * 311.7 + (salt || 0) * 74.7) * 43758.5453;
  return x - Math.floor(x);
}
function wildHash(s) {
  let h = 7;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 99991;
  return h;
}
function wildColor(seed) { return "hsl(" + Math.round(wildRand(seed, 1) * 360) + ",100%," + (56 + Math.round(wildRand(seed, 2) * 14)) + "%)"; }
function wildShake(seed) {
  return { dx: (wildRand(seed, 3) * 2 - 1) * 6, dy: (wildRand(seed, 4) * 2 - 1) * 6, color: wildColor(seed) };
}
// 残影：把卡片外形按「反抖动方向」错开若干层，越低越淡
function drawWildGhost(x, y, w, h, r, color) {
  ctx.save();
  for (let k = 3; k >= 1; k--) {
    const off = k * 5;
    ctx.globalAlpha = 0.30 - k * 0.07;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    uiRoundRectPath(ctx, x - off, y + (k % 2 ? off * 0.6 : -off * 0.5), w, h, r);
    ctx.stroke();
  }
  ctx.restore();
}
// 长描述滚动的纵向偏移 (px)：**连续平滑**（按像素推进，不是整行跳变）
// R123：**全程自动滚动**（不再依赖鼠标悬停），速度按描述长度换算 —— 单程恒为 descScrollTime(2.5s)
// 轨迹：向下滚到底 → 停 hold 秒 → 原路向上滚回顶部 → 停 hold 秒 → 循环（字幕式往返）
function gadgetDescScrollOffset(lineCount, maxLines, t) {
  const P = CONFIG.equipment, R = P.rainbowCard;
  const lineH = P.descSize + 5;
  const span = Math.max(0, (lineCount - maxLines)) * lineH;
  if (span <= 0) return 0;
  const tMove = Math.max(0.1, R.descScrollTime);   // 单程固定时长 → 速度 = span / tMove
  const spd = span / tMove;
  const hold = R.descScrollHold;
  const cycle = tMove * 2 + hold * 2;
  const tt = ((t % cycle) + cycle) % cycle;
  if (tt < tMove) return tt * spd;                                    // 向下
  if (tt < tMove + hold) return span;                                 // 到底停留
  if (tt < tMove * 2 + hold) return span - (tt - tMove - hold) * spd; // 向上
  return 0;                                                           // 回到顶部停留
}
// 彩虹卡判定（R122）：解锁后的炼狱内容（至尊四件套挂件 + 炼狱区武器）走流动彩虹
//   · 挂件：entry.rainbow（四大至尊核心）
//   · 武器：炼狱区（凛冽 / 至尊征戮之矛）
function equipCardRainbow(pane, entry, locked) {
  if (locked) return false;
  if (pane === "g") return !!entry.rainbow;
  return weaponCat(entry) === 1;
}
// —— 单张装备卡片：名称 / 简介（未解锁不显示）/ 矩形按钮 ——
function drawEquipCard(pane, entry, i) {
  if (isSlotCard(entry)) { drawGadgetSlotCard(i); return; } // 挂件区最前的特殊卡片
  const P = CONFIG.equipment, r = equipCardRect(pane, i), g = equipPaneGeom(pane);
  if (r.y + r.h < g.listTop - 2 || r.y > g.listBottom + 2) return; // 视区外不绘制
  const st = equipEntryState(pane, entry.id);
  const locked = st === "locked", on = st === "unequip";
  const price = (pane === "g") ? gadgetPrice(entry.id) : null;
  const buyable = locked && !!price && gadgetReqsMet(entry);   // 未买下但可花货币购买（至尊四件套还要集齐前置）
  // R131：「无限」挂件卡 = 随机高亮色 + 剧烈颤动 + 残影（不走流动彩虹）
  const wildG = !locked && entry.id === "infinite";
  const wsG = wildG ? wildShake(wildHash(entry.id)) : null;
  const rainbow = equipCardRainbow(pane, entry, locked) && !wildG;   // 彩虹卡：解锁后的炼狱内容
  const BC = CONFIG.growth.buyCard;
  const affordable = buyable && walletHasCost(price);   // 买得起 / 买不起（决定按钮红绿）
  // 未购买卡片一律走「灰卡」：只有按钮用红（钱不够）/ 绿（钱够）区分，避免和「已装备」的金色混淆
  const col = buyable ? (affordable ? BC.enough : BC.short) : equipCardColor(st);
  if (wsG) {
    drawWildGhost(r.x, r.y, r.w, r.h, P.cardR, wsG.color);
    ctx.save();
    ctx.translate(wsG.dx, wsG.dy);
  }
  ctx.fillStyle = (on || wildG) ? "rgba(255,215,0,0.10)" : "rgba(255,255,255,0.05)";
  if (wildG) {
    ctx.strokeStyle = wsG.color;
    ctx.lineWidth = 3;
  } else if (rainbow) {
    const RC = CONFIG.equipment.rainbowCard;
    ctx.strokeStyle = rainbowCardGrad(r.x, r.y, r.x + r.w, r.y + r.h);
    ctx.lineWidth = RC.lineWidth;
  } else {
    ctx.strokeStyle = on ? P.colors.unequip : (buyable ? BC.cardStroke : (locked ? "#4A4A4A" : "#5A5A5A"));
    ctx.lineWidth = 1.5;
  }
  uiRoundRectPath(ctx, r.x, r.y, r.w, r.h, P.cardR); ctx.fill(); ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 名称（彩虹卡：名称也用同一条流动渐变；「无限」：随机高亮色）
  ctx.fillStyle = wildG
    ? wsG.color
    : (rainbow
      ? rainbowCardGrad(r.x + 12, r.y + 26, r.x + r.w - 12, r.y + 26)
      : (locked ? (buyable ? BC.cardName : "#9A9A9A") : (on ? P.colors.unequip : "#DDDDDD")));
  ctx.font = "bold " + P.nameSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText(entry.name, r.x + r.w / 2, r.y + 26);
  // 简介：仅已解锁显示（最多 descLines 行）；
  // R123：描述超出可视行数时**全程自动滚动**（不再需要鼠标悬停），玩家也可以按住介绍区上下拖拽手动滚动
  if (!locked) {
    const lineH = P.descSize + 5, top = r.y + 56, maxLines = P.descLines;
    const all = wrapText(entry.desc, r.w - 20);
    let offPx = 0;
    if (all.length > maxLines) {
      const span = (all.length - maxLines) * lineH;
      offPx = clamp(gadgetDescScrollOffset(all.length, maxLines, globalTime), 0, span);
    }
    const startIdx = Math.max(0, Math.floor(offPx / lineH));
    const frac = offPx - startIdx * lineH;      // 行内偏移 → 连续平滑的关键
    ctx.save();
    ctx.beginPath();
    ctx.rect(r.x + 4, top - lineH / 2 - 2, r.w - 8, maxLines * lineH + 4); // 简介区裁剪：滚动时不越界到按钮
    ctx.clip();
    ctx.font = P.descSize + "px 'Microsoft YaHei', sans-serif";
    ctx.fillStyle = "#A8A8A8";
    for (let k = 0; k <= maxLines; k++) {
      const idx = startIdx + k;
      if (idx < 0 || idx >= all.length) continue;
      ctx.fillText(all[idx], r.x + r.w / 2, top + k * lineH - frac);
    }
    ctx.restore();
    // R133：悬停简介区 → 右上角小提示（点击可弹出全文信息框）
    const dr2 = equipDescRect(pane, i);
    if (inRect(mouse.x, mouse.y, dr2.x + dr2.w / 2, dr2.y + dr2.h / 2, dr2.w, dr2.h)) {
      ctx.save();
      ctx.font = "11px 'Microsoft YaHei', sans-serif";
      const tagW = ctx.measureText("点击查看全文").width + 14;
      const tagX = r.x + r.w - tagW - 6, tagY = r.y + 8;
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      uiRoundRectPath(ctx, tagX, tagY, tagW, 18, 6); ctx.fill();
      ctx.strokeStyle = "rgba(255,215,0,0.7)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "#FFD700";
      ctx.textAlign = "center";
      ctx.fillText("点击查看全文", tagX + tagW / 2, tagY + 9);
      ctx.restore();
    }
  }
  // 矩形按钮
  const b = equipButtonRect(pane, i);
  const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h);
  const canPress = hovered && (!locked || buyable);
  const fx = uiFxBack("eqbtn:" + pane + ":" + entry.id, // 新特效层（未解锁且不可购买时不响应）
    (g2, k) => uiRoundRectPath(g2, b.cx - b.w * k / 2, b.cy - b.h * k / 2, b.w * k, b.h * k, Math.min(8, b.h / 2)),
    b.cx, b.cy, b.w, b.h, { hex: col, hovered: canPress, r: 8, scale: 0.05 });
  ctx.fillStyle = canPress ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.05)";
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.6;
  fx.path(ctx); ctx.fill(); ctx.stroke();
  uiFxFront(fx, b.cx, b.cy, col);
  if (buyable) {
    drawBuyLabel(b, price, col);        // 未买下：按钮显示「货币图标 + 数量 + 购买」
  } else {
    ctx.fillStyle = col;
    ctx.font = "16px 'Microsoft YaHei', sans-serif";
    ctx.fillText(locked ? "未解锁" : (on ? "卸下" : "装备"), b.cx, b.cy);
  }
  // 武器卡追加「升级」按钮（未解锁时不可按）+ 右上角等级角标
  if (pane === "w") {
    const ub = equipUpBtnRect(pane, i);
    const hvU = inRect(mouse.x, mouse.y, ub.cx, ub.cy, ub.w, ub.h);
    const uc = locked ? P.colors.locked : "#B98CFF";
    const fxU = uiFxBack("equp:" + entry.id,
      (g2, k) => uiRoundRectPath(g2, ub.cx - ub.w * k / 2, ub.cy - ub.h * k / 2, ub.w * k, ub.h * k, Math.min(8, ub.h / 2)),
      ub.cx, ub.cy, ub.w, ub.h, { hex: uc, hovered: hvU && !locked, r: 8, scale: 0.05 });
    ctx.fillStyle = (hvU && !locked) ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.05)";
    ctx.strokeStyle = uc;
    ctx.lineWidth = 1.6;
    fxU.path(ctx); ctx.fill(); ctx.stroke();
    uiFxFront(fxU, ub.cx, ub.cy, uc);
    ctx.fillStyle = uc;
    ctx.font = "15px 'Microsoft YaHei', sans-serif";
    ctx.fillText("升级", ub.cx, ub.cy);
    // 等级角标：右上角「Lv.N」（满级金色）
    const lv = weaponLevel(entry.id);
    ctx.fillStyle = lv >= wlMaxLevel() ? "#FFD700" : "#8FB4D0";
    ctx.font = "bold 13px Consolas, 'Microsoft YaHei', monospace";
    ctx.fillText("Lv." + lv, r.x + r.w - 22, r.y + 26);
  }
  if (wsG) ctx.restore();   // R131：颤动位移收尾
}
// —— 挂件区最前的特殊卡片：「增加挂件栏位」（整体宝石绿）——
function drawGadgetSlotCard(i) {
  const P = CONFIG.equipment, S = CONFIG.growth.slotCard;
  const r = equipCardRect("g", i), g = equipPaneGeom("g");
  if (r.y + r.h < g.listTop - 2 || r.y > g.listBottom + 2) return;
  const slots = gadgetSlotMax(), cost = gadgetSlotNextCost();
  const maxed = cost == null;
  ctx.fillStyle = S.panel;
  ctx.strokeStyle = S.accent;
  ctx.lineWidth = 1.8;
  uiRoundRectPath(ctx, r.x, r.y, r.w, r.h, P.cardR); ctx.fill(); ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = S.accent;
  ctx.font = "bold " + P.nameSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText(S.title, r.x + r.w / 2, r.y + 26);
  ctx.font = P.descSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = "#A9E7CE";
  const lines = wrapText(S.desc(slots), r.w - 20).slice(0, P.descLines + 1);
  const lineH = P.descSize + 5, top = r.y + 54;
  for (let k = 0; k < lines.length; k++) ctx.fillText(lines[k], r.x + r.w / 2, top + k * lineH);
  // 按钮：可提升时显示「增加挂件栏位」，已满显示「已达上限」
  const b = equipButtonRect("g", i);
  const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h) && !maxed;
  const col = maxed ? P.colors.locked : S.accent;
  const fx = uiFxBack("eqslot",
    (g2, k) => uiRoundRectPath(g2, b.cx - b.w * k / 2, b.cy - b.h * k / 2, b.w * k, b.h * k, Math.min(8, b.h / 2)),
    b.cx, b.cy, b.w, b.h, { hex: col, hovered: hovered, r: 8, scale: 0.05 });
  ctx.fillStyle = hovered ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.05)";
  ctx.strokeStyle = col;
  ctx.lineWidth = 1.6;
  fx.path(ctx); ctx.fill(); ctx.stroke();
  uiFxFront(fx, b.cx, b.cy, col);
  // 按钮文字：可提升时「增加挂件栏位」+ 所需金点（图标）
  ctx.fillStyle = col;
  ctx.font = "14px 'Microsoft YaHei', sans-serif";
  if (maxed) {
    ctx.fillText("已达上限", b.cx, b.cy);
  } else {
    ctx.font = "bold 15px Consolas, 'Microsoft YaHei', monospace";
    const numW = ctx.measureText(String(cost)).width;
    ctx.font = "14px 'Microsoft YaHei', sans-serif";
    const txt = S.btn;
    const txtW = ctx.measureText(txt).width;
    const total = 18 + 6 + numW + 14 + txtW;
    let x = b.cx - total / 2;
    drawCurrencyIcon("gold", "", x + 9, b.cy, 9);
    x += 24;
    ctx.fillStyle = "#FFD24A";
    ctx.font = "bold 15px Consolas, 'Microsoft YaHei', monospace";
    ctx.textAlign = "left";
    ctx.fillText(String(cost), x, b.cy);
    x += numW + 14;
    ctx.fillStyle = col;
    ctx.font = "14px 'Microsoft YaHei', sans-serif";
    ctx.fillText(txt, x, b.cy);
    ctx.textAlign = "center";
  }
}

// 装备页「测试场」按钮几何（标题「装备」正下方居中）
function equipTestBtnGeom() {
  const P = CONFIG.equipment, T = CONFIG.testRange;
  return { cx: W / 2, cy: 60 + P.titleSize / 2 + T.entryBtnGap, w: T.entryBtnW, h: T.entryBtnH };
}
// 装备页「测试场」按钮：点击进入测试场（训练场 + 圆形靶子）
function drawEquipTestButton() {
  const g = equipTestBtnGeom();
  const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.w, g.h);
  const hex = "#7FE3FF";
  const r = Math.min(10, g.h / 2);
  const fx = uiFxBack("btn|equip-test",
    (gg, k) => uiRoundRectPath(gg, g.cx - g.w * k / 2, g.cy - g.h * k / 2, g.w * k, g.h * k, r * k),
    g.cx, g.cy, g.w, g.h, { hex: hex, hovered: hovered, r: r, scale: 0.05 });
  ctx.fillStyle = hovered ? "rgba(127,227,255,0.16)" : "rgba(255,255,255,0.06)";
  ctx.strokeStyle = hovered ? "#7FE3FF" : "rgba(127,227,255,0.55)";
  ctx.lineWidth = 1.5;
  fx.path(ctx); ctx.fill(); ctx.stroke();
  uiFxFront(fx, g.cx, g.cy, hex);
  ctx.fillStyle = hovered ? "#FFFFFF" : "#7FE3FF";
  ctx.font = "bold 17px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("测试场", g.cx, g.cy);
  ctx.textBaseline = "middle";
}

function drawEquipScreen() {
  const P = CONFIG.equipment;
  equipClampScroll("w");
  equipClampScroll("g");
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#8FB4D0";
  ctx.font = P.titleSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("装备", W / 2, 60);
  drawWalletHome();   // 右上角货币（与首页同款：金点 +「+」兑换入口 + 四种晶标）
  // 标题下方：进入测试场的按钮（空旷训练场 + 可调参数的圆形靶子）
  drawEquipTestButton();
  // 两栏：标题 + 卡片网格（各自裁剪到可视区）
  for (const pane of ["w", "g"]) {
    const g = equipPaneGeom(pane);
    const list = equipFiltered(pane);
    const full = pane === "w" ? equipEntries(pane) : GADGETS;   // 已解锁统计按全量算（不受筛选影响）
    // ↑ 挂件栏分母不算「增加挂件栏位」特殊卡：它不是可解锁项，算进去会让全集齐也显示 23/24
    const owned = pane === "w" ? weaponOwnedCount() : gadgetOwnedCount();
    const used = pane === "w" ? equipData.weapons.length : equipData.gadgets.length;
    const cap = pane === "w" ? P.maxWeapons : gadgetSlotMax();
    ctx.fillStyle = "#BFD8E8";
    ctx.font = P.subtitleSize + "px 'Microsoft YaHei', sans-serif";
    ctx.fillText((pane === "w" ? "武器" : "挂件") + "（已装备 " + used + " / " + cap + "　已解锁 " + owned + " / " + full.length + "）",
      g.x + g.w / 2, g.titleY);
    ctx.save();
    ctx.beginPath();
    ctx.rect(g.x - 6, g.listTop, g.w + 34, g.listH); // 右侧多留出滚动条位置
    ctx.clip();
    for (let i = 0; i < list.length; i++) drawEquipCard(pane, list[i], i);
    ctx.restore();
  }
  // 顶部「普通 | 炼狱」筛选菜单（两栏共用，画在两栏正中；缩放一档，避免压到标题）
  drawCatMenu(W / 2, equipCatMenuGeom().cy, 0.62, catSlideOf("equip"), UI_CAT_LABELS[0], UI_CAT_LABELS[1]);
  drawEquipScrollbar("w");
  drawEquipScrollbar("g");
  // 警告 / 提示文案（如「装备已满，请先卸下一件」）：在鼠标处跳出 + 上浮淡出
  if (equipMsgTimer > 0 && equipMsg) {
    const t = clamp(1 - equipMsgTimer / P.msgTime, 0, 1);          // 0 → 1 生命周期进度
    const alpha = clamp(equipMsgTimer / (P.msgTime * 0.4), 0, 1);  // 末段淡出
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 16px 'Microsoft YaHei', sans-serif";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(0,0,0,0.85)";                          // 黑描边，压在卡片上也看得清
    ctx.strokeText(equipMsg, equipMsgX, equipMsgY - P.msgRise * t);
    ctx.fillStyle = "#FF9E9E";
    ctx.fillText(equipMsg, equipMsgX, equipMsgY - P.msgRise * t);
    ctx.restore();
    ctx.textBaseline = "middle";
  }
  // 返回
  const by = H - 26;
  const hovered = inRect(mouse.x, mouse.y, W / 2, by, 160, 40);
  drawButton("返回", W / 2, by, 160, 40, hovered);
  ctx.textBaseline = "middle";
  // 「增加挂件栏位」/「购买挂件」确认框：压在最上层（二者互斥，不会同时打开）
  drawSlotConfirmPopup();
  drawBuyConfirmPopup();
}

// —— 悬停未解锁的装备卡片：显示解锁条件（与皮肤页同一套显示方式）——
function drawEquipTooltips() {
  const hit = equipCardAt(mouse.x, mouse.y);
  if (!hit || isSlotCard(hit.entry)) return; // 特殊卡片没有解锁条件
  const unlocked = hit.pane === "w" ? weaponUnlocked(hit.entry.id) : gadgetUnlocked(hit.entry.id);
  if (unlocked) return;
  drawItemTooltip(hit.entry.name, hit.entry.unlockText, mouse.x, mouse.y, hit.pane === "w" ? "武器" : "挂件");
}

/* ============================================================
 * 局外成长界面：挂件栏位确认框 + 武器升级子页
 * ============================================================ */
// 挂件栏位确认框几何（同时用于绘制与点击判定）
function slotConfirmGeom() {
  const w = 460, h = 226;
  return { x0: W / 2 - w / 2, y0: H / 2 - h / 2, w: w, h: h };
}
function slotConfirmOkGeom() {
  const g = slotConfirmGeom();
  return { cx: g.x0 + g.w / 2 - 92, cy: g.y0 + g.h - 52, w: 150, h: 46 };
}
function slotConfirmCancelGeom() {
  const g = slotConfirmGeom();
  return { cx: g.x0 + g.w / 2 + 92, cy: g.y0 + g.h - 52, w: 150, h: 46 };
}
// 确认框内「取消 / 确认」两颗按钮（共用绘制）
function drawSlotConfirmButton(b, label, hex, enabled) {
  const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h) && enabled;
  const fx = uiFxBack("slotcfm:" + label,
    (g2, k) => uiRoundRectPath(g2, b.cx - b.w * k / 2, b.cy - b.h * k / 2, b.w * k, b.h * k, Math.min(10, b.h / 2)),
    b.cx, b.cy, b.w, b.h, { hex: hex, hovered: hovered, r: 10, scale: 0.05 });
  ctx.fillStyle = hovered ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.06)";
  ctx.strokeStyle = hex;
  ctx.lineWidth = 1.6;
  fx.path(ctx); ctx.fill(); ctx.stroke();
  uiFxFront(fx, b.cx, b.cy, hex);
  ctx.fillStyle = hex;
  ctx.font = "18px 'Microsoft YaHei', sans-serif";
  ctx.fillText(label, b.cx, b.cy);
}
// 确认框：显示本次提升所需金点 + 「确认」「取消」
function drawSlotConfirmPopup() {
  if (!slotConfirmOn) return;
  const S = CONFIG.growth.slotCard;
  const g = slotConfirmGeom();
  const slots = gadgetSlotMax(), cost = gadgetSlotNextCost();
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;
  ctx.fillStyle = S.cardBg;
  ctx.strokeStyle = S.accent;
  ctx.lineWidth = 2;
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, 18);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = S.accent;
  ctx.font = "bold 26px 'Microsoft YaHei', sans-serif";
  ctx.fillText(S.title, W / 2, g.y0 + 48);
  // 说明行：消耗 [金点图标] N —— 挂件栏位 slots → slots+1
  const ctxt = String(cost == null ? 0 : cost);
  ctx.font = "bold 26px Consolas, 'Microsoft YaHei', monospace";
  const numW = ctx.measureText(ctxt).width;
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  const pre = "消耗", post = "挂件栏位从 " + slots + " 个提升到 " + (slots + 1) + " 个";
  const preW = ctx.measureText(pre).width, postW = ctx.measureText(post).width;
  const total = preW + 8 + 20 + 6 + numW + 12 + postW;
  let x = W / 2 - total / 2;
  ctx.textAlign = "left";
  ctx.fillStyle = "#DDDDDD";
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  ctx.fillText(pre, x, g.y0 + 100);
  x += preW + 8;
  drawCurrencyIcon("gold", "", x + 10, g.y0 + 100, 10);
  x += 26;
  ctx.fillStyle = "#FFD24A";
  ctx.font = "bold 26px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillText(ctxt, x, g.y0 + 100);
  x += numW + 12;
  ctx.fillStyle = "#DDDDDD";
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  ctx.fillText(post, x, g.y0 + 100);
  ctx.textAlign = "center";
  // 金点不足提示
  const enough = cost != null && wallet.gold >= cost;
  if (!enough) {
    ctx.fillStyle = "#FF9E9E";
    ctx.font = "15px 'Microsoft YaHei', sans-serif";
    ctx.fillText("金点不足", W / 2, g.y0 + 134);
  } else if (slotMsgTimer > 0 && slotMsg) {
    ctx.fillStyle = "#FF9E9E";
    ctx.font = "15px 'Microsoft YaHei', sans-serif";
    ctx.fillText(slotMsg, W / 2, g.y0 + 134);
  }
  drawSlotConfirmButton(slotConfirmCancelGeom(), "取消", "#9AA6B2", true);
  drawSlotConfirmButton(slotConfirmOkGeom(), "确认", enough ? S.accent : CONFIG.equipment.colors.locked, enough);
  ctx.restore();
  ctx.textBaseline = "middle";
}

// —— 挂件购买确认框（几何同时用于绘制与点击判定）——
function buyConfirmGeom() {
  const w = 520, h = 262;
  return { x0: W / 2 - w / 2, y0: H / 2 - h / 2, w: w, h: h };
}
function buyConfirmOkGeom() {
  const g = buyConfirmGeom();
  return { cx: g.x0 + g.w / 2 - 100, cy: g.y0 + g.h - 54, w: 160, h: 48 };
}
function buyConfirmCancelGeom() {
  const g = buyConfirmGeom();
  return { cx: g.x0 + g.w / 2 + 100, cy: g.y0 + g.h - 54, w: 160, h: 48 };
}
// 购买确认框：挂件名 / 效果说明 / 消耗（货币图标 + 数量）/ 「确认」「取消」
function drawBuyConfirmPopup() {
  if (!buyConfirmId) return;
  const entry = gadgetById(buyConfirmId);
  if (!entry) { buyConfirmId = null; return; }
  const price = gadgetPrice(entry.id), B = CONFIG.growth.buyCard;
  const g = buyConfirmGeom();
  const enough = DEV.on || walletHasCost(price);
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 1;
  ctx.fillStyle = B.cardBg;
  ctx.strokeStyle = B.accent;
  ctx.lineWidth = 2;
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, 18);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 标题 = 挂件名 + 「确认购买」
  ctx.fillStyle = B.accent;
  ctx.font = "bold 26px 'Microsoft YaHei', sans-serif";
  ctx.fillText("购买「" + entry.name + "」", W / 2, g.y0 + 46);
  // 效果说明（最多 3 行；至尊四件套的文案较长，多给一行）
  ctx.fillStyle = "#CFCFCF";
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  const lines = wrapText(entry.desc, g.w - 70).slice(0, 3);
  for (let k = 0; k < lines.length; k++) ctx.fillText(lines[k], W / 2, g.y0 + 80 + k * 21);
  // 消耗行：「消耗」+ 货币图标 + 数量 …
  const items = priceItems(price);
  const iconR = 10, gapIcon = 6, gapItem = 16;
  const numW = [];
  for (const it of items) {
    ctx.font = "bold 24px Consolas, 'Microsoft YaHei', monospace";
    numW.push(ctx.measureText(String(it.n)).width);
  }
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  const preW = ctx.measureText("消耗").width;
  let total = preW, x = 0;
  for (let k = 0; k < items.length; k++) total += gapIcon + 8 + iconR * 2 + gapIcon + numW[k] + (k ? gapItem : 0);
  x = W / 2 - total / 2;
  const rowY = g.y0 + 150;
  ctx.textAlign = "left";
  ctx.fillStyle = "#DDDDDD";
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  ctx.fillText("消耗", x, rowY);
  x += preW;
  for (let k = 0; k < items.length; k++) {
    const it = items[k];
    x += gapIcon + 8;
    drawCurrencyIcon(it.kind, it.rarity, x + iconR, rowY, iconR);
    x += iconR * 2 + gapIcon;
    ctx.fillStyle = it.kind === "gold" ? "#FFD24A" : (CONFIG.currency.crystal.colors[it.rarity] || "#FFFFFF");
    ctx.font = "bold 24px Consolas, 'Microsoft YaHei', monospace";
    ctx.fillText(String(it.n), x, rowY);
    x += numW[k];
    if (k < items.length - 1) x += gapItem;
  }
  ctx.textAlign = "center";
  if (!enough) {
    ctx.fillStyle = "#FF9E9E";
    ctx.font = "15px 'Microsoft YaHei', sans-serif";
    ctx.fillText("货币不足", W / 2, g.y0 + 186);
  }
  drawSlotConfirmButton(buyConfirmCancelGeom(), "取消", "#9AA6B2", true);
  drawSlotConfirmButton(buyConfirmOkGeom(), "确认", enough ? B.accent : CONFIG.equipment.colors.locked, enough);
  ctx.restore();
  ctx.textBaseline = "middle";
}

// —— 武器升级子页几何 ——
function wlPanelGeom() {
  const P = CONFIG.growth.page;
  return { x0: W / 2 - P.panelW / 2, y0: H / 2 - P.panelH / 2 - 10, w: P.panelW, h: P.panelH };
}
// 三按钮：0 升级 / 1 降级 / 2 退出
function wlBtnGeom(i) {
  const bw = 170, bh = 48, gap = 26;
  const total = bw * 3 + gap * 2;
  return { cx: W / 2 - total / 2 + i * (bw + gap) + bw / 2, cy: H - 108, w: bw, h: bh };
}
function wlBtnLabel(i) { return ["升级", "降级", "退出"][i]; }
function wlBtnColor(i, lv) {
  if (i === 0) return (lv >= wlMaxLevel() || !walletHasCost(wlCostForNext())) ? CONFIG.equipment.colors.locked : "#FFD24A";
  if (i === 1) return lv <= 1 ? CONFIG.equipment.colors.locked : "#8FB4D0";
  return "#FFFFFF";
}
// 当前查看武器的「升到下一级」所需货币（已满级返回 null）
function wlCostForNext() {
  const lv = weaponLevel(equipUpWeapon);
  return lv >= wlMaxLevel() ? null : wlCost(equipUpWeapon, lv + 1);
}
// 货币需求排版：金点图标 + 数量 +（可选）各稀有度晶标图标 + 数量；返回绘制宽度
function drawCostInline(cost, cx, cy, withLabel) {
  const parts = [];
  if (cost) {
    if (cost.gold) parts.push({ kind: "gold", rarity: "", n: cost.gold });
    if (cost.crystal) for (const r of CONFIG.currency.crystal.rarities) if (cost.crystal[r]) parts.push({ kind: "crystal", rarity: r, n: cost.crystal[r] });
  }
  if (!parts.length) return 0;
  ctx.save();
  ctx.font = "bold 22px Consolas, 'Microsoft YaHei', monospace";
  let total = 0;
  for (const p of parts) total += 22 + 6 + ctx.measureText(String(p.n)).width + 22;
  total -= 22;
  let x = cx - total / 2;
  for (const p of parts) {
    const col = p.kind === "gold" ? "#FFD24A" : (CONFIG.currency.crystal.colors[p.rarity] || "#FFFFFF");
    drawCurrencyIcon(p.kind, p.rarity, x + 11, cy, 11);
    x += 22 + 6;
    ctx.textAlign = "left";
    ctx.fillStyle = col;
    ctx.fillText(String(p.n), x, cy);
    x += ctx.measureText(String(p.n)).width + 22;
  }
  ctx.restore();
  ctx.textAlign = "center";
  return total;
}
// 武器升级子页：当前级效果 / 下一级效果 / 升级所需货币 + 升级·降级·退出
function drawWeaponLevelScreen() {
  const P = CONFIG.growth.page, E = CONFIG.equipment;
  const w = weaponById(equipUpWeapon);
  const lv = weaponLevel(w.id);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = P.accent;
  ctx.font = E.titleSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText(P.title, W / 2, 60);
  const p = wlPanelGeom();
  ctx.fillStyle = "rgba(255,255,255,0.05)";
  ctx.strokeStyle = lv >= wlMaxLevel() ? "#FFD700" : "#5A5A5A";
  ctx.lineWidth = 1.6;
  uiRoundRectPath(ctx, p.x0, p.y0, p.w, p.h, 16);
  ctx.fill(); ctx.stroke();
  // 武器名 + 等级
  ctx.fillStyle = "#DDDDDD";
  ctx.font = "bold 28px 'Microsoft YaHei', sans-serif";
  ctx.fillText(w.name, W / 2, p.y0 + 46);
  ctx.fillStyle = lv >= wlMaxLevel() ? "#FFD700" : "#8FB4D0";
  ctx.font = "bold 20px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillText("Lv." + lv + " / " + wlMaxLevel(), W / 2, p.y0 + 82);
  // 当前级效果
  ctx.fillStyle = "#9AA6B2";
  ctx.font = "16px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("当前效果", p.x0 + 18, p.y0 + 128);
  ctx.textAlign = "center";
  ctx.fillStyle = "#DDDDDD";
  ctx.font = "17px 'Microsoft YaHei', sans-serif";
  let lines = wrapText(wlEffectText(w.id, lv), p.w - 120).slice(0, 3);
  for (let k = 0; k < lines.length; k++) ctx.fillText(lines[k], W / 2 + 40, p.y0 + 128 + k * 24);
  // 下一级效果
  const nextLv = lv + 1;
  ctx.fillStyle = "#9AA6B2";
  ctx.font = "16px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "left";
  ctx.fillText(nextLv <= wlMaxLevel() ? "下一级效果" : "已达最高等级", p.x0 + 18, p.y0 + 216);
  ctx.textAlign = "center";
  if (nextLv <= wlMaxLevel()) {
    ctx.fillStyle = "#FFE9A8";
    ctx.font = "17px 'Microsoft YaHei', sans-serif";
    lines = wrapText(wlEffectText(w.id, nextLv), p.w - 120).slice(0, 3);
    for (let k = 0; k < lines.length; k++) ctx.fillText(lines[k], W / 2 + 40, p.y0 + 216 + k * 24);
  }
  // 升级所需货币
  const cost = wlCostForNext();
  ctx.fillStyle = "#9AA6B2";
  ctx.font = "16px 'Microsoft YaHei', sans-serif";
  ctx.fillText("升级所需", W / 2, p.y0 + p.h + 34);
  if (cost) drawCostInline(cost, W / 2, p.y0 + p.h + 70, true);
  else {
    ctx.fillStyle = "#FFD700";
    ctx.font = "18px 'Microsoft YaHei', sans-serif";
    ctx.fillText("—", W / 2, p.y0 + p.h + 70);
  }
  // 三按钮
  for (let i = 0; i < 3; i++) {
    const b = wlBtnGeom(i), col = wlBtnColor(i, lv);
    const enabled = !(i === 0 && (lv >= wlMaxLevel() || !walletHasCost(cost))) && !(i === 1 && lv <= 1);
    const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h) && enabled;
    const fx = uiFxBack("wlbtn:" + i,
      (g2, k) => uiRoundRectPath(g2, b.cx - b.w * k / 2, b.cy - b.h * k / 2, b.w * k, b.h * k, Math.min(10, b.h / 2)),
      b.cx, b.cy, b.w, b.h, { hex: col, hovered: hovered, r: 10, scale: 0.05 });
    ctx.fillStyle = hovered ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.06)";
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.6;
    fx.path(ctx); ctx.fill(); ctx.stroke();
    uiFxFront(fx, b.cx, b.cy, col);
    ctx.fillStyle = col;
    ctx.font = "19px 'Microsoft YaHei', sans-serif";
    ctx.fillText(wlBtnLabel(i), b.cx, b.cy);
  }
  // 提示（货币不足 / 已满级）：在货币需求下方淡出
  if (equipUpMsgTimer > 0 && equipUpMsg) {
    ctx.save();
    ctx.globalAlpha = clamp(equipUpMsgTimer / (E.msgTime * 0.4), 0, 1);
    ctx.fillStyle = "#FF9E9E";
    ctx.font = "17px 'Microsoft YaHei', sans-serif";
    ctx.fillText(equipUpMsg, W / 2, p.y0 + p.h + 104);
    ctx.restore();
  }
  ctx.textBaseline = "middle";
}


// 游戏规则页（3 页翻页制：键位 / 通用机制 / 武器），点击"返回"回到首页（Esc 已彻底禁用）
let rulesPage = 0; // 当前页 0/1/2

// —— 键位说明数据源（规则第 1 页与训练场背景提示共用，保证两处文案一致）——
function keybindRows() {
  return [
    { caps: ["W", "A", "S", "D"], text: "移动（方向键亦可）" },
    { caps: ["鼠标", "左键"], text: "瞄准 / (按住)攻击" },
    { caps: [keyLabel(keyBinds.dash)], text: "冲刺（可穿怪，免疫接触伤害）" },
    { caps: [keyLabel(keyBinds.pause)], text: "暂停（战场右下角会有「暂停」按钮）" },
    { caps: ["+", "-"], text: "视野缩放：+ 放大 / - 拉远（也可拖右下角滑杆）" },
    { caps: ["1", "2", "3"], text: "切换武器或背包物品" },
    { caps: [keyLabel(keyBinds.restart)], text: "结算界面重新开始" }
  ];
}

// 「进入沉浸式教学」入口几何（规则第 1 页上方；点击进入教学战场）
function trainingLinkGeom() { return { cx: W / 2, cy: 156, w: 260, h: 48 }; }

// 键帽：白框模拟按键外观，返回宽度
function drawKeycap(label, cx, cy) {
  ctx.font = "14px Consolas, 'Microsoft YaHei', monospace";
  const w = Math.max(34, ctx.measureText(label).width + 18), h = 30;
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  uiRoundRectPath(ctx, cx - w / 2, cy - h / 2, w, h, CONFIG.fx.uiKeycapRadius);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#FFFFFF";
  const prevAlignCap = ctx.textAlign;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, cx, cy + 1);
  ctx.textAlign = prevAlignCap;
  return w;
}

// 翻页按钮几何（页面下方）
function rulesNavGeom() {
  return {
    prev: { cx: W / 2 - 240, cy: H - 70, w: 130, h: 40, label: "← 上一页" },
    next: { cx: W / 2 + 240, cy: H - 70, w: 130, h: 40, label: "下一页 →" },
    back: { cx: W / 2, cy: H - 70, w: 160, h: 44, label: "返回" }
  };
}

function drawRulesScreen() {
  const cx = W / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "38px 'Microsoft YaHei', sans-serif";
  ctx.fillText("游戏规则", cx, 60);

  if (rulesPage === 0) {
    // —— 第 1 页：沉浸式教学入口 + 键位说明（按键 : 功能），随绑定实时更新 ——
    ctx.font = "16px 'Microsoft YaHei', sans-serif";
    ctx.fillStyle = "#7FE3FF";
    ctx.fillText("这一页教你一些基本操作。你可以点击下面的按钮进入沉浸式教学：", cx, 104);
    const tg = trainingLinkGeom();
    const tgHover = inRect(mouse.x, mouse.y, tg.cx, tg.cy, tg.w, tg.h);
    drawButton("进入沉浸式教学", tg.cx, tg.cy, tg.w, tg.h, tgHover);
    ctx.font = "16px 'Microsoft YaHei', sans-serif";
    ctx.fillStyle = "#7FE3FF";
    ctx.fillText("或者直接看下面的文字说明：", cx, 212);
    let y = 282;
    for (const r of keybindRows()) {
      let x = cx - 250;
      for (const c of r.caps) x += drawKeycap(c, x, y) + 12;
      ctx.textAlign = "left";
      ctx.fillStyle = "#777777";
      ctx.font = "18px Consolas, monospace";
      ctx.fillText(":", x + 6, y);
      ctx.fillStyle = "#CCCCCC";
      ctx.font = "17px 'Microsoft YaHei', sans-serif";
      ctx.fillText(r.text, x + 28, y);
      y += 44;   // 行距：8 行键位（含新增的视野缩放）在 720 高视口下仍不与底部提示重叠
    }
    ctx.textAlign = "center";
    ctx.fillStyle = "#7FE3FF";
    ctx.font = "18px 'Microsoft YaHei', sans-serif";
    ctx.fillText("按键绑定可在首页右下方「设置」处修改", cx, 618);
  } else if (rulesPage === 1) {
    // —— 第 2 页：通用机制（回血 / 冲撞 / 波次 / 卡波），不含具体玩法说明 ——
    const rows = [
      {
        title: "成就、皮肤与装备", color: "#DD66FF",
        lines: [
          "点击首页右下角进入成就、皮肤或装备页面，解锁丰富战利品，记录你的光辉战绩！"
        ]
      },
      {
        title: "货币", color: "#FF9500",
        lines: [
          "本游戏包含两种货币：金点和晶标，它们显示在首页的右上角。",
          "金点十分常见，所有敌怪都会掉落它们。",
          "晶标较为稀有，分四个品质。你玩的难度越高，波次越深入，品质就越好。",
          "点击金点右边的加号，可以用晶标兑换金点。"
        ]
      },
      {
        title: "炼狱", color: "#FF0000",
        lines: [
          "1.6版本新增全新模式：炼狱！",
          "玩法、武器、装备、成就……全都新增了炼狱模式！",
          "更多挑战，更多内容，去首页上方切换到炼狱看看吧！"
        ]
      },
      {
        title: "有用的游戏机制", color: "#7CFC7C",
        lines: [
          "首先，请全屏进行游戏。按F11全屏。",
          `然后，你可以自然回血！连续 ${CONFIG.player.regenDelay} 秒不受击就会开始慢慢往上回啦！`,
          "关于冲刺，冲刺期间你是免疫接触伤害的，这意味你可以穿过敌怪，但是冲刺期间你还是会被弹幕击中。"
        ]
      }
    ];
    let y = 128;
    for (const r of rows) {
      ctx.fillStyle = r.color;
      ctx.font = "bold 21px 'Microsoft YaHei', sans-serif";
      ctx.fillText("◆ " + r.title, cx, y);
      ctx.font = "16px 'Microsoft YaHei', sans-serif";
      ctx.fillStyle = "#CCCCCC";
      r.lines.forEach((ln, i) => ctx.fillText(ln, cx, y + 30 + i * 26));
      y += 30 + r.lines.length * 26 + 22;
    }
  } else {
    // —— 第 3 页：存档常见问题（Q&A）· 整块居中、内部左对齐 ——
    const fontOf = (size, bold) => (bold ? "bold " : "") + size + "px 'Microsoft YaHei', sans-serif";
    const wrapW = Math.min(880, W - 240);
    const leftX = cx - wrapW / 2;    // 左对齐基准线（整块内容仍居中）
    ctx.textAlign = "left";
    // 标题（原文 "如果你有关于存档的问题，请阅读，否则忽略"）
    ctx.font = fontOf(22, true);
    ctx.fillStyle = "#7FE3FF";
    ctx.fillText("游玩时遇到问题的看这里↓", leftX, 118);
    const qa = [
      {
        q: "Q1. 退出重进游戏进度会丢吗？",
        a: "A1. 不会。进度存储在电脑本地里面。"
      },
      {
        q: "Q2. 为什么我的游戏进度没了？",
        a: "A2. 可能的原因包括：你的游戏版本更新了，你更换了设备等等。"
      },
      {
        q: "Q3. 那我还能恢复之前的进度吗？",
        a: "A3. 当然可以。自1.1版本起，首页的右下角加入了存档管理功能。"
          + "操作方法如下：首先去旧版本/旧设备里导出存档，然后回到你进度消失的游戏中，"
          + "导入存档，即可恢复。请不要擅自修改存档文件，否则会出错。"
      },
      {
        q: "Q4. 浏览器自带的快捷键什么的会干扰游戏吗？",
        a: "A4. 游戏已经拦截了大部分这些内容(比如右键菜单，网页缩放，快捷键等)，可放心游玩。"
          + "但是如果你是Edge浏览器，那么右键手势很可能干扰你的游玩！！"
          + "解决方法是：在Edge浏览器的设置→外观→浏览器行为与功能里面，找到启用鼠标手势（当然你也可以直接在设置里搜索鼠标手势），把它关掉。"
      }
    ];
    let y = 186;
    for (const item of qa) {
      ctx.font = fontOf(19, true);
      ctx.fillStyle = "#FFD700";
      ctx.fillText(item.q, leftX, y);
      y += 36;
      ctx.font = fontOf(16, false);
      ctx.fillStyle = "#CCCCCC";
      for (const ln of wrapText(item.a, wrapW)) { ctx.fillText(ln, leftX, y); y += 27; }
      y += 30; // 组间留白
    }
    ctx.textAlign = "center"; // 还原：下方页码与翻页按钮仍为居中排版
  }

  // 页码指示 + 翻页/返回按钮（页面下方）
  const nav = rulesNavGeom();
  ctx.fillStyle = "#AAAAAA";
  ctx.font = "16px Consolas, monospace";
  ctx.fillText(`第 ${rulesPage + 1} / 3 页`, cx, H - 122);
  drawButton(nav.prev.label, nav.prev.cx, nav.prev.cy, nav.prev.w, nav.prev.h,
    rulesPage > 0 && inRect(mouse.x, mouse.y, nav.prev.cx, nav.prev.cy, nav.prev.w, nav.prev.h));
  drawButton(nav.next.label, nav.next.cx, nav.next.cy, nav.next.w, nav.next.h,
    rulesPage < 2 && inRect(mouse.x, mouse.y, nav.next.cx, nav.next.cy, nav.next.w, nav.next.h));
  drawButton(nav.back.label, nav.back.cx, nav.back.cy, nav.back.w, nav.back.h,
    inRect(mouse.x, mouse.y, nav.back.cx, nav.back.cy, nav.back.w, nav.back.h));
  ctx.fillStyle = "#555555";
  ctx.font = "13px 'Microsoft YaHei', sans-serif";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("← / → 翻页", cx, nav.back.cy + 42);
}

/* ============================================================
 * 设置页（R135 重构：原「控件」页只有按键绑定）
 *   左半边：音量 / 冲刺模式 / 武器特效不透明度 / 震屏（写 localStorage，进出游戏保留）
 *   右半边：原来的按键绑定行（冲刺 / 举盾 / 幻影护符 / 暂停 / 重来）
 * ============================================================ */
const SETTING_DEFS = [
  { id: "volume", label: "音量", kind: "slider" },
  { id: "dashMode", label: "冲刺模式", kind: "select",
    options: [{ v: "move", t: "朝移动方向" }, { v: "cursor", t: "朝光标" }] },
  { id: "weaponFxAlpha", label: "武器特效不透明度", kind: "slider" },
  { id: "shakeOn", label: "震屏", kind: "select",
    options: [{ v: "on", t: "开启" }, { v: "off", t: "关闭" }] }
];
let settingDropdown = null;      // 当前展开的下拉菜单（def.id；null = 都收起）
let settingSliderDrag = null;    // 正在拖动的滑杆（def.id）

function controlsLayout() {
  const gap = 44;
  const w = Math.min(520, (W - gap) / 2 - 40);
  const leftCx = W / 2 - (w + gap) / 2;
  const rightCx = W / 2 + (w + gap) / 2;
  const top = 202;
  const avail = Math.max(240, H - top - 168);   // 底部留给「返回」与说明
  let rowH = 76, rowGap = 24;
  if (5 * rowH + 4 * rowGap > avail) {           // 矮窗口：行高与间距一起压，保证 5 行放得下
    rowGap = Math.max(10, Math.round(avail * 0.04));
    rowH = Math.max(46, Math.floor((avail - rowGap * 4) / 5));
  }
  return { w: w, leftCx: leftCx, rightCx: rightCx, top: top, rowH: rowH, rowGap: rowGap };
}
// 左栏：4 个设置项
function settingRows() {
  const L = controlsLayout();
  return SETTING_DEFS.map((def, i) => ({
    def: def, cx: L.leftCx, cy: L.top + i * (L.rowH + L.rowGap), w: L.w, h: L.rowH
  }));
}
// 右栏：按键绑定行（R135：去掉「切换冲刺模式」，它已改成左栏的下拉选项）
function controlRows() {
  const L = controlsLayout();
  const defs = [["dash", "冲刺"], ["shield", "举盾 [需装备]"], ["phantom", "幻影护符 [需装备]"],
    ["pause", "暂停 [快捷键，界面另有按钮]"], ["restart", "重来"]];
  return defs.map(([act, label], i) => ({
    act: act, label: label, cx: L.rightCx, cy: L.top + i * (L.rowH + L.rowGap), w: L.w, h: L.rowH
  }));
}
// 滑杆几何（轨道 + 滑块；数值文字在右侧）
function settingSliderGeom(row) {
  return {
    x1: row.cx - row.w / 2 + 24,
    x2: row.cx + row.w / 2 - 24 - 62,
    y: row.cy + 17,
    trackH: 6,
    knobR: 9
  };
}
// 下拉按钮几何
function settingSelectGeom(row) {
  const bw = Math.min(210, row.w * 0.5), bh = 38;
  return { cx: row.cx + row.w / 2 - 22 - bw / 2, cy: row.cy + 12, w: bw, h: bh };
}
// 展开后的第 i 个选项（紧贴按钮下方）
function settingOptionGeom(row, i) {
  const b = settingSelectGeom(row), oh = 36, gap = 4;
  return { cx: b.cx, cy: b.cy + b.h / 2 + 6 + oh / 2 + i * (oh + gap), w: b.w, h: oh };
}
function settingValueText(def) {
  if (def.id === "volume") return Math.round(userSettings.volume * 100) + "%";
  if (def.id === "weaponFxAlpha") return Math.round(userSettings.weaponFxAlpha * 100) + "%";
  if (def.id === "dashMode") return userSettings.dashMode === "move" ? "朝移动方向" : "朝光标";
  return userSettings.shakeOn ? "开启" : "关闭";
}
function settingSelectIndex(def) {
  if (def.id === "dashMode") return userSettings.dashMode === "move" ? 0 : 1;
  return userSettings.shakeOn ? 0 : 1;
}
// 滑杆拖动：按 x 位置换算 0~1（音量 / 武器特效不透明度共用）
function setSettingFromX(id, x) {
  const row = settingRows().find(r => r.def.id === id);
  if (!row) return;
  const g = settingSliderGeom(row);
  const t = clamp((x - g.x1) / Math.max(1, g.x2 - g.x1), 0, 1);
  const v = Math.round(t * 100) / 100;   // 量化到 1%，避免存一堆浮点尾巴
  if (id === "volume") userSettings.volume = v;
  else if (id === "weaponFxAlpha") userSettings.weaponFxAlpha = v;
}
// 选中某个下拉选项 → 立即生效并落盘
function setSettingOption(def, i) {
  const opt = def.options[i];
  if (!opt) return;
  if (def.id === "dashMode") {
    userSettings.dashMode = opt.v;
    if (typeof player !== "undefined" && player) player.dashMode = dashModeValue(); // 本局立刻生效
  } else if (def.id === "shakeOn") {
    userSettings.shakeOn = opt.v === "on";
    if (!userSettings.shakeOn) { shakeStrength = 0; shakeTime = 0; }               // 关掉时立刻停止当前震动
  }
  saveSettings();
}

// 设置页：左栏游戏设置（滑杆 / 下拉），右栏点击绑定行后按任意键完成绑定
function drawControlsScreen() {
  const cx = W / 2, L = controlsLayout();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 标题
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "38px 'Microsoft YaHei', sans-serif";
  ctx.fillText("设置", cx, 70);
  // 页面上方操作说明
  ctx.font = "15px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillStyle = "#AAAAAA";
  ctx.fillText("左边是游戏设置（改动立刻保存）；右边点击某一行，再按下新按键即可完成绑定", cx, 116);

  // 两栏小标题（R145：放大加粗）
  ctx.font = "bold 20px 'Microsoft YaHei', sans-serif";
  ctx.fillStyle = "#7FE7FF";
  ctx.textAlign = "left";
  ctx.fillText("游戏设置", L.leftCx - L.w / 2 + 6, L.top - 58);
  ctx.fillText("按键绑定", L.rightCx - L.w / 2 + 6, L.top - 58);

  // —— 左栏：4 个设置项 ——
  for (const row of settingRows()) {
    const def = row.def;
    const hovered = !settingDropdown && inRect(mouse.x, mouse.y, row.cx, row.cy, row.w, row.h);
    const rowR = Math.min(CONFIG.fx.uiCardRadius, row.h / 2);
    const fx = uiFxBack("set:" + def.id,
      (g, kk) => uiRoundRectPath(g, row.cx - row.w * kk / 2, row.cy - row.h * kk / 2, row.w * kk, row.h * kk, rowR * kk),
      row.cx, row.cy, row.w, row.h, { hex: "#FFFFFF", hovered, r: rowR, scale: 0.012, pool: 0.22 });
    ctx.fillStyle = hovered ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.05)";
    ctx.strokeStyle = hovered ? "#FFFFFF" : "#777777";
    ctx.lineWidth = 1.5;
    fx.path(ctx);
    ctx.fill();
    ctx.stroke();
    uiFxFront(fx, row.cx, row.cy, "#FFFFFF");
    // 设置名
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "19px 'Microsoft YaHei', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(def.label, row.cx - row.w / 2 + 24, row.cy - 18);
    if (def.kind === "slider") {
      // 轨道 + 已填充段 + 滑块 + 百分比
      const sg = settingSliderGeom(row);
      const v = def.id === "volume" ? userSettings.volume : userSettings.weaponFxAlpha;
      const kx = sg.x1 + (sg.x2 - sg.x1) * v;
      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = sg.trackH;
      ctx.beginPath(); ctx.moveTo(sg.x1, sg.y); ctx.lineTo(sg.x2, sg.y); ctx.stroke();
      ctx.strokeStyle = "#7FE7FF";
      ctx.beginPath(); ctx.moveTo(sg.x1, sg.y); ctx.lineTo(Math.max(sg.x1, kx), sg.y); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = settingSliderDrag === def.id ? "#FFFFFF" : "#DDDDDD";
      ctx.beginPath(); ctx.arc(kx, sg.y, sg.knobR, 0, TAU); ctx.fill();
      ctx.fillStyle = "#7FE7FF";
      ctx.font = "17px Consolas, 'Courier New', monospace";
      ctx.textAlign = "right";
      ctx.fillText(Math.round(v * 100) + "%", row.cx + row.w / 2 - 24, sg.y);
    } else {
      // 下拉按钮：当前选项 + 展开箭头
      const b = settingSelectGeom(row);
      const open = settingDropdown === def.id;
      const hov = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h);
      ctx.fillStyle = open ? "rgba(127,231,255,0.16)" : (hov ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.04)");
      ctx.strokeStyle = open || hov ? "#7FE7FF" : "#888888";
      ctx.lineWidth = 1.5;
      uiRoundRectPath(ctx, b.cx - b.w / 2, b.cy - b.h / 2, b.w, b.h, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#7FE7FF";
      ctx.font = "17px 'Microsoft YaHei', sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(settingValueText(def), b.cx - b.w / 2 + 14, b.cy + 1);
      ctx.textAlign = "right";
      ctx.fillText(open ? "▲" : "▼", b.cx + b.w / 2 - 12, b.cy + 1);
    }
  }

  // —— 右栏：按键绑定 ——
  for (const r of controlRows()) {
    const hovered = !bindingAction && !settingDropdown && inRect(mouse.x, mouse.y, r.cx, r.cy, r.w, r.h);
    const listening = bindingAction === r.act;
    // 新特效层（圆角矩形）：泛光 / 光池 / 流光（绑定监听中不响应悬停）
    const rowR = Math.min(CONFIG.fx.uiCardRadius, r.h / 2);
    const fx = uiFxBack("ctl:" + r.act,
      (g, kk) => uiRoundRectPath(g, r.cx - r.w * kk / 2, r.cy - r.h * kk / 2, r.w * kk, r.h * kk, rowR * kk),
      r.cx, r.cy, r.w, r.h, { hex: "#FFFFFF", hovered, r: rowR, scale: 0.012, pool: 0.22 });
    ctx.fillStyle = listening ? "rgba(255,255,255,0.14)" : (hovered ? "rgba(255,255,255,0.10)" : "rgba(255,255,255,0.05)");
    ctx.strokeStyle = listening || hovered ? "#FFFFFF" : "#777777";
    ctx.lineWidth = 1.5;
    fx.path(ctx);
    ctx.fill();
    ctx.stroke();
    uiFxFront(fx, r.cx, r.cy, "#FFFFFF");
    // 左侧按键名
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "19px 'Microsoft YaHei', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(r.label, r.cx - r.w / 2 + 24, r.cy + 1);
    // 右侧当前按键 / 监听提示
    ctx.font = "18px Consolas, 'Courier New', monospace";
    if (listening) {
      ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(globalTime * 4));
      ctx.fillStyle = "#FFD700";
      ctx.textAlign = "right";
      ctx.fillText("按任意键绑定…", r.cx + r.w / 2 - 24, r.cy + 1);
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = "#7FE7FF";
      ctx.textAlign = "right";
      ctx.fillText(keyLabel(keyBinds[r.act]), r.cx + r.w / 2 - 24, r.cy + 1);
    }
  }

  // —— 展开的下拉列表：最后画，盖在其它行之上 ——
  if (settingDropdown) {
    const row = settingRows().find(r => r.def.id === settingDropdown);
    if (!row) { settingDropdown = null; }
    else {
      const def = row.def;
      const cur = settingSelectIndex(def);
      for (let i = 0; i < def.options.length; i++) {
        const o = settingOptionGeom(row, i);
        const hov = inRect(mouse.x, mouse.y, o.cx, o.cy, o.w, o.h);
        ctx.fillStyle = hov ? "rgba(127,231,255,0.22)" : "rgba(16,20,26,0.98)";
        ctx.strokeStyle = i === cur ? "#7FE7FF" : "#555555";
        ctx.lineWidth = 1.5;
        uiRoundRectPath(ctx, o.cx - o.w / 2, o.cy - o.h / 2, o.w, o.h, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = i === cur ? "#7FE7FF" : "#DDDDDD";
        ctx.font = "17px 'Microsoft YaHei', sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(def.options[i].t, o.cx - o.w / 2 + 14, o.cy + 1);
      }
    }
  }

  // 返回按钮
  const by = H - 70;
  drawButton("返回", cx, by, 160, 44, inRect(mouse.x, mouse.y, cx, by, 160, 44));
  ctx.fillStyle = "#555555";
  ctx.font = "13px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("点击上方「返回」回到首页", cx, by + 44);
}

// 底部中央：等级 + 经验白色进度条（仅生存-经典玩法）
function drawXpHud() {
  // 经典玩法与攻城玩法都有经验机制（道具玩法没有），显示在屏幕下方正中
  if (gameMode !== "survival" || (playStyle !== "classic" && playStyle !== "siege")) return;
  const bw = 320, bh = 10;
  const bx = W / 2 - bw / 2, by = H - 24;
  const need = xpPerLevel(level); // 当前等级升到下一级所需经验（高等级上调为 500）
  ctx.font = "15px Consolas, 'Microsoft YaHei', monospace";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "right";
  ctx.fillText(`Lv.${level}`, bx - 12, by + bh);
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 1;
  ctx.strokeRect(bx, by, bw, bh);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(bx + 1, by + 1, (bw - 2) * clamp(xp / need, 0, 1), bh - 2);
  ctx.textAlign = "left";
  ctx.fillText(`${Math.floor(xp)}/${need}`, bx + bw + 12, by + bh);
}

// 按像素宽度将文本折行（需先设置 ctx.font；返回行数组）
function wrapText(text, maxWidth) {
  const lines = [];
  let line = "";
  for (const ch of text) {
    if (line && ctx.measureText(line + ch).width > maxWidth) {
      lines.push(line);
      line = ch;
    } else {
      line += ch;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// 升级三选一界面（半透明遮罩 + 三张奖励卡，点击或按 1/2/3 选择）
function rewardCardGeom() {
  return [0, 1, 2].map(i => ({ i, cx: W / 2, cy: H / 2 - 40 + i * 108, w: 520, h: 92 }));
}
// 每张卡右侧的「不感兴趣」小按钮（点击后本局不再刷出该奖励）
function rewardDislikeGeom(i) {
  const c = rewardCardGeom()[i];
  return { cx: c.cx + c.w / 2 - 62, cy: c.cy, w: 108, h: 34 };
}
// 「刷新一组奖励」按钮：三张奖励卡下方居中（花金点重掷三选一）
function rewardRefreshGeom() {
  const last = rewardCardGeom()[2];
  return { cx: W / 2, cy: last.cy + last.h / 2 + 36, w: 300, h: 46 };
}
function levelUpSetMsg(t) { levelUpMsg = t; levelUpMsgTimer = CONFIG.equipment.msgTime; }
// 花金点重掷三选一奖励（金点不足则提示，不扣费）
function refreshRewards() {
  const cost = CONFIG.growth.refreshCost;
  if (wallet.gold < cost) { levelUpSetMsg("金点不足，无法刷新"); return false; }
  spendGold(cost);
  saveWallet();
  rewardChoices = pickRewards(3);
  return true;
}
function drawLevelUpScreen() {
  ctx.fillStyle = "rgba(0,0,0,0.65)";
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 当前选择的等级段 = level - pendingLevelUps（连续升级时依次显示 0→1、1→2 …）
  ctx.fillStyle = "#FFD700";
  ctx.font = "34px 'Microsoft YaHei', sans-serif";
  ctx.fillText(`升级！Lv.${level - pendingLevelUps - 1} → Lv.${level - pendingLevelUps}`, W / 2, H / 2 - 150);
  ctx.fillStyle = "#AAAAAA";
  ctx.font = "16px 'Microsoft YaHei', sans-serif";
  ctx.fillText("选择一项奖励（点击卡片或按 1 / 2 / 3）", W / 2, H / 2 - 112);
  // 「不感兴趣」按钮是否显示（奖励池剩余种类 ≤ 3 时不显示，见 rewardDislikeShown）
  const showDislike = rewardDislikeShown();
  for (const c of rewardCardGeom()) {
    const rw = rewardChoices[c.i];
    if (!rw) continue;
    // 光标压在右侧「不感兴趣」按钮上时，卡片本体**不高亮**（只有按钮红色高亮）
    const dg0 = rewardDislikeGeom(c.i);
    const onDislike = showDislike && inRect(mouse.x, mouse.y, dg0.cx, dg0.cy, dg0.w, dg0.h);
    const hovered = !onDislike && inRect(mouse.x, mouse.y, c.cx, c.cy, c.w, c.h);
    // 新特效层（圆角矩形）：泛光 / 光池 / 流光
    const cardR = Math.min(CONFIG.fx.uiCardRadius, c.h / 2);
    const fx = uiFxBack("reward:" + c.i,
      (g, kk) => uiRoundRectPath(g, c.cx - c.w * kk / 2, c.cy - c.h * kk / 2, c.w * kk, c.h * kk, cardR * kk),
      c.cx, c.cy, c.w, c.h, { hex: "#FFD700", hovered, r: cardR, scale: 0.02, pool: 0.24 });
    ctx.fillStyle = hovered ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.06)";
    ctx.strokeStyle = hovered ? "#FFD700" : "#777777";
    ctx.lineWidth = 1.5;
    fx.path(ctx);
    ctx.fill();
    ctx.stroke();
    uiFxFront(fx, c.cx, c.cy, "#FFD700");
    // 左侧序号
    ctx.fillStyle = "#FFD700";
    ctx.font = "22px Consolas, 'Courier New', monospace";
    ctx.textAlign = "left";
    ctx.fillText(`[${c.i + 1}]`, c.cx - c.w / 2 + 22, c.cy);
    // 奖励名（右侧留出「不感兴趣」按钮与已选次数的位置）
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 21px 'Microsoft YaHei', sans-serif";
    ctx.fillText(rw.name, c.cx - c.w / 2 + 80, c.cy - 24);
    // 描述：过长自动折行，最多 3 行（宽度扣掉右侧按钮占位；不显示按钮时独占整行）
    ctx.fillStyle = "#AAAAAA";
    ctx.font = "15px 'Microsoft YaHei', sans-serif";
    const reserve = showDislike ? (rewardDislikeGeom(c.i).w + 24) : 24;
    const descLines = wrapText(rw.desc, c.w - 110 - reserve).slice(0, 3);
    descLines.forEach((ln, idx) => {
      ctx.fillText(ln, c.cx - c.w / 2 + 80, c.cy - 4 + idx * 16);
    });
    // 本局已选次数：卡片右上角小角标（0 次不画）
    const picked = rewardPicked[rw.id] || 0;
    if (picked > 0) {
      ctx.fillStyle = "#8FB8FF";
      ctx.font = "13px 'Microsoft YaHei', sans-serif";
      ctx.textAlign = "right";
      // 有「不感兴趣」按钮时停在按钮左侧；否则贴到卡片右上角
      const badgeX = showDislike ? (dg0.cx - dg0.w / 2 - 10) : (c.cx + c.w / 2 - 14);
      ctx.fillText(`已选 ×${picked}`, badgeX, c.cy - c.h / 2 + 18);
    }
    // 右侧「不感兴趣」按钮（悬停高亮；奖励池只剩 3 种时整块不画）
    if (showDislike) {
      const dg = dg0;
      const dh = onDislike;
      ctx.fillStyle = dh ? "rgba(255,120,120,0.22)" : "rgba(255,255,255,0.05)";
      ctx.strokeStyle = dh ? "#FF7878" : "#666666";
      ctx.lineWidth = 1.2;
      uiRoundRectPath(ctx, dg.cx - dg.w / 2, dg.cy - dg.h / 2, dg.w, dg.h, dg.h / 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = dh ? "#FFB0B0" : "#909090";
      ctx.font = "14px 'Microsoft YaHei', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("不感兴趣", dg.cx, dg.cy);
      ctx.textAlign = "center";
    }
  }
  // 「刷新一组奖励」：花金点重掷三选一（金点用图标 + 数字，不写汉字）
  const rg = rewardRefreshGeom();
  const cost = CONFIG.growth.refreshCost;
  const enough = wallet.gold >= cost;
  const colR = enough ? "#FFD24A" : "#8A8A8A";
  const hvR = inRect(mouse.x, mouse.y, rg.cx, rg.cy, rg.w, rg.h) && enough;
  const fxF = uiFxBack("rewardRefresh",
    (g2, k) => uiRoundRectPath(g2, rg.cx - rg.w * k / 2, rg.cy - rg.h * k / 2, rg.w * k, rg.h * k, rg.h / 2 * k),
    rg.cx, rg.cy, rg.w, rg.h, { hex: colR, hovered: hvR, r: rg.h / 2, scale: 0.05 });
  ctx.fillStyle = hvR ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.06)";
  ctx.strokeStyle = colR;
  ctx.lineWidth = 1.6;
  fxF.path(ctx); ctx.fill(); ctx.stroke();
  uiFxFront(fxF, rg.cx, rg.cy, colR);
  // 内容：[金点图标] 50  刷新一组奖励
  ctx.font = "bold 24px Consolas, 'Microsoft YaHei', monospace";
  const costW = ctx.measureText(String(cost)).width;
  ctx.font = "bold 18px 'Microsoft YaHei', sans-serif";
  const labelW = ctx.measureText("刷新一组奖励").width;
  const totalW = 22 + 8 + costW + 18 + labelW;
  let x = rg.cx - totalW / 2;
  drawCurrencyIcon("gold", "", x + 11, rg.cy, 11);
  x += 30;
  ctx.textAlign = "left";
  ctx.fillStyle = "#FFD24A";
  ctx.font = "bold 24px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillText(String(cost), x, rg.cy);
  x += costW + 18;
  ctx.fillStyle = colR;
  ctx.font = "bold 18px 'Microsoft YaHei', sans-serif";
  ctx.fillText("刷新一组奖励", x, rg.cy);
  ctx.textAlign = "center";
  // 金点不足 / 刷新失败提示：按钮上方淡出
  if (levelUpMsgTimer > 0 && levelUpMsg) {
    ctx.save();
    ctx.globalAlpha = clamp(levelUpMsgTimer / (CONFIG.equipment.msgTime * 0.4), 0, 1);
    ctx.fillStyle = "#FF9E9E";
    ctx.font = "16px 'Microsoft YaHei', sans-serif";
    ctx.fillText(levelUpMsg, rg.cx, rg.cy - 30);
    ctx.restore();
  }
}
// —— 选择页卡片配色：已挑战过 = 金黄，未挑战 = 黑白（挑战过 = 有成绩 / 已击败）——
function modeChallenged(id) { return (highScores[id] || 0) > 0; }   // 玩法：有历史最高分即视为挑战过

/* ============================================================
 * 选择页滚动列表（玩法选择 / 对手选择共用）：
 * 卡片纵向单列居中；内容超出可视区时右侧出现滚动条
 * （滚轮 / 拖动滑块 / 点击轨道跳转 / 方向键均可滚动；不足一屏时居中且不显示滚动条）
 * ============================================================ */
const SELECT_LIST = { cardW: 560, cardH: 106, gap: 14, scrollbarW: 8, cardR: 14 };
const modeSelScroll = { scroll: 0, drag: false, grabOffset: 0 }; // 玩法选择页滚动状态
const homeModeScroll = { scroll: 0, drag: false, grabOffset: 0 }; // 首页「选择玩法」入口卡片的单卡列表状态（无滚动）
// R117：首页不再平铺 4 张玩法卡片，改为一张「选择玩法」入口卡片，4 个玩法收进它的子页
const HOME_MODE_CARD = { id: "modeEntry", name: "选择玩法", desc: "经典 / 道具 / 攻城 / 暗夜鬼行 —— 选一个开始" };

/* ============================================================
 * 首页公共部件（两款独立游戏共用同一套版式）
 * 拆分后首页不再有「模式」选择 —— 直接就是子页（玩法 / 对手列表）：
 *   ① 标题 / 最高分  ② 难度滑杆  ③ 「普通 / 炼狱」开关菜单
 *   ④ 「选择玩法」入口卡片  ⑤ 「游戏规则」大按钮  ⑥ 右下角入口
 * R117：4 张玩法卡片平铺会挤掉底部按钮，改为首页只放 1 张入口卡片，
 *       点进去才是 4 个玩法的子页（STATE.MODE_SELECT）。
 * ============================================================ */
function homeTopY() {
  // 首页纵向锚点：比旧版再上移 44px，给「普通 / 炼狱」开关菜单腾出一行位置
  //（Math.max 在部分测试桩里被预置过，这里用三元写法等价表达，行为一致）
  const y = H * 0.5 - 300;
  return y < 72 ? 72 : y;
}
// 「选择玩法」入口卡片的几何（首页卡片列表里唯一的卡片，垂直居中于可视区）
function homeModeEntryGeom() {
  const g = selectListGeom();
  const cy = (g.listTop + g.listBottom) / 2;
  return { id: HOME_MODE_CARD.id, name: HOME_MODE_CARD.name, desc: HOME_MODE_CARD.desc, cx: W / 2, cy, w: SELECT_LIST.cardW, h: SELECT_LIST.cardH };
}

// 难度滑杆（左"简单"右"困难"，系数 0.5x~1.5x，不显示数值）
function drawDifficultySlider() {
  const g = sliderGeom();
  const prevAlignSlider = ctx.textAlign; // 退出时还原，防止污染后续卡片文字对齐
  ctx.strokeStyle = "#555555";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(g.left, g.y);
  ctx.lineTo(g.right, g.y);
  ctx.stroke();
  ctx.lineCap = "butt";
  ctx.fillStyle = "#AAAAAA";
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("简单", g.left - 18, g.y + 5);
  ctx.textAlign = "left";
  ctx.fillText("困难", g.right + 18, g.y + 5);
  const kt = difficulty - 0.5; // 旋钮位置按当前难度映射（0.5~1.5 → 0~1）
  const kx = g.left + (g.right - g.left) * kt;
  ctx.fillStyle = sliderDrag ? "#FFFFFF" : "#BBBBBB";
  ctx.beginPath();
  ctx.arc(kx, g.y, 8, 0, TAU);
  ctx.fill();
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.arc(kx, g.y, 3, 0, TAU);
  ctx.fill();
  ctx.textAlign = prevAlignSlider;
}

/* ============================================================
 * 炼狱模式开关菜单（R117）：难度滑杆下方一行「普通 | 炼狱」
 *   深灰圆角矩形衬底 + 白色圆角滑块，选中项字色变黑；
 *   滑块位置与字色都按 purgatorySlideT 线性插值 → 滑动与变色同步、丝滑。
 * 「炼狱」需解锁（拥有 2 把满级武器），未解锁时点击只弹提示、不切换。
 * ============================================================ */
function purgatoryFullWeaponCount() {
  return WEAPONS.filter(w => weaponLevel(w.id) >= wlMaxLevel()).length;
}
// R120b 修复：解锁状态是唯一权威，读取它绝不能反过来改写它。
//   before: 这个 getter 里内联了「满 2 把满级武器 → 自动解锁 + 落盘」，
//           而 resetGame / startRun / 首页绘制 / 装备页都会调它 →
//           「进测试场 → 退出」这种与解锁无关的操作也会把 purgatoryUnlockedEver 翻成 true 并写进存档，
//           玩家把解锁变量清零后一进测试场就又「解锁」了。
//   现在：getter 纯读；自动解锁只在「真的把某把武器升到满级」时由 maybeUnlockPurgatory() 判定一次。
function purgatoryUnlocked() {
  return purgatoryUnlockedEver;
}
// 尝试解锁炼狱（达成条件才置位 + 落盘 + 补成就）。
// 只在「武器等级确实发生变化」的时机调用（见 weaponLevelUp），不进任何高频读取路径。
function maybeUnlockPurgatory() {
  if (purgatoryUnlockedEver) return true;
  if (purgatoryFullWeaponCount() < CONFIG.purgatory.unlockFullWeapons) return false;
  purgatoryUnlockedEver = true;
  savePurgatory();   // 达成即落盘，此后降级也不会回锁
  // R119：「新的开始」成就（解锁炼狱）—— 解锁当刻不弹卡的只有启动追溯，这里正常弹
  if (!achDone("purgeWelcome")) checkAchievements();
  return true;
}

// 菜单几何：整体水平居中于难度滑杆下方（topGap），两项各占一半宽
function purgatoryMenuGeom() {
  const M = CONFIG.purgatory.menu;
  const cx = W / 2, cy = sliderGeom().y + M.topGap + M.h / 2;
  const x0 = cx - M.w / 2, y0 = cy - M.h / 2;
  const inner = M.h - M.pad * 2;
  const itemW = (M.w - M.pad * 2 - M.gap) / 2;
  return {
    cx, cy, x0, y0, w: M.w, h: M.h, r: M.r,
    items: [
      { id: "normal", cx: x0 + M.pad + itemW / 2, cy, w: itemW, h: inner },
      { id: "purg", cx: x0 + M.pad + itemW + M.gap + itemW / 2, cy, w: itemW, h: inner },
    ],
  };
}
// 选中目标值（0 = 普通，1 = 炼狱）
function purgatoryTarget() { return purgatoryOn ? 1 : 0; }
// 选项文字在某位置下的颜色：按滑块覆盖度插值（未被覆盖 = 灰白，被覆盖 = 近黑）
function purgatoryTextColor(isPurgItem) {
  const M = CONFIG.purgatory.menu;
  // 该项被白色滑块覆盖的进度
  const k = isPurgItem ? purgatorySlideT : 1 - purgatorySlideT;
  const locked = isPurgItem && !purgatoryUnlocked();
  const a = locked ? M.textOffLocked : M.textOff;
  const b = locked ? M.textOnLocked : M.textOn;
  return lerpHexColor(a, b, k);
}
// 两个 #RRGGBB 之间的线性插值（用于丝滑变色）
function lerpHexColor(a, b, k) {
  const kk = clamp(k, 0, 1);
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) + ((((pb >> 16) & 255) - ((pa >> 16) & 255)) * kk));
  const g = Math.round(((pa >> 8) & 255) + ((((pb >> 8) & 255) - ((pa >> 8) & 255)) * kk));
  const bl = Math.round((pa & 255) + (((pb & 255) - (pa & 255)) * kk));
  return `rgb(${r}, ${g}, ${bl})`;
}

// 绘制菜单（衬底 / 滑块 / 两项文字 / 未解锁提示）
function drawPurgatoryMenu() {
  const M = CONFIG.purgatory.menu, g = purgatoryMenuGeom();
  const prevAlign = ctx.textAlign, prevBaseline = ctx.textBaseline;
  // ① 深灰圆角衬底
  ctx.fillStyle = M.baseColor;
  ctx.beginPath();
  uiRoundRectPath(ctx, g.x0, g.y0, g.w, g.h, g.r);
  ctx.fill();
  // ② 白色圆角滑块：位置按 purgatorySlideT 在两选项中心之间插值
  const a = g.items[0], b = g.items[1];
  const slideW = a.w + (b.w - a.w) * purgatorySlideT;
  const slideCx = a.cx + (b.cx - a.cx) * purgatorySlideT;
  ctx.fillStyle = M.sliderColor;
  ctx.beginPath();
  uiRoundRectPath(ctx, slideCx - slideW / 2, a.cy - a.h / 2, slideW, a.h, Math.max(2, M.r - M.pad));
  ctx.fill();
  // ③ 选项文字（颜色随滑块覆盖度插值）
  ctx.font = M.fontSize + "px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = purgatoryTextColor(false);
  ctx.fillText("普通", a.cx, a.cy + 1);
  ctx.fillStyle = purgatoryTextColor(true);
  ctx.fillText("炼狱", b.cx, b.cy + 1);
  // ④ 未解锁：滑块左上方小锁点（提示「还差什么」写在下方提示行）
  if (!purgatoryUnlocked()) {
    ctx.fillStyle = "rgba(200,200,200,0.55)";
    ctx.font = "12px 'Microsoft YaHei', sans-serif";
    ctx.fillText("🔒", b.cx + b.w / 2 - 11, b.cy - 12);
  }
  // ⑤ 未解锁点击提示（红字，短暂显示）
  if (purgatoryLockedTipT > 0) {
    const k = Math.min(1, purgatoryLockedTipT / 0.35); // 末段淡出
    ctx.globalAlpha = k;
    ctx.fillStyle = "#FF6666";
    ctx.font = "13px 'Microsoft YaHei', sans-serif";
    ctx.fillText(M.lockedTip, g.cx, g.y0 + g.h + 17);
    ctx.globalAlpha = 1;
  }
  ctx.textAlign = prevAlign;
  ctx.textBaseline = prevBaseline;
}

// 点击判定：命中返回 true（已消费本次点击）。未解锁点「炼狱」→ 弹提示，不切换
function handlePurgatoryMenuDown(x, y) {
  if (state !== STATE.START) return false;
  const g = purgatoryMenuGeom();
  if (!inRect(x, y, g.cx, g.cy, g.w, g.h)) return false;
  for (const it of g.items) {
    if (!inRect(x, y, it.cx, it.cy, it.w, it.h)) continue;
    if (it.id === "purg") {
      if (!purgatoryUnlocked()) { purgatoryLockedTipT = 2.2; return true; }
      // R120：只在「普通 → 炼狱」这一下触发特效，重复点已选中的炼狱不再触发
      if (!purgatoryOn) triggerPurgatorySwitchFx();
      purgatoryOn = true;
    } else {
      purgatoryOn = false;
      // R120b：切回普通 → 标题立刻改回「征戮」（不留保持时间）
      purgTitleHeld = false;
    }
    savePurgatory();
    return true;
  }
  return true; // 点在衬底空白（padding / gap）也算消费，避免穿透到下面的卡片
}
// 每帧推进滑块动画（线性趋近目标，slideTime 内走完一次全程）
function updatePurgatoryMenu(dt) {
  if (purgatoryLockedTipT > 0) purgatoryLockedTipT = Math.max(0, purgatoryLockedTipT - dt);
  // R120：切换特效计时（红闪淡出）
  if (purgFlashT > 0) purgFlashT = Math.max(0, purgFlashT - dt);
  const target = purgatoryTarget();
  if (purgatorySlideT === target) return;
  const step = dt / Math.max(0.01, CONFIG.purgatory.menu.slideTime);
  purgatorySlideT = target > purgatorySlideT
    ? Math.min(target, purgatorySlideT + step)
    : Math.max(target, purgatorySlideT - step);
}

/* ============================================================
 * R120：首页「普通 → 炼狱」切换特效
 *   ① 屏幕红闪一下（全屏红色叠层，flashTime 内线性淡出）
 *   ② 播放 coreCrystalSound.mp3
 *   ③ 首页标题从「征戮」变成「全新的旅途。」（红字），选中炼狱期间常驻；
 *      切回普通时立刻改回「征戮」（R120b：不留保持时间）
 * ============================================================ */
function triggerPurgatorySwitchFx() {
  const S = CONFIG.purgatory.switchFx;
  purgFlashT = S.flashTime;
  purgTitleHeld = true;
  playSfx(S.sfx, S.sfxVolume);
}
// 首页标题当前是否应该显示「全新的旅途。」变体（纯跟随开关状态）
function purgTitleVariantOn() {
  return purgTitleHeld;
}
function drawPurgTitleFlash() {
  if (purgFlashT <= 0) return;
  const S = CONFIG.purgatory.switchFx;
  const k = Math.max(0, purgFlashT / Math.max(0.01, S.flashTime)); // 1 → 0
  ctx.save();
  ctx.fillStyle = "rgba(255,14,44," + (S.flashAlpha * k).toFixed(3) + ")";
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

/* ============================================================
 * 炼狱氛围（R118）：选中「炼狱」后，首页与玩法子页的屏幕边缘泛红光 + 红色粒子外冒
 *   · 红光：径向渐变晕影（中心透明 → 边缘红），带轻微呼吸脉动
 *   · 粒子：沿四边随机冒出，向画面内侧飘一小段后淡出（加法混合，像余烬）
 * ============================================================ */
const purgEdgeParticles = [];
let purgEdgeSpawnAcc = 0;
function purgEdgeFxActive() {
  return purgatoryOn && (state === STATE.START || state === STATE.MODE_SELECT);
}
function spawnPurgEdgeParticle() {
  // 沿四边随机取点（略微出屏外），朝内侧偏上飘
  const side = Math.floor(Math.random() * 4);
  let x = 0, y = 0;
  if (side === 0) { x = rand(0, W); y = rand(-12, 10); }
  else if (side === 1) { x = rand(0, W); y = H - rand(-12, 10); }
  else if (side === 2) { x = rand(-12, 10); y = rand(0, H); }
  else { x = W - rand(-12, 10); y = rand(0, H); }
  // 朝画面中心偏一点，外加向上浮力
  const cx = W / 2, cy = H / 2;
  const dx = cx - x, dy = cy - y, dl = Math.hypot(dx, dy) || 1;
  const sp = rand(28, 74);
  purgEdgeParticles.push({
    x, y,
    vx: (dx / dl) * sp * rand(0.35, 0.9),
    vy: (dy / dl) * sp * rand(0.35, 0.9) - rand(10, 34),
    r: rand(1.4, 3.4),
    life: rand(1.1, 2.3), max: 1
  });
  const p = purgEdgeParticles[purgEdgeParticles.length - 1];
  p.max = p.life;
}
function updatePurgEdgeFx(dt) {
  const active = purgEdgeFxActive();
  if (active) {
    purgEdgeSpawnAcc += dt;
    const gap = 1 / Math.max(1, CONFIG.purgatory.edgeFx.spawnPerSec);
    while (purgEdgeSpawnAcc >= gap) {
      purgEdgeSpawnAcc -= gap;
      if (purgEdgeParticles.length < CONFIG.purgatory.edgeFx.maxParticles) spawnPurgEdgeParticle();
    }
  } else {
    purgEdgeSpawnAcc = 0;
  }
  for (let i = purgEdgeParticles.length - 1; i >= 0; i--) {
    const p = purgEdgeParticles[i];
    p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
    if (p.life <= 0) purgEdgeParticles.splice(i, 1);
  }
}
function drawPurgEdgeFx() {
  if (!purgEdgeFxActive()) return;
  const F = CONFIG.purgatory.edgeFx;
  const pulse = 0.5 + 0.5 * Math.sin(globalTime * F.pulseSpeed * TAU); // 0~1 呼吸
  const a = F.vignetteAlpha * (0.82 + 0.18 * pulse);
  // ① 边缘红光（径向渐变：中心完全透明，越靠边越红）
  const inner = Math.min(W, H) * F.innerRatio, outer = Math.max(W, H) * F.outerRatio;
  const g = ctx.createRadialGradient(W / 2, H / 2, inner, W / 2, H / 2, outer);
  g.addColorStop(0, "rgba(255,26,60,0)");
  g.addColorStop(0.55, "rgba(255,20,52," + (a * 0.35).toFixed(3) + ")");
  g.addColorStop(1, "rgba(255,10,45," + a.toFixed(3) + ")");
  ctx.save();
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // ② 红色粒子（加法混合 → 像发光的余烬）
  ctx.globalCompositeOperation = "lighter";
  for (const p of purgEdgeParticles) {
    const k = p.life / p.max;
    ctx.globalAlpha = 0.55 * k;
    ctx.fillStyle = "#FF3344";
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * (0.4 + 0.6 * k), 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 0.35 * k * k;
    ctx.fillStyle = "#FF8899";
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 1.9, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.restore();
}

/* ============================================================
 * 炼狱起始波输入框（R117）：非攻城玩法开局前的弹窗
 *   「你想从第几波开始？」—— 玩家输入 1 ~ (该玩法炼狱最高经过波数) 的整数；
 *   R136：输入不合规时「输入内容变红 + 确定按钮置灰不可点」，
 *         且只能靠点「确定」进战场（点卡片外 / 窗口外一律无效，不再自动按第 1 波开）。
 *   输入走 window keydown（该状态不在 handleStateKeys 的覆盖面内，单独拦截）。
 * ============================================================ */
function startWaveCardGeom() {
  const S = CONFIG.purgatory.startWave;
  return { cx: W / 2, cy: H / 2, w: S.cardW, h: S.cardH, r: S.cardR };
}
function startWaveInputGeom() {
  const S = CONFIG.purgatory.startWave, c = startWaveCardGeom();
  // R137：以「卡片顶部 + inputDy」定位，不再用卡片中心 ± 偏移（后者会随卡片高度漂移）
  return { cx: c.cx, cy: c.cy - c.h / 2 + S.inputDy + S.inputH / 2, w: S.inputW, h: S.inputH };
}
function startWaveOkGeom() {
  const S = CONFIG.purgatory.startWave, ig = startWaveInputGeom();
  // R137：按钮 = 输入框下沿 + inputOkGap → 二者永不重叠（之前按卡片底反算，叠了 8px）
  return { cx: ig.cx, cy: ig.cy + ig.h / 2 + S.inputOkGap + S.okH / 2, w: S.okW, h: S.okH, _ig: ig };
}
// 允许输入的最大波数 = 该玩法炼狱「达到过的最高波数」（纪录为空时只能从第 1 波开始）
// R148g 彩蛋：击败过终极 boss 暗魇 → 不再受纪录限制，1 ~ CONFIG.purgatory.eggAnmian.maxWave 任意跳
function startWaveMaxAllowed() {
  if (anmianDefeated()) return CONFIG.purgatory.eggAnmian.maxWave;
  return Math.max(1, startWaveMaxRecord);
}
// 输入是否合规：非空 + 是整数 + 落在 min ~ 上限之间（留空 / 0 / 超上限 / 前导 0 → 不合规）
function startWaveValid() {
  const raw = String(startWaveText).trim();
  if (raw === "") return false;
  if (!/^[0-9]+$/.test(raw)) return false;                 // 只认纯数字（避免 1e3 / 1.5 / -1 之类混进来）
  const n = Number(raw);
  return isFinite(n) && n >= CONFIG.purgatory.startWave.min && n <= startWaveMaxAllowed();
}

// 打开弹窗（记录开局参数，真正进战场在确认时）
function openStartWavePrompt(mode, bossId, style) {
  startWavePromptOn = true;
  startWavePromptFor = { mode, bossId, style };
  startWaveNextState = STATE.PLAYING;
  startWaveText = "";
  startWaveMsg = "";
  startWaveMsgTimer = 0;
  startWavePromptT = 0;
  startWaveMaxRecord = purgBestWave(style);
  state = STATE.START;   // 停留在首页（弹窗压在最上层）；确认后才切进战场
}
// 确认：只有输入合规才能真正开局（不合规 → 直接忽略，弹窗留着让玩家改）
function confirmStartWavePrompt() {
  if (!startWavePromptOn || !startWavePromptFor) return false;
  if (!startWaveValid()) return false;                  // R136：不合规不放过（不再「按第 1 波开」）
  const S = CONFIG.purgatory.startWave;
  const p = startWavePromptFor;
  purgatoryStartWave = clamp(Math.floor(Number(String(startWaveText).trim())), S.min, startWaveMaxAllowed());
  startWaveMsg = "";
  startWaveMsgTimer = 0;
  startWavePromptOn = false;
  startWavePromptFor = null;
  state = STATE.PLAYING;
  resetGame(p.mode, p.bossId, p.style);
  return true;
}
// 键盘输入：数字追加（最长 maxDigits 位）、退格删除、Enter 确认
function startWaveKeyInput(key) {
  const S = CONFIG.purgatory.startWave;
  if (key === "enter") { confirmStartWavePrompt(); return; }
  if (key === "backspace") { startWaveText = startWaveText.slice(0, -1); return; }
  if (key.length === 1 && key >= "0" && key <= "9") {
    if (startWaveText.length >= S.maxDigits) return;
    if (startWaveText === "" && key === "0") return; // 首位不接受 0
    startWaveText += key;
  }
}
// 提示倒计时（只在弹窗打开时刷新，避免确认后残留）
function updateStartWavePrompt(dt) {
  if (!startWavePromptOn) return;
  startWavePromptT += dt;
  if (startWaveMsgTimer > 0) startWaveMsgTimer = Math.max(0, startWaveMsgTimer - dt);
}
// 绘制弹窗（整屏压暗 + 居中卡片 + 输入框 + 确定按钮 + 提示）
function drawStartWavePrompt() {
  if (!startWavePromptOn) return;
  const S = CONFIG.purgatory.startWave, c = startWaveCardGeom(), ig = startWaveInputGeom(), ok = startWaveOkGeom();
  // 淡入
  const k = Math.min(1, startWavePromptT / 0.18);
  ctx.fillStyle = "rgba(0,0,0," + (0.72 * k).toFixed(3) + ")";
  ctx.fillRect(0, 0, W, H);
  // 卡片
  ctx.fillStyle = "rgba(24,24,28," + k.toFixed(3) + ")";
  ctx.strokeStyle = "rgba(200,200,200," + (0.55 * k).toFixed(3) + ")";
  ctx.lineWidth = 2;
  ctx.beginPath();
  uiRoundRectPath(ctx, c.cx - c.w / 2, c.cy - c.h / 2, c.w, c.h, c.r);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const cardTop = c.cy - c.h / 2;
  // 标题
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 24px 'Microsoft YaHei', sans-serif";
  ctx.fillText(S.title, c.cx, cardTop + S.titleDy);
  // 说明：当前纪录（顺带把可输入范围写在这里，不再在输入框里重复提示）
  // R148g 彩蛋：击败过暗魇 → 换成「1 ~ 99 任意波」的彩蛋提示
  const EG = CONFIG.purgatory.eggAnmian;
  ctx.fillStyle = "#9A9A9A";
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  ctx.fillText(anmianDefeated()
    ? EG.hint.replace("{max}", String(EG.maxWave))
    : (startWaveMaxRecord > 0
      ? "最高纪录：第 " + startWaveMaxRecord + " 波（可输入 1 ~ " + startWaveMaxAllowed() + "）"
      : S.hint), c.cx, cardTop + S.hintDy);
  // 输入框
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2;
  ctx.beginPath();
  uiRoundRectPath(ctx, ig.cx - ig.w / 2, ig.cy - ig.h / 2, ig.w, ig.h, 10);
  ctx.fill();
  ctx.stroke();
  // 输入内容 + 闪烁光标（R136：不合规时整段变红）
  const okValid = startWaveValid();
  const showCaret = Math.floor(globalTime * 2) % 2 === 0;
  ctx.fillStyle = (startWaveText !== "" && !okValid) ? "#FF4D4D" : "#FFFFFF";
  ctx.font = "bold 24px Consolas, 'Microsoft YaHei', monospace";
  const txt = startWaveText === "" ? "" : startWaveText;
  ctx.fillText(txt + (showCaret ? "|" : " "), ig.cx, ig.cy + 1);
  if (startWaveText === "") {
    ctx.fillStyle = "#666666";
    ctx.font = "16px 'Microsoft YaHei', sans-serif";
    ctx.fillText("1", ig.cx, ig.cy + 1);
  }
  // R137：不合规时只让「输入的数字」变红（原先还叠了一句「请输入 1 ~ N 之间的整数」，
  //       两行字正好压在输入框里互相重叠；范围已经写在上面那行纪录说明里了，不再重复）
  // 「确定」按钮：输入不合规 → 置灰禁用（点了没有任何反应）
  drawStartWaveOkButton(ok, okValid, inRect(mouse.x, mouse.y, ok.cx, ok.cy, ok.w, ok.h));
  ctx.textBaseline = "alphabetic";
}
// 「确定」按钮的两种形态：可用 = 走公共按钮（泛光 / 弹簧 / 悬停）；
// 禁用 = 灰底灰字静态矩形（不走 uiFx，避免看起来能点）
function drawStartWaveOkButton(ok, enabled, hovered) {
  if (enabled) { drawButton("确定", ok.cx, ok.cy, ok.w, ok.h, hovered); return; }
  const r = Math.min(CONFIG.fx.uiButtonRadius, ok.h / 2);
  ctx.save();
  ctx.fillStyle = "rgba(58,58,64,0.60)";
  ctx.strokeStyle = "rgba(150,150,160,0.45)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  uiRoundRectPath(ctx, ok.cx - ok.w / 2, ok.cy - ok.h / 2, ok.w, ok.h, r);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "rgba(200,200,210,0.55)";
  ctx.font = "18px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("确定", ok.cx, ok.cy);
  ctx.restore();
}
// 点击：只有「确定」按钮（且输入合规）才会进战场；卡片内 / 卡片外一律吞掉（R136）
function handleStartWavePromptDown(x, y) {
  if (!startWavePromptOn) return false;
  const ok = startWaveOkGeom();
  if (inRect(x, y, ok.cx, ok.cy, ok.w, ok.h)) { confirmStartWavePrompt(); return true; } // 不合规时 confirm 自己会拒绝
  return true;   // 其余位置（含卡片内、卡片外、窗口外）：吃掉，什么都不做
}

// 首页底部按钮行几何：「退出游戏」（左）与「游戏规则」（右）并排，
// 两按钮总宽 = 上方卡片宽（SELECT_LIST.cardW），中间留 heroGap 缝宽。
function heroRowGeom() {
  const S = CONFIG.startHero;
  const total = SELECT_LIST.cardW, gap = S.heroGap;
  const bw = (total - gap) / 2, cy = H - 116;
  const leftCx = W / 2 - total / 2 + bw / 2;      // 「退出游戏」中心
  const rightCx = W / 2 + total / 2 - bw / 2;     // 「游戏规则」中心
  return { bw, cy, exit: { cx: leftCx, cy, w: bw, h: S.ruleH }, rules: { cx: rightCx, cy, w: bw, h: S.ruleH } };
}
function rulesHeroGeom() { return heroRowGeom().rules; }
function exitHeroGeom() { return heroRowGeom().exit; }

// 「游戏规则」按钮：白色矩形，灰 ↔ 白 1s 周期闪烁
function drawRulesHeroButton() {
  const S = CONFIG.startHero, b = rulesHeroGeom();
  const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h);
  const k = 0.5 + 0.5 * Math.sin(globalTime * TAU / S.ruleFlashCycle); // 周期：灰 ↔ 白
  const v = Math.round(S.ruleFlashGray + (255 - S.ruleFlashGray) * k); // 灰端 ruleFlashGray → 白端 255
  const col = `rgb(${v}, ${v}, ${v})`;                                 // R=G=B → 纯灰阶，无彩度
  const fx = uiFxBack("hero:rules",
    (g, kk) => uiRoundRectPath(g, b.cx - b.w * kk / 2, b.cy - b.h * kk / 2, b.w * kk, b.h * kk,
      Math.min(S.ruleR, b.h * kk / 2)),
    b.cx, b.cy, b.w, b.h, { hex: "#FFFFFF", hovered, r: S.ruleR, scale: 0.02, pool: 0.26 });
  ctx.fillStyle = hovered ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.06)";
  ctx.strokeStyle = col;
  ctx.lineWidth = 2;
  fx.path(ctx);
  ctx.fill();
  ctx.stroke();
  uiFxFront(fx, b.cx, b.cy, "#FFFFFF");
  ctx.fillStyle = col;
  ctx.font = S.ruleTextSize + "px 'Microsoft YaHei', sans-serif";
  const prevAlignHero = ctx.textAlign;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("游戏规则", b.cx, b.cy);
  ctx.textAlign = prevAlignHero;
  ctx.textBaseline = "alphabetic";
}

// 「退出游戏」按钮：白框常亮（点击后关闭页面；浏览器不允许脚本关闭则退化为提示）
function drawExitHeroButton() {
  const S = CONFIG.startHero, b = exitHeroGeom();
  const hovered = inRect(mouse.x, mouse.y, b.cx, b.cy, b.w, b.h);
  const col = "#FFFFFF";
  const fx = uiFxBack("hero:exit",
    (g, kk) => uiRoundRectPath(g, b.cx - b.w * kk / 2, b.cy - b.h * kk / 2, b.w * kk, b.h * kk,
      Math.min(S.ruleR, b.h * kk / 2)),
    b.cx, b.cy, b.w, b.h, { hex: "#FFFFFF", hovered, r: S.ruleR, scale: 0.02, pool: 0.26 });
  ctx.fillStyle = hovered ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.06)";
  ctx.strokeStyle = col;
  ctx.lineWidth = 2;
  fx.path(ctx);
  ctx.fill();
  ctx.stroke();
  uiFxFront(fx, b.cx, b.cy, "#FFFFFF");
  ctx.fillStyle = col;
  ctx.font = S.ruleTextSize + "px 'Microsoft YaHei', sans-serif";
  const prevAlignExit = ctx.textAlign;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("退出游戏", b.cx, b.cy);
  ctx.textAlign = prevAlignExit;
  ctx.textBaseline = "alphabetic";
}

// 退出游戏：先并入本局成绩，再尝试关闭页面（浏览器不允许脚本关闭非脚本打开的页面时退化为提示）
function quitGame() {
  achCommitRun();
  try { window.close(); } catch (e) { /* 忽略 */ }
  setTimeout(() => { try { window.close(); } catch (e) { /* 忽略 */ } }, 60);
  if (!window.closed) {
    // 关不掉（常规浏览器限制：非脚本打开的标签页不可被关闭）→ 用覆盖层提示玩家自行关闭
    exitNoticeT = 3.5;
  }
}

// 「退出游戏」失败提示：整屏压暗 + 居中提示（3.5s 后自动消失）
function drawExitNotice() {
  if (exitNoticeT <= 0) return;
  const k = Math.min(1, exitNoticeT / 0.4); // 末段淡出
  ctx.fillStyle = "rgba(0,0,0," + (0.72 * k).toFixed(3) + ")";
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(255,255,255," + k.toFixed(3) + ")";
  ctx.font = "34px 'Microsoft YaHei', sans-serif";
  ctx.fillText("已结束游戏", W / 2, H / 2 - 24);
  ctx.fillStyle = "rgba(200,200,200," + k.toFixed(3) + ")";
  ctx.font = "18px 'Microsoft YaHei', sans-serif";
  ctx.fillText("浏览器不允许网页关闭自身，请手动关闭此标签页", W / 2, H / 2 + 26);
  ctx.textBaseline = "alphabetic";
}


// —— 玩法卡片外观（首页入口卡片与玩法子页共用同一套绘制，保证视觉一致）——
function drawModeCard(it, listClip, keyPrefix) {
  const hovered = inRect(mouse.x, mouse.y, it.cx, it.cy, it.w, it.h);
  // 已挑战过 = 金黄；未挑战 = 黑白（卡片为圆角矩形）
  const done = modeChallenged(it.id);
  const accent = done ? "#FFD700" : "#DCDCDC";
  const fx = uiFxBack(keyPrefix + it.id,
    (gg, k) => uiRoundRectPath(gg, it.cx - it.w * k / 2, it.cy - it.h * k / 2, it.w * k, it.h * k, SELECT_LIST.cardR),
    it.cx, it.cy, it.w, it.h, { hex: accent, hovered, clip: listClip, r: SELECT_LIST.cardR, scale: 0.015, pool: 0.30, poolR: 0.5 });
  ctx.fillStyle = done
    ? (hovered ? "rgba(255,215,0,0.14)" : "rgba(255,215,0,0.06)")
    : (hovered ? "rgba(255,255,255,0.13)" : "rgba(255,255,255,0.05)");
  ctx.strokeStyle = done ? (hovered ? "#FFD700" : "#C9A227") : (hovered ? "#F0F0F0" : "#8C8C8C");
  ctx.lineWidth = 1.5;
  fx.path(ctx);
  ctx.fill();
  ctx.stroke();
  uiFxFront(fx, it.cx, it.cy, accent);
  ctx.fillStyle = done ? "#FFD700" : "#E8E8E8";
  ctx.font = "bold 28px 'Microsoft YaHei', sans-serif";
  ctx.fillText(it.name, it.cx, it.cy - 26);
  ctx.fillStyle = done ? "#999999" : "#8A8A8A";
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  ctx.fillText(it.desc, it.cx, it.cy + 4);
  // 副信息行：玩法展示历史最高分
  ctx.fillStyle = done ? "#C9A227" : "#7E7E7E";
  ctx.font = "14px 'Microsoft YaHei', sans-serif";
  ctx.fillText(`历史最高分 ${highScores[it.id] || 0}`, it.cx, it.cy + 32);
}

// —— 首页卡片列表：只剩一张「选择玩法」入口卡片（4 个玩法收进子页）——
function drawHomeCards() {
  const g = selectListGeom();
  ctx.save();
  ctx.textAlign = "center"; // 卡片文字一律水平居中（不依赖外部遗留的对齐状态）
  ctx.beginPath();
  ctx.rect(g.x - 10, g.listTop, SELECT_LIST.cardW + 20, g.listH);
  ctx.clip();
  const listClip = { x: g.x - 10, y: g.listTop, w: SELECT_LIST.cardW + 20, h: g.listH };
  const it = homeModeEntryGeom();
  const hovered = inRect(mouse.x, mouse.y, it.cx, it.cy, it.w, it.h);
  // 入口卡片：是否有任意玩法已挑战过 → 决定金黄 / 黑白
  const done = survivalModes().some(m => modeChallenged(m.id));
  const accent = done ? "#FFD700" : "#DCDCDC";
  const fx = uiFxBack("homeModeEntry",
    (gg, k) => uiRoundRectPath(gg, it.cx - it.w * k / 2, it.cy - it.h * k / 2, it.w * k, it.h * k, SELECT_LIST.cardR),
    it.cx, it.cy, it.w, it.h, { hex: accent, hovered, clip: listClip, r: SELECT_LIST.cardR, scale: 0.015, pool: 0.30, poolR: 0.5 });
  ctx.fillStyle = done
    ? (hovered ? "rgba(255,215,0,0.14)" : "rgba(255,215,0,0.06)")
    : (hovered ? "rgba(255,255,255,0.13)" : "rgba(255,255,255,0.05)");
  ctx.strokeStyle = done ? (hovered ? "#FFD700" : "#C9A227") : (hovered ? "#F0F0F0" : "#8C8C8C");
  ctx.lineWidth = 1.5;
  fx.path(ctx);
  ctx.fill();
  ctx.stroke();
  uiFxFront(fx, it.cx, it.cy, accent);
  ctx.fillStyle = done ? "#FFD700" : "#E8E8E8";
  ctx.font = "bold 28px 'Microsoft YaHei', sans-serif";
  ctx.fillText(it.name, it.cx, it.cy - 26);
  ctx.fillStyle = done ? "#999999" : "#8A8A8A";
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  ctx.fillText(it.desc, it.cx, it.cy + 4);
  ctx.fillStyle = done ? "#C9A227" : "#7E7E7E";
  ctx.font = "14px 'Microsoft YaHei', sans-serif";
  ctx.fillText("历史最高总分 " + maxHighScore(), it.cx, it.cy + 32);
  ctx.restore();
}

// R120：首页标题 —— 普通状态是「征戮」，炼狱切换后变成红字「全新的旅途。」
// R148g 彩蛋：击败过终极 boss 暗魇 → 标题整块换成两行彩蛋文案（优先于炼狱红字变体）
function drawHomeTitle(topY) {
  if (anmianDefeated()) {
    const E = CONFIG.purgatory.eggAnmian;
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = E.color1;
    ctx.font = E.font1;
    ctx.fillText(E.title1, W / 2, topY + E.dy1);
    ctx.fillStyle = E.color2;
    ctx.font = E.font2;
    ctx.fillText(E.title2.replace("{max}", String(E.maxWave)), W / 2, topY + E.dy2);
    ctx.restore();
    return;
  }
  const S = CONFIG.purgatory.switchFx;
  if (!purgTitleVariantOn()) {
    drawSpacedText("征戮", W / 2, topY, "72px 'Microsoft YaHei', sans-serif", 12, "#FFFFFF");
    return;
  }
  ctx.save();
  if (S.titleGlow > 0) {
    ctx.shadowColor = S.titleColor;
    ctx.shadowBlur = S.titleGlow;
  }
  drawSpacedText(S.titleText, W / 2, topY, S.titleFont, S.titleSpacing, S.titleColor);
  ctx.restore();
}

function drawStartScreen() {
  const topY = homeTopY();
  drawHomeTitle(topY);
  ctx.font = "16px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillStyle = "#AAAAAA";
  ctx.textAlign = "center";
  ctx.fillText(`历史最高分：${maxHighScore()}`, W / 2, topY + 52);
  drawDifficultySlider();
  drawPurgatoryMenu();   // R117：难度条下方「普通 / 炼狱」开关
  drawHomeCards();
  drawExitHeroButton();  // 首页底部左侧「退出游戏」
  drawRulesHeroButton(); // 首页底部右侧「游戏规则」
  drawAchBadge();      // 右下角「成就」入口
  drawSaveBadge();     // 右下角「存档」入口
  drawSkinBadge();     // 右下角「皮肤」入口
  drawEquipBadge();    // 右下角「装备」入口
  drawControlsBadge(); // 右下角「设置」入口（从左到右：存档 / 设置 / 成就 / 装备 / 皮肤）
  drawWalletHome();    // 右上角货币（金点 / 晶标）
  drawPurgEdgeFx();    // R118：炼狱选中 → 屏幕边缘红光 + 红色粒子（画在最上层，只在边缘）
  drawPurgTitleFlash(); // R120：普通 → 炼狱切换瞬间的全屏红闪
}

// 可视区：顶部留标题 + 难度滑杆 + 炼狱开关菜单的空间，底部给「退出 / 规则」按钮留空间
function selectListGeom() {
  // R117：菜单插在滑杆与卡片列表之间，列表顶部随菜单下沿动态计算（+ listGap）
  // 底部按 heroRowGeom 反推：按钮上沿再让出 CONFIG.startHero.ruleGap，保证卡片永不压住按钮
  const mg = purgatoryMenuGeom();
  const listTop = mg.y0 + mg.h + CONFIG.purgatory.menu.listGap;
  const hb = heroRowGeom();
  const listBottom = hb.cy - CONFIG.startHero.ruleH / 2 - CONFIG.startHero.ruleGap;
  return { listTop, listBottom, listH: listBottom - listTop, x: W / 2 - SELECT_LIST.cardW / 2 };
}
function selectContentH(n) { return n * (SELECT_LIST.cardH + SELECT_LIST.gap) - SELECT_LIST.gap; }
function selectTopOffset(n) { // 内容不足一屏时在可视区内垂直居中
  const g = selectListGeom(), content = selectContentH(n);
  return content < g.listH ? (g.listH - content) / 2 : 0;
}
function selectCardTop(i, scroll, n) {
  const g = selectListGeom();
  return g.listTop + selectTopOffset(n) - scroll + i * (SELECT_LIST.cardH + SELECT_LIST.gap);
}

// —— 生存玩法选择页（经典玩法 / 道具玩法 / 攻城玩法）——
function survivalModes() {
  return [
    { id: "classic", name: "经典玩法", desc: "攒经验、升等级、三选一强化，经典的打怪生存" },
    { id: "item",    name: "道具玩法", desc: "场上拾取道具，消耗品存入背包按 1 / 2 / 3 使用" },
    { id: "siege",   name: "攻城玩法", desc: "层层深入，占领敌人堡垒，攻打核心水晶！！" },
    { id: "night",   name: "暗夜鬼行", desc: "你准备好度过极度危险的一夜了吗？" }
  ];
}

// 玩法卡片几何：始终是「4 个玩法」那一组（子页布局），
// 因为首页只有一张「选择玩法」入口卡片，而玩法卡片就是子页里的那 4 张。
// 首页点击时若落在某张玩法卡片的位置上，会自动穿透到子页再选中它（见 handleMenuClick）。
function modeSelectGeom() {
  const n = survivalModes().length;
  return survivalModes().map((m, i) => ({
    ...m, cx: W / 2, cy: modeSubCardTop(i, modeSelScroll.scroll, n) + SELECT_LIST.cardH / 2,
    w: SELECT_LIST.cardW, h: SELECT_LIST.cardH
  }));
}


/* ============================================================
 * 玩法选择子页（R117）：首页「选择玩法」卡片点进来后的 4 张玩法卡片
 *   顶部标题 + 副标题，中间是可滚动的玩法列表，底部是「返回」按钮。
 *   不复用首页的可视区（首页被难度条 / 炼狱菜单压缩过，子页空间更宽松）。
 * ============================================================ */
function modeListItems() { return survivalModes(); }
function modeSubListGeom() {
  const listTop = homeTopY() + 148, listBottom = H - 150;
  return { listTop, listBottom, listH: Math.max(1, listBottom - listTop), x: W / 2 - SELECT_LIST.cardW / 2 };
}
// 首页「选择玩法」入口卡片是否有自己独立的一行空间：
// 首页与子页用同一套纵向坐标，入口卡片吃掉列表中心 → 这里让入口卡片中心固定在首页列表中心，
// 而子页卡片从同一个 listTop 起排。二者必然重叠，因此**不做穿透**：
// 首页只认入口卡片，子页只认玩法卡片，靠 state 分流（避免歧义点击）。
function modeSubContentH(n) { return n * (SELECT_LIST.cardH + SELECT_LIST.gap) - SELECT_LIST.gap; }
function modeSubMaxScroll(n) { return Math.max(0, modeSubContentH(n) - modeSubListGeom().listH); }
function modeSubTopOffset(n) { const g = modeSubListGeom(), c = modeSubContentH(n); return c < g.listH ? (g.listH - c) / 2 : 0; }
function modeSubCardTop(i, scroll, n) {
  return modeSubListGeom().listTop + modeSubTopOffset(n) - scroll + i * (SELECT_LIST.cardH + SELECT_LIST.gap);
}
function modeSubSelectGeom() {
  const list = modeListItems(), n = list.length;
  return list.map((m, i) => ({
    ...m, cx: W / 2, cy: modeSubCardTop(i, modeSelScroll.scroll, n) + SELECT_LIST.cardH / 2,
    w: SELECT_LIST.cardW, h: SELECT_LIST.cardH
  }));
}
function modeSubScrollbarGeom(n, scroll) {
  const g = modeSubListGeom(), S = SELECT_LIST;
  const content = Math.max(modeSubContentH(n), g.listH);
  const thumbH = Math.max(34, g.listH * g.listH / content);
  const max = modeSubMaxScroll(n);
  const thumbY = g.listTop + (max > 0 ? (scroll / max) * (g.listH - thumbH) : 0);
  return { x: g.x + S.cardW + 20, w: S.scrollbarW, trackY: g.listTop, trackH: g.listH, thumbY, thumbH, max };
}
function modeSubScrollToY(y) {
  const sb = modeSubScrollbarGeom(survivalModes().length, modeSelScroll.scroll);
  const span = sb.trackH - sb.thumbH;
  if (span <= 0 || sb.max <= 0) { modeSelScroll.scroll = 0; return; }
  modeSelScroll.scroll = clamp((y - modeSelScroll.grabOffset - sb.trackY) / span, 0, 1) * sb.max;
}
function drawModeSubScrollbar() {
  const sb = modeSubScrollbarGeom(survivalModes().length, modeSelScroll.scroll);
  if (sb.max <= 0) return;
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.fillRect(sb.x, sb.trackY, sb.w, sb.trackH);
  ctx.fillStyle = modeSelScroll.drag ? "#FFE066" : "#C9A227";
  ctx.fillRect(sb.x, sb.thumbY, sb.w, sb.thumbH);
}
function drawModeSelectScreen() {
  const g = modeSubListGeom();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "34px 'Microsoft YaHei', sans-serif";
  ctx.fillText("选择玩法", W / 2, 58);
  ctx.fillStyle = "#9AA6B2";
  ctx.font = "16px 'Microsoft YaHei', sans-serif";
  ctx.fillText(purgatoryOn ? "炼狱模式下所有敌怪都会被大幅强化" : "挑一个玩法开始这一局", W / 2, 100);
  ctx.save();
  ctx.beginPath();
  ctx.rect(g.x - 10, g.listTop, SELECT_LIST.cardW + 20, g.listH);
  ctx.clip();
  const listClip = { x: g.x - 10, y: g.listTop, w: SELECT_LIST.cardW + 20, h: g.listH };
  for (const it of modeSubSelectGeom()) {
    const top = it.cy - it.h / 2;
    if (top + it.h < g.listTop - 2 || top > g.listBottom + 2) continue;
    drawModeCard(it, listClip, "subMode:");
  }
  ctx.restore();
  drawModeSubScrollbar();
  drawButton("返回", W / 2, H - 54, 160, 44, inRect(mouse.x, mouse.y, W / 2, H - 54, 160, 44));
  drawPurgEdgeFx(); // R118：炼狱选中 → 屏幕边缘红光 + 红色粒子
}
// 点中某个玩法卡片后的分流：有场景池 → 场景页；道具 / 暗夜 → 武器选择页；否则直接开局
function enterMode(id) {
  if (modeHasScenes(id)) {
    sceneSelectFor = id;
    sceneId = sceneOwnSceneId(id);   // R134：与开局同一份口径
    sceneSelScroll.scroll = 0;
    sceneSelScroll.drag = false;
    state = STATE.SCENE;
    return;
  }
  if (id === "item" || id === "night") { weaponSelectFor = id; state = STATE.WEAPON_SELECT; }
  else startRun("survival", "eye", id);
}
// 子页点击：滚动条 → 玩法卡片 → 返回
function handleModeSelectClick(x, y) {
  const nM = survivalModes().length;
  const sbM = modeSubScrollbarGeom(nM, modeSelScroll.scroll);
  if (sbM.max > 0 && inRect(x, y, sbM.x + sbM.w / 2, sbM.thumbY + sbM.thumbH / 2, sbM.w + 16, sbM.thumbH)) {
    modeSelScroll.drag = true;
    modeSelScroll.grabOffset = y - sbM.thumbY;
    return;
  }
  if (sbM.max > 0 && x >= sbM.x - 8 && x <= sbM.x + sbM.w + 8 && y >= sbM.trackY && y <= sbM.trackY + sbM.trackH) {
    modeSelScroll.drag = true;
    modeSelScroll.grabOffset = sbM.thumbH / 2;
    const span = sbM.trackH - sbM.thumbH;
    modeSelScroll.scroll = span <= 0 ? 0 : clamp((y - modeSelScroll.grabOffset - sbM.trackY) / span, 0, 1) * sbM.max;    return;
  }
  const gH = modeSubListGeom();
  for (const m of modeSubSelectGeom()) {
    if (m.cy + m.h / 2 < gH.listTop - 2 || m.cy - m.h / 2 > gH.listBottom + 2) continue;
    if (inRect(x, y, m.cx, m.cy, m.w, m.h)) { enterMode(m.id); return; }
  }
  if (inRect(x, y, W / 2, H - 54, 160, 44)) state = STATE.START;
}

/* ============================================================
 * 场景选择页（点玩法后进入）：显示各场景的名称 + 缩略图 + 说明
 *   · 攻城玩法没有场景池，直接开局
 *   · 未解锁的场景仍然可见（写明解锁条件），但点了没反应
 * ============================================================ */
const sceneSelScroll = { scroll: 0, drag: false, grabOffset: 0 };
function sceneListItems() { return scenesForMode(sceneSelectFor) || SCENES; }
function sceneListGeom() {
  const U = CONFIG.scene.ui;
  const listTop = homeTopY() + 148, listBottom = H - 150;
  return { listTop: listTop, listBottom: listBottom, listH: Math.max(1, listBottom - listTop), x: W / 2 - U.cardW / 2 };
}
function sceneContentH(n) { const U = CONFIG.scene.ui; return n * (U.cardH + U.gap) - U.gap; }
function sceneMaxScroll(n) { return Math.max(0, sceneContentH(n) - sceneListGeom().listH); }
function sceneTopOffset(n) { const g = sceneListGeom(), c = sceneContentH(n); return c < g.listH ? (g.listH - c) / 2 : 0; }
function sceneCardTop(i, n) { const U = CONFIG.scene.ui; return sceneListGeom().listTop + sceneTopOffset(n) - sceneSelScroll.scroll + i * (U.cardH + U.gap); }
function sceneSelectGeom() {
  const U = CONFIG.scene.ui, list = sceneListItems(), n = list.length;
  return list.map((s, i) => ({
    id: s.id, name: s.name, desc: s.desc,
    unlocked: sceneUnlocked(s.id, sceneSelectFor),
    needScore: CONFIG.scene[s.id] ? CONFIG.scene[s.id].unlockScore : 0,
    cx: W / 2, cy: sceneCardTop(i, n) + U.cardH / 2, w: U.cardW, h: U.cardH
  }));
}
function sceneScrollbarGeom() {
  const U = CONFIG.scene.ui, g = sceneListGeom(), n = sceneListItems().length;
  const content = Math.max(sceneContentH(n), g.listH);
  const thumbH = Math.max(34, g.listH * g.listH / content);
  const max = sceneMaxScroll(n);
  const thumbY = g.listTop + (max > 0 ? (sceneSelScroll.scroll / max) * (g.listH - thumbH) : 0);
  return { x: g.x + U.cardW + 20, w: U.scrollbarW, trackY: g.listTop, trackH: g.listH, thumbY: thumbY, thumbH: thumbH, max: max };
}
function drawSceneScrollbar() {
  const sb = sceneScrollbarGeom();
  if (sb.max <= 0) return;
  ctx.fillStyle = "rgba(255,255,255,0.10)";
  ctx.fillRect(sb.x, sb.trackY, sb.w, sb.trackH);
  ctx.fillStyle = sceneSelScroll.drag ? "#FFE066" : "#C9A227";
  ctx.fillRect(sb.x, sb.thumbY, sb.w, sb.thumbH);
}
function sceneScrollToY(y) {
  const sb = sceneScrollbarGeom();
  const span = sb.trackH - sb.thumbH;
  if (span <= 0 || sb.max <= 0) { sceneSelScroll.scroll = 0; return; }
  sceneSelScroll.scroll = clamp((y - sceneSelScroll.grabOffset - sb.trackY) / span, 0, 1) * sb.max;
}
// —— 场景缩略图（纯程序绘制，缩略图与实际战场同一套配色）——
function drawSceneThumb(id, x, y, w, h) {
  const U = CONFIG.scene.ui;
  ctx.save();
  uiRoundRectPath(ctx, x, y, w, h, U.thumbR);
  ctx.clip();
  if (id === "snow") {
    const S = CONFIG.scene.snow;
    ctx.fillStyle = S.bgColor; ctx.fillRect(x, y, w, h);
    const lakes = [[0.26, 0.36, 0.30], [0.74, 0.70, 0.26], [0.58, 0.24, 0.17]];
    for (const l of lakes) {
      const lx = x + l[0] * w, ly = y + l[1] * h, lr = l[2] * w;
      const g = ctx.createRadialGradient(lx, ly, lr * 0.15, lx, ly, lr);
      g.addColorStop(0, "rgba(150,200,240,0.55)");
      g.addColorStop(1, "rgba(46,92,138,0.78)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); ctx.fill();
      // 平行扫光（与战场一致：一条斜向亮带，无轮廓）
      ctx.save();
      ctx.beginPath(); ctx.arc(lx, ly, lr, 0, TAU); ctx.clip();
      const ux = Math.cos(S.sweepAngle), uy = Math.sin(S.sweepAngle), band = lr * S.sweepBand;
      const lg = ctx.createLinearGradient(lx - ux * band, ly - uy * band, lx + ux * band, ly + uy * band);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(0.5, "rgba(255,255,255," + S.sweepAlpha + ")");
      lg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = lg;
      ctx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
      ctx.restore();
    }
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    for (let i = 0; i < 24; i++) ctx.fillRect(x + ((i * 37) % 97) / 97 * (w - 3), y + ((i * 61) % 89) / 89 * (h - 3), 2, 2);
  } else if (id === "island") {
    const I = CONFIG.scene.island;
    ctx.fillStyle = I.bgColor; ctx.fillRect(x, y, w, h);
    // 出生岛 + 两座小岛（示意；岛心实色 → 岛缘色 → 透明，与战场同款平滑过渡）
    const edgeRgb = hexToRgb(I.islandEdge);
    const isles = [[0.50, 0.56, 0.36], [0.17, 0.25, 0.15], [0.83, 0.78, 0.12]];
    for (const it of isles) {
      const ix = x + it[0] * w, iy = y + it[1] * h, ir = it[2] * w;
      const g = ctx.createRadialGradient(ix, iy, 0, ix, iy, ir);
      g.addColorStop(0, I.islandColor);
      g.addColorStop(0.68, I.islandColor);
      g.addColorStop(0.86, I.islandEdge);
      g.addColorStop(1, "rgba(" + edgeRgb[0] + "," + edgeRgb[1] + "," + edgeRgb[2] + ",0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(ix, iy, ir, 0, TAU); ctx.fill();
    }
    // 海面覆盖层（半透明蓝，与战场一致：水在岛之上）
    ctx.globalAlpha = I.waterAlpha;
    ctx.fillStyle = I.waterColor;
    ctx.fillRect(x, y, w, h);
    ctx.globalAlpha = 1;
    // 水波：几道浅色横纹
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const wy = y + h * (0.16 + i * 0.23);
      ctx.beginPath();
      ctx.moveTo(x + 6, wy);
      ctx.lineTo(x + w - 6, wy);
      ctx.stroke();
    }
  } else if (id === "gong") {
    const G = CONFIG.scene.gong;
    ctx.fillStyle = G.voidColor; ctx.fillRect(x, y, w, h);
    const cw = w / 3.1, ch = h / 3.1, rw = cw * 0.62, rh = ch * 0.62;
    ctx.fillStyle = G.floorColor;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const cx = x + cw * (i + 0.5), cy = y + ch * (j + 0.5);
      ctx.fillRect(cx - rw / 2, cy - rh / 2, rw, rh);
      if (i < 2) ctx.fillRect(cx + rw / 2, cy - ch * 0.13, cw - rw, ch * 0.26);
      if (j < 2) ctx.fillRect(cx - cw * 0.13, cy + rh / 2, cw * 0.26, ch - rh);
    }
    ctx.strokeStyle = G.lineColor; ctx.lineWidth = 1.2;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const cx = x + cw * (i + 0.5), cy = y + ch * (j + 0.5);
      ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
    }
  } else {
    ctx.fillStyle = CONFIG.arena.bgColor; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.10)";
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(x + w * (0.12 + 0.16 * i), y + h * (i % 2 === 0 ? 0.30 : 0.70), 6 + (i % 3) * 3, 0, TAU);
      ctx.fill();
    }
  }
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 1.5;
  uiRoundRectPath(ctx, x, y, w, h, U.thumbR);
  ctx.stroke();
}
function drawSceneSelectScreen() {
  const U = CONFIG.scene.ui, g = sceneListGeom();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = U.titleSize + "px 'Microsoft YaHei', sans-serif";
  ctx.fillText("选择场景", W / 2, 58);
  const mode = survivalModes().find(m => m.id === sceneSelectFor);
  ctx.fillStyle = "#9AA6B2";
  ctx.font = "16px 'Microsoft YaHei', sans-serif";
  ctx.fillText((mode ? mode.name : "") + " · 为该玩法挑一个战场", W / 2, 100);
  ctx.save();
  ctx.beginPath();
  ctx.rect(g.x - 10, g.listTop, U.cardW + 20, g.listH);
  ctx.clip();
  const listClip = { x: g.x - 10, y: g.listTop, w: U.cardW + 20, h: g.listH };
  for (const it of sceneSelectGeom()) {
    const top = it.cy - it.h / 2;
    if (top + it.h < g.listTop - 2 || top > g.listBottom + 2) continue;
    const on = it.id === sceneId;
    const hovered = inRect(mouse.x, mouse.y, it.cx, it.cy, it.w, it.h);
    const accent = it.unlocked ? (on ? "#FFD700" : "#DCDCDC") : "#6A6A6A";
    const fx = uiFxBack("scene:" + it.id,
      (gg, k) => uiRoundRectPath(gg, it.cx - it.w * k / 2, it.cy - it.h * k / 2, it.w * k, it.h * k, U.cardR),
      it.cx, it.cy, it.w, it.h, { hex: accent, hovered: it.unlocked && hovered, clip: listClip, r: U.cardR, scale: 0.015, pool: 0.30, poolR: 0.5 });
    ctx.fillStyle = it.unlocked
      ? (on ? "rgba(255,215,0,0.12)" : (hovered ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.05)"))
      : "rgba(255,255,255,0.03)";
    ctx.strokeStyle = it.unlocked ? (on ? "#FFD700" : (hovered ? "#F0F0F0" : "#8C8C8C")) : "#5A5A5A";
    ctx.lineWidth = 1.5;
    fx.path(ctx);
    ctx.fill();
    ctx.stroke();
    uiFxFront(fx, it.cx, it.cy, accent);
    // 缩略图（未解锁不显示预览图）
    const tx = it.cx - it.w / 2 + U.thumbPad, ty = it.cy - U.thumbH / 2;
    if (it.unlocked) drawSceneThumb(it.id, tx, ty, U.thumbW, U.thumbH);
    // 名称 / 说明 / 状态（右半边）
    const textX = tx + U.thumbW + 24;
    ctx.textAlign = "left";
    ctx.fillStyle = it.unlocked ? (on ? "#FFD700" : "#E8E8E8") : "#8A8A8A";
    ctx.font = "bold " + U.nameSize + "px 'Microsoft YaHei', sans-serif";
    ctx.fillText(it.name, textX, it.cy - 30);
    ctx.fillStyle = it.unlocked ? "#8A8A8A" : "#666666";
    ctx.font = U.descSize + "px 'Microsoft YaHei', sans-serif";
    const lines = wrapText(it.desc, it.w - U.thumbW - 78).slice(0, 2);
    for (let k = 0; k < lines.length; k++) ctx.fillText(lines[k], textX, it.cy - 2 + k * 20);
    if (!it.unlocked) {
      ctx.fillStyle = "#FF9A6B";
      ctx.font = U.lockSize + "px 'Microsoft YaHei', sans-serif";
      ctx.fillText("🔒 该玩法最高分 ≥ " + it.needScore + " 解锁（当前 " + (highScores[sceneSelectFor] || 0) + "）", textX, it.cy + 44);
    } else if (on) {
      ctx.fillStyle = "#FFD700";
      ctx.font = U.lockSize + "px 'Microsoft YaHei', sans-serif";
      ctx.fillText("当前使用中", textX, it.cy + 44);
    }
    ctx.textAlign = "center";
  }
  ctx.restore();
  drawSceneScrollbar();
  drawButton("返回", W / 2, H - 54, 160, 44, inRect(mouse.x, mouse.y, W / 2, H - 54, 160, 44));
}

/* ============================================================
 * 道具玩法开局武器选择（1/2/3 键被消耗品占用，武器只能开局前定）
 * 只列出「装备栏里的武器」（未装备的武器不出现）
 * ============================================================ */
function weaponSelectGeom() {
  const ids = equippedWeapons();
  const gap = 118;
  const top = H / 2 - (ids.length - 1) * gap / 2 - 6;
  return ids.map((id, i) => {
    // 卡片描述沿用「装备」页的武器描述（单一来源：WEAPONS[].desc，避免两处文案脱节 / 漏改）
    const def = WEAPONS.find(w => w.id === id);
    return {
      i, id, name: CONFIG.weapons[id].name, desc: def ? def.desc : "",
      cx: W / 2, cy: top + i * gap, w: 560, h: 96
    };
  });
}
function drawWeaponSelectScreen() {
  const cx = W / 2;
  const list = weaponSelectGeom();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#7FE7FF";
  ctx.font = "40px 'Microsoft YaHei', sans-serif";
  ctx.fillText("选择你的武器", cx, list[0].cy - 130);
  ctx.fillStyle = "#AAAAAA";
  ctx.font = "15px 'Microsoft YaHei', sans-serif";
  ctx.fillText("仅可选择已装备的武器（在首页-装备中调整）", cx, list[0].cy - 94);
  ctx.fillStyle = "#666666";
  ctx.font = "14px 'Microsoft YaHei', sans-serif";
  ctx.fillText("道具玩法中 1 / 2 / 3 键用于使用消耗品，武器开局后不可更换", cx, list[0].cy - 66);
  for (const wcard of list) {
    const hovered = inRect(mouse.x, mouse.y, wcard.cx, wcard.cy, wcard.w, wcard.h);
    // 新特效层（泛光 / 光池 / 流光 / 涟漪）：圆角卡片
    const wselR = Math.min(CONFIG.fx.uiCardRadius, wcard.h / 2);
    const fx = uiFxBack("wsel:" + wcard.i,
      (gg, k) => uiRoundRectPath(gg, wcard.cx - wcard.w * k / 2, wcard.cy - wcard.h * k / 2, wcard.w * k, wcard.h * k, wselR * k),
      wcard.cx, wcard.cy, wcard.w, wcard.h, { hex: "#7FE7FF", hovered, r: wselR, scale: 0.02, pool: 0.30, poolR: 0.5 });
    ctx.fillStyle = hovered ? "rgba(127,231,255,0.12)" : "rgba(255,255,255,0.06)";
    ctx.strokeStyle = hovered ? "#7FE7FF" : "#777777";
    ctx.lineWidth = 1.5;
    fx.path(ctx);
    ctx.fill();
    ctx.stroke();
    uiFxFront(fx, wcard.cx, wcard.cy, "#7FE7FF");
    ctx.fillStyle = "#7FE7FF";
    ctx.font = "22px Consolas, 'Courier New', monospace";
    ctx.textAlign = "left";
    ctx.fillText(`[${wcard.i + 1}]`, wcard.cx - wcard.w / 2 + 26, wcard.cy);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 28px 'Microsoft YaHei', sans-serif";
    ctx.fillText(wcard.name, wcard.cx - wcard.w / 2 + 90, wcard.cy - 18);
    ctx.fillStyle = "#999999";
    ctx.font = "15px 'Microsoft YaHei', sans-serif";
    ctx.fillText(wcard.desc, wcard.cx - wcard.w / 2 + 90, wcard.cy + 16);
  }
  ctx.textAlign = "center";
  const by = H - 70;
  drawButton("返回", cx, by, 160, 44, inRect(mouse.x, mouse.y, cx, by, 160, 44));
  ctx.fillStyle = "#555555";
  ctx.font = "13px 'Microsoft YaHei', sans-serif";
  ctx.textBaseline = "alphabetic";
  ctx.fillText("点击上方「返回」回到首页", cx, by + 44);
}

// 暂停覆盖层：半透明遮罩 + 提示文字 + 「继续」/「退出」两个按钮
// （暂停 / 继续均走界面按钮，不再绑定按键；退出也不用 Esc —— Esc 会与浏览器退出全屏冲突）
function pauseContinueGeom() { return { cx: W / 2, cy: H / 2 + 60, w: 160, h: 44 }; }
function pauseExitGeom() { return { cx: W / 2, cy: H / 2 + 120, w: 160, h: 44 }; }
function drawPauseOverlay() {
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "48px 'Microsoft YaHei', sans-serif";
  ctx.fillText("已暂停", W / 2, H / 2 - 30);
  // 「继续」按钮：回到战场（替代原来的按暂停键恢复）
  const c = pauseContinueGeom();
  drawButton("继续", c.cx, c.cy, c.w, c.h, inRect(mouse.x, mouse.y, c.cx, c.cy, c.w, c.h));
  // 「退出」按钮：中途退出（先把本局成绩并入成就数据，避免丢进度）
  const e = pauseExitGeom();
  drawButton("退出", e.cx, e.cy, e.w, e.h, inRect(mouse.x, mouse.y, e.cx, e.cy, e.w, e.h));
}

// —— 战场右下角「暂停」按钮（仅游戏进行中显示；点击进入暂停界面）——
function pauseBtnGeom() { return { cx: W - 62, cy: H - 46, w: 104, h: 40 }; }

// —— 视野缩放滑杆（「暂停」按钮左侧，同一行）——
function zoomSliderGeom() {
  const V = CONFIG.view;
  const right = pauseBtnGeom().cx - pauseBtnGeom().w / 2 - V.gapToPause; // 「暂停」按钮左缘再留缝
  return { left: right - V.trackW, right: right, y: H - 46 };
}
function setZoomFromX(x) {
  const V = CONFIG.view, g = zoomSliderGeom();
  const t = clamp((x - g.left) / (g.right - g.left), 0, 1);
  viewZoom = Math.round((V.min + t * (V.max - V.min)) / V.step) * V.step; // 量化到步长
  viewZoom = clamp(viewZoom, V.min, V.max);
}
function zoomStep(dir) {
  // dir = +1 放大视野（看到更少、更近）/ -1 拉远视野（看到更多、更远），与滑杆方向一致（右 = 放大）
  const V = CONFIG.view;
  viewZoom = clamp(Math.round((viewZoom + dir * V.step) / V.step) * V.step, V.min, V.max);
}
function drawZoomSlider() {
  const V = CONFIG.view, g = zoomSliderGeom();
  const prevAlign = ctx.textAlign;
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(g.left, g.y);
  ctx.lineTo(g.right, g.y);
  ctx.stroke();
  ctx.lineCap = "butt";
  // 左右端提示小字：左端倍率最低 = 拉远（看到更多）「远」；右端倍率最高 = 放大（看到更少）「近」
  ctx.fillStyle = "#999999";
  ctx.font = "12px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("远", g.left - 8, g.y + 4);
  ctx.textAlign = "left";
  ctx.fillText("近", g.right + 8, g.y + 4);
  // 旋钮 + 当前倍率（悬停 / 拖动时高亮）
  const kt = (viewZoom - V.min) / (V.max - V.min);
  const kx = g.left + (g.right - g.left) * kt;
  const hovered = inRect(mouse.x, mouse.y, (g.left + g.right) / 2, g.y, g.right - g.left + 24, 28);
  ctx.fillStyle = (zoomSliderDrag || hovered) ? "#FFFFFF" : "#BBBBBB";
  ctx.beginPath();
  ctx.arc(kx, g.y, 8, 0, TAU);
  ctx.fill();
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.arc(kx, g.y, 3, 0, TAU);
  ctx.fill();
  // 倍率数字画在旋钮上方
  ctx.fillStyle = (zoomSliderDrag || hovered) ? "#FFFFFF" : "#888888";
  ctx.font = "12px Consolas, 'Microsoft YaHei', monospace";
  ctx.textAlign = "center";
  ctx.fillText(viewZoom.toFixed(2) + "x", kx, g.y - 16);
  ctx.textAlign = prevAlign;
}
// 按下时命中滑杆则开始拖动（返回 true 表示已消费该点击；仅战场 / 暂停界面生效）
function handleZoomSliderDown(x, y) {
  if (state !== STATE.PLAYING && state !== STATE.PAUSED) return false;
  const g = zoomSliderGeom();
  if (Math.abs(y - g.y) <= 18 && x >= g.left - 20 && x <= g.right + 20) {
    zoomSliderDrag = true;
    setZoomFromX(x);
    return true;
  }
  return false;
}

function drawPauseButton() {
  const g = pauseBtnGeom();
  const hovered = inRect(mouse.x, mouse.y, g.cx, g.cy, g.w, g.h);
  const r = Math.min(10, g.h / 2);
  const fx = uiFxBack("btn|pausebtn",
    (gg, k) => uiRoundRectPath(gg, g.cx - g.w * k / 2, g.cy - g.h * k / 2, g.w * k, g.h * k, r * k),
    g.cx, g.cy, g.w, g.h, { hex: "#FFFFFF", hovered, r, scale: 0.05 });
  ctx.fillStyle = hovered ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.07)";
  ctx.strokeStyle = hovered ? "#FFFFFF" : "rgba(255,255,255,0.55)";
  ctx.lineWidth = 1.5;
  fx.path(ctx); ctx.fill(); ctx.stroke();
  uiFxFront(fx, g.cx, g.cy, "#FFFFFF");
  ctx.fillStyle = hovered ? "#FFFFFF" : "#DDDDDD";
  ctx.font = "bold 17px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("暂停", g.cx, g.cy);
}

// 存活达标的死亡标题：从「基础标题 + 额外标题池」里随机抽一条（每次进结算界面只抽一次，
// 由 gameOverTitle 缓存 —— 否则绘制每帧都在变，字会闪）
let gameOverTitle = "";
function rollGameOverTitle() {
  const G = CONFIG.gameOver;
  const pool = [G.fallen].concat(G.extraFallen || []);
  gameOverTitle = pool[Math.floor(Math.random() * pool.length)] || G.fallen;
}
function deathTitle() {
  if (!gameOverTitle) gameOverTitle = CONFIG.gameOver.fallen; // 兜底（理论上进结算前已抽好）
  return gameOverTitle;
}

/* ============================================================
 * 结算页奖励（R115）：按玩法计算本局金点奖励
 *  经典/道具：(最终波数 - 2) * 10 * 难度，最低 0
 *  攻城：难度 * 敌区参数（一级/二级/三级 = 100/200/300，否则 0）
 *  暗夜鬼行：(最终波数 - 1) * 15 * 难度，最低 0
 * ============================================================ */
function calcSettleGold() {
  const R = CONFIG.settleReward;
  if (gameMode !== "survival") return 0; // 仅生存模式（经典/道具/攻城/暗夜）发放
  const diff = Math.max(0, difficulty || 1);
  if (playStyle === "siege") {
    // zones: 0 安全区 / 1 过渡区 / 2 一级敌区 / 3 二级敌区 / 4 三级敌区
    const zi = siegeDeepestZone - 2;
    const base = zi >= 0 && zi < R.siegeZoneGold.length ? R.siegeZoneGold[zi] : 0;
    return Math.round(base * diff);
  }
  if (playStyle !== "classic" && playStyle !== "item" && playStyle !== "night") return 0;
  const night = playStyle === "night";
  const per = night ? R.nightPerWave : R.classicPerWave;
  const baseWave = night ? R.nightBaseWave : R.classicBaseWave;
  // R117：炼狱按「经过的波数」（最终波 - 起始波）折算；普通模式起始波恒为 1 → 与原公式等价。
  // 经过波数 = wave - startWave；起始波 1 时恰好等于 wave - 1，所以要补回 +1 才对得上原口径。
  const passed = purgatoryRun ? Math.max(0, wave - purgatoryStartWave) : Math.max(0, wave - 1);
  return Math.max(0, Math.round((passed + 1 - baseWave) * per * diff));
}
// R117：炼狱结算额外红晶标（非攻城撑过 5 波 / 攻城抵达一级敌区）
function calcSettlePurgCrystal() {
  const P = CONFIG.purgatory.settleCrystal;
  if (!purgatoryRun || gameMode !== "survival") return 0;
  if (playStyle === "siege") return siegeDeepestZone >= P.siegeZoneIdx ? 1 : 0;
  return purgatoryWavesPassed >= P.normalWaves ? 1 : 0;
}
// 奖励行几何（更新/绘制共用：滚动到位的金粒子也从这里取爆点）
function settleRewardLayout() {
  const R = CONFIG.settleReward;
  const cy = H / 2 + 132;
  const iconR = 11;
  ctx.font = "bold " + R.fontSize + "px 'Microsoft YaHei', sans-serif";
  const label = "额外金点奖励 +" + settleGoldShown;
  const tw = ctx.measureText(label).width;
  const totalW = tw + iconR * 2 + 4;
  const x = W / 2 - totalW / 2;
  return { cy, iconR, label, tw, x, iconX: x + tw + 4 + iconR };
}
// 结算页奖励：数字从 0 滚动到 x（ease-out），滚到位爆出一堆金粒子
function updateSettleReward(dt) {
  const R = CONFIG.settleReward;
  if (!settleGoldDone) {
    settleGoldT += dt;
    const k = Math.min(1, settleGoldT / R.countTime);
    settleGoldShown = Math.round(settleGold * (1 - Math.pow(1 - k, 3)));
    if (k >= 1) {
      settleGoldDone = true;
      settleGoldShown = settleGold;
      // 从数字/图标位置爆金粒子
      const L = settleRewardLayout();
      for (let i = 0; i < R.sparkCount; i++) settleSparks.push(new SettleSpark(L.iconX, L.cy));
    }
  }
  for (let i = settleSparks.length - 1; i >= 0; i--) {
    const s = settleSparks[i];
    s.update(dt);
    if (s.dead) settleSparks.splice(i, 1);
  }
}
// 金粒子（屏幕坐标）：初速随机方向，轻微下坠 + 水平阻尼，渐隐消失
class SettleSpark {
  constructor(x, y) {
    const R = CONFIG.settleReward;
    const a = Math.random() * Math.PI * 2;
    const sp = R.sparkSpeed * (0.35 + Math.random() * 0.65);
    this.x = x + (Math.random() - 0.5) * 60;
    this.y = y + (Math.random() - 0.5) * 14;
    this.vx = Math.cos(a) * sp;
    this.vy = Math.sin(a) * sp * 0.6 - 40;
    this.r = 1.6 + Math.random() * 1.8;
    this.life = R.sparkLife * (0.7 + Math.random() * 0.45);
    this.t = 0;
    this.dead = false;
  }
  update(dt) {
    const R = CONFIG.settleReward;
    this.t += dt;
    if (this.t >= this.life) { this.dead = true; return; }
    this.vy += R.sparkGravity * dt;
    this.vx *= Math.pow(R.sparkDamping, dt);
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }
  draw() {
    const k = 1 - this.t / this.life;
    ctx.globalAlpha = Math.max(0, k);
    ctx.fillStyle = k > 0.5 ? "#FFF3B0" : "#FFC93C";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}
// 结算页奖励行：「额外金点奖励 +x [金点图标]」（金黄色，图标在数字后）
function drawSettleReward() {
  const R = CONFIG.settleReward;
  const L = settleRewardLayout();
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.strokeStyle = "rgba(0,0,0,0.55)";
  ctx.lineWidth = 4;
  ctx.strokeText(L.label, L.x, L.cy);
  ctx.fillStyle = R.color;
  ctx.fillText(L.label, L.x, L.cy);
  drawCurrencyIcon("gold", "", L.iconX, L.cy, L.iconR);
  // R117：炼狱结算额外红晶标（跟在金点奖励右侧）
  if (settlePurgCrystal > 0) {
    const ct = " +" + settlePurgCrystal;
    const cx = L.iconX + L.iconR + 14;
    ctx.strokeText(ct, cx, L.cy);
    ctx.fillStyle = "#FF6B6B";
    ctx.fillText(ct, cx, L.cy);
    const cw = ctx.measureText(ct).width;
    drawCurrencyIcon("crystal", CONFIG.purgatory.settleCrystal.rarity, cx + cw + 4 + L.iconR, L.cy, L.iconR);
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  for (const s of settleSparks) s.draw();
}

function drawGameOverScreen() {
  // 死亡标题：被暗影漩涡吸死 → 专属红字；否则按存活时长分档
  const G = CONFIG.gameOver;
  if (deathByVortex) drawSpacedText(G.devoured, W / 2, H / 2 - 100, "72px 'Microsoft YaHei', sans-serif", 12, G.devouredColor);
  else if (playTime < G.surviveThreshold) drawSpacedText(G.dieSoon, W / 2, H / 2 - 100, "72px 'Microsoft YaHei', sans-serif", 12, "#FFFFFF");
  else drawSpacedText(deathTitle(), W / 2, H / 2 - 100, "72px 'Microsoft YaHei', sans-serif", 12, "#FFFFFF");
  ctx.font = "22px Consolas, 'Microsoft YaHei', monospace";
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  if (playStyle === "siege") ctx.fillText(`抵达 ${CONFIG.siege.zones[siegeDeepestZone].name}`, W / 2, H / 2 - 10);
  else ctx.fillText(`波次 ${wave}`, W / 2, H / 2 - 10);
  ctx.fillText(`击杀 ${kills}`, W / 2, H / 2 + 26);
  ctx.fillText(`存活 ${Math.floor(playTime)} 秒`, W / 2, H / 2 + 62);
  // 历史最高分（破纪录时特别标注）
  ctx.fillStyle = "#AAAAAA";
  ctx.fillText(`最高分 ${highScore}${currentScore() >= highScore && currentScore() > 0 ? "（新纪录！）" : ""}`, W / 2, H / 2 + 98);
  ctx.fillStyle = "#FFFFFF";
  // 额外金点奖励（R115）：金黄色数字滚动 + 金点图标 + 金粒子
  drawSettleReward();
  // 按钮/提示等数字跳完再显示（0 奖励入账时已直接标记完成，不用等）
  if (settleGoldDone) {
    // 闪烁提示
    ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(globalTime * 2.5));
    ctx.font = "20px 'Microsoft YaHei', sans-serif";
    ctx.fillText("按 R 重新开始", W / 2, H / 2 + 164);
    ctx.globalAlpha = 1;
    // 「重来」/「退出」按钮（上下排列；R 键仍作快捷键保留）
    const r = overRestartGeom();
    drawButton("重来", r.cx, r.cy, r.w, r.h, inRect(mouse.x, mouse.y, r.cx, r.cy, r.w, r.h));
    const e = overExitGeom();
    drawButton("退出", e.cx, e.cy, e.w, e.h, inRect(mouse.x, mouse.y, e.cx, e.cy, e.w, e.h));
  }
}
// 结算界面「重来」/「退出」按钮几何（上下排列）
function overRestartGeom() { return { cx: W / 2, cy: H / 2 + 202, w: 160, h: 44 }; }function overExitGeom() { return { cx: W / 2, cy: H / 2 + 262, w: 160, h: 44 }; }
// 结算界面「重来」：以当前模式与玩法重新开始（与按 R 键等价）
function overRestart() {
  // 测试场 / 训练场：原地重开（靶子与测试场标记都要保留）
  // —— 否则会掉进 startRun 的经典玩法，测试场直接没了
  if (testRangeOn) { startTestRange(); return; }
  if (trainingMode) { startTraining(); return; }
  // 挑战模式：战死重来直接重开同一 Boss（挂件在装备页配置，无需再选增益）
  if (gameMode === "boss") startBossBattle(bossType);
  else startRun("survival", "eye", playStyle);
}

// —— Buff / buff列表：玩家当前身上的状态（顺序 = CONFIG.buffs 中的定义顺序）——
function activeBuffs() {
  const B = CONFIG.buffs;
  const list = [];
  if (ironSkinTimer > 0) list.push({ name: B.ironSkin.name, color: B.ironSkin.color, time: ironSkinTimer });
  if (rampageTimer > 0) list.push({ name: B.rampage.name, color: B.rampage.color, time: rampageTimer });
  if (magnetTimer > 0) list.push({ name: B.magnet.name, color: B.magnet.color, time: magnetTimer });
  if (torchTimer > 0) list.push({ name: B.torch.name, color: B.torch.color, time: torchTimer }); // 手电筒（暗夜鬼行）
  if (poisonTimer > 0) list.push({ name: B.poison.name, color: B.poison.color, time: poisonTimer });
  if (chillTimer > 0) list.push({ name: B.chill.name, color: B.chill.color, time: chillTimer });
  if (chargedTimer > 0) list.push({ name: B.charged.name, color: B.charged.color, time: chargedTimer });
  if (burnTimer > 0) list.push({ name: B.burn.name, color: B.burn.color, time: burnTimer });
  if (player.phantomCd > 0) list.push({ name: B.phantomCd.name, color: B.phantomCd.color, time: player.phantomCd }); // 幻影护符瞬移冷却
  if (mermanTimer > 0) list.push({ name: B.merman.name, color: B.merman.color, time: mermanTimer }); // 鱼人（潜水装置，海岛）
  return list;
}

// 依次绘制在玩家下方 50px 处（小字，格式「名称 - 剩余时间秒」，时间精确到一位小数）
function drawPlayerBuffs() {
  const B = CONFIG.buffs;
  const list = activeBuffs();
  if (list.length === 0) return;
  ctx.save();
  ctx.font = B.fontSize + "px 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  let y = player.y + B.listOffsetY;
  for (const b of list) {
    const text = b.name + " - " + b.time.toFixed(1) + B.timeUnit;
    ctx.lineWidth = 3;                    // 深色描边：保证在任何战场背景上都可读
    ctx.strokeStyle = "rgba(0,0,0,0.8)";
    ctx.strokeText(text, player.x, y);
    ctx.fillStyle = b.color;
    ctx.fillText(text, player.x, y);
    y += B.lineHeight;
  }
  ctx.restore();
}

// —— 暗夜鬼行：黑暗遮罩 ——
// 离屏 canvas 铺满黑暗，再用 destination-out 挖出亮区：
//   1) 玩家周围径向渐变圆（visRadius 内清晰可见 → 边缘平滑过渡到黑暗）
//   2) 手电筒开启时：朝鼠标方向的锥形（45° 夹角，边界同样平滑过渡；三层递减 alpha 扇形近似角向渐变）
// 画完遮罩后在其上叠「夜视层」：黑暗中也可见的元素（幻灵红眼拖尾 / 漩涡红眼）
let nightMaskCanvas = null;
function drawNightDarkness(sx, sy) {
  const pad = 64; // 外扩余量：屏幕震动时遮罩仍完全盖住视口
  // 遮罩要盖住「可视世界区」：按视野缩放换算（拉远时可视范围更大）
  const c = camCenter(), halfW = (W / 2) / viewZoom, halfH = (H / 2) / viewZoom;
  const vx = c.x - halfW - sx - pad, vy = c.y - halfH - sy - pad;
  const vw = Math.ceil(W / viewZoom + pad * 2), vh = Math.ceil(H / viewZoom + pad * 2);
  if (!nightMaskCanvas) nightMaskCanvas = document.createElement("canvas");
  if (nightMaskCanvas.width !== vw) nightMaskCanvas.width = vw;
  if (nightMaskCanvas.height !== vh) nightMaskCanvas.height = vh;
  const g = nightMaskCanvas.getContext("2d");
  g.globalCompositeOperation = "source-over";
  g.clearRect(0, 0, vw, vh);
  g.fillStyle = "rgba(0,0,0,0.94)"; // 近全黑：黑暗中保留一丝轮廓
  g.fillRect(0, 0, vw, vh);
  // 挖亮 1：玩家周围圆形可见区（150px 内可见 → 平滑过渡）
  g.globalCompositeOperation = "destination-out";
  const px = player.x - vx, py = player.y - vy;
  // 「至尊化险核心」：暗夜可见度翻倍（圆形可见区与手电筒射程同时放大）
  const visMult = player.mods.nightVisMult || 1;
  const R = CONFIG.night.visRadius * visMult;
  let grad = g.createRadialGradient(px, py, 0, px, py, R);
  grad.addColorStop(0, "rgba(0,0,0,1)");
  grad.addColorStop(0.72, "rgba(0,0,0,1)");
  grad.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grad;
  g.beginPath();
  g.arc(px, py, R, 0, TAU);
  g.fill();
  // 挖亮 2：手电筒锥形（朝鼠标方向，45° 夹角，边界 5° 平滑）
  if (torchTimer > 0) {
    const T = CONFIG.night.torch;
    const coneRange = T.range * visMult;
    const ang = Math.atan2(worldMouse().y - player.y, worldMouse().x - player.x);
    const half = T.coneHalfDeg * Math.PI / 180, edge = T.edgeDeg * Math.PI / 180;
    for (const [h, a] of [[half, 1], [half - edge, 0.55], [half - edge * 2, 0.25]]) {
      grad = g.createRadialGradient(px, py, R * 0.6, px, py, coneRange);
      grad.addColorStop(0, "rgba(0,0,0," + a + ")");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(px, py);
      g.arc(px, py, coneRange, ang - h, ang + h);
      g.closePath();
      g.fill();
    }
  }
  g.globalCompositeOperation = "source-over";
  ctx.drawImage(nightMaskCanvas, vx, vy);
  // 夜视层：黑暗中也可见（幻灵红眼拖尾 / 暗影漩涡红眼）
  for (const e of enemies) if (e.nightVisionDraw) e.nightVisionDraw();
  if (darkVortex && darkVortex.nightVisionDraw) darkVortex.nightVisionDraw();
}

/* —— R135：玩家武器 / 弹幕 / 特效的「整体不透明度」层 ——
 * 「武器特效不透明度」< 100% 时，这一段绘制先画进离屏画布，再按 alpha 一次性合成回主画布：
 *   · 一处开关就能覆盖全部武器与弹幕（各自内部仍可自由使用 globalAlpha / 混合模式，不会互相打架）
 *   · 100% 时不走离屏，零额外开销
 * 变换必须与主画布那段一致：dpr × ( translate(W/2+sx, H/2+sy) → scale(viewZoom) → translate(-cc) ) */
let weaponFxCanvas = null, weaponFxCtx = null;
function drawWeaponFxRange(sx, sy, cc, fn) {
  const a = weaponFxAlpha();
  if (a >= 0.999) { fn(); return; }
  const pw = canvas.width, ph = canvas.height;
  if (!weaponFxCanvas || weaponFxCanvas.width !== pw || weaponFxCanvas.height !== ph) {
    weaponFxCanvas = document.createElement("canvas");
    weaponFxCanvas.width = pw;
    weaponFxCanvas.height = ph;
    weaponFxCtx = weaponFxCanvas.getContext("2d");
  }
  const g = weaponFxCtx;
  if (!g) { fn(); return; }                 // 拿不到上下文（异常环境）→ 退化成不变淡
  const dpr = window.devicePixelRatio || 1;
  const k = dpr * viewZoom;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, pw, ph);
  g.setTransform(k, 0, 0, k, dpr * (W / 2 + sx) - k * cc.x, dpr * (H / 2 + sy) - k * cc.y);
  const mainCtx = ctx;
  ctx = g;                                   // 切换期间所有绘制函数都画到离屏
  try { fn(); } finally { ctx = mainCtx; }
  mainCtx.save();
  mainCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  mainCtx.globalAlpha = a;
  mainCtx.drawImage(weaponFxCanvas, 0, 0, W, H);
  mainCtx.restore();
}

function draw() {
  // 纯黑背景（战场之外也是纯黑）
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, W, H);
  // 帧首兜底：把文本对齐复位到画布默认值（各界面自行设置所需对齐）
  // 防止上一帧遗留的 left/right/center 污染本帧界面排版（曾导致首页卡片文字整体右移）
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  // 屏幕震动偏移（随机方向，随剩余时间线性衰减）+ 摄像机锁定玩家
  // 战场可见的状态：游戏内 + 收尾 + 结算（结算时战场以 50% 亮度作为背景保留）
  const worldVisible = state === STATE.PLAYING || state === STATE.PAUSED || state === STATE.LEVELUP
    || state === STATE.OUTRO || state === STATE.GAME_OVER || state === STATE.ANMIAN_END;
  ctx.save();
  if (worldVisible) {
    let sx = 0, sy = 0;
    if (shakeTime > 0 && shakeStrength > 0) {
      const k = shakeStrength * (shakeTime / 0.25); // 简化线性衰减
      sx = rand(-k, k); sy = rand(-k, k);
    }
    // 视野缩放：以镜头中心为锚点缩放（屏幕中心 = 镜头中心），震动偏移保持屏幕像素
    const cc = camCenter();
    ctx.translate(W / 2 + sx, H / 2 + sy);
    ctx.scale(viewZoom, viewZoom);
    ctx.translate(-cc.x, -cc.y);

    // 战场背景与边框
    drawArena();
    // 闪光特效（霓虹之灵生成 / 转阶段）：画在实体之下，形成"背后爆闪"的观感

    // 暗影漩涡（暗夜鬼行）：压在所有战场实体的最底层——敌怪 / 弹幕 / 粒子都画在它上面
    // R125：暗影射线画在漩涡之下（竖直光柱不盖住 boss 本体）
    for (const r of anmianRays) r.draw();
    if (darkVortex) darkVortex.draw();
    // 黑漩的迷你漩涡（玩家武器）：同样压在敌怪与弹幕之下，只比战场背景高一层
    // R135：玩家武器 → 跟随「武器特效不透明度」
    if (miniVortex) drawWeaponFxRange(sx, sy, cc, function () { miniVortex.draw(); });

    // 加法泛光层（玩家子弹 / 小怪光晕）：垫在实体之下 —— 先画光晕，实体再盖上去形成描边感
    drawGlowLayer();

    // 游戏实体（世界坐标绘制）
    for (const r of rings) r.draw();
    for (const p of particles) p.draw();
    if (trainingTarget) trainingTarget.draw(); // 测试场靶子（画在敌怪之下；测试场本就没有敌怪）
    for (const e of enemies) e.draw();
    // R138：大肥鲸的鱼群弹（贴图小鱼）+ 椭圆冲击波特效（海水覆盖层之下）
    for (const f of whaleFishes) f.draw();
    drawWhaleFx();
    for (const b of enemyBullets) b.draw();
    for (const b of lightningBolts) b.draw(); // 风暴战士落雷（轨迹 + 推进头）
    for (const f of skinFx) f.draw(); // 皮肤受击特效（纯视觉：雷劈 / 毒雾 / 彩虹）
    for (const f of shockFields) drawShockField(f); // 麻痹电场
    for (const it of fieldItems) it.draw();          // 场上道具
    for (const d of currencyDrops) d.draw();         // 货币掉落物（金点 / 晶标）
    // R132：「征戮 · 光明」收尾的奖励雨 —— 真实战场实体（世界坐标，落在玩家脚下可捡）
    if (state === STATE.ANMIAN_END) drawAnmianRainDrops();
    // —— R135：玩家武器 / 弹幕 / 特效 —— 整段按「武器特效不透明度」合成 ——
    drawWeaponFxRange(sx, sy, cc, function () {
      for (const b of playerBullets) b.draw();
      for (const s of spears) s.draw(); // 至尊征戮之矛：毁世长矛（与玩家弹幕同层）
      for (const b of scytheBlades) b.draw(); // 猎命镰刀：自转刀片（与玩家弹幕同层）
      // 局外武器等级实体：扔剑 / 电球 / 暗影弹（与玩家弹幕同层）
      for (const b of bladeThrows) b.draw();
      for (const o of thunderOrbs) o.draw();
      for (const b of vortexBolts) b.draw();
      // R142「地宫之砖」：环绕火珠 / 复仇毒炮 / 迷你激光机关（玩家武器层 → 跟随特效不透明度）
      for (const o of gongBrickOrbs) o.draw();
      for (const v of gongVenoms) v.draw();
      if (gongTurret) gongTurret.draw();
      // R147「白饭发射器」：饭粒 + 随身小肥鲸（玩家武器层 → 跟随特效不透明度）
      for (const w of riceWhales) w.draw();
      for (const s of riceShots) s.draw();
      // 装备系统：新武器弹体（长矛爆炸 / 闪电压在最上层）
      for (const t of playerThunders) t.draw();
      drawFrostBursts(); // 寒冰屏障受击冰爆（扩散冰环）
      drawSpearBooms();  // 长矛沿途爆炸冲击环（扩散橙环）
      for (const s of swings) s.draw();
      for (const w of swordWaves) w.draw(); // 剑气弹体
      for (const m of frostMists) m.draw(); // R122 凛冽：冰雾团
      for (const w of frostWaves) w.draw(); // R122 凛冽：玩家寒霜波
      for (const b of beams) b.draw();
      for (const s of superLasers) s.draw(); // 局外 4 级：巨型超量激光（压在弹幕之上）
    });
    // R125：暗魇招式实体（虚空弹 / 被吸的红色石头）—— 敌方的，不跟随玩家特效变淡
    for (const r of devourRocks) r.draw();
    for (const b of voidBolts) b.draw();
    drawBlastRings();  // 幻灵死亡自爆冲击环（敌方）
    for (const t of damageTexts) t.draw();
    if (!playerDead) player.draw(); // 玩家阵亡后本体已炸成粒子，不再绘制
    if (!playerDead) drawUmbrellaRing(); // R123「弹雨之伞」：玩家周围的细圆环 + 能量进度
    // 海岛：海面覆盖层 —— 位于玩家 / 敌怪 / 弹幕之上（半透明蓝，只盖战场内部）
    if (sceneIs("island")) drawIslandWater();
    drawVortexDarkening(); // 被漩涡吸死：黑化阶段叠在玩家本体之上（暗影吞没 + 血红轮缘 + 黑雾光晕）
    if (!playerDead) drawPlayerBuffs(); // Buff / buff列表（玩家下方 50px）
    if (!playerDead) drawBreathHint();  // 海岛：玩家上方的「距离窒息 / 已窒息 - 时间」
    drawSiegeBars(); // 攻城玩法：墙 / 资源包血条（画在实体之上，保证可读）
    // 暗夜鬼行：黑暗遮罩盖住全场，再叠「夜视层」（幻灵红眼 / 漩涡红眼在黑暗中可见）
    // R128g：终灭射线保持在「玩家与遮罩之下」—— 不进夜视层（遮罩会自然压暗射线远端）
    if (inNight()) drawNightDarkness(sx, sy);
    drawDevVortexHint(); // 开发者模式：暗夜鬼行里指示漩涡位置（画在遮罩之上，黑暗中可见）
  }
  ctx.restore();

  // R136：炼狱天气层（屏幕空间）—— 盖在战场之上、HUD 之下
  if (worldVisible) drawWeather();

  // HUD 与界面层（屏幕空间，不受震动/摄像机影响）
  // UI 按钮/卡片特效：弹簧 / 涟漪 / 火花按真实帧间隔推进（每帧一次，与固定步长的逻辑更新解耦）
  {
    const dtUi = globalTime - uiLastTime;
    const uiDt = dtUi > 0 && dtUi < 0.5 ? dtUi : CONFIG.loop.fixedStep;
    updateUiFx(uiDt);
    uiLastTime = globalTime;
    // 筛选菜单滑块的丝滑过渡（成就页 / 装备页各自独立）
    if (state === STATE.ACHIEVEMENTS) updateCatSlide("ach", uiDt);
    else if (state === STATE.EQUIP) updateCatSlide("equip", uiDt);
    // 货币条 / 每日签到弹层：与 UI 特效共用同一时钟（屏幕空间，不随游戏暂停冻结）
    if (walletHudT > 0) {
      walletHudT = Math.max(0, walletHudT - uiDt);
      if (walletHudT <= 0) walletHudRows.length = 0; // 滑出结束：清空行（下次拾取重新累积）
    }
    if (signInPopupOn) signInPopupT += uiDt;
    // 升级奖励页「刷新」提示倒计时（该页会冻结特效应更新，所以挂在 UI 时钟上）
    if (levelUpMsgTimer > 0) levelUpMsgTimer -= uiDt;
  }
  if (state === STATE.PLAYING || state === STATE.PAUSED || state === STATE.LEVELUP || state === STATE.OUTRO) {
    drawHUD();
    drawMiniBossHpBar(); // 炼狱：场上迷你 boss 的血条（屏幕正上方）
    drawAnmianHpBar();   // R125：终极 boss「暗魇」的血条（暗红色）
    drawAnmianWarn();    // R125：暗魇降临前的闪烁预警
    drawAnmianIntroTitle(); // R126：登场标题「究级存在 暗魇」（右入 → 停 2s → 左出）
    drawWeaponHUD();
    if (!trainingMode) drawXpHud(); // 训练场没有经验机制，不显示经验条
  }
  // 战场右下角：货币条（在「暂停」按钮正上方，几何互不重叠）+「暂停」按钮
  if (state === STATE.PLAYING) { drawWalletHud(); drawZoomSlider(); drawPauseButton(); }
  else if (state === STATE.ANMIAN_END) drawWalletHud();   // R132：收尾捡奖励时也能看到货币条涨
  if (state === STATE.PAUSED) drawZoomSlider();
  // 货币飞行物：从玩家身上滑向右下角货币条（屏幕空间，画在货币条之上，落到即入账）
  drawCurrencyFly();
  // 训练场：教学对话框 + 画面最下方的「点我回到规则」按钮（屏幕空间，仅训练场显示）
  if (trainingMode && (state === STATE.PLAYING || state === STATE.PAUSED)) {
    if (!testRangeOn) drawTutorialDialog();   // 测试场不显示教学对话框
    drawTrainingBackButton();
  }
  // 测试场：靶子数据面板（屏幕空间，锚在靶子右侧）
  if (testRangeOn && trainingTarget && (state === STATE.PLAYING || state === STATE.PAUSED)) {
    drawTestRangePanel();
  }
  // 道具悬浮提示（屏幕空间，最上层；仅游戏进行中/暂停时显示）
  if (state === STATE.PLAYING || state === STATE.PAUSED) drawItemTooltips();
  // 皮肤页：悬停未解锁卡片显示解锁条件
  if (state === STATE.SKINS) drawSkinTooltips();
  drawAnmianWhiteout();  // R127：尾杀终灭射线最后 2 秒整屏泛白（最上层）
  // 装备页：悬停未解锁卡片显示解锁条件
  if (state === STATE.EQUIP) drawEquipTooltips();

  // 收尾压暗层：盖在战场与 HUD 之上、结算讯息之下（结算时冻结在最终亮度）
  const bright = state === STATE.GAME_OVER
    ? CONFIG.outro.targetBrightness
    : (state === STATE.OUTRO ? outroBrightness() : 1);
  if (bright < 1) {
    ctx.fillStyle = "rgba(0,0,0," + (1 - bright).toFixed(3) + ")";
    ctx.fillRect(0, 0, W, H);
  }

  if (state === STATE.START) drawStartScreen();
  else if (state === STATE.RULES) drawRulesScreen();
  else if (state === STATE.CONTROLS) drawControlsScreen();
  else if (state === STATE.WEAPON_SELECT) drawWeaponSelectScreen();
  else if (state === STATE.ACHIEVEMENTS) drawAchievementsScreen();
  else if (state === STATE.SAVE) drawSaveScreen();
  else if (state === STATE.SKINS) drawSkinScreen();
  else if (state === STATE.EQUIP) drawEquipScreen();
  else if (state === STATE.EXCHANGE) drawExchangeScreen();
  else if (state === STATE.SCENE) drawSceneSelectScreen();
  else if (state === STATE.MODE_SELECT) drawModeSelectScreen();
  else if (state === STATE.LEVEL_DETAIL) drawWeaponLevelScreen();
  else if (state === STATE.GAME_OVER) drawGameOverScreen();
  else if (state === STATE.PAUSED) drawPauseOverlay();
  else if (state === STATE.LEVELUP) drawLevelUpScreen();

  // R131：击败「暗魇」→ 战场上的「征戮 · 光明」收尾演出（大字 + 奖励雨 + 泛白）
  // R133：「光明」成就就是在这一刻解锁的 —— 之前这里直接 return，成就卡被整段跳过（队列 5s 后自己走完，
  //       玩家永远看不到），所以收尾演出也要把右侧滑入的成就卡画出来。
  if (state === STATE.ANMIAN_END) { drawAnmianEnding(); drawAchPopups(); return; }

  drawUiSparks(); // UI 按钮/卡片点击火花（加法混合，压在界面之上、成就卡之下）
  drawExitNotice(); // 「退出游戏」失败提示（浏览器禁止脚本关页时短暂提示玩家手动关闭）

  drawStartWavePrompt(); // R117：炼狱「你想从第几波开始？」输入弹窗（首页 / 开局前压在最上层）

  // 成就解锁卡片（屏幕右侧滑入 / 打钩 / 停留 / 滑出；游戏内外都展示）
  drawAchPopups();

  drawSignInPopup(); // 每日签到弹层（仅启动当天首次进入时出现，压在最上层）

  drawPageTips();    // R122：装备页 / 成就页首次进入引导（压在页面之上）

  drawDescModal();   // R133：装备页「全文信息框」（点击武器 / 挂件简介弹出，压在引导之上）

  drawDevOverlay(); // 开发者覆盖层（仅开发者模式开启时绘制，压在最上层）
}

/* ============================================================
 * 状态切换（按键驱动）
 * ============================================================ */
function onAnyInteraction() {
  // 音效已改为 HTMLAudio 播放，无需 AudioContext 初始化（首次播放需页面有过用户交互，本函数由交互事件触发）
}
const inRect = (px, py, cx, cy, w, h) => Math.abs(px - cx) <= w / 2 && Math.abs(py - cy) <= h / 2;

// 道具玩法开局：记录所选武器并开始游戏（index = 装备栏中的次序，第 1 件即初始武器）
let weaponSelectFor = "item"; // 武器选择页当前服务的玩法（item / night：暗夜鬼行核心机制与道具玩法一致，共用此页）
function startItemGame(index) {
  const ids = equippedWeapons();
  itemWeapon = ids[clamp(index, 0, ids.length - 1)] || "blade"; // 只可选已装备的武器
  startRun("survival", "eye", weaponSelectFor);
}

function handleMenuClick(x, y) {
  // 每日签到弹层：只认「确定」按钮（点其它位置不关闭，避免误触），并吃掉本次点击
  if (signInPopupOn) {
    const sg = signInOkGeom();
    if (inRect(x, y, sg.cx, sg.cy, sg.w, sg.h)) signInPopupOn = false;
    return;
  }
  // 训练场（沉浸式教学）：点「继续 > > >」或对话框 → 先补完打字机、再推进下一条；
  // 需要玩家完成指定动作的条目（act 非空）没有「继续」按钮，只能靠完成动作推进；
  // 这些点击一律算「UI 点击」→ 置 tutClickSwallowed，避免左键顺带用一次武器。
  // 点画面最下方的「点我回到规则」返回规则第 1 页
  if ((state === STATE.PLAYING || state === STATE.PAUSED) && trainingMode) {
    // 测试场：没有教学对话，只处理最下方的「返回装备」按钮
    if (!testRangeOn) {
      const st = tutCur();
      const canAdvance = !tutIsLast() && !st.act;   // 末条 / 动作条目不可手动推进
      const nb = tutorialNextGeom();
      if (canAdvance && inRect(x, y, nb.cx, nb.cy, nb.w, nb.h)) {
        if (tutTyping()) tutFinishTyping(); else tutNext();
        tutClickSwallowed = true;
        return;
      }
      const bg = tutorialBoxGeom();
      if (inRect(x, y, bg.x0 + bg.w / 2, bg.y0 + bg.h / 2, bg.w, bg.h)) {
        if (tutTyping()) tutFinishTyping();
        else if (canAdvance) tutNext();
        tutClickSwallowed = true;
        return;
      }
    }
    const g = trainingBackGeom();
    if (inRect(x, y, g.cx, g.cy, g.w, g.h)) {
      if (testRangeOn) {
        // 测试场：返回装备页（清掉靶子与标记，避免下次误判）
        testRangeOn = false;
        trainingTarget = null;
        trainingMode = false;
        state = STATE.EQUIP;
        markEnemyGridDirty();
      } else {
        state = STATE.RULES;
        rulesPage = 0;
        tutClearEnemies();   // 离开教学：把教学生成的敌怪一并清掉
      }
      tutClickSwallowed = true;
      return;
    }
  }
  // 道具系玩法（道具玩法 / 暗夜鬼行）：点击背包槽位右上角 × 丢弃该组道具
  if (state === STATE.PLAYING && inItemLike()) {
    for (let i = 0; i < invOrder.length; i++) {
      const c = invCrossGeom(i);
      if (dist(x, y, c.x, c.y) <= c.r) {
        delete inventory[invOrder[i]];
        invOrder.splice(i, 1);
        return;
      }
    }
  }
  // 战场右下角：视野缩放滑杆（拖动）→「暂停」按钮（仅游戏进行中）
  if (state === STATE.PLAYING) {
    if (handleZoomSliderDown(x, y)) return;
    const pb = pauseBtnGeom();
    if (inRect(x, y, pb.cx, pb.cy, pb.w, pb.h)) { state = STATE.PAUSED; return; }
  }
  if (state === STATE.START) {
    // 右上角「+」按钮：进入晶标兑换金点子页（优先于其它首页元素判定）
    const wp = walletPlusGeom();
    if (inRect(x, y, wp.cx, wp.cy, wp.w, wp.h)) {
      state = STATE.EXCHANGE;
      exchangeReturnState = STATE.START;
      exchangeMsg = ""; exchangeMsgTimer = 0;
      return;
    }
    // 右下角入口（从左到右：存档 / 设置 / 成就 / 皮肤）
    const gS = saveBadgeGeom();
    if (inRect(x, y, gS.cx, gS.cy, gS.hitW, gS.hitH)) {
      state = STATE.SAVE;
      saveSetMsg("", true);
      return;
    }
    const gC = controlsBadgeGeom();
    if (inRect(x, y, gC.cx, gC.cy, gC.hitW, gC.hitH)) {
      state = STATE.CONTROLS;
      bindingAction = null;
      settingDropdown = null;      // R135：进页面时收起所有下拉 / 结束滑杆拖动
      settingSliderDrag = null;
      return;
    }
    const bg = achBadgeGeom();
    if (inRect(x, y, bg.cx, bg.cy, bg.hitW, bg.hitH)) {
      state = STATE.ACHIEVEMENTS;
      achScroll = 0;
      achScrollDrag = false;
      return;
    }
    const kg = skinBadgeGeom();
    if (inRect(x, y, kg.cx, kg.cy, kg.hitW, kg.hitH)) {
      state = STATE.SKINS;
      skinScroll = 0;
      skinScrollDrag = false;
      return;
    }
    const eg = equipBadgeGeom();
    if (inRect(x, y, eg.cx, eg.cy, eg.hitW, eg.hitH)) {
      state = STATE.EQUIP;
      equipSyncUnlocks();          // 进入页面先同步一次解锁状态（条件满足即显示为可用）
      equipScrollW = 0;
      equipScrollG = 0;
      equipDragPane = null;
      equipMsg = ""; equipMsgTimer = 0;
      return;
    }
    // 「选择玩法」入口卡片（R117）：首页只有这一张卡片，点进去才是 4 个玩法的子页
    const entry = homeModeEntryGeom();
    if (inRect(x, y, entry.cx, entry.cy, entry.w, entry.h)) {
      modeSelScroll.scroll = 0;
      modeSelScroll.drag = false;
      state = STATE.MODE_SELECT;
      return;
    }
    // 「退出游戏」/「游戏规则」大按钮（底部并排：左退出、右规则）
    const eb = exitHeroGeom();
    if (inRect(x, y, eb.cx, eb.cy, eb.w, eb.h)) { quitGame(); return; }
    const rb = rulesHeroGeom();
    if (inRect(x, y, rb.cx, rb.cy, rb.w, rb.h)) { state = STATE.RULES; rulesPage = 0; return; }
  } else if (state === STATE.MODE_SELECT) {
    handleModeSelectClick(x, y);
  } else if (state === STATE.RULES) {
    // 点击"返回"回首页；点击左右按钮翻页；点击「点我熟悉操作」进入训练场（仅第 1 页）
    const nav = rulesNavGeom();
    const tg = trainingLinkGeom();
    if (rulesPage === 0 && inRect(x, y, tg.cx, tg.cy, tg.w, tg.h)) startTraining();
    else if (inRect(x, y, nav.back.cx, nav.back.cy, nav.back.w, nav.back.h)) state = STATE.START;
    else if (rulesPage > 0 && inRect(x, y, nav.prev.cx, nav.prev.cy, nav.prev.w, nav.prev.h)) rulesPage--;
    else if (rulesPage < 2 && inRect(x, y, nav.next.cx, nav.next.cy, nav.next.w, nav.next.h)) rulesPage++;
  } else if (state === STATE.WEAPON_SELECT) {
    // 武器选择页：点击武器开局；返回回玩法选择
    for (const wcard of weaponSelectGeom()) {
      if (inRect(x, y, wcard.cx, wcard.cy, wcard.w, wcard.h)) { startItemGame(wcard.i); return; }
    }
    const cx = W / 2, cy = H - 70;
    if (inRect(x, y, cx, cy, 160, 44)) state = STATE.START;
  } else if (state === STATE.ACHIEVEMENTS) {
    // 成就页：滚动条按下 → 开始拖动；「返回」按钮 → 回首页；点击轨道 → 跳转
    // R119：顶部「普通 | 炼狱」筛选（切换后立即把列表滚回顶部）
    const fcat = catMenuHit(achCatMenuGeom(), x, y);
    if (fcat >= 0) { setCatFilter("ach", fcat); achScroll = 0; return; }
    if (fcat === -2) return;
    const sb = achScrollbarGeom();
    if (inRect(x, y, sb.x + sb.w / 2, sb.thumbY + sb.thumbH / 2, sb.w + 16, sb.thumbH)) {
      achScrollDrag = true;
      achScrollGrabOffset = y - sb.thumbY;
    } else if (x >= sb.x - 8 && x <= sb.x + sb.w + 8 && y >= sb.trackY && y <= sb.trackY + sb.trackH) {
      achScrollDrag = true;              // 点击轨道空白处：滑块跳到该处
      achScrollGrabOffset = sb.thumbH / 2;
      achScrollToY(y);
    } else if (inRect(x, y, W / 2, H - 54, 160, 44)) {
      state = STATE.START;
    }
  } else if (state === STATE.SAVE) {
    // 存档页：导出 / 导入 / 返回
    for (const b of saveButtonGeom()) {
      if (inRect(x, y, b.cx, b.cy, b.w, b.h)) {
        if (b.id === "export") exportSaveToFile();
        else pickSaveFile();
        return;
      }
    }
    if (inRect(x, y, W / 2, H - 54, 160, 44)) { state = STATE.START; saveSetMsg("", true); }
  } else if (state === STATE.SKINS) {
    // 皮肤页：滚动条按下 → 拖动；点击卡片内按钮 → 启用该皮肤；「返回」回首页
    const sb = skinScrollbarGeom();
    if (inRect(x, y, sb.x + sb.w / 2, sb.thumbY + sb.thumbH / 2, sb.w + 16, sb.thumbH)) {
      skinScrollDrag = true;
      skinScrollGrabOffset = y - sb.thumbY;
    } else if (x >= sb.x - 8 && x <= sb.x + sb.w + 8 && y >= sb.trackY && y <= sb.trackY + sb.trackH) {
      skinScrollDrag = true;             // 点击轨道空白处：滑块跳到该处
      skinScrollGrabOffset = sb.thumbH / 2;
      skinScrollToY(y);
    } else if (inRect(x, y, W / 2, H - 54, 160, 44)) {
      state = STATE.START;
    } else {
      for (let i = 0; i < SKINS.length; i++) {
        const b = skinButtonRect(i);
        if (!inRect(x, y, b.cx, b.cy, b.w, b.h)) continue;
        if (skinUnlocked(SKINS[i].id)) skinEquip(SKINS[i].id); // 未解锁的按钮不可用
        return;
      }
    }
  } else if (state === STATE.EQUIP) {
    // 装备页：滚动条按下 → 拖动；点击卡片按钮 → 装备 / 卸下；武器卡「升级」→ 升级子页；
    // 挂件特殊卡片「增加挂件栏位」→ 确认框；「返回」回首页
    // R133：信息框打开中 → 只处理「关闭」，面板内点击一律吞掉
    if (descModal) {
      const M = CONFIG.equipment.descModal, g = descModalGeom();
      if (descModalCloseHit(x, y, g)) { closeDescModal(); return; }                     // 右上角 ✕
      if (!inRect(x, y, g.x + g.w / 2, g.y + g.h / 2, g.w, g.h)) closeDescModal();       // 点面板外关闭
      return;
    }
    // 确认框显示时：只响应框内两颗按钮（屏蔽后方所有点击）
    if (buyConfirmId) {
      const ok = buyConfirmOkGeom(), cancel = buyConfirmCancelGeom();
      if (inRect(x, y, cancel.cx, cancel.cy, cancel.w, cancel.h)) { buyConfirmId = null; return; }
      if (inRect(x, y, ok.cx, ok.cy, ok.w, ok.h)) {
        const r = gadgetBuy(buyConfirmId);
        if (!r.ok) { buyConfirmId = null; equipSetMsg(r.msg); }   // 失败：关框 + 在光标处弹提示
        else buyConfirmId = null;                                 // 成功：关框（挂件已解锁）
        return;
      }
      return;
    }
    if (slotConfirmOn) {
      const ok = slotConfirmOkGeom(), cancel = slotConfirmCancelGeom();
      if (inRect(x, y, cancel.cx, cancel.cy, cancel.w, cancel.h)) { slotConfirmOn = false; slotMsgTimer = 0; return; }
      if (inRect(x, y, ok.cx, ok.cy, ok.w, ok.h)) {
        const r = gadgetSlotUpgrade();
        if (!r.ok) { slotMsg = r.msg; slotMsgTimer = CONFIG.equipment.msgTime; }
        else slotConfirmOn = false;   // 成功则关闭（栏位数已 +1）
        return;
      }
      return;
    }
    // 「测试场」按钮（标题「装备」下方居中）：点击进入测试场（训练场 + 圆形靶子）
    const tb = equipTestBtnGeom();
    if (inRect(x, y, tb.cx, tb.cy, tb.w, tb.h)) { startTestRange(); return; }
    // 右上角「+」按钮（与首页同款）：进入晶标兑换页，返回时回到装备页
    const wpE = walletPlusGeom();
    if (inRect(x, y, wpE.cx, wpE.cy, wpE.w, wpE.h)) {
      state = STATE.EXCHANGE;
      exchangeReturnState = STATE.EQUIP;
      exchangeMsg = ""; exchangeMsgTimer = 0;
      return;
    }
    let onScrollbar = false;
    for (const pane of ["w", "g"]) {
      const sb = equipScrollbarGeom(pane);
      if (inRect(x, y, sb.x + sb.w / 2, sb.thumbY + sb.thumbH / 2, sb.w + 16, sb.thumbH)) {
        equipDragPane = pane;
        equipGrabOffset = y - sb.thumbY;
        onScrollbar = true;
        break;
      }
      if (x >= sb.x - 8 && x <= sb.x + sb.w + 8 && y >= sb.trackY && y <= sb.trackY + sb.trackH) {
        equipDragPane = pane;
        equipGrabOffset = sb.thumbH / 2;
        equipScrollToY(pane, y);
        onScrollbar = true;
        break;
      }
    }
    if (onScrollbar) return;
    // R133：点击卡片简介区 → 打开「全文信息框」（武器 / 挂件通用；旧的拖拽方式已移除）
    if (equipDescClick(x, y)) return;
    if (inRect(x, y, W / 2, H - 26, 160, 40)) { state = STATE.START; return; }
    // 顶部「普通 | 炼狱」筛选菜单（两栏共用：点任意一个都会同时切换两栏）
    const fc = catMenuHit(equipCatMenuGeom(), x, y);
    if (fc >= 0) { setCatFilter("equip", fc); equipClampScroll("w"); equipClampScroll("g"); return; }
    if (fc === -2) return;
    for (const pane of ["w", "g"]) {
      const list = equipFiltered(pane);
      for (let i = 0; i < list.length; i++) {
        const entry = list[i];
        if (isSlotCard(entry)) {
          // 特殊卡片：点按钮 → 弹确认框（已满级则直接提示）
          const b = equipButtonRect(pane, i);
          if (inRect(x, y, b.cx, b.cy, b.w, b.h)) {
            if (gadgetSlotNextCost() == null) equipSetMsg(CONFIG.growth.slotCard.maxText);
            else { slotConfirmOn = true; slotMsg = ""; slotMsgTimer = 0; }
            return;
          }
          continue;
        }
        if (pane === "w") {
          const ub = equipUpBtnRect(pane, i);
          if (inRect(x, y, ub.cx, ub.cy, ub.w, ub.h)) {
            if (!weaponUnlocked(entry.id)) { equipSetMsg("该武器尚未解锁"); return; }
            equipUpWeapon = entry.id;
            equipUpMsg = ""; equipUpMsgTimer = 0;
            state = STATE.LEVEL_DETAIL;
            return;
          }
        }
        if (pane === "g" && gadgetPrice(entry.id) && !gadgetUnlocked(entry.id)) {
          // 购买制挂件且尚未拥有：点按钮 → 弹购买确认框
          const b = equipButtonRect(pane, i);
          if (!inRect(x, y, b.cx, b.cy, b.w, b.h)) continue;
          buyConfirmId = entry.id;
          return;
        }
        const b = equipButtonRect(pane, i);
        if (!inRect(x, y, b.cx, b.cy, b.w, b.h)) continue;
        equipToggle(pane, entry.id);
        return;
      }
    }
  } else if (state === STATE.LEVEL_DETAIL) {
    // 武器升级子页：升级 / 降级 / 退出（货币操作在 weaponLevelUp / Down 内完成）
    const lv = weaponLevel(equipUpWeapon);
    const up = wlBtnGeom(0), down = wlBtnGeom(1), back = wlBtnGeom(2);
    if (inRect(x, y, up.cx, up.cy, up.w, up.h)) {
      const r = weaponLevelUp(equipUpWeapon);
      equipUpMsg = r.msg; equipUpMsgTimer = r.ok ? 0 : CONFIG.equipment.msgTime;
      return;
    }
    if (inRect(x, y, down.cx, down.cy, down.w, down.h)) {
      const r = weaponLevelDown(equipUpWeapon);
      equipUpMsg = r.msg; equipUpMsgTimer = r.ok ? 0 : CONFIG.equipment.msgTime;
      return;
    }
    if (inRect(x, y, back.cx, back.cy, back.w, back.h)) { state = STATE.EQUIP; equipUpMsgTimer = 0; return; }
  } else if (state === STATE.SCENE) {
    // 场景选择页：返回 / 滚动条 / 点场景卡片（未解锁点了没反应）
    if (inRect(x, y, W / 2, H - 54, 160, 44)) { state = STATE.MODE_SELECT; return; }
    const sbS = sceneScrollbarGeom();
    if (sbS.max > 0) {
      if (inRect(x, y, sbS.x + sbS.w / 2, sbS.thumbY + sbS.thumbH / 2, sbS.w + 16, sbS.thumbH)) {
        sceneSelScroll.drag = true;
        sceneSelScroll.grabOffset = y - sbS.thumbY;
        return;
      }
      if (x >= sbS.x - 8 && x <= sbS.x + sbS.w + 8 && y >= sbS.trackY && y <= sbS.trackY + sbS.trackH) {
        sceneSelScroll.drag = true;
        sceneSelScroll.grabOffset = sbS.thumbH / 2;
        sceneScrollToY(y);
        return;
      }
    }
    const gS = sceneListGeom();
    for (const it of sceneSelectGeom()) {
      if (it.cy + it.h / 2 < gS.listTop - 2 || it.cy - it.h / 2 > gS.listBottom + 2) continue;
      if (!inRect(x, y, it.cx, it.cy, it.w, it.h)) continue;
      if (!it.unlocked) return;                    // 未解锁：不响应（卡片上已写明条件）
      sceneId = it.id;
      scenePick[sceneSelectFor] = it.id;
      if (sceneSelectFor === "item" || sceneSelectFor === "night") {
        weaponSelectFor = sceneSelectFor;
        state = STATE.WEAPON_SELECT;               // 道具 / 暗夜鬼行：接着选开局武器
      } else {
        startRun("survival", "eye", sceneSelectFor);
      }
      return;
    }
  } else if (state === STATE.EXCHANGE) {
    // 晶标兑换页：返回（回进入前的页面）/ 每行的「兑换」（1 个）与「全部」
    if (inRect(x, y, W / 2, H - 54, 160, 44)) {
      state = exchangeReturnState; exchangeReturnState = STATE.START; exchangeMsgTimer = 0; return;
    }
    for (const row of exchangeRowGeom()) {
      if (walletCrystal(row.rarity) <= 0) continue; // 没有该晶标 → 按钮不可用
      const b = exchangeBtnGeom(row);
      if (inRect(x, y, b.one.cx, b.one.cy, b.one.w, b.one.h)) { doExchange(row.rarity, 1); return; }
      if (inRect(x, y, b.all.cx, b.all.cy, b.all.w, b.all.h)) { doExchange(row.rarity, null); return; }
    }
  } else if (state === STATE.CONTROLS) {
    if (bindingAction) return; // 绑定监听中忽略点击
    // ① 下拉菜单展开中：先认选项；点按钮本身或别处 = 收起（本次点击只用于收起）
    if (settingDropdown) {
      const row = settingRows().find(r => r.def.id === settingDropdown);
      if (row) {
        const def = row.def;
        for (let i = 0; i < def.options.length; i++) {
          const o = settingOptionGeom(row, i);
          if (inRect(x, y, o.cx, o.cy, o.w, o.h)) { setSettingOption(def, i); settingDropdown = null; return; }
        }
      }
      settingDropdown = null;
      return;
    }
    // ② 左栏滑杆：命中轨道附近 → 开始拖动并立即设值（松手才落盘）
    for (const row of settingRows()) {
      if (row.def.kind !== "slider") continue;
      const g = settingSliderGeom(row);
      if (x >= g.x1 - 14 && x <= g.x2 + 14 && Math.abs(y - g.y) <= 20) {
        settingSliderDrag = row.def.id;
        setSettingFromX(row.def.id, x);
        return;
      }
    }
    // ③ 左栏下拉按钮：展开对应菜单（同一按钮再点 = 收起）
    for (const row of settingRows()) {
      if (row.def.kind !== "select") continue;
      const b = settingSelectGeom(row);
      if (inRect(x, y, b.cx, b.cy, b.w, b.h)) {
        settingDropdown = (settingDropdown === row.def.id) ? null : row.def.id;
        return;
      }
    }
    // ④ 右栏按键绑定行 → 进入该行绑定监听
    for (const r of controlRows()) {
      if (inRect(x, y, r.cx, r.cy, r.w, r.h)) { bindingAction = r.act; return; }
    }
    // ⑤ 「返回」回首页
    const cx = W / 2, cy = H - 70;
    if (inRect(x, y, cx, cy, 160, 44)) { saveSettings(); settingDropdown = null; state = STATE.START; }
  } else if (state === STATE.LEVELUP) {
    // 升级奖励：点击卡片选择；点击卡片右侧「不感兴趣」标记本局不再刷出；点击下方按钮花金点刷新一组奖励
    const showDislike = rewardDislikeShown(); // 池子只剩 3 种时不显示按钮 → 该区域点击落到卡片本体
    for (const c of rewardCardGeom()) {
      if (!rewardChoices[c.i]) continue; // 该卡已被「不感兴趣」移除（点击空白处不应误选）
      if (showDislike) {
        const dg = rewardDislikeGeom(c.i);
        if (inRect(x, y, dg.cx, dg.cy, dg.w, dg.h)) { dislikeReward(c.i); return; }
      }
      if (inRect(x, y, c.cx, c.cy, c.w, c.h)) { chooseReward(c.i); return; }
    }
    const rg = rewardRefreshGeom();
    if (inRect(x, y, rg.cx, rg.cy, rg.w, rg.h)) { refreshRewards(); return; }
  } else if (state === STATE.PAUSED) {
    // 暂停界面：「继续」回到战场；「退出」返回首页（中途退出：先把本局成绩并入成就数据，避免丢进度）
    if (handleZoomSliderDown(x, y)) return;   // 「暂停」左侧的视野缩放滑杆优先
    const c = pauseContinueGeom();
    if (inRect(x, y, c.cx, c.cy, c.w, c.h)) { state = STATE.PLAYING; return; }
    const e = pauseExitGeom();
    if (inRect(x, y, e.cx, e.cy, e.w, e.h)) { achCommitRun(); state = STATE.START; }
  } else if (state === STATE.GAME_OVER) {
    // 结算界面：「重来」重新开局；「退出」按钮返回首页（等奖励数字跳完才生效，与按钮显示同步）
    if (!settleGoldDone) return;
    const r = overRestartGeom();
    if (inRect(x, y, r.cx, r.cy, r.w, r.h)) { overRestart(); return; }
    const e = overExitGeom();
    if (inRect(x, y, e.cx, e.cy, e.w, e.h)) state = STATE.START;
  }
}

/* AI 接管期间：玩家数字键不再操作角色（技能 / 背包 / 切武器），避免两边抢同一个角色。
   注意：判据是“控制器真的接着（ZR.auto）且没被 F8 暂停（AI.on）”，
   不能只看 window.AI.on —— 它默认就是 true，页面一开就会把玩家按键全锁死。 */
function aiDriving() {
  try {
    if (window.ZR && window.ZR.auto && (!window.AI || window.AI.on !== false)) return true;
  } catch (e) { /* 静默 */ }
  return false;
}

function handleStateKeys(key) {
  if (state === STATE.START) {
    // 首页：Enter / 空格 → 进「选择玩法」子页；1/2/3/4 快捷直达对应玩法（经典 / 道具 / 攻城 / 暗夜）
    if (key === "enter" || key === " ") { modeSelScroll.scroll = 0; state = STATE.MODE_SELECT; }
    else if (key === "1") startRun("survival", "eye", "classic");
    else if (key === "2") { weaponSelectFor = "item"; state = STATE.WEAPON_SELECT; }
    else if (key === "3") startRun("survival", "eye", "siege");
    else if (key === "4") { weaponSelectFor = "night"; state = STATE.WEAPON_SELECT; }
  } else if (state === STATE.MODE_SELECT) {
    // 玩法选择子页：Enter 返回首页；1/2/3/4 直接选玩法；↑↓ 滚动列表
    if (key === "enter") state = STATE.START;
    else if (key === "1") startRun("survival", "eye", "classic");
    else if (key === "2") { weaponSelectFor = "item"; state = STATE.WEAPON_SELECT; }
    else if (key === "3") startRun("survival", "eye", "siege");
    else if (key === "4") { weaponSelectFor = "night"; state = STATE.WEAPON_SELECT; }
    else if (key === "arrowup") modeSelScroll.scroll = clamp(modeSelScroll.scroll - CONFIG.achievements.page.scrollStep, 0, modeSubMaxScroll(survivalModes().length));
    else if (key === "arrowdown") modeSelScroll.scroll = clamp(modeSelScroll.scroll + CONFIG.achievements.page.scrollStep, 0, modeSubMaxScroll(survivalModes().length));
  } else if (state === STATE.ACHIEVEMENTS) {
    // 成就页：Enter 返回首页；↑↓ 滚动列表（Esc 已彻底禁用，返回请点界面「返回」按钮）
    if (key === "enter") state = STATE.START;
    else if (key === "arrowup") achScroll = clamp(achScroll - CONFIG.achievements.page.scrollStep, 0, achMaxScroll());
    else if (key === "arrowdown") achScroll = clamp(achScroll + CONFIG.achievements.page.scrollStep, 0, achMaxScroll());
  } else if (state === STATE.SAVE) {
    // 存档页：Enter 返回首页
    if (key === "enter") { state = STATE.START; saveSetMsg("", true); }
  } else if (state === STATE.SKINS) {
    // 皮肤页：Enter 返回首页；↑↓ 滚动列表
    if (key === "enter") state = STATE.START;
    else if (key === "arrowup") skinScroll = clamp(skinScroll - CONFIG.skins.scrollStep, 0, skinMaxScroll());
    else if (key === "arrowdown") skinScroll = clamp(skinScroll + CONFIG.skins.scrollStep, 0, skinMaxScroll());
  } else if (state === STATE.EQUIP) {
    // 装备页：Enter 返回首页；↑↓ 滚动列表（两栏同步滚动）
    // 确认框显示时：Enter = 确认，其它键忽略（避免误触返回）
    if (buyConfirmId) {
      if (key === "enter") {
        const r = gadgetBuy(buyConfirmId);
        if (!r.ok) { buyConfirmId = null; equipSetMsg(r.msg); }
        else buyConfirmId = null;
      } else if (key === "backspace") {
        buyConfirmId = null;
      }
      return;
    }
    if (slotConfirmOn) {
      if (key === "enter") {
        const r = gadgetSlotUpgrade();
        if (!r.ok) { slotMsg = r.msg; slotMsgTimer = CONFIG.equipment.msgTime; }
        else slotConfirmOn = false;
      }
      return;
    }
    // R133：全文信息框打开时 → Esc / Backspace / Enter 先关信息框（不直接退回首页）
    if (descModal) {
      if (key === "escape" || key === "backspace" || key === "enter") closeDescModal();
      return;
    }
    if (key === "enter") { state = STATE.START; equipMsgTimer = 0; }
    else if (key === "arrowup" || key === "arrowdown") {
      const d = (key === "arrowup" ? -1 : 1) * CONFIG.equipment.scrollStep;
      for (const pane of ["w", "g"]) equipSetScroll(pane, clamp(equipScrollOf(pane) + d, 0, equipMaxScroll(pane)));
    }
  } else if (state === STATE.LEVEL_DETAIL) {
    // 武器升级子页：Enter / ↑ 升级、↓ 降级、Backspace 退回装备页（与界面按钮等价）
    if (key === "enter" || key === "arrowup") {
      const r = weaponLevelUp(equipUpWeapon);
      equipUpMsg = r.msg; equipUpMsgTimer = r.ok ? 0 : CONFIG.equipment.msgTime;
    } else if (key === "arrowdown") {
      const r = weaponLevelDown(equipUpWeapon);
      equipUpMsg = r.msg; equipUpMsgTimer = r.ok ? 0 : CONFIG.equipment.msgTime;
    } else if (key === "backspace") {
      state = STATE.EQUIP; equipUpMsgTimer = 0;
    }
  } else if (state === STATE.SCENE) {
    // 场景选择页：Enter / Backspace 返回玩法子页（R117：玩法卡片挪进子页，返回一层而不是直接回首页）
    if (key === "enter" || key === "backspace") state = STATE.MODE_SELECT;
  } else if (state === STATE.EXCHANGE) {
    // 晶标兑换页：Enter / Backspace 返回（兑换请点界面按钮，避免误触消耗晶标）
    if (key === "enter" || key === "backspace") {
      state = exchangeReturnState; exchangeReturnState = STATE.START; exchangeMsgTimer = 0;
    }
  } else if (state === STATE.RULES) {
    // 规则页：Enter 返回首页，左右方向键翻页
    if (key === "enter") state = STATE.START;
    else if (key === "arrowleft" && rulesPage > 0) rulesPage--;
    else if (key === "arrowright" && rulesPage < 2) rulesPage++;
  } else if (state === STATE.CONTROLS) {
    // 设置页：绑定监听中 → 捕获新按键（Esc 已彻底禁用：既不能取消，也不能被绑成按键）；
    // 下拉菜单展开时 Esc 收起菜单；否则 Enter 返回首页
    if (bindingAction) {
      if (key !== "escape") { keyBinds[bindingAction] = key; saveKeyBinds(); bindingAction = null; }
    } else if (settingDropdown) {
      if (key === "escape" || key === "enter") settingDropdown = null;
    } else if (key === "enter") {
      saveSettings();
      state = STATE.START;
    }
  } else if (state === STATE.WEAPON_SELECT) {
    // 武器选择页：1/2/3 快捷选择武器（返回请点界面「返回」按钮；Esc 已彻底禁用）
    if (["1", "2", "3"].includes(key)) startItemGame(Number(key) - 1);
  } else if (state === STATE.PLAYING && !aiDriving() && (playStyle === "classic" || playStyle === "siege") && weaponKeyMap()[key]) {
    // 经典玩法 / 攻城玩法：数字键切换到装备栏第 1/2/3 件武器（映射由 weaponKeyMap() 给出）；AI 接管时禁用
    player.weapon = weaponKeyMap()[key];
  } else if (state === STATE.PLAYING && !aiDriving() && inItemLike() && ["1", "2", "3"].includes(key)) {
    // 道具系玩法（道具 / 暗夜）：数字键使用背包中对应槽位的消耗品；AI 接管时禁用
    useInventorySlot(Number(key) - 1);
  } else if (state === STATE.LEVELUP && ["1", "2", "3"].includes(key)) {
    // 升级奖励：数字键选择
    chooseReward(Number(key) - 1);
  } else if (state === STATE.GAME_OVER && key === keyBinds.restart) {
    // 按重来键（默认 R，与结算界面「重来」按钮等价；等奖励数字跳完才生效）
    if (settleGoldDone) overRestart();
  } else if ((state === STATE.PLAYING || state === STATE.PAUSED) && (key === "+" || key === "=" || key === "-" || key === "_")) {
    // 视野缩放：+ 放大（看到更少、更近）/ - 拉远（看到更多、更远），与右下角滑杆同一套范围与步长
    zoomStep(key === "+" || key === "=" ? 1 : -1);
  } else if ((state === STATE.PLAYING || state === STATE.PAUSED) && key === keyBinds.pause) {
    // 暂停键（默认 P）：战场上暂停 ↔ 暂停界面继续（与右下角「暂停」按钮 / 「继续」按钮等价）
    // 仅在这两个状态生效：升级选奖励 / 结算 / 首页等界面不受影响
    state = state === STATE.PLAYING ? STATE.PAUSED : STATE.PLAYING;
  }
  // Esc 已彻底禁用（不参与任何状态切换）：
  //   暂停 / 继续走界面按钮；各页面返回走界面「返回」按钮；不进全屏也不退全屏。
}

/* ============================================================
 * 主循环 —— requestAnimationFrame + 固定时间步长 + 累积器
 * ============================================================ */
let lastTime = performance.now();
let accumulator = 0;

function frame(now) {
  // 先注册下一帧：即使本帧逻辑出现异常，渲染循环也不会中断
  requestAnimationFrame(frame);

  // 帧间隔（秒），钳制避免切后台后的大步长
  let dt = (now - lastTime) / 1000;
  lastTime = now;
  if (dt > 0.1) dt = 0.1;

  accumulator += dt;
  const step = CONFIG.loop.fixedStep; // 1/120s
  while (accumulator >= step) {
    update(step);
    accumulator -= step;
  }

  draw();
}
// 每日签到：本次启动若是新的一天，自动发放金点并在首页之上弹出提示卡
walletCheckSignIn();
// 成就追溯结算（启动时静默补发一次）：版本更新加了新成就后，老存档里早已达标的进度
// （如「大富翁」的 goldSpent）自动补解锁，保证首页成就页第一眼就是对的；
// 之后每次开局 startRun→reloadStorageState 还会再查一遍。
// ★ 必须放在主循环启动前、所有状态变量声明之后：progress() 会读 wave / playTime 等，提前调用会 TDZ 崩溃。
achRetroCrystals();     // R119：晶标成就按当前持有量补下限（再靠 checkAchievements(true) 静默补发）
// R148d：炼狱解锁启动追溯 —— 满级武器数已达标但旗标缺失（老存档 / 线下改动）时静默补上并落盘；
//   放在 checkAchievements(true) 之前 → 「新的开始」成就走静默补发，不在启动当刻弹卡。
//   之后每次开局 startRun→reloadStorageState 还会再查一遍（maybeUnlockPurgatory）。
if (!purgatoryUnlockedEver && purgatoryFullWeaponCount() >= CONFIG.purgatory.unlockFullWeapons) {
  purgatoryUnlockedEver = true;
  savePurgatory();
}
checkAchievements(true);
requestAnimationFrame(frame);

/* ============================================================
 * AI 外挂入口（追加在文件末尾；上面任何一行都没改）
 *   ZR.snapshot()  —— 看当前游戏状态
 *   ZR.attach(fn)  —— 让 fn(state) 接管，fn 返回 {move, aim, attack}
 *   ZR.testBot()   —— 最笨的测试 bot，只为验证"接口通不通"
 *   ZR.detach()    —— 交还控制
 *   左上角会有一条状态栏：出现"AI 接口 OK"就说明看得见游戏。
 * ============================================================ */
(function () {
  "use strict";

  const VERSION = "hook-3";
  let controller = null;
  let auto = false;
  let lastErr = null;

  const isPlaying = () => typeof state !== "undefined" && state === STATE.PLAYING;
  function num(v) { return typeof v === "number" && isFinite(v) ? v : 0; }

  function snapshot() {
    const p = typeof player !== "undefined" ? player : null;
    const es = typeof enemies !== "undefined" ? enemies : [];
    const bs = typeof enemyBullets !== "undefined" ? enemyBullets : [];
    /* 12/13 少苏批：四类另存容器的弹体也进快照（只按当前速度直线推演，不做反弹/加速建模） */
    const extraBullets = (function () {
      const out = [];
      const push = (b, vx, vy, r, dmg) => {
        if (!b || b.dead) return;
        out.push({ x: num(b.x), y: num(b.y), vx: num(vx), vy: num(vy), r: num(r), damage: num(dmg) });
      };
      try {
        if (typeof whaleFishes !== "undefined" && whaleFishes) {
          const F = (CONFIG.purgatory && CONFIG.purgatory.whale && CONFIG.purgatory.whale.fish) || {};
          for (const f of whaleFishes) {
            const sp = num(f.spd);
            push(f, Math.cos(num(f.ang)) * sp, Math.sin(num(f.ang)) * sp, f.r,
              (typeof f.hitDmg === "function") ? f.hitDmg() : num(F.damage));
          }
        }
        if (typeof voidBolts !== "undefined" && voidBolts) {
          const C = (CONFIG.night && CONFIG.night.anmian && CONFIG.night.anmian.voidShot) || {};
          for (const b of voidBolts) {
            const moving = b.stage === "move";
            const sp = moving ? Math.max(0, num(b.v0) - num(b.decel) * num(b.t)) : 0;
            push(b, num(b.dirX) * sp, num(b.dirY) * sp, moving ? num(b.r) : num(C.boomR),
              (typeof anmianDamage === "function") ? anmianDamage(num(C.dmg)) : num(C.dmg));
          }
        }
        if (typeof devourRocks !== "undefined" && devourRocks) {
          const C = (CONFIG.night && CONFIG.night.anmian && CONFIG.night.anmian.devour) || {};
          const v = (typeof darkVortex !== "undefined") ? darkVortex : null;
          for (const b of devourRocks) {
            let vx = 0, vy = 0;
            if (v) {
              const dx = num(v.x - b.x), dy = num(v.y - b.y), d = Math.hypot(dx, dy) || 1;
              vx = dx / d * num(C.pullSpeed); vy = dy / d * num(C.pullSpeed);
            }
            push(b, vx, vy, b.r, (typeof anmianDamage === "function") ? anmianDamage(num(C.dmg)) : num(C.dmg));
          }
        }
        if (typeof gongShots !== "undefined" && gongShots) {
          for (const b of gongShots) {
            push(b, b.vx, b.vy, b.r, (typeof b.hitDmg === "function") ? b.hitDmg() : 0);
          }
        }
      } catch (e) { /* 场景未初始化时静默 */ }
      return out;
    })();
    return {
      version: VERSION,
      state: typeof state !== "undefined" ? state : -1,
      playing: isPlaying(),
      score: num(typeof score !== "undefined" ? score : 0),
      wave: num(typeof wave !== "undefined" ? wave : 0),
      kills: num(typeof kills !== "undefined" ? kills : 0),
      player: p ? {
        x: num(p.x), y: num(p.y), vx: num(p.vx), vy: num(p.vy),
        hp: num(p.hp), maxHp: num(p.maxHpTotal || p.maxHp), r: num(p.r)
      } : null,
      stats: (function () {
        try {
          if (!p) return null;
          const C = (typeof CONFIG !== "undefined" && CONFIG) ? CONFIG : {};
          const W0 = (C.weapons && C.weapons.particle) ? C.weapons.particle : {};
          const md = p.mods || {};
          const baseSpeed = num(p.maxSpeed || 400);
          // 感知失真（12/08 三）：冷冻/湖面/水中都会改实际移速，AI 必须看到真值
          const chill = (typeof chillTimer !== "undefined" && chillTimer > 0) ? 1 : 0;
          const burn = (typeof burnTimer !== "undefined" && burnTimer > 0) ? 1 : 0;
          const poison = (typeof poisonTimer !== "undefined" && poisonTimer > 0) ? 1 : 0;
          let onLake = 0, inWater = 0;
          try { onLake = (typeof snowLakes !== "undefined" && snowLakes.length > 0 && typeof snowLakeAt === "function" && snowLakeAt(p.x, p.y)) ? 1 : 0; } catch (e) {}
          try { inWater = (typeof islands !== "undefined" && islands.length > 0 && typeof islandWaterAt === "function" && islandWaterAt(p.x, p.y)) ? 1 : 0; } catch (e) {}
          const chillSlow = num((C.buffs && C.buffs.chill && C.buffs.chill.slow) || 0.35);
          const lakeMult = num((C.scene && C.scene.snow && C.scene.snow.lakeSpeedMult) || 1);
          const waterMult = (function () {
            try {
              const I = (C.scene && C.scene.island) || {};
              const P0 = (C.player || {});
              const acc = num(I.waterAccel || 2000), dmp = num(I.waterDamping || 0.75);
              const acc0 = num(P0.acceleration || 2400), dmp0 = num(P0.damping || 0.86);
              const vw = acc * dmp / Math.max(1e-6, 1 - dmp);
              const vl = acc0 * dmp0 / Math.max(1e-6, 1 - dmp0);
              return Math.max(0.05, Math.min(1, vw / Math.max(1e-6, vl)));
            } catch (e) { return 0.41; }
          })();
          const speedMult = num(md.moveSpeedMult || 1) * (chill ? 1 - chillSlow : 1)
            * (onLake ? lakeMult : 1)
            * (inWater && !md.waterDragIgnore ? waterMult : 1);
          /* 真实稳态速度（12/10 少苏定）：移动是“加速度 + 帧阻尼”，
             v* = a·dt·d/(1−d)，远低于 maxSpeed。AI 推演必须用这个值；
             旧口径 baseSpeed×倍率会把路径与可达半径放大 ~1.63 倍。 */
          const accelCfg = num(((C.player || {}).acceleration) || 2400);
          const dampingCfg = num(((C.player || {}).damping) || 0.86);
          const accelNow = onLake ? num((((C.scene || {}).snow || {}).lakeAccel) || accelCfg)
            : (inWater ? num((((C.scene || {}).island || {}).waterAccel) || accelCfg) : accelCfg);
          const dampNow = onLake ? num((((C.scene || {}).snow || {}).lakeDamping) || dampingCfg)
            : (inWater ? num((((C.scene || {}).island || {}).waterDamping) || dampingCfg) : dampingCfg);
          // 这里只乘“非物理”倍率：水域/湖面的加速度与阻尼已经在 accelNow/dampNow 里
          const extraMult = num(md.moveSpeedMult || 1) * (chill ? 1 - chillSlow : 1) * (onLake ? lakeMult : 1);
          const steadyBase = accelNow * (1 / 60) * dampNow / Math.max(1e-6, 1 - dampNow);
          const speedSteady = num(Math.min(baseSpeed * extraMult, steadyBase * extraMult));
          return {
            speed: speedSteady,
            speedMax: num(baseSpeed * speedMult),
            dashMult: num((C.dash && C.dash.speedMult) || 4),
            fireCD: num((W0.interval || 0.125) / Math.max(0.05, num(md.fireRateMult || 1))),
            bulletSpeed: num((W0.bulletSpeed || 900) * num(md.particleSpeedMult || 1)),
            dmg: num((W0.damage || 6) + num(md.particleDmgBonus || 0)),
            armor: num(p.armorTotal != null ? p.armorTotal : num(md.armor || 0)),
            pierce: num(md.pierce || 0),
            fireRateMult: num(md.fireRateMult || 1),
            moveSpeedMult: num(md.moveSpeedMult || 1),
            kbMult: num(md.knockbackMult || 1),
            chill: chill, burn: burn, poison: poison, onLake: onLake, inWater: inWater,
            /* 防御性 buff 剩余时间：AI 用来避免“同一效果没结束又嗑一瓶” */
            ironSkin: num((typeof ironSkinTimer !== "undefined" ? ironSkinTimer : 0)),
            chillT: num((typeof chillTimer !== "undefined" ? chillTimer : 0)),
            rampage: num((typeof rampageTimer !== "undefined" ? rampageTimer : 0)),
            torch: num((typeof torchTimer !== "undefined" ? torchTimer : 0))
          };
        } catch (e) { return null; }
      })(),
      /* 推演用的敌人行为常量（从 CONFIG 读，AI 侧不写死） */
      cfg: (function () {
        try {
          const C = (typeof CONFIG !== "undefined" && CONFIG) ? CONFIG : {};
          return {
            chaser: { speed: num((C.chaser || {}).speed) },
            shooter: {
              speed: num((C.shooter || {}).speed),
              keep: num((C.shooter || {}).keepDistance) + num((C.shooter || {}).distanceSlack),
              interval: num((C.shooter || {}).fireInterval),
              bspeed: num((C.shooter || {}).bulletSpeed)
            },
            dasher: { speed: num((C.dasher || {}).speed) },
            titan: { speed: num((C.titan || {}).speed) },
            snowflake: {
              speed: num((C.snowflake || {}).maxSpeed),
              hover: num((C.snowflake || {}).hoverDist),
              interval: num((C.snowflake || {}).fireInterval),
              frostSpeed: num(((C.snowflake || {}).frost || {}).speed),
              frostRadius: num(((C.snowflake || {}).frost || {}).radius)
            },
            /* 麻痹电场（12/14 少苏定：AI 必须看见）：半径/减速倍率/每秒伤害/时长 */
            paralyze: {
              radius: num(((C.items || {}).paralyze || {}).radius),
              slowMult: num(((C.items || {}).paralyze || {}).slowMult),
              dps: num(((C.items || {}).paralyze || {}).dps),
              duration: num(((C.items || {}).paralyze || {}).duration)
            },
            knock: {
              force: num((C.weapons && C.weapons.particle && C.weapons.particle.knockback) || 60),
              scale: num((C.knockback && C.knockback.forceScale) || 750),
              dur: num((C.knockback && C.knockback.duration) || 0.4)
            }
          };
        } catch (e) { return null; }
      })(),
      enemies: es.map(function (e) {
        return {
          type: e && e.type ? String(e.type) : "?",
          id: (e && e.id != null) ? e.id : null,
          x: num(e.x), y: num(e.y), vx: num(e.vx), vy: num(e.vy),
          hp: num(e.hp), maxHp: num(e.maxHp), r: num(e.r), kb: num(e && e.kbResist),
          ft: num(e && e.fireTimer), bs: num(e && e.bulletSpeed)
        };
      }),
      enemyBullets: bs.map(function (b) {
        return { x: num(b.x), y: num(b.y), vx: num(b.vx), vy: num(b.vy), r: num(b.r), damage: num(b.damage), frost: !!(b.isFrost || b.frost) };
      }).concat(extraBullets),
      items: (typeof fieldItems !== "undefined" ? fieldItems : []).filter(function (it) { return it && !it.dead; }).map(function (it) {
        return { id: String(it.kind || "?"), kind: String(it.kind || "?"), x: num(it.x), y: num(it.y), age: num(it.age), consumable: !!it.isConsumable };
      }),
      inventory: (typeof invOrder !== "undefined" ? invOrder : []).map(function (k) {
        return { kind: String(k), count: num(typeof inventory !== "undefined" && inventory[k] ? inventory[k] : 0), consumable: true };
      }),
      invSlots: num((typeof CONFIG !== "undefined" && CONFIG.items && CONFIG.items.inventorySlots) ? CONFIG.items.inventorySlots : 3),
      view: {
        w: num((typeof W !== "undefined" ? W : 0) / (typeof viewZoom !== "undefined" && viewZoom > 0 ? viewZoom : 1)),
        h: num((typeof H !== "undefined" ? H : 0) / (typeof viewZoom !== "undefined" && viewZoom > 0 ? viewZoom : 1)),
        zoom: num(typeof viewZoom !== "undefined" ? viewZoom : 1)
      },
      arena: (typeof CONFIG !== "undefined" && CONFIG && CONFIG.arena) ? { w: CONFIG.arena.width, h: CONFIG.arena.height } : null,
      /* 麻痹电场（12/14 少苏定：AI 必须看见）：x,y=落点，r=半径，life=剩余秒数 */
      fields: (typeof shockFields !== "undefined" ? shockFields : []).map(function (f) {
        return { x: num(f.x), y: num(f.y), r: num(f.r), life: num(f.life) };
      })
    };
  }

  function toScreen(x, y) {
    return (typeof worldToScreen === "function") ? worldToScreen(x, y) : { x: 0, y: 0 };
  }

  function clearMove() {
    keys["w"] = false; keys["a"] = false; keys["s"] = false; keys["d"] = false;
    keys["arrowup"] = false; keys["arrowdown"] = false; keys["arrowleft"] = false; keys["arrowright"] = false;
  }
  function release() { clearMove(); mouse.left = false; window.__ZR_MOVE__ = null; window.__ZR_AIM__ = null; }
  function inv() {
    try { return (typeof invOrder !== "undefined" ? invOrder : []).map(function (k) { return { kind: String(k), count: (typeof inventory !== "undefined" ? (inventory[k] || 0) : 0) }; }); }
    catch (e) { return []; }
  }
  function useSlot(i) { try { if (typeof useInventorySlot === "function") useInventorySlot(i); } catch (e) {} }

  function apply(out) {
    if (!out) return;
    clearMove();
    const m = out.move;
    if (m && (m.x || m.y)) {
      if (m.x > 0.25) keys["d"] = true;
      else if (m.x < -0.25) keys["a"] = true;
      if (m.y > 0.25) keys["s"] = true;
      else if (m.y < -0.25) keys["w"] = true;
    }
    if (Array.isArray(out.keys)) {
      out.keys.forEach(function (k) { keys[String(k).toLowerCase()] = true; });
    }
    window.__ZR_MOVE__ = { x: m ? (m.x || 0) : 0, y: m ? (m.y || 0) : 0 };
    if (out.aim) {
      window.__ZR_AIM__ = { x: out.aim.x, y: out.aim.y };   // AI 专属瞄准通道
      const sp = toScreen(out.aim.x, out.aim.y);
      mouse.x = sp.x; mouse.y = sp.y;
    } else {
      window.__ZR_AIM__ = null;
    }
    mouse.left = !!out.attack;
  }

  function tick() {
    requestAnimationFrame(tick);
    if (!auto || !controller) return;
    if (!isPlaying()) { release(); return; }
    let out = null;
    try {
      out = controller(snapshot());
    } catch (err) {
      lastErr = String((err && err.stack) || err);
      auto = false;
      release();
      console.error("[ZR] 控制器出错，已自动交还控制：", err);
      return;
    }
    apply(out);
  }

  window.ZR = {
    version: VERSION,
    snapshot: snapshot,
    toScreen: toScreen,
    get auto() { return auto; },
    get error() { return lastErr; },
    attach: function (fn) {
      if (typeof fn !== "function") throw new Error("ZR.attach 需要一个函数 fn(state)");
      controller = fn; auto = true; lastErr = null;
      return true;
    },
    detach: function () { auto = false; controller = null; release(); return true; }
  };
  window.__ZR__ = window.ZR;   // 备用别名
  window.__ZR_ERRORS__ = window.__ZR_ERRORS__ || [];
  window.addEventListener("error", function (e) {
    try { window.__ZR_ERRORS__.push(String((e && (e.message || e.error)) || "error")); } catch (x) {}
  });
  window.addEventListener("unhandledrejection", function (e) {
    try { window.__ZR_ERRORS__.push("promise: " + String((e && e.reason) || "?")); } catch (x) {}
  });
  window.ZR.debug = function () {
    try {
      const s = snapshot();
      const info = {
        state: (typeof state !== "undefined" ? state : null),
        playing: isPlaying(), auto: auto, hasController: !!controller,
        moveInjected: window.__ZR_MOVE__ || null,
        player: s.player, enemies: (s.enemies || []).length,
        bullets: (s.enemyBullets || []).length, lastErr: lastErr
      };
      console.log("[ZR] debug", JSON.stringify(info));
      return info;
    } catch (e) { console.error("[ZR] debug failed", e); }
  };

  function testTick(s) {
    const p = s.player;
    if (!p || !s.enemies.length) return { move: { x: 0, y: 0 }, attack: false };
    let best = null, bd = 1e9;
    for (const e of s.enemies) {
      const d = Math.hypot(e.x - p.x, e.y - p.y);
      if (d < bd) { bd = d; best = e; }
    }
    const dx = best.x - p.x, dy = best.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    const keep = 320;
    const move = bd > keep ? { x: dx / len, y: dy / len } : { x: -dy / len, y: dx / len };
    return { move: move, aim: { x: best.x, y: best.y }, attack: true };
  }
  window.ZR.testBot = function () { return window.ZR.attach(testTick); };
  window.ZR.inv = function () {
    try { return (typeof invOrder !== "undefined" ? invOrder : []).map(function (k) { return { kind: String(k), count: (typeof inventory !== "undefined" ? (inventory[k] || 0) : 0) }; }); }
    catch (e) { return []; }
  };
  window.ZR.useSlot = function (i) { try { if (typeof useInventorySlot === "function") useInventorySlot(i); } catch (e) {} };

  /* ---- 道具使用样本记录器（少苏亲手打的样本） ---- */
  var ITEM_KEY = "ZR_ITEM_SAMPLES";
  var _ITEM_PEND = [];
  /* 各消耗品的实际生效期（秒）：窗截多长，决定测的是不是它真正起作用的那段
     12/14 少苏批准：麻痹电场持续 30 秒，窗口从 3 改 30（原来只量到前 3 秒，看不见它） */
  var WIN_OF = { potion: 2, bomb: 3, paralyze: 30, rampage: 3, ironskin: 30, magnet: 5, torch: 120, dive: 60 };
  var _HIST = [];            // 最近 35 秒的 250ms 采样：{t, hp, score, dmg, heal}
  var _lastH = null;         // 上一拍 {hp, dmg, score}
  var _healAcc = 0;          // 毛回血累计（hp 回升 + 本拍毛伤害反推）
  function _curDmg() { return (window.ZR && window.ZR._dmgIn) || 0; }
  function _curBlocked() { return (window.ZR && window.ZR._dmgBlocked) || 0; }
  function _snap1() { try { return snapshot(); } catch (e) { return null; } }
  /* 每 250ms 记一条：血量、分数、毛伤害累计、毛回血累计；换局（分数回落）清历史 */
  function _tickHist() {
    try {
      var s = _snap1(); if (!s || !s.player) return;
      var hp = s.player.hp || 0, sc = s.score || 0, dm = _curDmg(), bk = _curBlocked();
      if (_lastH) {
        if (sc < _lastH.score - 1) { _HIST.length = 0; }
        else {
          var hl = Math.max(0, (hp - _lastH.hp) + (dm - _lastH.dmg));
          if (hl > 0) _healAcc += hl;
        }
      }
      _lastH = { hp: hp, score: sc, dmg: dm, blk: bk };
      _HIST.push({ t: Date.now(), hp: hp, score: sc, dmg: dm, heal: _healAcc, blk: bk });
      var cut = Date.now() - 35000;
      while (_HIST.length && _HIST[0].t < cut) _HIST.shift();
    } catch (e) {}
  }
  function _near(snap, r) {
    try {
      var p = snap.player; if (!p) return 0;
      var n = 0;
      for (var i = 0; i < snap.enemies.length; i++) {
        var e = snap.enemies[i];
        if (Math.hypot(e.x - p.x, e.y - p.y) <= r) n++;
      }
      return n;
    } catch (e) { return 0; }
  }
  function _persistSample(rec) {
    try {
      var arr = JSON.parse(localStorage.getItem(ITEM_KEY) || "[]");
      for (var i = arr.length - 1; i >= 0; i--) {
        if (arr[i] && arr[i].ts === rec.ts) { arr[i] = rec; break; }
      }
      localStorage.setItem(ITEM_KEY, JSON.stringify(arr));
    } catch (e) {}
  }
  function recordItemUse(i) {
    try {
      var snap = _snap1(); if (!snap) return;
      var p = snap.player || {};
      var kindRaw = (typeof invOrder !== "undefined" && invOrder[i]) ? String(invOrder[i]) : "?";
      if (kindRaw === "?") { console.warn("[ZR] 空槽使用，不记样本 slot=" + i); return; }
      var now = Date.now();
      var win = WIN_OF[kindRaw] || 30;
      var maxHp = p.maxHp || 0, hp = p.hp || 0, sc = snap.score || 0, dm = _curDmg();
      var hpFrac = maxHp ? hp / maxHp : 1;
      var near = _near(snap, 400);
      /* 用前 30 秒基线：取最近一条“30 秒前或更早”的采样 */
      var base = null;
      for (var k = 0; k < _HIST.length; k++) {
        if (_HIST[k].t <= now - 30000) base = _HIST[k]; else break;
      }
      var hpTier = hpFrac < 0.3 ? 0 : (hpFrac < 0.6 ? 1 : 2);
      var thrTier = near <= 1 ? 0 : (near <= 3 ? 1 : 2);
      var rec = {
        ts: now,
        driver: (window.ZR && window.ZR.auto && (!window.AI || window.AI.on !== false)) ? "ai" : "user",
        wave: snap.wave || 0,
        kind: kindRaw,
        slot: i,
        window: win,
        hp: hp, maxHp: maxHp, hpFrac: Math.round(hpFrac * 1000) / 1000,
        near400: near,
        enemies: snap.enemies.length,
        bullets: snap.enemyBullets.length,
        score: sc,
        blocked: Math.round(_curBlocked() * 10) / 10,
        picked0: (window.ZR && window.ZR._picked) || 0,
        x: Math.round(p.x || 0), y: Math.round(p.y || 0),
        /* 原口径的桶先留着，离线可以重分桶（原始量都存了） */
        hpTier: hpTier, thrTier: thrTier, bucket: hpTier * 3 + thrTier,
        /* 用前 30 秒基线（preSpan 不足 30 秒时这些是缩短的窗口，不是 30 秒） */
        preSpan: base ? Math.round((now - base.t) / 1000) : 0,
        preScore: base ? (sc - base.score) : null,
        preDmg: base ? (dm - base.dmg) : null,
        preHeal: base ? (Math.round((_healAcc - base.heal) * 10) / 10) : null,
        preHp: base ? base.hp : null,
        /* 腾槽线索：用之前格子满没满、仓库里是哪几件 */
        slotFull: !!(typeof invOrder !== "undefined" && invOrder.length >= CONFIG.items.inventorySlots),
        kinds0: (typeof invOrder !== "undefined") ? invOrder.slice() : []
      };
      var arr = [];
      try { arr = JSON.parse(localStorage.getItem(ITEM_KEY) || "[]"); } catch (e2) { arr = []; }
      arr.push(rec);
      while (arr.length > 500) arr.shift();
      localStorage.setItem(ITEM_KEY, JSON.stringify(arr));
      _ITEM_PEND.push({ rec: rec, due: now + win * 1000,
        hp0: hp, score0: sc, dmg0: dm, heal0: _healAcc, blk0: _curBlocked(), wave0: rec.wave,
        picked0: (window.ZR && window.ZR._picked) || 0 });
      console.log("[ZR] 记下一条道具样本", rec);
    } catch (e) { console.warn("[ZR] 记录道具样本失败", e); }
  }
  /* 到点收一次结果：毛伤害/毛回血、得分变化、存活、换局、腾槽 */
  function _sampleAfter() {
    if (!_ITEM_PEND.length) return;
    var now = Date.now();
    var s = null;
    for (var k = _ITEM_PEND.length - 1; k >= 0; k--) {
      var q = _ITEM_PEND[k];
      if (now < q.due) continue;
      try {
        s = s || _snap1();
        if (!s || !s.player) continue;
        var rec = q.rec, p1 = s.player;
        var hp1 = p1.hp || 0, sc1 = s.score || 0, dm1 = _curDmg();
        rec.hp1 = hp1;
        rec.score1 = sc1;
        rec.dmgWin = Math.round((dm1 - q.dmg0) * 10) / 10;
        rec.healWin = Math.round((_healAcc - q.heal0) * 10) / 10;
        rec.blockedWin = Math.round((_curBlocked() - q.blk0) * 10) / 10;
        rec.pulled = ((window.ZR && window.ZR._picked) || 0) - (q.picked0 || 0);
        rec.dScore = sc1 - q.score0;
        rec.dHp = Math.round((hp1 - q.hp0) * 10) / 10;
        rec.alive = hp1 > 0;
        rec.wave1 = s.wave || 0;
        rec.crossRun = (rec.wave1 < rec.wave) || (rec.dScore < -1) || !rec.alive;
        rec.kinds1 = (typeof invOrder !== "undefined") ? invOrder.slice() : [];
        rec.forcedSwap = !!(rec.slotFull && rec.kinds1.length > 0 &&
          rec.kinds1.some(function (kk) { return rec.kinds0.indexOf(kk) < 0; }));
        _persistSample(rec);
      } catch (e) {}
      _ITEM_PEND.splice(k, 1);
    }
  }
  try { setInterval(function () { _tickHist(); _sampleAfter(); }, 250); } catch (e) {}

  var _origUseInv = (typeof useInventorySlot === "function") ? useInventorySlot : null;
  if (_origUseInv) {
    useInventorySlot = function (i) {
      try { recordItemUse(i); } catch (e) {}
      return _origUseInv.apply(null, arguments);
    };
  }

  window.ZR.itemSamples = function () {
    try { return JSON.parse(localStorage.getItem(ITEM_KEY) || "[]"); } catch (e) { return []; }
  };
  window.ZR.clearItemSamples = function () { try { localStorage.removeItem(ITEM_KEY); return true; } catch (e) { return false; } };
  window.ZR.exportItemSamples = function () {
    var data = JSON.stringify(window.ZR.itemSamples(), null, 1);
    try { navigator.clipboard.writeText(data); } catch (e) {}
    console.log("[ZR] 道具样本已复制到剪贴板：", data);
    return data;
  };

  window.addEventListener("load", function () {
    try {
      var btn = document.createElement("button");
      btn.textContent = "导出道具样本";
      btn.style.cssText = "position:fixed;left:12px;top:204px;z-index:99999;padding:4px 10px;border-radius:6px;border:1px solid #4ea;background:rgba(0,0,0,.6);color:#9fe;font:12px Consolas,monospace;cursor:pointer";
      btn.onclick = function () { window.ZR.exportItemSamples(); btn.textContent = "已复制 " + window.ZR.itemSamples().length + " 条"; };
      document.body.appendChild(btn);
      var btn2 = document.createElement("button");
      btn2.textContent = "清空道具样本";
      btn2.style.cssText = "position:fixed;left:12px;top:284px;z-index:99999;padding:4px 10px;border-radius:6px;border:1px solid #a66;background:rgba(40,10,10,.7);color:#fbb;font:12px Consolas,monospace;cursor:pointer";
      btn2.onclick = function () {
        if (!confirm("清空已记录的道具样本？")) return;
        window.ZR.clearItemSamples();
        btn2.textContent = "已清空";
        setTimeout(function () { btn2.textContent = "清空道具样本"; }, 1200);
      };
      document.body.appendChild(btn2);
    } catch (e) {}
  });

  /* 状态条：不用按 F12，开局看一眼左上角就知道接口通没通 */
  let hud = null;
  function ensureHud() {
    if (hud && hud.parentNode) return hud;
    hud = document.createElement("div");
    hud.style.cssText = "position:fixed;left:8px;top:8px;z-index:99999;padding:4px 8px;border-radius:6px;" +
      "background:rgba(0,0,0,.55);color:#8ef;font:12px/1.5 Consolas,monospace;pointer-events:none;white-space:pre";
    document.body.appendChild(hud);
    return hud;
  }
  setInterval(function () {
    try {
      const d = ensureHud();
      if (!isPlaying()) { d.textContent = "AI 接口 OK · 未开局（按 ZR.testBot 试一次）"; return; }
      const s = snapshot();
      d.textContent = "AI 接口 OK · 敌 " + s.enemies.length + " · 弹 " + s.enemyBullets.length +
        " · 波 " + s.wave + (auto ? " · 接管中" : "");
    } catch (e) { /* 静默 */ }
  }, 500);

  requestAnimationFrame(tick);
  console.log("[ZR] 钩子已挂载 v" + VERSION + "：ZR.snapshot() / ZR.attach(fn) / ZR.testBot() / ZR.detach()");
})();



/* =====================================================================
   训练模式（hook-3）：只改难度参数、不碰原版逻辑
   - URL 带 ?train=1 或游戏中按 F9 切换
   - 开时把"起步难、爬升缓"的参数压进 CONFIG（关时原样还原）
   - 每局结束自动记一条日志到 localStorage["ZR_TRAIN_RUNS"]，控制台可看 ZR.runs
   ===================================================================== */
(function () {
  if (!window.ZR || typeof CONFIG === "undefined") return;
  var TRAIN = {
    wave: { interWaveDelay: 2, maxOnScreen: 24, spawnInterval: 0.4, growthPerWave: 0.8, enemyGrowthPerWave: 0.045 },
    player: { maxHp: 150, regenInterval: 1.5 }
  };
  var on = false, backup = null, wasPlaying = false, t0 = 0, runs = [];
  function apply(want) {
    if (want === on) return;
    if (want) {
      backup = { wave: Object.assign({}, CONFIG.wave), player: Object.assign({}, CONFIG.player) };
      Object.assign(CONFIG.wave, TRAIN.wave);
      Object.assign(CONFIG.player, TRAIN.player);
    } else if (backup) {
      Object.assign(CONFIG.wave, backup.wave);
      Object.assign(CONFIG.player, backup.player);
    }
    on = want;
    // 训练模式开关同时决定 AI 接不接管
    try {
      if (on) {
        if (window.AI && window.AI.attach) window.AI.attach();
        try {
          if (typeof isPlaying === "function" && !isPlaying() && typeof startRun === "function") {
            var a0 = (typeof lastArgs !== "undefined" && lastArgs) ? lastArgs : ["survival", "eye", "classic"];
            startRun(a0[0], a0[1], a0[2]);
            console.log("[ZR] 训练模式已开，自动开局", a0);
          }
        } catch (e) {}
      }
      else { if (window.AI && window.AI.detach) window.AI.detach(); if (window.ZR && window.ZR.detach) {} }
    } catch (e) {}
    console.log("[ZR] train mode", on ? "ON" : "OFF");
    try { localStorage.setItem("ZR_TRAIN_ON", on ? "1" : "0"); } catch (e) {}
  }
  // 记住玩家自己开的那一局是什么模式/风格（道具 / 经典 / 其他），重开时原样沿用
  var lastArgs = null;
  (function () {
    try {
      var _sr = startRun;
      startRun = function (m, b, s) {
        if (m !== undefined) lastArgs = [m, b, s];
        return _sr.apply(null, arguments);
      };
    } catch (e) { console.warn("[ZR] startRun 包装失败", e); }
  })();
  function start() {
    try {
      if (typeof startRun !== "function") return;
      if (lastArgs) startRun(lastArgs[0], lastArgs[1], lastArgs[2]);
      else startRun("survival", "eye", "classic");
    } catch (e) { console.warn("[ZR] auto start failed", e); }
  }
  window.addEventListener("keydown", function (e) {
    if (e.key === "F9") {
      e.preventDefault();
      apply(!on);
      if (on && state !== STATE.PLAYING) start();
    }
  });
  var auto = location.search.indexOf("train=1") >= 0;
  if (auto) apply(true);   // 只调难度，不自动开局；开局仍由玩家点开始 / F9

  // 右上角一个可见按钮（F9 之外的第二入口）
  var btn = document.createElement("button");
  btn.textContent = "训练模式：关";
  btn.style.cssText = "position:fixed;left:12px;top:44px;z-index:99999;padding:8px 14px;border-radius:9px;" +
    "border:1px solid #3f9e6a;background:rgba(8,14,18,.82);color:#9fe;font:13px/1.2 Consolas,monospace;cursor:pointer";
  btn.onclick = function () {
    apply(!on);
    if (on && state !== STATE.PLAYING) start();
  };
  setTimeout(function () { document.body.appendChild(btn); }, 600);

  // 自检按钮：不打开 F12 也能看状态，结果直接显示在屏幕上
  var chk = document.createElement("button");
  chk.textContent = "自检";
  chk.style.cssText = "position:fixed;left:12px;top:84px;z-index:99999;padding:8px 14px;border-radius:9px;" +
    "border:1px solid #3f6a9e;background:rgba(8,14,18,.82);color:#9cf;font:13px/1.2 Consolas,monospace;cursor:pointer";
  chk.onclick = function () {
    var box = document.getElementById("__zr_box");
    if (!box) {
      box = document.createElement("pre");
      box.id = "__zr_box";
      box.style.cssText = "position:fixed;left:12px;top:250px;z-index:100000;max-width:46vw;max-height:60vh;overflow:auto;" +
        "margin:0;padding:10px 12px;border-radius:9px;border:1px solid #2d4a5e;background:rgba(0,0,0,.86);" +
        "color:#9ef;font:12px/1.5 Consolas,monospace;white-space:pre-wrap";
      document.body.appendChild(box);
      box.onclick = function () { box.remove(); };
    }
    var info;
    try {
      var s = ZR.snapshot();
      info = {
        state: (typeof state !== "undefined" ? state : null),
        playing: (typeof state !== "undefined" && state === STATE.PLAYING),
        auto: !!(window.AI && window.AI.on), aiLoaded: !!window.__AI_LOADED__, moveInjected: window.__ZR_MOVE__ || null, errors: (window.__ZR_ERRORS__ || []).slice(-3),
        player: s.player, enemies: (s.enemies || []).length,
        bullets: (s.enemyBullets || []).length,
        items: (s.items || []).length, view: s.view,
        aiOn: !!(window.AI && window.AI.on), aiFrames: (window.AI && window.AI.frames) || 0,
        lastErr: ZR.error || null
      };
      box.textContent = JSON.stringify(info, null, 1);
      try { navigator.clipboard.writeText(box.textContent); } catch (e) {}
    } catch (e) {
      box.textContent = "自检失败：" + e;
    }
  };
  setTimeout(function () { document.body.appendChild(chk); }, 700);
  setTimeout(function () {
    if (window.AI) return;
    var warn = document.createElement("div");
    warn.style.cssText = "position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:100001;padding:10px 16px;" +
      "border-radius:9px;border:1px solid #a33;background:rgba(60,0,0,.9);color:#fbb;font:14px/1.4 Microsoft YaHei,sans-serif";
    warn.textContent = "AI 脚本没加载成功（ai-player.js）——去看控制台第一条红色报错";
    document.body.appendChild(warn);
  }, 2500);
  setInterval(function () {
    btn.textContent = "训练模式：" + (on ? "开" : "关");
    btn.style.borderColor = on ? "#e8b84a" : "#3f9e6a";
    btn.style.color = on ? "#ffd479" : "#9fe";
  }, 400);
  setInterval(function () {
    var playing = state === STATE.PLAYING;
    if (playing && !wasPlaying) t0 = performance.now();
    if (!playing && wasPlaying && on) {
      var dur = (performance.now() - t0) / 1000;
      var rec = { wave: wave, sec: Math.round(dur * 10) / 10, score: (typeof score === "number" ? score : null), at: new Date().toISOString() };
      runs.push(rec);
      try {
        var old = JSON.parse(localStorage.getItem("ZR_TRAIN_RUNS") || "[]");
        old.push(rec);
        localStorage.setItem("ZR_TRAIN_RUNS", JSON.stringify(old.slice(-500)));
      } catch (e) {}
      console.log("[ZR] run", rec);
    }
    wasPlaying = playing;
  }, 200);
  ZR.train = function (v) { apply(v === undefined ? !on : !!v); return on; };
  ZR.trainOn = function () { return on; };
  ZR.start = start;   // 供自动重开调用（原来它不在同一作用域，调 start() 直接 ReferenceError）
  ZR.runs = runs;
  ZR.log = function () {
    try { console.log(JSON.stringify(JSON.parse(localStorage.getItem("ZR_TRAIN_RUNS") || "[]"), null, 0)); } catch (e) {}
  };
})();


/* 训练模式挂机：AI 死了自动重开，攒局数（只在 train 模式开启时工作） */
(function () {
  if (!window.ZR || !ZR.trainOn) return;
  var lastPlay = 0, lastStart = 0, sawPlaying = false, wasPlaying = false;
  setInterval(function () {
    try {
      if (!ZR.trainOn()) { sawPlaying = false; return; }
      var playing = state === STATE.PLAYING;
      if (playing) { lastPlay = performance.now(); sawPlaying = true; }
      // 只有"这一局真的打过"才允许自动重开；菜单里绝不自己开局
      if (!sawPlaying || playing) { wasPlaying = playing; return; }
      var now = performance.now();
      if (now - lastPlay < 1800 || now - lastStart < 4000) return;
      lastStart = now;
      if (window.ZR && window.ZR.start) window.ZR.start();
      else throw new Error("ZR.start missing");
      console.log("[ZR] auto-restart" + (lastArgs ? " (" + lastArgs.join("/") + ")" : ""));
    } catch (e) { try { ZR.lastAutoErr = String(e && e.message || e); console.warn("[ZR] auto-restart 失败", e); } catch (_) {} }
  }, 500);
})();










