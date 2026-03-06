"use client";

import { useCallback, useEffect, useState } from "react";
import { Token } from "@/lib/types";

interface UseTokensOptions {
  service: string;
  status: string;
}

interface UseTokensReturn {
  tokens: Token[];
  loading: boolean;
  refetch: () => Promise<void>;
}

export function useTokens({ service, status }: UseTokensOptions): UseTokensReturn {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTokens = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (service !== "all") params.set("service", service);
    if (status !== "all") params.set("status", status);

    const res = await fetch(`/api/tokens?${params.toString()}`);
    const data: Token[] = await res.json();
    setTokens(data);
    setLoading(false);
  }, [service, status]);

  useEffect(() => {
    fetchTokens();
  }, [fetchTokens]);

  return { tokens, loading, refetch: fetchTokens };
}
