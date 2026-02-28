'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Booking, Service } from '@/types'

type BookingWithService = Booking & { service: Service }

export default function BookingsPage() {
  const [bookings, setBookings] = useState<BookingWithService[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'today' | 'upcoming' | 'completed' | 'cancelled'>('all')
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        // Fetch salon
        const { data: salonData } = await supabase
          .from('salons')
          .select('id')
          .eq('owner_id', user.id)
          .single()

        if (!salonData) return

        // Fetch services
        const { data: servicesData } = await supabase
          .from('services')
          .select('*')
          .eq('salon_id', salonData.id)

        setServices(servicesData || [])

        // Fetch bookings with services
        const { data: bookingsData, error } = await supabase
          .from('bookings')
          .select(`
            *,
            service:services(*)
          `)
          .eq('salon_id', salonData.id)
          .order('booking_date', { ascending: true })
          .order('booking_time', { ascending: true })

        if (error) throw error
        setBookings(bookingsData || [])
      } catch (error) {
        console.error('Error fetching bookings:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [])

  const updateBookingStatus = async (bookingId: string, newStatus: string) => {
    setUpdatingId(bookingId)
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: newStatus })
        .eq('id', bookingId)

      if (error) throw error

      // Update local state
      setBookings(prev => 
        prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: newStatus as any }
            : booking
        )
      )
    } catch (error) {
      console.error('Error updating booking:', error)
    } finally {
      setUpdatingId(null)
    }
  }

  const filteredBookings = bookings.filter(booking => {
    const today = new Date()
    const bookingDate = new Date(booking.booking_date)
    
    switch (filter) {
      case 'today':
        return bookingDate.toDateString() === today.toDateString()
      case 'upcoming':
        return bookingDate >= today && booking.status !== 'cancelled'
      case 'completed':
        return booking.status === 'completed'
      case 'cancelled':
        return booking.status === 'cancelled'
      default:
        return true
    }
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500/20 text-green-300 border border-green-500/30'
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
      case 'completed':
        return 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
      case 'cancelled':
        return 'bg-red-500/20 text-red-300 border border-red-500/30'
      default:
        return 'bg-gray-500/20 text-gray-300 border border-gray-500/30'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed': return 'Potvrđeno'
      case 'pending': return 'Na čekanju'
      case 'completed': return 'Završeno'
      case 'cancelled': return 'Otkazano'
      default: return status
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white text-xl">Učitavanje rezervacija...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 shadow-2xl">
        <h1 className="text-2xl font-bold text-white mb-2">Upravljanje rezervacijama</h1>
        <p className="text-purple-200">Pregledajte i upravljajte svim rezervacijama vašeg salona</p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-2 border border-white/20 shadow-2xl">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'Sve' },
            { key: 'today', label: 'Danas' },
            { key: 'upcoming', label: 'Predstojeće' },
            { key: 'completed', label: 'Završene' },
            { key: 'cancelled', label: 'Otkazane' }
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key as any)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                filter === key
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                  : 'text-purple-200 hover:bg-white/10 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 shadow-2xl">
        <div className="p-6">
          {filteredBookings.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📅</span>
              </div>
              <p className="text-purple-200 text-lg">Nema rezervacija još.</p>
              <p className="text-purple-300 text-sm mt-2">
                {filter === 'all' 
                  ? 'Kada klijenti počnu rezervisati, pojaviće se ovdje.'
                  : 'Nema rezervacija u ovoj kategoriji.'
                }
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => (
                <div key={booking.id} className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Client Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                          <span className="text-lg font-semibold">
                            {booking.client_name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-lg">{booking.client_name}</h3>
                          <p className="text-purple-300 text-sm">{booking.client_phone}</p>
                          {booking.client_email && (
                            <p className="text-purple-300 text-sm">{booking.client_email}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-purple-400">Usluga:</span>
                          <span className="text-white font-medium">
                            {booking.service?.name || 'Nepoznata usluga'}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-purple-400">Datum:</span>
                          <span className="text-white font-medium">
                            {new Date(booking.booking_date).toLocaleDateString('bs-BA', {
                              weekday: 'short',
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-purple-400">Vrijeme:</span>
                          <span className="text-white font-medium">{booking.booking_time}</span>
                        </div>
                      </div>

                      {booking.notes && (
                        <div className="mt-3">
                          <span className="text-purple-400 text-sm">Napomene:</span>
                          <p className="text-purple-200 text-sm mt-1">{booking.notes}</p>
                        </div>
                      )}
                    </div>

                    {/* Status and Actions */}
                    <div className="flex flex-col items-end gap-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                        {getStatusText(booking.status)}
                      </span>
                      
                      <div className="flex gap-2">
                        {booking.status === 'pending' && (
                          <>
                            <button
                              onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                              disabled={updatingId === booking.id}
                              className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                            >
                              {updatingId === booking.id ? 'Učitavanje...' : 'Potvrdi'}
                            </button>
                            <button
                              onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                              disabled={updatingId === booking.id}
                              className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                            >
                              {updatingId === booking.id ? 'Učitavanje...' : 'Otkaži'}
                            </button>
                          </>
                        )}
                        
                        {booking.status === 'confirmed' && (
                          <button
                            onClick={() => updateBookingStatus(booking.id, 'completed')}
                            disabled={updatingId === booking.id}
                            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                          >
                            {updatingId === booking.id ? 'Učitavanje...' : 'Završi'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
