# CFO · Seat 1 · KIOKU

Candidate `d59db7be83cbcdcdf83a035fac8260c8b5243bdc` · Review `86c7f46` · Plan `017610a`

Không có lỗi chặn nghiệm thu trong phạm vi CFO. Từ kioku-v4, chạy lại `node scripts/verify-v2i-data.mjs /private/tmp/kioku-v2i-input/kioku-ban-giao` thành công. Ba CSV khớp từng trường, 13 series, 18 set, 44 slug duy nhất, mỗi slug thuộc một set. Xem scripts/verify-v2i-data.mjs:58–99 và /private/tmp/kioku-v2i-run/final-data.log.

## Giá bán VND

Đối chiếu trực tiếp data/catalogue.csv với data-v2i-stock, giá trị số và chữ hiển thị trong dist/shop.html cùng 44 trang chi tiết theo cột page. Đúng 10/10 giá, 34 figure không có giá. Shop chỉ lấy stock, kể cả khi dùng chung set hoặc ảnh với bộ sưu tập. Xem components/v2i-utilities/shop.mjs:4–31, components/v2i-catalogue/detail.mjs:23–25 và handoff/review/matrix.md:101.

| Slug | VND |
|---|---:|
| chainsaw-man-beam | 2.000.000 |
| reze | 950.000 |
| ashuraman | 500.000 |
| buffaloman | 500.000 |
| bakugo-ua-class-1a | 950.000 |
| bakugo-this-is-our-story | 700.000 |
| toga-masterlise-stock | 800.000 |
| gamabunta-sofubi | 300.000 |
| jiraiya-kuchiyose | 400.000 |
| yusuke-urameshi | 1.000.000 |

## Dữ liệu cần chủ sở hữu bổ sung

- 9/44 URL nguồn có trong HTML chi tiết, 35 dòng trống, gồm cả ba Bakugo. Chỉ kiểm tra theo CSV, chưa xác minh bên ngoài. Cả 10 hàng bán thiếu nguồn, maker và ngày phát hành. Hai dòng thiếu kích thước và hai dòng thiếu giải. Shop ghi rõ chưa xác minh tình trạng và khả năng bán.
- Toàn bộ CSV thiếu 3 series ở cấp bản ghi, 35 maker, 34 prize, 31 size, 39 release và 31 box. Có 16 figure chưa rõ maker/line và 9 line chưa xác nhận. Giữ nguyên thông tin chưa rõ.
- 32 tham chiếu dùng 30 ảnh khớp từng byte. bakugo-lunge.jpg và toga-their-story.jpg được dùng lại giữa hai nhóm. Thiếu ảnh figure cho gamabunta, katsuyu, manda, godzilla-glowing-back, godzilla-orange-back, tigrex, horned-beast, white-blue-figure. Thiếu ảnh hàng bán cho buffaloman, gamabunta-sofubi, jiraiya-kuchiyose, yusuke-urameshi.
