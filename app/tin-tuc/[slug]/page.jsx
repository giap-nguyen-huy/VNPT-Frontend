import SiteFooter from "../../../components/site-footer";
import SiteHeader from "../../../components/site-header";
import { articles } from "../../../lib/articles";
import { notFound } from "next/navigation";
import ArticleDetail from "./article-detail";

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "Không tìm thấy bài viết" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: "2026-06-12",
      authors: [article.author],
    },
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <>
      <SiteHeader />
      <main className="inner-page article-detail-page">
        <ArticleDetail article={article} />
      </main>
      <SiteFooter />
    </>
  );
}
