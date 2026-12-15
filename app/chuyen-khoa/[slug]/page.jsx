import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageOutlined } from "@mui/icons-material";
import SiteFooter from "../../../components/site-footer";
import SiteHeader from "../../../components/site-header";

const specialties = [
  { slug: "khoa-duoc", title: "Khoa Dược", imageUrl: "/quyen-bo-truong-nguyen-thanh-long-kiem-tra-cong-tac-y-te-tai-ha-tinh1602767625.webp" },
  { slug: "khoa-nhiet-doi", title: "Khoa Nhiệt đới", imageUrl: "/quyen-bo-truong-nguyen-thanh-long-kiem-tra-cong-tac-y-te-tai-ha-tinh1602767625.webp" },
  { slug: "khoa-ngoai", title: "Khoa Ngoại", imageUrl: "/quyen-bo-truong-nguyen-thanh-long-kiem-tra-cong-tac-y-te-tai-ha-tinh1602767625.webp" },
  { slug: "khoa-san", title: "Khoa Sản", imageUrl: "/quyen-bo-truong-nguyen-thanh-long-kiem-tra-cong-tac-y-te-tai-ha-tinh1602767625.webp" },
  { slug: "khoa-3-ck", title: "Khoa 3 CK", imageUrl: "/quyen-bo-truong-nguyen-thanh-long-kiem-tra-cong-tac-y-te-tai-ha-tinh1602767625.webp" },
  { slug: "khoa-hssc-nhi", title: "Khoa HSSC - Nhi", imageUrl: "/quyen-bo-truong-nguyen-thanh-long-kiem-tra-cong-tac-y-te-tai-ha-tinh1602767625.webp" },
  { slug: "khoa-noi", title: "Khoa Nội", imageUrl: "/quyen-bo-truong-nguyen-thanh-long-kiem-tra-cong-tac-y-te-tai-ha-tinh1602767625.webp" },
  { slug: "khoa-yhct", title: "Khoa YHCT", imageUrl: "/quyen-bo-truong-nguyen-thanh-long-kiem-tra-cong-tac-y-te-tai-ha-tinh1602767625.webp" },
  { slug: "khoa-can-lam-sang", title: "Khoa Cận lâm sàng", imageUrl: "/quyen-bo-truong-nguyen-thanh-long-kiem-tra-cong-tac-y-te-tai-ha-tinh1602767625.webp" },
];

const specialtyBySlug = Object.fromEntries(
  specialties.map((specialty) => [specialty.slug, specialty])
);

export function generateStaticParams() {
  return specialties.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: specialtyBySlug[slug]?.title || "Chuyên khoa" };
}

export default async function SpecialtyPage({ params }) {
  const { slug } = await params;
  const specialty = specialtyBySlug[slug];

  if (!specialty) notFound();

  return (
    <>
      <SiteHeader />
      <main className="inner-page specialty-page">
        <section className="page-banner news-banner specialty-banner">
          <div className="container">
            <span className="section-kicker">Chuyên khoa</span>
            <h1>{specialty.title}</h1>
            <div className="breadcrumb">
              <Link href="/">Trang chủ</Link>
              <span>/</span>
              <span>Chuyên khoa</span>
              <span>/</span>
              <strong>{specialty.title}</strong>
            </div>
          </div>
        </section>
        <section className="container specialty-image-section">
          {specialty.imageUrl ? (
            <Image
              src={specialty.imageUrl}
              alt={specialty.title}
              width={1200}
              height={700}
              unoptimized
            />
          ) : (
            <div className="specialty-image-placeholder" role="img" aria-label={`Vị trí ảnh ${specialty.title}`}>
              <ImageOutlined aria-hidden="true" />
              <span>Ảnh chuyên khoa sẽ được bổ sung</span>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
