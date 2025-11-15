import { Calendar, Bell, Smartphone, Users, Clock, MessageCircle } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: Calendar,
      title: "Easy Scheduling",
      description: "Intuitive calendar with drag-and-drop",
    },
    {
      icon: Bell,
      title: "Auto Reminders",
      description: "Never miss an appointment again",
    },
    {
      icon: Smartphone,
      title: "Multi-Device Access",
      description: "Work from anywhere, anytime",
    },
    {
      icon: Users,
      title: "Staff Management",
      description: "Organize your entire team efficiently",
    },
    {
      icon: Clock,
      title: "Custom Time Slots",
      description: "Flexible scheduling for your business",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Notifications",
      description: "Instant updates via WhatsApp",
    },
  ];

  return (
    <section id="features" className="bg-[#0F1B2D] py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#2F80ED]/5 via-transparent to-[#6C5CE7]/5" />
      
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl lg:text-5xl mb-4">
            Smart Features for Modern Businesses
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-[#0B1220] to-[#0F1B2D] p-8 rounded-2xl border border-white/5 hover:border-[#2F80ED]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-[#2F80ED]/10"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#2F80ED]/0 to-[#6C5CE7]/0 group-hover:from-[#2F80ED]/5 group-hover:to-[#6C5CE7]/5 rounded-2xl transition-all duration-300" />
              
              <div className="relative space-y-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#2F80ED] to-[#6C5CE7] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-white text-xl">
                    {feature.title}
                  </h3>
                  <p className="text-[#E5E9F2]/60 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}