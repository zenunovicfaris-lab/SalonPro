export interface Salon {
  id: string
  name: string
  slug: string
  owner_id: string
  address: string
  phone: string
  working_hours: WorkingHours
  created_at: string
}

export interface WorkingHours {
  monday: DayHours
  tuesday: DayHours
  wednesday: DayHours
  thursday: DayHours
  friday: DayHours
  saturday: DayHours
  sunday: DayHours
}

export interface DayHours {
  open: string
  close: string
  closed: boolean
}

export interface Staff {
  id: string
  salon_id: string
  name: string
  email: string
  avatar_url?: string
  is_active: boolean
}

export interface Service {
  id: string
  salon_id: string
  name: string
  duration_minutes: number
  price: number
  description?: string
  is_active: boolean
}

export interface Booking {
  id: string
  salon_id: string
  service_id: string
  client_name: string
  client_phone: string
  client_email?: string
  booking_date: string
  booking_time: string
  status: BookingStatus
  notes?: string
  created_at: string
}

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled'

export interface TimeSlot {
  time: string
  available: boolean
}

export interface CreateBookingData {
  salon_id: string
  service_id: string
  client_name: string
  client_phone: string
  client_email?: string
  booking_date: string
  booking_time: string
  notes?: string
}

export interface AuthUser {
  id: string
  email: string
}

export interface SalonWithDetails extends Salon {
  staff: Staff[]
  services: Service[]
}
