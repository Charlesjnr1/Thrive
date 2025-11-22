import { UserPlus, FileText, Search, HandshakeIcon, ArrowRight, Sparkles, Crown, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Your Profile",
    description: "Sign up as an Entrepreneur or Investor. Complete your verified profile to get started with our premium network.",
    color: "from-amber-500 to-yellow-500",
    bg: "bg-amber-500/10",
    features: ["Verified Account", "Complete Profile", "Get Approved"]
  },
  {
    icon: FileText,
    title: "Post or Browse Ideas",
    description: "Entrepreneurs showcase their startups with pitch decks. Investors explore curated opportunities.",
    color: "from-amber-600 to-orange-500",
    bg: "bg-amber-600/10",
    features: ["Upload Pitch Deck", "Advanced Filtering", "Curated Listings"]
  },
  {
    icon: Search,
    title: "Smart Discovery",
    description: "Our AI-powered algorithm matches investors with relevant ideas based on preferences and market trends.",
    color: "from-yellow-500 to-amber-400",
    bg: "bg-yellow-500/10",
    features: ["AI Matching", "Personalized Feed", "Market Insights"]
  },
  {
    icon: HandshakeIcon,
    title: "Connect & Fund",
    description: "Secure messaging, virtual meetings, and streamlined deal closing - all within our trusted platform.",
    color: "from-amber-700 to-yellow-600",
    bg: "bg-amber-700/10",
    features: ["Secure Messaging", "Virtual Meetings", "Deal Management"]
  },
];

const HowItWorks = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Gold Gradient Orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-100/15 rounded-full blur-3xl animate-pulse-slower" />
        
        {/* Geometric Patterns */}
        <div className="absolute top-1/3 right-32 w-6 h-6 border-2 border-amber-300/30 rounded-lg transform rotate-45 animate-float-slow" />
        <div className="absolute bottom-1/4 left-32 w-4 h-4 border border-yellow-400/20 rounded-full animate-float-medium" />
        
        {/* Connection Line Background */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent hidden lg:block" />
      </div>

      <div className="container relative z-10 px-4">
        {/* Header Section */}
        <div className="text-center mb-20">
          <div className={`inline-flex items-center gap-3 px-6 py-3 bg-amber-500/10 backdrop-blur-sm rounded-2xl border border-amber-500/20 mb-6 transition-all duration-1000 ${
            isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
          }`}>
            <Crown className="w-5 h-5 text-amber-600" />
            <span className="text-amber-700 font-semibold text-sm tracking-wider">SIMPLE PROCESS</span>
            <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
          </div>

          <h2 className={`text-4xl md:text-6xl font-bold mb-6 transition-all duration-1000 delay-200 ${
            isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
          }`}>
            How It{" "}
            <span className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 bg-clip-text text-transparent animate-gradient-x">
              Works
            </span>
          </h2>
          
          <p className={`text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 delay-400 ${
            isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
          }`}>
            Transform your vision into reality through our streamlined four-step process. 
            From profile creation to successful funding, we guide you every step of the way.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Animated Connection Line */}
          <div className={`absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-amber-400/20 via-amber-500/40 to-amber-400/20 rounded-full hidden lg:block transition-all duration-1000 delay-600 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full animate-pulse" 
              style={{ width: isVisible ? '100%' : '0%', transition: 'width 2s ease-in-out 1s' }} 
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {steps.map((step, index) => (
              <div 
                key={index}
                className={`relative transition-all duration-700 transform ${
                  isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${300 + index * 200}ms` }}
              >
                {/* Step Card */}
                <div className="group relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:shadow-amber-500/10 border border-slate-200/50 hover:border-amber-300/30 transition-all duration-500 hover:-translate-y-2 h-full">
                  
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg transform group-hover:scale-110 transition-transform duration-300 z-20">
                    {index + 1}
                  </div>

                  {/* Icon Container */}
                  <div className="relative mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-5 transition-all duration-500 shadow-lg mx-auto`}>
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                    {/* Icon Glow */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-400/30 to-yellow-400/30 blur-xl group-hover:blur-2xl transition-all duration-500 -z-10" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center group-hover:text-amber-700 transition-colors duration-300">
                    {step.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed mb-6 text-center group-hover:text-slate-700 transition-colors duration-300">
                    {step.description}
                  </p>

                  {/* Features List */}
                  <div className="space-y-2">
                    {step.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3 text-sm text-slate-600 group-hover:text-slate-700 transition-colors duration-300">
                        <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Hover Background Effect */}
                  <div className={`absolute inset-0 rounded-3xl ${step.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`} />
                </div>

                {/* Animated Connection Arrow (Desktop only) */}
                {index < steps.length - 1 && (
                  <div className={`hidden lg:flex absolute top-24 -right-4 items-center justify-center w-8 h-8 text-amber-500 transform transition-all duration-1000 delay-${800 + index * 200} ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
                  }`}>
                    <ArrowRight className="w-6 h-6 animate-pulse" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-1200 ${
          isVisible ? 'animate-fade-in-up opacity-100' : 'opacity-0 translate-y-10'
        }`}>
          <div className="bg-gradient-to-r from-amber-500/5 to-yellow-500/5 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20 max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-slate-600 mb-6">
              Join our elite network of entrepreneurs and investors today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg"
                className="group px-8 py-6 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-white font-bold rounded-xl transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-amber-500/25"
              >
                <Link to="/auth">
                  <span className="flex items-center">
                    Begin Your Journey
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </Link>
              </Button>
              
              <Button 
                asChild 
                size="lg"
                variant="outline"
                className="px-8 py-6 bg-white/70 backdrop-blur-sm border-amber-500/30 text-amber-700 hover:bg-amber-500/10 hover:border-amber-500/50 font-semibold rounded-xl transform hover:scale-105 transition-all duration-300"
              >
                <Link to="/discover" className="flex items-center">
                  <Search className="mr-2 w-5 h-5" />
                  Explore Opportunities
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(180deg); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-float-medium {
          animation: float-slow 4s ease-in-out infinite;
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        .animate-pulse-slow {
          animation: pulse 4s ease-in-out infinite;
        }
        .animate-pulse-slower {
          animation: pulse 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default HowItWorks;