import { Suspense } from "react";
import { Skeleton } from "@mui/material";
import SiteFooter from "../../../components/site-footer";
import SiteHeader from "../../../components/site-header";
import ArticleDetailLoader from "./article-detail-loader";

export const metadata = {
  title: "Bài viết sức khỏe",
};

async function ArticleContent({ params }) {
  const { slug } = await params;

  return (
    <main className="inner-page article-detail-page">
      <ArticleDetailLoader slug={slug} />
    </main>
  );
}

export default function ArticleDetailPage({ params }) {
  return (
    <>
      <SiteHeader />
      <Suspense fallback={<main className="inner-page article-detail-page"><div className="container section" aria-label="Đang tải bài viết" aria-busy="true"><Skeleton variant="text" width={220} /><Skeleton variant="text" width="75%" height={64} sx={{ mt: 3 }} /><Skeleton variant="rectangular" height={380} sx={{ mt: 4, borderRadius: 2 }} /><Skeleton variant="text" sx={{ mt: 3 }} /><Skeleton variant="text" width="92%" /><Skeleton variant="text" width="96%" /></div></main>}>
        <ArticleContent params={params} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
