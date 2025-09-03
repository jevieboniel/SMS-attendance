import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Users, DollarSign, Calendar, AlertTriangle, TrendingUp, CheckCircle } from "lucide-react";

export function Dashboard() {
  const dashboardStats = {
    totalFines: 45750,
    pendingFines: 18,
    totalContributions: 125300,
    todayAttendance: 248,
    totalStudents: 312,
    upcomingEvents: 3
  };

  const recentFines = [
    { name: "Maria Santos", violation: "Late Attendance", amount: 50, status: "Pending" },
    { name: "John Dela Cruz", violation: "Uniform Violation", amount: 100, status: "Paid" },
    { name: "Ana Rodriguez", violation: "Missed Activity", amount: 75, status: "Pending" }
  ];

  const upcomingEvents = [
    { name: "Intramurals 2024", date: "Dec 15, 2024", expectedAttendees: 300 },
    { name: "Christmas Party", date: "Dec 20, 2024", expectedAttendees: 280 },
    { name: "Clean-up Drive", date: "Jan 8, 2025", expectedAttendees: 150 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-school-blue">Dashboard</h1>
        <p className="text-gray-600">Welcome to Trinidad Municipal College SSG Management System</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-school-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Collected Fines</CardTitle>
            <DollarSign className="h-4 w-4 text-school-gold" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-school-blue">₱{dashboardStats.totalFines.toLocaleString()}</div>
            <p className="text-xs text-gray-600">+12% from last month</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-school-gold">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Fines</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">{dashboardStats.pendingFines}</div>
            <p className="text-xs text-gray-600">Students with unpaid fines</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Contributions</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">₱{dashboardStats.totalContributions.toLocaleString()}</div>
            <p className="text-xs text-gray-600">+8% from last month</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-school-blue">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Event Attendance Today</CardTitle>
            <Users className="h-4 w-4 text-school-blue" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-school-blue">{dashboardStats.todayAttendance}</div>
            <div className="mt-2">
              <Progress value={(dashboardStats.todayAttendance / dashboardStats.totalStudents) * 100} className="h-2" />
              <p className="text-xs text-gray-600 mt-1">{dashboardStats.todayAttendance}/{dashboardStats.totalStudents} students</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-school-gold">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Events</CardTitle>
            <Calendar className="h-4 w-4 text-school-gold" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-school-gold">{dashboardStats.upcomingEvents}</div>
            <p className="text-xs text-gray-600">Events this month</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">94%</div>
            <p className="text-xs text-gray-600">Student compliance this semester</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-school-blue">Recent Fines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentFines.map((fine, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{fine.name}</p>
                    <p className="text-sm text-gray-600">{fine.violation}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">₱{fine.amount}</p>
                    <Badge variant={fine.status === "Paid" ? "default" : "destructive"}>
                      {fine.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-school-blue">Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-school-light-blue rounded-lg">
                  <div>
                    <p className="font-medium text-school-blue">{event.name}</p>
                    <p className="text-sm text-gray-600">{event.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{event.expectedAttendees} expected</p>
                    <Badge variant="outline" className="border-school-blue text-school-blue">
                      Upcoming
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}