"use client";

import { useTranslation } from "react-i18next";
import { SERVICES, TOKEN_STATUSES } from "@/lib/constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TokenFiltersProps {
  serviceFilter: string;
  statusFilter: string;
  onServiceChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export function TokenFilters({
  serviceFilter,
  statusFilter,
  onServiceChange,
  onStatusChange,
}: TokenFiltersProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap gap-4">
      <Select value={serviceFilter} onValueChange={onServiceChange}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder={t("filters.allServices")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("filters.allServices")}</SelectItem>
          {SERVICES.map((service) => (
            <SelectItem key={service} value={service}>
              {t(`services.${service}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={statusFilter} onValueChange={onStatusChange}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder={t("filters.allStatuses")} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">{t("filters.allStatuses")}</SelectItem>
          {TOKEN_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {t(`status.${status}`)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
