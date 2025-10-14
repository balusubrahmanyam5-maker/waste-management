
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  useMap,
  useMapsLibrary
} from '@vis.gl/react-google-maps';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, MapPin, Trash2, Bot } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { mockMapData } from '@/lib/data';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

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

// --- Sub-Components for the Map ---

const HeatmapLayer = ({ data }: { data: google.maps.visualization.WeightedLocation[] }) => {
    const map = useMap();
    const visualization = useMapsLibrary('visualization');
    
    useEffect(() => {
        if (!map || !visualization) return;

        const heatmap = new visualization.HeatmapLayer({
            data: data,
            map: map,
            radius: 40,
            opacity: 0.8
        });

        return () => {
            heatmap.setMap(null);
        };
    }, [map, visualization, data]);

    return null;
};

const TruckMarker = ({ path }: { path: google.maps.LatLngLiteral[] }) => {
    const map = useMap();
    const [position, setPosition] = useState(path[0]);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (!map || !path || path.length === 0) return;
        const interval = setInterval(() => {
            setIndex(prev => {
                const nextIndex = (prev + 1) % path.length;
                setPosition(path[nextIndex]);
                return nextIndex;
            });
        }, 2000); // Move every 2 seconds

        return () => clearInterval(interval);
    }, [map, path]);

    if (!path || path.length === 0) return null;

    return (
        <AdvancedMarker position={position}>
            <div className="p-2 bg-primary rounded-full shadow-lg">
                <Trash2 className="w-5 h-5 text-primary-foreground" />
            </div>
        </AdvancedMarker>
    );
};

const CollectionRoute = ({ path }: { path: google.maps.LatLngLiteral[] }) => {
    const map = useMap();
    const maps = useMapsLibrary('maps');

    useEffect(() => {
        if (!map || !maps || !path) return;
        const polyline = new maps.Polyline({
            path: path,
            geodesic: true,
            strokeColor: '#E65100',
            strokeOpacity: 0.8,
            strokeWeight: 4,
            map: map,
        });

        return () => polyline.setMap(null);
    }, [map, maps, path]);

    return null;
}

// --- Main Map Component ---

export function MapComponent() {
  const [selectedState, setSelectedState] = useState<States | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  const [districts, setDistricts] = useState<string[]>([]);
  const [areas, setAreas] = useState<string[]>([]);

  const [mapVisible, setMapVisible] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [zoom, setZoom] = useState(5);
  const [dayIndex, setDayIndex] = useState(0);

  const [userReports, setUserReports] = useState<google.maps.LatLngLiteral[]>([]);
  const [activeReport, setActiveReport] = useState<google.maps.LatLngLiteral | null>(null);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const mapId = process.env.NEXT_PUBLIC_GOOGLE_MAP_ID || "ecowise_live_map";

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
  
  useEffect(() => {
      if (userReports.length > 0) {
          const latestReport = userReports[userReports.length - 1];
          setActiveReport(latestReport);
      }
  }, [userReports]);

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
  
  const handleMapClick = (e: google.maps.MapMouseEvent) => {
    if (!e.latLng) return;
    const newReportLocation = { lat: e.latLng.lat(), lng: e.latLng.lng() };
    setUserReports(prev => [...prev, newReportLocation]);
  }

  const submitReport = () => {
    console.log("Report submitted for location:", activeReport);
    setActiveReport(null);
  }

  const mapsLibrary = useMapsLibrary('maps');
  const currentDayData = useMemo(() => {
    if (!selectedArea || !mockMapData[selectedArea as keyof typeof mockMapData]) {
      return null;
    }
    return mockMapData[selectedArea as keyof typeof mockMapData].historicalData[dayIndex];
  }, [dayIndex, selectedArea]);
  
  const heatmapData = useMemo(() => {
    if (!mapsLibrary || !currentDayData) return [];
    return currentDayData.hotspots.map(p => ({
        location: new mapsLibrary.LatLng(p.lat, p.lng),
        weight: p.weight
    }));
  }, [currentDayData, mapsLibrary]);

  const collectionRoutePath = useMemo(() => {
      if (!selectedArea || !mockMapData[selectedArea as keyof typeof mockMapData]) {
          return [];
      }
      return mockMapData[selectedArea as keyof typeof mockMapData].collectionRoute;
  }, [selectedArea]);

  const getBinColor = (status: string, fillLevel: number) => {
    if (status === 'Needs Maintenance') return '#dc2626'; // red-600
    if (fillLevel > 85) return '#f97316'; // orange-500
    if (status === 'Collection Soon') return '#f59e0b'; // amber-500
    return '#22c55e'; // green-500
  }

  return (
    <div className="space-y-6">
       <Card>
        <CardHeader>
            <CardTitle>Location Selector</CardTitle>
            <CardDescription>Select a location to view the live waste management map.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:items-end">
                <div className="space-y-2">
                    <Label htmlFor="state-select">State</Label>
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
                    <Label htmlFor="district-select">District</Label>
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
                    <Label htmlFor="area-select">Area</Label>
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
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <CardTitle>Live Map for {selectedArea}</CardTitle>
                    <CardDescription>Live data for {selectedArea}, {selectedDistrict}, {selectedState}. Day: {dayIndex + 1}</CardDescription>
                </div>
                 <div className="w-full md:w-1/3 space-y-2">
                    <Label>Time Travel Simulation (7 days)</Label>
                    <Slider value={[dayIndex]} onValueChange={([val]) => setDayIndex(val)} max={6} step={1} />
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
               <div className="h-[70vh] w-full rounded-lg border">
                 <APIProvider apiKey={apiKey} libraries={['visualization', 'maps']}>
                   <Map
                     center={mapCenter}
                     zoom={zoom}
                     mapId={mapId}
                     gestureHandling={'greedy'}
                     disableDefaultUI={false}
                     onClick={handleMapClick}
                   >
                    {heatmapData.length > 0 && <HeatmapLayer data={heatmapData} />}
                    {collectionRoutePath.length > 0 && <CollectionRoute path={collectionRoutePath} />}
                    {collectionRoutePath.length > 0 && <TruckMarker path={collectionRoutePath} />}
                    
                    {/* Bins */}
                    {currentDayData && currentDayData.bins.map(bin => (
                         <AdvancedMarker key={bin.id} position={bin.position}>
                           <div className="relative group">
                              <Trash2 className="w-6 h-6 text-white p-1 rounded-full shadow-md" style={{ backgroundColor: getBinColor(bin.status, bin.fillLevel) }} />
                              <div className="absolute bottom-full mb-2 w-48 bg-background p-2 rounded-md shadow-lg text-xs hidden group-hover:block">
                                  <p className="font-bold">{bin.id}</p>
                                  <p>Fill Level: <Badge variant="secondary">{bin.fillLevel}%</Badge></p>
                                  <p>Status: {bin.status}</p>
                                  <p>Last Collection: {bin.lastCollection}</p>
                              </div>
                           </div>
                         </AdvancedMarker>
                    ))}

                    {/* AI Predictions */}
                    {mockMapData.predictions.map(p => (
                         <AdvancedMarker key={p.id} position={p.position}>
                           <div className="relative group">
                             <Bot className="w-7 h-7 text-accent p-1 bg-background rounded-full border-2 border-accent" />
                             <div className="absolute bottom-full mb-2 w-48 bg-background p-2 rounded-md shadow-lg text-xs hidden group-hover:block">
                                  <p className="font-bold text-accent">AI Prediction</p>
                                  <p>{p.status}</p>
                              </div>
                           </div>
                         </AdvancedMarker>
                    ))}

                    {/* User-added Reports */}
                    {userReports.map((report, index) => (
                         <AdvancedMarker key={`report-${index}`} position={report}>
                            <Pin background={"#FF0000"} glyphColor={"#FFFFFF"} borderColor={"#FF0000"} />
                         </AdvancedMarker>
                    ))}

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

      <Dialog open={!!activeReport} onOpenChange={(open) => !open && setActiveReport(null)}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Report a New Issue</DialogTitle>
                <DialogDescription>
                    Provide details about the issue at the selected location.
                </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
                <div className="space-y-2">
                    <Label htmlFor="report-type">Issue Type</Label>
                    <Select defaultValue="overflow">
                        <SelectTrigger id="report-type">
                            <SelectValue placeholder="Select issue type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="overflow">Bin Overflow</SelectItem>
                            <SelectItem value="missed">Missed Pickup</SelectItem>
                            <SelectItem value="illegal">Illegal Dumping</SelectItem>
                            <SelectItem value="damage">Damaged Bin</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="report-notes">Additional Notes</Label>
                    <Textarea id="report-notes" placeholder="e.g., 'Large pile of cardboard next to the bin.'" />
                </div>
            </div>
            <div className="flex justify-end gap-2">
                <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button onClick={submitReport}>Submit Report</Button>
            </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

    