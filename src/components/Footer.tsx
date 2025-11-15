import { Button } from "./ui/button";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  const footerLinks = {
    Product: ["Features", "Pricing", "Integrations", "API"],
    Company: ["About", "Careers", "Blog", "Press"],
    Support: ["Help Center", "Contact", "Status", "Privacy"],
  };

  return (
    <footer className="bg-[#0B1220] border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="text-white text-2xl tracking-tight">
              Orufy <span className="text-[#27E1C1]">Bookings</span>
            </div>
            <p className="text-[#E5E9F2]/60 max-w-sm">
              The modern booking solution for businesses that want to grow faster and serve customers better.
            </p>
            <Button className="bg-[#2F80ED] hover:bg-[#2F80ED]/90 text-white">
              Start Free
            </Button>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-white">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[#E5E9F2]/60 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Social Column */}
          <div className="space-y-4">
            <h4 className="text-white">Social</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5 text-[#E5E9F2]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5 text-[#E5E9F2]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5 text-[#E5E9F2]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5 text-[#E5E9F2]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#E5E9F2]/40 text-sm">
            © 2024 Orufy Bookings. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#E5E9F2]/40 hover:text-white text-sm transition-colors">
              Terms
            </a>
            <a href="#" className="text-[#E5E9F2]/40 hover:text-white text-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-[#E5E9F2]/40 hover:text-white text-sm transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
