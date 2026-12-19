// No third-party script, publisher ID, bid or tracking request in this release.
// Only a reviewed CMP adapter may supply a decision in a later release.
export const adPlacement = {
  slot: "vergi-after-content",
  provider: "AdSense",
  enabled: false,
  publisher: null,
  cmp: null,
} as const;
type Decision = "unknown" | "rejected" | "withdrawn" | "accepted";
export function canRequestAd(consent: Decision, preview: boolean): boolean {
  return !preview && consent === "accepted" && adPlacement.enabled &&
    Boolean(adPlacement.publisher && adPlacement.cmp);
}
// Static HTML has no consent state. Do not reserve space or issue ad requests.
export const vhAdsEnabled = canRequestAd("unknown", true);
