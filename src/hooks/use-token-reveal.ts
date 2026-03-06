"use client";

import { useCallback, useState } from "react";

interface UseTokenRevealReturn {
  revealedTokens: Record<string, string>;
  revealing: string | null;
  toggleReveal: (tokenId: string) => Promise<void>;
  isRevealed: (tokenId: string) => boolean;
}

export function useTokenReveal(): UseTokenRevealReturn {
  const [revealedTokens, setRevealedTokens] = useState<Record<string, string>>({});
  const [revealing, setRevealing] = useState<string | null>(null);

  const isRevealed = useCallback(
    (tokenId: string) => tokenId in revealedTokens,
    [revealedTokens]
  );

  const toggleReveal = useCallback(
    async (tokenId: string) => {
      // If already revealed, hide it
      if (tokenId in revealedTokens) {
        setRevealedTokens((prev) => {
          const next = { ...prev };
          delete next[tokenId];
          return next;
        });
        return;
      }

      // Fetch full token from API
      setRevealing(tokenId);
      const res = await fetch(`/api/tokens/${tokenId}/reveal`);
      if (res.ok) {
        const data: { rawToken: string } = await res.json();
        setRevealedTokens((prev) => ({ ...prev, [tokenId]: data.rawToken }));
      }
      setRevealing(null);
    },
    [revealedTokens]
  );

  return { revealedTokens, revealing, toggleReveal, isRevealed };
}
