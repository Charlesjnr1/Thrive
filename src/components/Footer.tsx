import { Rocket, Twitter, Linkedin, Github, Mail, MapPin, Phone, Crown, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900/20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gold Gradient Orbs */}
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-10 right-10 w-80 h-80 bg-yellow-400/5 rounded-full blur-3xl animate-pulse-slower" />
        
        {/* Geometric Patterns */}
        <div className="absolute bottom-20 right-32 w-6 h-6 border border-amber-400/20 rounded-lg transform rotate-45 animate-float-slow" />
        <div className="absolute top-20 left-32 w-4 h-4 border border-yellow-300/15 rounded-full animate-float-medium" />
        
        {/* Top Border Gradient */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />
      </div>

      <div className="container relative z-10 px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Rocket className="w-6 h-6 text-white transform group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-300 animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent">
                  ThriveNation
                </span>
                <span className="text-xs text-amber-300/80 font-medium tracking-wider">
                  PREMIUM NETWORK
                </span>
              </div>
            </Link>
            
            <p className="text-amber-100/80 mb-6 max-w-md leading-relaxed">
              Where visionary entrepreneurs meet strategic investors to build the next generation 
              of industry leaders. Join our elite network to transform ideas into reality.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 mb-6">
              {[
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Mail, href: "#", label: "Email" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="group p-2 bg-amber-500/10 rounded-lg border border-amber-500/20 hover:bg-amber-500/20 hover:border-amber-500/30 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 text-amber-300 group-hover:text-amber-200 transition-colors duration-300" />
                </a>
              ))}
            </div>

            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 backdrop-blur-sm rounded-full border border-amber-500/20">
              <Crown className="w-4 h-4 text-amber-400" />
              <span className="text-amber-300 text-sm font-medium">Verified Platform</span>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-bold text-amber-200 mb-6 text-lg flex items-center gap-2">
              <span>Platform</span>
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Discover Ideas", href: "/discover" },
                { name: "How It Works", href: "/#how-it-works" },
                { name: "Features", href: "/#features" },
                { name: "Success Stories", href: "/success" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.href}
                    className="text-amber-100/70 hover:text-amber-300 transition-all duration-300 hover:translate-x-1 flex items-center gap-2 group"
                  >
                    <div className="w-1 h-1 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold text-amber-200 mb-6 text-lg flex items-center gap-2">
              <span>Company</span>
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            </h3>
            <ul className="space-y-3">
              {[
                { name: "About Us", href: "/about" },
                { name: "Our Team", href: "/team" },
                { name: "Careers", href: "/careers" },
                { name: "Press Kit", href: "/press" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.href}
                    className="text-amber-100/70 hover:text-amber-300 transition-all duration-300 hover:translate-x-1 flex items-center gap-2 group"
                  >
                    <div className="w-1 h-1 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-bold text-amber-200 mb-6 text-lg flex items-center gap-2">
              <span>Support</span>
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Help Center", href: "/help" },
                { name: "Contact Us", href: "/contact" },
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Service", href: "/terms" }
              ].map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.href}
                    className="text-amber-100/70 hover:text-amber-300 transition-all duration-300 hover:translate-x-1 flex items-center gap-2 group"
                  >
                    <div className="w-1 h-1 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-amber-200 mb-6 text-lg flex items-center gap-2">
              <span>Contact</span>
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            </h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-amber-100/70">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span className="text-sm">Lagos, Nigeria</span>
              </li>
              <li className="flex items-center gap-3 text-amber-100/70">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span className="text-sm">hello@thrivenation.com</span>
              </li>
              <li className="flex items-center gap-3 text-amber-100/70">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span className="text-sm">+234 803 4403 780</span>
              </li>
            </ul>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <p className="text-amber-200 text-sm font-medium mb-3">Stay Updated</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-100 placeholder-amber-300/50 text-sm focus:outline-none focus:border-amber-500/40 transition-colors duration-300"
                />
                <Button 
                  size="sm"
                  className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-white border-0 shadow-lg hover:shadow-amber-500/25 transition-all duration-300"
                >
                  Join
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-amber-200/60 text-sm">
              <p>&copy; {currentYear} ThriveNation. All rights reserved. Built with ❤️ for innovators.</p>
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacy" className="text-amber-200/60 hover:text-amber-300 transition-colors duration-300">
                Privacy
              </Link>
              <Link to="/terms" className="text-amber-200/60 hover:text-amber-300 transition-colors duration-300">
                Terms
              </Link>
              <Link to="/cookies" className="text-amber-200/60 hover:text-amber-300 transition-colors duration-300">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-5px) rotate(180deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes pulse-slower {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        .animate-pulse-slower {
          animation: pulse-slower 6s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer;