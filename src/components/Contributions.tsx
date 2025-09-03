import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Progress } from "./ui/progress";
import { Search, Plus, DollarSign, Target, TrendingUp, Calendar } from "lucide-react";

export function Contributions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [projectFilter, setProjectFilter] = useState("all");

  const [contributionsData, setContributionsData] = useState([
    {
      id: 1,
      studentId: "2024-001",
      name: "Maria Santos",
      course: "BSIT",
      project: "Intramurals 2024",
      amount: 500,
      requiredAmount: 500,
      datePaid: "2024-12-01",
      dueDate: "2024-12-15",
      status: "Paid",
      paymentMethod: "Cash"
    },
    {
      id: 2,
      studentId: "2024-002",
      name: "John Dela Cruz",
      course: "BSBA",
      project: "Christmas Party",
      amount: 300,
      requiredAmount: 400,
      datePaid: "2024-12-05",
      dueDate: "2024-12-18",
      status: "Partial",
      paymentMethod: "GCash"
    },
    {
      id: 3,
      studentId: "2024-003",
      name: "Ana Rodriguez",
      course: "BEED",
      project: "Graduation Ball",
      amount: 0,
      requiredAmount: 800,
      datePaid: null,
      dueDate: "2024-12-20",
      status: "Pending",
      paymentMethod: null
    },
    {
      id: 4,
      studentId: "2024-004",
      name: "Mark Gonzales",
      course: "BSIT",
      project: "Intramurals 2024",
      amount: 500,
      requiredAmount: 500,
      datePaid: "2024-11-28",
      dueDate: "2024-12-15",
      status: "Paid",
      paymentMethod: "Bank Transfer"
    },
    {
      id: 5,
      studentId: "2024-005",
      name: "Sarah Reyes",
      course: "BSBA",
      project: "Community Outreach",
      amount: 150,
      requiredAmount: 200,
      datePaid: "2024-12-03",
      dueDate: "2024-12-25",
      status: "Partial",
      paymentMethod: "Cash"
    }
  ]);

  const [newContribution, setNewContribution] = useState({
    studentId: "",
    name: "",
    course: "",
    project: "",
    amount: "",
    paymentMethod: ""
  });

  const projects = [
    { name: "Intramurals 2024", target: 50000, deadline: "2024-12-15" },
    { name: "Christmas Party", target: 80000, deadline: "2024-12-18" },
    { name: "Graduation Ball", target: 120000, deadline: "2024-12-20" },
    { name: "Community Outreach", target: 30000, deadline: "2024-12-25" },
    { name: "Campus Improvement", target: 100000, deadline: "2025-01-30" }
  ];

  const paymentMethods = ["Cash", "GCash", "Bank Transfer", "PayMaya"];

  const handleAddContribution = () => {
    if (newContribution.studentId && newContribution.name && newContribution.project && newContribution.amount) {
      const contribution = {
        id: contributionsData.length + 1,
        ...newContribution,
        amount: parseInt(newContribution.amount),
        requiredAmount: getRequiredAmount(newContribution.project),
        datePaid: new Date().toISOString().split('T')[0],
        dueDate: getProjectDeadline(newContribution.project),
        status: getContributionStatus(parseInt(newContribution.amount), getRequiredAmount(newContribution.project))
      };
      setContributionsData([...contributionsData, contribution]);
      setNewContribution({ studentId: "", name: "", course: "", project: "", amount: "", paymentMethod: "" });
    }
  };

  const getRequiredAmount = (projectName: string) => {
    const project = projects.find(p => p.name === projectName);
    return project ? 500 : 500; // Default required amount per student
  };

  const getProjectDeadline = (projectName: string) => {
    const project = projects.find(p => p.name === projectName);
    return project ? project.deadline : new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  };

  const getContributionStatus = (amount: number, required: number) => {
    if (amount === 0) return "Pending";
    if (amount >= required) return "Paid";
    return "Partial";
  };

  const filteredContributions = contributionsData.filter(contribution => {
    const matchesSearch = contribution.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contribution.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contribution.project.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || contribution.status.toLowerCase() === statusFilter;
    const matchesProject = projectFilter === "all" || contribution.project === projectFilter;
    
    return matchesSearch && matchesStatus && matchesProject;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid": return "bg-green-100 text-green-800";
      case "Partial": return "bg-yellow-100 text-yellow-800";
      case "Pending": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const totalCollected = contributionsData.reduce((sum, c) => sum + c.amount, 0);
  const paidCount = contributionsData.filter(c => c.status === "Paid").length;
  const partialCount = contributionsData.filter(c => c.status === "Partial").length;
  const pendingCount = contributionsData.filter(c => c.status === "Pending").length;

  const getProjectSummary = () => {
    return projects.map(project => {
      const projectContributions = contributionsData.filter(c => c.project === project.name);
      const collected = projectContributions.reduce((sum, c) => sum + c.amount, 0);
      const progress = (collected / project.target) * 100;
      
      return {
        ...project,
        collected,
        progress: Math.min(progress, 100),
        contributors: projectContributions.length
      };
    });
  };

  const projectSummary = getProjectSummary();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-school-blue">Contributions Management</h1>
          <p className="text-gray-600">Track student contributions for events and projects</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-school-blue hover:bg-school-dark-blue">
              <Plus className="h-4 w-4 mr-2" />
              Record Payment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Record New Contribution</DialogTitle>
              <DialogDescription>
                Record a student's payment for an event or project contribution.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="studentId">Student ID</Label>
                  <Input
                    id="studentId"
                    value={newContribution.studentId}
                    onChange={(e) => setNewContribution({...newContribution, studentId: e.target.value})}
                    placeholder="2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="course">Course</Label>
                  <Input
                    id="course"
                    value={newContribution.course}
                    onChange={(e) => setNewContribution({...newContribution, course: e.target.value})}
                    placeholder="BSIT"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="name">Student Name</Label>
                <Input
                  id="name"
                  value={newContribution.name}
                  onChange={(e) => setNewContribution({...newContribution, name: e.target.value})}
                  placeholder="Student Name"
                />
              </div>
              <div>
                <Label htmlFor="project">Project/Event</Label>
                <Select value={newContribution.project} onValueChange={(value) => setNewContribution({...newContribution, project: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project" />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map(project => (
                      <SelectItem key={project.name} value={project.name}>{project.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="amount">Amount (₱)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={newContribution.amount}
                  onChange={(e) => setNewContribution({...newContribution, amount: e.target.value})}
                  placeholder="500"
                />
              </div>
              <div>
                <Label htmlFor="paymentMethod">Payment Method</Label>
                <Select value={newContribution.paymentMethod} onValueChange={(value) => setNewContribution({...newContribution, paymentMethod: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethods.map(method => (
                      <SelectItem key={method} value={method}>{method}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddContribution} className="w-full bg-school-blue hover:bg-school-dark-blue">
                Record Contribution
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-school-blue">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Collected</p>
                <p className="text-2xl font-bold text-school-blue">₱{totalCollected.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-school-blue" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Fully Paid</p>
                <p className="text-2xl font-bold text-green-600">{paidCount}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Partial Payment</p>
                <p className="text-2xl font-bold text-yellow-600">{partialCount}</p>
              </div>
              <Target className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-red-600">{pendingCount}</p>
              </div>
              <Calendar className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="text-school-blue">Project Collection Progress</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projectSummary.map((project, index) => (
              <div key={index} className="p-4 border rounded-lg bg-school-light-blue">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-school-blue">{project.name}</h3>
                  <Badge variant="outline" className="text-xs">
                    {project.contributors} contributors
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>₱{project.collected.toLocaleString()}</span>
                    <span>₱{project.target.toLocaleString()}</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>{project.progress.toFixed(1)}% complete</span>
                    <span>Due: {project.deadline}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contributions Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-school-blue">Student Contributions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, student ID, or project..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="partial">Partial</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by project" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                {projects.map(project => (
                  <SelectItem key={project.name} value={project.name}>{project.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Amount Paid</TableHead>
                  <TableHead>Required</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Date Paid</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContributions.map((contribution) => (
                  <TableRow key={contribution.id}>
                    <TableCell className="font-medium">{contribution.studentId}</TableCell>
                    <TableCell>{contribution.name}</TableCell>
                    <TableCell>{contribution.course}</TableCell>
                    <TableCell>{contribution.project}</TableCell>
                    <TableCell>₱{contribution.amount.toLocaleString()}</TableCell>
                    <TableCell>₱{contribution.requiredAmount.toLocaleString()}</TableCell>
                    <TableCell>{contribution.paymentMethod || "-"}</TableCell>
                    <TableCell>{contribution.datePaid || "-"}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(contribution.status)}>
                        {contribution.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}