BÀI TẬP LUYỆN TẬP - PHÁT TRIỂN PHẦN MỀM HƯỚNG DỊCH VỤ

BaoCao.docx   Bài 1, 2 và báo cáo cho bài 3 đến 5 (bài 6)
Bai3_XSD      XSD, XML đúng, XML lỗi, chương trình kiểm tra
Bai4_SOAP     Dịch vụ đổi nhiệt độ và 3 request mẫu cho SoapUI
Bai5_REST     API phòng và collection để import vào Postman

CẦN JDK 8 (bài 4 dùng javax.jws, đã bị gỡ khỏi JDK từ bản 11).
Kiểm tra: java -version  và  javac -version  đều phải ra 1.8

Bài 3:
  cd Bai3_XSD
  javac -encoding UTF-8 KiemTraXml.java
  java KiemTraXml

Bài 4 (để cửa sổ chạy, dừng bằng Ctrl+C):
  cd Bai4_SOAP
  javac -encoding UTF-8 NhietDo.java
  java NhietDo
  SoapUI: New SOAP Project, dán http://localhost:8080/nhietdo?wsdl

Bài 5 (để cửa sổ chạy, dừng bằng Ctrl+C):
  cd Bai5_REST
  javac -encoding UTF-8 PhongRest.java
  java PhongRest
  Postman: Import tệp Phong.postman_collection.json rồi bấm Send từng request

Nếu báo "Address already in use": cổng 8080 hoặc 8081 đang bị chương trình khác dùng.
Tắt chương trình đó hoặc đổi số cổng trong code.
