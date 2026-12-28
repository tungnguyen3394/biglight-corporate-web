#!/bin/sh
# 2026-12-26 Ảnh đúng cỡ cho điện thoại (LCP): sinh bản WebP nhỏ BÊN CẠNH ảnh gốc — KHÔNG ghi đè, KHÔNG xoá ảnh gốc.
#   <tên>-w<N>.webp  = bản rộng N px (build tự gắn srcset khi thẻ <img> có sizes=… — redesign/build.cjs VARIANTS, tokutei/build.cjs imgset)
#   partners/mNN.webp = logo đối tác, cùng kích thước điểm ảnh với mNN.png (nền trong), chỉ đổi định dạng
# Cần cwebp (brew install webp). Chạy lại khi thêm / đổi ảnh gốc:  sh redesign/tools/img-variants.sh
# File đã có thì bỏ qua (muốn làm lại một ảnh: đổi tên file cũ rồi chạy lại).
set -e
cd "$(dirname "$0")/.."
R=src/img; T=../tokutei/src/img
mk() { # mk <nguồn> <đích> <rộng> [chất lượng]
  [ -f "$2" ] && return 0
  cwebp -quiet -q "${4:-82}" -m 6 -sharp_yuv -resize "$3" 0 "$1" -o "$2"; echo "+ $2"
}
mk $R/hero-meeting5.jpg $R/hero-meeting5-w900.webp 900 78
# 2026-12-28 điện thoại 390px × 2 cần 959px (ảnh hiện rộng 123vw) → bản 900 thiếu, trình duyệt lấy bản 1600 (128 KB). Thêm 1000 (máy ×2) và 1440 (máy ×3)
mk $R/hero-meeting5.jpg $R/hero-meeting5-w1000.webp 1000 78
mk $R/hero-meeting5.jpg $R/hero-meeting5-w1440.webp 1440 78
mk $R/desk-job2.jpg     $R/desk-job2-w640.webp 640
mk $R/shot-job2.jpg     $R/shot-job2-w320.webp 320
for n in field-kogyo field-kensetsu field-inshoku field-gaishoku field-unso field-soko svc-ssw2 engineer-cad; do mk $R/$n.jpg $R/$n-w800.webp 800 74; done
for n in news-kokunai news-renewal news-nhk-kojima news-nhk-kojima-1 news-nhk-kojima-2 news-nhk-kojima-3 news-nhk-kojima-4 news-renewal-2026 news-renewal-2026-vi; do mk $R/$n.jpg $R/$n-w320.webp 320; done
for f in $R/partners/m*.png; do o="${f%.png}.webp"; [ -f "$o" ] || { cwebp -quiet -q 90 -alpha_q 100 -m 6 -sharp_yuv -exact "$f" -o "$o"; echo "+ $o"; }; done
# tokutei dùng chung ảnh 分野 + ảnh hero (tokutei/src/img là bản sao)
for n in field-kogyo field-kensetsu field-inshoku field-gaishoku field-unso field-soko svc-ssw2; do
  [ -f $T/$n.webp ] && [ ! -f $T/$n-w800.webp ] && cp $R/$n-w800.webp $T/$n-w800.webp && echo "+ $T/$n-w800.webp"
done
exit 0
