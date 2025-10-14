
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { APIProvider, Map, AdvancedMarker, Pin as MapPinComponent, InfoWindow } from '@vis.gl/react-google-maps';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, MapPin } from 'lucide-react';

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

export function MapComponent() {
  const selectedArea = 'Ramapuram';
  
  const [mapVisible, setMapVisible] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: 20.5937, lng: 78.9629 });
  const [zoom, setZoom] = useState(16);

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

  return (
    <>
      {mapVisible && selectedArea ? (
         <Card>
           <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle>Map for {selectedArea}</CardTitle>
                    <CardDescription>Live data visualization for waste collection in the Ramapuram area.</CardDescription>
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
                     gestureHandling={'greedy'}
                     disableDefaultUI={true}
                   >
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
                    <p className="text-muted-foreground">Select criteria and click "Show Map" to view data.</p>
                </div>
            </CardContent>
         </Card>
      )}
    </>
  );
}
