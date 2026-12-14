import { Suspense } from "react";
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
      <Suspense fallback={<main className="inner-page article-detail-page"><div className="container section"><p>Đang tải bài viết...</p></div></main>}>
        <ArticleContent params={params} />
      </Suspense>
      <SiteFooter />
    </>
  );
}
