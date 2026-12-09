CREATE TYPE "public"."application_link_kind" AS ENUM('production', 'staging', 'appStore', 'googlePlay', 'testFlight', 'repository', 'design', 'documentation', 'other');--> statement-breakpoint
CREATE TYPE "public"."application_status" AS ENUM('idea', 'development', 'testing', 'live', 'archived');--> statement-breakpoint
CREATE TABLE "application" (
	"id" text PRIMARY KEY NOT NULL,
	"slug" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"status" "application_status" DEFAULT 'idea' NOT NULL,
	"created_by_id" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "application_link" (
	"id" text PRIMARY KEY NOT NULL,
	"application_id" text NOT NULL,
	"kind" "application_link_kind" NOT NULL,
	"label" text,
	"url" text NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "application" ADD CONSTRAINT "application_created_by_id_user_id_fk" FOREIGN KEY ("created_by_id") REFERENCES "public"."user"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "application_link" ADD CONSTRAINT "application_link_application_id_application_id_fk" FOREIGN KEY ("application_id") REFERENCES "public"."application"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "application_slug_idx" ON "application" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "application_link_application_id_idx" ON "application_link" USING btree ("application_id");