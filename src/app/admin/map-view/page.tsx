
import { MapComponent } from './_components/map-component';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function MapViewPage() {

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Live Waste Management Map</h1>
      
      <Card>
        <CardHeader>
            <CardTitle>Ramapuram Area Analysis</CardTitle>
            <CardDescription>Live data visualization for waste collection in the Ramapuram area. Click on the map to report an issue.</CardDescription>
        </CardHeader>
      </Card>
      
      <MapComponent />
      
    </div>
  );
}
