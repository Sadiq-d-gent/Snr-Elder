import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, Users, ExternalLink } from "lucide-react";

export function ContentHub({ id }: { id?: string } = {}) {
  const videos = [
    {
      title: "Forex Trading Fundamentals for Beginners",
      description: "Learn the basics of forex trading, currency pairs, and market structure in this comprehensive 45-minute tutorial.",
      duration: "45:32",
      views: "125K",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "Beginner",
    },
    {
      title: "Advanced Risk Management Strategies",
      description: "Master the art of risk management with proven techniques that protect your capital and maximize profits.",
      duration: "32:18",
      views: "89K",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "Advanced",
    },
    {
      title: "Live Trading Session - Gold Analysis",
      description: "Watch Snr Elder analyze live gold charts and execute profitable trades in real-time with detailed explanations.",
      duration: "1:15:44",
      views: "203K",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "Live Trading",
    },
    {
      title: "Psychology of Successful Trading",
      description: "Understand the mental aspects of trading and how to develop the mindset of consistently profitable traders.",
      duration: "28:55",
      views: "156K",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "Psychology",
    },
    {
      title: "Market Structure & Price Action",
      description: "Deep dive into reading market structure and using price action to make high-probability trading decisions.",
      duration: "51:22",
      views: "178K",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "Technical Analysis",
    },
    {
      title: "Building a Trading Plan That Works",
      description: "Step-by-step guide to creating a comprehensive trading plan that aligns with your goals and risk tolerance.",
      duration: "38:17",
      views: "142K",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      category: "Strategy",
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      "Beginner": "bg-green-500/10 text-green-500 border-green-500/20",
      "Advanced": "bg-red-500/10 text-red-500 border-red-500/20",
      "Live Trading": "bg-accent/10 text-accent border-accent/20",
      "Psychology": "bg-purple-500/10 text-purple-500 border-purple-500/20",
      "Technical Analysis": "bg-blue-500/10 text-blue-500 border-blue-500/20",
      "Strategy": "bg-orange-500/10 text-orange-500 border-orange-500/20",
    };
    return colors[category as keyof typeof colors] || "bg-muted/10 text-muted-foreground border-muted/20";
  };

  return (
    <section className="py-24 bg-muted/30" id={id}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <Badge variant="outline" className="mb-4">Learning Hub</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Free <span className="gradient-text">Educational Content</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Access our extensive library of trading tutorials, live sessions, and educational content 
              to accelerate your learning journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-aos="fade-up" data-aos-delay="200">
            {videos.map((video, index) => (
              <Card key={index} className="group card-hover overflow-hidden" data-aos="slide-up" data-aos-delay={index * 100 + 300}>
                <div className="relative">
                  {/* Video Thumbnail */}
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <Play className="h-16 w-16 text-white/80 group-hover:scale-110 transition-transform relative z-10" />
                    
                    {/* Duration Badge */}
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      <Clock className="h-3 w-3 inline mr-1" />
                      {video.duration}
                    </div>

                    {/* View Count */}
                    <div className="absolute bottom-2 left-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      <Users className="h-3 w-3 inline mr-1" />
                      {video.views}
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-2 left-2">
                    <Badge className={getCategoryColor(video.category)}>
                      {video.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2 leading-tight">
                    {video.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {video.description}
                  </p>
                  <Button variant="outline" className="w-full group">
                    <ExternalLink className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                    Watch on YouTube
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* YouTube Channel CTA */}
          <div className="mt-16 text-center" data-aos="zoom-in" data-aos-delay="800">
            <Card className="max-w-2xl mx-auto bg-gradient-card">
              <CardContent className="p-8">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 bg-red-500/10 rounded-full">
                    <Play className="h-8 w-8 text-red-500" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4">Subscribe for More Content</h3>
                <p className="text-muted-foreground mb-6">
                  Join 50K+ subscribers and never miss our latest trading insights, live sessions, and market analysis.
                </p>
                <Button variant="destructive" size="lg" className="bg-red-500 hover:bg-red-600">
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Subscribe to YouTube Channel
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}