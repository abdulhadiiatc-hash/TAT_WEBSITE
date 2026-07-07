
-- 1. Tours / umrah / group_tickets: drop is_admin() from public SELECT policies
DROP POLICY IF EXISTS "Public can view active tours" ON public.tours;
CREATE POLICY "Public can view active tours" ON public.tours
  FOR SELECT USING (status = 'active');

DROP POLICY IF EXISTS "Public can view active umrah" ON public.umrah_packages;
CREATE POLICY "Public can view active umrah" ON public.umrah_packages
  FOR SELECT USING (status = 'active');

DROP POLICY IF EXISTS "Public can view active group tickets" ON public.group_tickets;
CREATE POLICY "Public can view active group tickets" ON public.group_tickets
  FOR SELECT USING (status = 'active');

-- 2. Media: scope public reads to active parent entity
DROP POLICY IF EXISTS "Public can view media" ON public.media;
CREATE POLICY "Public can view media for active entities" ON public.media
  FOR SELECT USING (
    (entity_type = 'tour' AND EXISTS (
      SELECT 1 FROM public.tours t WHERE t.id = media.entity_id AND t.status = 'active'
    ))
    OR (entity_type = 'umrah_package' AND EXISTS (
      SELECT 1 FROM public.umrah_packages u WHERE u.id = media.entity_id AND u.status = 'active'
    ))
    OR (entity_type = 'group_ticket' AND EXISTS (
      SELECT 1 FROM public.group_tickets g WHERE g.id = media.entity_id AND g.status = 'active'
    ))
    OR is_admin()
  );

-- 3. Restrict is_admin() execution: only authenticated users (admin policy checks) + service_role
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin() TO service_role;
