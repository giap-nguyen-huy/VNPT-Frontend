import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImageOutlined } from "@mui/icons-material";
import { Skeleton } from "@mui/material";
import SiteFooter from "../../../components/site-footer";
import SiteHeader from "../../../components/site-header";
import { apiRequest, uploadUrl } from "../../../lib/api";
import SpecialtyDescription from "./specialty-description";

export const metadata = {
  title: "Chuyên khoa",
};

async function getDepartment(slug) {
  const departments = await apiRequest("/departments", { cache: "no-store" });
  return departments.find((department) => department.slug === slug);
}

async function SpecialtyContent({ params }) {
  const { slug } = await params;
  const department = await getDepartment(slug);

  if (!department) notFound();

  return (
    <main className="inner-page specialty-page">
      <section className="page-banner news-banner specialty-banner">
        <div className="container">
          <span className="section-kicker">Chuyên khoa</span>
          <h1>{department.name}</h1>
          {department.summary && <p>{department.summary}</p>}
          <div className="breadcrumb">
            <Link href="/">Trang chủ</Link>
            <span>/</span>
            <span>Chuyên khoa</span>
            <span>/</span>
            <strong>{department.name}</strong>
          </div>
        </div>
      </section>
      <section className="container specialty-image-section">
        {department.image_url ? (
          <Image
            src={uploadUrl(department.image_url)}
            alt={department.name}
            width={1200}
            height={700}
            unoptimized
          />
        ) : (
          <div className="specialty-image-placeholder" role="img" aria-label={`Vị trí ảnh ${department.name}`}>
            <ImageOutlined aria-hidden="true" />
            <span>Ảnh chuyên khoa sẽ được bổ sung</span>
          </div>
        )}
      </section>
      <section className="container department-content-section">
        <h2>Giới thiệu {department.name}</h2>
        <SpecialtyDescription content={department.description || ""} />
      </section>
    </main>
  );
}

export default function SpecialtyPage({ params }) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<main className="inner-page specialty-page"><div className="container section" aria-label="Đang tải chuyên khoa" aria-busy="true"><Skeleton variant="text" width={220} /><Skeleton variant="text" width="60%" height={64} sx={{ mt: 3 }} /><Skeleton variant="rectangular" height={380} sx={{ mt: 4, borderRadius: 2 }} /><Skeleton variant="text" sx={{ mt: 3 }} /><Skeleton variant="text" width="92%" /></div></main>}>
        <SpecialtyContent params={params} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
