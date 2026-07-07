
ALTER TABLE public.group_tickets
  ADD COLUMN IF NOT EXISTS trip_type text NOT NULL DEFAULT 'one_way',
  ADD COLUMN IF NOT EXISTS flight_number text,
  ADD COLUMN IF NOT EXISTS departure_time text,
  ADD COLUMN IF NOT EXISTS bag text,
  ADD COLUMN IF NOT EXISTS meal text DEFAULT 'YES',
  ADD COLUMN IF NOT EXISTS return_flight_number text,
  ADD COLUMN IF NOT EXISTS return_time text,
  ADD COLUMN IF NOT EXISTS return_bag text,
  ADD COLUMN IF NOT EXISTS ag_number text,
  ADD COLUMN IF NOT EXISTS seats_booked integer DEFAULT 0;
