import Link from "next/link";
import { Suspense } from "react";
import SiteFooter from "../../components/site-footer";
import SiteHeader from "../../components/site-header";
import ArticleList from "./article-list";

export const metadata = {
  title: "Tin tức sức khỏe",
  description:
    "Cập nhật kiến thức chăm sóc sức khỏe, dinh dưỡng và sống khỏe từ đội ngũ chuyên gia y tế Trung tâm Y tế huyện Hương Sơn.",
};

export default function NewsPage() {
  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        <section className="page-banner news-banner">
          <div className="container">
            <span className="section-kicker">Góc sức khỏe Trung tâm Y tế huyện Hương Sơn</span>
            <h1>Kiến thức tốt,<br /><span>sống khỏe hơn.</span></h1>
            <p>Chia sẻ kiến thức y khoa hữu ích, dễ hiểu và được kiểm duyệt bởi đội ngũ chuyên gia.</p>
            <div className="breadcrumb"><Link href="/">Trang chủ</Link><span>/</span><strong>Tin tức sức khỏe</strong></div>
          </div>
        </section>
        <Suspense fallback={<div className="section container article-list-section" aria-busy="true">Đang tải tin tức...</div>}>
          <ArticleList />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}
