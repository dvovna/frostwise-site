import AVFoundation
let a=CommandLine.arguments, asset=AVURLAsset(url:URL(fileURLWithPath:a[1])), W=720,H=1280
let tr=asset.tracks(withMediaType:.video)[0], rd=try AVAssetReader(asset:asset)
let ro=AVAssetReaderTrackOutput(track:tr,outputSettings:[kCVPixelBufferPixelFormatTypeKey as String:kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange]);rd.add(ro);rd.startReading()
let u=URL(fileURLWithPath:a[2]);try? FileManager.default.removeItem(at:u)
let wr=try AVAssetWriter(outputURL:u,fileType:.mp4);wr.shouldOptimizeForNetworkUse=true
let i=AVAssetWriterInput(mediaType:.video,outputSettings:[AVVideoCodecKey:AVVideoCodecType.h264,AVVideoWidthKey:W,AVVideoHeightKey:H,AVVideoCompressionPropertiesKey:[AVVideoAverageBitRateKey:1100000,AVVideoProfileLevelKey:AVVideoProfileLevelH264HighAutoLevel,AVVideoMaxKeyFrameIntervalKey:120]])
wr.add(i);wr.startWriting();wr.startSession(atSourceTime:.zero);var n=0
while let b=ro.copyNextSampleBuffer(){ if n%2==0{while !i.isReadyForMoreMediaData{usleep(1000)};i.append(b)};n+=1}
i.markAsFinished();let s=DispatchSemaphore(value:0);wr.finishWriting{s.signal()};s.wait();print(wr.status == .completed)
