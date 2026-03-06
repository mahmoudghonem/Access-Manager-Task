"use client";

import { useState } from "react";

interface UseTokenRenewReturn {
  renewingId: string | null;
  renew: (tokenId: string) => Promise<void>;
}

export function useTokenRenew(onSuccess: () => Promise<void>): UseTokenRenewReturn {
  const [renewingId, setRenewingId] = useState<string | null>(null);

  async function renew(tokenId: string) {
    setRenewingId(tokenId);
    await fetch(`/api/tokens/${tokenId}/renew`, { method: "POST" });
    await onSuccess();
    setRenewingId(null);
  }

  return { renewingId, renew };
}
