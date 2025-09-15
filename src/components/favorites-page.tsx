import { useState } from 'react';
import { Plus, Heart, MapPin, Thermometer, X } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Badge } from './ui/badge';

// Mock favorite cities data
const initialFavorites = [
  {
    id: 1,
    city: 'San Francisco',
    country: 'USA',
    temperature: 72,
    condition: 'Partly Cloudy',
    icon: '⛅',
    humidity: 65,
    windSpeed: 8
  },
  {
    id: 2,
    city: 'Tokyo',
    country: 'Japan',
    temperature: 68,
    condition: 'Sunny',
    icon: '☀️',
    humidity: 55,
    windSpeed: 5
  },
  {
    id: 3,
    city: 'London',
    country: 'UK',
    temperature: 64,
    condition: 'Cloudy',
    icon: '☁️',
    humidity: 78,
    windSpeed: 12
  },
  {
    id: 4,
    city: 'Sydney',
    country: 'Australia',
    temperature: 75,
    condition: 'Sunny',
    icon: '☀️',
    humidity: 60,
    windSpeed: 7
  },
  {
    id: 5,
    city: 'Paris',
    country: 'France',
    temperature: 69,
    condition: 'Light Rain',
    icon: '🌦️',
    humidity: 82,
    windSpeed: 6
  },
  {
    id: 6,
    city: 'New York',
    country: 'USA',
    temperature: 71,
    condition: 'Partly Cloudy',
    icon: '⛅',
    humidity: 68,
    windSpeed: 9
  }
];

export function FavoritesPage() {
  const [favorites, setFavorites] = useState(initialFavorites);
  const [newCity, setNewCity] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const removeFavorite = (id: number) => {
    setFavorites(favorites.filter(city => city.id !== id));
  };

  const addFavorite = () => {
    if (newCity.trim()) {
      const newFavorite = {
        id: Date.now(),
        city: newCity.trim(),
        country: 'Unknown',
        temperature: Math.floor(Math.random() * 30) + 50,
        condition: 'Sunny',
        icon: '☀️',
        humidity: Math.floor(Math.random() * 40) + 40,
        windSpeed: Math.floor(Math.random() * 15) + 5
      };
      setFavorites([...favorites, newFavorite]);
      setNewCity('');
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-foreground">
            Favorite Cities
          </h1>
          <p className="font-opensans text-muted-foreground max-w-2xl mx-auto">
            Keep track of weather in your favorite locations around the world
          </p>
        </div>

        {/* Add City Button */}
        <div className="flex justify-center">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-xl shadow-warm hover-glow">
                <Plus className="h-4 w-4 mr-2" />
                Add City
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border rounded-xl">
              <DialogHeader>
                <DialogTitle className="font-poppins text-xl text-foreground">
                  Add New City
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <Input
                  placeholder="Enter city name..."
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="rounded-lg border-accent/30 focus:border-accent bg-input-background"
                  onKeyPress={(e) => e.key === 'Enter' && addFavorite()}
                />
                <div className="flex gap-3">
                  <Button 
                    onClick={addFavorite}
                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Add City
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsDialogOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Favorites Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((city) => (
            <Card 
              key={city.id} 
              className="bg-card shadow-warm rounded-xl overflow-hidden hover-glow cursor-pointer transition-all duration-300 hover:scale-105"
            >
              <CardContent className="p-6 relative">
                {/* Remove Button */}
                <button
                  onClick={() => removeFavorite(city.id)}
                  className="absolute top-3 right-3 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* City Header */}
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-accent" />
                    <div>
                      <h3 className="font-poppins font-semibold text-foreground">
                        {city.city}
                      </h3>
                      <p className="font-opensans text-sm text-muted-foreground">
                        {city.country}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Weather Info */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{city.icon}</span>
                      <div>
                        <p className="font-poppins text-2xl font-bold text-foreground">
                          {city.temperature}°
                        </p>
                        <p className="font-inter text-sm text-muted-foreground">
                          {city.condition}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Additional Details */}
                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border/50">
                    <div className="space-y-1">
                      <p className="font-opensans text-xs text-muted-foreground">Humidity</p>
                      <p className="font-inter text-sm font-medium text-foreground">
                        {city.humidity}%
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-opensans text-xs text-muted-foreground">Wind</p>
                      <p className="font-inter text-sm font-medium text-foreground">
                        {city.windSpeed} mph
                      </p>
                    </div>
                  </div>
                </div>

                {/* Favorite Badge */}
                <div className="absolute bottom-3 right-3">
                  <Badge variant="secondary" className="bg-accent/20 text-accent border-0">
                    <Heart className="h-3 w-3 mr-1 fill-current" />
                    Favorite
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {favorites.length === 0 && (
          <div className="text-center py-12">
            <div className="space-y-4">
              <div className="text-6xl text-muted-foreground/50">🌍</div>
              <h3 className="font-poppins text-xl font-semibold text-foreground">
                No favorite cities yet
              </h3>
              <p className="font-opensans text-muted-foreground max-w-md mx-auto">
                Add your favorite cities to keep track of their weather conditions at a glance.
              </p>
            </div>
          </div>
        )}

        {/* Stats */}
        {favorites.length > 0 && (
          <Card className="bg-card shadow-warm rounded-xl">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <p className="font-poppins text-2xl font-bold text-primary">
                    {favorites.length}
                  </p>
                  <p className="font-opensans text-sm text-muted-foreground">
                    Favorite Cities
                  </p>
                </div>
                <div>
                  <p className="font-poppins text-2xl font-bold text-primary">
                    {Math.round(favorites.reduce((acc, city) => acc + city.temperature, 0) / favorites.length)}°
                  </p>
                  <p className="font-opensans text-sm text-muted-foreground">
                    Average Temperature
                  </p>
                </div>
                <div>
                  <p className="font-poppins text-2xl font-bold text-primary">
                    {favorites.filter(city => city.condition.includes('Sunny')).length}
                  </p>
                  <p className="font-opensans text-sm text-muted-foreground">
                    Sunny Cities
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}