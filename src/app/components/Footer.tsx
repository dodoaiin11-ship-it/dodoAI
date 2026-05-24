import { motion } from "motion/react";
import { Brain, Mail, Phone, MapPin, ExternalLink, Linkedin, Twitter, Instagram, Youtube } from "lucide-react";

interface FooterProps {
  darkMode: boolean;
}

const footerLinks = {
  Programs: [
    { label: "Research Internship", href: "#programs" },
    { label: "Real-Time Projects", href: "#programs" },
    { label: "Industrial Research", href: "#programs" },
    { label: "All Domains", href: "#domains" },
  ],
  Domains: [
    { label: "CSE Internships", href: "#domains" },
    { label: "ECE Internships", href: "#domains" },
    { label: "ME Internships", href: "#domains" },
    { label: "AI & ML Projects", href: "#domains" },
  ],
  Company: [
    { label: "About DODOAI", href: "#about" },
    { label: "How It Works", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact Us", href: "#contact" },
  ],
};

export function Footer({ darkMode }: FooterProps) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className={`${darkMode ? "bg-[#07070d] border-t border-white/8" : "bg-gray-950 border-t border-gray-900"}`}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-white-600 to-white-500 flex items-center justify-center">
<img
              src="/images/logo.svg"
              alt="DODO AI logo"
              className="w-full h-full scale-150 object-contain transition-transform duration-300 group-hover:scale-[1.7]"/>
              </div>
              <span className="text-xl text-white tracking-tight">
                DODO<span className="text-violet-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-6 max-w-xs">
              Empowering India's next generation of engineers and researchers through accessible,
              industry-grade internship programs starting at just ₹199.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 mb-6">
              {[
                { icon: Mail, text: "dodo.ai.in11@gmail.com" },
                { icon: Phone, text: "+91 98765 43210" },
                { icon: MapPin, text: "India (Remote-First)" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2.5 text-gray-500">
                  <Icon className="w-3.5 h-3.5 text-violet-500 flex-shrink-0" />
                  <span className="text-xs">{text}</span>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Twitter, label: "Twitter" },
                { icon: Instagram, label: "Instagram" },
                { icon: Youtube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  title={label}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-violet-500/20 flex items-center justify-center transition-colors border border-white/8 hover:border-violet-500/30"
                >
                  <Icon className="w-3.5 h-3.5 text-gray-400 hover:text-violet-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <button
                      onClick={() => scrollTo(href)}
                      className="text-xs text-gray-500 hover:text-violet-400 transition-colors text-left"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <p className="text-xs text-gray-600">
              © {new Date().getFullYear()} DODOAI. All rights reserved.
            </p>
            <span className="text-gray-700">•</span>
            <p className="text-xs text-gray-600">
              Registered in India
            </p>
          </div>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map((link) => (
              <button key={link} className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
                {link}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
