import type { ReactNode } from 'react'

// Layout for /login and /signup routes.
// Server Component — just centers children. No site header/footer on auth pages.
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-brand-cream flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -mr-[300px] -mt-[300px]"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -ml-[200px] -mb-[200px]"></div>
      
      <div className="relative z-10 w-full flex justify-center">
        {children}
      </div>
    </main>
  )
}
