import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  BookOpen, 
  MessageSquare, 
  Video, 
  Users, 
  Clock,
  Star,
  Zap 
} from "lucide-react";

export function Services({ id }: { id?: string } = {}) {
  const services = [
    {
      icon: TrendingUp,
      title: "Premium Forex Signals",
      description: "Get 10-15 daily high-probability trading signals with entry, stop-loss, and take-profit levels.",
      features: ["95% Win Rate", "Risk-Reward 1:3+", "Live Alerts", "24/5 Support"],
      price: "₦25,000/month",
      popular: true,
    },
    {
      icon: Video,
      title: "1-on-1 Mentorship",
      description: "Personalized coaching sessions to accelerate your trading journey and address your specific challenges.",
      features: ["Weekly 1-hour Sessions", "Personal Trading Plan", "Portfolio Review", "WhatsApp Support"],
      price: "₦150,000/month",
      popular: false,
    },
    {
      icon: BookOpen,
      title: "Trading E-books",
      description: "Comprehensive guides covering everything from basics to advanced trading strategies and psychology.",
      features: ["5 Complete E-books", "Lifetime Access", "Regular Updates", "Bonus Materials"],
      price: "₦15,000",
      popular: false,
    },
    {
      icon: Users,
      title: "Elite Trading Group",
      description: "Join an exclusive community of serious traders for networking, shared insights, and group analysis.",
      features: ["Private Telegram Group", "Weekly Group Calls", "Trade Analysis", "Networking Events"],
      price: "₦40,000/month",
      popular: false,
    },
    {
      icon: MessageSquare,
      title: "WhatsApp Coaching",
      description: "Direct access to Snr Elder for quick questions, trade confirmations, and ongoing support.",
      features: ["Direct Access", "Quick Responses", "Trade Validation", "Daily Tips"],
      price: "₦20,000/month",
      popular: false,
    },
    {
      icon: Zap,
      title: "Complete Package",
      description: "Everything you need to become a successful trader - signals, mentorship, and community access.",
      features: ["All Services Included", "Priority Support", "Exclusive Content", "Best Value"],
      price: "₦200,000/month",
      popular: false,
    },
  ];

  return (
    <section className="py-24 bg-muted/30" id={id}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <Badge variant="outline" className="mb-4">Our Services</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Transform Your <span className="gradient-text">Trading Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from our comprehensive range of services designed to take you from beginner to professional trader.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-aos="fade-up" data-aos-delay="200">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className={`relative card-hover h-full ${
                  service.popular ? 'ring-2 ring-accent shadow-glow' : ''
                }`}
                data-aos="zoom-in"
                data-aos-delay={index * 100 + 300}
              >
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-accent text-accent-foreground px-4 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-2xl w-fit">
                    <service.icon className="h-8 w-8 text-accent" />
                  </div>
                  <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="space-y-4">
                    {/* Features */}
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Price */}
                    <div className="text-center pt-4 border-t">
                      <div className="text-2xl font-bold text-accent mb-4">{service.price}</div>
                      <Button 
                        variant={service.popular ? "hero" : "outline"} 
                        className="w-full"
                      >
                        Get Started
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Money Back Guarantee */}
          <div className="mt-16 text-center" data-aos="fade-up" data-aos-delay="800">
            <Card className="max-w-2xl mx-auto bg-gradient-card">
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-success/10 rounded-full">
                    <Clock className="h-8 w-8 text-success" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">30-Day Money Back Guarantee</h3>
                <p className="text-muted-foreground">
                  Not satisfied with your results? Get a full refund within 30 days, no questions asked. 
                  We're confident in our ability to help you succeed.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}