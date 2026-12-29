export type PackageCode = "basic" | "premium" | "exclusive";
export type InvitationStatus = "draft" | "published" | "expired";
export type LanguageCode = "id" | "en";
export type AttendanceStatus = "attending" | "declined" | "maybe";
export type OrderKind = "initial" | "upgrade";
export type OrderStatus = "pending" | "paid" | "failed" | "expired";
export type MediaKind = "photo" | "audio";
export type EventTimezone = "WIB" | "WITA" | "WIT";

export interface PackageEntitlements {
  allowedTemplateTiers: PackageCode[];
  galleryPhotosMax: number;
  builtInMusic: boolean;
  customAudioUpload: boolean;
  unlimitedSchedules: boolean;
  rsvp: boolean;
  wishes: boolean;
  digitalEnvelope: boolean;
  loveStory: boolean;
  /** null means unlimited Personalized Links */
  personalizedLinksMax: number | null;
  liveStreaming: boolean;
  bilingualTranslation: boolean;
  translationAutoGenMax: number;
  prioritySupport: boolean;
  showWatermark: boolean;
}

export interface PackageDefinition {
  code: PackageCode;
  name: string;
  priceIdr: number;
  activePeriodMonths: number;
  entitlements: PackageEntitlements;
}
