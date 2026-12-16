// 用 macOS 自带的 Foundation 接口逐字核对词库里的拼音。只在开发时用，不参与游戏运行。
// 用法：swift tools/pinyin_check.swift        （需要 Xcode 命令行工具）
// 它直接读 src/data/words-zh.js，把每个 [汉字, 拼音, 声调] 取出来，和系统的汉语拼音转写比对：
//   - 字母不一致 → ERROR（一定是我写错了）
//   - 声调不一致 → WARN（轻声、"一/不"变调、多音字都会这样，人工过一眼）

import Foundation

let marks: [Character: Int] = [
    "ā": 1, "á": 2, "ǎ": 3, "à": 4,
    "ō": 1, "ó": 2, "ǒ": 3, "ò": 4,
    "ē": 1, "é": 2, "ě": 3, "è": 4,
    "ī": 1, "í": 2, "ǐ": 3, "ì": 4,
    "ū": 1, "ú": 2, "ǔ": 3, "ù": 4,
    "ǖ": 1, "ǘ": 2, "ǚ": 3, "ǜ": 4,
]

// 常见多音字：系统给的是另一个读音时不算错（地 dì/de、觉 jiào/jué、长 cháng/zhǎng ……），人工确认
let POLYPHONIC: Set<String> = ["地", "觉", "长", "干", "好", "应", "中", "假", "重", "行", "乐", "种", "发", "得", "还", "只", "和"]

func systemPinyin(_ text: String) -> (plain: String, tone: Int)? {
    let mutable = NSMutableString(string: text) as CFMutableString
    guard CFStringTransform(mutable, nil, kCFStringTransformMandarinLatin, false) else { return nil }
    let marked = (mutable as String).lowercased().replacingOccurrences(of: "ü", with: "v")
    var tone = 0
    var plain = ""
    for ch in marked {
        if let t = marks[ch] {
            tone = t
            plain.append(strip(ch))
        } else {
            plain.append(ch)
        }
    }
    return (plain.replacingOccurrences(of: " ", with: ""), tone)
}

func strip(_ ch: Character) -> Character {
    switch ch {
    case "ā", "á", "ǎ", "à": return "a"
    case "ō", "ó", "ǒ", "ò": return "o"
    case "ē", "é", "ě", "è": return "e"
    case "ī", "í", "ǐ", "ì": return "i"
    case "ū", "ú", "ǔ", "ù": return "u"
    case "ǖ", "ǘ", "ǚ", "ǜ": return "v"
    default: return ch
    }
}

let root = URL(fileURLWithPath: CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : "src/data/words-zh.js")
guard let source = try? String(contentsOf: root, encoding: .utf8) else {
    print("读不到词库文件 \(root.path)")
    exit(2)
}

var errors = 0
var warns = 0
var count = 0

func check(_ hanzi: [String], _ py: [String], _ tones: [Int]) {
    count += 1
    if hanzi.count != py.count || py.count != tones.count {
        print("ERROR \(hanzi.joined()) 数量不一致：\(py) / \(tones)")
        errors += 1
        return
    }
    for i in 0..<hanzi.count {
        guard let sys = systemPinyin(hanzi[i]) else {
            print("ERROR 系统转不出 \(hanzi[i]) 的拼音")
            errors += 1
            continue
        }
        if sys.plain != py[i] {
            if POLYPHONIC.contains(hanzi[i]) {
                print("WARN  \(hanzi.joined()) 第 \(i + 1) 个字 \(hanzi[i]) 是多音字：词库 \(py[i]) 声调 \(tones[i])，系统 \(sys.plain) 声调 \(sys.tone)")
                warns += 1
            } else {
                print("ERROR \(hanzi.joined()) 第 \(i + 1) 个字 \(hanzi[i])：词库 \(py[i]) 声调 \(tones[i])，系统 \(sys.plain) 声调 \(sys.tone)")
                errors += 1
            }
        } else if sys.tone != tones[i] {
            print("WARN  \(hanzi.joined()) 第 \(i + 1) 个字 \(hanzi[i])：声调 词库 \(tones[i])，系统 \(sys.tone)")
            warns += 1
        }
    }
}

func groups(_ pattern: String, _ text: String) -> [[String]] {
    let re = try! NSRegularExpression(pattern: pattern)
    let ns = text as NSString
    return re.matches(in: text, range: NSRange(location: 0, length: ns.length)).map { m in
        (1..<m.numberOfRanges).map { r in m.range(at: r).location == NSNotFound ? "" : ns.substring(with: m.range(at: r)) }
    }
}

// 单字：['汉', 'pin', 1]
for g in groups(#"\['([^'\[\]]+)'\s*,\s*'([a-z]+)'\s*,\s*(\d)\]"#, source) {
    check([g[0]], [g[1]], [Int(g[2])!])
}
// 多字词：['词语', ['pin', 'yin'], [1, 2]]
for g in groups(#"\['([^'\[\]]+)'\s*,\s*\[([^\]]*)\]\s*,\s*\[([^\]]*)\]\]"#, source) {
    let py = groups(#"'([a-z]+)'"#, g[1]).map { $0[0] }
    let tones = g[2].split(separator: ",").map { Int($0.trimmingCharacters(in: .whitespaces))! }
    check(g[0].map(String.init), py, tones)
}

print("共核对 \(count) 条，字母错误 \(errors) 处，声调提示 \(warns) 处")
exit(errors > 0 ? 1 : 0)
