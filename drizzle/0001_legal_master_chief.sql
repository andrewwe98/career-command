CREATE INDEX "applications_user_status_idx" ON "applications" USING btree ("user_id","status");--> statement-breakpoint
CREATE INDEX "applications_next_action_idx" ON "applications" USING btree ("user_id","next_action_at");--> statement-breakpoint
CREATE INDEX "documents_user_kind_idx" ON "documents" USING btree ("user_id","kind");--> statement-breakpoint
CREATE INDEX "interviews_application_start_idx" ON "interviews" USING btree ("application_id","starts_at");