import Link from "next/link";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";

export default function DepartmentPageLayout({ title, children }) {
  return (
    <>
      <SiteHeader />
      <main className="inner-page department-page">
        <section className="page-banner news-banner department-banner">
          <div className="container">
            <span className="section-kicker">Phòng chức năng</span>
            <h1>{title}</h1>
            <div className="breadcrumb">
              <Link href="/">Trang chủ</Link>
              <span>/</span>
              <span>Phòng chức năng</span>
              <span>/</span>
              <strong>{title}</strong>
            </div>
          </div>
        </section>
        <article className="container department-content">{children}</article>
      </main>
      <SiteFooter />
    </>
  );
}
