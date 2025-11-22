import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Bell, Calendar, User, DollarSign } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface RenewalReminder {
  id: string;
  studentName: string;
  email: string;
  planName: string;
  amount: string;
  renewalDate: string;
  daysUntilRenewal: number;
}

export default function RenewalReminders() {
  const { data: reminders, isLoading } = useQuery<RenewalReminder[]>({
    queryKey: ["/api/renewal-reminders"],
  });

  const urgentReminders = reminders?.filter(r => r.daysUntilRenewal <= 7) || [];
  const upcomingReminders = reminders?.filter(r => r.daysUntilRenewal > 7) || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Renewal Reminders</h1>
        <p className="text-muted-foreground mt-1">Track upcoming student subscription renewals</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-2 pb-2">
            <CardTitle className="text-sm font-medium">Total Renewals</CardTitle>
            <Bell className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reminders?.length || 0}</div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-2 pb-2">
            <CardTitle className="text-sm font-medium">Urgent (Next 7 Days)</CardTitle>
            <Calendar className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{urgentReminders.length}</div>
          </CardContent>
        </Card>

        <Card className="hover-elevate">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-2 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{upcomingReminders.length}</div>
          </CardContent>
        </Card>
      </div>

      {urgentReminders.length > 0 && (
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-red-600"></span>
              Urgent Renewals (Next 7 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Renewal Date</TableHead>
                    <TableHead>Days Left</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {urgentReminders.map((reminder) => (
                    <TableRow key={reminder.id} data-testid={`row-urgent-renewal-${reminder.id}`}>
                      <TableCell className="font-medium">{reminder.studentName}</TableCell>
                      <TableCell>{reminder.email}</TableCell>
                      <TableCell>{reminder.planName}</TableCell>
                      <TableCell>₹{reminder.amount}</TableCell>
                      <TableCell>{new Date(reminder.renewalDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge variant="destructive">{reminder.daysUntilRenewal} days</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>All Upcoming Renewals</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : reminders && reminders.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Renewal Date</TableHead>
                  <TableHead>Days Left</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reminders.map((reminder) => (
                  <TableRow key={reminder.id} data-testid={`row-renewal-${reminder.id}`}>
                    <TableCell className="font-medium">{reminder.studentName}</TableCell>
                    <TableCell>{reminder.email}</TableCell>
                    <TableCell>{reminder.planName}</TableCell>
                    <TableCell>₹{reminder.amount}</TableCell>
                    <TableCell>{new Date(reminder.renewalDate).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge
                        variant={reminder.daysUntilRenewal <= 7 ? "destructive" : "secondary"}
                      >
                        {reminder.daysUntilRenewal} days
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No renewal reminders at this time</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
