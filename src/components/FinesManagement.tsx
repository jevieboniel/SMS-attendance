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
import { Search, Plus, DollarSign, AlertTriangle, Filter, FileText } from "lucide-react";

export function FinesManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [violationFilter, setViolationFilter] = useState("all");

  const [finesData, setFinesData] = useState([
    {
      id: 1,
      studentId: "2024-001",
      name: "Maria Santos",
      course: "BSIT",
      violation: "Late Attendance",
      description: "Arrived 30 minutes late to mandatory assembly",
      amount: 50,
      dateFined: "2024-12-01",
      dueDate: "2024-12-15",
      status: "Pending",
      paidDate: null
    },
    {
      id: 2,
      studentId: "2024-002",
      name: "John Dela Cruz",
      course: "BSBA",
      violation: "Uniform Violation",
      description: "Improper uniform - missing school ID",
      amount: 100,
      dateFined: "2024-11-28",
      dueDate: "2024-12-12",
      status: "Paid",
      paidDate: "2024-12-10"
    },
    {
      id: 3,
      studentId: "2024-003",
      name: "Ana Rodriguez",
      course: "BEED",
      violation: "Missed Activity",
      description: "Failed to attend community service activity",
      amount: 75,
      dateFined: "2024-12-03",
      dueDate: "2024-12-17",
      status: "Pending",
      paidDate: null
    },
    {
      id: 4,
      studentId: "2024-004",
      name: "Mark Gonzales",
      course: "BSIT",
      violation: "Littering",
      description: "Improper disposal of waste in campus grounds",
      amount: 25,
      dateFined: "2024-12-05",
      dueDate: "2024-12-19",
      status: "Overdue",
      paidDate: null
    },
    {
      id: 5,
      studentId: "2024-005",
      name: "Sarah Reyes",
      course: "BSBA",
      violation: "Disruption",
      description: "Disruptive behavior during SSG meeting",
      amount: 150,
      dateFined: "2024-11-30",
      dueDate: "2024-12-14",
      status: "Paid",
      paidDate: "2024-12-08"
    }
  ]);

  const [newFine, setNewFine] = useState({
    studentId: "",
    name: "",
    course: "",
    violation: "",
    description: "",
    amount: ""
  });

  const violationTypes = [
    "Late Attendance",
    "Uniform Violation", 
    "Missed Activity",
    "Littering",
    "Disruption",
    "Other"
  ];

  const handleAddFine = () => {
    if (newFine.studentId && newFine.name && newFine.violation && newFine.amount) {
      const fine = {
        id: finesData.length + 1,
        ...newFine,
        amount: parseInt(newFine.amount),
        dateFined: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: "Pending",
        paidDate: null
      };
      setFinesData([...finesData, fine]);
      setNewFine({ studentId: "", name: "", course: "", violation: "", description: "", amount: "" });
    }
  };

  const markAsPaid = (id: number) => {
    setFinesData(prev => prev.map(fine => 
      fine.id === id 
        ? { ...fine, status: "Paid", paidDate: new Date().toISOString().split('T')[0] }
        : fine
    ));
  };

  const filteredFines = finesData.filter(fine => {
    const matchesSearch = fine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fine.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fine.violation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || fine.status.toLowerCase() === statusFilter;
    const matchesViolation = violationFilter === "all" || fine.violation === violationFilter;
    
    return matchesSearch && matchesStatus && matchesViolation;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid": return "bg-green-100 text-green-800";
      case "Pending": return "bg-yellow-100 text-yellow-800";
      case "Overdue": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const totalFines = finesData.reduce((sum, fine) => sum + fine.amount, 0);
  const paidFines = finesData.filter(fine => fine.status === "Paid").reduce((sum, fine) => sum + fine.amount, 0);
  const pendingFines = finesData.filter(fine => fine.status === "Pending").length;
  const overdueFines = finesData.filter(fine => fine.status === "Overdue").length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-school-blue">Fines Management</h1>
          <p className="text-gray-600">Track and manage student violations and fines</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-school-blue hover:bg-school-dark-blue">
              <Plus className="h-4 w-4 mr-2" />
              Add Fine
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Fine</DialogTitle>
              <DialogDescription>
                Add a new fine record for a student violation or infraction.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="studentId">Student ID</Label>
                  <Input
                    id="studentId"
                    value={newFine.studentId}
                    onChange={(e) => setNewFine({...newFine, studentId: e.target.value})}
                    placeholder="2024-001"
                  />
                </div>
                <div>
                  <Label htmlFor="course">Course</Label>
                  <Input
                    id="course"
                    value={newFine.course}
                    onChange={(e) => setNewFine({...newFine, course: e.target.value})}
                    placeholder="BSIT"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="name">Student Name</Label>
                <Input
                  id="name"
                  value={newFine.name}
                  onChange={(e) => setNewFine({...newFine, name: e.target.value})}
                  placeholder="Student Name"
                />
              </div>
              <div>
                <Label htmlFor="violation">Violation Type</Label>
                <Select value={newFine.violation} onValueChange={(value) => setNewFine({...newFine, violation: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select violation" />
                  </SelectTrigger>
                  <SelectContent>
                    {violationTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newFine.description}
                  onChange={(e) => setNewFine({...newFine, description: e.target.value})}
                  placeholder="Detailed description of the violation"
                />
              </div>
              <div>
                <Label htmlFor="amount">Fine Amount (₱)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={newFine.amount}
                  onChange={(e) => setNewFine({...newFine, amount: e.target.value})}
                  placeholder="50"
                />
              </div>
              <Button onClick={handleAddFine} className="w-full bg-school-blue hover:bg-school-dark-blue">
                Add Fine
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
                <p className="text-sm font-medium text-gray-600">Total Fines</p>
                <p className="text-2xl font-bold text-school-blue">₱{totalFines.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-school-blue" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Collected</p>
                <p className="text-2xl font-bold text-green-600">₱{paidFines.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{pendingFines}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{overdueFines}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-school-blue">Student Fines</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, student ID, or violation..."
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
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
            <Select value={violationFilter} onValueChange={setViolationFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by violation" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Violations</SelectItem>
                {violationTypes.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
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
                  <TableHead>Violation</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date Fined</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredFines.map((fine) => (
                  <TableRow key={fine.id}>
                    <TableCell className="font-medium">{fine.studentId}</TableCell>
                    <TableCell>{fine.name}</TableCell>
                    <TableCell>{fine.course}</TableCell>
                    <TableCell>{fine.violation}</TableCell>
                    <TableCell>₱{fine.amount}</TableCell>
                    <TableCell>{fine.dateFined}</TableCell>
                    <TableCell>{fine.dueDate}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(fine.status)}>
                        {fine.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {fine.status !== "Paid" && (
                          <Button
                            size="sm"
                            onClick={() => markAsPaid(fine.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Mark Paid
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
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