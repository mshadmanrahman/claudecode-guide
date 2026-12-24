/**
 * Bangla marketer guides, keyed by the English slug. Same style rules as
 * `./tutorials.ts`; translations are split into group files for parallel work.
 */
import type { MarketerGuide } from "@/lib/marketer-guides";
import type { Translation } from "@/lib/i18n/bn/tutorials";
import { BN_MARKETER_GUIDES_M1 } from "./marketer-guides/m1.ts";
import { BN_MARKETER_GUIDES_M2 } from "./marketer-guides/m2.ts";

export const BN_MARKETER_GUIDES: Partial<Record<string, Translation<MarketerGuide>>> = {
  ...BN_MARKETER_GUIDES_M1,
  ...BN_MARKETER_GUIDES_M2,
};
