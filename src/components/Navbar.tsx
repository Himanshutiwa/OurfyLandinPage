import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="absolute top-0 left-0 right-0 z-50 px-6 lg:px-16 py-6">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-12">
          <a href="/" className="text-white text-2xl tracking-tight">
            Orufy <span className="text-[#27E1C1]">Bookings</span>
          </a>
          <div className="hidden lg:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection("features")} 
              className="text-[#E5E9F2] hover:text-white transition-colors"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection("pricing")} 
              className="text-[#E5E9F2] hover:text-white transition-colors"
            >
              Pricing
            </button>
            <button 
              onClick={() => scrollToSection("testimonials")} 
              className="text-[#E5E9F2] hover:text-white transition-colors"
            >
              Testimonials
            </button>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-4">
          <Button variant="ghost" className="text-white hover:bg-white/10">
            Login
          </Button>
          <Button className="bg-[#2F80ED] hover:bg-[#2F80ED]/90 text-white">
            Get Started
          </Button>
        </div>
        <button 
          className="lg:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#0B1220] border-t border-white/10 shadow-xl">
          <div className="px-6 py-6 space-y-4">
            <button 
              onClick={() => scrollToSection("features")} 
              className="block w-full text-left text-[#E5E9F2] hover:text-white transition-colors py-2"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection("pricing")} 
              className="block w-full text-left text-[#E5E9F2] hover:text-white transition-colors py-2"
            >
              Pricing
            </button>
            <button 
              onClick={() => scrollToSection("testimonials")} 
              className="block w-full text-left text-[#E5E9F2] hover:text-white transition-colors py-2"
            >
              Testimonials
            </button>
            <div className="pt-4 space-y-3 border-t border-white/10">
              <Button variant="ghost" className="w-full text-white hover:bg-white/10">
                Login
              </Button>
              <Button className="w-full bg-[#2F80ED] hover:bg-[#2F80ED]/90 text-white">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}