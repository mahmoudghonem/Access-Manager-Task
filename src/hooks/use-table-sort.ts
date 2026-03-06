"use client";

import { useMemo, useState } from "react";
import { Token, TokenStatus } from "@/lib/types";

export type SortField = "serviceName" | "expiryDate" | "status";
export type SortDirection = "asc" | "desc";

interface UseTableSortReturn {
  sortField: SortField | null;
  sortDirection: SortDirection;
  sortedTokens: Token[];
  toggleSort: (field: SortField) => void;
}

const STATUS_ORDER: Record<TokenStatus, number> = {
  active: 0,
  expired: 1,
  revoked: 2,
};

export function useTableSort(tokens: Token[]): UseTableSortReturn {
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  function toggleSort(field: SortField) {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  }

  const sortedTokens = useMemo(() => {
    if (!sortField) return tokens;

    return [...tokens].sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case "serviceName":
          comparison = a.serviceName.localeCompare(b.serviceName);
          break;
        case "expiryDate":
          comparison = new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
          break;
        case "status":
          comparison = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
          break;
      }

      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [tokens, sortField, sortDirection]);

  return { sortField, sortDirection, sortedTokens, toggleSort };
}
