// 车库里的 10 辆车（第一辆默认拥有），以及四个大关对手开的车。
// kind 对应 cars.js 里的建模函数；价格 150–600，最贵的 F1 赛车 600。
export const CARS = [
  { id: 'sedan', kind: 'sedan', name: '小轿车', price: 0, desc: '你的第一辆车，稳稳当当' },
  { id: 'taxi', kind: 'taxi', name: '出租车', price: 150, desc: '招手就停' },
  { id: 'bus', kind: 'bus', name: '校车', price: 180, desc: '接送小朋友的大黄车' },
  { id: 'icecream', kind: 'icecream', name: '冰激凌车', price: 200, desc: '车顶有个大甜筒' },
  { id: 'tanker', kind: 'tanker', name: '油罐车', price: 220, desc: '背着一个大油罐' },
  { id: 'suv', kind: 'suv', name: '越野车', price: 260, desc: '大轮胎，哪儿都能开' },
  { id: 'ambulance', kind: 'ambulance', name: '救护车', price: 300, desc: '嘀嘟嘀嘟，请让一让' },
  { id: 'police', kind: 'police', name: '警车', price: 350, desc: '红蓝灯一闪一闪' },
  { id: 'fire', kind: 'fire', name: '消防车', price: 450, desc: '带着长梯子去救火' },
  { id: 'f1', kind: 'f1', name: 'F1 赛车', price: 600, desc: '全场最快' },
];
export const carById = (id) => CARS.find((c) => c.id === id) || CARS[0];

// 对手车队：每个大关一辆，Boss 关换成队长的特别版
export const RIVALS = {
  mail: { name: '邮车', kind: 'mail' },
  racer: { name: '赛车', kind: 'racer' },
  police: { name: '警车', kind: 'police' },
  rally: { name: '拉力赛车', kind: 'rally' },
};
