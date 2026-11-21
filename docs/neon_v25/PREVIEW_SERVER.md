# Server xem thử Điện Thái Hòa

Trong workspace gốc:
python "C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v22\chay_thai_hoa.py" --port 8804

Hoặc:
python "C:\Users\Thien An Nguyen\kinh-thanh-hue\tools\serve_preview.py" --port 8804

Server phục vụ dist_thai_hoa, không mở nguồn pilot chưa đồng bộ Neon. /pilot_thai_hoa.html và /thai-hoa-dien/ cũng mở đúng bản runtime này. Có header no-store, MIME JS/WASM, endpoint /__thai_hoa_preview__/status.json và không liệt kê thư mục.

Khi clone repo xuất bản, chạy python tools/serve_preview.py --port 8804 từ checkout; server tự dùng index.html ở gốc repo nếu không có dist_thai_hoa.

Nếu cổng được chọn đang bị dùng, server thử 9 cổng kế tiếp và in URL thật. Chỉ bind 127.0.0.1. Server không tự tắt tiến trình khác.

Bản xem thử cục bộ không đăng ký Service Worker, không sửa HTML xuất bản trên đĩa. SW/caching production cần kiểm riêng.

Kiểm trên máy AanSensei: HTTP 200, bundle app.fde312434c0dbb95.js, Chrome/ANGLE NVIDIA RTX 3050, không có console/page errors trong lượt kiểm ngắn góc Ngai vàng và toàn cảnh. Báo cáo chi tiết trên máy: C:\Users\Thien An Nguyen\kinh-thanh-hue\submit_v27\preview_check.json.
