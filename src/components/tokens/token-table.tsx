"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Token, TokenStatus } from "@/lib/types";
import { useTableSort, SortField, SortDirection } from "@/hooks/use-table-sort";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TokenCell } from "./token-cell";

const statusStyles: Record<TokenStatus, string> = {
  active: "bg-green-100 text-green-800 hover:bg-green-100",
  expired: "bg-red-100 text-red-800 hover:bg-red-100",
  revoked: "bg-gray-100 text-gray-800 hover:bg-gray-100",
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function SortIcon({ field, activeField, direction }: {
  field: SortField;
  activeField: SortField | null;
  direction: SortDirection;
}) {
  if (activeField !== field) return <ArrowUpDown className="h-4 w-4 ml-1" />;
  return direction === "asc"
    ? <ArrowUp className="h-4 w-4 ml-1" />
    : <ArrowDown className="h-4 w-4 ml-1" />;
}

interface TokenTableProps {
  tokens: Token[];
  renewingId: string | null;
  revealedTokens: Record<string, string>;
  revealingId: string | null;
  onRenew: (id: string) => void;
  onToggleReveal: (id: string) => void;
  isRevealed: (id: string) => boolean;
}

export function TokenTable({
  tokens,
  renewingId,
  revealedTokens,
  revealingId,
  onRenew,
  onToggleReveal,
  isRevealed,
}: TokenTableProps) {
  const { t } = useTranslation();
  const { sortField, sortDirection, sortedTokens, toggleSort } = useTableSort(tokens);

  if (tokens.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        {t("table.noResults")}
      </div>
    );
  }

  return (
    <div className="rounded-md border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <button
                className="flex items-center hover:text-foreground transition-colors"
                onClick={() => toggleSort("serviceName")}
              >
                {t("table.service")}
                <SortIcon field="serviceName" activeField={sortField} direction={sortDirection} />
              </button>
            </TableHead>
            <TableHead>{t("table.token")}</TableHead>
            <TableHead>
              <button
                className="flex items-center hover:text-foreground transition-colors"
                onClick={() => toggleSort("expiryDate")}
              >
                {t("table.expiryDate")}
                <SortIcon field="expiryDate" activeField={sortField} direction={sortDirection} />
              </button>
            </TableHead>
            <TableHead>
              <button
                className="flex items-center hover:text-foreground transition-colors"
                onClick={() => toggleSort("status")}
              >
                {t("table.status")}
                <SortIcon field="status" activeField={sortField} direction={sortDirection} />
              </button>
            </TableHead>
            <TableHead className="text-right">{t("table.actions")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedTokens.map((token) => (
            <TableRow key={token.id}>
              <TableCell className="font-medium">{t(`services.${token.serviceName}`)}</TableCell>
              <TableCell>
                <TokenCell
                  tokenId={token.id}
                  maskedToken={token.token}
                  revealedToken={revealedTokens[token.id]}
                  isRevealed={isRevealed(token.id)}
                  isRevealing={revealingId === token.id}
                  onToggle={onToggleReveal}
                />
              </TableCell>
              <TableCell>{formatDate(token.expiryDate)}</TableCell>
              <TableCell>
                <Badge variant="secondary" className={statusStyles[token.status]}>
                  {t(`status.${token.status}`)}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={token.status === "active" || renewingId === token.id}
                  onClick={() => onRenew(token.id)}
                >
                  {renewingId === token.id ? t("table.renewing") : t("table.renew")}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
