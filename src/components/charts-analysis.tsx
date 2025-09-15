import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, CloudRain, Gauge, Thermometer, Wind, Eye } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  Area,
  AreaChart
} from 'recharts';

// Mock data for charts
const temperatureTrend = [
  { time: '6 AM', temp: 62, feels: 60 },
  { time: '9 AM', temp: 68, feels: 65 },
  { time: '12 PM', temp: 75, feels: 73 },
  { time: '3 PM', temp: 78, feels: 80 },
  { time: '6 PM', temp: 74, feels: 76 },
  { time: '9 PM', temp: 69, feels: 67 },
  { time: '12 AM', temp: 64, feels: 62 }
];

const rainfallData = [
  { day: 'Mon', rainfall: 0.2, probability: 20 },
  { day: 'Tue', rainfall: 0.8, probability: 60 },
  { day: 'Wed', rainfall: 1.2, probability: 80 },
  { day: 'Thu', rainfall: 0.1, probability: 10 },
  { day: 'Fri', rainfall: 0.0, probability: 5 },
  { day: 'Sat', rainfall: 0.3, probability: 25 },
  { day: 'Sun', rainfall: 0.6, probability: 45 }
];

const airQualityData = [
  { name: 'Good', value: 45, color: '#87CEEB' },
  { name: 'Moderate', value: 30, color: '#8B5E3C' },
  { name: 'Unhealthy', value: 15, color: '#D2B48C' },
  { name: 'Very Unhealthy', value: 8, color: '#CD853F' },
  { name: 'Hazardous', value: 2, color: '#A0522D' }
];

const windData = [
  { time: '6 AM', speed: 5, direction: 'NE', gust: 8 },
  { time: '9 AM', speed: 7, direction: 'E', gust: 10 },
  { time: '12 PM', speed: 12, direction: 'SE', gust: 15 },
  { time: '3 PM', speed: 15, direction: 'S', gust: 18 },
  { time: '6 PM', speed: 10, direction: 'SW', gust: 13 },
  { time: '9 PM', speed: 8, direction: 'W', gust: 11 },
  { time: '12 AM', speed: 6, direction: 'NW', gust: 9 }
];

export function ChartsAnalysis() {
  const currentAQI = 75;
  const aqiStatus = currentAQI <= 50 ? 'Good' : currentAQI <= 100 ? 'Moderate' : 'Unhealthy';
  const aqiColor = currentAQI <= 50 ? '#87CEEB' : currentAQI <= 100 ? '#8B5E3C' : '#CD853F';

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="font-poppins text-3xl md:text-4xl font-bold text-foreground">
            Weather Analysis
          </h1>
          <p className="font-opensans text-muted-foreground max-w-2xl mx-auto">
            Deep insights into weather patterns, trends, and forecasts
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-card shadow-warm rounded-xl">
            <CardContent className="p-6 text-center">
              <Thermometer className="h-8 w-8 text-accent mx-auto mb-3" />
              <p className="font-poppins text-2xl font-bold text-foreground">72°F</p>
              <p className="font-opensans text-sm text-muted-foreground">Current Temp</p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-warm rounded-xl">
            <CardContent className="p-6 text-center">
              <CloudRain className="h-8 w-8 text-accent mx-auto mb-3" />
              <p className="font-poppins text-2xl font-bold text-foreground">25%</p>
              <p className="font-opensans text-sm text-muted-foreground">Rain Chance</p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-warm rounded-xl">
            <CardContent className="p-6 text-center">
              <Wind className="h-8 w-8 text-accent mx-auto mb-3" />
              <p className="font-poppins text-2xl font-bold text-foreground">8 mph</p>
              <p className="font-opensans text-sm text-muted-foreground">Wind Speed</p>
            </CardContent>
          </Card>

          <Card className="bg-card shadow-warm rounded-xl">
            <CardContent className="p-6 text-center">
              <Eye className="h-8 w-8 text-accent mx-auto mb-3" />
              <p className="font-poppins text-2xl font-bold text-foreground">10 mi</p>
              <p className="font-opensans text-sm text-muted-foreground">Visibility</p>
            </CardContent>
          </Card>
        </div>

        {/* Temperature Trend */}
        <Card className="bg-card shadow-warm rounded-xl">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="font-poppins text-xl text-foreground flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                Temperature Trend
              </CardTitle>
              <Badge variant="secondary" className="bg-accent/20 text-accent">
                Today
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={temperatureTrend}>
                  <defs>
                    <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#87CEEB" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#87CEEB" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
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
                  <Area
                    type="monotone"
                    dataKey="temp"
                    stroke="#87CEEB"
                    strokeWidth={3}
                    fill="url(#tempGradient)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="feels" 
                    stroke="#8B5E3C" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: '#8B5E3C', strokeWidth: 2, r: 3 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Rainfall Probability */}
          <Card className="bg-card shadow-warm rounded-xl">
            <CardHeader className="pb-4">
              <CardTitle className="font-poppins text-xl text-foreground flex items-center gap-2">
                <CloudRain className="h-5 w-5 text-accent" />
                Rainfall Forecast
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={rainfallData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 94, 60, 0.1)" />
                    <XAxis 
                      dataKey="day" 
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
                    <Bar 
                      dataKey="rainfall" 
                      fill="#8B5E3C" 
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Air Quality Index */}
          <Card className="bg-card shadow-warm rounded-xl">
            <CardHeader className="pb-4">
              <CardTitle className="font-poppins text-xl text-foreground flex items-center gap-2">
                <Gauge className="h-5 w-5 text-accent" />
                Air Quality Index
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* AQI Circle */}
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <div 
                      className="w-32 h-32 rounded-full flex items-center justify-center"
                      style={{ 
                        background: `conic-gradient(${aqiColor} 0deg ${(currentAQI / 200) * 360}deg, rgba(139, 94, 60, 0.1) ${(currentAQI / 200) * 360}deg 360deg)` 
                      }}
                    >
                      <div className="w-24 h-24 bg-background rounded-full flex flex-col items-center justify-center">
                        <span className="font-poppins text-2xl font-bold text-foreground">
                          {currentAQI}
                        </span>
                        <span className="font-opensans text-xs text-muted-foreground">
                          AQI
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AQI Status */}
                <div className="text-center space-y-2">
                  <Badge 
                    className="px-4 py-1"
                    style={{ backgroundColor: aqiColor, color: '#ffffff' }}
                  >
                    {aqiStatus}
                  </Badge>
                  <p className="font-opensans text-sm text-muted-foreground">
                    Air quality is acceptable for most people
                  </p>
                </div>

                {/* AQI Legend */}
                <div className="space-y-2">
                  {airQualityData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-opensans text-sm text-foreground">
                          {item.name}
                        </span>
                      </div>
                      <span className="font-inter text-sm text-muted-foreground">
                        {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Wind Analysis */}
        <Card className="bg-card shadow-warm rounded-xl">
          <CardHeader className="pb-4">
            <CardTitle className="font-poppins text-xl text-foreground flex items-center gap-2">
              <Wind className="h-5 w-5 text-accent" />
              Wind Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={windData}>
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
                    dataKey="speed" 
                    stroke="#87CEEB" 
                    strokeWidth={3}
                    dot={{ fill: '#87CEEB', strokeWidth: 2, r: 4 }}
                    name="Wind Speed"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="gust" 
                    stroke="#8B5E3C" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: '#8B5E3C', strokeWidth: 2, r: 3 }}
                    name="Wind Gust"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}