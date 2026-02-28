'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import AuthBackground from '@/components/AuthBackground'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [salon, setSalon] = useState<any>(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          router.push('/login')
          return
        }
        setUser(user)
        const { data: salonData } = await supabase
          .from('salons')
          .select('*')
          .eq('owner_id', user.id)
          .single()
        setSalon(salonData)
      } catch (error) {
        console.error('Auth check failed:', error)
        router.push('/login')
      } finally {
        setLoading(false)
      }
    }

    checkAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        router.push('/login')
      } else {
        setUser(session.user)
      }
    })

    return () => subscription.unsubscribe()
  }, [router])

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      router.push('/login')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 relative overflow-hidden">
        <AuthBackground />
        <div className="relative z-10 min-h-screen flex items-center justify-center">
          <div className="text-white text-xl">Učitavanje...</div>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 relative overflow-hidden">
      <AuthBackground />
      
      <div className="relative z-10 flex h-screen">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white/10 backdrop-blur-lg border-r border-white/20 transition-transform duration-300 lg:transition-none`}>
          <div className="p-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="text-2xl">✂️</span>
              SalonPro
            </h2>
          </div>
          
          <nav className="mt-6 px-4">
            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-purple-200 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-300 mb-2">
              <span className="text-xl">🏠</span>
              Početna
            </Link>
            <Link href="/bookings" className="flex items-center gap-3 px-4 py-3 text-purple-200 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-300 mb-2">
              <span className="text-xl">📅</span>
              Rezervacije
            </Link>
            <Link href="/clients" className="flex items-center gap-3 px-4 py-3 text-purple-200 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-300 mb-2">
              <span className="text-xl">👥</span>
              Klijenti
            </Link>
            <Link href="/services" className="flex items-center gap-3 px-4 py-3 text-purple-200 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-300 mb-2">
              <span className="text-xl">✂️</span>
              Usluge
            </Link>
            <Link href="/settings" className="flex items-center gap-3 px-4 py-3 text-purple-200 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-300 mb-2">
              <span className="text-xl">⚙️</span>
              Postavke
            </Link>
          </nav>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/20">
            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 text-sm font-medium text-purple-200 bg-white/10 rounded-xl hover:bg-white/20 transition-all duration-300"
            >
              Odjavi se
            </button>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white/10 backdrop-blur-lg rounded-xl border border-white/20"
        >
          <div className="w-6 h-0.5 bg-white mb-1.5"></div>
          <div className="w-6 h-0.5 bg-white mb-1.5"></div>
          <div className="w-6 h-0.5 bg-white"></div>
        </button>

        {/* Main Content */}
        <div className="flex-1 lg:ml-0 overflow-auto">
          <div className="bg-white/10 backdrop-blur-lg border-b border-white/20 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-semibold text-white">
                  {salon?.name || 'SalonPro Dashboard'}
                </h1>
                <p className="text-purple-200 text-sm">Dobrodošli nazad!</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {user?.email?.charAt(0)?.toUpperCase() || 'U'}
                </div>
              </div>
            </div>
          </div>

          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
