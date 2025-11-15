import { Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      business: "Bloom Beauty Salon",
      quote: "Orufy transformed how we manage appointments. Our no-shows dropped by 80%!",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzYzMTA4NzE3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Michael Chen",
      business: "FitCore Gym",
      quote: "Simple, powerful, and exactly what we needed. Our clients love the ease of booking.",
      image: "https://images.unsplash.com/photo-1762341120638-b5b9358ef571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBlcnNvbnxlbnwxfHx8fDE3NjMwODMyODR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Emily Rodriguez",
      business: "Wellness Clinic",
      quote: "The WhatsApp reminders are a game-changer. Best booking system we've used!",
      image: "https://images.unsplash.com/photo-1568992687947-868a62a9f521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NjMwMTM2OTN8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  return (
    <section id="testimonials" className="bg-[#F8FAFF] py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-[#0B1220] text-4xl lg:text-5xl mb-4">
            What Our Users Say
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 space-y-6"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#2F80ED] text-[#2F80ED]" />
                ))}
              </div>
              
              <p className="text-[#0F1B2D] leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4 pt-4 border-t border-[#E5E9F2]">
                <ImageWithFallback
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-[#0B1220]">
                    {testimonial.name}
                  </div>
                  <div className="text-[#0F1B2D]/60 text-sm">
                    {testimonial.business}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}