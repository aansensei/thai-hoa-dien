# Ghép runtime Gemini Neon và kiểm độc lập
Ngày: 21/11/2026.

## Đầu vào và vị trí trên máy
ZIP: C:\Users\Thien An Nguyen\Downloads\thai_hoa_dien_gemini_neon_v25.zip
SHA256 ZIP: 54f8a1f11e2c995a068e0826c3d69cfccefc2172dfdc1b46db7199ced60855cf
Thư mục giải nén: C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\incoming_neon_v25
Runtime đã ghép: C:\Users\Thien An Nguyen\kinh-thanh-hue\dist_thai_hoa
Bundle: assets/app.fde312434c0dbb95.js
Backup trước ghép: C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\backup_before_wire
Manifest: C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\neon_dist_manifest.json

Đã kiểm ZIP không có đường dẫn thoát thư mục, symlink hoặc dung lượng giải nén bất thường. 74 entry, 24.464.980 byte giải nén. Không chạy apply_fixes.py của nhà cung cấp vì script dùng đường dẫn VM và vá bundle, không phải script port nguồn trên máy này.

45 tệp của fixed_dist được sao chép nguyên byte vào dist, thêm NEON_IMPORT.json. Chỉ bỏ 5 output cũ thuộc manifest đã quản lý, có backup byte đầy đủ. Bundle khớp hash tên fde312434c0dbb95. Mọi tệp được import khớp hash sau copy.

## Giới hạn quan trọng: chưa đồng bộ module nguồn
Đây là tích hợp runtime prebuilt, không phải backport đầy đủ sang lib/wp/pilot. Bộ ZIP không có mã nguồn module gốc đã sửa. Nguồn cục bộ cũ vẫn được giữ nguyên; không giả báo nó đã có toàn bộ bản vá Neon.

submit_v23/build_dist.py đã có guard trước mọi thao tác ghi output: nếu dist có NEON_IMPORT.json thì dừng, trừ khi người vận hành truyền --replace-imported-runtime. Guard đã được chạy thử và dừng như dự kiến. Flag này không chứng minh source đã đồng bộ; Antigravity chỉ dùng sau khi đã port và kiểm parity. Backup build script gốc có trong backup_before_wire.

Không chạy build cũ mù quáng: nó sẽ tạo lại lỗi controls/texture đã được runtime Neon sửa.

## Đã kiểm độc lập trên máy này
Lệnh runner: python C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\verify_wired_runtime.py
Bằng chứng: C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\verification\browser_results.json
Chrome headless, ANGLE D3D11, NVIDIA GeForce RTX 3050 Laptop GPU. Các số dưới đây là kiểm chức năng, không phải chứng nhận 60fps/p95 GPU 60 giây.

* Desktop 1280x800: đủ 8 shot, sau 120 RAF callback mỗi shot sai số vị trí trước/sau bằng 0. Shot Ngai vàng giờ nhìn được ghế ở giữa. Đây là thử 120 RAF callback, không giả gọi là 120 lượt WebGL render.
* Idle 10 giây: không trôi pose. Tour thực chờ 31 giây tự dừng, quay về locked; aria-pressed false.
* Reduced motion 1280x800: ba shot cận không trôi; tour trình chiếu tĩnh sau chờ thực 31 giây đã dừng, policy reduced_static_slideshow.
* Mobile UA/touch thật trong profile giả lập: viewport 320x568 và 390x844. Toàn cảnh đã chứa được toàn điện. Chưa kiểm trên điện thoại vật lý.
* Normal load: không có page error, lỗi SVG, GL upload hoặc HTTP 404 trong hành trình đã chạy. Cảnh báo Service Worker registration blocked là do test chủ ý block SW, không phải lỗi sản phẩm. SW update/offline chưa được nghiệm thu.
* Chặn KTX2/WASM: highTexturesLoaded=10, highTexturesFailed=0, WebP fallback hoạt động. ERR_FAILED là request bị runner chủ ý abort.
* Chặn cả WebP: lowTexturesLoaded=0, lowTexturesFailed=11; không có lowTexturesReadyAt; progress hiện lỗi và không tự ẩn. Các lỗi mạng trong ca này là lỗi cố ý.
* PNG xuất mới trên máy này: 3840x2160, RGBA, 8.676.823 byte. Tệp: C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\verification\capture_4k.png.
* Hash bundle không thay đổi trong phép kiểm. Browser/server kiểm thử được đóng sau chạy.

## Còn phải xử lý, không ghi PASS chung
1. PLAQ01, yêu cầu mới của người dùng: biển Thái Hòa Điện còn kẹt giữa các lớp mái. Phải đưa thành mục sửa riêng trong prompt Antigravity. Chưa xác định được node biển chỉ bằng tìm chuỗi trong các module đọc được, nên đây là lỗi người dùng báo cần trace đúng entrypoint/mesh, không giả đã đo được vị trí biển bằng JSON. Phải kiểm cả index.html toàn cảnh gốc và runtime dist nếu người dùng đang nhìn hai entry khác nhau.
2. Source parity và reproducible build: chưa có; đây là ưu tiên đầu cho Antigravity.
3. Shot Thừa lưu vẫn bị một cột tiền cảnh lớn che tâm ảnh mới; không đủ để nghiệm thu trình bày vòm/máng.
4. Mobile 320px toolbar cao 92px; 390px là 62px. Cần sửa 320px và giữ vùng chạm.
5. Toàn cảnh portrait đã vừa điện nhưng điện nhỏ, nhiều vùng đất trống; mép sân và nền shader còn tạo ranh giới gắt. Cần duyệt composition và chiều sâu riêng.
6. Thẩm mỹ rồng, cột, ngai/bửu tán vẫn là diễn giải đơn giản; nguồn ảnh và đếm móng không thay thế đối chiếu hình thái.
7. Liên ba KTX2 105x64 vẫn đi kèm, dù guard và WebP padding tránh lỗi ở runtime đã thử. Cần encode nguồn 108x64 với UV crop đúng và thử nhiều GPU.
8. Pipeline hiện khai báo trung thực LDR_8bit_sRGB_pre_bloom. HDR/AO/lightmap chưa thể tự ghi là đã làm.
9. Chưa có benchmark active 60 giây mới hoặc test SW upgrade/offline. Không dùng số SwiftShader do bên gửi đo để nhận hiệu năng RTX3050.

Prompt bàn giao trên máy: C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\ANTIGRAVITY_SWARM_LOCAL_PATHS.md
