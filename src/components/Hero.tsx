import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative bg-[#0B1220] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#2F80ED]/10 via-transparent to-[#6C5CE7]/10" />
      
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-16 pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-white text-5xl lg:text-6xl xl:text-7xl leading-tight">
                Manage Appointments. Simplify Your Business.
              </h1>
              <p className="text-[#E5E9F2] text-lg lg:text-xl max-w-xl">
                A faster, cleaner way to handle bookings and customers.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-[#2F80ED] hover:bg-[#2F80ED]/90 text-white text-lg px-8 py-6 rounded-xl"
              >
                Start Free
              </Button>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-[#6C5CE7] to-[#27E1C1] hover:opacity-90 text-white text-lg px-8 py-6 rounded-xl"
              >
                Request Demo
              </Button>
            </div>
          </div>

          {/* Right Dashboard Illustration */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#2F80ED] to-[#6C5CE7] blur-3xl opacity-30 rounded-full" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758411898021-ef0dadaaa295?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYzMDUzMDk5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Orufy Dashboard"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}