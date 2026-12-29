import { describe, expect, it } from "vitest";
import { ADMIN_FEE_IDR, PACKAGE_DEFINITIONS } from "@/config/packages";
import {
  getPackageEntitlements,
  isTemplateTierAllowed,
} from "@/features/billing/lib/entitlements";

describe("Package config and entitlements", () => {
  it("defines flat Admin Fee of Rp5.000 per Order", () => {
    expect(ADMIN_FEE_IDR).toBe(5000);
  });

  it("matches Active Period durations (6 / 12 / 12 months)", () => {
    expect(PACKAGE_DEFINITIONS.basic.activePeriodMonths).toBe(6);
    expect(PACKAGE_DEFINITIONS.premium.activePeriodMonths).toBe(12);
    expect(PACKAGE_DEFINITIONS.exclusive.activePeriodMonths).toBe(12);
  });

  it("matches gallery photo limits (2 / 10 / 20)", () => {
    expect(getPackageEntitlements("basic").galleryPhotosMax).toBe(2);
    expect(getPackageEntitlements("premium").galleryPhotosMax).toBe(10);
    expect(getPackageEntitlements("exclusive").galleryPhotosMax).toBe(20);
  });

  it("matches Personalized Link quotas (0 / 100 / unlimited)", () => {
    expect(getPackageEntitlements("basic").personalizedLinksMax).toBe(0);
    expect(getPackageEntitlements("premium").personalizedLinksMax).toBe(100);
    expect(getPackageEntitlements("exclusive").personalizedLinksMax).toBeNull();
  });

  it("gates watermark, Wishes, Digital Envelope, Live Streaming, and Bilingual Translation", () => {
    const basic = getPackageEntitlements("basic");
    expect(basic.showWatermark).toBe(true);
    expect(basic.wishes).toBe(false);
    expect(basic.digitalEnvelope).toBe(false);
    expect(basic.liveStreaming).toBe(false);
    expect(basic.bilingualTranslation).toBe(false);

    const premium = getPackageEntitlements("premium");
    expect(premium.showWatermark).toBe(false);
    expect(premium.wishes).toBe(true);
    expect(premium.digitalEnvelope).toBe(true);
    expect(premium.customAudioUpload).toBe(true);
    expect(premium.liveStreaming).toBe(false);
    expect(premium.bilingualTranslation).toBe(false);

    const exclusive = getPackageEntitlements("exclusive");
    expect(exclusive.showWatermark).toBe(false);
    expect(exclusive.liveStreaming).toBe(true);
    expect(exclusive.bilingualTranslation).toBe(true);
    expect(exclusive.translationAutoGenMax).toBe(5);
    expect(exclusive.prioritySupport).toBe(true);
  });

  it("enforces Template tier access per Package", () => {
    expect(isTemplateTierAllowed("basic", "basic")).toBe(true);
    expect(isTemplateTierAllowed("basic", "premium")).toBe(false);
    expect(isTemplateTierAllowed("basic", "exclusive")).toBe(false);

    expect(isTemplateTierAllowed("premium", "basic")).toBe(true);
    expect(isTemplateTierAllowed("premium", "premium")).toBe(true);
    expect(isTemplateTierAllowed("premium", "exclusive")).toBe(false);

    expect(isTemplateTierAllowed("exclusive", "basic")).toBe(true);
    expect(isTemplateTierAllowed("exclusive", "premium")).toBe(true);
    expect(isTemplateTierAllowed("exclusive", "exclusive")).toBe(true);
  });
});
