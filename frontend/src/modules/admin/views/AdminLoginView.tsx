import React from 'react'
import { AdminLoginForm } from '../components/AdminLoginForm'

export function AdminLoginView() {
  return (
    <main className="min-h-screen bg-brand-cream flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -mr-[300px] -mt-[300px]"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl -ml-[200px] -mb-[200px]"></div>
      
      <div className="relative z-10 w-full flex justify-center">
        <AdminLoginForm />
      </div>
      
      <div className="mt-8 relative z-10 text-center">
        <p className="text-gray-400 text-sm">
          Protected System. Authorized personnel only.
        </p>
      </div>
    </main>
  )
}
