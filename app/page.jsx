"use client";

import Link from "next/link";
import {
  ArrowForward,
  FavoriteBorder,
  HealthAndSafetyOutlined,
  LocalHospitalOutlined,
  MedicalServicesOutlined,
  PhoneInTalkOutlined,
  ScheduleOutlined,
  VerifiedOutlined,
} from "@mui/icons-material";
import { Button, Chip } from "@mui/material";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import { articles } from "../lib/articles";

const services = [
  {
    icon: <FavoriteBorder />,
    title: "Tim mạch",
    description: "Chăm sóc sức khỏe trái tim cùng chuyên gia đầu ngành.",
    color: "coral",
  },
  {
    icon: <MedicalServicesOutlined />,
    title: "Nhi khoa",
    description: "Đồng hành cùng con yêu trên hành trình lớn khôn.",
    color: "blue",
  },
  {
    icon: <HealthAndSafetyOutlined />,
    title: "Khám tổng quát",
    description: "Chủ động kiểm tra, an tâm sống khỏe mỗi ngày.",
    color: "green",
  },
  {
    icon: <LocalHospitalOutlined />,
    title: "Sản phụ khoa",
    description: "Chăm sóc toàn diện sức khỏe phụ nữ và mẹ bầu.",
    color: "purple",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-wash" aria-hidden="true" />
          <div className="container hero-content">
            <Chip
              className="eyebrow-chip"
              icon={<VerifiedOutlined />}
              label="Chăm sóc tận tâm · Chuẩn y khoa"
            />
            <h1>
              Sức khỏe của bạn,
              <br />
              <span>niềm vui của chúng tôi.</span>
            </h1>
            <p>
              Kiến thức y khoa chính xác, đội ngũ bác sĩ tận tâm và dịch vụ chăm
              sóc sức khỏe luôn bên bạn.
            </p>
            <div className="hero-actions">
              <Button
                component={Link}
                href="/dat-lich-kham"
                variant="contained"
                endIcon={<ArrowForward />}
                className="button-primary"
              >
                Đặt lịch khám
              </Button>
              <a className="hero-phone" href="tel:19001234">
                <span className="phone-icon">
                  <PhoneInTalkOutlined fontSize="small" />
                </span>
                <span>
                  <small>Tư vấn miễn phí</small>
                  <strong>1900 1234</strong>
                </span>
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars" aria-hidden="true">
                <span>👩🏻‍⚕️</span>
                <span>👨🏻‍⚕️</span>
                <span>👩🏽‍⚕️</span>
              </div>
              <div>
                <strong>Được tin chọn bởi 20.000+ gia đình</strong>
                <div className="proof-stars">★★★★★ <span>4.9/5 đánh giá</span></div>
              </div>
            </div>
          </div>
          <div className="hero-appointment-card">
            <span className="appointment-card-icon"><ScheduleOutlined /></span>
            <div>
              <strong>Đặt lịch nhanh chóng</strong>
              <span>Chọn giờ khám phù hợp với bạn</span>
            </div>
            <Button component={Link} href="/dat-lich-kham" aria-label="Đặt lịch khám">
              <ArrowForward />
            </Button>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-grid">
            <div className="trust-item">
              <strong>15+</strong><span>Năm kinh nghiệm</span>
            </div>
            <div className="trust-item">
              <strong>120+</strong><span>Bác sĩ chuyên khoa</span>
            </div>
            <div className="trust-item">
              <strong>20.000+</strong><span>Lượt khám mỗi năm</span>
            </div>
            <div className="trust-note">
              <VerifiedOutlined />
              <span>Chất lượng chăm sóc được đặt lên hàng đầu</span>
            </div>
          </div>
        </section>

        <section className="section container">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Chăm sóc toàn diện</span>
              <h2>Chuyên khoa nổi bật</h2>
              <p>Tìm đúng chuyên khoa, gặp đúng bác sĩ bạn cần.</p>
            </div>
            <Button component={Link} href="/dat-lich-kham" className="text-button" endIcon={<ArrowForward />}>
              Xem tất cả dịch vụ
            </Button>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <Link className="service-card" href="/dat-lich-kham" key={service.title}>
                <span className={`service-icon ${service.color}`}>{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-link">Tìm hiểu thêm <ArrowForward fontSize="small" /></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="doctor-band">
          <div className="container doctor-band-inner">
            <div className="doctor-illustration" aria-hidden="true">
              <div className="doctor-orbit orbit-one" />
              <div className="doctor-orbit orbit-two" />
              <div className="doctor-emoji">👩🏻‍⚕️</div>
              <span className="floating-plus">+</span>
              <span className="floating-heart">♡</span>
            </div>
            <div className="doctor-copy">
              <span className="section-kicker">Đội ngũ chuyên gia</span>
              <h2>Trao gửi niềm tin<br />cho người tận tâm.</h2>
              <p>
                Đội ngũ bác sĩ giàu kinh nghiệm luôn lắng nghe, thấu hiểu và
                đồng hành cùng bạn trong từng quyết định chăm sóc sức khỏe.
              </p>
              <Button component={Link} href="/dat-lich-kham" variant="contained" className="button-primary">
                Gặp bác sĩ của bạn
              </Button>
            </div>
            <div className="doctor-stat">
              <VerifiedOutlined />
              <strong>120+</strong>
              <span>bác sĩ chuyên môn cao</span>
            </div>
          </div>
        </section>

        <section className="section container news-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Sống khỏe mỗi ngày</span>
              <h2>Kiến thức sức khỏe</h2>
              <p>Thông tin hữu ích được chia sẻ bởi chuyên gia y tế.</p>
            </div>
            <Button component={Link} href="/tin-tuc" className="text-button" endIcon={<ArrowForward />}>
              Xem tất cả bài viết
            </Button>
          </div>
          <div className="news-grid">
            {articles.slice(0, 3).map((article) => (
              <Link className="news-card" href={`/tin-tuc/${article.slug}`} key={article.slug}>
                <div className={`news-image ${article.imageClass}`}>
                  <span>{article.imageEmoji}</span>
                  <Chip label={article.category} size="small" />
                </div>
                <div className="news-copy">
                  <span className="news-meta">{article.date} <i /> {article.readTime}</span>
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                  <span className="news-read">Đọc bài viết <ArrowForward fontSize="small" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="cta-section container">
          <div className="cta-card">
            <div className="cta-mark"><FavoriteBorder /></div>
            <div>
              <span className="section-kicker">Chăm sóc sức khỏe chủ động</span>
              <h2>Bắt đầu hành trình sống khỏe hôm nay.</h2>
              <p>Đội ngũ của chúng tôi luôn sẵn sàng lắng nghe bạn.</p>
            </div>
            <Button component={Link} href="/dat-lich-kham" variant="contained" endIcon={<ArrowForward />} className="button-primary">
              Đặt lịch khám
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
