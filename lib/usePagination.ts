"use client";

import { useState } from "react";

export function usePagination(itemCount: number, pageSize: number) {
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(itemCount / pageSize));
  const safePage = Math.min(page, pageCount);

  const start = itemCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, itemCount);

  return { page: safePage, setPage, pageCount, start, end };
}
