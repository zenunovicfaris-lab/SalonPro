-- Bookings table for salon appointments
CREATE TABLE bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  salon_id UUID REFERENCES salons(id) ON DELETE CASCADE,
  service_id UUID REFERENCES services(id),
  client_name TEXT NOT NULL,
  client_phone TEXT,
  client_email TEXT,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Create policy for salon owners to manage their bookings
CREATE POLICY "Salon owners can manage their bookings" ON bookings
  USING (salon_id IN (SELECT id FROM salons WHERE owner_id = auth.uid()));

-- Create policy for salon owners to insert bookings
CREATE POLICY "Salon owners can insert bookings" ON bookings
  WITH CHECK (salon_id IN (SELECT id FROM salons WHERE owner_id = auth.uid()));

-- Create policy for salon owners to update bookings
CREATE POLICY "Salon owners can update bookings" ON bookings
  USING (salon_id IN (SELECT id FROM salons WHERE owner_id = auth.uid()))
  WITH CHECK (salon_id IN (SELECT id FROM salons WHERE owner_id = auth.uid()));

-- Create policy for salon owners to delete bookings
CREATE POLICY "Salon owners can delete bookings" ON bookings
  USING (salon_id IN (SELECT id FROM salons WHERE owner_id = auth.uid()));

-- Create indexes for better performance
CREATE INDEX idx_bookings_salon_id ON bookings(salon_id);
CREATE INDEX idx_bookings_service_id ON bookings(service_id);
CREATE INDEX idx_bookings_date ON bookings(booking_date);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_salon_date ON bookings(salon_id, booking_date);
