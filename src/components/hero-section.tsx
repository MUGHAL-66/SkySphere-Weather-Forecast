import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Zap, 
  Shield, 
  Globe, 
  Smartphone, 
  BarChart3, 
  Clock, 
  Star,
  ArrowRight,
  Play,
  CheckCircle,
  TrendingUp,
  Users,
  Award
} from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (page: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [currentWeather, setCurrentWeather] = useState('⛅ 72°F');
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    { icon: Zap, title: 'Real-time Updates', desc: 'Live weather data' },
    { icon: Shield, title: 'Accurate Forecasts', desc: '99.9% precision' },
    { icon: Globe, title: 'Global Coverage', desc: 'Worldwide data' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-warm min-h-[700px] flex items-center relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-accent rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <Badge variant="secondary" className="bg-accent/20 text-accent px-4 py-2 rounded-full">
                  <Star className="h-3 w-3 mr-1" />
                  Trusted by 2M+ users worldwide
                </Badge>
                
                <h1 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  Your Weather,
                  <span className="text-primary"> Your Way.</span>
                </h1>
                
                <p className="font-opensans text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                  Experience weather forecasting reimagined with elegant design, 
                  precision accuracy, and intelligent insights that adapt to your lifestyle.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => onNavigate('dashboard')}
                  className="font-inter bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-xl shadow-warm hover-glow group"
                >
                  Get Started Free
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="font-inter border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8 py-3 rounded-xl group"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Watch Demo
                </Button>
              </div>

              {/* Live Features Carousel */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className={`text-center p-4 rounded-xl transition-all duration-500 ${
                      activeFeature === index 
                        ? 'bg-accent/10 scale-105' 
                        : 'hover:bg-secondary/20'
                    }`}
                  >
                    <feature.icon className={`h-6 w-6 mx-auto mb-2 ${
                      activeFeature === index ? 'text-accent' : 'text-primary'
                    }`} />
                    <div className="font-inter text-lg font-semibold text-foreground">
                      {feature.title}
                    </div>
                    <div className="font-opensans text-sm text-muted-foreground">
                      {feature.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weather Showcase */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-warm hover-glow">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1653022056328-913942485324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWF0aGVyJTIwc21hcnRwaG9uZSUyMGFwcCUyMG1vZGVybnxlbnwxfHx8fDE3NTc1MTQyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Modern weather app on smartphone"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-accent/30"></div>
                
                {/* Floating Weather Card */}
                <div className="absolute top-6 right-6">
                  <Card className="bg-card/90 backdrop-blur-sm border-0 shadow-warm">
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl mb-1">{currentWeather}</div>
                        <div className="text-xs text-muted-foreground">San Francisco</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Additional floating elements */}
                <div className="absolute bottom-6 left-6">
                  <Card className="bg-card/90 backdrop-blur-sm border-0 shadow-warm">
                    <CardContent className="p-3">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-accent" />
                        <span className="text-sm">Live Updates</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with Background */}
      <section className="py-20 bg-background relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-5">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZGFzaGJvYXJkJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc1NzQyODYzNXww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Technology dashboard background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="bg-primary/20 text-primary px-4 py-2">
              Why Choose SkySphere
            </Badge>
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-foreground">
              Weather Intelligence Redefined
            </h2>
            <p className="font-opensans text-muted-foreground max-w-2xl mx-auto">
              Advanced meteorological technology meets intuitive design for the ultimate weather experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BarChart3,
                title: 'AI-Powered Insights',
                description: 'Machine learning algorithms analyze patterns to provide personalized weather insights and recommendations.',
                color: 'accent'
              },
              {
                icon: Smartphone,
                title: 'Cross-Platform Sync',
                description: 'Seamlessly access your weather data across all devices with real-time synchronization.',
                color: 'primary'
              },
              {
                icon: Clock,
                title: 'Hyper-Local Forecasts',
                description: 'Precise forecasts down to your exact location with minute-by-minute precipitation updates.',
                color: 'accent'
              },
              {
                icon: Shield,
                title: 'Severe Weather Alerts',
                description: 'Advanced warning system keeps you safe with real-time notifications for extreme weather.',
                color: 'primary'
              },
              {
                icon: TrendingUp,
                title: 'Climate Analytics',
                description: 'Track long-term weather patterns and climate trends with comprehensive historical data.',
                color: 'accent'
              },
              {
                icon: Globe,
                title: 'Global Coverage',
                description: 'Access accurate weather data for any location worldwide with our extensive sensor network.',
                color: 'primary'
              }
            ].map((feature, index) => (
              <Card 
                key={index} 
                className="bg-card shadow-warm rounded-xl hover-glow transition-all duration-300 hover:scale-105 border-0"
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div className={`${feature.color === 'accent' ? 'bg-accent/20' : 'bg-primary/20'} rounded-full w-16 h-16 flex items-center justify-center mx-auto`}>
                    <feature.icon className={`h-8 w-8 ${feature.color === 'accent' ? 'text-accent' : 'text-primary'}`} />
                  </div>
                  <h3 className="font-poppins text-xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="font-opensans text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Showcase Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Weather Station Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-warm">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1571733949554-f9c9c0bbdab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRlb3JvbG9naXN0JTIwd2VhdGhlciUyMHN0YXRpb258ZW58MXx8fHwxNzU3NTE0MjYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional weather monitoring station"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <Badge className="bg-accent/90 text-accent-foreground mb-2">
                  Professional Grade
                </Badge>
                <h3 className="font-poppins text-xl font-semibold">
                  Scientific Accuracy
                </h3>
                <p className="font-opensans text-sm opacity-90">
                  Data you can trust from meteorological experts
                </p>
              </div>
            </div>

            {/* Beautiful Landscape */}
            <div className="relative rounded-2xl overflow-hidden shadow-warm">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1608680700170-e01f33f68d7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBzdW5ueSUyMHdlYXRoZXIlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU3NTE0MjYyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Beautiful sunny landscape with perfect weather"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <Badge className="bg-primary/90 text-primary-foreground mb-2">
                  Perfect Days
                </Badge>
                <h3 className="font-poppins text-xl font-semibold">
                  Plan with Confidence
                </h3>
                <p className="font-opensans text-sm opacity-90">
                  Never miss a perfect day for outdoor activities
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-warm relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1646180569870-fa21da251597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9ybSUyMGNsb3VkcyUyMGRyYW1hdGljJTIwc2t5fGVufDF8fHx8MTc1NzQ1NzgyMnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Dramatic sky background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trusted Worldwide
            </h2>
            <p className="font-opensans text-muted-foreground max-w-2xl mx-auto">
              Join millions who rely on SkySphere for accurate weather forecasting
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, number: '2M+', label: 'Active Users' },
              { icon: Globe, number: '195', label: 'Countries' },
              { icon: CheckCircle, number: '99.9%', label: 'Accuracy' },
              { icon: Award, number: '50+', label: 'Awards Won' }
            ].map((stat, index) => (
              <div key={index} className="space-y-4">
                <div className="bg-background/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <div className="font-poppins text-3xl md:text-4xl font-bold text-foreground">
                    {stat.number}
                  </div>
                  <div className="font-opensans text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Features Showcase */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="bg-accent/20 text-accent px-4 py-2 mb-4">
              See It In Action
            </Badge>
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-foreground mb-4">
              Beautiful Weather Visualization
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Real-time Alerts */}
            <Card className="bg-card shadow-warm rounded-xl overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1646180569870-fa21da251597?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9ybSUyMGNsb3VkcyUyMGRyYW1hdGljJTIwc2t5fGVufDF8fHx8MTc1NzQ1NzgyMnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Storm alert visualization"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-destructive/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-destructive text-destructive-foreground">
                    ⚠️ Storm Alert
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-poppins text-lg font-semibold mb-2">Real-time Alerts</h3>
                <p className="font-opensans text-muted-foreground text-sm">
                  Instant notifications for severe weather conditions to keep you safe
                </p>
              </CardContent>
            </Card>

            {/* Beautiful Interface */}
            <Card className="bg-card shadow-warm rounded-xl overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1653022056328-913942485324?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWF0aGVyJTIwc21hcnRwaG9uZSUyMGFwcCUyMG1vZGVybnxlbnwxfHx8fDE3NTc1MTQyNjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Modern app interface"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    📱 Mobile First
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-poppins text-lg font-semibold mb-2">Elegant Design</h3>
                <p className="font-opensans text-muted-foreground text-sm">
                  Beautiful, intuitive interface designed for daily use and quick insights
                </p>
              </CardContent>
            </Card>

            {/* Professional Data */}
            <Card className="bg-card shadow-warm rounded-xl overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1571733949554-f9c9c0bbdab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRlb3JvbG9naXN0JTIwd2VhdGhlciUyMHN0YXRpb258ZW58MXx8fHwxNzU3NTE0MjYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Professional weather data"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/60 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-accent text-accent-foreground">
                    📊 Pro Data
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="font-poppins text-lg font-semibold mb-2">Expert Analysis</h3>
                <p className="font-opensans text-muted-foreground text-sm">
                  Professional-grade meteorological data and advanced weather modeling
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        {/* Background with sunny landscape */}
        <div className="absolute inset-0 opacity-5">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1608680700170-e01f33f68d7e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBzdW5ueSUyMHdlYXRoZXIlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU3NTE0MjYyfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Beautiful sunny background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="space-y-4">
            <h2 className="font-poppins text-3xl md:text-4xl font-bold text-foreground">
              Ready to Experience Premium Weather?
            </h2>
            <p className="font-opensans text-lg text-muted-foreground max-w-2xl mx-auto">
              Join millions of users who trust SkySphere for accurate, beautiful weather forecasts every day.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => onNavigate('signup')}
              className="font-inter bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl shadow-warm hover-glow group"
            >
              Start Free Today
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => onNavigate('dashboard')}
              className="font-inter border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground px-8 py-4 rounded-xl"
            >
              Try Demo
            </Button>
          </div>

          <p className="font-opensans text-sm text-muted-foreground">
            No credit card required • Free forever plan available
          </p>
        </div>
      </section>
    </div>
  );
}