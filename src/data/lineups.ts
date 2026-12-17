/**
 * ============================================================
 *  点位数据中心 —— 全站唯一的数据源
 * ============================================================
 *
 * 【如何新增一个点位】（不需要改任何页面代码）
 *   1. 在下方 LINEUPS 数组里，复制一整段 { ... }，粘贴到末尾。
 *   2. 改 id（必须唯一，只能用英文小写、数字、短横线，它会变成网址 /lineup/你的id）。
 *   3. 改 map / type / title / summary / charge / bounces / tip / steps 各字段。
 *   4. 保存。网页会自动出现新卡片。
 *
 * 【如何换成真实游戏截图】
 *   1. 在 public/images/lineups/ 下新建一个以 id 命名的文件夹，例如 public/images/lineups/admin-west-shock/
 *   2. 把三张截图放进去，建议命名 stand.jpg / aim.jpg / land.jpg
 *   3. 把对应点位 steps 里的 image 改成 "/images/lineups/admin-west-shock/stand.jpg" 等
 *      （路径以 / 开头，不要写 public）
 *   4. 图片建议：横图 16:9，单张不超过 500KB（手机加载更快）。
 *
 * 注意：下面 3 条是【示例数据】，文字内容仅用来演示页面结构，
 *       并不是真实可用的点位，请用自己在游戏里验证过的点位替换。
 */

/** 地图名称。新增地图时在这里加一项即可，筛选栏会自动出现 */
export const MAPS = ["零号大坝", "长弓溪谷", "航天基地", "巴克什", "潮汐监狱"] as const;
export type MapName = (typeof MAPS)[number];

/** 道具类型：电箭 / 手雷 */
export type LineupType = "电箭" | "手雷";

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
  type: LineupType;
  /** 点位名称，例如“行政楼西侧压制电箭” */
  title: string;
  /** 起手 → 落点 的一句话简述 */
  summary: string;
  /** 蓄力格数（例如 2 表示蓄 2 格） */
  charge: number;
  /** 反弹次数，0 表示直射不反弹 */
  bounces: number;
  /** 一句话要点 */
  tip: string;
  /** 三步图文流：站位 → 瞄点 → 落点效果 */
  steps: {
    stand: LineupStep;
    aim: LineupStep;
    land: LineupStep;
  };
}

// 占位图（自绘 SVG）。换成真实截图后这三行就不再被用到。
const PH_STAND = "/images/lineups/placeholder-stand.svg";
const PH_AIM = "/images/lineups/placeholder-aim.svg";
const PH_LAND = "/images/lineups/placeholder-land.svg";

export const LINEUPS: Lineup[] = [
  {
    id: "demo-admin-west-shock",
    map: "零号大坝",
    type: "电箭",
    title: "行政楼西侧压制电箭（示例）",
    summary: "西侧集装箱后起手 → 压制行政楼二楼窗口",
    charge: 2,
    bounces: 0,
    tip: "蹲下起手，准星对齐窗框左上角。",
    steps: {
      stand: { image: PH_STAND, text: "站在西侧集装箱后方，蹲下，背靠箱体。" },
      aim: { image: PH_AIM, text: "准星对齐二楼窗框左上角，蓄力 2 格。" },
      land: { image: PH_LAND, text: "电箭直接落入二楼窗口，压制室内走位。" },
    },
  },
  {
    id: "demo-valley-bridge-grenade",
    map: "长弓溪谷",
    type: "手雷",
    title: "桥下反弹手雷（示例）",
    summary: "桥头石墩旁起手 → 墙面反弹入桥洞",
    charge: 1,
    bounces: 1,
    tip: "对准桥洞右侧墙面的裂缝处。",
    steps: {
      stand: { image: PH_STAND, text: "站在桥头石墩左侧，贴着石墩。" },
      aim: { image: PH_AIM, text: "准星对准桥洞右侧墙面裂缝，蓄力 1 格。" },
      land: { image: PH_LAND, text: "手雷反弹一次后滚入桥洞中央。" },
    },
  },
  {
    id: "demo-space-hangar-shock",
    map: "航天基地",
    type: "电箭",
    title: "机库入口反弹电箭（示例）",
    summary: "坡道顶端起手 → 反弹两次进入机库",
    charge: 3,
    bounces: 2,
    tip: "满蓄力才能弹够两次，瞄准顶梁交界处。",
    steps: {
      stand: { image: PH_STAND, text: "站在坡道顶端的黄色标线上。" },
      aim: { image: PH_AIM, text: "准星对准机库入口上方顶梁交界处，蓄力 3 格。" },
      land: { image: PH_LAND, text: "电箭反弹两次后落在机库内侧中央。" },
    },
  },
];

/** 按 id 查找点位（详情页使用） */
export function getLineup(id: string): Lineup | undefined {
  return LINEUPS.find((l) => l.id === id);
}
