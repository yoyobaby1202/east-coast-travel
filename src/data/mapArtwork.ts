import type { Landmark } from '../components/LandmarkArt';
export interface MapArtwork { type: Landmark; x: number; y: number; width?: number; labelY?: number; }
/** Illustration/label callouts are displaced from the geographic route nodes for legibility. */
export const mapArtwork: Record<string, MapArtwork> = {
  '新竹・08:00': { type: 'city', x: 155, y: 120, width: 130 },
  '蘭陽動植物王國': { type: 'animals', x: 472, y: 185, width: 155 },
  '清水斷崖': { type: 'cliff', x: 510, y: 360, width: 155 },
  '砂卡礑隧道東口・14:50': { type: 'tunnel', x: 245, y: 570, width: 135 },
  '太魯閣・15:00': { type: 'gorge', x: 220, y: 420, width: 155 },
  '花蓮市・跨年': { type: 'fireworks', x: 480, y: 600, width: 150 },
  '玉里橋頭臭豆腐・花蓮店': { type: 'tofu', x: 355, y: 115, width: 140 },
  '石門洞（麻糬洞）': { type: 'cave', x: 220, y: 275, width: 160 },
  '北回歸線・候選靜浦': { type: 'tropic', x: 485, y: 365, width: 130 },
  '東河・包子': { type: 'bun', x: 160, y: 420, width: 140 },
  '水往上流・選去': { type: 'water', x: 140, y: 555, width: 135 },
  '富山・看海下午茶': { type: 'sea', x: 465, y: 540, width: 160 },
  '趣淘漫旅・台東': { type: 'hotel', x: 310, y: 625, width: 125, labelY: 675 },
  '趣淘漫旅・退房': { type: 'hotel', x: 340, y: 185, width: 130 },
  '森林公園・單車': { type: 'forest', x: 515, y: 280, width: 145 },
  '太麻里平交道・候選': { type: 'crossing', x: 260, y: 340, width: 140 },
  '千禧曙光園區・候選': { type: 'sunrise', x: 500, y: 445, width: 140 },
  '多良車站・候選': { type: 'station', x: 280, y: 510, width: 150 },
  '南迴路廊': { type: 'road', x: 435, y: 625, width: 135, labelY: 674 },
  '屏東・晚餐候選': { type: 'food', x: 135, y: 445, width: 130 },
  '台南・回家': { type: 'home', x: 140, y: 85, width: 135 },
};

