
CREATE TABLE public.site_documents (
  key TEXT PRIMARY KEY,
  url TEXT,
  file_name TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.site_documents TO anon, authenticated;
GRANT ALL ON public.site_documents TO service_role;
GRANT INSERT, UPDATE, DELETE ON public.site_documents TO authenticated;

ALTER TABLE public.site_documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read site documents"
  ON public.site_documents FOR SELECT
  USING (true);

CREATE POLICY "Admins can insert site documents"
  ON public.site_documents FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()));

CREATE POLICY "Admins can update site documents"
  ON public.site_documents FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()));

CREATE POLICY "Admins can delete site documents"
  ON public.site_documents FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.admin_users WHERE user_id = auth.uid()));

INSERT INTO public.site_documents (key) VALUES
  ('logo'), ('iata_license'), ('company_profile')
ON CONFLICT (key) DO NOTHING;
