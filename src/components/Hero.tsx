import { Button } from "@/components/ui/button";
import { TrendingUp, Star } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `url("src/assets/snr.png width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <div className="container mx-auto px-4 py-20 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="hero-fade-in mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent mb-6">
              <Star className="h-4 w-4" />
              <span className="text-sm font-medium">Professional Forex Mentor</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="hero-fade-in delay-1 text-5xl md:text-7xl font-bold text-white mb-6">
            <span className="block">Snr Elder</span>
            <span className="gradient-text text-4xl md:text-5xl font-semibold">
              Lifestyle OT Man | Pro FX Trader
            </span>
          </h1>

          {/* Subheading */}
          <p className="hero-fade-in delay-2 text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Transform your trading journey with proven strategies and personalized mentorship. 
            Join thousands of successful traders who've unlocked financial freedom.
          </p>

          {/* Stats */}
          <div className="hero-fade-in delay-2 grid grid-cols-3 gap-8 mb-10 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">5000+</div>
              <div className="text-gray-400 text-sm">Students Trained</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">95%</div>
              <div className="text-gray-400 text-sm">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-accent mb-2">8+</div>
              <div className="text-gray-400 text-sm">Years Experience</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hero-fade-in delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="xl" className="group">
              <TrendingUp className="h-5 w-5 group-hover:scale-110 transition-transform" />
              Join the Community
            </Button>
            <Button variant="outline" size="xl" className="text-white border-white/30 hover:bg-white/10">
              Watch Free Training
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="hero-fade-in delay-3 mt-12 text-gray-400 text-sm">
            <p>Trusted by traders worldwide • Risk-free 30-day trial • No hidden fees</p>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent/10 rounded-full animate-float delay-700"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent/5 rounded-full animate-float delay-1000"></div>
    </section>
  );
}