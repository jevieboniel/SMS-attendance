import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "./ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription } from "./ui/alert";
import { Search, UserCheck, UserX, Calendar, Clock, QrCode, Camera, Download, Copy, CheckCircle } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function AttendanceChecker() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedEvent, setSelectedEvent] = useState("intramurals");
  const [qrCodeDialogOpen, setQrCodeDialogOpen] = useState(false);
  const [scannerDialogOpen, setScannerDialogOpen] = useState(false);
  const [scannedStudentId, setScannedStudentId] = useState("");
  const [scanMode, setScanMode] = useState<"checkin" | "checkout">("checkin");
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const events = [
    { id: "intramurals", name: "Intramurals 2024", date: "Dec 15, 2024", time: "8:00 AM - 5:00 PM" },
    { id: "christmas", name: "Christmas Party", date: "Dec 20, 2024", time: "2:00 PM - 8:00 PM" },
    { id: "cleanup", name: "Clean-up Drive", date: "Jan 8, 2025", time: "7:00 AM - 12:00 PM" }
  ];

  const [attendanceData, setAttendanceData] = useState([
    { id: 1, studentId: "2024-001", name: "Maria Santos", course: "BSIT", checkIn: "8:15 AM", checkOut: "", status: "Present" },
    { id: 2, studentId: "2024-002", name: "John Dela Cruz", course: "BSBA", checkIn: "8:30 AM", checkOut: "5:00 PM", status: "Complete" },
    { id: 3, studentId: "2024-003", name: "Ana Rodriguez", course: "BEED", checkIn: "", checkOut: "", status: "Absent" },
    { id: 4, studentId: "2024-004", name: "Mark Gonzales", course: "BSIT", checkIn: "9:00 AM", checkOut: "", status: "Present" },
    { id: 5, studentId: "2024-005", name: "Sarah Reyes", course: "BSBA", checkIn: "8:45 AM", checkOut: "4:30 PM", status: "Complete" },
    { id: 6, studentId: "2024-006", name: "Miguel Torres", course: "BEED", checkIn: "", checkOut: "", status: "Absent" }
  ]);

  const handleCheckIn = (studentId: number) => {
    setAttendanceData(prev => prev.map(student => 
      student.id === studentId 
        ? { ...student, checkIn: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), status: "Present" }
        : student
    ));
  };

  const handleCheckOut = (studentId: number) => {
    setAttendanceData(prev => prev.map(student => 
      student.id === studentId 
        ? { ...student, checkOut: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}), status: "Complete" }
        : student
    ));
  };

  // QR Code generation function
  const generateQRCode = (data: string) => {
    // Simple QR code-like pattern generator for demonstration
    const size = 200;
    const modules = 25;
    const moduleSize = size / modules;
    
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return '';
    
    // Fill background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    
    // Create a pattern based on the data
    ctx.fillStyle = '#000000';
    const hash = data.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    
    for (let i = 0; i < modules; i++) {
      for (let j = 0; j < modules; j++) {
        const shouldFill = (hash + i * j) % 3 === 0;
        if (shouldFill || (i < 7 && j < 7) || (i < 7 && j > 17) || (i > 17 && j < 7)) {
          ctx.fillRect(i * moduleSize, j * moduleSize, moduleSize, moduleSize);
        }
      }
    }
    
    return canvas.toDataURL();
  };

  const downloadQRCode = () => {
    const currentEvent = events.find(event => event.id === selectedEvent);
    if (!currentEvent) return;
    
    const qrData = `TMC_EVENT:${currentEvent.id}:${currentEvent.name}:${Date.now()}`;
    const qrCodeUrl = generateQRCode(qrData);
    
    const link = document.createElement('a');
    link.download = `${currentEvent.name.replace(/\s+/g, '_')}_QR.png`;
    link.href = qrCodeUrl;
    link.click();
    
    toast("QR Code downloaded successfully!");
  };

  const copyEventLink = () => {
    const currentEvent = events.find(event => event.id === selectedEvent);
    if (!currentEvent) return;
    
    const eventLink = `https://tmc-ssg.app/attend/${currentEvent.id}`;
    navigator.clipboard.writeText(eventLink).then(() => {
      toast("Event link copied to clipboard!");
    });
  };

  const handleQRScan = () => {
    // Simulated QR scanning - in real app, this would use camera
    if (scannedStudentId.trim()) {
      const student = attendanceData.find(s => s.studentId === scannedStudentId.trim());
      if (student) {
        if (scanMode === "checkin") {
          handleCheckIn(student.id);
          toast(`${student.name} checked in successfully!`);
        } else {
          handleCheckOut(student.id);
          toast(`${student.name} checked out successfully!`);
        }
        setScannedStudentId("");
        setScannerDialogOpen(false);
      } else {
        toast("Student ID not found!");
      }
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      toast("Camera access denied or not available");
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const filteredData = attendanceData.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.course.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentEvent = events.find(event => event.id === selectedEvent);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Complete": return "bg-green-100 text-green-800";
      case "Present": return "bg-blue-100 text-blue-800";
      case "Absent": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const presentCount = attendanceData.filter(s => s.status === "Present" || s.status === "Complete").length;
  const absentCount = attendanceData.filter(s => s.status === "Absent").length;
  const completeCount = attendanceData.filter(s => s.status === "Complete").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-school-blue">Attendance Checker</h1>
        <p className="text-gray-600">Monitor and manage event attendance</p>
      </div>

      {/* Event Selection with QR Code */}
      <Card className="border-school-blue">
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-school-blue">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Event Selection
            </div>
            <div className="flex gap-2">
              <Dialog open={qrCodeDialogOpen} onOpenChange={setQrCodeDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="border-school-blue text-school-blue hover:bg-school-blue hover:text-white">
                    <QrCode className="h-4 w-4 mr-2" />
                    QR Code
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Event QR Code</DialogTitle>
                    <DialogDescription>
                      Generate and share QR code for event attendance
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    {currentEvent && (
                      <>
                        <div className="text-center">
                          <div className="bg-white p-4 rounded-lg border inline-block">
                            <img 
                              src={generateQRCode(`TMC_EVENT:${currentEvent.id}:${currentEvent.name}:${Date.now()}`)}
                              alt="Event QR Code"
                              className="w-48 h-48"
                            />
                          </div>
                          <p className="text-sm text-gray-600 mt-2">{currentEvent.name}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={downloadQRCode} className="flex-1 bg-school-blue hover:bg-school-dark-blue">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                          <Button onClick={copyEventLink} variant="outline" className="flex-1">
                            <Copy className="h-4 w-4 mr-2" />
                            Copy Link
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
              
              <Dialog open={scannerDialogOpen} onOpenChange={(open) => {
                setScannerDialogOpen(open);
                if (!open) stopCamera();
                else startCamera();
              }}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-school-gold hover:bg-yellow-600">
                    <Camera className="h-4 w-4 mr-2" />
                    Scan QR
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>QR Code Scanner</DialogTitle>
                    <DialogDescription>
                      Scan student QR codes for quick attendance marking
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Tabs value={scanMode} onValueChange={(value: any) => setScanMode(value)}>
                      <TabsList className="w-full">
                        <TabsTrigger value="checkin" className="flex-1">Check In</TabsTrigger>
                        <TabsTrigger value="checkout" className="flex-1">Check Out</TabsTrigger>
                      </TabsList>
                    </Tabs>
                    
                    <div className="space-y-3">
                      <div className="bg-gray-100 rounded-lg p-4 aspect-square flex items-center justify-center">
                        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover rounded" />
                        <canvas ref={canvasRef} className="hidden" />
                        {!videoRef.current?.srcObject && (
                          <div className="text-center text-gray-500">
                            <Camera className="h-12 w-12 mx-auto mb-2" />
                            <p>Camera will appear here</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="text-center text-sm text-gray-600">
                        Or manually enter Student ID
                      </div>
                      
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter Student ID (e.g., 2024-001)"
                          value={scannedStudentId}
                          onChange={(e) => setScannedStudentId(e.target.value)}
                          className="flex-1"
                        />
                        <Button onClick={handleQRScan} className="bg-school-blue hover:bg-school-dark-blue">
                          <CheckCircle className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Select Event</label>
              <Select value={selectedEvent} onValueChange={setSelectedEvent}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {events.map(event => (
                    <SelectItem key={event.id} value={event.id}>
                      {event.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {currentEvent && (
              <div className="bg-school-light-blue p-4 rounded-lg">
                <h3 className="font-medium text-school-blue">{currentEvent.name}</h3>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {currentEvent.date}
                </p>
                <p className="text-sm text-gray-600 flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {currentEvent.time}
                </p>
              </div>
            )}
          </div>
          
          <Alert className="mt-4 border-school-gold bg-yellow-50">
            <QrCode className="h-4 w-4" />
            <AlertDescription>
              Generate QR codes for events to allow quick attendance marking. Students can scan QR codes or administrators can scan student QR codes for instant check-in/check-out.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Attendance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-school-blue">{attendanceData.length}</div>
            <p className="text-sm text-gray-600">Total Students</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-green-600">{presentCount}</div>
            <p className="text-sm text-gray-600">Present</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-red-600">{absentCount}</div>
            <p className="text-sm text-gray-600">Absent</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-2xl font-bold text-school-gold">{completeCount}</div>
            <p className="text-sm text-gray-600">Complete</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="text-school-blue">Student Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by name, student ID, or course..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Course</TableHead>
                  <TableHead>Check In</TableHead>
                  <TableHead>Check Out</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.studentId}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.course}</TableCell>
                    <TableCell>{student.checkIn || "-"}</TableCell>
                    <TableCell>{student.checkOut || "-"}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(student.status)}>
                        {student.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        {!student.checkIn && (
                          <Button
                            size="sm"
                            onClick={() => handleCheckIn(student.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <UserCheck className="h-4 w-4 mr-1" />
                            Check In
                          </Button>
                        )}
                        {student.checkIn && !student.checkOut && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleCheckOut(student.id)}
                            className="border-school-blue text-school-blue hover:bg-school-blue hover:text-white"
                          >
                            <UserX className="h-4 w-4 mr-1" />
                            Check Out
                          </Button>
                        )}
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