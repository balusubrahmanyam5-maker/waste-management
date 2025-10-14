
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { APIProvider, Map, AdvancedMarker, Pin as MapPinComponent } from '@vis.gl/react-google-maps';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, MapPin } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

const locations = {
  "Tamil Nadu": {
    "Chennai": {
      "Ramapuram": { lat: 13.0335, lng: 80.1730 },
      "T. Nagar": { lat: 13.040, lng: 80.237 },
    },
    "Coimbatore": {
      "Gandhipuram": { lat: 11.018, lng: 76.969 },
      "RS Puram": { lat: 11.005, lng: 76.945 },
    }
  },
  "Maharashtra": {
    "Mumbai": {
      "Andheri": { lat: 19.119, lng: 72.847 },
      "Dadar": { lat: 19.021, lng: 72.843 },
    }
  }
};

type States = keyof typeof locations;
type Districts<T extends States> = keyof (typeof locations)[T];
type Areas<T extends States, U extends Districts<T>> = keyof (typeof locations)[T][U];

export function MapComponent() {
  const [selectedState, setSelectedState] = useState<States | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  const [districts, setDistricts] = useState<string[]>([]);
  const [areas, setAreas] = useState<string[]>([]);

  const [mapVisible, setMapVisible] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [zoom, setZoom] = useState(5);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    if (selectedState) {
      setSelectedDistrict(null);
      setSelectedArea(null);
      setDistricts(Object.keys(locations[selectedState]));
      setAreas([]);
    } else {
      setDistricts([]);
      setAreas([]);
    }
  }, [selectedState]);

  useEffect(() => {
    if (selectedState && selectedDistrict) {
      setSelectedArea(null);
      setAreas(Object.keys(locations[selectedState as States][selectedDistrict as Districts<typeof selectedState>]));
    } else {
      setAreas([]);
    }
  }, [selectedDistrict, selectedState]);

  const handleShowMap = useCallback(() => {
    if (selectedState && selectedDistrict && selectedArea) {
      const coords = locations[selectedState][selectedDistrict][selectedArea];
      setMapCenter(coords);
      setZoom(15);
      setMapVisible(true);
    }
  }, [selectedState, selectedDistrict, selectedArea]);

  const handleReset = () => {
    setSelectedState(null);
    setSelectedDistrict(null);
    setSelectedArea(null);
    setMapVisible(false);
    setMapCenter({ lat: 20.5937, lng: 78.9629 });
    setZoom(5);
  };

  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
            <CardTitle>Location Selector</CardTitle>
            <CardDescription>Select a location to view the waste management map.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-end">
                <div className="space-y-2">
                    <label htmlFor="state-select" className="text-sm font-medium">State</label>
                    <Select onValueChange={(value) => setSelectedState(value as States)} value={selectedState || ''} disabled={mapVisible}>
                        <SelectTrigger id="state-select">
                            <SelectValue placeholder="Select State" />
                        </SelectTrigger>
                        <SelectContent>
                            {Object.keys(locations).map(state => (
                                <SelectItem key={state} value={state}>{state}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <label htmlFor="district-select" className="text-sm font-medium">District</label>
                    <Select onValueChange={setSelectedDistrict} value={selectedDistrict || ''} disabled={!selectedState || mapVisible}>
                        <SelectTrigger id="district-select">
                            <SelectValue placeholder="Select District" />
                        </SelectTrigger>
                        <SelectContent>
                             {districts.map(district => (
                                <SelectItem key={district} value={district}>{district}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <label htmlFor="area-select" className="text-sm font-medium">Area</label>
                    <Select onValueChange={setSelectedArea} value={selectedArea || ''} disabled={!selectedDistrict || mapVisible}>
                        <SelectTrigger id="area-select">
                            <SelectValue placeholder="Select Area" />
                        </SelectTrigger>
                        <SelectContent>
                             {areas.map(area => (
                                <SelectItem key={area} value={area}>{area}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex gap-2">
                  {mapVisible ? (
                     <Button onClick={handleReset} className="w-full">Reset</Button>
                  ) : (
                    <Button onClick={handleShowMap} disabled={!selectedArea} className="w-full">Show Map</Button>
                  )}
                </div>
            </div>
        </CardContent>
      </Card>
      
      {mapVisible && selectedArea ? (
         <Card>
           <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle>Map for {selectedArea}</CardTitle>
                    <CardDescription>Live data visualization for waste collection in {selectedArea}, {selectedDistrict}, {selectedState}.</CardDescription>
                </div>
            </div>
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
               <div className="h-[80vh] w-full rounded-lg border">
                 <APIProvider apiKey={apiKey}>
                   <Map
                     center={mapCenter}
                     zoom={zoom}
                     mapId="ecowise_live_map"
                     gestureHandling={'greedy'}
                     disableDefaultUI={false}
                     fullscreenControl={true}
                   >
                    <AdvancedMarker position={mapCenter}>
                        <MapPinComponent />
                    </AdvancedMarker>
                   </Map>
                 </APIProvider>
               </div>
             )}
           </CardContent>
         </Card>
      ) : (
         <Card>
            <CardContent className="p-6">
                 <div className="flex flex-col items-center justify-center h-96 gap-4">
                    <MapPin className="w-16 h-16 text-muted-foreground" />
                    <p className="text-muted-foreground">Select a State, District, and Area to display the map.</p>
                </div>
            </CardContent>
         </Card>
      )}
    </div>
  );
}
