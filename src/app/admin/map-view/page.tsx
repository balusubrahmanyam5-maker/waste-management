
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

const geoData = {
  states: [
    { name: 'California', districts: [
      { name: 'Los Angeles County', cities: [
        { name: 'Los Angeles', areas: ['Downtown', 'Hollywood', 'Venice'] },
        { name: 'Santa Monica', areas: ['Main Street', 'Mid-City'] }
      ]},
      { name: 'San Francisco County', cities: [
        { name: 'San Francisco', areas: ['Mission District', 'SOMA', 'Haight-Ashbury'] }
      ]}
    ]},
    { name: 'Texas', districts: [
      { name: 'Harris County', cities: [
        { name: 'Houston', areas: ['Downtown', 'Midtown', 'Galleria'] }
      ]},
      { name: 'Travis County', cities: [
        { name: 'Austin', areas: ['Downtown', 'South Congress', 'East Austin'] }
      ]}
    ]},
    { name: 'Florida', districts: [
      { name: 'Miami-Dade County', cities: [
        { name: 'Miami', areas: ['Downtown', 'Wynwood', 'South Beach'] },
        { name: 'Miami Beach', areas: ['North Beach', 'Mid-Beach'] }
      ]}
    ]},
    { name: 'State A', districts: [
      { name: 'District A1', cities: [
        { name: 'City A1a', areas: ['Area 1', 'Area 2'] },
        { name: 'City A1b', areas: ['Area 3', 'Area 4'] }
      ]},
      { name: 'District A2', cities: [
        { name: 'City A2a', areas: ['Area 5', 'Area 6'] }
      ]}
    ]},
    { name: 'State B', districts: [
      { name: 'District B1', cities: [
        { name: 'City B1a', areas: ['Area 7', 'Area 8'] }
      ]}
    ]}
  ]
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
    setMapVisible(false);
  };

  const handleAreaChange = (areaName: string) => {
    setSelectedArea(areaName);
    setMapVisible(false);
  };
  
  const handleShowMap = () => {
    setMapVisible(true);
  }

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
            <div className="h-[500px] rounded-lg border bg-muted p-8 text-center flex items-center justify-center">
              <div>
                <p className="text-2xl font-bold">Google Map Placeholder</p>
                <p className="text-muted-foreground">A real map would be rendered here for {selectedArea}, {selectedCity}, {selectedDistrict}, {selectedState}.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
