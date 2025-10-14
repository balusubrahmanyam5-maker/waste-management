import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockUserReports } from "@/lib/data";
import { CheckCircle2, Clock, HelpCircle, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function MyReportsPage() {
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Waste Reports</CardTitle>
        <CardDescription>
          Here is a complete history of all the waste you have reported.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden sm:table-cell">Image</TableHead>
              <TableHead>Report ID</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockUserReports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="hidden sm:table-cell">
                  <Image
                    alt="Reported waste"
                    className="aspect-square rounded-md object-cover"
                    height="64"
                    src={getImage(report.imageId)?.imageUrl || "/placeholder.svg"}
                    width="64"
                    data-ai-hint={getImage(report.imageId)?.imageHint}
                  />
                </TableCell>
                <TableCell className="font-medium">{report.id}</TableCell>
                <TableCell>
                  <Badge variant={report.category === 'Hazardous' ? 'destructive' : 'secondary'}>
                    {report.category}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center text-sm">
                    {report.status === 'Collected' && <CheckCircle2 className="mr-2 h-4 w-4 text-green-500" />}
                    {report.status === 'Pending' && <Clock className="mr-2 h-4 w-4 text-yellow-500" />}
                    {report.status === 'In Progress' && <HelpCircle className="mr-2 h-4 w-4 text-blue-500" />}
                    <span>{report.status}</span>
                  </div>
                </TableCell>
                <TableCell>{report.date}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
