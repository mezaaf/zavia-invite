import {
  boolean,
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { ADMIN_FEE_IDR } from "@/config/packages";
import type { PackageEntitlements } from "@/types/domain";

// ---------------------------------------------------------------------------
// Enums
// ---------------------------------------------------------------------------

export const packageCodeEnum = pgEnum("package_code", [
  "basic",
  "premium",
  "exclusive",
]);

export const invitationStatusEnum = pgEnum("invitation_status", [
  "draft",
  "published",
  "expired",
]);

export const languageCodeEnum = pgEnum("language_code", ["id", "en"]);

export const eventTimezoneEnum = pgEnum("event_timezone", [
  "WIB",
  "WITA",
  "WIT",
]);

export const mediaKindEnum = pgEnum("media_kind", ["photo", "audio"]);

export const attendanceStatusEnum = pgEnum("attendance_status", [
  "attending",
  "declined",
  "maybe",
]);

export const orderKindEnum = pgEnum("order_kind", ["initial", "upgrade"]);

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "paid",
  "failed",
  "expired",
]);

// ---------------------------------------------------------------------------
// Better Auth tables (including `admin` plugin fields)
// ---------------------------------------------------------------------------

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: text("role").notNull().default("user"),
  banned: boolean("banned").notNull().default(false),
  banReason: text("ban_reason"),
  banExpires: timestamp("ban_expires"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    impersonatedBy: text("impersonated_by"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (table) => [index("session_user_id_idx").on(table.userId)],
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [index("account_user_id_idx").on(table.userId)],
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)],
);

// ---------------------------------------------------------------------------
// Zavia Invite domain tables
// ---------------------------------------------------------------------------

export const packages = pgTable("packages", {
  id: text("id").primaryKey(),
  code: packageCodeEnum("code").notNull().unique(),
  name: text("name").notNull(),
  priceIdr: integer("price_idr").notNull(),
  activePeriodMonths: integer("active_period_months").notNull(),
  entitlements: jsonb("entitlements").$type<PackageEntitlements>().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const templates = pgTable("templates", {
  id: text("id").primaryKey(),
  key: text("key").notNull().unique(),
  name: text("name").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  tier: packageCodeEnum("tier").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const invitations = pgTable(
  "invitations",
  {
    id: text("id").primaryKey(),
    ownerId: text("owner_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    packageId: text("package_id")
      .notNull()
      .references(() => packages.id),
    templateId: text("template_id")
      .notNull()
      .references(() => templates.id),
    slug: text("slug").notNull().unique(),
    status: invitationStatusEnum("status").notNull().default("draft"),
    primaryLanguage: languageCodeEnum("primary_language").notNull().default("id"),
    content: jsonb("content").$type<Record<string, unknown>>().notNull().default({}),
    translatedContent: jsonb("translated_content").$type<Record<string, unknown> | null>(),
    translationGenCount: integer("translation_gen_count").notNull().default(0),
    activeUntil: timestamp("active_until"),
    expiredNotifiedAt: timestamp("expired_notified_at"),
    mediaCleanedAt: timestamp("media_cleaned_at"),
    publishedAt: timestamp("published_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [
    index("invitations_owner_id_idx").on(table.ownerId),
    index("invitations_status_active_until_idx").on(
      table.status,
      table.activeUntil,
    ),
  ],
);

export const invitationEvents = pgTable(
  "invitation_events",
  {
    id: text("id").primaryKey(),
    invitationId: text("invitation_id")
      .notNull()
      .references(() => invitations.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    startsAt: timestamp("starts_at").notNull(),
    endsAt: timestamp("ends_at"),
    timezone: eventTimezoneEnum("timezone").notNull().default("WIB"),
    venueName: text("venue_name").notNull(),
    address: text("address").notNull(),
    mapsUrl: text("maps_url"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [index("invitation_events_invitation_id_idx").on(table.invitationId)],
);

export const invitationMedia = pgTable(
  "invitation_media",
  {
    id: text("id").primaryKey(),
    invitationId: text("invitation_id")
      .notNull()
      .references(() => invitations.id, { onDelete: "cascade" }),
    kind: mediaKindEnum("kind").notNull(),
    r2Key: text("r2_key").notNull(),
    mimeType: text("mime_type").notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    deletedAt: timestamp("deleted_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [index("invitation_media_invitation_id_idx").on(table.invitationId)],
);

export const guests = pgTable(
  "guests",
  {
    id: text("id").primaryKey(),
    invitationId: text("invitation_id")
      .notNull()
      .references(() => invitations.id, { onDelete: "cascade" }),
    code: text("code").notNull(),
    name: text("name").notNull(),
    groupLabel: text("group_label"),
    phone: text("phone"),
    openedAt: timestamp("opened_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("guests_invitation_code_uidx").on(
      table.invitationId,
      table.code,
    ),
  ],
);

export const rsvps = pgTable(
  "rsvps",
  {
    id: text("id").primaryKey(),
    invitationId: text("invitation_id")
      .notNull()
      .references(() => invitations.id, { onDelete: "cascade" }),
    guestId: text("guest_id").references(() => guests.id, {
      onDelete: "set null",
    }),
    guestName: text("guest_name").notNull(),
    attendance: attendanceStatusEnum("attendance").notNull(),
    guestCount: integer("guest_count").notNull().default(1),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [index("rsvps_invitation_id_idx").on(table.invitationId)],
);

export const wishes = pgTable(
  "wishes",
  {
    id: text("id").primaryKey(),
    invitationId: text("invitation_id")
      .notNull()
      .references(() => invitations.id, { onDelete: "cascade" }),
    guestId: text("guest_id").references(() => guests.id, {
      onDelete: "set null",
    }),
    authorName: text("author_name").notNull(),
    message: text("message").notNull(),
    isHidden: boolean("is_hidden").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [index("wishes_invitation_id_idx").on(table.invitationId)],
);

export const orders = pgTable(
  "orders",
  {
    id: text("id").primaryKey(),
    invitationId: text("invitation_id")
      .notNull()
      .references(() => invitations.id, { onDelete: "cascade" }),
    customerId: text("customer_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    kind: orderKindEnum("kind").notNull(),
    targetPackageId: text("target_package_id")
      .notNull()
      .references(() => packages.id),
    packageAmountIdr: integer("package_amount_idr").notNull(),
    adminFeeIdr: integer("admin_fee_idr").notNull().default(ADMIN_FEE_IDR),
    totalAmountIdr: integer("total_amount_idr").notNull(),
    midtransOrderId: text("midtrans_order_id").notNull().unique(),
    snapToken: text("snap_token"),
    status: orderStatusEnum("status").notNull().default("pending"),
    paidAt: timestamp("paid_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [
    index("orders_invitation_id_idx").on(table.invitationId),
    index("orders_customer_id_idx").on(table.customerId),
  ],
);
