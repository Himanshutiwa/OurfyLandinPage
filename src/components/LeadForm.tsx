import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function LeadForm() {
  return (
    <section className="bg-[#0B1220] py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-tr from-[#2F80ED]/10 via-transparent to-[#6C5CE7]/10" />
      
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-white text-4xl lg:text-5xl">
                Grow Faster with Orufy Bookings
              </h2>
              <p className="text-[#E5E9F2] text-lg">
                Get a personalized demo for your business.
              </p>
            </div>

            <form className="space-y-4">
              <Input
                type="text"
                placeholder="Full Name"
                className="bg-white border-0 py-6 px-6 text-lg rounded-xl"
              />
              <Input
                type="email"
                placeholder="Email"
                className="bg-white border-0 py-6 px-6 text-lg rounded-xl"
              />
              <Input
                type="text"
                placeholder="Business Name"
                className="bg-white border-0 py-6 px-6 text-lg rounded-xl"
              />
              <Button
                type="submit"
                size="lg"
                className="w-full bg-gradient-to-r from-[#2F80ED] to-[#6C5CE7] hover:opacity-90 text-white text-lg py-6 rounded-xl"
              >
                Request Demo
              </Button>
            </form>
          </div>

          {/* Right Illustration */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-r from-[#27E1C1] to-[#2F80ED] blur-3xl opacity-20 rounded-full" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1568992687947-868a62a9f521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NjMwMTM2OTN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Office teamwork"
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
