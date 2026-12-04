// 五节课的清单。页面用 <body data-page="lesson3"> 在这里找到自己那一课。
import l1 from './l1.js';
import l2 from './l2.js';
import l3 from './l3.js';
import l4 from './l4.js';
import l5 from './l5.js';

export const LIST = [l1, l2, l3, l4, l5];
export const LESSONS = Object.fromEntries(LIST.map((l) => [l.id, l]));
