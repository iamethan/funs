// 核对词表里的拼音：读 src/data/words-zh-1.js 和 words-zh-2.js 里所有 ['汉字', 'pīn yīn'] 的条目，
// 用 macOS 自带的 CFStringTransform（MandarinLatin）把汉字转成带声调拼音，和词表逐条比对。
// 用法：swift tools/check_pinyin.swift        有差异时退出码为 1。
//
// 多音字系统只会给一个默认读音，下面这些条目的读音已人工确认，属于已知的“假差异”。
import Foundation

let root = URL(fileURLWithPath: CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : FileManager.default.currentDirectoryPath)
let files = ["src/data/words-zh-1.js", "src/data/words-zh-2.js"]

// 已人工确认的多音字条目（词表写法 → 确认过的读音），系统默认读音和它不同是正常的
let confirmed: [String: String] = [
    // 轻声：系统一律标本调（mā mā），词表按《现代汉语词典》标轻声（mā ma）
    "妈妈": "mā ma", "爸爸": "bà ba", "哥哥": "gē ge", "弟弟": "dì di", "姐姐": "jiě jie", "妹妹": "mèi mei",
    "爷爷": "yé ye", "奶奶": "nǎi nai", "朋友": "péng you", "月亮": "yuè liang", "星星": "xīng xing", "葡萄": "pú tao",
    "兔子": "tù zi", "狮子": "shī zi", "猴子": "hóu zi", "桌子": "zhuō zi", "椅子": "yǐ zi", "窗户": "chuāng hu",
    "房子": "fáng zi", "学生": "xué sheng", "漂亮": "piào liang", "聪明": "cōng ming", "谢谢": "xiè xie",
    "早上": "zǎo shang", "晚上": "wǎn shang", "风筝": "fēng zheng", "故事": "gù shi", "尺子": "chǐ zi",
    "灯笼": "dēng long", "月饼": "yuè bing", "粽子": "zòng zi", "饺子": "jiǎo zi", "包子": "bāo zi",
    "蘑菇": "mó gu", "豆腐": "dòu fu", "樱桃": "yīng tao", "桃子": "táo zi", "梨子": "lí zi", "橘子": "jú zi",
    "骆驼": "luò tuo", "小狮子": "xiǎo shī zi", "小星星": "xiǎo xīng xing", "大猩猩": "dà xīng xing",
    "大狮子": "dà shī zi", "小刺猬": "xiǎo cì wei", "小狐狸": "xiǎo hú li",
    // 多音字：系统只给默认读音，词表取词语里的正确读音
    "地": "dì", "地图": "dì tú", "音乐": "yīn yuè", "听音乐": "tīng yīn yuè", "音乐家": "yīn yuè jiā",
    "天南地北": "tiān nán dì běi", "冰天雪地": "bīng tiān xuě dì", "对牛弹琴": "duì niú tán qín",
]

func systemPinyin(_ text: String) -> String {
    let s = NSMutableString(string: text)
    CFStringTransform(s, nil, kCFStringTransformMandarinLatin, false)
    // 系统给出的是 "nǐ hǎo"；去掉可能带的隔音符
    return (s as String).replacingOccurrences(of: "'", with: "")
}

var total = 0
var bad: [String] = []
let pattern = try! NSRegularExpression(pattern: "\\[\\s*['\"]([^'\"]+)['\"]\\s*,\\s*['\"]([^'\"]+)['\"]")
for file in files {
    let path = root.appendingPathComponent(file).path
    guard let src = try? String(contentsOfFile: path, encoding: .utf8) else {
        print("读不到文件：\(path)")
        exit(2)
    }
    let ns = src as NSString
    let matches = pattern.matches(in: src, range: NSRange(location: 0, length: ns.length))
    for m in matches {
        let hanzi = ns.substring(with: m.range(at: 1))
        let mine = ns.substring(with: m.range(at: 2))
        guard hanzi.rangeOfCharacter(from: CharacterSet.decimalDigits) == nil else { continue } // 跳过注释里的示例
        total += 1
        let sys = systemPinyin(hanzi)
        if sys != mine {
            if confirmed[hanzi] == mine { print("  多音字（已确认）：\(hanzi)  词表 \(mine)  系统 \(sys)") }
            else { bad.append("\(hanzi)  词表 \(mine)  系统 \(sys)") }
        }
    }
}
print("共核对 \(total) 条，差异 \(bad.count) 条")
for b in bad { print("  ✗ " + b) }
exit(bad.isEmpty ? 0 : 1)
