import Foundation

let input = String(data: FileHandle.standardInput.readDataToEndOfFile(), encoding: .utf8) ?? ""
var errors = 0
var warnings = 0

func toPinyinPlain(_ hanzi: String) -> String {
    let m = NSMutableString(string: hanzi)
    CFStringTransform(m, nil, kCFStringTransformToLatin, false)
    CFStringTransform(m, nil, kCFStringTransformStripDiacritics, false)
    return (m as String)
        .lowercased()
        .components(separatedBy: CharacterSet.whitespacesAndNewlines)
        .filter { !$0.isEmpty }
        .joined(separator: " ")
}

for line in input.split(separator: "\n") {
    let parts = line.split(separator: "\t")
    if parts.count < 2 { continue }
    let hanzi = String(parts[0])
    let expected = String(parts[1])
    let sys = toPinyinPlain(hanzi)
    if sys != expected {
        print("DIFF: \(hanzi) | ours=\(expected) | sys=\(sys)")
        warnings += 1
    }
}
print("CHECKED_DONE warnings=\(warnings) errors=\(errors)")
