import AVFoundation
import CoreImage
import AppKit
// loop spec.json: one short loop of a screen recording, a finger where it was touched, its end faded into its start.
// `then` is a second part of the same recording that follows the first; `foot` is a newer picture of the
// screen whose bottom bar, from `footFrom` down, stands in for the recording's older one. Lengths on the
// screen are in 264ths of its width.
struct Spec: Decodable { let src: String; let out: String; let w: Int; let h: Int; let from: Double; let to: Double; let speed: Double; let rest: Double; let hold: Double; let fade: Double; let kbps: Int; let touches: [[[Double]]]; let then: [Double]?; let foot: String?; let footFrom: Double? }
let s = try JSONDecoder().decode(Spec.self, from: Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1])))
let fps = 30, space = CGColorSpace(name: CGColorSpace.sRGB)!
let ci = CIContext(options: [.workingColorSpace: NSNull(), .outputColorSpace: NSNull()])
let asset = AVURLAsset(url: URL(fileURLWithPath: s.src)), track = asset.tracks(withMediaType: .video)[0]
let rd = try AVAssetReader(asset: asset), ro = AVAssetReaderTrackOutput(track: track, outputSettings: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA])
rd.add(ro); rd.startReading()
var img: [(Double, CGImage)] = []
func small(_ b: CMSampleBuffer) -> CGImage {
  let i = CIImage(cvPixelBuffer: CMSampleBufferGetImageBuffer(b)!, options: [.colorSpace: space]); let c = ci.createCGImage(i, from: i.extent, format: .BGRA8, colorSpace: space)!
  let g = CGContext(data: nil, width: s.w, height: s.h, bitsPerComponent: 8, bytesPerRow: 0, space: space, bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)!
  g.interpolationQuality = .high; let H = Double(c.height) * Double(s.w) / Double(c.width); g.draw(c, in: CGRect(x: 0, y: Double(s.h) - H, width: Double(s.w), height: H)); return g.makeImage()! }
var before: CMSampleBuffer?, late: [(Double, CGImage)] = []
while let b = ro.copyNextSampleBuffer() { autoreleasepool { let t = CMSampleBufferGetPresentationTimeStamp(b).seconds
  if let p = s.then, t >= p[0], t <= p[1] { late.append((t, small(b))) }
  if t < s.from { before = b } else if t <= s.to { if img.isEmpty, let p = before { img.append((s.from, small(p))) }; img.append((t, small(b))) } } }
func ease(_ x: Double) -> Double { let c = min(max(x, 0), 1); return c * c * (3 - 2 * c) }
if let p = s.then { img += late.map { (s.to + $0.0 - p[0], $0.1) } }
let play = (s.to - s.from + (s.then.map { $0[1] - $0[0] } ?? 0)) / s.speed, total = s.rest + play + s.hold + s.fade, k = Double(s.w) / 264
let foot = s.foot.map { p in let i = CGImageSourceCreateImageAtIndex(CGImageSourceCreateWithURL(URL(fileURLWithPath: p) as CFURL, nil)!, 0, nil)!, u = Double(i.width) / 264
  return i.cropping(to: CGRect(x: 0, y: s.footFrom! * u, width: Double(i.width), height: Double(i.height) - s.footFrom! * u))! }
func draw(_ g: CGContext, _ t: Double) {
  let now = s.from + min(max(t - s.rest, 0), play) * s.speed
  g.draw((img.last { $0.0 <= now + 1e-6 } ?? img[0]).1, in: CGRect(x: 0, y: 0, width: s.w, height: s.h))
  if let f = foot { g.draw(f, in: CGRect(x: 0, y: 0, width: Double(s.w), height: Double(f.height) * Double(s.w) / Double(f.width))) }
  for p in s.touches { let a = p.first!, b = p.last!; let v = min(ease((now - a[0] + 0.24) / 0.16), 1 - ease((now - b[0] - 0.02) / 0.16)); if v <= 0 { continue }
    let j = p.lastIndex { $0[0] <= now } ?? 0, c = p[j], d = p[min(j + 1, p.count - 1)], q = d[0] > c[0] ? min(max((now - c[0]) / (d[0] - c[0]), 0), 1) : 0
    let x = (c[1] + (d[1] - c[1]) * q) * k, y = Double(s.h) - (c[2] + (d[2] - c[2]) * q) * k, z = 26 + 12 * (1 - ease((now - a[0] + 0.24) / 0.24)), r = CGRect(x: x - z, y: y - z, width: 2 * z, height: 2 * z)
    g.saveGState(); g.setAlpha(v); g.setFillColor(CGColor(colorSpace: space, components: [38/255, 51/255, 42/255, 0.36])!); g.fillEllipse(in: r); g.setStrokeColor(CGColor(gray: 1, alpha: 0.92)); g.setLineWidth(3.5); g.strokeEllipse(in: r); g.restoreGState() } }
try? FileManager.default.removeItem(atPath: s.out + ".mp4")
let wr = try AVAssetWriter(outputURL: URL(fileURLWithPath: s.out + ".mp4"), fileType: .mp4); wr.shouldOptimizeForNetworkUse = true
let inp = AVAssetWriterInput(mediaType: .video, outputSettings: [AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: s.w, AVVideoHeightKey: s.h, AVVideoColorPropertiesKey: [AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2, AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2, AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2], AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: s.kbps * 1000, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoMaxKeyFrameIntervalKey: 300]])
let ad = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: inp, sourcePixelBufferAttributes: [kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA, kCVPixelBufferWidthKey as String: s.w, kCVPixelBufferHeightKey as String: s.h])
wr.add(inp); wr.startWriting(); wr.startSession(atSourceTime: .zero)
for f in 0..<Int((total * Double(fps)).rounded()) { autoreleasepool {
  let t = Double(f) / Double(fps); var b: CVPixelBuffer?; CVPixelBufferPoolCreatePixelBuffer(nil, ad.pixelBufferPool!, &b); CVPixelBufferLockBaseAddress(b!, [])
  let g = CGContext(data: CVPixelBufferGetBaseAddress(b!), width: s.w, height: s.h, bitsPerComponent: 8, bytesPerRow: CVPixelBufferGetBytesPerRow(b!), space: space, bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)!
  draw(g, t); let u = (t - (total - s.fade)) / s.fade; if u > 0 { g.saveGState(); g.setAlpha(ease(u)); g.beginTransparencyLayer(auxiliaryInfo: nil); draw(g, 0); g.endTransparencyLayer(); g.restoreGState() }
  if f == 0 { try! NSBitmapImageRep(cgImage: g.makeImage()!).representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: s.out + ".png")) }
  CVPixelBufferUnlockBaseAddress(b!, []); while !inp.isReadyForMoreMediaData { usleep(2000) }; if !ad.append(b!, withPresentationTime: CMTime(value: Int64(f), timescale: Int32(fps))) { fatalError("\(wr.error!)") } } }
inp.markAsFinished(); let sem = DispatchSemaphore(value: 0); wr.finishWriting { sem.signal() }; sem.wait(); print(s.out, total)
