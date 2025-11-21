import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, BookOpen, CreditCard, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

interface DashboardStats {
  totalStudents: number;
  activeSubscriptions: number;
  totalRevenue: number;
  totalBooks: number;
  activeCheckouts: number;
  overdueCheckouts: number;
  pendingFees: number;
}

interface RecentStudent {
  id: string;
  name: string;
  email: string;
  enrollmentDate: string;
}

interface UpcomingFee {
  id: string;
  studentName: string;
  amount: string;
  dueDate: string;
  type: string;
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: recentStudents, isLoading: studentsLoading } = useQuery<RecentStudent[]>({
    queryKey: ["/api/dashboard/recent-students"],
  });

  const { data: upcomingFees, isLoading: feesLoading } = useQuery<UpcomingFee[]>({
    queryKey: ["/api/dashboard/upcoming-fees"],
  });

  const statCards = [
    {
      title: "Total Students",
      value: stats?.totalStudents || 0,
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Active Subscriptions",
      value: stats?.activeSubscriptions || 0,
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      title: "Total Revenue",
      value: `$${stats?.totalRevenue || 0}`,
      icon: TrendingUp,
      color: "text-purple-600",
    },
    {
      title: "Pending Fees",
      value: `$${stats?.pendingFees || 0}`,
      icon: AlertCircle,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome to LibraryHub management system
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, index) => (
          <Card key={index} className="hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-2 pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>
              <card.icon className={`h-4 w-4 ${card.color}`} />
            </CardHeader>
            <CardContent>
              {statsLoading ? (
                <Skeleton className="h-8 w-24" />
              ) : (
                <div className="text-2xl font-bold">{card.value}</div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle>Recent Students</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Latest student enrollments
              </p>
            </div>
            <Link href="/students">
              <Button variant="outline" size="sm" data-testid="button-view-all-students">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {studentsLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-48" />
                    </div>
                  </div>
                ))}
              </div>
            ) : recentStudents && recentStudents.length > 0 ? (
              <div className="space-y-4">
                {recentStudents.map((student) => (
                  <div key={student.id} className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                      {student.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{student.name}</p>
                      <p className="text-sm text-muted-foreground truncate">
                        {student.email}
                      </p>
                    </div>
                    <Badge variant="secondary" className="shrink-0">
                      {new Date(student.enrollmentDate).toLocaleDateString()}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p>No students enrolled yet</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle>Upcoming Fee Reminders</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Fees due within 7 days
              </p>
            </div>
            <Link href="/fees">
              <Button variant="outline" size="sm" data-testid="button-view-all-fees">
                View All
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {feesLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : upcomingFees && upcomingFees.length > 0 ? (
              <div className="space-y-4">
                {upcomingFees.map((fee) => (
                  <div
                    key={fee.id}
                    className="flex items-center justify-between gap-4 p-3 rounded-md border"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{fee.studentName}</p>
                      <p className="text-sm text-muted-foreground">
                        {fee.type}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-semibold">${fee.amount}</p>
                      <p className="text-xs text-muted-foreground">
                        Due: {new Date(fee.dueDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <CreditCard className="h-12 w-12 mx-auto mb-3 opacity-20" />
                <p>No upcoming fees</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Total Books</span>
                </div>
                {statsLoading ? (
                  <Skeleton className="h-6 w-12" />
                ) : (
                  <span className="font-semibold">{stats?.totalBooks || 0}</span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Active Checkouts</span>
                </div>
                {statsLoading ? (
                  <Skeleton className="h-6 w-12" />
                ) : (
                  <span className="font-semibold">{stats?.activeCheckouts || 0}</span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Overdue Checkouts</span>
                </div>
                {statsLoading ? (
                  <Skeleton className="h-6 w-12" />
                ) : (
                  <Badge variant={stats?.overdueCheckouts ? "destructive" : "secondary"}>
                    {stats?.overdueCheckouts || 0}
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              <Link href="/students">
                <Button className="w-full justify-start" variant="outline" data-testid="button-add-student">
                  <Users className="h-4 w-4 mr-2" />
                  Add New Student
                </Button>
              </Link>
              <Link href="/books">
                <Button className="w-full justify-start" variant="outline" data-testid="button-add-book">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Add New Book
                </Button>
              </Link>
              <Link href="/checkouts">
                <Button className="w-full justify-start" variant="outline" data-testid="button-checkout-book">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Checkout Book
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
