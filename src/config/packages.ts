import type { PackageCode, PackageDefinition } from "@/types/domain";

export const ADMIN_FEE_IDR = 5_000;
export const MAX_PHOTO_SIZE_BYTES = 2 * 1024 * 1024;
export const MAX_AUDIO_SIZE_BYTES = 5 * 1024 * 1024;
export const EXPIRY_GRACE_PERIOD_DAYS = 30;
export const EXPIRED_GALLERY_PHOTO_CAP = 2;

export const PACKAGE_DEFINITIONS: Record<PackageCode, PackageDefinition> = {
  basic: {
    code: "basic",
    name: "Basic",
    priceIdr: 99_000,
    activePeriodMonths: 6,
    entitlements: {
      allowedTemplateTiers: ["basic"],
      galleryPhotosMax: 2,
      builtInMusic: true,
      customAudioUpload: false,
      unlimitedSchedules: true,
      rsvp: true,
      wishes: false,
      digitalEnvelope: false,
      loveStory: false,
      personalizedLinksMax: 0,
      liveStreaming: false,
      bilingualTranslation: false,
      translationAutoGenMax: 0,
      prioritySupport: false,
      showWatermark: true,
    },
  },
  premium: {
    code: "premium",
    name: "Premium",
    priceIdr: 199_000,
    activePeriodMonths: 12,
    entitlements: {
      allowedTemplateTiers: ["basic", "premium"],
      galleryPhotosMax: 10,
      builtInMusic: true,
      customAudioUpload: true,
      unlimitedSchedules: true,
      rsvp: true,
      wishes: true,
      digitalEnvelope: true,
      loveStory: true,
      personalizedLinksMax: 100,
      liveStreaming: false,
      bilingualTranslation: false,
      translationAutoGenMax: 0,
      prioritySupport: false,
      showWatermark: false,
    },
  },
  exclusive: {
    code: "exclusive",
    name: "Exclusive",
    priceIdr: 349_000,
    activePeriodMonths: 12,
    entitlements: {
      allowedTemplateTiers: ["basic", "premium", "exclusive"],
      galleryPhotosMax: 20,
      builtInMusic: true,
      customAudioUpload: true,
      unlimitedSchedules: true,
      rsvp: true,
      wishes: true,
      digitalEnvelope: true,
      loveStory: true,
      personalizedLinksMax: null,
      liveStreaming: true,
      bilingualTranslation: true,
      translationAutoGenMax: 5,
      prioritySupport: true,
      showWatermark: false,
    },
  },
};

export const PACKAGE_LIST: PackageDefinition[] = [
  PACKAGE_DEFINITIONS.basic,
  PACKAGE_DEFINITIONS.premium,
  PACKAGE_DEFINITIONS.exclusive,
];
