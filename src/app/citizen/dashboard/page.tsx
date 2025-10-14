import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Award, CheckCircle2, Clock, HelpCircle, Trash2, ArrowRight, FileText } from "lucide-react";
import { mockUserReports } from "@/lib/data";

export default function CitizenDashboardPage() {
  const stats = [
    {
      title: "Total Reports",
      value: "28",
      icon: <FileText className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Pending",
      value: "3",
      icon: <Clock className="h-4 w-4 text-muted-foreground" />,
    },
    {
      title: "Collected",
      value: "25",
      icon: <CheckCircle2 className="h-4 w-4 text-muted-foreground" />,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row">
        <div>
          <h1 className="text-3xl font-bold font-headline">Welcome, Jane!</h1>
          <p className="text-muted-foreground">Here is a summary of your contributions. Keep up the great work!</p>
        </div>
        <Button asChild size="lg">
          <Link href="/citizen/report-waste">
            <Trash2 className="mr-2 h-5 w-5" /> Report New Waste
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reward Points</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">1,420</div>
            <p className="text-xs text-muted-foreground">Next Milestone: Gold Recycler at 2,000 points</p>
          </CardContent>
        </Card>

        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              {stat.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>My Recent Reports</CardTitle>
                <CardDescription>A list of your most recent waste reports.</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
                <Link href="/citizen/my-reports">
                    View All <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report ID</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockUserReports.slice(0, 5).map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">{report.id}</TableCell>
                  <TableCell>
                    <Badge variant={report.category === 'Hazardous' ? 'destructive' : 'secondary'}>
                      {report.category}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      {report.status === "Collected" && <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />}
                      {report.status === "Pending" && <Clock className="mr-2 h-4 w-4 text-yellow-500" />}
                      {report.status === "In Progress" && <HelpCircle className="mr-2 h-4 w-4 text-blue-500" />}
                      <span>{report.status}</span>
                    </div>
                  </TableCell>
                  <TableCell>{report.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
