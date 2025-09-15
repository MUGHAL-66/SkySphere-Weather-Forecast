import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  Target, 
  Palette, 
  Globe, 
  Mail, 
  Phone, 
  MapPin, 
  Send,
  CheckCircle,
  Star,
  Users,
  Zap
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AboutContactProps {
  currentPage: 'about' | 'contact';
}

export function AboutContact({ currentPage }: AboutContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  if (currentPage === 'about') {
    return (
      <div className="min-h-screen bg-background py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Hero Banner */}
          <div className="text-center space-y-6">
            <Badge variant="secondary" className="bg-accent/20 text-accent px-4 py-2">
              About SkySphere
            </Badge>
            <h1 className="font-poppins text-4xl md:text-5xl font-bold text-foreground">
              Our Mission
            </h1>
            <p className="font-opensans text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              We believe weather information should be beautiful, accessible, and accurate. 
              SkySphere combines cutting-edge meteorological data with elegant design 
              to deliver the most sophisticated weather experience.
            </p>
          </div>

          {/* Mission Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-card shadow-warm rounded-xl hover-glow transition-all duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                  <Target className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-poppins text-xl font-semibold text-foreground">
                  Accurate Forecasts
                </h3>
                <p className="font-opensans text-muted-foreground">
                  Powered by advanced meteorological models and real-time data from thousands 
                  of weather stations worldwide for pinpoint accuracy.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card shadow-warm rounded-xl hover-glow transition-all duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                  <Palette className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-poppins text-xl font-semibold text-foreground">
                  Elegant Design
                </h3>
                <p className="font-opensans text-muted-foreground">
                  Every element is crafted with attention to detail, creating an interface 
                  that's not just functional, but a joy to use every day.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card shadow-warm rounded-xl hover-glow transition-all duration-300">
              <CardContent className="p-8 text-center space-y-4">
                <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                  <Globe className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-poppins text-xl font-semibold text-foreground">
                  Global Coverage
                </h3>
                <p className="font-opensans text-muted-foreground">
                  From major cities to remote locations, get comprehensive weather data 
                  for anywhere in the world with our extensive coverage network.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Stats Section */}
          <Card className="bg-gradient-warm shadow-warm rounded-xl overflow-hidden">
            <CardContent className="p-12">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <Users className="h-6 w-6 text-accent mr-2" />
                    <span className="font-poppins text-3xl font-bold text-foreground">
                      2M+
                    </span>
                  </div>
                  <p className="font-opensans text-muted-foreground">Active Users</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <Globe className="h-6 w-6 text-accent mr-2" />
                    <span className="font-poppins text-3xl font-bold text-foreground">
                      195
                    </span>
                  </div>
                  <p className="font-opensans text-muted-foreground">Countries Covered</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <Star className="h-6 w-6 text-accent mr-2" />
                    <span className="font-poppins text-3xl font-bold text-foreground">
                      99.9%
                    </span>
                  </div>
                  <p className="font-opensans text-muted-foreground">Accuracy Rate</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-center">
                    <Zap className="h-6 w-6 text-accent mr-2" />
                    <span className="font-poppins text-3xl font-bold text-foreground">
                      24/7
                    </span>
                  </div>
                  <p className="font-opensans text-muted-foreground">Live Updates</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Team Section */}
          <div className="text-center space-y-8">
            <h2 className="font-poppins text-3xl font-bold text-foreground">
              Built by Weather Enthusiasts
            </h2>
            <p className="font-opensans text-muted-foreground max-w-2xl mx-auto">
              Our team combines expertise in meteorology, design, and technology to create 
              the most comprehensive weather platform available.
            </p>
            
            <div className="relative rounded-2xl overflow-hidden shadow-warm max-w-4xl mx-auto">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1597678290850-98292c478916?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxlbGVnYW50JTIwd2VhdGhlciUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTc1MTMxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Our team working on weather technology"
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-6">
          <Badge variant="secondary" className="bg-accent/20 text-accent px-4 py-2">
            Get In Touch
          </Badge>
          <h1 className="font-poppins text-4xl md:text-5xl font-bold text-foreground">
            Contact Us
          </h1>
          <p className="font-opensans text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions, feedback, or need support? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-card shadow-warm rounded-xl">
              <CardHeader>
                <CardTitle className="font-poppins text-xl text-foreground">
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-accent/20 rounded-lg p-3">
                    <Mail className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-inter font-medium text-foreground">Email</p>
                    <p className="font-opensans text-muted-foreground">hello@skysphere.ui</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-accent/20 rounded-lg p-3">
                    <Phone className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-inter font-medium text-foreground">Phone</p>
                    <p className="font-opensans text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-accent/20 rounded-lg p-3">
                    <MapPin className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-inter font-medium text-foreground">Address</p>
                    <p className="font-opensans text-muted-foreground">
                      123 Weather Street<br />
                      San Francisco, CA 94105
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map Placeholder */}
            <Card className="bg-card shadow-warm rounded-xl overflow-hidden">
              <div className="h-64 bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                <div className="text-center space-y-2">
                  <MapPin className="h-12 w-12 text-accent mx-auto" />
                  <p className="font-inter text-foreground">Interactive Map</p>
                  <p className="font-opensans text-sm text-muted-foreground">
                    Find us in San Francisco
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="bg-card shadow-warm rounded-xl">
            <CardHeader>
              <CardTitle className="font-poppins text-xl text-foreground">
                Send us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle className="h-16 w-16 text-accent mx-auto" />
                  <h3 className="font-poppins text-xl font-semibold text-foreground">
                    Message Sent!
                  </h3>
                  <p className="font-opensans text-muted-foreground">
                    Thank you for reaching out. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="font-inter text-sm font-medium text-foreground">
                        Name
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        required
                        className="rounded-lg border-accent/30 focus:border-accent bg-input-background"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="font-inter text-sm font-medium text-foreground">
                        Email
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        required
                        className="rounded-lg border-accent/30 focus:border-accent bg-input-background"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-inter text-sm font-medium text-foreground">
                      Subject
                    </label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What's this about?"
                      required
                      className="rounded-lg border-accent/30 focus:border-accent bg-input-background"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="font-inter text-sm font-medium text-foreground">
                      Message
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us more about your inquiry..."
                      rows={6}
                      required
                      className="rounded-lg border-accent/30 focus:border-accent bg-input-background resize-none"
                    />
                  </div>

                  <Button 
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg shadow-warm hover-glow"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}