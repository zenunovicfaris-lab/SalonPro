import Link from 'next/link'
import AuthBackground from '@/components/AuthBackground'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 relative overflow-hidden">
      <AuthBackground />
      
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="mb-8">
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Salon
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Pro</span>
            </h1>
            <p className="text-2xl md:text-3xl text-purple-200 mb-8 font-light">
              Upravljajte vašim salonom pametno
            </p>
            <p className="text-lg text-purple-300 max-w-2xl mx-auto mb-12">
              Online rezervacije, upravljanje klijentima i napredna analitika - sve na jednom mjestu za vaš frizerski salon
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/register"
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              Počnite besplatno
            </Link>
            <Link 
              href="/login"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
            >
              Prijava
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-2xl font-bold text-white mb-4">Online rezervacije</h3>
            <p className="text-purple-200 leading-relaxed">
              Automatizirajte proces rezervacija. Klijenti mogu lako zakazivati termine 24/7 putem elegantnog online sistema.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-2xl font-bold text-white mb-4">Upravljanje klijentima</h3>
            <p className="text-purple-200 leading-relaxed">
              Čuvajte istoriju posjeta, preferencije i napomene o klijentima. Personalizirajte svaki posjet za maksimalno zadovoljstvo.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-white mb-4">Analitika i izvještaji</h3>
            <p className="text-purple-200 leading-relaxed">
              Pratite prihode, popularne usluge i trendove. Poduzimajte informisane odluke na osnovu detaljnih izvještaja.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
