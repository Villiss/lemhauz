CREATE TYPE "public"."application_platform" AS ENUM('ios', 'android', 'web', 'desktop', 'other');--> statement-breakpoint
CREATE TYPE "public"."file_status" AS ENUM('pending', 'ready');--> statement-breakpoint
CREATE TABLE "application_file" (
	"id" text PRIMARY KEY NOT NULL,
	"version_id" text NOT NULL,
	"object_key" text NOT NULL,
	"file_name" text NOT NULL,
	"content_type" text NOT NULL,
	"size_bytes" bigint NOT NULL,
	"status" "file_status" DEFAULT 'pending' NOT NULL,
	"uploaded_by_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "application_file_object_key_unique" UNIQUE("object_key")
);
--> statement-breakpoint
CREATE TABLE "application_version" (
	"id" text PRIMARY KEY NOT NULL,
	"application_id" text NOT NULL,
	"version" text NOT NULL,
	"platform" "application_platform" NOT NULL,
	"notes" text,
	"created_by_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "application_file" ADD CONSTRAINT "application_file_version_id_application_version_id_fk" FOREIGN KEY ("version_id") REFERENCES "public"."application_version"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "application_file" ADD CONSTRAINT "application_file_uploaded_by_id_user_id_fk" FOREIGN KEY ("uploaded_by_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "application_version" ADD CONSTRAINT "application_version_application_id_application_id_fk" FOREIGN KEY ("application_id") REFERENCES "public"."application"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "application_version" ADD CONSTRAINT "application_version_created_by_id_user_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "application_file_version_id_idx" ON "application_file" USING btree ("version_id");--> statement-breakpoint
CREATE INDEX "application_version_application_id_idx" ON "application_version" USING btree ("application_id");--> statement-breakpoint
CREATE UNIQUE INDEX "application_version_unique_idx" ON "application_version" USING btree ("application_id","platform","version");