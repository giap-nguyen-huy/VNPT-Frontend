"use client";

import Link from "next/link";
import { Favorite, LocationOnOutlined, PhoneInTalkOutlined } from "@mui/icons-material";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Link href="/" className="brand footer-brand">
            <span className="brand-symbol"><Favorite /></span>
            <span className="brand-name">an tâm<span>.</span><small>TRUNG TÂM Y KHOA</small></span>
          </Link>
          <p>Chăm sóc sức khỏe bằng sự tận tâm, kiến thức y khoa và trái tim luôn lắng nghe.</p>
          <div className="footer-contact"><LocationOnOutlined /> 25 Nguyễn Du, Hai Bà Trưng, Hà Nội</div>
          <div className="footer-contact"><PhoneInTalkOutlined /> 1900 1234</div>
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
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 Trung tâm Y khoa An Tâm. Vì sức khỏe cộng đồng.</span>
          <span>Thông tin trên website chỉ mang tính tham khảo.</span>
        </div>
      </div>
    </footer>
  );
}
