"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Alert, Button, Chip, InputAdornment, Pagination, Skeleton, TextField } from "@mui/material";
import { ArrowForward, Search } from "@mui/icons-material";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiRequest, displayDate, uploadUrl } from "../../lib/api";
import { queryKeys } from "../../lib/query-keys";

const pageSize = 6;

export default function ArticleList() {
  const searchParams = useSearchParams();
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const categoriesQuery = useQuery({
    queryKey: queryKeys.categories,
    queryFn: ({ signal }) => apiRequest("/categories", { signal }),
  });
  const filters = { page, limit: pageSize, category, search: query.trim() };
  const postsQuery = useQuery({
    queryKey: queryKeys.posts(filters),
    queryFn: ({ signal }) => {
      const params = new URLSearchParams({
        page: String(filters.page),
        limit: String(filters.limit),
      });
      if (filters.category) params.set("category", filters.category);
      if (filters.search) params.set("search", filters.search);
      return apiRequest(`/posts?${params}`, { signal });
    },
    placeholderData: keepPreviousData,
  });
  const categories = categoriesQuery.data || [];
  const items = postsQuery.data?.items || [];
  const pagination = postsQuery.data?.pagination || { total: 0, totalPages: 1 };
  const error = categoriesQuery.error?.message || postsQuery.error?.message;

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
        <div className="category-filters" aria-label="Lọc theo chuyên mục" aria-busy={categoriesQuery.isPending}>
          <Button onClick={() => changeCategory("")} className={`category-filter${!category ? " selected" : ""}`} aria-pressed={!category}>Tất cả</Button>
          {categoriesQuery.isPending
            ? [0, 1, 2].map((item) => <Skeleton key={item} variant="rounded" width={82} height={36} />)
            : categories.map((item) => (
              <Button
                key={item.id}
                onClick={() => changeCategory(item.slug)}
                className={`category-filter${category === item.slug ? " selected" : ""}`}
                aria-pressed={category === item.slug}
              >
                {item.name}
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
      {error && <Alert severity="error" sx={{ mb: 2 }}>Không tải được dữ liệu: {error}</Alert>}
      {postsQuery.isFetching && !postsQuery.isLoading && <Skeleton variant="text" width={180} sx={{ mb: 1 }} />}
      {postsQuery.isLoading ? (
        <Skeleton variant="text" width={180} sx={{ mb: 1 }} />
      ) : (
        <div className="article-count">Hiển thị {items.length} trong {pagination.total} bài viết</div>
      )}
      {postsQuery.isLoading ? (
        <div className="news-grid article-grid" aria-label="Đang tải bài viết" aria-busy="true">
          {Array.from({ length: pageSize }, (_, index) => (
            <div className="news-card" key={index} aria-hidden="true">
              <Skeleton variant="rectangular" height={190} />
              <div className="news-copy">
                <Skeleton variant="text" width="55%" />
                <Skeleton variant="text" height={32} />
                <Skeleton variant="text" />
                <Skeleton variant="text" width="75%" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length ? (
        <div className="news-grid article-grid">
          {items.map((article) => (
            <Link className="news-card" href={`/tin-tuc/${article.slug}`} key={article.id}>
              <div className="news-image image-food">
                {article.thumbnail_url ? <Image src={uploadUrl(article.thumbnail_url)} alt="" fill sizes="(max-width: 700px) 100vw, 33vw" unoptimized /> : <span>🩺</span>}
                <Chip label={article.category_name} size="small" />
              </div>
              <div className="news-copy">
                <span className="news-meta">{displayDate(article.published_at)} <i /> {article.author_name || "Trung tâm Y tế huyện Hương Sơn"}</span>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <span className="news-read">Đọc bài viết <ArrowForward fontSize="small" /></span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-search">
          <span>🔎</span>
          <h2>{postsQuery.isError ? "Không thể tải bài viết" : "Chưa tìm thấy bài viết phù hợp"}</h2>
          <p>Hãy thử từ khóa khác hoặc chọn một chuyên mục khác.</p>
          <Button onClick={() => { changeQuery(""); changeCategory(""); }} className="text-button">Xóa bộ lọc</Button>
        </div>
      )}
      {pagination.totalPages > 1 && (
        <div className="pagination-wrap">
          <Pagination
            count={pagination.totalPages}
            page={page}
            onChange={(_, value) => setPage(value)}
            color="primary"
            aria-label="Phân trang bài viết"
          />
        </div>
      )}
    </section>
  );
}
