import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BarChart, Users, Zap } from "lucide-react";
import profileImage from "@/assets/snr.png";

export function About({ id }: { id?: string } = {}) {
  const achievements = [
    { icon: Award, label: "Certified Trader", value: "8+ Years" },
    { icon: BarChart, label: "Win Rate", value: "95%" },
    { icon: Users, label: "Students", value: "5000+" },
    { icon: Zap, label: "Signals Daily", value: "10-15" },
  ];

  return (
    <section className="py-24 bg-background" id={id}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <Badge variant="outline" className="mb-4">About Snr Elder</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Meet Your <span className="gradient-text">Trading Mentor</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              With over 8 years of professional trading experience, Snr Elder has helped thousands of traders 
              achieve consistent profitability in the forex markets.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center" data-aos="fade-up" data-aos-delay="200">
            {/* Profile Image */}
            <div className="relative" data-aos="fade-right" data-aos-delay="300">
              <div className="relative rounded-2xl overflow-hidden shadow-large">
                <img 
                  src={profileImage} 
                  alt="Snr Elder - Professional Forex Trader" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
              
              {/* Floating Achievement Badge */}
              <div className="absolute -bottom-6 -right-6 bg-gradient-accent text-accent-foreground p-4 rounded-2xl shadow-glow animate-glow">
                <div className="text-center">
                  <div className="text-2xl font-bold">₦50M+</div>
                  <div className="text-sm">Portfolio Value</div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-8" data-aos="fade-left" data-aos-delay="400">
              <div>
                <h3 className="text-2xl font-bold mb-4">From Beginner to Pro Trader</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Snr Elder started his trading journey with just ₦50,000 and has built it into a 
                  multi-million naira portfolio. His unique approach combines technical analysis, 
                  risk management, and psychological discipline to achieve consistent results.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Known for his "Lifestyle OT" philosophy, he believes trading should enhance your 
                  life, not consume it. His students learn not just how to trade, but how to build 
                  sustainable wealth while maintaining work-life balance.
                </p>
              </div>

              {/* Achievement Grid */}
              <div className="grid grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <Card key={index} className="p-4 text-center card-hover">
                    <achievement.icon className="h-8 w-8 mx-auto mb-2 text-accent" />
                    <div className="text-2xl font-bold mb-1">{achievement.value}</div>
                    <div className="text-sm text-muted-foreground">{achievement.label}</div>
                  </Card>
                ))}
              </div>

              {/* Specializations */}
              <div>
                <h4 className="font-semibold mb-3">Trading Specializations:</h4>
                <div className="flex flex-wrap gap-2">
                  {["Forex Pairs", "Gold Trading", "Risk Management", "Technical Analysis", "Market Psychology"].map((skill) => (
                    <Badge key={skill} variant="secondary" className="px-3 py-1">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}