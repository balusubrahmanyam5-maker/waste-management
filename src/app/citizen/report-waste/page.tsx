import { ReportWasteForm } from './_components/report-waste-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ReportWastePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Report Waste</h1>
        <p className="text-muted-foreground">
          Help us keep our city clean. Upload a photo of the waste, and our AI will handle the rest.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>New Waste Report</CardTitle>
          <CardDescription>Fill out the details below to submit your report.</CardDescription>
        </CardHeader>
        <CardContent>
          <ReportWasteForm />
        </CardContent>
      </Card>
    </div>
  );
}
