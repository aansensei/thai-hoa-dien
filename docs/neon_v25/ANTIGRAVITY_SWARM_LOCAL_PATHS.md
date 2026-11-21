# Antigravity trên máy: hoàn thiện Điện Thái Hòa sau khi ghép Gemini Neon

Bạn là Antigravity đang chạy trực tiếp trên máy AanSensei. Hãy thực hiện sửa nguồn, tích hợp, kiểm độc lập và xuất bản theo từng mốc ổn định. Không chỉ đọc báo cáo rồi nhận PASS, không tạo dự án mới hoặc quay lại bản nguồn có lỗi trước khi ghép Neon.

## 1. Đường dẫn tuyệt đối bắt buộc

Dự án chính:
C:\Users\Thien An Nguyen\kinh-thanh-hue

Gói người dùng đã giao:
C:\Users\Thien An Nguyen\Downloads\thai_hoa_dien_gemini_neon_v25.zip
SHA256: 54f8a1f11e2c995a068e0826c3d69cfccefc2172dfdc1b46db7199ced60855cf

Gói giải nén nguyên bản để tham chiếu, không chỉnh:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\incoming_neon_v25

Runtime đã wire vào dự án:
C:\Users\Thien An Nguyen\kinh-thanh-hue\dist_thai_hoa
C:\Users\Thien An Nguyen\kinh-thanh-hue\dist_thai_hoa\index.html
C:\Users\Thien An Nguyen\kinh-thanh-hue\dist_thai_hoa\assets\app.fde312434c0dbb95.js

Báo cáo và bằng chứng kiểm độc lập trên RTX3050 của máy này:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\WIRING_REPORT.md
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\import_manifest.json
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\neon_dist_manifest.json
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\verification\browser_results.json
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\verification
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\verify_wired_runtime.py

Backup đầy đủ trước wire:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\backup_before_wire

Nguồn cục bộ cần port bản vá vào, KHÔNG mặc định đã đồng bộ Neon:
C:\Users\Thien An Nguyen\kinh-thanh-hue\pilot_thai_hoa.html
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\b02
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\g1
C:\Users\Thien An Nguyen\kinh-thanh-hue\bg

Chỉ dẫn/hồ sơ các vòng trước:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v24\ANTIGRAVITY_8_GOI_THAU.md
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v24\antigravity
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v25\RECHECK_GEMINI_NEON.md
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v25\GEMINI_NEON_PROMPT.md
C:\Users\Thien An Nguyen\kinh-thanh-hue\progress_chatgpt.md

Bản vá Neon để hiểu thuật toán và chuyển về nguồn:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\incoming_neon_v25\submit_v25\gemini_neon\apply_fixes.py
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\incoming_neon_v25\submit_v25\gemini_neon\REPORT_GEMINI_NEON.md
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\incoming_neon_v25\submit_v25\gemini_neon\ACCEPTANCE_MATRIX.md
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\recovered_bundle_tail_reference.js

Lưu ý: apply_fixes.py dùng đường dẫn VM /working_dir/... và vá app.working.js. KHÔNG chạy nguyên script đó trên máy này. Đọc các chuỗi old/new hoặc AST để hiểu thay đổi, rồi triển khai vào module nguồn đọc được. recovered_bundle_tail_reference.js là trích đoạn tham chiếu, không phải module sẵn sàng import và không bao trùm mọi patch.

Build/publish:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v23\build_dist.py
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v23\build_tools\ktx\bin\toktx.exe
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v23\build_tools\package\esbuild.exe
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v23\repo_pages
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v24\safe_sync_pages.py

Repository và live:
https://github.com/aansensei/thai-hoa-dien
https://aansensei.dev/thai-hoa-dien/

Đầu ra của vòng này:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\antigravity
Mỗi gói có thư mục GT01 đến GT08 bên trong, với implementation.md, verification.md, tests và evidence riêng.

## 2. Đọc đúng trạng thái hiện tại

Đã ghép 45 tệp runtime Neon nguyên byte và thêm NEON_IMPORT.json. Chưa port tất cả bản vá sang nguồn local. Không được nói code trong lib/wp/pilot đã đồng bộ chỉ vì dist chạy đúng.

Build cũ có guard khi thấy:
C:\Users\Thien An Nguyen\kinh-thanh-hue\dist_thai_hoa\NEON_IMPORT.json

Không tùy tiện xóa guard/marker rồi chạy build cũ. Hãy port nguồn, build vào thư mục staging riêng, kiểm parity hành vi, rồi mới thay dist. --replace-imported-runtime chỉ là lệnh cho phép thay output, không phải chứng cứ đã port đúng.

Bản import hiện đã được kiểm độc lập trên RTX3050:
* Đủ 8 shot desktop không trôi sau 120 RAF callback; không giả gọi đây là 120 lượt WebGL render.
* Idle 10 giây không trôi camera.
* Tour thường và tour reduced motion đều tự dừng sau chờ thực 31 giây.
* Không có lỗi GL upload/SVG/parser/404 trong hành trình tải bình thường đã kiểm. Cảnh báo SW bị Playwright block là do cấu hình test.
* WebP fallback hoạt động khi chặn KTX2/WASM; chặn cả WebP thì hiện lỗi, không báo low ready.
* PNG 4K thật 3840x2160 đã xuất được trên máy này.
* Mobile overview đã vừa toàn điện. 320px toolbar vẫn cao 92px, 390px là 62px.
* Shot Thừa lưu vẫn bị cột tiền cảnh lớn che vùng cần trình bày.
* Chưa có benchmark active 60s mới hoặc nghiệm thu SW update/offline.
* Chất lượng hình thái lịch sử, HDR/AO/lightmap không tự chuyển thành PASS.

Giữ các kết quả đã sửa. Mục tiêu vòng này là source parity và những lỗi còn lại, không tái tạo lỗi cũ.

## 3. Yêu cầu người dùng mới nhất: biển Thái Hòa Điện kẹt giữa mái

Đây là mục bắt buộc PLAQ01, không được bỏ qua:

“Cái biển Thái Hòa Điện nó còn kẹt giữa cái mái.”

GT03 là chủ phần vị trí/kết cấu, GT04 phối hợp nội dung và tạo hình biển. VERIFY của hai gói phải xác minh riêng phần mình.

* Xác định đúng entrypoint người dùng đang xem và đúng node mesh/sprite/panel/texture tạo biển. Kiểm cả trang toàn cảnh gốc C:\Users\Thien An Nguyen\kinh-thanh-hue\index.html và runtime Điện Thái Hòa trong dist nếu biển xuất hiện khác nhau. Đừng nhầm tiêu đề toolbar với biển kiến trúc.
* Ghi tên object, module tạo object, parent, local/world transform, bounds của biển và mái/xà gần nó. Chưa tìm thấy node không có nghĩa được xóa yêu cầu hay tạo bừa một biển khác.
* Đối chiếu ảnh thực để đặt đúng hệ kết cấu và trục giữa. Không đoán một tọa độ y mới chỉ để ảnh chính diện có vẻ ổn.
* Sửa quan hệ parent/anchor và vị trí sao cho biển không nằm lọt trong khoảng giữa các lớp mái, không xuyên ngói, xà, cổ diêm, không bị mái che phần chữ hoặc khung. Kiểm sau scale fantasy và sau các cập nhật camera.
* Nếu thay/trace chữ, lấy mẫu đã xác minh từ ảnh; không bịa chữ Hán, không tự lật chữ để làm vừa texture. Mặt biển và khung phải cân đối với gian giữa và đọc được ở shot phù hợp.
* Không sửa bằng depthTest=false, renderOrder cưỡng ép, x-ray, ẩn mái/xà, tăng emission quá mức, ép camera vào một góc che lỗi hoặc thu nhỏ biển đến mức không đọc được.
* Nghiệm thu: ảnh trước/sau chính diện, góc nghiêng và cận, ngày/đêm; kiểm hình học khoảng hở và occlusion thực. Dùng world bounds/raycast hoặc kiểm giao lưới thích hợp, không chỉ AABB chung nếu hai hình có khoảng rỗng.
* Lưu hồ sơ riêng:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\antigravity\GT03\PLAQ01
Có node_trace.json, bằng chứng nguồn, ảnh trước/sau và verification.md. Không ký PASS chỉ vì đã đổi tọa độ.

## 4. Đúng 8 gói, mỗi gói 2 swarm

Giữ 16 swarm sau, không lập thêm gói 9 hoặc swarm nghiệm thu tổng thứ ba. Điều phối ngoài các swarm tổng hợp kết quả. Có thể xếp hàng theo giới hạn máy, không giả vờ đã chạy song song nếu nền tảng không hỗ trợ.

GT01_BUILD và GT01_VERIFY: camera/controller và tích hợp.
GT02_BUILD và GT02_VERIFY: tư liệu, văn hóa và nguồn.
GT03_BUILD và GT03_VERIFY: kiến trúc, biển, anchors và nội thất.
GT04_BUILD và GT04_VERIFY: hoa văn, rồng, vật liệu trang trí và nội dung biển.
GT05_BUILD và GT05_VERIFY: hậu cảnh, nền và chiều sâu.
GT06_BUILD và GT06_VERIFY: ánh sáng, pipeline và export.
GT07_BUILD và GT07_VERIFY: UI, mobile và điều khiển.
GT08_BUILD và GT08_VERIFY: texture, build, parity, đo đạc và phát hành.

BUILD sửa feature, viết unit tests phù hợp và giao commit. VERIFY tự thiết kế phép kiểm, không sửa feature rồi tự ký duyệt. VERIFY chỉ sửa test/report trong phạm vi mình, trả lỗi về BUILD và kiểm lại commit mới. Không dựa câu chữ PASS của bên gửi ZIP thay bằng chứng.

## 5. Hợp đồng từng gói

### GT01: Port camera và giữ single owner

Nguồn cần xử lý:
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\camera_controller.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\camera_presets.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\render_loop.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\pilot_thai_hoa.html
C:\Users\Thien An Nguyen\kinh-thanh-hue\tests\camera\test_camera_controller.mjs

Tham chiếu các phần new_jA và new_tail trong apply_fixes.py, không copy tên minified vào kiến trúc nguồn.

BUILD:
* Port controller là camera writer duy nhất; render loop không giữ/update controls đã dispose. Listener invalidate và debug getter theo active controls.
* Default khóa; Khám phá chủ động bật, pan bị chặn, có collision/miền nhìn an toàn; đổi shot trở về khóa.
* FOV/anchors/fit viewport/tour/reduced slideshow có hợp đồng thống nhất. Resize hay toolbar mở không để shot bị kẹt.
* Giữ chính sách dừng tour 30 giây của sản phẩm; API perf tour riêng không sửa thời lượng quảng bá.
* Framing Thừa lưu phải thấy vòm/máng, tránh cột lớn giữa ảnh. Phối hợp GT03/GT07, không tự xóa cột lịch sử.
* Không đổi góc để giấu PLAQ01; vị trí biển phải được sửa ở hình học.

VERIFY:
* Test controller riêng và toàn pilot/render loop; đủ 8 shot, chuyển từ mọi loại state, sau khám phá/tour, idle10s, reduced motion, resize và hidden tab.
* So pose trước/sau ổn định <=1e-4 scene unit, test listener leak/dispose/reinit và input bị chặn đúng.
* Kiểm shot Thừa lưu bằng ảnh/raycast thấy đúng bộ phận, không chỉ target trong AABB.

### GT02: Nguồn văn hóa và chứng cứ cho biển

Nguồn:
C:\Users\Thien An Nguyen\kinh-thanh-hue\refs\dien_thai_hoa
C:\Users\Thien An Nguyen\kinh-thanh-hue\docs\source_manifest.json
C:\Users\Thien An Nguyen\kinh-thanh-hue\credits.json
C:\Users\Thien An Nguyen\kinh-thanh-hue\CREDITS.md
C:\Users\Thien An Nguyen\kinh-thanh-hue\dist_thai_hoa\NGUON_ANH.md

BUILD:
* Chuẩn hóa source manifest cho biển, cổ diêm/liên ba/cột/ngai/rồng: URL, tác giả, license, SHA, góc ảnh, thời kỳ và crop.
* Cấp ảnh đúng vị trí biển, không nhầm hoành phi nội thất, biển ngoài hiên và dải cổ diêm. Nếu chưa đủ bằng chứng ghi rõ, không suy từ tên ref_front.
* Ghi ranh giới lịch sử/suy dựng/fantasy. Bậc không tự thêm lại rồng vì chuỗi mô tả cũ.
* Giữ license CC BY/CC BY-SA, không biến ảnh crop thành CC0; không lấy generated image làm chứng cứ lịch sử.

VERIFY:
* Tự mở nguồn gốc, kiểm crop/chữ/hướng ảnh; kiểm đúng di tích/thời điểm và tư liệu về vị trí biển.
* Mỗi claim runtime truy được nguồn, chỗ chưa xác minh không mang nhãn phục dựng chính xác.

### GT03: Kiến trúc, biển và semantic anchors

Nguồn:
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\b02\module.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\b02\roof.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\b02\anchors.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\b02\interior_core.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\b02\fantasy.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\g1\module.js

BUILD:
* Thực hiện PLAQ01 đầy đủ mục 3. Đây là việc bắt buộc, không ghép thành ghi chú chung.
* Port phần cấu trúc ngai/bửu tán/neo cửa của Neon về nguồn. Tạo anchors từ object/world transform thật sau scale, tránh proxy hộp vô hình chỉ để test exists/AABB qua.
* Giữ khung mái, nền/bậc fantasy cao hơn theo yêu cầu. Kiểm chân cột/nền/bậc/giao mái không hở, xuyên hoặc z-fighting.
* Thừa lưu/vỏ cua có hình học và shot đọc được; không đổi nhãn để che thiếu chi tiết.
* Core geometry thuộc GT03; tách ornaments khỏi fantasy.js trước khi GT04 cùng sửa.

VERIFY:
* Kiểm PLAQ01 ở chính diện, nghiêng và cận; biển không kẹt mái ở toàn miền nhìn hợp lệ.
* Kiểm anchors tồn tại và khớp đối tượng đang vẽ sau batching/instancing; không tính mesh ẩn làm bằng chứng thấy thật.
* So model/reference cùng hướng; ảnh ngai/bửu tán đủ cả phần trên, không bị toolbar hoặc mái cắt.

### GT04: Rồng, hoa văn và tạo hình biển

Nguồn:
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\b02\fantasy.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\b02\interior_core.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\textures_stylized
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v23\tach_hoa_van_tu_anh.py

BUILD:
* Port đúng phần UV, khung/hình dáng ngai, họa tiết bửu tán và châu mái từ Neon; không gắn tên lịch sử chắc chắn nếu vẫn là diễn giải.
* Rồng có silhouette và chi tiết theo reference cung đình Nguyễn; năm móng mỗi chân đọc được, không chỉ đếm metadata.
* Sửa hoa văn cột quá mờ/lặp/sáng tối không đều, seam và nhịp crop cổ diêm/liên ba. Không thay bằng pattern bịa.
* Phối GT03 về khung và mặt biển. Chữ có chứng cứ, không mirror hoặc vẽ nét Hán ngẫu nhiên.

VERIFY:
* So morphology/crop/UV với nguồn, kiểm hình thật từng chân. Negative bỏ một ngón phải bị test phát hiện.
* Kiểm biển đọc rõ và không bị clipping vật lý, không chỉ texture tồn tại. Phân biệt thẩm mỹ và xác minh lịch sử.

### GT05: Hậu cảnh, nền và composition portrait

Nguồn:
C:\Users\Thien An Nguyen\kinh-thanh-hue\bg\illustrated_scene.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\bg\impostor_art.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\bg\building_layout.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\bake_impostors.html

BUILD:
* Giữ sự đa dạng card/baker đã làm, nhưng cải thiện foreground/midground/background, mật độ cây và giảm mảng nền quá trống.
* Ảnh portrait mới thấy mép sân và nền shader tạo đường ranh gắt; xử lý mặt đất chuyển liên tục và độ xa, không để sân như một tấm đảo bị cắt.
* Toàn điện vừa khung nhưng hiện nhỏ ở portrait: phối GT01/GT07 về vùng camera sau UI, tránh chữa bằng crop lại hai đầu điện.
* Giữ tối đa 16 card, color/depth đồng bộ, cạnh alpha và relief không lộ ở biên khám phá. Không gắn tên tòa khi địa lý chưa đủ bằng chứng.
* Bake đầy đủ cả cây, đo byte thực và VRAM riêng; <=800KB là mục tiêu compressed assets, không thay bằng số byte JS.

VERIFY:
* 8 shot, biên góc và mobile/landscape, 3 thời điểm; ảnh chứng minh không lộ mép card/khe đất/sorting.
* Cộng đúng asset bake dùng thật; ghi chất lượng và giới hạn minh họa.

### GT06: Ánh sáng, LDR/HDR và 4K

Nguồn:
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\capture.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\painterly_pass.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\painterly_shader.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\material_atmosphere.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\wp\s2\module.js

BUILD:
* Port capture Neon về nguồn, giữ PNG/JPEG thật 3840x2160, khôi phục renderer/camera state, không mất nền trời/alpha.
* Giữ khai báo trung thực LDR_8bit_sRGB_pre_bloom nếu chưa làm HDR. Nếu nâng HDR, ánh sáng tuyến tính, ACES một lần, output sRGB một lần và fallback capability rõ.
* Men ngói/sky/fog/bóng hợp hướng thời gian; bloom không làm cháy vàng, làm mờ biển và hoa văn.
* Không dùng phát sáng/x-ray để che lỗi PLAQ01.

VERIFY:
* Export lặp, post-off, scale thấp, context lost/restore, kiểm kích thước và màu/pixel thật.
* Test ramp/patch, gamma, highlights và bóng. Không lấy tham số target để thay file kiểm thật.

### GT07: UI 320px và điều khiển

Nguồn:
C:\Users\Thien An Nguyen\kinh-thanh-hue\pilot_thai_hoa.html
C:\Users\Thien An Nguyen\kinh-thanh-hue\pilot_ui.css
Bản tham chiếu:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\incoming_neon_v25\fixed_dist\index.html

BUILD:
* Port shell/UI Neon về nguồn, nối API sạch, không nhét cả bundle vào inline script.
* Sửa toolbar 320px đang cao 92px và nút Điều khiển xuống dòng. Giữ chữ đọc được và nút >=44px, không shrink chữ để ép vừa.
* Giữ In progress, menu mở/đóng, Khám phá/Khóa, trạng thái tour và cách hiện lại UI.
* Thanh shot có dấu hiệu cuộn, không cắt mất nút mà thiếu khả năng tiếp cận. Dialog có focus/Escape và phím tắt không chen form.
* Bố cục ưu tiên điện, giảm vùng che; phối camera fit viewport khi đổi thanh UI.

VERIFY:
* 320/390/430/768/1280/1920px, portrait/landscape, zoom200%, keyboard/touch, reduced motion.
* Không chỉ scrollWidth; ảnh phải thấy đủ điện, biển và shot cận đúng đối tượng.

### GT08: Source parity, texture, build, đo đạc và phát hành

Nguồn:
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\texture_pipeline.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\texture_manifest.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\vendor\three_r128\examples\jsm\loaders\BasisTextureLoader.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\lib\render_quality.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\tools\measure_live.js
C:\Users\Thien An Nguyen\kinh-thanh-hue\tools\run_measure_playwright.mjs
Build và publish theo đường dẫn mục 1.

BUILD:
* Bootstrap nguồn có quản lý git trước làm song song. Repo publish từng là dist-only, không báo reproducible build khi nguồn nằm ngoài repo.
* Port new_tex_mgr/new_basis_formats từ script Neon, guard transcode block size, fallback/retry/dispose và readiness. Re-encode liên ba 108x64 bằng toktx local, UV crop 105/108 để không kéo méo; đừng chỉ giữ KTX2 105x64 rồi tin fallback trên mọi GPU.
* Làm build output staging, manifest/hash/provenance và functional parity. Hash bundle mới có thể khác Neon vì build lại từ nguồn, nhưng hành vi và asset mapping phải khớp.
* Đồng bộ publish chỉ xóa generated file thuộc manifest, không ghi đè dirty worktree. Bảo toàn source/docs/CI và backup. Không chạy script cũ chỉ cảnh báo bẩn rồi copy.
* SW update/offline test riêng, bảo vệ tab cũ và lazy assets; skipWaiting/xóa cache cũ không được làm bản đang mở hỏng.
* Đo active/ambient/idle tách biệt; tour sản phẩm30s khác perf journey60s. GPU sample mới, disjoint/stale xử lý đúng. Ghi GPU/UA/DPR/viewport/scale/cache và network transfer thật.
* Mục tiêu 60fps active, p95<=20ms, 0 WebGL warning phải có raw evidence trên GPU thật. Preview<=2,5MB, full journey<=4MB, MB decimal; file bytes không thay transfer.
* Commit/push các mốc ổn định theo yêu cầu tiến độ, author và committer an nguyen <nguyencaothienan937@gmail.com>. Không force push, không hỏi token qua chat.

VERIFY:
* Máy/checkout sạch build được không cần module ngoài repo. Test build mới không hồi quy camera/texture/SVG/mobile/PLAQ01.
* Negative tests: bỏ guard0x0, hỏng KTX2/WASM/WebP, resize0, lost/restore, dispose, cache cũ và dirty publish. Chỉ assert có chuỗi mã không đủ.
* Formal test active>=60s ở desktop1920/3840 và mobile profile, idle10s riêng; thu console/network đến hết shot/export. Nếu không làm được ghi BLOCKED, không dùng FPS SwiftShader để nhận đạt RTX3050.
* Kiểm file runtime/credits/subpath /thai-hoa-dien/, live bundle trùng commit và cả fresh/cached clients.

## 6. Thứ tự thực hiện và chống tranh file

1. Điều phối đọc tất cả path, kiểm HEAD/status và source hashes hiện tại. Ghi task_board.md, file_ownership.md và acceptance_matrix.md trong submit_v26\antigravity.
2. GT08 bootstrap nguồn/build staging; GT01/GT07 chốt API và single camera owner. Không cho 8 nhóm cùng sửa pilot HTML.
3. GT02 nghiên cứu vị trí biển; GT03 trace và sửa PLAQ01, GT04 chuẩn bị mặt biển/hoa văn. Biển có ticket riêng, không bị chìm trong mục source parity.
4. GT03/GT04 chia core geometry và ornaments trước khi cùng chạm fantasy.js. GT05 phối composition, GT06 lighting/capture và GT07 shell qua API.
5. Từng VERIFY kiểm commit được giao rồi mới tích hợp tuần tự. Sau merge phải kiểm lại phần bị tác động, nhất là camera, biển, source build.
6. Sau kiểm local/staging ổn định mới thay dist và push main. Nếu source parity còn thiếu, nói rõ phần nào, không làm mất runtime Neon đang chạy tốt.

Điều phối không ký PASS thay các VERIFY. Nếu nền tảng không có swarm thực, ghi giới hạn và thực hiện vai trò tuần tự, không giả số agent. Không tạo swarm con vô hạn.

## 7. Luật bảo toàn và bàn giao

Không sửa:
C:\Users\Thien An Nguyen\kinh-thanh-hue\data.js
Không chạm:
C:\Users\Thien An Nguyen\aansensei.github.io

Không reset/stash/xóa thay đổi khác. Giữ EOL hợp file; backup trước ghi đè; không thay framework/engine chỉ để tránh port. Chữ Hán và nguồn ảnh phải được kiểm. Giữ tỷ lệ fantasy nâng nền/thân đã được người dùng cho phép.

Đầu ra mỗi gói dưới:
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\antigravity\GT01
...
C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v26\antigravity\GT08

Verification ghi commit/build, môi trường, lệnh/exit code, expected/actual, PASS/FAIL/BLOCKED/SKIPPED và bằng chứng. Không ghi tất cả PASS từ file nhà cung cấp. Báo cáo PLAQ01 riêng phải hiện trong acceptance matrix và trả lời cuối.

Cập nhật:
C:\Users\Thien An Nguyen\kinh-thanh-hue\progress_chatgpt.md

Hoàn tất đến mã tích hợp, build được, kiểm được và live có thể xem. Trả ngắn: commit/live, đã port gì, đã sửa biển thế nào, đã kiểm gì và còn thiếu gì. Không dừng ở kế hoạch hoặc một câu “đã wire” trong khi nguồn vẫn tạo lại bản cũ.
