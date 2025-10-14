
'use client';

import { useEffect, useState } from 'react';
import { useMap } from '@vis.gl/react-google-maps';

type HeatmapLayerProps = {
  data: google.maps.visualization.WeightedLocation[];
};

export const HeatmapLayer = ({ data }: HeatmapLayerProps) => {
  const map = useMap();
  const [heatmap, setHeatmap] = useState<google.maps.visualization.HeatmapLayer | null>(null);

  useEffect(() => {
    if (!map) return;

    const heatmapLayer = new google.maps.visualization.HeatmapLayer({
      data: data,
      map: map,
    });
    
    setHeatmap(heatmapLayer);

    return () => {
      heatmapLayer.setMap(null);
    };
  }, [map]);

  useEffect(() => {
    if (heatmap) {
      heatmap.setData(data);
    }
  }, [heatmap, data]);

  return null;
};
