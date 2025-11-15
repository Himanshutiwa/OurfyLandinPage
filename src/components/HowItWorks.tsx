import { Calendar, Share2, CheckCircle } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Calendar,
      title: "Create Booking Page",
      description: "Set up in 2 minutes",
    },
    {
      icon: Share2,
      title: "Share Link or QR",
      description: "Instant distribution",
    },
    {
      icon: CheckCircle,
      title: "Get Appointments Instantly",
      description: "Auto-organized schedule",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-[#0B1220] text-4xl lg:text-5xl mb-4">
            How It Works
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center space-y-6">
              <div className="relative inline-flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2F80ED] to-[#6C5CE7] blur-2xl opacity-20 rounded-full scale-150" />
                <div className="relative w-24 h-24 lg:w-32 lg:h-32 rounded-3xl bg-gradient-to-br from-[#2F80ED] to-[#6C5CE7] flex items-center justify-center shadow-xl">
                  <step.icon className="w-12 h-12 lg:w-16 lg:h-16 text-white" strokeWidth={1.5} />
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-[#0B1220] text-xl lg:text-2xl">
                  {step.title}
                </h3>
                <p className="text-[#0F1B2D]/60 text-sm">
                  {step.description}
                </p>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/3 right-0 transform translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-[#2F80ED] to-[#6C5CE7] opacity-30" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
