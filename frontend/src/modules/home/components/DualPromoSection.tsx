import Image from 'next/image'

const PROMO_1 = '/images/home/promo_puppy_express_1776403131259.png'
const PROMO_2 = '/images/home/promo_nature_ingredients.png'

export function DualPromoSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="relative group overflow-hidden rounded-3xl h-[420px] shadow-soft">
          <Image src={PROMO_1} alt="Promo 1" fill className="object-cover transition-transform group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute inset-0 p-12 flex flex-col justify-center text-white max-w-[320px]">
            <h4 className="text-3xl font-bold mb-4">Express <br/> Your Love</h4>
            <p className="text-sm text-white/80 leading-relaxed">Fast tracked delivery for the pets who can't wait for their favorite meal.</p>
          </div>
        </div>
        <div className="relative group overflow-hidden rounded-3xl h-[420px] shadow-soft">
          <Image src={PROMO_2} alt="Promo 2" fill className="object-cover transition-transform group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute inset-0 p-12 flex flex-col justify-center text-white max-w-[320px]">
            <h4 className="text-3xl font-bold mb-4">Nature's <br/> Finest Ingredients</h4>
            <p className="text-sm text-white/80 leading-relaxed">Sourced from the wild, processed with cold-pressed technology.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
