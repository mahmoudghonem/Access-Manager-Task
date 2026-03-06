"use client";

import { Suspense, useCallback } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useTokens } from "@/hooks/use-tokens";
import { useTokenRenew } from "@/hooks/use-token-renew";
import { useTokenReveal } from "@/hooks/use-token-reveal";
import { TokenFilters } from "@/components/tokens/token-filters";
import { TokenTable } from "@/components/tokens/token-table";
import { TokenTableSkeleton } from "@/components/tokens/token-table-skeleton";

function TokensPage() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const serviceFilter = searchParams.get("service") ?? "all";
  const statusFilter = searchParams.get("status") ?? "all";

  const setFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "all") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname);
    },
    [searchParams, router, pathname],
  );

  const { tokens, loading, refetch } = useTokens({
    service: serviceFilter,
    status: statusFilter,
  });

  const { renewingId, renew } = useTokenRenew(refetch);
  const { revealedTokens, revealing, toggleReveal, isRevealed } = useTokenReveal();

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">{t("app.title")}</h1>
        <p className="text-muted-foreground mt-1">
          {t("app.description")}
        </p>
      </div>

      <div className="mb-6">
        <TokenFilters
          serviceFilter={serviceFilter}
          statusFilter={statusFilter}
          onServiceChange={(v) => setFilter("service", v)}
          onStatusChange={(v) => setFilter("status", v)}
        />
      </div>

      {loading ? (
        <TokenTableSkeleton />
      ) : (
        <TokenTable
          tokens={tokens}
          renewingId={renewingId}
          revealedTokens={revealedTokens}
          revealingId={revealing}
          onRenew={renew}
          onToggleReveal={toggleReveal}
          isRevealed={isRevealed}
        />
      )}
    </main>
  );
}

export default function Home() {
  return (
    <Suspense>
      <TokensPage />
    </Suspense>
  );
}
