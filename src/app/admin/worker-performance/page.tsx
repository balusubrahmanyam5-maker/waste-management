
'use client';

import { Bar, BarChart, XAxis, YAxis, Legend } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockWorkerPerformance } from '@/lib/data';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const chartConfigWorker = {
  tasks: {
    label: "Tasks Completed",
    color: "hsl(var(--chart-1))",
  },
};

export default function WorkerPerformancePage() {
  return (
    <div className="space-y-8">
       <h1 className="text-3xl font-bold font-headline">Worker Performance</h1>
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
    </div>
  );
}
