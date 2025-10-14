
'use client';

import { useEffect, useState } from 'react';
import { useMap } from '@vis.gl/react-google-maps';

type PolylineProps = google.maps.PolylineOptions & {
  path: google.maps.LatLngLiteral[];
};

export const Polyline = (props: PolylineProps) => {
  const map = useMap();
  const [polyline, setPolyline] = useState<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!map) return;

    const polylineInstance = new google.maps.Polyline(props);
    polylineInstance.setMap(map);
    setPolyline(polylineInstance);

    return () => {
      polylineInstance.setMap(null);
    };
  }, [map]);

  useEffect(() => {
    if (polyline) {
      polyline.setOptions(props);
    }
  }, [polyline, props]);

  return null;
};
