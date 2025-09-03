import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Download, FileText, TrendingUp, DollarSign, Users, Calendar } from "lucide-react";

export function Reports() {
  // Mock data for charts
  const monthlyFinesData = [
    { month: "Sep", amount: 15000, count: 45 },
    { month: "Oct", amount: 18500, count: 52 },
    { month: "Nov", amount: 22000, count: 38 },
    { month: "Dec", amount: 25000, count: 41 }
  ];

  const contributionsData = [
    { project: "Intramurals", collected: 45000, target: 50000 },
    { project: "Christmas Party", collected: 65000, target: 80000 },
    { project: "Graduation Ball", collected: 85000, target: 120000 },
    { project: "Community Outreach", collected: 28000, target: 30000 }
  ];

  const attendanceData = [
    { event: "Academic Day", expected: 200, actual: 185 },
    { event: "Sports Fest", expected: 300, actual: 248 },
    { event: "Cultural Night", expected: 250, actual: 210 },
    { event: "Science Fair", expected: 180, actual: 165 }
  ];

  const violationTypeData = [
    { name: "Late Attendance", value: 35, color: "#1e3a8a" },
    { name: "Uniform Violation", value: 25, color: "#f59e0b" },
    { name: "Missed Activity", value: 20, color: "#ef4444" },
    { name: "Disruption", value: 12, color: "#10b981" },
    { name: "Other", value: 8, color: "#6b7280" }
  ];

  const complianceData = [
    { course: "BSIT", compliant: 85, nonCompliant: 15 },
    { course: "BSBA", compliant: 78, nonCompliant: 22 },
    { course: "BEED", compliant: 92, nonCompliant: 8 },
    { course: "BSN", compliant: 88, nonCompliant: 12 }
  ];

  const reportTypes = [
    {
      title: "Monthly Fines Report",
      description: "Detailed breakdown of fines collected by month, violation type, and student status",
      icon: DollarSign,
      color: "text-school-blue"
    },
    {
      title: "Contribution Summary",
      description: "Project contributions, collection progress, and financial overview",
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      title: "Attendance Analytics",
      description: "Event attendance rates, participation trends, and compliance metrics",
      icon: Users,
      color: "text-yellow-600"
    },
    {
      title: "Compliance Overview",
      description: "Student compliance rates, violation trends, and behavioral analytics",
      icon: FileText,
      color: "text-purple-600"
    },
    {
      title: "Financial Summary",
      description: "Complete financial overview including fines, contributions, and expenses",
      icon: DollarSign,
      color: "text-school-gold"
    },
    {
      title: "Event Performance",
      description: "Event success metrics, attendance analysis, and budget utilization",
      icon: Calendar,
      color: "text-blue-600"
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-school-blue">Reports & Analytics</h1>
        <p className="text-gray-600">Generate and download detailed reports for fines, contributions, and attendance</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-school-blue">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-school-blue">Generate Report</h3>
                <p className="text-sm text-gray-600">Create custom reports</p>
              </div>
              <Button className="bg-school-blue hover:bg-school-dark-blue">
                <FileText className="h-4 w-4 mr-2" />
                New Report
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-green-600">Export Data</h3>
                <p className="text-sm text-gray-600">Download raw data</p>
              </div>
              <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-school-gold">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-school-gold">Schedule Reports</h3>
                <p className="text-sm text-gray-600">Automated reporting</p>
              </div>
              <Button variant="outline" className="border-school-gold text-school-gold hover:bg-yellow-50">
                <Calendar className="h-4 w-4 mr-2" />
                Schedule
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="fines">Fines</TabsTrigger>
          <TabsTrigger value="contributions">Contributions</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Report Templates */}
          <Card>
            <CardHeader>
              <CardTitle className="text-school-blue">Report Templates</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reportTypes.map((report, index) => (
                  <div key={index} className="p-4 border rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <report.icon className={`h-6 w-6 ${report.color}`} />
                      <Button size="sm" variant="outline">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                    <h3 className="font-medium mb-2">{report.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{report.description}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-school-blue hover:bg-school-dark-blue">
                        Generate
                      </Button>
                      <Button size="sm" variant="outline">
                        Preview
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-school-blue">₱125,300</div>
                <p className="text-sm text-gray-600">Total Collections</p>
                <Badge className="mt-2 bg-green-100 text-green-800">+15% this month</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-red-600">18</div>
                <p className="text-sm text-gray-600">Pending Fines</p>
                <Badge className="mt-2 bg-red-100 text-red-800">-5 from last week</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">94%</div>
                <p className="text-sm text-gray-600">Compliance Rate</p>
                <Badge className="mt-2 bg-green-100 text-green-800">+2% this month</Badge>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">85%</div>
                <p className="text-sm text-gray-600">Avg Attendance</p>
                <Badge className="mt-2 bg-blue-100 text-blue-800">Stable</Badge>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="fines" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Fines Collection</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={monthlyFinesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="amount" fill="#1e3a8a" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Violation Types Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={violationTypeData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {violationTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Compliance by Course</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={complianceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="course" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="compliant" stackId="a" fill="#10b981" />
                  <Bar dataKey="nonCompliant" stackId="a" fill="#ef4444" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contributions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Project Contribution Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={contributionsData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="project" type="category" width={100} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="collected" fill="#10b981" />
                  <Bar dataKey="target" fill="#e5e7eb" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Collection Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={monthlyFinesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="amount" stroke="#1e3a8a" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Export Options</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Report Period</label>
                  <Select defaultValue="current-month">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="current-month">Current Month</SelectItem>
                      <SelectItem value="last-month">Last Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                      <SelectItem value="year">This Year</SelectItem>
                      <SelectItem value="custom">Custom Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Button className="w-full bg-school-blue hover:bg-school-dark-blue">
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF Report
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export to Excel
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Export to CSV
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Event Attendance Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="event" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="expected" fill="#e5e7eb" />
                  <Bar dataKey="actual" fill="#1e3a8a" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">85.2%</div>
                <p className="text-sm text-gray-600">Average Attendance Rate</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">1,248</div>
                <p className="text-sm text-gray-600">Total Event Attendees</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-school-gold">12</div>
                <p className="text-sm text-gray-600">Events This Semester</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}