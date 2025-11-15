import { Button } from "./ui/button";
import { Check } from "lucide-react";

export function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      features: [
        "Up to 50 bookings/month",
        "1 staff member",
        "Basic calendar",
        "Email notifications",
        "Mobile access",
      ],
      highlighted: false,
    },
    {
      name: "Standard",
      price: "$29",
      period: "per month",
      features: [
        "Unlimited bookings",
        "Up to 5 staff members",
        "Advanced calendar",
        "Email & SMS notifications",
        "Custom branding",
        "Priority support",
      ],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$79",
      period: "per month",
      features: [
        "Everything in Standard",
        "Unlimited staff members",
        "WhatsApp notifications",
        "API access",
        "Custom integrations",
        "Dedicated account manager",
      ],
      highlighted: true,
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28" id="pricing">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        <div className="text-center mb-16">
          <h2 className="text-[#0B1220] text-4xl lg:text-5xl mb-4">
            Transparent Pricing, No Hidden Fees
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl border-2 transition-all duration-300 ${
                plan.highlighted
                  ? "border-transparent bg-gradient-to-br from-[#2F80ED] to-[#6C5CE7] shadow-2xl shadow-[#2F80ED]/20 scale-105"
                  : "border-[#E5E9F2] bg-white hover:border-[#2F80ED]/30 hover:shadow-lg"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#27E1C1] text-[#0B1220] text-sm px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="space-y-6">
                <div>
                  <h3 className={`text-2xl mb-2 ${plan.highlighted ? "text-white" : "text-[#0B1220]"}`}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-5xl ${plan.highlighted ? "text-white" : "text-[#0B1220]"}`}>
                      {plan.price}
                    </span>
                    <span className={`text-sm ${plan.highlighted ? "text-white/80" : "text-[#0F1B2D]/60"}`}>
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.highlighted ? "text-[#27E1C1]" : "text-[#2F80ED]"}`} />
                      <span className={plan.highlighted ? "text-white" : "text-[#0F1B2D]"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full py-6 rounded-xl text-lg ${
                    plan.highlighted
                      ? "bg-white text-[#2F80ED] hover:bg-white/90"
                      : "bg-[#2F80ED] text-white hover:bg-[#2F80ED]/90"
                  }`}
                >
                  Get Started
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
