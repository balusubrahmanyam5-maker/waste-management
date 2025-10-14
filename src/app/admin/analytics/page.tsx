'use client';

import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockWeeklyData, mockWorkerPerformance } from '@/lib/data';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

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

const chartConfigWorker = {
  tasks: {
    label: "Tasks Completed",
    color: "hsl(var(--chart-1))",
  },
};


export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold font-headline">Advanced Analytics</h1>
      
      <div className="grid grid-cols-1 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Waste Trends</CardTitle>
            <CardDescription>Comparison of waste types collected over the past month.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfigWeekly} className="h-96 w-full">
              <LineChart data={[...mockWeeklyData, ...mockWeeklyData.map(d => ({...d, day: `W2 ${d.day}`})), ...mockWeeklyData.map(d => ({...d, day: `W3 ${d.day}`}))]} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} interval={2} />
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
            <CardTitle>Worker Performance</CardTitle>
            <CardDescription>Number of tasks completed by each worker this week.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfigWorker} className="h-96 w-full">
              <BarChart data={mockWorkerPerformance} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={80} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Legend />
                <Bar dataKey="tasks" fill="var(--color-tasks)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

         <Card>
          <CardHeader>
            <CardTitle>Waste Hotspot Analysis</CardTitle>
             <CardDescription>Total waste reports by location.</CardDescription>
          </CardHeader>
          <CardContent>
             {/* In a real app, this would be a map component like @vis.gl/react-google-maps */}
             <div className="rounded-lg border bg-muted p-8 text-center">
                 <p className="text-muted-foreground">Map visualization would appear here.</p>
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
