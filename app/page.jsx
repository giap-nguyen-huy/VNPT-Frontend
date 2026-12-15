"use client";

import Link from "next/link";
import Image from "next/image";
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
import { Alert, Button, Chip, Skeleton } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import SiteFooter from "../components/site-footer";
import SiteHeader from "../components/site-header";
import { apiRequest, displayDate, uploadUrl } from "../lib/api";
import { queryKeys } from "../lib/query-keys";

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
  const homeQuery = useQuery({
    queryKey: queryKeys.home,
    queryFn: ({ signal }) => apiRequest("/home", { signal }),
  });
  const home = homeQuery.data;
  const departments = home?.departments || [];
  const featuredPosts = home?.featuredPosts || [];
  const banner = home?.banners?.[0];

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          {homeQuery.isPending
            ? <Skeleton variant="rectangular" className="hero-image" aria-hidden="true" sx={{ backgroundImage: "none", backgroundColor: "#dfe9e5" }} />
            : <div className="hero-image" aria-hidden="true" style={banner?.image_url ? { backgroundImage: `url("${uploadUrl(banner.image_url)}")` } : undefined} />}
          <div className="hero-wash" aria-hidden="true" />
          <div className="container hero-content">
            <Chip
              className="eyebrow-chip"
              icon={<VerifiedOutlined />}
              label="Chăm sóc tận tâm · Chuẩn y khoa"
            />
            <h1>
              {homeQuery.isPending ? (
                <>
                  <Skeleton variant="text" width="80%" height={66} />
                  <Skeleton variant="text" width="90%" height={66} />
                </>
              ) : (
                <>
                  {banner?.title || "Sức khỏe của bạn,"}
                  <br />
                  {!banner?.title && <span>niềm vui của chúng tôi.</span>}
                </>
              )}
            </h1>
            <p>
              Kiến thức y khoa chính xác, đội ngũ bác sĩ tận tâm và dịch vụ chăm
              sóc sức khỏe luôn bên bạn.
            </p>
            <div className="hero-actions">
              <Button
                component={Link}
                href={banner?.link_url || "/dat-lich-kham"}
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
          {homeQuery.isError && <Alert severity="error" sx={{ mb: 2 }}>Không tải được dữ liệu trang chủ: {homeQuery.error.message}</Alert>}
          <div className="service-grid" aria-busy={homeQuery.isPending}>
            {homeQuery.isPending
              ? Array.from({ length: 4 }, (_, index) => (
                <div className="service-card" key={index} aria-hidden="true">
                  <Skeleton variant="rounded" width={43} height={43} />
                  <Skeleton variant="text" width="70%" height={32} sx={{ mt: 1.5 }} />
                  <Skeleton variant="text" width="100%" />
                  <Skeleton variant="text" width="85%" />
                </div>
              ))
              : departments.map((department, index) => {
                const service = services[index % services.length];
                return (
                  <Link className="service-card" href={`/dat-lich-kham${department.slug ? `?khoa=${encodeURIComponent(department.slug)}` : ""}`} key={department.id}>
                    <span className={`service-icon ${service.color}`}>{service.icon}</span>
                    <h3>{department.name}</h3>
                    <p>{department.summary || department.description || service.description}</p>
                    <span className="service-link">Tìm hiểu thêm <ArrowForward fontSize="small" /></span>
                  </Link>
                );
              })}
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
          <div className="news-grid" aria-busy={homeQuery.isPending}>
            {homeQuery.isPending
              ? Array.from({ length: 3 }, (_, index) => (
                <div className="news-card" key={index} aria-hidden="true">
                  <Skeleton variant="rectangular" height={190} />
                  <div className="news-copy">
                    <Skeleton variant="text" width="55%" />
                    <Skeleton variant="text" height={32} />
                    <Skeleton variant="text" />
                    <Skeleton variant="text" width="75%" />
                  </div>
                </div>
              ))
              : featuredPosts.slice(0, 3).map((article) => (
                <Link className="news-card" href={`/tin-tuc/${article.slug}`} key={article.id}>
                  <div className="news-image image-food">
                    {article.thumbnail_url ? <Image src={uploadUrl(article.thumbnail_url)} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" unoptimized /> : <span>🩺</span>}
                    <Chip label={article.category_name} size="small" />
                  </div>
                  <div className="news-copy">
                    <span className="news-meta">{displayDate(article.published_at)} <i /> {article.author_name || "An Tâm"}</span>
                    <h3>{article.title}</h3>
                    <p>{article.summary}</p>
                    <span className="news-read">Đọc bài viết <ArrowForward fontSize="small" /></span>
                  </div>
                </Link>
              ))}
            {!homeQuery.isLoading && home && featuredPosts.length === 0 && <p>Chưa có bài viết nổi bật.</p>}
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
