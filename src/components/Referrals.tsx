import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ExternalLink, 
  Smartphone, 
  Globe, 
  TrendingUp, 
  Shield,
  Star,
  Gift
} from "lucide-react";

export function Referrals() {
  const platforms = [
    {
      name: "XM Trading",
      description: "Trade forex, indices, and commodities with tight spreads and reliable execution.",
      features: ["$30 No Deposit Bonus", "1:888 Leverage", "Regulated Broker", "24/7 Support"],
      commission: "Up to $7 per lot",
      rating: 4.8,
      logo: "XM",
      popular: true,
    },
    {
      name: "Exness",
      description: "Professional trading with unlimited leverage and instant withdrawals.",
      features: ["Unlimited Leverage", "Instant Withdrawals", "Multi-Asset Platform", "Low Spreads"],
      commission: "Up to $5 per lot",
      rating: 4.7,
      logo: "EX",
      popular: false,
    },
    {
      name: "IC Markets",
      description: "Raw spread pricing with deep liquidity and fast execution speeds.",
      features: ["Raw Spreads from 0.0", "MetaTrader 4 & 5", "cTrader Platform", "Fast Execution"],
      commission: "Up to $6 per lot",
      rating: 4.6,
      logo: "IC",
      popular: false,
    },
    {
      name: "FTMO",
      description: "Proprietary trading firm offering funded trading accounts up to $400,000.",
      features: ["Up to $400K Funding", "Profit Split 80%", "No Time Limit", "Free Retries"],
      commission: "20% Revenue Share",
      rating: 4.5,
      logo: "FT",
      popular: false,
    },
  ];

  const benefits = [
    {
      icon: Gift,
      title: "Exclusive Bonuses",
      description: "Get special welcome bonuses and promotions only available through our referrals."
    },
    {
      icon: Shield,
      title: "Verified Brokers",
      description: "All recommended brokers are thoroughly vetted and regulated by top-tier authorities."
    },
    {
      icon: TrendingUp,
      title: "Better Conditions",
      description: "Access preferential trading conditions including reduced spreads and commissions."
    },
  ];

  return (
    <section className="py-24 bg-background" id="brokers">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <Badge variant="outline" className="mb-4">Trading Platforms</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Recommended <span className="gradient-text">Forex Brokers</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Start trading with our trusted broker partners and get exclusive bonuses, 
              better conditions, and dedicated support.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-8 mb-16" data-aos="fade-up" data-aos-delay="200">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center card-hover" data-aos="zoom-in" data-aos-delay={index * 150 + 300}>
                <CardContent className="pt-6">
                  <div className="mx-auto mb-4 p-3 bg-accent/10 rounded-2xl w-fit">
                    <benefit.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Broker Platforms */}
          <div className="grid md:grid-cols-2 gap-8" data-aos="fade-up" data-aos-delay="500">
            {platforms.map((platform, index) => (
              <Card 
                key={index} 
                className={`relative card-hover ${
                  platform.popular ? 'ring-2 ring-accent shadow-glow' : ''
                }`}
                data-aos="slide-up"
                data-aos-delay={index * 200 + 600}
              >
                {platform.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-accent text-accent-foreground px-4 py-1">
                      <Star className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-accent rounded-xl flex items-center justify-center text-accent-foreground font-bold text-lg">
                        {platform.logo}
                      </div>
                      <div>
                        <CardTitle className="text-xl">{platform.name}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-4 w-4 ${
                                  i < Math.floor(platform.rating) ? 'text-accent fill-current' : 'text-muted'
                                }`} 
                              />
                            ))}
                          </div>
                          <span className="text-sm text-muted-foreground">{platform.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {platform.description}
                  </p>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="space-y-4">
                    {/* Features */}
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Key Features:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {platform.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center text-sm">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2 flex-shrink-0"></div>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Commission */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <div className="text-sm text-muted-foreground">Commission</div>
                        <div className="font-semibold text-accent">{platform.commission}</div>
                      </div>
                      <Button 
                        variant={platform.popular ? "hero" : "platform"} 
                        className="gap-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Sign Up Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="mt-16 text-center">
            <Card className="max-w-3xl mx-auto bg-muted/50">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong>Risk Warning:</strong> CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. 
                  You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. 
                  All trading involves risk and past performance is not a guarantee of future results.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}