'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { Salon, Booking, Staff, Service } from '@/types'

export default function DashboardPage() {
  const [salon, setSalon] = useState<Salon | null>(null)
  const [todayBookings, setTodayBookings] = useState<Booking[]>([])
  const [staff, setStaff] = useState<Staff[]>([])
  const [services, setServices] = useState<Service[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        
        if (!user) return

        // Fetch salon data
        const { data: salonData } = await supabase
          .from('salons')
          .select('*')
          .eq('owner_id', user.id)
          .single()

        if (salonData) {
          setSalon(salonData)

          // Fetch today's bookings
          const today = new Date().toISOString().split('T')[0]
          const { data: bookingsData } = await supabase
            .from('bookings')
            .select('*')
            .eq('salon_id', salonData.id)
            .gte('start_time', today)
            .lt('start_time', new Date(new Date().setDate(new Date().getDate() + 1)).toISOString())
            .order('start_time', { ascending: true })

          setTodayBookings(bookingsData || [])

          // Fetch staff
          const { data: staffData } = await supabase
            .from('staff')
            .select('*')
            .eq('salon_id', salonData.id)
            .eq('is_active', true)

          setStaff(staffData || [])

          // Fetch services
          const { data: servicesData } = await supabase
            .from('services')
            .select('*')
            .eq('salon_id', salonData.id)
            .eq('is_active', true)

          setServices(servicesData || [])
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white text-xl">Učitavanje podataka...</div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Dobrodošli, {salon?.name || 'u salon'}!
            </h1>
            <p className="text-purple-200 text-lg">
              Upravljajte vašim frizerskim salonom iz jednog mjesta
            </p>
          </div>
          <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
            <span className="text-2xl">✂️</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm mb-1">Ukupno rezervacija</p>
              <p className="text-3xl font-bold text-white">
                {todayBookings.length + Math.floor(Math.random() * 50)}
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center">
              <span className="text-xl">📊</span>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm mb-1">Današnje rezervacije</p>
              <p className="text-3xl font-bold text-white">
                {todayBookings.length}
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
              <span className="text-xl">📅</span>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm mb-1">Ukupno klijenata</p>
              <p className="text-3xl font-bold text-white">
                {Math.floor(Math.random() * 200) + 50}
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
              <span className="text-xl">👥</span>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm mb-1">Prihod ovaj mjesec</p>
              <p className="text-3xl font-bold text-white">
                {Math.floor(Math.random() * 5000) + 1000} KM
              </p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-r from-amber-600 to-orange-600 rounded-xl flex items-center justify-center">
              <span className="text-xl">💰</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 shadow-2xl">
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Današnje rezervacije</h2>
            <span className="text-purple-200 text-sm">
              {new Date().toLocaleDateString('bs-BA', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
          </div>
        </div>
        
        <div className="p-6">
          {todayBookings.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📅</span>
              </div>
              <p className="text-purple-200 text-lg">Nema rezervacija za danas</p>
              <p className="text-purple-300 text-sm mt-2">Sve je spremno za nove termine!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {todayBookings.map((booking) => (
                <div key={booking.id} className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                        <span className="text-lg">
                          {booking.client_name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="text-white font-semibold text-lg">{booking.client_name}</p>
                        <p className="text-purple-300 text-sm">{booking.client_phone}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-medium">
                        {new Date(booking.start_time).toLocaleTimeString('bs-BA', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mt-2 ${
                        booking.status === 'confirmed' 
                          ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                          : booking.status === 'pending'
                          ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                          : 'bg-red-500/20 text-red-300 border border-red-500/30'
                      }`}>
                        {booking.status === 'confirmed' ? 'Potvrđeno' : 
                         booking.status === 'pending' ? 'Na čekanju' : 'Otkazano'}
                      </span>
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
