"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useTokens } from "@/hooks/use-tokens";
import { useTokenRenew } from "@/hooks/use-token-renew";
import { useTokenReveal } from "@/hooks/use-token-reveal";
import { TokenFilters } from "@/components/tokens/token-filters";
import { TokenTable } from "@/components/tokens/token-table";
import { TokenTableSkeleton } from "@/components/tokens/token-table-skeleton";

export default function Home() {
  const { t } = useTranslation();
  const [serviceFilter, setServiceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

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
          onServiceChange={setServiceFilter}
          onStatusChange={setStatusFilter}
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
