/**
 * ============================================================
 *  点位数据中心 —— 全站唯一的数据源
 * ============================================================
 *
 * 【如何新增一个点位】（不需要改任何页面代码）
 *   1. 在下方 LINEUPS 数组里，复制一整段 { ... }，粘贴到末尾。
 *   2. 改 id（必须唯一，只能用英文小写、数字、短横线，它会变成网址 /lineup/你的id）。
 *   3. 改 map / area / type / title / summary / cookTime(手雷) / charge&bounces(电箭) / tip / source / steps。
 *   4. 保存。网页会自动出现新卡片。
 *
 * 【如何放入真实游戏截图】
 *   1. 在 public/images/lineups/ 下新建一个以 id 命名的文件夹，例如 public/images/lineups/space2-ceo-baffle-grenade/
 *   2. 放入三张截图，命名 stand.webp / aim.webp / land.webp
 *   3. 把对应点位 steps 里的 image 改成 "/images/lineups/你的id/stand.webp" 等
 *      （路径以 / 开头，不要写 public）
 *   4. 图片建议：横图 16:9，WebP 格式，单张控制在 100KB 以内（手机秒开）。
 */

/** 地图名称。新增地图时在这里加一项即可，筛选栏会自动出现 */
export const MAPS = ["零号大坝", "长弓溪谷", "航天基地", "巴克什", "潮汐监狱", "核电站AZ3"] as const;
export type MapName = (typeof MAPS)[number];

/** 每张地图的细分区域（二级筛选）。末尾统一留“其他”兜底，随时可增删改名 */
export const MAP_AREAS: Record<MapName, readonly string[]> = {
  零号大坝: ["行政楼", "水泥厂", "变电站", "游客中心", "军营", "其他"],
  长弓溪谷: ["酒店", "雷达站", "阿米娅小镇", "牧场", "火车站", "其他"],
  航天基地: ["中控", "宿舍", "蓝室", "黑室", "黑室连廊", "浮力", "浮力连廊", "离心", "总裁", "其他"],
  巴克什: ["巴别塔", "浴场", "博物馆", "集市", "蓝汀旅馆", "其他"],
  潮汐监狱: ["核心区", "典狱长室", "医疗区", "外围码头", "其他"],
  核电站AZ3: ["反应堆", "主控室", "其他"],
};

/** 道具类型。新增道具时在这里加一项即可，筛选栏会自动出现 */
export const LINEUP_TYPES = ["电箭", "探测箭", "手雷", "电刺", "燃烧弹", "虎蹲炮"] as const;
export type LineupType = (typeof LINEUP_TYPES)[number];

/** 三步图文流中的某一步 */
export interface LineupStep {
  /** 图片路径（以 / 开头，对应 public 目录） */
  image: string;
  /** 这一步的文字说明 */
  text: string;
}

export interface Lineup {
  /** 唯一标识，同时是详情页网址 */
  id: string;
  map: MapName;
  /** 地图细分区域（可选，建议与 MAP_AREAS 对应；不填则自动归入“其他”） */
  area?: string;
  type: LineupType;
  /** 点位名称，例如“总裁外打里：挡板后瞬爆雷” */
  title: string;
  /** 起手 → 落点 的一句话简述 */
  summary: string;
  /** 蓄力格数（可选，仅电箭/探测箭等支持蓄力的道具填写） */
  charge?: number;
  /** 反弹次数（电箭/探测箭适用：0 = 不反弹，1 = 反弹 1 次；其他道具不填） */
  bounces?: 0 | 1;
  /** 温雷出手时机（仅手雷适用，直接显示在标签上，例如 "剩 2 秒出手"、"掐 1.3 秒出手"；其他道具不填） */
  cookTime?: string;
  /** 一句话要点 */
  tip: string;
  /** 参考来源 / 原作者署名（可选，仅在详情页底部展示，不参与搜索） */
  source?: string;
  /** 三步图文流：站位 → 瞄点 → 落点效果 */
  steps: {
    stand: LineupStep;
    aim: LineupStep;
    land: LineupStep;
  };
}

export const LINEUPS: Lineup[] = [
  {
    id: "space2-ceo-baffle-grenade",
    map: "航天基地",
    area: "总裁",
    type: "手雷",
    title: "总裁外打里：挡板后瞬爆雷",
    summary: "浮力走廊白箱前起手 → 瞬爆总裁室内金色挡板后",
    cookTime: "掐 1.3 秒出手",
    tip: "站在浮力走廊白色蓝带 HAAVK 货箱前贴住箱子黑条，准星瞄向绿植上方金色灯带下的通风口区域，掐 1.3 秒丢出。",
    source: "B 站《【航天2.0】总裁外打里道具焚决》（BV1V7NMzrEP6）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-baffle-grenade/stand.webp",
        text: "来到浮力走廊，贴住白色蓝带 HAAVK 货箱表面的黑条位置站定。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-baffle-grenade/aim.webp",
        text: "准星瞄向绿植墙上方金色灯带下方的通风口区域，温雷掐 1.3 秒丢出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-baffle-grenade/land.webp",
        text: "手雷在总裁室内金色立面挡板后方瞬爆，清掉挡板后架枪位。",
      },
    },
  },
  {
    id: "space2-ceo-safe-grenade",
    map: "航天基地",
    area: "总裁",
    type: "手雷",
    title: "总裁外打里：任务保险后瞬爆雷",
    summary: "棕色皮沙发前蹲姿起手 → 瞬爆任务大保险柜后",
    cookTime: "掐 1.8 秒出手",
    tip: "抵住棕色皮沙发靠垫前侧蹲下，准星对准绿植上方通风百叶窗格下沿中心，掐 1.8 秒出手。",
    source: "B 站《【航天2.0】总裁外打里道具焚决》（BV1V7NMzrEP6）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-safe-grenade/stand.webp",
        text: "抵住棕色皮沙发扶手/靠垫前侧蹲下站位。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-safe-grenade/aim.webp",
        text: "准星对准绿植上方横框（通风窗格）下沿中心位置，温雷掐 1.8 秒出手。",
      },
      land: {
        image: "/images/lineups/space2-ceo-safe-grenade/land.webp",
        text: "手雷落在总裁室内绿色任务大保险柜附近引爆，覆盖保险后掩体。",
      },
    },
  },
  {
    id: "space2-ceo-desk-grenade",
    map: "航天基地",
    area: "总裁",
    type: "手雷",
    title: "总裁外打里：办公桌后瞬爆雷",
    summary: "棕色沙发左侧站立起手 → 瞬爆落地窗旁办公桌后",
    cookTime: "掐 2 秒出手",
    tip: "抵住棕色沙发左侧边缘站立（不用蹲下），白点准星对准上方亮色通风窗格下沿中心，掐 2 秒或 2.2 秒丢出。",
    source: "B 站《【航天2.0】总裁外打里道具焚决》（BV1V7NMzrEP6）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-desk-grenade/stand.webp",
        text: "抵住棕色皮沙发左侧边缘站立（保持站姿，不用蹲下）。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-desk-grenade/aim.webp",
        text: "白点准星对准上方亮色通风窗格框下沿中心，温雷掐 2 秒（或 2.2 秒）丢出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-desk-grenade/land.webp",
        text: "手雷瞬爆覆盖总裁室落地窗旁办公桌后方位置。",
      },
    },
  },
  {
    id: "space2-ceo-elevator-grenade",
    map: "航天基地",
    area: "总裁",
    type: "手雷",
    title: "总裁里打外：电梯前墙瞬爆雷",
    summary: "总裁内弹药箱旁起手 → 穿通风口瞬爆电梯前哈弗克墙",
    cookTime: "掐 2 秒左右出手",
    tip: "抵住总裁室内弹药箱面向墙上通风口，让手雷抛物线穿过通风口偏右位置，掐 2 秒左右出手。",
    source: "B 站《【航天2.0】总裁里打外道具焚决》（BV1v1AvzJEgs）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-elevator-grenade/stand.webp",
        text: "在总裁室内抵住弹药箱旁站位，面向墙上方通风口。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-elevator-grenade/aim.webp",
        text: "将白色抛物线对准通风口右侧穿出，温雷掐 2 秒左右出手。",
      },
      land: {
        image: "/images/lineups/space2-ceo-elevator-grenade/land.webp",
        text: "手雷落在总裁外电梯前 HAAVK 墙面位置瞬爆，压制电梯口架点敌人。",
      },
    },
  },
  {
    id: "space2-ceo-right-sofa-grenade",
    map: "航天基地",
    area: "总裁",
    type: "手雷",
    title: "总裁里打外：外侧右沙发瞬爆雷",
    summary: "踩箱右探头起手 → 穿百叶窗格瞬爆总裁外右沙发",
    cookTime: "掐 2 秒出手",
    tip: "在总裁室内踩住箱子边缘右探头，抛物线穿过上方打开的通风百叶窗格，掐 2 秒丢出清外侧右沙发。",
    source: "B 站《【航天2.0】总裁里打外道具焚决》（BV1v1AvzJEgs）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-right-sofa-grenade/stand.webp",
        text: "在总裁室内踩住箱子边缘向右侧探头站定，准备掏雷。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-right-sofa-grenade/aim.webp",
        text: "抛物线穿过上方打开的通风百叶窗格，温雷掐 2 秒丢出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-right-sofa-grenade/land.webp",
        text: "手雷精准落在总裁外右侧沙发位置瞬爆，清掉沙发后老六位。",
      },
    },
  },
  {
    id: "space2-black-backdoor-grenade",
    map: "航天基地",
    area: "黑室",
    type: "手雷",
    title: "黑室后门：架子后瞬爆雷",
    summary: "黑室后门黑帘后起手 → 越帘瞬爆门内架子后",
    cookTime: "剩约 2.2 秒出手",
    tip: "贴住黑室后门黑色防弹帘站位，掐 2.5–3 秒（倒计时剩约 2.2 秒）让白色抛物线越过黑帘上沿并落到门内绿色墙面即可出手。",
    source: "B 站《【航天2.0】黑室 道具全解析》（BV1d97z6nEeg）",
    steps: {
      stand: {
        image: "/images/lineups/space2-black-backdoor-grenade/stand.webp",
        text: "站在黑室后门黑色防弹隔挡后贴住站位，面向门框上方绿色墙体。",
      },
      aim: {
        image: "/images/lineups/space2-black-backdoor-grenade/aim.webp",
        text: "温雷使白色抛物线越过黑帘上沿落入绿色墙面区域，剩约 2.2 秒时出手。",
      },
      land: {
        image: "/images/lineups/space2-black-backdoor-grenade/land.webp",
        text: "手雷落在黑室后门内架子后方地面瞬爆，覆盖架后架枪位。",
      },
    },
  },
  {
    id: "space2-black-command-grenade",
    map: "航天基地",
    area: "黑室",
    type: "手雷",
    title: "黑室二楼：指挥室掩体瞬爆雷",
    summary: "二楼楼梯台阶起手 → 越玻璃栏杆炸指挥室掩体后",
    cookTime: "剩 2 秒左右出手",
    tip: "站在黑室二楼楼梯台阶处，抛物线越过右侧玻璃栏杆打进 COMMAND ROOM 门内右侧绿色墙面，温雷至剩 2 秒左右出手。",
    source: "B 站《【航天2.0】黑室 道具全解析》（BV1d97z6nEeg）",
    steps: {
      stand: {
        image: "/images/lineups/space2-black-command-grenade/stand.webp",
        text: "站在黑室二楼楼梯台阶处，正对 COMMAND ROOM 门口与内部绿墙。",
      },
      aim: {
        image: "/images/lineups/space2-black-command-grenade/aim.webp",
        text: "抛物线越过右侧玻璃栏杆瞄准门内右侧绿墙，温雷至剩 2 秒左右出手。",
      },
      land: {
        image: "/images/lineups/space2-black-command-grenade/land.webp",
        text: "手雷落入指挥室内部黄色梯子与黑色掩体后方瞬爆。",
      },
    },
  },
  {
    id: "space2-blue-midbox-grenade",
    map: "航天基地",
    area: "蓝室",
    type: "手雷",
    title: "蓝室进攻：中段箱子后瞬爆雷",
    summary: "H1 外侧黑箱旁起手 → 抛物线延伸进门炸中段箱后",
    cookTime: "剩 2 秒左右出手",
    tip: "站在 H1 外侧黑色集装箱旁，将抛物线从右往左延伸进 H1 正门门框上方，温雷至剩 2 秒左右出手，实战命中率极高。",
    source: "B 站《【航天2.0】新版本蓝室进攻 道具教学》（BV1Z4dBBCEMD）",
    steps: {
      stand: {
        image: "/images/lineups/space2-blue-midbox-grenade/stand.webp",
        text: "站在 H1 COMPACT RANGE 外侧黑色集装箱与叠放黑箱旁，面向正门。",
      },
      aim: {
        image: "/images/lineups/space2-blue-midbox-grenade/aim.webp",
        text: "瞄准 H1 门框上方右侧让抛物线延伸进门内，温雷至剩 2 秒左右出手。",
      },
      land: {
        image: "/images/lineups/space2-blue-midbox-grenade/land.webp",
        text: "手雷在蓝室中段箱子后瞬间引爆，直接清掉箱后架枪位。",
      },
    },
  },
  {
    id: "space2-blue-keycard-grenade",
    map: "航天基地",
    area: "蓝室",
    type: "手雷",
    title: "蓝室进攻：刷卡房桌后瞬爆雷",
    summary: "H1 外绿边货柜通道起手 → 温雷走一步炸刷卡房桌后",
    cookTime: "剩 2.5 秒走步出手",
    tip: "站在 H1 外侧绿边货柜与黑箱之间通道，抛物线向门口右侧拐入室内，温雷至剩 2.5 秒往前走一步丢出。",
    source: "B 站《【航天2.0】新版本蓝室进攻 道具教学》（BV1Z4dBBCEMD）",
    steps: {
      stand: {
        image: "/images/lineups/space2-blue-keycard-grenade/stand.webp",
        text: "站在 H1 外侧绿边货柜与左侧黑色集装箱之间的通道处手持手雷。",
      },
      aim: {
        image: "/images/lineups/space2-blue-keycard-grenade/aim.webp",
        text: "瞄准 H1 门口上方偏右使抛物线拐入室内，温雷至剩 2.5 秒走一步丢出。",
      },
      land: {
        image: "/images/lineups/space2-blue-keycard-grenade/land.webp",
        text: "手雷精确在刷卡房内办公桌与转椅后方引爆。",
      },
    },
  },
  {
    id: "space2-central-platform-grenade",
    map: "航天基地",
    area: "中控",
    type: "手雷",
    title: "中控防守：对面站台架枪位瞬爆雷",
    summary: "中控矮台方箱旁起手 → 穿裂纹墙窗洞炸对面站台",
    cookTime: "剩 2 秒出手",
    tip: "站在中控楼内侧黑色矮台方箱旁，向裂纹墙体右上方窗口处抬手让抛物线穿过通道，倒计时剩 2 秒出手炸对面站台架枪位。",
    source: "B 站《【航天2.0】中控楼防守与西大炸宿舍雷》（BV1xCFPzzEbk）",
    steps: {
      stand: {
        image: "/images/lineups/space2-central-platform-grenade/stand.webp",
        text: "站在中控楼内侧黑色矮台/方箱旁，斜向面对破损裂纹墙体方向。",
      },
      aim: {
        image: "/images/lineups/space2-central-platform-grenade/aim.webp",
        text: "向裂纹墙体右上方窗口抬手穿过通道，倒计时剩 2 秒出手。",
      },
      land: {
        image: "/images/lineups/space2-central-platform-grenade/land.webp",
        text: "手雷覆盖中控对面 56 米站台窗口架枪位。",
      },
    },
  },
  {
    id: "space2-dorm-courtyard-grenade",
    map: "航天基地",
    area: "宿舍",
    type: "手雷",
    title: "西大炸宿舍：宿舍中庭满雷",
    summary: "西大路面箭头黄线间起手 → 高抛越楼顶覆盖宿舍中庭",
    cookTime: "满雷直接出手",
    tip: "踩上西大外侧路面白色箭头与黄色弧线中间的地块抬头，高抛越过楼顶覆盖宿舍中庭垃圾箱与货箱后，可边跑连丢两颗。",
    source: "B 站《【航天2.0】中控楼防守与西大炸宿舍雷》（BV1xCFPzzEbk）",
    steps: {
      stand: {
        image: "/images/lineups/space2-dorm-courtyard-grenade/stand.webp",
        text: "踩在西大外侧路面白色箭头与黄色弧线之间的地块上。",
      },
      aim: {
        image: "/images/lineups/space2-dorm-courtyard-grenade/aim.webp",
        text: "抬头向宿舍楼顶上方天空拉出高抛弧线，满雷直接出手。",
      },
      land: {
        image: "/images/lineups/space2-dorm-courtyard-grenade/land.webp",
        text: "手雷越过楼顶落在宿舍楼中庭绿色垃圾箱与货箱后方引爆。",
      },
    },
  },
  {
    id: "space2-ceo-corner-grenade",
    map: "航天基地",
    area: "浮力连廊",
    type: "手雷",
    title: "总裁走廊：拐角满雷",
    summary: "售货机后稍靠后起手 → 借白柱反弹瞬爆走廊拐角",
    cookTime: "温雷至 2 秒丢出",
    tip: "站在玻璃走廊稍靠后正对橙汁售货机与右侧白柱，瞄准白柱右上边缘让手雷反弹进拐角，温雷至 2 秒出手。参考自 B 站《【航天2.0】总裁外全探测与走廊道具技巧》（BV1WW6eBKEuz）。",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-corner-grenade/stand.webp",
        text: "站在玻璃走廊稍靠后位置，正对橙汁自动售货机与门口右侧白色柱子。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-corner-grenade/aim.webp",
        text: "瞄准白色柱子右上边缘使手雷抛物线反弹进门内拐角，温雷至 2 秒钟丢出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-corner-grenade/land.webp",
        text: "手雷在走廊进门拐角处瞬爆，覆盖浮力方向推进的拐角架枪位。",
      },
    },
  },
  {
    id: "space2-ceo-corridor-shock",
    map: "航天基地",
    area: "黑室连廊",
    type: "电箭",
    title: "总裁走廊：直架位电箭",
    summary: "咖啡机旁起手 → 1 格蓄力反弹 1 次压门洞拐角直架位",
    charge: 1,
    bounces: 1,
    tip: "紧贴玻璃走廊 COFFEE 咖啡机旁站立，开启反弹、1 格蓄力瞄准落地窗外 H1 标志左上位置射出。参考自 B 站《【航天2.0】总裁外全探测与走廊道具技巧》（BV1WW6eBKEuz）。",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-corridor-shock/stand.webp",
        text: "紧贴玻璃走廊侧边 COFFEE 咖啡机旁站立，面向落地窗与远处 H1 方向。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-corridor-shock/aim.webp",
        text: "开启反弹（1 次），准星瞄准玻璃窗外 H1 标志左侧上方，蓄力 1 格射出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-corridor-shock/land.webp",
        text: "电箭精准落在 DIRECTOR OFFICE 门洞拐角直架位持续放电。",
      },
    },
  },
  {
    id: "space2-ceo-graybox-recon",
    map: "航天基地",
    area: "黑室连廊",
    type: "探测箭",
    title: "总裁走廊：灰箱后满蓄力探测箭",
    summary: "灰箱后 peek 起手 → 满蓄力射绿植扫总裁外走廊",
    charge: 3,
    bounces: 0,
    tip: "在走廊灰色大箱后 peek，关闭反弹、满蓄力瞄准门洞内绿色草丛射出，覆盖绿植走廊与远端浮力门洞。参考自 B 站《【航天2.0】总裁外全探测与走廊道具技巧》（BV1WW6eBKEuz）。",
    source: "B站 慕夏FPS-露娜教官（BV1WW6eBKEuz）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-graybox-recon/stand.webp",
        text: "在走廊左侧灰色大箱子后方架点 peek，露出前方白柱门洞。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-graybox-recon/aim.webp",
        text: "关闭反弹，满蓄力准星瞄准门洞内红圈标记的绿色草丛射出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-graybox-recon/land.webp",
        text: "探测箭飞入总裁外走廊发出扫描光束，覆盖绿植走廊与远端 BUOYANCY LAB 门洞。",
      },
    },
  },
  {
    id: "space2-ceo-pillar-recon",
    map: "航天基地",
    area: "黑室连廊",
    type: "探测箭",
    title: "总裁走廊：柱子拐角满蓄力探测箭",
    summary: "白柱拐角 peek 起手 → 满蓄力扫总裁外大厅与沙发",
    charge: 3,
    bounces: 0,
    tip: "贴白色方柱拐角小身位 peek，关闭反弹、满蓄力瞄准门内 HAAVK 字母 H 上面一点点（红圈位置）射出。参考自 B 站《【航天2.0】总裁外全探测与走廊道具技巧》（BV1WW6eBKEuz）。",
    source: "B站 慕夏FPS-露娜教官（BV1WW6eBKEuz）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-pillar-recon/stand.webp",
        text: "贴白色方柱拐角向右小身位 peek，门内露出 HAAVK 标志。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-pillar-recon/aim.webp",
        text: "关闭反弹，蓄力拉满，准星瞄准门内 HAAVK 字母 H 上面一点点（红圈标记）射出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-pillar-recon/land.webp",
        text: "探测箭落入总裁外大厅深处，扫描线覆盖金色电梯与橙色沙发区域。",
      },
    },
  },
  {
    id: "space2-central-safe-shock",
    map: "航天基地",
    area: "中控",
    type: "电箭",
    title: "中控防守：保险房门口点按电箭",
    summary: "保险房门口起手 → 不蓄力点按直压对面站台",
    charge: 0,
    bounces: 0,
    tip: "在保险房门口附近（对站位无严格要求），关闭反弹、瞄准对面黑色柱子直接点按出手，压制沙地来人。参考自 B 站《【航天2.0】中控楼防守与西大炸宿舍雷》（BV1xCFPzzEbk）。",
    source: "B站 慕夏FPS-露娜教官（BV1xCFPzzEbk）",
    steps: {
      stand: {
        image: "/images/lineups/space2-central-safe-shock/stand.webp",
        text: "站在中控楼保险房门口附近掩体后，面向对面站台黑色柱子方向。",
      },
      aim: {
        image: "/images/lineups/space2-central-safe-shock/aim.webp",
        text: "关闭反弹，不蓄力，准星对准对面黑色柱子（红圈位置）直接点按射出。",
      },
      land: {
        image: "/images/lineups/space2-central-safe-shock/land.webp",
        text: "电箭落在对面站台外侧箱体旁持续放电，压制上台直架位。",
      },
    },
  },
  {
    id: "space2-central-balcony-shock",
    map: "航天基地",
    area: "中控",
    type: "电箭",
    title: "中控防守：阳台满蓄力窗口电箭",
    summary: "阳台垃圾桶旁起手 → 满蓄力关闭反弹钉窗口黑柱",
    charge: 3,
    bounces: 0,
    tip: "站在阳台左侧玻璃墙与不锈钢垃圾桶旁，关闭反弹、蓄力拉满瞄准中控外侧同一根黑色柱子松手。参考自 B 站《【航天2.0】中控楼防守与西大炸宿舍雷》（BV1xCFPzzEbk）。",
    source: "B站 慕夏FPS-露娜教官（BV1xCFPzzEbk）",
    steps: {
      stand: {
        image: "/images/lineups/space2-central-balcony-shock/stand.webp",
        text: "站在阳台左侧玻璃墙与不锈钢垃圾桶旁（白框标记参照物），面向中控外侧。",
      },
      aim: {
        image: "/images/lineups/space2-central-balcony-shock/aim.webp",
        text: "关闭反弹，蓄力拉满，准星对准对面黑色柱子（红圈位置）射出。",
      },
      land: {
        image: "/images/lineups/space2-central-balcony-shock/land.webp",
        text: "电箭直击破损玻璃窗旁的黑色柱子，电弧覆盖窗台与站台架枪位。",
      },
    },
  },
  {
    id: "space2-black-spiral-shock",
    map: "航天基地",
    area: "黑室连廊",
    type: "电箭",
    title: "黑室进攻总裁：旋转楼梯口反弹电箭",
    summary: "旋转楼梯口趴下回头起手 → 1 格反弹电箭封走廊直架",
    charge: 1,
    bounces: 1,
    tip: "从黑室旋转楼梯上来后在楼梯口扶手处趴下回头（不露身），开启反弹、1 格蓄力瞄准蓝色监控屏下方墙面参考点射出。参考自 B 站《【航天2.0】总裁走廊进攻道具焚决》（BV1QnFnzbEYr）。",
    source: "B站 慕夏FPS-露娜教官（BV1QnFnzbEYr）",
    steps: {
      stand: {
        image: "/images/lineups/space2-black-spiral-shock/stand.webp",
        text: "黑室旋转楼梯上来后，在楼梯口扶手/地面处趴下回头，面向走廊上方。",
      },
      aim: {
        image: "/images/lineups/space2-black-spiral-shock/aim.webp",
        text: "开启反弹（1 次），蓄力 1 格，准星对准蓝色监控屏下方墙面参考点（红圈位置）射出。",
      },
      land: {
        image: "/images/lineups/space2-black-spiral-shock/land.webp",
        text: "电箭反弹进入总裁外走廊，落于 DIRECTOR 墙面附近直架位持续放电。",
      },
    },
  },
  {
    id: "space2-black-doorbox-grenade",
    map: "航天基地",
    area: "黑室连廊",
    type: "手雷",
    title: "黑室进攻总裁：门外箱子反手瞬爆雷",
    summary: "门外黑白箱旁起手 → 反手抛向第三块玻璃瞬爆",
    cookTime: "掐 1.5 秒左右出手",
    tip: "站在黑室门外侧黑白蓝条堆叠箱旁不露身位，抛物线对准前方第三块走廊玻璃，掐 1.5 秒左右出手。参考自 B 站《【航天2.0】总裁走廊进攻道具焚决》（BV1QnFnzbEYr）。",
    source: "B站 慕夏FPS-露娜教官（BV1QnFnzbEYr）",
    steps: {
      stand: {
        image: "/images/lineups/space2-black-doorbox-grenade/stand.webp",
        text: "站在黑室门外侧黑白蓝条堆叠箱子旁卡位，保持不露身位。",
      },
      aim: {
        image: "/images/lineups/space2-black-doorbox-grenade/aim.webp",
        text: "白色手雷抛物线对准前方第三块走廊玻璃方向，掐 1.5 秒左右出手。",
      },
      land: {
        image: "/images/lineups/space2-black-doorbox-grenade/land.webp",
        text: "手雷在黑室走廊外窗台与通道处瞬爆，覆盖架枪位。",
      },
    },
  },
  {
    id: "space2-black-hole-grenade",
    map: "航天基地",
    area: "黑室连廊",
    type: "手雷",
    title: "黑室进攻总裁：破墙缺口瞬爆雷",
    summary: "侧墙箱体夹角回头起手 → 穿破墙洞口瞬爆走廊交叉位",
    cookTime: "掐 1.5–2 秒左右出手",
    tip: "跳上黑室走廊侧墙箱体夹角处回头，让白色抛物线穿过墙面破损缺口延伸进总裁外走廊，温雷约 1.5–2 秒出手。参考自 B 站《【航天2.0】总裁走廊进攻道具焚决》（BV1QnFnzbEYr）。",
    source: "B站 慕夏FPS-露娜教官（BV1QnFnzbEYr）",
    steps: {
      stand: {
        image: "/images/lineups/space2-black-hole-grenade/stand.webp",
        text: "跳上黑室走廊侧墙箱体夹角处回头，面向破损墙体缺口。",
      },
      aim: {
        image: "/images/lineups/space2-black-hole-grenade/aim.webp",
        text: "调整白色抛物线穿过破墙缺口延伸进对面走廊，温雷约 1.5–2 秒出手。",
      },
      land: {
        image: "/images/lineups/space2-black-hole-grenade/land.webp",
        text: "手雷在 SPACE CHAMBER 门口与走廊交叉位瞬爆。",
      },
    },
  },
  {
    id: "space2-black-pillar-recon",
    map: "航天基地",
    area: "黑室连廊",
    type: "探测箭",
    title: "黑室进攻总裁：立柱拐角全范围探测箭",
    summary: "白柱拐角起手 → 1 格蓄力瞄 H 上方扫总裁外大厅",
    charge: 1,
    bounces: 0,
    tip: "站在黑室走廊白色立柱拐角后方，关闭反弹、1 格蓄力瞄准门外 HAA 招牌字母 H 上面一点射出，覆盖总裁外全范围。参考自 B 站《【航天2.0】总裁走廊进攻道具焚决》（BV1QnFnzbEYr）。",
    source: "B站 慕夏FPS-露娜教官（BV1QnFnzbEYr）",
    steps: {
      stand: {
        image: "/images/lineups/space2-black-pillar-recon/stand.webp",
        text: "站在黑室走廊白色立柱拐角后方，面向门框内的 HAA 招牌。",
      },
      aim: {
        image: "/images/lineups/space2-black-pillar-recon/aim.webp",
        text: "关闭反弹，蓄力 1 格，准星瞄准门外 HAA 招牌字母 H 上面一点（红圈位置）射出。",
      },
      land: {
        image: "/images/lineups/space2-black-pillar-recon/land.webp",
        text: "探测箭落于 H4 总裁外大厅墙体并释放红色扫描激光。",
      },
    },
  },
  {
    id: "space2-buoyancy-screen-shock",
    map: "航天基地",
    area: "浮力连廊",
    type: "电箭",
    title: "浮力进攻总裁：二楼大屏反弹电箭",
    summary: "浮力二楼护栏内起手 → 蓄力条左侧缺口对准红十字反弹",
    charge: 1,
    bounces: 1,
    tip: "在浮力二楼玻璃护栏内侧正对蓝色广告大屏，开启反弹、1 格蓄力让蓄力条左侧缺口对准十字交叉参考点射出。参考自 B 站《【航天2.0】总裁走廊进攻道具焚决》（BV1QnFnzbEYr）。",
    source: "B站 慕夏FPS-露娜教官（BV1QnFnzbEYr）",
    steps: {
      stand: {
        image: "/images/lineups/space2-buoyancy-screen-shock/stand.webp",
        text: "站在浮力二楼玻璃护栏内侧过道，正对墙面蓝色广告屏幕。",
      },
      aim: {
        image: "/images/lineups/space2-buoyancy-screen-shock/aim.webp",
        text: "开启反弹（1 次），蓄力 1 格，将蓄力条左侧缺口对准原片红十字交叉点射出。",
      },
      land: {
        image: "/images/lineups/space2-buoyancy-screen-shock/land.webp",
        text: "电箭反弹至总裁外 HAAVK 玻璃对面墙面，封锁直架位。",
      },
    },
  },
  {
    id: "space2-buoyancy-hole-grenade",
    map: "航天基地",
    area: "浮力连廊",
    type: "手雷",
    title: "浮力进攻总裁：破墙缺口直架瞬爆雷",
    summary: "浮力通道内起手 → 穿墙体破损缺口瞬爆对面直架位",
    cookTime: "温雷至约 1.5–2 秒出手",
    tip: "在浮力一侧通道正对墙体顶部破损缺口，让白色抛物线穿过缺口延伸至对面走廊直架点，温雷约 1.5–2 秒出手。参考自 B 站《【航天2.0】总裁走廊进攻道具焚决》（BV1QnFnzbEYr）。",
    source: "B站 慕夏FPS-露娜教官（BV1QnFnzbEYr）",
    steps: {
      stand: {
        image: "/images/lineups/space2-buoyancy-hole-grenade/stand.webp",
        text: "站在浮力一侧通道内，正对墙体顶部破损缺口位置。",
      },
      aim: {
        image: "/images/lineups/space2-buoyancy-hole-grenade/aim.webp",
        text: "白色抛物线穿过墙体缺口延伸至对面走廊，温雷约 1.5–2 秒出手。",
      },
      land: {
        image: "/images/lineups/space2-buoyancy-hole-grenade/land.webp",
        text: "手雷落于总裁外走廊黑箱与窗台直架位处瞬爆。",
      },
    },
  },
  {
    id: "space2-buoyancy-rail-recon",
    map: "航天基地",
    area: "浮力连廊",
    type: "探测箭",
    title: "浮力进攻总裁：扶手位全范围探测箭",
    summary: "抵住黑色金属扶手起手 → 1 格蓄力瞄草丛扫总裁外",
    charge: 1,
    bounces: 0,
    tip: "稍微抵住浮力走廊左侧黑色金属扶手，关闭反弹、1 格蓄力瞄准前方盆栽草丛大概位置射出，覆盖总裁外全部点位。参考自 B 站《【航天2.0】总裁走廊进攻道具焚决》（BV1QnFnzbEYr）。",
    source: "B站 慕夏FPS-露娜教官（BV1QnFnzbEYr）",
    steps: {
      stand: {
        image: "/images/lineups/space2-buoyancy-rail-recon/stand.webp",
        text: "稍微抵住浮力走廊左侧黑色金属扶手，面向走廊尽头玻璃与绿植。",
      },
      aim: {
        image: "/images/lineups/space2-buoyancy-rail-recon/aim.webp",
        text: "关闭反弹，蓄力 1 格，准星对准前方盆栽草丛上部位置（红圈位置）射出。",
      },
      land: {
        image: "/images/lineups/space2-buoyancy-rail-recon/land.webp",
        text: "探测箭飞入总裁外 H4 大厅释放红色激光，扫描走廊、沙发与电梯前点。",
      },
    },
  },
  {
    id: "space2-ceo-def-peek-shock",
    map: "航天基地",
    area: "黑室连廊",
    type: "电箭",
    title: "总裁走廊防守：静步左探头反弹电箭",
    summary: "青色墙柱静步左探头 → 1 格反弹射灰色横条左上角",
    charge: 1,
    bounces: 1,
    tip: "在黑室门外青色墙柱旁静步左探头，能看到灰色条条就停，开启反弹、1 格蓄力瞄准灰色横条左上角边缘射出。参考自 B 站《【航天2.0】总裁走廊防守道具焚决》（BV1FjFSzdE4Y）。",
    source: "B站 慕夏FPS-露娜教官（BV1FjFSzdE4Y）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-peek-shock/stand.webp",
        text: "站在黑室门外青色墙柱旁，静步左探头往外微蹭。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-peek-shock/aim.webp",
        text: "开启反弹（1 次），蓄力 1 格，准星对准远端墙面灰色横条左上角（红圈位置）射出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-peek-shock/land.webp",
        text: "电箭反弹命中黑室走廊尽头白色 HAAVK 箱子，封锁箱上与门口架枪位。",
      },
    },
  },
  {
    id: "space2-ceo-def-pillar-grenade",
    map: "航天基地",
    area: "黑室连廊",
    type: "手雷",
    title: "总裁走廊防守：门外不露视野瞬爆雷",
    summary: "青色立柱内侧起手 → 贴柱抛物线掐 2.4 秒瞬爆",
    cookTime: "掐 2.4 秒出手",
    tip: "保持在黑室门外青色立柱掩体后不露身位，抛物线贴着右侧青色柱体边缘向左前上方延伸，掐 2.4 秒出手。参考自 B 站《【航天2.0】总裁走廊防守道具焚决》（BV1FjFSzdE4Y）。",
    source: "B站 慕夏FPS-露娜教官（BV1FjFSzdE4Y）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-pillar-grenade/stand.webp",
        text: "紧贴黑室门外青色立柱内侧，保持不露身位。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-pillar-grenade/aim.webp",
        text: "白色抛物线贴着青色柱体边缘延伸至走廊上方，掐 2.4 秒出手。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-pillar-grenade/land.webp",
        text: "手雷飞越走廊在进门架枪位与箱后凌空瞬爆。",
      },
    },
  },
  {
    id: "space2-ceo-def-blackbox-shock",
    map: "航天基地",
    area: "黑室连廊",
    type: "电箭",
    title: "总裁走廊防守：底线小黑箱反弹电箭",
    summary: "底线小黑箱掩体起手 → 1 格反弹射灰条右侧白墙",
    charge: 1,
    bounces: 1,
    tip: "贴靠走廊底线黑色小箱子后方掩体，开启反弹、1 格蓄力瞄准灰色条条右侧的白色墙面射出。参考自 B 站《【航天2.0】总裁走廊防守道具焚决》（BV1FjFSzdE4Y）。",
    source: "B站 慕夏FPS-露娜教官（BV1FjFSzdE4Y）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-blackbox-shock/stand.webp",
        text: "贴靠走廊底线黑色小箱子后方掩体站稳。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-blackbox-shock/aim.webp",
        text: "开启反弹（1 次），蓄力 1 格，准星对准灰色条条右侧白墙（红圈位置）射出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-blackbox-shock/land.webp",
        text: "电箭反弹落在走廊小黑箱附近放电，驱赶箱后及门口敌人。",
      },
    },
  },
  {
    id: "space2-ceo-def-cola-shock",
    map: "航天基地",
    area: "黑室连廊",
    type: "电箭",
    title: "总裁走廊防守：可乐机旁满蓄力白石电箭",
    summary: "可乐机后掩体起手 → 满蓄力关反弹直射窗上白石",
    charge: 3,
    bounces: 0,
    tip: "站在 COFFEE 可乐机后方走廊掩体侧，关闭反弹、蓄力拉满直接瞄准玻璃窗上方最白那块墙石区域射出。参考自 B 站《【航天2.0】总裁走廊防守道具焚决》（BV1FjFSzdE4Y）。",
    source: "B站 慕夏FPS-露娜教官（BV1FjFSzdE4Y）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-cola-shock/stand.webp",
        text: "站在 COFFEE 可乐机后方走廊墙柱掩体侧。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-cola-shock/aim.webp",
        text: "关闭反弹，蓄力拉满，准星对准远处窗上方最白墙石位置（红圈位置）直接射出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-cola-shock/land.webp",
        text: "命中玻璃窗上方混凝土墙面，电弧覆盖下方窗台及可乐机周边架枪位。",
      },
    },
  },
  {
    id: "space2-ceo-def-cola-grenade",
    map: "航天基地",
    area: "黑室连廊",
    type: "手雷",
    title: "总裁走廊防守：可乐机旁拐角满炸雷",
    summary: "黑室入口右侧贴墙起手 → 越黑箱掐 2 秒拐角满炸",
    cookTime: "掐 2 秒钟出手",
    tip: "在黑室走廊入口右侧紧贴墙面站立，抛物线贴着叠放黑箱边缘向拐角延伸，掐 2 秒钟出手即为拐角满炸。参考自 B 站《【航天2.0】总裁走廊防守道具焚决》（BV1FjFSzdE4Y）。",
    source: "B站 慕夏FPS-露娜教官（BV1FjFSzdE4Y）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-cola-grenade/stand.webp",
        text: "在黑室走廊入口右侧紧贴墙面站立，面向左前方 COFFEE 自动贩卖机与叠放黑箱。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-cola-grenade/aim.webp",
        text: "白色抛物线绕过叠放黑箱往拐角延伸，掐 2 秒钟出手。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-cola-grenade/land.webp",
        text: "手雷在 COFFEE 贩卖机拐角箱后爆开，实现拐角满炸。",
      },
    },
  },
  {
    id: "space2-ceo-def-director-shock",
    map: "航天基地",
    area: "黑室连廊",
    type: "电箭",
    title: "总裁走廊防守：字 R 与箭头交叉反弹电箭",
    summary: "门框绿条墙柱起手 → 满蓄力反弹射 DIRECTOR 交叉点",
    charge: 3,
    bounces: 1,
    tip: "站在走廊侧边绿条墙柱与门框夹角位置抵住掩体，开启反弹、蓄力拉满对准对面 DIRECTOR 字母 R 与黄色箭头的交叉点射出。参考自 B 站《【航天2.0】总裁走廊防守道具焚决》（BV1FjFSzdE4Y）。",
    source: "B站 慕夏FPS-露娜教官（BV1FjFSzdE4Y）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-director-shock/stand.webp",
        text: "站在走廊侧边绿条墙柱与门框夹角处抵住掩体。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-director-shock/aim.webp",
        text: "开启反弹（1 次），蓄力拉满，准星对准原片红十字（字 R 与箭头交叉点）射出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-director-shock/land.webp",
        text: "电箭反弹至走廊外长椅/楼梯口架枪位放电，驱逐总裁走廊进攻敌人。",
      },
    },
  },
  {
    id: "space2-ceo-def-doorbox-shock",
    map: "航天基地",
    area: "浮力连廊",
    type: "电箭",
    title: "总裁防守残页：门口白箱第三准星电箭",
    summary: "抵住门口白箱起手 → 不反弹点按第三准星打墙角",
    charge: 0,
    bounces: 0,
    tip: "抵住门口白色条纹箱子，关闭反弹、用露娜第三准星红点瞄准前方墙体转角边缘直接点按射出。参考自 B 站《【航天2.0】总裁防守道具焚决残页》（BV14KcxzMEYi）。",
    source: "B站 慕夏FPS-露娜教官（BV14KcxzMEYi）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-doorbox-shock/stand.webp",
        text: "站在门口白色条纹箱子后抵住箱体。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-doorbox-shock/aim.webp",
        text: "关闭反弹，不蓄力，使用第三准星（原片红点位置）瞄准前方墙角直接点按出手。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-doorbox-shock/land.webp",
        text: "电箭落在该水泥墙角外侧，电击黑箱后架枪位敌人。",
      },
    },
  },
  {
    id: "space2-ceo-def-pushline-grenade",
    map: "航天基地",
    area: "浮力连廊",
    type: "手雷",
    title: "总裁防守残页：PUSH 机红线灌洞拐角满炸雷",
    summary: "踩红线起手 → 从右往左把抛物线灌进天花板洞口",
    cookTime: "轻捏约 1 秒出手",
    tip: "踩上黄色 PUSH 机器旁的地面红线，将手雷白色抛物线从右往左延伸灌入天花板缺口洞内，造成拐角满炸。参考自 B 站《【航天2.0】总裁防守道具焚决残页》（BV14KcxzMEYi）。",
    source: "B站 慕夏FPS-露娜教官（BV14KcxzMEYi）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-pushline-grenade/stand.webp",
        text: "踩在黄色 PUSH 机器旁的地面红线处站定。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-pushline-grenade/aim.webp",
        text: "将白色抛物线从右往左延伸灌进天花板上方缺口内（轻捏约 1 秒，剩约 3.9 秒出手）。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-pushline-grenade/land.webp",
        text: "手雷穿洞落至 DIRECTOR OFFICE 拐角处满炸。",
      },
    },
  },
  {
    id: "space2-ceo-def-bluelab-shock",
    map: "航天基地",
    area: "浮力连廊",
    type: "电箭",
    title: "总裁防守残页：蓝标旁满蓄力正面直架电箭",
    summary: "蓝标掩体旁起手 → 满蓄力射两根灰条中间压直架",
    charge: 3,
    bounces: 0,
    tip: "贴靠墙边蓝色 LAB 标志下方站位，关闭反弹、瞄准走廊天花板两根灰色条条中间，蓄力拉满射出。参考自 B 站《【航天2.0】总裁防守道具焚决残页》（BV14KcxzMEYi）。",
    source: "B站 慕夏FPS-露娜教官（BV14KcxzMEYi）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-bluelab-shock/stand.webp",
        text: "贴靠墙边蓝色 LAB 标志下方附近站位。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-bluelab-shock/aim.webp",
        text: "关闭反弹，倍镜/准星瞄准走廊天花板两根灰色条纹正中间，蓄力拉满射出。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-bluelab-shock/land.webp",
        text: "电箭落在走廊前方黑色掩体箱上方墙面放电，压制正面直架位。",
      },
    },
  },
  {
    id: "space2-ceo-def-bluelab-grenade",
    map: "航天基地",
    area: "浮力连廊",
    type: "手雷",
    title: "总裁防守残页：蓝标旁灌顶无视野满雷",
    summary: "蓝标墙后起手 → 温雷 2 秒灌入天花板缺口瞬爆",
    cookTime: "温雷至 2 秒出手",
    tip: "站在蓝色 LAB 标志旁掩体后不露视野，捏雷温至 2 秒左右将白色抛物线对准天花板前方缺口灌入。参考自 B 站《【航天2.0】总裁防守道具焚决残页》（BV14KcxzMEYi）。",
    source: "B站 慕夏FPS-露娜教官（BV14KcxzMEYi）",
    steps: {
      stand: {
        image: "/images/lineups/space2-ceo-def-bluelab-grenade/stand.webp",
        text: "站回蓝色 LAB 标志旁墙体掩体后，不暴露视野给走廊敌人。",
      },
      aim: {
        image: "/images/lineups/space2-ceo-def-bluelab-grenade/aim.webp",
        text: "温雷至 2 秒左右，将白色抛物线对准天花板前方缺口灌入（剩约 3.2 秒出手）。",
      },
      land: {
        image: "/images/lineups/space2-ceo-def-bluelab-grenade/land.webp",
        text: "手雷落至走廊黑色掩体箱旁瞬爆，覆盖直架位。",
      },
    },
  },
];

/** 按 id 查找点位（详情页使用） */
export function getLineup(id: string): Lineup | undefined {
  return LINEUPS.find((l) => l.id === id);
}
