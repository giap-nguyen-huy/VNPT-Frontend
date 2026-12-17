"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowBackIosNew,
  ArrowForward,
  ArrowForwardIos,
  FavoriteBorder,
  HealthAndSafetyOutlined,
  LocalHospitalOutlined,
  MedicalServicesOutlined,
  PhoneInTalkOutlined,
  ScheduleOutlined,
  VerifiedOutlined,
} from "@mui/icons-material";
import { Alert, Button, Chip, IconButton, Skeleton } from "@mui/material";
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

const leaders = [
  { name: "Lê Thị Thanh Thủy", role: "TP Tài chính kế toán", image: "/leaders/tp-tckt.jpg" },
  { name: "Lê Đình Hạnh", role: "Trưởng phòng TCHC", image: "/leaders/tp-tchc.jpg" },
  { name: "Từ Đăng Trường", role: "BS CKI - TP KHTH", image: "/leaders/tp-khth.jpg" },
  { name: "Đinh Văn Giang", role: "Phó phòng KHTH", image: "/leaders/pp-khth.jpg" },
  { name: "Lê Nhật Thành", role: "Giám đốc Trung tâm", image: "/leaders/giam-doc.jpg" },
  { name: "Nguyễn Viết Thanh", role: "Phó Giám đốc", image: "/leaders/pho-giam-doc.jpg" },
  { name: "Vương Khả Quý", role: "Phó Giám đốc", image: "/leaders/pho-giam-doc-2.jpg" },
  { name: "Nguyễn Văn Điền", role: "Phó Giám đốc", image: "/leaders/pho-giam-doc-3.jpg" },
];

function getHomeNewsSections(posts) {
  const latest = posts.slice(0, 3);
  const latestIds = new Set(latest.map((post) => post.id));

  const professional = posts.filter((post) => {
    if (latestIds.has(post.id)) return false;
    const category = `${post.category_name || ""} ${post.category_slug || ""}`.toLocaleLowerCase("vi");
    return /chuyen.mon|chuyen mon|chuyên môn|y khoa|khoa học|hội nghị|đào tạo|seminar/.test(category);
  });

  const community = posts.filter((post) => {
    if (latestIds.has(post.id)) return false;
    const category = `${post.category_name || ""} ${post.category_slug || ""}`.toLocaleLowerCase("vi");
    return /cong dong|cộng đồng|từ thiện|thiện nguyện|tuyên truyền|khám.* miễn phí|sự kiện/.test(category);
  });

  const usedIds = new Set([...latestIds, ...professional.map((post) => post.id), ...community.map((post) => post.id)]);
  const remaining = posts.filter((post) => !usedIds.has(post.id));

  while (professional.length < 3 && remaining.length) professional.push(remaining.shift());
  while (community.length < 3 && remaining.length) community.push(remaining.shift());

  return [
    {
      title: "Tin tức mới nhất",
      description: "Cập nhật nhanh thông tin từ Trung tâm.",
      className: "topic-latest",
      posts: latest,
    },
    {
      title: "Hoạt động chuyên môn",
      description: "Sinh hoạt chuyên môn và cập nhật y khoa.",
      className: "topic-professional",
      posts: professional.slice(0, 3),
    },
    {
      title: "Hoạt động cộng đồng",
      description: "Hành trình chăm sóc sức khỏe cộng đồng.",
      className: "topic-community",
      posts: community.slice(0, 3),
    },
  ];
}

export default function Home() {
  const homeQuery = useQuery({
    queryKey: queryKeys.home,
    queryFn: ({ signal }) => apiRequest("/home", { signal }),
  });
  const home = homeQuery.data;
  const departments = home?.departments || [];
  const featuredPosts = home?.featuredPosts || [];
  const banners = home?.banners || [];
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);
  const [isBannerPaused, setIsBannerPaused] = useState(false);
  const leaderViewportRef = useRef(null);

  useEffect(() => {
    if (banners.length < 2 || isBannerPaused) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveBannerIndex((index) => (index + 1) % banners.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [banners.length, isBannerPaused]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      const viewport = leaderViewportRef.current;
      if (!viewport) return;
      const card = viewport.querySelector(".leader-card");
      const step = card ? card.getBoundingClientRect().width + 24 : viewport.clientWidth;
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      viewport.scrollTo({
        left: viewport.scrollLeft >= maxScroll - 2 ? 0 : viewport.scrollLeft + step,
        behavior: "smooth",
      });
    }, 5000);
    return () => window.clearInterval(intervalId);
  }, []);

  const currentBannerIndex = banners.length ? activeBannerIndex % banners.length : 0;
  const activeBanner = banners[currentBannerIndex];
  const bannerSlideContent = activeBanner && (
    <>
      <Image
        src={uploadUrl(activeBanner.image_url)}
        alt=""
        fill
        sizes="(max-width: 760px) 100vw, 1160px"
        unoptimized
        priority={currentBannerIndex === 0}
      />
      <div className="event-banner-copy">
        <span>SỰ KIỆN NỔI BẬT</span>
        <h3>{activeBanner.title}</h3>
        {activeBanner.link_url && <strong>Xem chi tiết <ArrowForward fontSize="small" /></strong>}
      </div>
    </>
  );

  return (
    <>
      <SiteHeader />
      <main>
        {(homeQuery.isPending || banners.length > 0) && (
          <section className="section container event-banner-section">
            {homeQuery.isPending ? (
              <Skeleton variant="rounded" className="event-banner-skeleton" />
            ) : activeBanner && (
              <div
                className="event-banner-carousel"
                role="region"
                aria-roledescription="carousel"
                aria-label="Banner sự kiện"
                onMouseEnter={() => setIsBannerPaused(true)}
                onMouseLeave={() => setIsBannerPaused(false)}
                onFocus={() => setIsBannerPaused(true)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) setIsBannerPaused(false);
                }}
              >
                {activeBanner.link_url ? (
                  <Link href={activeBanner.link_url} className="event-banner-slide" aria-label={activeBanner.title}>
                    {bannerSlideContent}
                  </Link>
                ) : (
                  <div className="event-banner-slide">{bannerSlideContent}</div>
                )}
                {banners.length > 1 && (
                  <>
                    <IconButton
                      className="event-banner-arrow previous"
                      aria-label="Banner trước"
                      onClick={() => setActiveBannerIndex((currentBannerIndex - 1 + banners.length) % banners.length)}
                    >
                      <ArrowBackIosNew />
                    </IconButton>
                    <IconButton
                      className="event-banner-arrow next"
                      aria-label="Banner tiếp theo"
                      onClick={() => setActiveBannerIndex((currentBannerIndex + 1) % banners.length)}
                    >
                      <ArrowForwardIos />
                    </IconButton>
                    <div className="event-banner-dots" aria-label="Chọn banner">
                      {banners.map((item, index) => (
                        <button
                          key={item.id}
                          type="button"
                          className={index === currentBannerIndex ? "active" : ""}
                          aria-label={`Hiển thị banner ${index + 1}`}
                          aria-current={index === currentBannerIndex ? "true" : undefined}
                          onClick={() => setActiveBannerIndex(index)}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </section>
        )}

        {/* <section className="section container">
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
        </section> */}

        {/* <section className="doctor-band">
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
        </section> */}

        <section className="section container news-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">Tin tức & hoạt động</span>
              <h2>Thông tin nổi bật</h2>
              <p>Cập nhật tin tức, hoạt động chuyên môn và hoạt động cộng đồng.</p>
            </div>
            <Button component={Link} href="/tin-tuc" className="text-button" endIcon={<ArrowForward />}>
              Xem tất cả bài viết
            </Button>
          </div>
          <div className="news-topic-grid" aria-busy={homeQuery.isPending}>
            {homeQuery.isPending
              ? Array.from({ length: 3 }, (_, index) => (
                <div className="news-topic-card" key={index} aria-hidden="true">
                  <Skeleton variant="text" width="65%" height={28} />
                  <Skeleton variant="rectangular" height={190} sx={{ mt: 1.5 }} />
                  <Skeleton variant="text" height={30} sx={{ mt: 1.5 }} />
                  <Skeleton variant="text" />
                </div>
              ))
              : getHomeNewsSections(featuredPosts).map((section) => (
                <div className={`news-topic-card ${section.className}`} key={section.title}>
                  <div className="news-topic-heading">{section.title}</div>
                  {section.posts.length
                    ? (
                      <div className="news-topic-list">
                        {section.posts.map((article) => (
                          <Link className="news-topic-featured" href={`/tin-tuc/${article.slug}`} key={article.id}>
                            <div className="news-topic-image">
                              {article.thumbnail_url
                                ? <Image src={uploadUrl(article.thumbnail_url)} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" unoptimized />
                                : <span>🩺</span>}
                            </div>
                            <div className="news-topic-copy">
                              <h4>{article.title}</h4>
                              <p>{article.summary}</p>
                              <div className="news-topic-meta">
                                <span className="news-meta"><i /> {displayDate(article.published_at)} <i /> {article.author_name || "Trung tâm Y tế huyện Hương Sơn"}</span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )
                    : <p className="news-topic-empty">Chưa có bài viết.</p>}
                </div>
              ))}
          </div>
        </section>

        <section className="leadership-section" aria-labelledby="leadership-title">
          <div className="container leadership-inner">
            <div className="leadership-heading">
              <h2 id="leadership-title">ĐỘI NGŨ LÃNH ĐẠO</h2>
              <p>
                Trung tâm Y tế huyện Hương Sơn quy tụ đội ngũ chuyên gia, lãnh đạo giàu kinh nghiệm,
                luôn tận tâm chăm sóc và bảo vệ sức khỏe người bệnh.
              </p>
            </div>
            <div className="leadership-carousel">
              <button
                type="button"
                className="leadership-arrow leadership-arrow-prev"
                aria-label="Lãnh đạo trước"
                onClick={() => {
                  const viewport = leaderViewportRef.current;
                  const card = viewport?.querySelector(".leader-card");
                  const step = card ? card.getBoundingClientRect().width + 24 : viewport?.clientWidth || 0;
                  viewport?.scrollBy({ left: -step, behavior: "smooth" });
                }}
              >
                <ArrowBackIosNew />
              </button>
              <div ref={leaderViewportRef} className="leadership-viewport">
                <div className="leadership-track">
                  {leaders.map((leader) => (
                    <article className="leader-card" key={leader.name}>
                      <div className="leader-photo">
                        {leader.image && (
                          <Image
                            src={leader.image}
                            alt={`Ảnh ${leader.name}`}
                            fill
                            sizes="(max-width: 760px) 50vw, 25vw"
                          />
                        )}
                      </div>
                      <h3>{leader.name}</h3>
                      <p>{leader.role}</p>
                    </article>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className="leadership-arrow leadership-arrow-next"
                aria-label="Lãnh đạo tiếp theo"
                onClick={() => {
                  const viewport = leaderViewportRef.current;
                  const card = viewport?.querySelector(".leader-card");
                  const step = card ? card.getBoundingClientRect().width + 24 : viewport?.clientWidth || 0;
                  const maxScroll = viewport ? viewport.scrollWidth - viewport.clientWidth : 0;
                  if (viewport?.scrollLeft >= maxScroll - 2) viewport.scrollTo({ left: 0, behavior: "smooth" });
                  else viewport?.scrollBy({ left: step, behavior: "smooth" });
                }}
              >
                <ArrowForwardIos />
              </button>
            </div>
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
