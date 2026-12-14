"use client";

import { Alert } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import ArticleDetail from "./article-detail";
import { apiRequest } from "../../../lib/api";
import { queryKeys } from "../../../lib/query-keys";

export default function ArticleDetailLoader({ slug }) {
  const postQuery = useQuery({
    queryKey: queryKeys.post(slug),
    queryFn: ({ signal }) => apiRequest(`/posts/${encodeURIComponent(slug)}`, { signal }),
    enabled: Boolean(slug),
  });
  const result = postQuery.data;

  return result ? (
    <ArticleDetail post={result.post} related={result.related} />
  ) : (
    <div className="container section">
      {postQuery.isError ? <Alert severity="error">Không tải được bài viết: {postQuery.error.message}</Alert> : <p>Đang tải bài viết...</p>}
    </div>
  );
}
