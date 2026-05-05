import Image from 'next/image'
import { Star, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

const TEST_VIDEO = '/images/home/testimonial_video_preview_1776403261515.png'
const TEST_USER = '/images/home/testimonial_user_courtney_1776403299233.png'

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-brand-cream">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-3">
            <h2 className="text-4xl font-bold leading-tight mb-8 text-black">What Pet Parents are saying</h2>
            <p className="text-gray-500 text-sm mb-10 leading-relaxed">Hear from our community of pet lovers who have transformed their pets' lives with Invigro.</p>
            <Button className="bg-[#6f0d2f] text-white px-8 py-6 h-auto rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#5a0b26] hover:shadow-lg transition-all">
              See All Tips
            </Button>
          </div>

          {/* Middle Column (Video Preview) */}
          <div className="lg:col-span-5 relative group cursor-pointer">
             <div className="rounded-[40px] overflow-hidden shadow-2xl aspect-[9/16] relative max-w-[360px] mx-auto">
                <Image src={TEST_VIDEO} alt="Video Testimonial" fill className="object-cover transition-all" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all flex items-center justify-center">
                   <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
                      <Play size={24} fill="white" />
                   </div>
                </div>
                <div className="absolute bottom-10 left-0 right-0 px-8 text-white font-bold text-center italic text-xl drop-shadow-md">
                   "CAPT. P.I. JOSEPH"
                </div>
             </div>
          </div>

          {/* Right Column (Review Card) */}
          <div className="lg:col-span-4">
             <Card className="p-12 rounded-[32px] shadow-lg relative overflow-hidden border-none bg-white">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#6f0d2f]/5 rounded-full"></div>
                <div className="relative z-10">
                   <div className="mb-8">
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="#6f0d2f" className="opacity-20"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 8.89543 14.017 10V11M2.017 21L2.017 18C2.017 16.8954 2.91243 16 4.017 16H7.017C7.56928 16 8.017 15.5523 8.017 15V9C8.017 8.44772 7.56928 8 7.017 8H4.017C2.91243 8 2.017 8.89543 2.017 10V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                   </div>
                   <div className="flex items-center gap-4 mb-6">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden">
                         <Image src={TEST_USER} alt="Courtney Henry" fill className="object-cover" />
                      </div>
                      <div>
                         <h4 className="font-bold text-base text-black">Courtney Henry</h4>
                         <p className="text-[10px] text-gray-400">Breeder - Golden Retriever</p>
                      </div>
                   </div>
                   <div className="flex text-[#FABC3F] mb-4">
                      {Array(5).fill(0).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                   </div>
                   <p className="text-sm text-black leading-relaxed">"The results were clear in weeks. Improved energy and a much healthier coat. Truly a premium product for serious pet owners."</p>
                </div>
             </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
