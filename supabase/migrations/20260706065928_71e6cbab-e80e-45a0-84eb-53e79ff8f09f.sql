
-- Revoke public execute of is_admin
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;

-- Storage policies for package-images bucket
CREATE POLICY "Public read package-images"
ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'package-images');

CREATE POLICY "Admins upload package-images"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'package-images' AND public.is_admin());

CREATE POLICY "Admins update package-images"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'package-images' AND public.is_admin())
WITH CHECK (bucket_id = 'package-images' AND public.is_admin());

CREATE POLICY "Admins delete package-images"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'package-images' AND public.is_admin());
