"use client";

import Link from "next/link";
import { ArrowBack, ArrowForward, BookmarkBorder, ShareOutlined } from "@mui/icons-material";
import { Button, Chip } from "@mui/material";
import { articles } from "../../../lib/articles";

export default function ArticleDetail({ article }) {
  const related = articles.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 2);

  return (
    <div className="container detail-container">
      <div className="breadcrumb"><Link href="/">Trang chủ</Link><span>/</span><Link href="/tin-tuc">Tin tức</Link><span>/</span><strong>{article.category}</strong></div>
      <article>
        <div className="detail-heading">
          <Chip label={article.category} className="article-category-chip" />
          <h1>{article.title}</h1>
          <p className="detail-excerpt">{article.excerpt}</p>
          <div className="article-byline">
            <div className="author-avatar">AT</div>
            <div><strong>{article.author}</strong><span>Bác sĩ · {article.date} · {article.readTime}</span></div>
            <div className="detail-actions">
              <Button aria-label="Lưu bài viết"><BookmarkBorder /></Button>
              <Button aria-label="Chia sẻ bài viết"><ShareOutlined /></Button>
            </div>
          </div>
        </div>
        <div className={`detail-cover ${article.imageClass}`}><span>{article.imageEmoji}</span></div>
        <div className="article-body">
          <div className="article-notice"><strong>Lưu ý:</strong> Nội dung dưới đây chỉ mang tính tham khảo và không thay thế cho chẩn đoán hoặc tư vấn y khoa trực tiếp.</div>
          {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="article-signoff">An Tâm luôn sẵn sàng đồng hành cùng bạn trên hành trình chăm sóc sức khỏe.</div>
        </div>
      </article>
      <div className="back-to-news">
        <Button component={Link} href="/tin-tuc" startIcon={<ArrowBack />} className="text-button">Quay lại tin tức</Button>
      </div>
      {related.length > 0 && (
        <section className="related-section">
          <div className="section-heading">
            <div><span className="section-kicker">Đọc thêm</span><h2>Bài viết liên quan</h2></div>
            <Button component={Link} href="/tin-tuc" className="text-button" endIcon={<ArrowForward />}>Tất cả bài viết</Button>
          </div>
          <div className="news-grid related-grid">
            {related.map((item) => (
              <Link className="news-card" href={`/tin-tuc/${item.slug}`} key={item.slug}>
                <div className={`news-image ${item.imageClass}`}><span>{item.imageEmoji}</span><Chip label={item.category} size="small" /></div>
                <div className="news-copy"><span className="news-meta">{item.date} <i /> {item.readTime}</span><h3>{item.title}</h3><p>{item.excerpt}</p></div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
