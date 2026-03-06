"use client";

import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TokenCellProps {
  tokenId: string;
  maskedToken: string;
  revealedToken?: string;
  isRevealed: boolean;
  isRevealing: boolean;
  onToggle: (tokenId: string) => void;
}

export function TokenCell({
  tokenId,
  maskedToken,
  revealedToken,
  isRevealed,
  isRevealing,
  onToggle,
}: TokenCellProps) {
  return (
    <div className="flex items-center gap-2">
      <code className="text-sm bg-muted px-2 py-1 rounded font-mono">
        {isRevealed && revealedToken ? revealedToken : maskedToken}
      </code>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        onClick={() => onToggle(tokenId)}
        disabled={isRevealing}
      >
        {isRevealing ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : isRevealed ? (
          <EyeOff className="h-4 w-4" />
        ) : (
          <Eye className="h-4 w-4" />
        )}
      </Button>
    </div>
  );
}
