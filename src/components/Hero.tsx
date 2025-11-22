import { Button } from "@/components/ui/button";
import { ArrowRight, Rocket, TrendingUp, Sparkles, Users, Zap, Target, Crown, Star } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";
import { useEffect, useRef, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [startupCount, setStartupCount] = useState(0);
  const [investorCount, setInvestorCount] = useState(0);
  const [fundingCount, setFundingCount] = useState(0);
  const heroRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          animateNumber(0, 500, 3000, setStartupCount);
          animateNumber(0, 200, 3000, setInvestorCount);
          animateNumber(0, 50, 3000, setFundingCount);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Advanced particle system
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 80;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speedX: (Math.random() - 0.5) * 0.8,
        speedY: (Math.random() - 0.5) * 0.8,
        color: `hsla(${45 + Math.random() * 20}, 100%, ${60 + Math.random() * 20}%, ${Math.random() * 0.4 + 0.2})`
      });
    }

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        // Glow effect
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 3
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core particle
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        particle.x += particle.speedX;
        particle.y += particle.speedY;

        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const animateNumber = (start, end, duration, setter) => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const value = Math.floor(progress * (end - start) + start);
      setter(value);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  };

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-amber-900/20 to-yellow-900/30"
    >
      {/* Advanced Canvas Particle System */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 z-0 opacity-60"
      />

      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Main Background with Enhanced Effects */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Entrepreneurs and investors collaborating" 
            className="w-full h-full object-cover transform scale-110"
            style={{ 
              filter: 'brightness(0.6) contrast(1.2) saturate(1.1)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/40 via-amber-800/30 to-yellow-900/50 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/90" />
        </div>

        {/* Animated Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-gradient-to-r from-yellow-500/15 to-amber-500/15 rounded-full blur-3xl animate-pulse-slower" />
        
        {/* Floating Geometric Elements */}
        <div className="absolute top-20 left-20 w-32 h-32 border-2 border-amber-400/20 rounded-lg transform rotate-45 animate-float-slow" />
        <div className="absolute bottom-40 right-32 w-24 h-24 border border-yellow-400/15 rounded-full animate-float-medium" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-amber-500/10 rounded-lg transform rotate-12 animate-pulse" />
      </div>

      {/* Content */}
      <div className="container relative z-20 px-4 py-20">
        <div className="max-w-6xl mx-auto text-center text-white">
          {/* Premium Animated Badge */}
          <div className={`inline-flex items-center gap-4 px-8 py-4 bg-white/10 backdrop-blur-2xl rounded-3xl border-2 border-amber-400/30 mb-12 shadow-2xl shadow-amber-500/20 transition-all duration-1000 transform ${
            isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
          }`}>
            <div className="relative">
              <Crown className="w-6 h-6 text-amber-400 animate-pulse" />
              <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-yellow-300 animate-spin" />
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent tracking-wider">
              PREMIUM INVESTMENT PLATFORM
            </span>
            <div className="flex gap-1">
              {[1, 2, 3].map((star) => (
                <Star key={star} className="w-4 h-4 text-amber-400 fill-current animate-pulse" style={{ animationDelay: `${star * 0.2}s` }} />
              ))}
            </div>
          </div>

          {/* Enhanced Main Heading */}
          <div className="space-y-6 mb-8">
            <div className={`relative transition-all duration-1000 delay-200 ${
              isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
            }`}>
              <h1 className="text-6xl md:text-8xl font-black mb-4 leading-tight">
                <span className="bg-gradient-to-r from-white via-amber-200 to-amber-400 bg-clip-text text-transparent animate-gradient-x">
                  CONNECT
                </span>
              </h1>
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400/20 to-yellow-500/20 blur-2xl rounded-full -z-10 animate-pulse" />
            </div>

            <div className={`relative transition-all duration-1000 delay-400 ${
              isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
            }`}>
              <h2 className="text-5xl md:text-7xl font-black leading-tight">
                <span className="text-white">YOUR VISION</span>
                <br />
                <span className="bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-600 bg-clip-text text-transparent animate-gradient-x">
                  WITH CAPITAL
                </span>
              </h2>
            </div>
          </div>

          {/* Enhanced Subtitle */}
          <div className={`relative mb-16 transition-all duration-1000 delay-600 ${
            isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
          }`}>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed font-light">
              <span className="font-bold text-amber-300">ThriveNation</span> is the elite platform where visionary entrepreneurs 
              meet strategic investors. Transform your ideas into reality through powerful partnerships and smart capital.
            </p>
            
            {/* Animated underline */}
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent animate-pulse rounded-full" />
          </div>

          {/* Premium CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 transition-all duration-1000 delay-800 ${
            isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
          }`}>
            <Button 
              asChild 
              size="lg" 
              className="group relative text-lg px-12 py-8 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:via-yellow-400 hover:to-amber-500 text-slate-900 font-black rounded-2xl transform hover:scale-110 transition-all duration-500 shadow-2xl hover:shadow-amber-500/40 overflow-hidden border-2 border-amber-400/50"
            >
              <Link to="/auth">
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                <span className="relative z-10 flex items-center">
                  <Rocket className="mr-3 w-6 h-6 group-hover:rotate-45 transition-transform duration-300" />
                  Launch Your Vision
                  <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
              </Link>
            </Button>

            <Button 
              asChild 
              size="lg" 
              variant="outline"
              className="group text-lg px-12 py-8 bg-white/5 backdrop-blur-2xl border-2 border-amber-400/40 text-amber-100 hover:bg-amber-500/20 hover:border-amber-300 hover:text-white rounded-2xl transform hover:scale-110 transition-all duration-500 font-bold relative overflow-hidden"
            >
              <Link to="/discover">
                {/* Hover fill effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-yellow-500/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                
                <span className="relative flex items-center">
                  <TrendingUp className="mr-3 w-6 h-6 group-hover:scale-125 transition-transform duration-300" />
                  Explore Opportunities
                </span>
              </Link>
            </Button>
          </div>

          {/* Enhanced Stats Section */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto transition-all duration-1000 delay-1000 ${
            isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
          }`}>
            {[
              { 
                icon: Zap, 
                value: startupCount, 
                suffix: "+", 
                label: "Innovative Startups", 
                gradient: "from-blue-500 to-cyan-400",
                bg: "bg-blue-500/20"
              },
              { 
                icon: Users, 
                value: investorCount, 
                suffix: "+", 
                label: "Verified Investors", 
                gradient: "from-purple-500 to-pink-400",
                bg: "bg-purple-500/20"
              },
              { 
                icon: Target, 
                value: fundingCount, 
                suffix: "M+", 
                prefix: "$",
                label: "Funding Deployed", 
                gradient: "from-amber-500 to-orange-400",
                bg: "bg-amber-500/20"
              },
            ].map((stat, index) => (
              <div 
                key={stat.label}
                className="group relative text-center p-8 bg-white/5 backdrop-blur-2xl rounded-3xl border-2 border-white/10 hover:border-amber-400/30 transition-all duration-700 hover:transform hover:scale-105 hover:bg-white/10 cursor-pointer overflow-hidden"
                style={{ animationDelay: `${1200 + index * 200}ms` }}
              >
                {/* Hover background effect */}
                <div className={`absolute inset-0 ${stat.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
                
                {/* Animated icon container */}
                <div className="relative mb-6">
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${stat.gradient} transform group-hover:scale-110 group-hover:rotate-5 transition-all duration-500 shadow-2xl`}>
                    <stat.icon className="w-10 h-10 text-white" />
                  </div>
                </div>

                {/* Animated number */}
                <div className="text-4xl md:text-5xl font-black mb-3 bg-gradient-to-r from-white to-amber-200 bg-clip-text text-transparent group-hover:from-amber-200 group-hover:to-yellow-200 transition-all duration-500">
                  {stat.prefix || ""}{stat.value}{stat.suffix}
                </div>

                {/* Label */}
                <div className="text-lg font-bold text-white/90 uppercase tracking-widest group-hover:text-amber-200 transition-colors duration-300">
                  {stat.label}
                </div>

                {/* Animated underline */}
                <div className="w-0 group-hover:w-3/4 h-1 bg-gradient-to-r from-amber-400 to-yellow-400 mx-auto mt-4 transition-all duration-700 rounded-full" />
              </div>
            ))}
          </div>

          {/* Enhanced Scroll Indicator */}
          <div className={`mt-16 transition-all duration-1000 delay-1200 ${
            isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
          }`}>
            <div className="flex flex-col items-center gap-4 text-white/70">
              <span className="text-sm font-semibold tracking-widest bg-gradient-to-r from-amber-200 to-yellow-400 bg-clip-text text-transparent">
                DISCOVER EXCLUSIVE OPPORTUNITIES
              </span>
              <div className="w-8 h-14 border-2 border-amber-400/30 rounded-full flex justify-center shadow-lg shadow-amber-500/20 group cursor-pointer hover:border-amber-400/60 transition-colors duration-300">
                <div className="w-1 h-4 bg-gradient-to-b from-amber-400 to-yellow-400 rounded-full mt-3 animate-bounce group-hover:animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent z-10" />

      {/* Custom CSS for advanced animations */}
      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;