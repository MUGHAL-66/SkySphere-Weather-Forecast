import { useState } from 'react';
import { Search, MapPin, Thermometer, Droplets, Wind, Sunrise, Sunset, Eye, Gauge } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// Mock weather data
const currentWeather = {
  city: 'San Francisco',
  temperature: 72,
  condition: 'Partly Cloudy',
  feelsLike: 75,
  humidity: 65,
  windSpeed: 8,
  visibility: 10,
  uvIndex: 6,
  sunrise: '6:42 AM',
  sunset: '7:28 PM'
};

const hourlyData = [
  { time: '12 PM', temp: 72, condition: 'sunny' },
  { time: '1 PM', temp: 74, condition: 'sunny' },
  { time: '2 PM', temp: 76, condition: 'partly-cloudy' },
  { time: '3 PM', temp: 75, condition: 'partly-cloudy' },
  { time: '4 PM', temp: 73, condition: 'cloudy' },
  { time: '5 PM', temp: 71, condition: 'cloudy' },
  { time: '6 PM', temp: 69, condition: 'cloudy' },
  { time: '7 PM', temp: 67, condition: 'cloudy' }
];

const weeklyData = [
  { day: 'Today', high: 76, low: 62, condition: 'Partly Cloudy', icon: '⛅' },
  { day: 'Tomorrow', high: 78, low: 64, condition: 'Sunny', icon: '☀️' },
  { day: 'Wednesday', high: 74, low: 60, condition: 'Cloudy', icon: '☁️' },
  { day: 'Thursday', high: 72, low: 58, condition: 'Light Rain', icon: '🌦️' },
  { day: 'Friday', high: 75, low: 61, condition: 'Partly Cloudy', icon: '⛅' },
  { day: 'Saturday', high: 79, low: 65, condition: 'Sunny', icon: '☀️' },
  { day: 'Sunday', high: 77, low: 63, condition: 'Sunny', icon: '☀️' }
];

export function WeatherDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDay, setSelectedDay] = useState(0);

  const handleSearch = () => {
    // Mock search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-foreground">
            Weather Dashboard
          </h1>
          <p className="font-opensans text-muted-foreground max-w-2xl mx-auto">
            Get detailed weather insights with our comprehensive forecast system
          </p>
        </div>

        {/* Search Bar */}
        <Card className="bg-card shadow-warm rounded-xl">
          <CardContent className="p-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search for a city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 rounded-lg border-accent/30 focus:border-accent bg-input-background"
                />
              </div>
              <Button 
                onClick={handleSearch}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 rounded-lg"
              >
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Current Weather */}
        <Card className="bg-card shadow-warm rounded-xl overflow-hidden">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Main Weather Info */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="font-inter">{currentWeather.city}</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-4">
                    <span className="font-poppins text-5xl font-bold text-foreground">
                      {currentWeather.temperature}°
                    </span>
                    <div className="text-4xl">⛅</div>
                  </div>
                  <p className="font-inter text-lg text-muted-foreground">
                    {currentWeather.condition}
                  </p>
                  <p className="font-opensans text-sm text-muted-foreground">
                    Feels like {currentWeather.feelsLike}°
                  </p>
                </div>
              </div>

              {/* Weather Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-background/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2 text-accent">
                    <Droplets className="h-4 w-4" />
                    <span className="font-inter text-sm">Humidity</span>
                  </div>
                  <p className="font-poppins text-xl font-semibold text-foreground">
                    {currentWeather.humidity}%
                  </p>
                </div>

                <div className="bg-background/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2 text-accent">
                    <Wind className="h-4 w-4" />
                    <span className="font-inter text-sm">Wind Speed</span>
                  </div>
                  <p className="font-poppins text-xl font-semibold text-foreground">
                    {currentWeather.windSpeed} mph
                  </p>
                </div>

                <div className="bg-background/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2 text-accent">
                    <Sunrise className="h-4 w-4" />
                    <span className="font-inter text-sm">Sunrise</span>
                  </div>
                  <p className="font-poppins text-lg font-semibold text-foreground">
                    {currentWeather.sunrise}
                  </p>
                </div>

                <div className="bg-background/50 rounded-lg p-4 space-y-2">
                  <div className="flex items-center gap-2 text-accent">
                    <Sunset className="h-4 w-4" />
                    <span className="font-inter text-sm">Sunset</span>
                  </div>
                  <p className="font-poppins text-lg font-semibold text-foreground">
                    {currentWeather.sunset}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Hourly Forecast */}
        <Card className="bg-card shadow-warm rounded-xl">
          <CardHeader>
            <CardTitle className="font-poppins text-xl text-foreground">
              24-Hour Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 94, 60, 0.1)" />
                  <XAxis 
                    dataKey="time" 
                    tick={{ fill: '#2C2C2C', fontSize: 12 }}
                    axisLine={{ stroke: 'rgba(139, 94, 60, 0.2)' }}
                  />
                  <YAxis 
                    tick={{ fill: '#2C2C2C', fontSize: 12 }}
                    axisLine={{ stroke: 'rgba(139, 94, 60, 0.2)' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#D2B48C', 
                      border: 'none', 
                      borderRadius: '8px',
                      color: '#2C2C2C'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="temp" 
                    stroke="#87CEEB" 
                    strokeWidth={3}
                    dot={{ fill: '#87CEEB', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* 7-Day Forecast */}
        <Card className="bg-card shadow-warm rounded-xl">
          <CardHeader>
            <CardTitle className="font-poppins text-xl text-foreground">
              7-Day Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {weeklyData.map((day, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedDay(index)}
                  className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-colors ${
                    selectedDay === index 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-background/50 hover:bg-secondary'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{day.icon}</span>
                    <div>
                      <p className="font-inter font-medium">{day.day}</p>
                      <p className={`font-opensans text-sm ${
                        selectedDay === index ? 'text-primary-foreground/80' : 'text-muted-foreground'
                      }`}>
                        {day.condition}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="font-poppins font-semibold">{day.high}°</span>
                      <span className={`ml-2 ${
                        selectedDay === index ? 'text-primary-foreground/60' : 'text-muted-foreground'
                      }`}>
                        {day.low}°
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}