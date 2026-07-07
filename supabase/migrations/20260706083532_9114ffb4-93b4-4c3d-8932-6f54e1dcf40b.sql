
CREATE POLICY "Public read site-documents"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'site-documents');

CREATE POLICY "Admins insert site-documents"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'site-documents' AND EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()));

CREATE POLICY "Admins update site-documents"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'site-documents' AND EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()));

CREATE POLICY "Admins delete site-documents"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'site-documents' AND EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()));
