alter policy "Authenticated users can access their own profiles" on "public"."users" to authenticated using (true) with check (true);
-- -----
alter policy "Authenticated users can access their expenses" on "public"."expenses" to public using ((auth.uid() = user_id)) with check ((auth.uid() = user_id));