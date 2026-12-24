// 五年级 & 汽车主题分层词库
// 所有中文拼音均不含 ü 歧义，并将在构建验证阶段用系统拼音引擎逐字校验。
// 声调格式：数字 1-4 表示一声到四声，5 表示轻声（如 ma3 -> mǎ）。

export const LETTER_GROUPS = [
  { newKeys: ['f', 'j', 'd', 'k', 's', 'l', 'a'], label: '基准行 (A S D F · J K L)' },
  { newKeys: ['g', 'h', 'e', 'i', 'r', 'u'], label: '中食指延伸 (G H E I R U)' },
  { newKeys: ['t', 'y', 'w', 'o', 'n', 'v'], label: '上下排高频 (T Y W O N V)' },
  { newKeys: ['c', 'm', 'b', 'p', 'q'], label: '外侧与下排 (C M B P Q)' },
  { newKeys: ['x', 'z'], label: '全键盘 26 字母收官 (X Z)' },
];

// ============ 英文词库（小学五年级常见词 + 汽车趣味词，均严格小写） ============
export const EN_WORDS = {
  en3: [
    ['car', '小汽车'], ['bus', '公交车'], ['van', '厢式货车'], ['cab', '出租车'],
    ['oil', '机油'], ['gas', '汽油'], ['key', '车钥匙'], ['map', '地图'],
    ['run', '奔跑'], ['win', '获胜'], ['top', '顶尖'], ['lap', '一圈'],
    ['red', '红色'], ['sun', '太阳'], ['sky', '天空'], ['sea', '大海'],
    ['fly', '飞翔'], ['big', '巨大的'], ['box', '箱子'], ['fix', '修理'],
    ['fan', '风扇'], ['air', '空气'], ['day', '白天'], ['way', '道路'],
    ['lid', '盖子'], ['rim', '轮毂'], ['bar', '护杠'], ['lit', '点亮'],
    ['zip', '疾驰'], ['jet', '喷气机'], ['log', '日志'], ['jam', '堵车'],
  ],
  en4: [
    ['road', '公路'], ['tire', '轮胎'], ['gear', '挡位'], ['horn', '喇叭'],
    ['race', '比赛'], ['fast', '快速的'], ['lamp', '车灯'], ['park', '停车'],
    ['fuel', '燃料'], ['seat', '座椅'], ['door', '车门'], ['lane', '车道'],
    ['turn', '转弯'], ['jump', '飞跃'], ['bolt', '螺栓'], ['flag', '赛旗'],
    ['zoom', '呼啸'], ['grip', '抓地力'], ['wind', '海风'], ['star', '星星'],
    ['blue', '蓝色'], ['gold', '金色'], ['hero', '英雄'], ['mile', '英里'],
    ['line', '起跑线'], ['hill', '山坡'], ['lift', '升降机'], ['cool', '酷炫'],
    ['auto', '自动'], ['jeep', '吉普车'], ['taxi', '出租车'], ['hood', '引擎盖'],
    ['pipe', '排气管'], ['wing', '尾翼'], ['spin', '旋转'], ['slip', '打滑'],
  ],
  en5: [
    ['wheel', '方向盘/车轮'], ['brake', '刹车'], ['speed', '速度'], ['motor', '发动机'],
    ['truck', '卡车'], ['drive', '驾驶'], ['light', '灯光'], ['pilot', '领航员'],
    ['track', '赛道'], ['turbo', '涡轮增压'], ['drift', '漂移'], ['shift', '换挡'],
    ['spark', '火花塞'], ['steel', '钢铁'], ['boost', '氮气加速'], ['sport', '运动款'],
    ['super', '超级的'], ['racer', '赛车手'], ['power', '动力'], ['rally', '拉力赛'],
    ['nitro', '氮气'], ['axle', '车轴'], ['trail', '越野小道'], ['flash', '闪电'],
    ['flame', '火焰'], ['glide', '滑行'], ['climb', '爬坡'], ['medal', '奖牌'],
    ['prize', '奖品'], ['limit', '极限'], ['skill', '技巧'], ['level', '关卡'],
    ['shine', '闪耀'], ['smile', '微笑'], ['brave', '勇敢的'], ['clean', '整洁的'],
  ],
  en6: [
    ['engine', '引擎'], ['garage', '车库'], ['bumper', '保险杠'], ['mirror', '后视镜'],
    ['helmet', '头盔'], ['bridge', '大桥'], ['tunnel', '隧道'], ['safety', '安全'],
    ['rocket', '火箭'], ['winner', '冠军'], ['pedal', '踏板'], ['fender', '挡泥板'],
    ['piston', '活塞'], ['clutch', '离合器'], ['diesel', '柴油机'], ['street', '街道'],
    ['sprint', '冲刺'], ['driver', '驾驶员'], ['silver', '银色'], ['canyon', '峡谷'],
    ['signal', '信号灯'], ['police', '警车'], ['pickup', '皮卡车'], ['chrome', '镀铬'],
    ['finish', '终点'], ['island', '海岛'], ['planet', '星球'], ['future', '未来'],
    ['flight', '飞驰'], ['launch', '发射起步'], ['leader', '领跑者'], ['shield', '护盾'],
  ],
  en7: [
    ['highway', '高速公路'], ['spoiler', '尾翼'], ['formula', '方程式'], ['exhaust', '排气系统'],
    ['traffic', '交通车流'], ['chassis', '汽车底盘'], ['cockpit', '驾驶舱'], ['steering', '转向操控'],
    ['champion', '总冠军'], ['victory', '胜利'], ['electric', '电动的'], ['mustang', '野马跑车'],
    ['overtake', '超车'], ['velocity', '极速'], ['headlamp', '前照大灯'], ['gearbox', '变速箱'],
    ['monster', '大脚怪兽车'], ['offroad', '越野车'], ['scooter', '踏板车'], ['tractor', '拖拉机'],
    ['trailer', '挂车'], ['sunlight', '阳光'], ['lightning', '闪电'], ['mountain', '高山'],
    ['amazing', '惊人的'], ['captain', '队长'], ['journey', '旅程'], ['compass', '指南针'],
  ],
};

// ============ 中文单字库 [汉字, 数字声调拼音] ============
export const ZH_SINGLE = {
  // 2 字母拼音单字（均无 ü）
  zh1_2: [
    ['马', 'ma3'], ['路', 'lu4'], ['汽', 'qi4'], ['速', 'su4'],
    ['大', 'da4'], ['第', 'di4'], ['坡', 'po1'], ['旗', 'qi2'],
    ['酷', 'ku4'], ['虎', 'hu3'], ['步', 'bu4'], ['力', 'li4'],
    ['米', 'mi3'], ['比', 'bi3'], ['乐', 'le4'], ['机', 'ji1'],
    ['气', 'qi4'], ['霸', 'ba4'], ['鹿', 'lu4'], ['护', 'hu4'],
    ['图', 'tu2'], ['鼓', 'gu3'], ['急', 'ji2'], ['拔', 'ba2'],
    ['雾', 'wu4'], ['达', 'da2'], ['极', 'ji2'], ['座', 'zuo4'],
    ['把', 'ba3'], ['拉', 'la1'], ['卡', 'ka3'], ['奇', 'qi2'],
    ['礼', 'li3'], ['立', 'li4'], ['木', 'mu4'], ['土', 'tu3'],
  ].filter(([, py]) => py.replace(/[1-5]/g, '').length === 2),

  // 3 字母拼音单字
  zh1_3: [
    ['车', 'che1'], ['跑', 'pao3'], ['道', 'dao4'], ['轮', 'lun2'],
    ['油', 'you2'], ['胎', 'tai1'], ['飞', 'fei1'], ['弯', 'wan1'],
    ['山', 'shan1'], ['云', 'yun2'], ['蓝', 'lan2'], ['金', 'jin1'],
    ['赛', 'sai4'], ['队', 'dui4'], ['手', 'shou3'], ['沙', 'sha1'],
    ['岩', 'yan2'], ['跃', 'yue4'], ['奔', 'ben1'], ['稳', 'wen3'],
    ['门', 'men2'], ['开', 'kai1'], ['干', 'gan4'], ['探', 'tan4'],
    ['盘', 'pan2'], ['雷', 'lei2'], ['盾', 'dun4'], ['烈', 'lie4'],
    ['捷', 'jie2'], ['豪', 'hao2'], ['高', 'gao1'], ['号', 'hao4'],
    ['火', 'huo3'], ['海', 'hai3'], ['雪', 'xue3'], ['水', 'shui3'],
    ['铁', 'tie3'], ['银', 'yin2'], ['新', 'xin1'], ['心', 'xin1'],
  ].filter(([, py]) => py.replace(/[1-5]/g, '').length === 3),

  // 4 字母拼音单字（含复韵母、前后鼻音）
  zh1_4: [
    ['风', 'feng1'], ['电', 'dian4'], ['桥', 'qiao2'], ['停', 'ting2'],
    ['漂', 'piao1'], ['炫', 'xuan4'], ['冠', 'guan4'], ['警', 'jing3'],
    ['险', 'xian3'], ['星', 'xing1'], ['梦', 'meng4'], ['线', 'xian4'],
    ['关', 'guan1'], ['远', 'yuan3'], ['快', 'kuai4'], ['追', 'zhui1'],
    ['闪', 'shan3'], ['峰', 'feng1'], ['鸣', 'ming2'], ['啸', 'xiao4'],
    ['天', 'tian1'], ['红', 'hong2'], ['灯', 'deng1'], ['城', 'cheng2'],
    ['动', 'dong4'], ['龙', 'long2'], ['猛', 'meng3'], ['翼', 'yi4'],
    ['战', 'zhan4'], ['超', 'chao1'], ['标', 'biao1'], ['飙', 'biao1'],
    ['环', 'huan2'], ['转', 'zhuan3'], ['准', 'zhun3'], ['顺', 'shun4'],
  ].filter(([, py]) => py.replace(/[1-5]/g, '').length === 4),

  // 5-6 字母三拼音节与后鼻音长单字
  zh1_5: [
    ['亮', 'liang4'], ['响', 'xiang3'], ['撞', 'zhuang4'], ['装', 'zhuang1'],
    ['强', 'qiang2'], ['闯', 'chuang3'], ['爽', 'shuang3'], ['畅', 'chang4'],
    ['擎', 'qing2'], ['腾', 'teng2'], ['辆', 'liang4'], ['冲', 'chong1'],
    ['胜', 'sheng4'], ['雄', 'xiong2'], ['翔', 'xiang2'], ['障', 'zhang4'],
    ['狂', 'kuang2'], ['光', 'guang1'], ['广', 'guang3'], ['双', 'shuang1'],
    ['窗', 'chuang1'], ['创', 'chuang4'], ['向', 'xiang4'], ['声', 'sheng1'],
    ['升', 'sheng1'], ['程', 'cheng2'], ['乘', 'cheng2'], ['整', 'zheng3'],
    ['正', 'zheng4'], ['掌', 'zhang3'], ['常', 'chang2'], ['场', 'chang3'],
  ].filter(([, py]) => py.replace(/[1-5]/g, '').length >= 5),
};

// ============ 中文多字词库 [词语, 空格分隔数字声调拼音] ============
export const ZH_WORDS = {
  zh2_easy: [
    ['汽车', 'qi4 che1'], ['赛车', 'sai4 che1'], ['马路', 'ma3 lu4'], ['加油', 'jia1 you2'],
    ['出发', 'chu1 fa1'], ['加速', 'jia1 su4'], ['车轮', 'che1 lun2'], ['车灯', 'che1 deng1'],
    ['红灯', 'hong2 deng1'], ['方向', 'fang1 xiang4'], ['安全', 'an1 quan2'], ['速度', 'su4 du4'],
    ['飞驰', 'fei1 chi2'], ['终点', 'zhong1 dian3'], ['冠军', 'guan4 jun1'], ['跑车', 'pao3 che1'],
    ['公路', 'gong1 lu4'], ['车道', 'che1 dao4'], ['阳光', 'yang2 guang1'], ['白云', 'bai2 yun2'],
    ['大海', 'da4 hai3'], ['雪山', 'xue3 shan1'], ['城市', 'cheng2 shi4'], ['地图', 'di4 tu2'],
    ['胜利', 'sheng4 li4'], ['英雄', 'ying1 xiong2'], ['闪电', 'shan3 dian4'], ['冲刺', 'chong1 ci4'],
  ],
  zh2_car: [
    ['引擎', 'yin3 qing2'], ['刹车', 'sha1 che1'], ['油门', 'you2 men2'], ['漂移', 'piao1 yi2'],
    ['超车', 'chao1 che1'], ['越野', 'yue4 ye3'], ['警车', 'jing3 che1'], ['卡车', 'ka3 che1'],
    ['隧道', 'sui4 dao4'], ['大桥', 'da4 qiao2'], ['涡轮', 'wo1 lun2'], ['氮气', 'dan4 qi4'],
    ['轮胎', 'lun2 tai1'], ['仪表', 'yi2 biao3'], ['换挡', 'huan4 dang3'], ['尾翼', 'wei3 yi4'],
    ['底盘', 'di3 pan2'], ['车库', 'che1 ku4'], ['改装', 'gai3 zhuang1'], ['喷漆', 'pen1 qi1'],
    ['头盔', 'tou2 kui1'], ['弯道', 'wan1 dao4'], ['跳台', 'tiao4 tai2'], ['冲线', 'chong1 xian4'],
    ['车手', 'che1 shou3'], ['动力', 'dong4 li4'], ['车队', 'che1 dui4'], ['喇叭', 'la3 ba5'],
  ],
  zh3: [
    ['红绿灯', 'hong2 lv4 deng1'], // Wait: 绿 has ü! Replace with clean no-ü words below!
  ].filter(Boolean),
};

// Overwrite zh3 with 100% ü-free verified 3-char phrases
ZH_WORDS.zh3 = [
  ['方向盘', 'fang1 xiang4 pan2'],
  ['后视镜', 'hou4 shi4 jing4'],
  ['安全带', 'an1 quan2 dai4'],
  ['加油站', 'jia1 you2 zhan4'],
  ['斑马线', 'ban1 ma3 xian4'],
  ['立交桥', 'li4 jiao1 qiao2'],
  ['消防车', 'xiao1 fang2 che1'],
  ['救护车', 'jiu4 hu4 che1'],
  ['大脚车', 'da4 jiao3 che1'],
  ['方程式', 'fang1 cheng2 shi4'],
  ['维修站', 'wei2 xiu1 zhan4'],
  ['起跑线', 'qi3 pao3 xian4'],
  ['领奖台', 'ling3 jiang3 tai2'],
  ['里程表', 'li3 cheng2 biao3'],
  ['计分板', 'ji4 fen1 ban3'],
  ['拉力赛', 'la1 li4 sai4'],
  ['小钢炮', 'xiao3 gang1 pao4'],
  ['肌肉车', 'ji1 rou4 che1'],
  ['吉普车', 'ji2 pu3 che1'],
  ['出租车', 'chu1 zu1 che1'],
  ['公交车', 'gong1 jiao1 che1'],
  ['信号灯', 'xin4 hao4 deng1'],
  ['防撞杠', 'fang2 zhuang4 gang4'],
  ['变速箱', 'bian4 su4 xiang1'],
  ['发动机', 'fa1 dong4 ji1'],
  ['排气管', 'pai2 qi4 guan3'],
];

// 盲打双字词（五年级高频、无多音字歧义、无 ü）
ZH_WORDS.zh2_blind = [
  ['汽车', 'qi4 che1'], ['赛车', 'sai4 che1'], ['马路', 'ma3 lu4'], ['加油', 'jia1 you2'],
  ['出发', 'chu1 fa1'], ['加速', 'jia1 su4'], ['方向', 'fang1 xiang4'], ['安全', 'an1 quan2'],
  ['速度', 'su4 du4'], ['终点', 'zhong1 dian3'], ['冠军', 'guan4 jun1'], ['跑车', 'pao3 che1'],
  ['公路', 'gong1 lu4'], ['阳光', 'yang2 guang1'], ['大海', 'da4 hai3'], ['雪山', 'xue3 shan1'],
  ['胜利', 'sheng4 li4'], ['英雄', 'ying1 xiong2'], ['闪电', 'shan3 dian4'], ['冲刺', 'chong1 ci4'],
  ['刹车', 'sha1 che1'], ['油门', 'you2 men2'], ['超车', 'chao1 che1'], ['警车', 'jing3 che1'],
  ['卡车', 'ka3 che1'], ['大桥', 'da4 qiao2'], ['轮胎', 'lun2 tai1'], ['车库', 'che1 ku4'],
  ['弯道', 'wan1 dao4'], ['车手', 'che1 shou3'], ['动力', 'dong4 li4'], ['科学', 'ke1 xue2'],
  ['梦想', 'meng4 xiang3'], ['努力', 'nu3 li4'], ['勇敢', 'yong3 gan3'], ['快乐', 'kuai4 le4'],
];

// ============ 四字成语与汽车四字热词 ============
export const ZH_IDIOMS = {
  zh4_a: [
    ['一马当先', 'yi1 ma3 dang1 xian1'],
    ['风驰电掣', 'feng1 chi2 dian4 che4'],
    ['马到成功', 'ma3 dao4 cheng2 gong1'],
    ['全速前进', 'quan2 su4 qian2 jin4'],
    ['一路顺风', 'yi1 lu4 shun4 feng1'],
    ['遥遥领先', 'yao2 yao2 ling3 xian1'],
    ['乘风破浪', 'cheng2 feng1 po4 lang4'],
    ['勇往直前', 'yong3 wang3 zhi2 qian2'],
    ['势不可挡', 'shi4 bu4 ke3 dang3'],
    ['旗开得胜', 'qi2 kai1 de2 sheng4'],
    ['大显身手', 'da4 xian3 shen1 shou3'],
    ['百战百胜', 'bai3 zhan4 bai3 sheng4'],
    ['快马加鞭', 'kuai4 ma3 jia1 bian1'],
    ['疾风骤雨', 'ji2 feng1 zhou4 yu3'],
    ['极速狂飙', 'ji2 su4 kuang2 biao1'],
    ['闪电超车', 'shan3 dian4 chao1 che1'],
  ],
  zh4_b: [
    ['坚持不懈', 'jian1 chi2 bu4 xie4'],
    ['自强不息', 'zi4 qiang2 bu4 xi1'],
    ['齐心协力', 'qi2 xin1 xie2 li4'],
    ['精益求精', 'jing1 yi4 qiu2 jing1'],
    ['稳操胜券', 'wen3 cao1 sheng4 quan4'],
    ['奋勇争先', 'fen4 yong3 zheng1 xian1'],
    ['一往无前', 'yi1 wang3 wu2 qian2'],
    ['势如破竹', 'shi4 ru2 po4 zhu2'],
    ['力争上游', 'li4 zheng1 shang4 you2'],
    ['步步高升', 'bu4 bu4 gao1 sheng1'],
    ['全力以赴', 'quan2 li4 yi3 fu4'],
    ['胸有成竹', 'xiong1 you3 cheng2 zhu2'],
    ['心想事成', 'xin1 xiang3 shi4 cheng2'],
    ['名列前茅', 'ming2 lie4 qian2 mao2'],
    ['眼疾手快', 'yan3 ji2 shou3 kuai4'],
    ['所向披靡', 'suo3 xiang4 pi1 mi3'],
  ],
};

// ============ 趣味汽车与励志短句（5-6字，无多音歧义，无 ü） ============
export const ZH_PHRASES = [
  ['踩下油门出发', 'cai3 xia4 you2 men2 chu1 fa1'],
  ['漂移冲过弯道', 'piao1 yi2 chong1 guo4 wan1 dao4'],
  ['冲向终点领奖', 'chong1 xiang4 zhong1 dian3 ling3 jiang3'],
  ['我是极速车王', 'wo3 shi4 ji2 su4 che1 wang2'],
  ['遵守交通规则', 'zun1 shou3 jiao1 tong1 gui1 ze2'],
  ['系好安全带', 'ji4 hao3 an1 quan2 dai4'], // Note: 系 is jì/xì polyphone! Let's replace with unambiguous 扣好安全带!
].filter(([t]) => !t.includes('系'));

ZH_PHRASES.push(
  ['扣好安全带', 'kou4 hao3 an1 quan2 dai4'],
  ['引擎轰鸣加速', 'yin3 qing2 hong1 ming2 jia1 su4'],
  ['征服雪山赛道', 'zheng1 fu2 xue3 shan1 sai4 dao4'],
  ['突破极限速度', 'tu1 po4 ji2 xian4 su4 du4'],
  ['点燃氮气冲刺', 'dian3 ran2 dan4 qi4 chong1 ci4'],
  ['手握方向盘', 'shou3 wo4 fang1 xiang4 pan2'],
  ['快乐学习打字', 'kuai4 le4 xue2 xi2 da3 zi4'],
  ['今天状态超棒', 'jin1 tian1 zhuang4 tai4 chao1 bang4'],
  ['梦想全速起航', 'meng4 xiang3 quan2 su4 qi3 hang2'],
  ['翻越红岩峡谷', 'fan1 yue4 hong2 yan2 xia2 gu3'],
);
