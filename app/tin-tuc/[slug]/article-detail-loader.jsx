"use client";

import { Alert, Skeleton } from "@mui/material";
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
      {postQuery.isError ? (
        <Alert severity="error">Không tải được bài viết: {postQuery.error.message}</Alert>
      ) : (
        <div aria-label="Đang tải bài viết" aria-busy="true">
          <Skeleton variant="text" width={220} />
          <Skeleton variant="text" width="75%" height={64} sx={{ mt: 3 }} />
          <Skeleton variant="text" width="95%" height={28} sx={{ mt: 1 }} />
          <Skeleton variant="text" width="40%" sx={{ mt: 2 }} />
          <Skeleton variant="rectangular" height={380} sx={{ mt: 4, borderRadius: 2 }} />
          <Skeleton variant="text" width="100%" sx={{ mt: 3 }} />
          <Skeleton variant="text" width="92%" />
          <Skeleton variant="text" width="96%" />
        </div>
      )}
    </div>
  );
}
