"use client";

import Link from "next/link";
import Image from "next/image";
import { EmailOutlined, LocationOnOutlined, PhoneInTalkOutlined } from "@mui/icons-material";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Link href="/" className="brand footer-brand">
            <Image className="brand-logo" src="/logo.png" alt="" width={45} height={45} />
            <span className="brand-name">TRUNG TÂM Y TẾ<small>HUYỆN HƯƠNG SƠN</small></span>
          </Link>
          <p>Chăm sóc sức khỏe bằng sự tận tâm, kiến thức y khoa và trái tim luôn lắng nghe.</p>
          <div className="footer-contact"><LocationOnOutlined /> Tổ dân phố 2, Thị trấn Phố Châu, Hương Sơn, Hà Tĩnh</div>
          <div className="footer-contact"><PhoneInTalkOutlined /><a href="tel:02393875446">02393 875 446</a></div>
          <div className="footer-contact"><EmailOutlined /><a href="mailto:bvdkhuongson@gmail.com">bvdkhuongson@gmail.com</a></div>
        </div>
        <div className="footer-column">
          <h3>Khám và điều trị</h3>
          <Link href="/dat-lich-kham">Chuyên khoa</Link>
          <Link href="/dat-lich-kham">Đội ngũ bác sĩ</Link>
          <Link href="/dat-lich-kham">Đặt lịch khám</Link>
        </div>
        <div className="footer-column">
          <h3>Thông tin</h3>
          <Link href="/tin-tuc">Tin tức sức khỏe</Link>
          <Link href="/tin-tuc">Cẩm nang sống khỏe</Link>
          <Link href="/admin">Quản trị nội dung</Link>
        </div>
        <div className="footer-hours">
          <h3>Giờ làm việc</h3>
          <p>Thứ 2 – Thứ 6 <strong>7:30 – 17:00</strong></p>
          <p>Thứ 7 <strong>7:30 – 12:00</strong></p>
          <p>Chủ nhật <strong>Nghỉ</strong></p>
        </div>
        <div className="footer-stats">
          <h3>Thống kê truy cập</h3>
          <p><span>Tổng truy cập</span><strong>702.127</strong></p>
          <p><span>Số lượt truy cập hôm qua</span><strong>103</strong></p>
          <p><span>Đang online</span><strong>2.122</strong></p>
          <a href="https://www.facebook.com/Benhvienhuongson/" target="_blank" rel="noreferrer">BVĐK Hương Sơn</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2020 Trung tâm Y tế huyện Hương Sơn</span>
          <span>Thông tin trên website chỉ mang tính tham khảo.</span>
        </div>
      </div>
    </footer>
  );
}
