import { bigint, index, integer, pgEnum, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core"

import { applicationLinkKinds, applicationPlatforms, applicationStatuses, fileStatuses } from "../enums"
import { user } from "./auth"

// Our own products (SpeedyFridge, RELAY…): one card per app with its links, versions and files.

export const applicationStatus = pgEnum("application_status", applicationStatuses)

export const applicationLinkKind = pgEnum("application_link_kind", applicationLinkKinds)

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
}

export const application = pgTable(
  "application",
  {
    id: text("id").primaryKey(),
    // URL identifier (/apps/speedyfridge); unique, derived from the name.
    slug: text("slug").notNull(),
    name: text("name").notNull(),
    description: text("description"),
    status: applicationStatus("status").notNull().default("idea"),
    createdById: text("created_by_id").references(() => user.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (table) => [uniqueIndex("application_slug_idx").on(table.slug)]
)

export const applicationLink = pgTable(
  "application_link",
  {
    id: text("id").primaryKey(),
    applicationId: text("application_id")
      .notNull()
      .references(() => application.id, { onDelete: "cascade" }),
    kind: applicationLinkKind("kind").notNull(),
    label: text("label"),
    url: text("url").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    ...timestamps,
  },
  (table) => [index("application_link_application_id_idx").on(table.applicationId)]
)

export const applicationPlatform = pgEnum("application_platform", applicationPlatforms)
export const fileStatus = pgEnum("file_status", fileStatuses)

export const applicationVersion = pgTable(
  "application_version",
  {
    id: text("id").primaryKey(),
    applicationId: text("application_id")
      .notNull()
      .references(() => application.id, { onDelete: "cascade" }),
    // Free-form on purpose ("1.4.0", "1.4.0 (52)", "2025-03 beta").
    version: text("version").notNull(),
    platform: applicationPlatform("platform").notNull(),
    notes: text("notes"),
    createdById: text("created_by_id").references(() => user.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (table) => [
    index("application_version_application_id_idx").on(table.applicationId),
    uniqueIndex("application_version_unique_idx").on(table.applicationId, table.platform, table.version),
  ]
)

export const applicationFile = pgTable(
  "application_file",
  {
    id: text("id").primaryKey(),
    versionId: text("version_id")
      .notNull()
      .references(() => applicationVersion.id, { onDelete: "cascade" }),
    // Location in R2; everything of an application lives under applications/<applicationId>/.
    objectKey: text("object_key").notNull().unique(),
    fileName: text("file_name").notNull(),
    contentType: text("content_type").notNull(),
    sizeBytes: bigint("size_bytes", { mode: "number" }).notNull(),
    status: fileStatus("status").notNull().default("pending"),
    uploadedById: text("uploaded_by_id").references(() => user.id, { onDelete: "set null" }),
    ...timestamps,
  },
  (table) => [index("application_file_version_id_idx").on(table.versionId)]
)
