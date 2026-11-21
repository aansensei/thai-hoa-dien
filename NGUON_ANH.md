# Ghi nguồn ảnh hoa văn

Mẫu liên ba lấy từ ảnh Bên trong điện Thái Hòa(1).jpg của Pham hieu 94, ngày 02/12/2013, CC BY-SA 3.0. Ảnh được cắt hình chữ nhật, lưu PNG và nén KTX2 hoặc WebP. Các phần chuyển thể từ ảnh này giữ giấy phép CC BY-SA 3.0.

https://commons.wikimedia.org/wiki/File:B%C3%AAn_trong_%C4%91i%E1%BB%87n_Th%C3%A1i_H%C3%B2a(1).jpg

https://creativecommons.org/licenses/by-sa/3.0/

Mẫu cột lấy từ ảnh Colonne du Palais de lHarmonie Suprême (Cité impériale, Hué) (4381968062).jpg của Jean-Pierre Dalbéra, ngày 30/01/2010, CC BY 2.0. Thao tác: cắt vùng thân cột, trải lại lên UV hình trụ, đổi kích thước và nén. Cách trải UV và nhịp lặp trong mô hình là suy dựng.

https://commons.wikimedia.org/wiki/File:Colonne_du_Palais_de_lHarmonie_Supr%C3%AAme_(Cit%C3%A9_imp%C3%A9riale,_Hu%C3%A9)_(4381968062).jpg

https://creativecommons.org/licenses/by/2.0/

Mẫu cổ diêm và cửa tròn cắt từ ảnh Hall of Supreme Harmony Huế 2 của Christophe95, CC BY-SA 4.0. SHA1 ảnh cục bộ khớp f357aeba714ac045163f8e49ab6cb1bc88069582 trên Commons, mã trang 88021884. Thao tác: cắt ảnh, thêm mặt nạ tròn cho cửa, đổi kích thước và nén. Các phần chuyển thể này giữ giấy phép CC BY-SA 4.0. Chữ trong dải ảnh là pixel từ ảnh nguồn, không phải chữ do mã tự tạo. Thứ tự trải lên các mặt mái còn cần đối chiếu.

https://commons.wikimedia.org/w/index.php?curid=88021884

https://creativecommons.org/licenses/by-sa/4.0/

Hậu cảnh là minh họa. Rồng năm móng trên bờ nóc và tỷ lệ fantasy còn cần đối chiếu chi tiết, không dùng để khẳng định nguyên trạng di tích. Bậc thềm không có tượng rồng. Hệ cửa chia ô và bố trí nội thất vẫn có phần suy dựng. Các tệp thư viện giữ giấy phép gốc tương ứng.

## Texture thủ công / procedural và thư viện bên thứ ba

- `tile_hoang_luu_ly_{diff,nor,rough}` và `stone_thanh_slate_{diff,nor,rough}`: texture vật liệu tạo trong dự án (procedural/stylized) cho ngói hoàng lưu ly và đá Thanh, không tuyên bố là ảnh quét hiện vật.
- `lien_ba_anh_that`: ảnh cắt từ nguồn Pham hieu 94 (CC BY-SA 3.0) gốc `105x64`, được đệm biên (edge-clamp) sang `108x64` với UV crop `105/108` để tương thích kích thước bội số 4 của WebGL mà không kéo méo hoa văn.
- Ngai vàng (chân quỳ, lá đề), Bửu Tán (9 họa tiết rồng cách điệu) và quả cầu trên bờ nóc: tạo hình suy dựng mang tính tôn vinh mỹ thuật cung đình Nguyễn, chưa phải bản đo khảo cổ.
- Thư viện sử dụng: Three.js & OrbitControls (MIT, xem `LICENSE.three.txt`), Basis Universal Transcoder (`lib/vendor/basis/`, Apache License 2.0), ZSTD WASM decoder (BSD-3-Clause).
