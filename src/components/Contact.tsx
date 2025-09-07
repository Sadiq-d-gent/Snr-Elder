import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  Send, 
  Phone, 
  Mail, 
  MapPin,
  Clock,
  CheckCircle
} from "lucide-react";
import { useState } from "react";

export function Contact({ id }: { id?: string } = {}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "WhatsApp",
      details: "+234 801 234 5678",
      description: "Quick responses for urgent trading questions",
      action: "Chat on WhatsApp",
      variant: "social" as const,
    },
    {
      icon: Send,
      title: "Telegram",
      details: "@SnrElderFX",
      description: "Join our free signals and community group",
      action: "Join Telegram",
      variant: "social" as const,
    },
    {
      icon: Mail,
      title: "Email",
      details: "snrelder@gmail.com",
      description: "For business inquiries and partnerships",
      action: "Send Email",
      variant: "outline" as const,
    },
  ];

  const features = [
    "24/5 Support During Market Hours",
    "Response Within 2 Hours",
    "Free Initial Consultation",
    "Multiple Communication Channels",
  ];

  return (
    <section className="py-24 bg-muted/30" id={id}>
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16" data-aos="fade-up">
            <Badge variant="outline" className="mb-4">Get In Touch</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Start Your <span className="gradient-text">Trading Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to transform your financial future? Get in touch with Snr Elder and 
              take the first step towards consistent trading profits.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12" data-aos="fade-up" data-aos-delay="200">
            {/* Contact Information */}
            <div className="space-y-8" data-aos="slide-right" data-aos-delay="300">
              <div>
                <h3 className="text-2xl font-bold mb-4">Let's Connect</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Choose your preferred way to reach out. Whether you have questions about our services, 
                  need trading advice, or want to join our community, we're here to help.
                </p>

                {/* Features */}
                <div className="grid grid-cols-1 gap-3 mb-8">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="card-hover" data-aos="fade-up" data-aos-delay={index * 100 + 400}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-accent/10 rounded-xl">
                          <info.icon className="h-6 w-6 text-accent" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{info.title}</h4>
                          <p className="text-accent font-medium mb-1">{info.details}</p>
                          <p className="text-muted-foreground text-sm mb-3">{info.description}</p>
                          <Button variant={info.variant} size="sm">
                            {info.action}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Business Hours */}
              <Card className="bg-gradient-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-xl">
                      <Clock className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Trading Hours Support</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>Monday - Friday: 8:00 AM - 6:00 PM (WAT)</p>
                        <p>Saturday: 10:00 AM - 2:00 PM (WAT)</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="shadow-large" data-aos="slide-left" data-aos-delay="400">
              <CardHeader>
                <CardTitle className="text-2xl">Send a Message</CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      Subject *
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us more about your trading goals or questions..."
                      rows={5}
                      className="w-full resize-none"
                    />
                  </div>

                  <Button type="submit" variant="cta" size="lg" className="w-full">
                    <Send className="h-5 w-5 mr-2" />
                    Send Message
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}