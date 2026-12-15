"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import DOMPurify from "dompurify";
import { ArrowBack, ArrowForward, BookmarkBorder, ShareOutlined } from "@mui/icons-material";
import { Button, Chip } from "@mui/material";
import { displayDate, uploadUrl } from "../../../lib/api";

export default function ArticleDetail({ post, related }) {
  const content = post.content || post.summary || "";
  const hasHtml = /<\/?[a-z][^>]*>/i.test(content);
  const paragraphs = content
    .split(/\r?\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const articleBodyRef = useRef(null);

  useEffect(() => {
    if (hasHtml && articleBodyRef.current) {
      articleBodyRef.current.innerHTML = DOMPurify.sanitize(content, {
        USE_PROFILES: { html: true },
      });
    }
  }, [content, hasHtml]);

  return (
    <div className="container detail-container">
      <div className="breadcrumb"><Link href="/">Trang chủ</Link><span>/</span><Link href="/tin-tuc">Tin tức</Link><span>/</span><strong>{post.category_name}</strong></div>
      <article>
        <div className="detail-heading">
          <Chip label={post.category_name} className="article-category-chip" />
          <h1>{post.title}</h1>
          <p className="detail-excerpt">{post.summary}</p>
          <div className="article-byline">
            <div className="author-avatar">AT</div>
            <div><strong>{post.author_name || "Ban biên tập Trung tâm Y tế huyện Hương Sơn"}</strong><span>{displayDate(post.published_at)} · {post.view_count || 0} lượt xem</span></div>
            <div className="detail-actions">
              <Button aria-label="Lưu bài viết"><BookmarkBorder /></Button>
              <Button aria-label="Chia sẻ bài viết" onClick={() => navigator.share?.({ title: post.title, url: window.location.href })}><ShareOutlined /></Button>
            </div>
          </div>
        </div>
        {post.thumbnail_url && <div className="detail-cover"><Image src={uploadUrl(post.thumbnail_url)} alt={post.title} fill sizes="100vw" unoptimized /></div>}
        {hasHtml ? (
          <div className="article-body" ref={articleBodyRef} />
        ) : (
          <div className="article-body">
            {paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph.slice(0, 20)}`}>{paragraph}</p>)}
          </div>
        )}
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
              <Link className="news-card" href={`/tin-tuc/${item.slug}`} key={item.id}>
                <div className="news-image image-food">
                  {item.thumbnail_url ? <Image src={uploadUrl(item.thumbnail_url)} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" unoptimized /> : <span>🩺</span>}
                  <Chip label={post.category_name} size="small" />
                </div>
                <div className="news-copy"><span className="news-meta">{displayDate(item.published_at)}</span><h3>{item.title}</h3><p>{item.summary}</p></div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
