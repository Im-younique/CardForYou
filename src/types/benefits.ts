import type { LucideIcon } from "lucide-react";

export type BenefitOption = {
  name: string;
  icon: LucideIcon;
};

export type BenefitForm = { name: string; price: Nullable<string> };
