'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { WorkingHours } from '@/types'
import AuthBackground from '@/components/AuthBackground'

export default function OnboardingPage() {
  const [salonName, setSalonName] = useState('')
  const [slug, setSlug] = useState('')
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [workingHours, setWorkingHours] = useState<WorkingHours>({
    monday: { open: '09:00', close: '18:00', closed: false },
    tuesday: { open: '09:00', close: '18:00', closed: false },
    wednesday: { open: '09:00', close: '18:00', closed: false },
    thursday: { open: '09:00', close: '18:00', closed: false },
    friday: { open: '09:00', close: '18:00', closed: false },
    saturday: { open: '09:00', close: '17:00', closed: false },
    sunday: { open: '09:00', close: '17:00', closed: true },
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value
    setSalonName(name)
    const generatedSlug = name.toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '')
    setSlug(generatedSlug)
  }

  const updateWorkingHours = (day: keyof WorkingHours, field: keyof WorkingHours[keyof WorkingHours], value: string | boolean) => {
    setWorkingHours(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value
      }
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        throw new Error('Niste prijavljeni')
      }

      const { data, error } = await supabase
        .from('salons')
        .insert({
          name: salonName,
          slug,
          owner_id: user.id,
          address,
          phone,
          working_hours: workingHours,
        })
        .select()
        .single()

      if (error) throw error

      router.push('/dashboard')
    } catch (error: any) {
      setError(error.message || 'Greška prilikom čuvanja podataka')
    } finally {
      setLoading(false)
    }
  }

  const days = [
    { key: 'monday', label: 'Ponedjeljak' },
    { key: 'tuesday', label: 'Utorak' },
    { key: 'wednesday', label: 'Srijeda' },
    { key: 'thursday', label: 'Četvrtak' },
    { key: 'friday', label: 'Petak' },
    { key: 'saturday', label: 'Subota' },
    { key: 'sunday', label: 'Nedjelja' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 relative overflow-hidden">
      <AuthBackground />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl">
          {/* Glassmorphism Card */}
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4">
                <span className="text-2xl">✂️</span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Postavite vaš salon</h2>
              <p className="text-purple-200 text-lg">Unesite osnovne informacije o vašem frizerskom salonu</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Information */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-white mb-4">Osnovne informacije</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="salonName" className="block text-sm font-medium text-purple-200 mb-2">
                      Ime salona
                    </label>
                    <input
                      id="salonName"
                      type="text"
                      value={salonName}
                      onChange={handleNameChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                      placeholder="Vaš frizerski salon"
                    />
                  </div>

                  <div>
                    <label htmlFor="slug" className="block text-sm font-medium text-purple-200 mb-2">
                      URL slug
                    </label>
                    <input
                      id="slug"
                      type="text"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                      placeholder="vas-salon"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-purple-200 mb-2">
                      Adresa
                    </label>
                    <input
                      id="address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                      placeholder="Ulica i broj, grad"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-purple-200 mb-2">
                      Telefon
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                      placeholder="+387 61 123 456"
                    />
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-white mb-4">Radno vrijeme</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {days.map((day) => (
                    <div key={day.key} className="bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
                      <div className="flex items-center justify-between mb-3">
                        <label className="text-white font-medium">{day.label}</label>
                        <input
                          type="checkbox"
                          checked={!workingHours[day.key as keyof WorkingHours].closed}
                          onChange={(e) => updateWorkingHours(day.key as keyof WorkingHours, 'closed', !e.target.checked)}
                          className="w-5 h-5 rounded border-white/20 bg-white/10 text-purple-600 focus:ring-purple-500 focus:ring-offset-0"
                        />
                      </div>
                      
                      {!workingHours[day.key as keyof WorkingHours].closed && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-purple-300 text-xs">Otvaranje</label>
                            <input
                              type="time"
                              value={workingHours[day.key as keyof WorkingHours].open}
                              onChange={(e) => updateWorkingHours(day.key as keyof WorkingHours, 'open', e.target.value)}
                              className="w-full px-3 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                            />
                          </div>
                          <div>
                            <label className="text-purple-300 text-xs">Zatvaranje</label>
                            <input
                              type="time"
                              value={workingHours[day.key as keyof WorkingHours].close}
                              onChange={(e) => updateWorkingHours(day.key as keyof WorkingHours, 'close', e.target.value)}
                              className="w-full px-3 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {error && (
                <div className="bg-red-500/20 backdrop-blur-md border border-red-500/30 text-red-200 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  {loading ? 'Čuvam...' : 'Završi postavljanje'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
