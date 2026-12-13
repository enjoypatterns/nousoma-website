// Draws the social preview (assets/images/og-image.png, 1200×630): the watercolour logo
// on Cascading White, with the name and tagline in Figtree.
// Usage, from the site folder: swift scripts/make-og-image.swift <AppIcon.png> assets/fonts/Figtree.woff2
// (Core Text reads WOFF2 directly.)
import AppKit
import CoreText

let args = CommandLine.arguments
guard args.count >= 3 else { fatalError("usage: make-og-image.swift <icon.png> <font> [out.png]") }
let out = args.count > 3 ? args[3] : "assets/images/og-image.png"
var err: Unmanaged<CFError>?
CTFontManagerRegisterFontsForURL(URL(fileURLWithPath: args[2]) as CFURL, .process, &err)

func color(_ hex: UInt32) -> NSColor {
    NSColor(srgbRed: CGFloat((hex >> 16) & 0xFF) / 255, green: CGFloat((hex >> 8) & 0xFF) / 255,
            blue: CGFloat(hex & 0xFF) / 255, alpha: 1)
}
func figtree(_ size: CGFloat, _ weight: NSFont.Weight) -> NSFont {
    let d = NSFontDescriptor(fontAttributes: [.family: "Figtree", .traits: [NSFontDescriptor.TraitKey.weight: weight]])
    return NSFont(descriptor: d, size: size) ?? NSFont.systemFont(ofSize: size, weight: weight)
}

let w = 1200, h = 630
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4,
                           hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
color(0xF6F6F6).setFill()
NSRect(x: 0, y: 0, width: w, height: h).fill()

// The artwork, drawn with a darken blend so its paper (F8F8F8) disappears into the page.
if let art = NSImage(contentsOfFile: args[1]) {
    art.draw(in: NSRect(x: 600, y: -5, width: 640, height: 640), from: .zero, operation: .darken, fraction: 1)
}

func draw(_ text: String, _ font: NSFont, _ hex: UInt32, x: CGFloat, top: CGFloat, width: CGFloat = 640, kern: CGFloat = 0) {
    let style = NSMutableParagraphStyle(); style.lineHeightMultiple = 1.05
    let attr = NSAttributedString(string: text, attributes: [.font: font, .foregroundColor: color(hex),
                                                            .paragraphStyle: style, .kern: kern])
    let r = attr.boundingRect(with: NSSize(width: width, height: 400), options: [.usesLineFragmentOrigin])
    attr.draw(with: NSRect(x: x, y: CGFloat(h) - top - r.height, width: width, height: r.height), options: [.usesLineFragmentOrigin])
}
draw("APP BLOCKER AND ROUTINE BUILDER", figtree(24, .semibold), 0x4F4596, x: 80, top: 150, kern: 2)
draw("Nousoma", figtree(104, .semibold), 0x202022, x: 76, top: 196)
draw("Make your phone work\nfor you again.", figtree(46, .regular), 0x5F5858, x: 80, top: 336)
NSGraphicsContext.restoreGraphicsState()
try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: out))
print("wrote \(out)")
