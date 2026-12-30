import type { UnitCredits } from "../types";

export const VND_PER_CREDIT = 120;
export const AGENCY_UNIT_COST_VND = 1_850_000;

export function formatNumberVi(value: number, maxFraction = 1, minFraction = 0): string {
  return new Intl.NumberFormat("vi-VN", {
    minimumFractionDigits: minFraction,
    maximumFractionDigits: maxFraction,
  }).format(value);
}

export function formatSourceModeVi(mode: string): string {
  return mode === "LIVE_DAY1_TO_DAY4_CONTRACTS"
    ? "Hợp đồng sống Day 1 đến Day 4"
    : "Bản chụp chuẩn Day 1 đến Day 4";
}

export function formatVndMillion(vnd: number): string {
  const millions = vnd / 1_000_000;
  return `${formatNumberVi(millions, 1)} triệu đ`;
}

export interface RoiSimResult {
  totalAssets: number;
  dreamCredits: number;
  naiveCredits: number;
  workflowSavingPct: number;
  dreamVnd: number;
  agencyVnd: number;
  netSavingVnd: number;
  agencySavingPct: number;
  hoursSaved: number;
  breakdown: {
    scriptAndGate: number;
    visualSeedream: number;
    voiceEleven: number;
    tier1Rewrite: number;
    grayZoneAgent: number;
  };
}

export function runInteractiveRoi(
  hospitals: number,
  assetsPerHospital: number,
  visualPct: number,
  voicePct: number,
  defectPct: number,
  grayZonePct: number,
  units: UnitCredits,
): RoiSimResult {
  const totalAssets = hospitals * assetsPerHospital;
  const scriptAndGate = totalAssets * (units.legal_gate_cr + units.text_draft_cr);
  const visualSeedream = totalAssets * (visualPct / 100) * units.seedream_image_cr;
  const voiceEleven = totalAssets * (voicePct / 100) * units.eleven_v4_voice_cr;
  const defective = totalAssets * (defectPct / 100);
  const tier1Rewrite = defective * 0.375 * units.local_rewrite_cr;
  const grayZoneAgent = totalAssets * (grayZonePct / 100) * units.agent_audit_cr;

  const dreamCredits = scriptAndGate + visualSeedream + voiceEleven + tier1Rewrite + grayZoneAgent;
  const naiveCredits =
    scriptAndGate + visualSeedream + voiceEleven + defective * units.naive_full_rerun_cr + totalAssets * units.agent_audit_cr;
  const workflowSavingPct = naiveCredits > 0 ? ((naiveCredits - dreamCredits) / naiveCredits) * 100 : 0;

  const dreamVnd = dreamCredits * VND_PER_CREDIT;
  const agencyVnd = totalAssets * AGENCY_UNIT_COST_VND;
  const netSavingVnd = agencyVnd - dreamVnd;
  const agencySavingPct = agencyVnd > 0 ? (netSavingVnd / agencyVnd) * 100 : 0;
  const hoursSaved = totalAssets * 3.3;

  return {
    totalAssets,
    dreamCredits,
    naiveCredits,
    workflowSavingPct,
    dreamVnd,
    agencyVnd,
    netSavingVnd,
    agencySavingPct,
    hoursSaved,
    breakdown: {
      scriptAndGate,
      visualSeedream,
      voiceEleven,
      tier1Rewrite,
      grayZoneAgent,
    },
  };
}
