'use client'

export default function AuthBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Gradient orbs */}
      <div 
        className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-20 blur-3xl animate-pulse"
        style={{
          background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite',
        }}
      />
      <div 
        className="absolute top-1/4 right-0 w-80 h-80 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)',
          animation: 'float 10s ease-in-out infinite reverse',
        }}
      />
      <div 
        className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)',
          animation: 'float 12s ease-in-out infinite',
        }}
      />
      <div 
        className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full opacity-15 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #10b981 0%, transparent 70%)',
          animation: 'float 15s ease-in-out infinite reverse',
        }}
      />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(30px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(-30px, -30px) scale(1.05);
          }
        }
      `}</style>
    </div>
  )
}
