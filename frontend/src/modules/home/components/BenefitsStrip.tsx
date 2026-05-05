import { Truck, Leaf, Stethoscope, Home } from 'lucide-react'

export function BenefitsStrip() {
  const benefits = [
    { title: "Fast Delivery & GST Invoice", desc: "Speedy shipping with every order", icon: <Truck size={24} /> },
    { title: "100% Natural", desc: "No artificial additives or colors", icon: <Leaf size={24} /> },
    { title: "Vet Recommended", desc: "Nutritionally balanced meals", icon: <Stethoscope size={24} /> },
    { title: "Doorstep Delivery", desc: "Safe and secure to your home", icon: <Home size={24} /> }
  ]

  return (
    <section className="relative z-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 mt-8 lg:-mt-12">
        <div className="bg-white rounded-[2rem] lg:rounded-full shadow-xl shadow-black/5 px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 border border-gray-100">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex items-start sm:items-center space-x-5 group">
              <div className="w-12 h-12 shrink-0 bg-primary/10 rounded-full flex items-center justify-center text-primary transition-transform group-hover:scale-110">
                {benefit.icon}
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="font-bold text-base lg:text-[14px] leading-tight text-[#3A3A3A]">{benefit.title}</h3>
                <p className="text-gray-500 text-xs sm:text-[11px] lg:text-[11px] mt-1">{benefit.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
