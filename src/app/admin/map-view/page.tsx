
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import useStateWithCallback from 'use-state-with-callback';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import { AlertCircle, MapPin, Trash2, Route, Wind, Clock, User, Pin, Bot } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin as MapPinComponent, InfoWindow } from '@vis.gl/react-google-maps';
import { Polyline } from '@/components/ui/polyline';
import { HeatmapLayer } from '@/components/ui/heatmap-layer';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { mockMapData } from '@/lib/data';

const geoData = {
  states: [
    { name: 'Tamil Nadu', districts: [
        { name: 'Chennai', cities: [
            { name: 'Chennai', areas: ['T. Nagar', 'Adyar', 'Velachery', 'Ramapuram'], coords: { lat: 13.0827, lng: 80.2707 } }
        ]},
    ]},
  ]
};

const areaCoords: { [key: string]: { lat: number; lng: number } } = {
    'Ramapuram': { lat: 13.0335, lng: 80.1730 },
};

type MarkerData = {
  id: string;
  position: google.maps.LatLngLiteral;
  type: 'bin' | 'report' | 'prediction';
  status?: string;
  fillLevel?: number;
  lastCollection?: string;
};

export default function MapViewPage() {
  const [selectedState, setSelectedState] = useState<string | null>('Tamil Nadu');
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>('Chennai');
  const [selectedCity, setSelectedCity] = useState<string | null>('Chennai');
  const [selectedArea, setSelectedArea] = useState<string | null>('Ramapuram');
  
  const [districts, setDistricts] = useState<{name: string}[]>(geoData.states[0].districts);
  const [cities, setCities] = useState<{name: string, areas: string[]}[]>(geoData.states[0].districts[0].cities);
  const [areas, setAreas] = useState<string[]>(geoData.states[0].districts[0].cities[0].areas);
  
  const [mapVisible, setMapVisible] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [zoom, setZoom] = useState(16);
  const [timeSliderValue, setTimeSliderValue] = useState([7]);

  const [activeMarker, setActiveMarker] = useState<MarkerData | null>(null);
  const [userReports, setUserReports] = useStateWithCallback<MarkerData[]>([]);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const handleShowMap = useCallback(() => {
    if (selectedArea && areaCoords[selectedArea]) {
      setMapCenter(areaCoords[selectedArea]);
      setZoom(15);
      setMapVisible(true);
    }
  }, [selectedArea]);

  useEffect(() => {
    // Automatically show map when the component loads with default selection
    handleShowMap();
  }, [handleShowMap]);

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (!event.latLng) return;
    const newReport: MarkerData = {
        id: `report-${Date.now()}`,
        position: event.latLng.toJSON(),
        type: 'report',
        status: 'Overflowing Bin',
    };
    setUserReports(prevReports => [...prevReports, newReport], () => {
        setActiveMarker(newReport);
    });
  };

  const dayData = useMemo(() => {
    const dayIndex = timeSliderValue[0] - 1;
    return mockMapData.historicalData[dayIndex];
  }, [timeSliderValue]);

  const heatmapData = useMemo(() => {
    return dayData.hotspots.map(p => ({
        lat: p.lat,
        lng: p.lng,
        weight: p.weight,
    }));
  }, [dayData]);


  const truckPosition = useMemo(() => {
      // Simulate truck moving along the route based on time
      const route = mockMapData.collectionRoute;
      const progress = (Date.now() % 60000) / 60000; // Full cycle every 60 seconds
      const pointIndex = Math.floor(progress * (route.length - 1));
      
      const start = route[pointIndex];
      const end = route[pointIndex + 1] || route[pointIndex];
      const interp = (progress - (pointIndex / (route.length -1))) * (route.length - 1);

      return {
          lat: start.lat + (end.lat - start.lat) * interp,
          lng: start.lng + (end.lng - start.lng) * interp,
      };
  }, [timeSliderValue, typeof window !== 'undefined' ? Date.now() : 0]);


  // Effect to update truck position every 2 seconds
  const [, setTick] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setTick(t => t + 1), 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Live Waste Management Map</h1>
      
      <Card>
        <CardHeader>
            <CardTitle>Ramapuram Area Analysis</CardTitle>
            <CardDescription>Live data visualization for waste collection in the Ramapuram area. Click on the map to report an issue.</CardDescription>
        </CardHeader>
      </Card>
      
      {mapVisible && selectedArea ? (
         <Card>
           <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle>Map for {selectedArea}</CardTitle>
                    <CardDescription>Live hotspots, bin status, and collection routes.</CardDescription>
                </div>
                <div className="flex gap-2">
                    <Badge variant="secondary"><div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>Bin</Badge>
                    <Badge variant="secondary"><div className="h-2 w-2 rounded-full bg-blue-500 mr-2"></div>Prediction</Badge>
                    <Badge variant="destructive"><div className="h-2 w-2 rounded-full bg-yellow-500 mr-2"></div>User Report</Badge>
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
               <div className="h-[600px] w-full rounded-lg border">
                 <APIProvider apiKey={apiKey}>
                   <Map
                     center={mapCenter}
                     zoom={zoom}
                     mapId="ecowise_live_map"
                     onClick={handleMapClick}
                     gestureHandling={'greedy'}
                     disableDefaultUI={true}
                   >
                    {/* Heatmap Layer */}
                    <HeatmapLayer data={heatmapData} />

                    {/* Collection Route */}
                    <Polyline path={mockMapData.collectionRoute} strokeColor="#E65100" strokeOpacity={0.8} strokeWeight={4} icons={[{ icon: { path: 'M 0,-1 0,1', strokeOpacity: 1, scale: 3 }, offset: '0', repeat: '20px' }]} />
                    
                    {/* Truck Marker */}
                    <AdvancedMarker position={truckPosition} title="Collection Vehicle">
                        <div className="p-2 bg-background rounded-full shadow-lg">
                           <Route className="h-5 w-5 text-primary" />
                        </div>
                    </AdvancedMarker>

                    {/* Bin Markers */}
                    {dayData.bins.map((bin) => (
                        <AdvancedMarker key={bin.id} position={bin.position} onClick={() => setActiveMarker(bin)}>
                            <MapPinComponent
                                background={'hsl(var(--primary))'}
                                borderColor={'hsl(var(--primary))'}
                                glyphColor={'hsl(var(--primary-foreground))'}
                            />
                        </AdvancedMarker>
                    ))}
                    
                    {/* AI Prediction Markers */}
                     {mockMapData.predictions.map((marker) => (
                        <AdvancedMarker key={marker.id} position={marker.position} onClick={() => setActiveMarker(marker)}>
                             <div className="p-2 bg-blue-500 rounded-full shadow-lg">
                                <Bot className="h-5 w-5 text-white" />
                            </div>
                        </AdvancedMarker>
                    ))}

                    {/* User Reported Markers */}
                     {userReports.map((report) => (
                        <AdvancedMarker key={report.id} position={report.position} onClick={() => setActiveMarker(report)}>
                             <div className="p-2 bg-yellow-500 rounded-full shadow-lg">
                                <Pin className="h-5 w-5 text-white" />
                            </div>
                        </AdvancedMarker>
                    ))}

                    {/* InfoWindow for active marker */}
                    {activeMarker && (
                         <InfoWindow
                            position={activeMarker.position}
                            onCloseClick={() => setActiveMarker(null)}
                            minWidth={200}
                        >
                            <div className="p-2 space-y-2 text-sm">
                                <h4 className="font-bold">{activeMarker.id}</h4>
                                {activeMarker.type === 'bin' && (
                                    <>
                                        <p><Trash2 className="inline-block mr-2 h-4 w-4" /><strong>Status:</strong> {activeMarker.status}</p>
                                        <p><Wind className="inline-block mr-2 h-4 w-4" /><strong>Fill Level:</strong> {activeMarker.fillLevel}%</p>
                                        <p><Clock className="inline-block mr-2 h-4 w-4" /><strong>Last Collection:</strong> {activeMarker.lastCollection}</p>
                                    </>
                                )}
                                {activeMarker.type === 'report' && (
                                     <p><User className="inline-block mr-2 h-4 w-4" /><strong>Issue:</strong> {activeMarker.status}</p>
                                )}
                                 {activeMarker.type === 'prediction' && (
                                     <p><Bot className="inline-block mr-2 h-4 w-4" /><strong>AI Alert:</strong> {activeMarker.status}</p>
                                )}
                            </div>
                        </InfoWindow>
                    )}
                   </Map>
                 </APIProvider>
               </div>
             )}
           </CardContent>
           <CardContent className="pt-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Historical Time-lapse</label>
                <div className='flex items-center gap-4'>
                    <span className='text-xs text-muted-foreground'>7 Days Ago</span>
                    <Slider
                        defaultValue={timeSliderValue}
                        onValueChange={setTimeSliderValue}
                        max={7}
                        min={1}
                        step={1}
                    />
                    <span className='text-xs text-muted-foreground'>Today</span>
                </div>
              </div>
           </CardContent>
         </Card>
      ) : (
         <Card>
            <CardContent className="p-6">
                 <div className="flex flex-col items-center justify-center h-96 gap-4">
                    <MapPin className="w-16 h-16 text-muted-foreground" />
                    <p className="text-muted-foreground">Select criteria and click "Show Map" to view data.</p>
                </div>
            </CardContent>
         </Card>
      )}
    </div>
  );
}
