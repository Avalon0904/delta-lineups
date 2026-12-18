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
  航天基地: ["中控", "宿舍", "蓝室", "黑室", "浮力", "离心", "总裁", "其他"],
  巴克什: ["巴别塔", "浴场", "博物馆", "集市", "蓝汀旅馆", "其他"],
  潮汐监狱: ["核心区", "典狱长室", "医疗区", "外围码头", "其他"],
  核电站AZ3: ["反应堆", "主控室", "其他"],
};

/** 道具类型。新增道具时在这里加一项即可，筛选栏会自动出现 */
export const LINEUP_TYPES = ["电箭", "手雷", "电刺", "燃烧弹", "虎蹲炮"] as const;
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
  /** 蓄力格数（可选，仅电箭等支持蓄力的道具填写） */
  charge?: number;
  /** 反弹次数（仅电箭适用：0 = 不反弹，1 = 反弹 1 次；其他道具不填） */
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
];

/** 按 id 查找点位（详情页使用） */
export function getLineup(id: string): Lineup | undefined {
  return LINEUPS.find((l) => l.id === id);
}
