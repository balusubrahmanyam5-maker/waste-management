
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import { AlertCircle, MapPin } from 'lucide-react';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';

const geoData = {
  states: [
    { name: 'Maharashtra', districts: [
      { name: 'Mumbai', cities: [
        { name: 'Mumbai', areas: ['South Mumbai', 'Western Suburbs', 'Central Suburbs'], coords: { lat: 19.0760, lng: 72.8777 } }
      ]},
      { name: 'Pune', cities: [
        { name: 'Pune', areas: ['Koregaon Park', 'Hinjewadi', 'Kothrud'], coords: { lat: 18.5204, lng: 73.8567 } }
      ]}
    ]},
    { name: 'Karnataka', districts: [
      { name: 'Bengaluru Urban', cities: [
        { name: 'Bengaluru', areas: ['Koramangala', 'Indiranagar', 'Whitefield'], coords: { lat: 12.9716, lng: 77.5946 } }
      ]},
      { name: 'Mysuru', cities: [
        { name: 'Mysuru', areas: ['Yadavagiri', 'VV Mohalla'], coords: { lat: 12.2958, lng: 76.6394 } }
      ]}
    ]},
    { name: 'Delhi', districts: [
      { name: 'New Delhi', cities: [
        { name: 'New Delhi', areas: ['Connaught Place', 'Lutyens\' Delhi'], coords: { lat: 28.6139, lng: 77.2090 } }
      ]},
      { name: 'South Delhi', cities: [
        { name: 'New Delhi', areas: ['Hauz Khas', 'Saket'], coords: { lat: 28.6139, lng: 77.2090 } }
      ]}
    ]},
    { name: 'Tamil Nadu', districts: [
        { name: 'Chennai', cities: [
            { name: 'Chennai', areas: ['T. Nagar', 'Adyar', 'Velachery', 'Ramapuram'], coords: { lat: 13.0827, lng: 80.2707 } }
        ]},
        { name: 'Coimbatore', cities: [
            { name: 'Coimbatore', areas: ['Gandhipuram', 'RS Puram'], coords: { lat: 11.0168, lng: 76.9558 } }
        ]},
        { name: 'Madurai', cities: [
            { name: 'Madurai', areas: ['Anna Nagar', 'Simmakkal'], coords: { lat: 9.9252, lng: 78.1198 } }
        ]},
        { name: 'Tiruchirappalli', cities: [
            { name: 'Tiruchirappalli', areas: ['Srirangam', 'Cantonment'], coords: { lat: 10.7905, lng: 78.7047 } }
        ]},
        { name: 'Salem', cities: [
            { name: 'Salem', areas: ['Hasthampatti', 'Shevapet'], coords: { lat: 11.6643, lng: 78.1460 } }
        ]}
    ]},
    { name: 'Andhra Pradesh', districts: [
        { name: 'Visakhapatnam', cities: [
            { name: 'Visakhapatnam', areas: ['Gajuwaka', 'MVP Colony', 'Seethammadhara'], coords: { lat: 17.6868, lng: 83.2185 } }
        ]},
        { name: 'Krishna', cities: [
            { name: 'Vijayawada', areas: ['Bhavanipuram', 'Gollapudi', 'Gunadala'], coords: { lat: 16.5062, lng: 80.6480 } }
        ]}
    ]},
  ]
};

const areaCoords: { [key: string]: { lat: number; lng: number } } = {
    'Ramapuram': { lat: 13.0335, lng: 80.1730 },
    // Add other specific area coordinates here
};

export default function MapViewPage() {
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  
  const [districts, setDistricts] = useState<{name: string}[]>([]);
  const [cities, setCities] = useState<{name: string, areas: string[]}[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [mapVisible, setMapVisible] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [zoom, setZoom] = useState(5);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const handleStateChange = (stateName: string) => {
    const state = geoData.states.find(s => s.name === stateName);
    setSelectedState(stateName);
    setSelectedDistrict(null);
    setSelectedCity(null);
    setSelectedArea(null);
    setDistricts(state?.districts || []);
    setCities([]);
    setAreas([]);
    setMapVisible(false);
  };
  
  const handleDistrictChange = (districtName: string) => {
    const state = geoData.states.find(s => s.name === selectedState);
    const district = state?.districts.find(d => d.name === districtName);
    setSelectedDistrict(districtName);
    setSelectedCity(null);
    setSelectedArea(null);
    setCities(district?.cities || []);
    setAreas([]);
    setMapVisible(false);
  };
  
  const handleCityChange = (cityName: string) => {
    const state = geoData.states.find(s => s.name === selectedState);
    const district = state?.districts.find(d => d.name === selectedDistrict);
    const city = district?.cities.find(c => c.name === cityName);
    setSelectedCity(cityName);
    setSelectedArea(null);
    setAreas(city?.areas || []);
    if (city?.coords) {
        setMapCenter(city.coords);
        setZoom(12);
    }
    setMapVisible(false);
  };

  const handleAreaChange = (areaName: string) => {
    setSelectedArea(areaName);
     if (areaCoords[areaName]) {
      setMapCenter(areaCoords[areaName]);
      setZoom(14); // Slightly more zoomed in for a specific area
    }
    setMapVisible(false);
  };
  
  const handleShowMap = () => {
    if (selectedArea) {
        if (areaCoords[selectedArea]) {
            setMapCenter(areaCoords[selectedArea]);
            setZoom(16);
        }
        setMapVisible(true);
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Geographic Waste Analysis</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>Location Selector</CardTitle>
          <CardDescription>Select a location to view waste data on the map.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Select onValueChange={handleStateChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                {geoData.states.map(state => (
                  <SelectItem key={state.name} value={state.name}>{state.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select onValueChange={handleDistrictChange} disabled={!selectedState}>
              <SelectTrigger>
                <SelectValue placeholder="Select District" />
              </SelectTrigger>
              <SelectContent>
                 {districts.map(district => (
                  <SelectItem key={district.name} value={district.name}>{district.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select onValueChange={handleCityChange} disabled={!selectedDistrict}>
              <SelectTrigger>
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                {cities.map(city => (
                  <SelectItem key={city.name} value={city.name}>{city.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select onValueChange={handleAreaChange} disabled={!selectedCity}>
              <SelectTrigger>
                <SelectValue placeholder="Select Area" />
              </SelectTrigger>
              <SelectContent>
                {areas.map(area => (
                  <SelectItem key={area} value={area}>{area}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleShowMap} disabled={!selectedArea}>
            <MapPin className="mr-2 h-4 w-4" /> Show Map
          </Button>
        </CardContent>
      </Card>
      
      {mapVisible && selectedArea && (
         <Card>
           <CardHeader>
             <CardTitle>Map for {selectedArea}</CardTitle>
             <CardDescription>Waste hotspot visualization for the selected area.</CardDescription>
           </CardHeader>
           <CardContent>
             {!apiKey ? (
               <Alert variant="destructive">
                 <AlertCircle className="h-4 w-4" />
                 <AlertTitle>Google Maps API Key is Missing</AlertTitle>
                 <AlertDescription>
                   Please add your Google Maps API key to the <code>.env</code> file as <code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to enable map functionality.
                 </AlertDescription>
               </Alert>
             ) : (
               <div className="h-[500px] w-full rounded-lg border">
                 <APIProvider apiKey={apiKey}>
                   <Map
                     center={mapCenter}
                     zoom={zoom}
                     mapId="ecowise_map_live"
                   >
                     <Marker position={mapCenter} />
                   </Map>
                 </APIProvider>
               </div>
             )}
           </CardContent>
         </Card>
      )}
    </div>
  );
}
