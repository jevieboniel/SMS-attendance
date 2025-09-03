import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription } from "./ui/alert";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { User, DollarSign, Calendar, AlertTriangle, CheckCircle, CreditCard, Bell } from "lucide-react";

export function StudentPortal() {
  const [studentId, setStudentId] = useState("2024-001");
  
  // Mock student data
  const studentData = {
    id: "2024-001",
    name: "Maria Santos",
    course: "BSIT",
    year: "3rd Year",
    email: "maria.santos@tmc.edu.ph",
    phone: "+63 912 345 6789",
    avatar: "MS"
  };

  const studentFines = [
    {
      id: 1,
      violation: "Late Attendance",
      description: "Arrived 30 minutes late to mandatory assembly",
      amount: 50,
      dateFined: "2024-12-01",
      dueDate: "2024-12-15",
      status: "Pending"
    },
    {
      id: 2,
      violation: "Uniform Violation",
      description: "Missing school ID during inspection",
      amount: 100,
      dateFined: "2024-11-20",
      dueDate: "2024-12-04",
      status: "Paid",
      paidDate: "2024-11-25"
    }
  ];

  const studentContributions = [
    {
      id: 1,
      project: "Intramurals 2024",
      amountPaid: 500,
      requiredAmount: 500,
      datePaid: "2024-12-01",
      dueDate: "2024-12-15",
      status: "Paid",
      paymentMethod: "GCash"
    },
    {
      id: 2,
      project: "Christmas Party",
      amountPaid: 300,
      requiredAmount: 400,
      datePaid: "2024-12-05",
      dueDate: "2024-12-18",
      status: "Partial",
      paymentMethod: "Cash"
    },
    {
      id: 3,
      project: "Graduation Ball",
      amountPaid: 0,
      requiredAmount: 800,
      datePaid: null,
      dueDate: "2024-12-20",
      status: "Pending",
      paymentMethod: null
    }
  ];

  const attendanceHistory = [
    {
      id: 1,
      eventName: "Academic Recognition Day",
      date: "2024-11-15",
      checkIn: "9:15 AM",
      checkOut: "12:00 PM",
      status: "Present"
    },
    {
      id: 2,
      eventName: "Intramurals 2024",
      date: "2024-12-15",
      checkIn: "8:30 AM",
      checkOut: "",
      status: "Present"
    },
    {
      id: 3,
      eventName: "Community Service",
      date: "2024-11-08",
      checkIn: "",
      checkOut: "",
      status: "Absent"
    }
  ];

  const notifications = [
    {
      id: 1,
      type: "payment",
      title: "Payment Reminder",
      message: "Christmas Party contribution (₱100 remaining) is due on Dec 18, 2024",
      date: "2024-12-10",
      urgent: true
    },
    {
      id: 2,
      type: "event",
      title: "Upcoming Event",
      message: "Clean-up Drive registration is now open. Register before Jan 5, 2025",
      date: "2024-12-08",
      urgent: false
    },
    {
      id: 3,
      type: "fine",
      title: "Fine Payment Due",
      message: "Late attendance fine (₱50) is due on Dec 15, 2024",
      date: "2024-12-05",
      urgent: true
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
      case "Present": return "bg-green-100 text-green-800";
      case "Partial": return "bg-yellow-100 text-yellow-800";
      case "Pending": return "bg-red-100 text-red-800";
      case "Absent": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const totalFines = studentFines.reduce((sum, fine) => sum + fine.amount, 0);
  const paidFines = studentFines.filter(fine => fine.status === "Paid").reduce((sum, fine) => sum + fine.amount, 0);
  const pendingFines = totalFines - paidFines;

  const totalContributions = studentContributions.reduce((sum, contrib) => sum + contrib.amountPaid, 0);
  const requiredContributions = studentContributions.reduce((sum, contrib) => sum + contrib.requiredAmount, 0);
  const pendingContributions = requiredContributions - totalContributions;

  const attendanceRate = attendanceHistory.length > 0 
    ? Math.round((attendanceHistory.filter(a => a.status === "Present").length / attendanceHistory.length) * 100)
    : 0;

  const urgentNotifications = notifications.filter(n => n.urgent).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-school-blue">Student Portal</h1>
        <p className="text-gray-600">View your fines, contributions, and attendance history</p>
      </div>

      {/* Student Info Card */}
      <Card className="border-school-blue">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-20 w-20">
              <AvatarFallback className="bg-school-blue text-white text-xl">
                {studentData.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-school-blue">{studentData.name}</h2>
              <p className="text-gray-600">{studentData.course} • {studentData.year}</p>
              <p className="text-sm text-gray-500">Student ID: {studentData.id}</p>
            </div>
            <div className="text-right">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Attendance Rate</p>
                  <p className="text-2xl font-bold text-green-600">{attendanceRate}%</p>
                </div>
                <div>
                  <p className="text-gray-600">Compliance</p>
                  <p className="text-2xl font-bold text-school-blue">Good</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Urgent Notifications */}
      {urgentNotifications > 0 && (
        <Alert className="border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            You have {urgentNotifications} urgent notification{urgentNotifications > 1 ? 's' : ''} requiring immediate attention.
          </AlertDescription>
        </Alert>
      )}

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Fines</p>
                <p className="text-2xl font-bold text-red-600">₱{pendingFines}</p>
              </div>
              <DollarSign className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Contributions</p>
                <p className="text-2xl font-bold text-yellow-600">₱{pendingContributions}</p>
              </div>
              <CreditCard className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Events Attended</p>
                <p className="text-2xl font-bold text-green-600">
                  {attendanceHistory.filter(a => a.status === "Present").length}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-school-blue">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Paid</p>
                <p className="text-2xl font-bold text-school-blue">₱{paidFines + totalContributions}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-school-blue" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="fines" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="fines">My Fines</TabsTrigger>
          <TabsTrigger value="contributions">Contributions</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="fines" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-school-blue">My Fines</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Violation</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Date Fined</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentFines.map((fine) => (
                      <TableRow key={fine.id}>
                        <TableCell className="font-medium">{fine.violation}</TableCell>
                        <TableCell>{fine.description}</TableCell>
                        <TableCell>₱{fine.amount}</TableCell>
                        <TableCell>{fine.dateFined}</TableCell>
                        <TableCell>{fine.dueDate}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(fine.status)}>
                            {fine.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {fine.status === "Pending" && (
                            <Button size="sm" className="bg-school-blue hover:bg-school-dark-blue">
                              Pay Now
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contributions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-school-blue">My Contributions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                {studentContributions.map((contribution) => (
                  <div key={contribution.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">{contribution.project}</h3>
                        <p className="text-sm text-gray-600">Due: {contribution.dueDate}</p>
                      </div>
                      <Badge className={getStatusColor(contribution.status)}>
                        {contribution.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>₱{contribution.amountPaid.toLocaleString()}</span>
                        <span>₱{contribution.requiredAmount.toLocaleString()}</span>
                      </div>
                      <Progress value={(contribution.amountPaid / contribution.requiredAmount) * 100} className="h-2" />
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-600">
                          {((contribution.amountPaid / contribution.requiredAmount) * 100).toFixed(1)}% complete
                        </span>
                        {contribution.status !== "Paid" && (
                          <Button size="sm" className="bg-school-blue hover:bg-school-dark-blue">
                            Pay ₱{contribution.requiredAmount - contribution.amountPaid}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-school-blue">Attendance History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Check In</TableHead>
                      <TableHead>Check Out</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendanceHistory.map((attendance) => (
                      <TableRow key={attendance.id}>
                        <TableCell className="font-medium">{attendance.eventName}</TableCell>
                        <TableCell>{attendance.date}</TableCell>
                        <TableCell>{attendance.checkIn || "-"}</TableCell>
                        <TableCell>{attendance.checkOut || "-"}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(attendance.status)}>
                            {attendance.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-school-blue">Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className={`p-4 border rounded-lg ${notification.urgent ? 'border-red-200 bg-red-50' : 'border-gray-200'}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${notification.urgent ? 'bg-red-100' : 'bg-blue-100'}`}>
                        <Bell className={`h-4 w-4 ${notification.urgent ? 'text-red-600' : 'text-blue-600'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium">{notification.title}</h3>
                          <span className="text-xs text-gray-500">{notification.date}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                        {notification.urgent && (
                          <Badge className="mt-2 bg-red-100 text-red-800">Urgent</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}