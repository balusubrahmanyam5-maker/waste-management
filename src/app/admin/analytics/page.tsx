
'use client';

import { useState, useTransition, useEffect } from 'react';
import { Line, LineChart, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockWeeklyData, mockMapData } from '@/lib/data';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { predictWasteType } from '@/ai/flows/waste-type-prediction';
import type { WasteTypePredictionOutput } from '@/ai/flows/waste-type-prediction';
import { Bot, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';

const chartConfigWeekly = {
  waste: {
    label: "Waste (kg)",
  },
  biodegradable: {
    label: "Biodegradable",
    color: "hsl(var(--chart-1))",
  },
  recyclable: {
    label: "Recyclable",
    color: "hsl(var(--chart-2))",
  },
  hazardous: {
    label: "Hazardous",
    color: "hsl(var(--destructive))",
  },
};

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

export default function AnalyticsPage() {
  const [isPending, startTransition] = useTransition();
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<WasteTypePredictionOutput | null>(null);
  const [predictionError, setPredictionError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (prediction && selectedLocation) {
        // Find the coordinates for the selected location to place the marker
        let coords = { lat: 0, lng: 0 };
        Object.values(locations).forEach(districts => {
            Object.values(districts).forEach(areas => {
                if (areas[selectedLocation as keyof typeof areas]) {
                    coords = areas[selectedLocation as keyof typeof areas];
                }
            });
        });

        const newPrediction = {
            id: `PRED-${Date.now()}`,
            position: { lat: coords.lat + 0.002, lng: coords.lng - 0.002 }, // Offset slightly to avoid overlap
            status: `High ${prediction.wasteType} buildup predicted. Priority: ${prediction.priority}.`,
        };

        // Check if a prediction for this spot already exists to avoid duplicates
        const existingIndex = mockMapData.predictions.findIndex(p => p.status.includes(selectedLocation));
        if (existingIndex > -1) {
            mockMapData.predictions[existingIndex] = newPrediction;
        } else {
            mockMapData.predictions.push(newPrediction);
        }
        
        // Optional: Navigate to map view after a short delay
        setTimeout(() => {
            router.push(`/admin/map-view?location=${selectedLocation}`);
        }, 2000);
    }
  }, [prediction, selectedLocation, router]);


  const handlePrediction = () => {
    if (!selectedLocation) return;

    setPrediction(null);
    setPredictionError(null);

    startTransition(async () => {
      try {
        const result = await predictWasteType({
          location: selectedLocation,
          pastRecords: "Based on the last 3 months of data for this commercial area, there is a high volume of recyclable materials (cardboard, plastic) on weekdays and an increase in biodegradable waste (food scraps) on weekends.",
        });
        setPrediction(result);
      } catch (error) {
        console.error("AI Prediction Error:", error);
        setPredictionError("Failed to get a prediction. Please try again.");
      }
    });
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">AI-Powered Waste Analytics</h1>
      
      <Card>
          <CardHeader>
            <CardTitle>Predictive Analytics & Trend Forecasting</CardTitle>
            <CardDescription>
              Use machine learning to forecast waste generation trends. The forecast will also appear on the Map page.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label htmlFor="location-select" className="text-sm font-medium">Location</label>
                <Select onValueChange={setSelectedLocation} value={selectedLocation || ''}>
                  <SelectTrigger id="location-select">
                    <SelectValue placeholder="Select an Area to Forecast" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Ramapuram">Ramapuram</SelectItem>
                    <SelectItem value="T. Nagar">T. Nagar</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handlePrediction} disabled={isPending || !selectedLocation}>
                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
                Forecast Trends
              </Button>
            </div>

            {isPending && (
              <Alert>
                <Bot className="h-4 w-4" />
                <AlertTitle>AI is forecasting...</AlertTitle>
                <AlertDescription>Please wait while we generate waste predictions for {selectedLocation}.</AlertDescription>
              </Alert>
            )}

            {predictionError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Forecast Failed</AlertTitle>
                <AlertDescription>{predictionError}</AlertDescription>
              </Alert>
            )}
            
            {prediction && (
              <Alert variant="default" className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertTitle className="text-green-800 dark:text-green-300">AI Forecast for {selectedLocation}</AlertTitle>
                <AlertDescription className="mt-2 space-y-2 text-green-700 dark:text-green-400">
                  <div className="flex items-center">
                    <strong>Predicted Dominant Waste Type:</strong>
                    <Badge className="ml-2 capitalize" variant={prediction.wasteType === 'hazardous' ? 'destructive' : 'secondary'}>{prediction.wasteType}</Badge>
                  </div>
                   <div className="flex items-center">
                    <strong>Predicted Next-Day Volume:</strong>
                    <Badge className="ml-2" variant="outline">{prediction.predictedWasteKg} kg</Badge>
                  </div>
                  <div className="flex items-center">
                    <strong>Recommended Collection Priority:</strong>
                     <Badge className="ml-2 capitalize" variant={prediction.priority === 'high' ? 'destructive' : prediction.priority === 'medium' ? 'default' : 'secondary'}>{prediction.priority}</Badge>
                  </div>
                  <p className="pt-2 text-xs">A new prediction marker has been added to the Map View.</p>
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

      <div className="grid grid-cols-1 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Waste Trends</CardTitle>
            <CardDescription>Comparison of waste types collected over the past month, with a forecast for the upcoming week.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfigWeekly} className="h-96 w-full">
              <LineChart data={[...mockWeeklyData, ...mockWeeklyData.map(d => ({...d, day: `W2 ${d.day}`})), ...mockWeeklyData.map(d => ({...d, day: `W3 ${d.day}`})), ...mockWeeklyData.map(d => ({...d, day: `W4 ${d.day}`}))]} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} interval={3} />
                <YAxis label={{ value: 'Waste (kg)', angle: -90, position: 'insideLeft' }} tickLine={false} axisLine={false} tickMargin={8} />
                 <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="line" />}
                />
                <Legend />
                <Line type="monotone" dataKey="biodegradable" stroke="var(--color-biodegradable)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="recyclable" stroke="var(--color-recyclable)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="hazardous" stroke="var(--color-hazardous)" strokeWidth={2} dot={false} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle>Waste Hotspot Heatmap</CardTitle>
             <CardDescription>Geographic visualization of predicted waste concentration to prioritize pickups for recycling and hazardous materials.</CardDescription>
          </CardHeader>
          <CardContent>
             {/* In a real app, this would be a map component like @vis.gl/react-google-maps */}
             <div className="rounded-lg border bg-muted p-8 text-center">
                 <p className="text-muted-foreground">Heatmap visualization would appear here.</p>
                 <div className="mt-4 flex justify-center gap-4">
                    <div className="text-center">
                        <p className="font-bold text-lg">Area_12</p>
                        <p className="text-sm text-destructive">High Activity</p>
                    </div>
                    <div className="text-center">
                        <p className="font-bold text-lg">Downtown</p>
                        <p className="text-sm text-accent">Medium Activity</p>
                    </div>
                     <div className="text-center">
                        <p className="font-bold text-lg">Suburbia</p>
                        <p className="text-sm text-primary">Low Activity</p>
                    </div>
                 </div>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
