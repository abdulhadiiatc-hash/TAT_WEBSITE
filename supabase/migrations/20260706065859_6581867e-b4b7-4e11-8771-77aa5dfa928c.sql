
-- Admin helper: is the current user an admin?
CREATE TABLE public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.admin_users TO authenticated;
GRANT ALL ON public.admin_users TO service_role;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can see own admin row" ON public.admin_users FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid())
$$;

-- Tours
CREATE TABLE public.tours (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  destination TEXT,
  description TEXT,
  itinerary TEXT,
  inclusions TEXT,
  exclusions TEXT,
  price NUMERIC(12,2),
  duration TEXT,
  type TEXT NOT NULL CHECK (type IN ('international','domestic')),
  featured BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.tours TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tours TO authenticated;
GRANT ALL ON public.tours TO service_role;
ALTER TABLE public.tours ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view active tours" ON public.tours FOR SELECT TO anon, authenticated USING (status = 'active' OR public.is_admin());
CREATE POLICY "Admins manage tours" ON public.tours FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Umrah packages
CREATE TABLE public.umrah_packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  duration_days INT,
  makkah_hotel TEXT,
  madina_hotel TEXT,
  meals_included BOOLEAN NOT NULL DEFAULT false,
  transport_included BOOLEAN NOT NULL DEFAULT false,
  visa_included BOOLEAN NOT NULL DEFAULT false,
  departure_date DATE,
  price NUMERIC(12,2),
  featured BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.umrah_packages TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.umrah_packages TO authenticated;
GRANT ALL ON public.umrah_packages TO service_role;
ALTER TABLE public.umrah_packages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view active umrah" ON public.umrah_packages FOR SELECT TO anon, authenticated USING (status = 'active' OR public.is_admin());
CREATE POLICY "Admins manage umrah" ON public.umrah_packages FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Group tickets
CREATE TABLE public.group_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE DEFAULT gen_random_uuid()::text,
  airline TEXT NOT NULL,
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  departure_date DATE,
  return_date DATE,
  price NUMERIC(12,2),
  group_size_min INT,
  seats_available INT,
  description TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.group_tickets TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.group_tickets TO authenticated;
GRANT ALL ON public.group_tickets TO service_role;
ALTER TABLE public.group_tickets ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view active group tickets" ON public.group_tickets FOR SELECT TO anon, authenticated USING (status = 'active' OR public.is_admin());
CREATE POLICY "Admins manage group tickets" ON public.group_tickets FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Media
CREATE TABLE public.media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL CHECK (entity_type IN ('tour','umrah_package','group_ticket')),
  entity_id UUID NOT NULL,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX media_entity_idx ON public.media(entity_type, entity_id, sort_order);
GRANT SELECT ON public.media TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.media TO authenticated;
GRANT ALL ON public.media TO service_role;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view media" ON public.media FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage media" ON public.media FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Inquiries
CREATE TABLE public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  query_type TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new','responded','closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.inquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.inquiries TO authenticated;
GRANT ALL ON public.inquiries TO service_role;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit inquiries" ON public.inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins view inquiries" ON public.inquiries FOR SELECT TO authenticated USING (public.is_admin());
CREATE POLICY "Admins update inquiries" ON public.inquiries FOR UPDATE TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY "Admins delete inquiries" ON public.inquiries FOR DELETE TO authenticated USING (public.is_admin());
