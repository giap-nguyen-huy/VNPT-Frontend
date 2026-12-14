"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowForward, Search } from "@mui/icons-material";
import { Button, Chip, InputAdornment, Pagination, TextField } from "@mui/material";
import { articles } from "../../lib/articles";

const categories = ["Tất cả", ...Array.from(new Set(articles.map((article) => article.category)))];
const pageSize = 4;

export default function ArticleList() {
  const [category, setCategory] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => articles.filter((article) => {
    const matchesCategory = category === "Tất cả" || article.category === category;
    const searchText = `${article.title} ${article.excerpt} ${article.category}`.toLocaleLowerCase("vi");
    return matchesCategory && searchText.includes(query.trim().toLocaleLowerCase("vi"));
  }), [category, query]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleArticles = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function changeCategory(value) {
    setCategory(value);
    setPage(1);
  }

  function changeQuery(value) {
    setQuery(value);
    setPage(1);
  }

  return (
    <section className="section container article-list-section">
      <div className="article-toolbar">
        <div className="category-filters" aria-label="Lọc theo chuyên mục">
          {categories.map((item) => (
            <Button
              key={item}
              onClick={() => changeCategory(item)}
              className={`category-filter${category === item ? " selected" : ""}`}
              aria-pressed={category === item}
            >
              {item}
            </Button>
          ))}
        </div>
        <TextField
          value={query}
          onChange={(event) => changeQuery(event.target.value)}
          placeholder="Tìm bài viết..."
          size="small"
          className="article-search"
          slotProps={{
            input: { startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> },
            htmlInput: { "aria-label": "Tìm bài viết" },
          }}
        />
      </div>
      <div className="article-count">Hiển thị {visibleArticles.length} trong {filtered.length} bài viết</div>
      {visibleArticles.length ? (
        <div className="news-grid article-grid">
          {visibleArticles.map((article) => (
            <Link className="news-card" href={`/tin-tuc/${article.slug}`} key={article.slug}>
              <div className={`news-image ${article.imageClass}`}>
                <span>{article.imageEmoji}</span>
                <Chip label={article.category} size="small" />
              </div>
              <div className="news-copy">
                <span className="news-meta">{article.date} <i /> {article.readTime}</span>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="news-read">Đọc bài viết <ArrowForward fontSize="small" /></span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-search">
          <span>🔎</span>
          <h2>Chưa tìm thấy bài viết phù hợp</h2>
          <p>Hãy thử từ khóa khác hoặc chọn một chuyên mục khác.</p>
          <Button onClick={() => { changeQuery(""); changeCategory("Tất cả"); }} className="text-button">Xóa bộ lọc</Button>
        </div>
      )}
      {filtered.length > pageSize && (
        <div className="pagination-wrap">
          <Pagination
            count={pageCount}
            page={currentPage}
            onChange={(_, value) => setPage(value)}
            color="primary"
            aria-label="Phân trang bài viết"
          />
        </div>
      )}
    </section>
  );
}
