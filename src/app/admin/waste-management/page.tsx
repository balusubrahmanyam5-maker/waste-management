import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { mockWasteReports, mockWorkers } from "@/lib/data";
import { MoreHorizontal } from "lucide-react";

export default function WasteManagementPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Waste Report Management</CardTitle>
        <CardDescription>
          View, manage, and assign all incoming waste reports.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Report ID</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Reported By</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockWasteReports.map((report) => (
              <TableRow key={report.id}>
                <TableCell className="font-medium">{report.id}</TableCell>
                <TableCell>
                  <Badge variant={report.category === 'Hazardous' ? 'destructive' : 'secondary'}>
                    {report.category}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      report.status === "Collected"
                        ? "default"
                        : report.status === "Pending"
                        ? "outline"
                        : "secondary"
                    }
                  >
                    {report.status}
                  </Badge>
                </TableCell>
                <TableCell>{report.location}</TableCell>
                <TableCell>{report.user.name}</TableCell>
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
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                       {report.status === "Pending" && (
                        <>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>Assign Worker</DropdownMenuLabel>
                        {mockWorkers.map(worker => (
                           <DropdownMenuItem key={worker.id}>Assign to {worker.name}</DropdownMenuItem>
                        ))}
                        </>
                      )}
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
