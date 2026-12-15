"use client";

import Link from "next/link";
import {
  CheckCircleOutlineOutlined as CheckCircleOutline,
  FavoriteBorder,
  PhoneInTalkOutlined,
  VerifiedOutlined,
} from "@mui/icons-material";

const benefits = [
  "Chọn lịch khám thuận tiện, không cần chờ đợi lâu",
  "Đội ngũ hỗ trợ gọi xác nhận trong giờ làm việc",
  "Thông tin cá nhân được sử dụng để hỗ trợ đặt lịch",
];

export default function BookingIntro() {
  return (
    <section className="booking-intro">
      <div className="breadcrumb"><Link href="/">Trang chủ</Link><span>/</span><strong>Đặt lịch khám</strong></div>
      <span className="section-kicker">Đặt lịch trực tuyến</span>
      <h1>Chăm sóc sức khỏe<br /><span>bắt đầu từ hôm nay.</span></h1>
      <p>Chọn thời gian phù hợp, phần còn lại hãy để đội ngũ Trung tâm Y tế huyện Hương Sơn đồng hành cùng bạn.</p>
      <ul className="booking-benefits">
        {benefits.map((benefit) => <li key={benefit}><CheckCircleOutline />{benefit}</li>)}
      </ul>
      <div className="booking-callout">
        <span><PhoneInTalkOutlined /></span>
        <div><small>Cần hỗ trợ đặt lịch?</small><a href="tel:02393875446">02393 875 446</a></div>
        <span className="booking-call-hours">7:30 – 17:00</span>
      </div>
      <div className="booking-trust"><VerifiedOutlined /><span><strong>Đội ngũ y tế chuyên môn</strong><small>Luôn lắng nghe và chăm sóc bạn</small></span><FavoriteBorder /></div>
    </section>
  );
}
