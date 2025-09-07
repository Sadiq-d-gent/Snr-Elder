import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

export function Testimonials({ id }: { id?: string } = {}) {
  const testimonials = [
    {
      name: "Adebayo Johnson",
      role: "Full-time Trader",
      location: "Lagos, Nigeria",
      content: "Snr Elder transformed my trading completely. I went from losing money consistently to making ₦500,000+ monthly. His signals are incredibly accurate and his mentorship is invaluable.",
      rating: 5,
      profit: "+₦2.5M in 6 months",
      initials: "AJ",
    },
    {
      name: "Sarah Okafor",
      role: "Part-time Trader",
      location: "Abuja, Nigeria",
      content: "As a working mother, I needed a trading strategy that fit my schedule. Snr Elder's approach is perfect - I trade for just 2 hours daily and consistently make profits. Highly recommended!",
      rating: 5,
      profit: "+₦800K in 4 months",
      initials: "SO",
    },
    {
      name: "Michael Emeka",
      role: "Business Owner",
      location: "Port Harcourt, Nigeria",
      content: "I've tried many trading courses before, but none compare to Snr Elder's mentorship. His risk management strategies saved me from major losses and his signals are consistently profitable.",
      rating: 5,
      profit: "+₦1.2M in 3 months",
      initials: "ME",
    },
  ];

  return (
    <section className="py-24 bg-background" id={id}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <Badge variant="outline" className="mb-4">Success Stories</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What Our <span className="gradient-text">Students Say</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join thousands of successful traders who have transformed their financial futures with our proven strategies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-aos="fade-up" data-aos-delay="200">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="testimonial-card h-full" data-aos="flip-up" data-aos-delay={index * 150 + 300}>
                <CardContent className="p-6">
                  {/* Rating Stars */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-accent fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Content */}
                  <blockquote className="text-muted-foreground leading-relaxed mb-6">
                    "{testimonial.content}"
                  </blockquote>

                  {/* Profit Badge */}
                  <div className="mb-4">
                    <Badge className="bg-success/10 text-success border-success/20">
                      {testimonial.profit}
                    </Badge>
                  </div>

                  {/* Author Info */}
                  <div className="flex items-center">
                    <Avatar className="h-12 w-12 mr-4">
                      <AvatarFallback className="bg-accent/10 text-accent font-semibold">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Overall Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center" data-aos="fade-up" data-aos-delay="600">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">4.9/5</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">5000+</div>
              <div className="text-muted-foreground">Happy Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">95%</div>
              <div className="text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}