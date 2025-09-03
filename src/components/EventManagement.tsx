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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Search, Plus, Calendar, Users, MapPin, Clock, Eye, Edit, Trash2 } from "lucide-react";

export function EventManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [eventsData, setEventsData] = useState([
    {
      id: 1,
      name: "Intramurals 2024",
      description: "Annual sports competition for all students",
      date: "2024-12-15",
      time: "8:00 AM - 5:00 PM",
      venue: "School Gymnasium",
      expectedAttendees: 300,
      actualAttendees: 248,
      status: "Ongoing",
      category: "Sports",
      organizer: "SSG Sports Committee",
      budget: 50000,
      expenses: 35000
    },
    {
      id: 2,
      name: "Christmas Party",
      description: "Annual Christmas celebration with performances and games",
      date: "2024-12-20",
      time: "2:00 PM - 8:00 PM",
      venue: "School Auditorium",
      expectedAttendees: 280,
      actualAttendees: null,
      status: "Upcoming",
      category: "Social",
      organizer: "SSG Cultural Committee",
      budget: 80000,
      expenses: 45000
    },
    {
      id: 3,
      name: "Clean-up Drive",
      description: "Community environmental awareness activity",
      date: "2025-01-08",
      time: "7:00 AM - 12:00 PM",
      venue: "Barangay Trinidad Center",
      expectedAttendees: 150,
      actualAttendees: null,
      status: "Upcoming",
      category: "Community Service",
      organizer: "SSG Environmental Committee",
      budget: 15000,
      expenses: 8000
    },
    {
      id: 4,
      name: "Academic Recognition Day",
      description: "Ceremony to honor academic achievers",
      date: "2024-11-15",
      time: "9:00 AM - 12:00 PM",
      venue: "School Auditorium",
      expectedAttendees: 200,
      actualAttendees: 185,
      status: "Completed",
      category: "Academic",
      organizer: "SSG Academic Committee",
      budget: 25000,
      expenses: 22000
    },
    {
      id: 5,
      name: "Graduation Ball",
      description: "Formal dinner and dance for graduating students",
      date: "2025-03-15",
      time: "6:00 PM - 12:00 AM",
      venue: "Grand Ballroom Hotel",
      expectedAttendees: 120,
      actualAttendees: null,
      status: "Planning",
      category: "Formal",
      organizer: "SSG Senior Committee",
      budget: 150000,
      expenses: 60000
    }
  ]);

  const [newEvent, setNewEvent] = useState({
    name: "",
    description: "",
    date: "",
    time: "",
    venue: "",
    expectedAttendees: "",
    category: "",
    organizer: "",
    budget: ""
  });

  const categories = ["Academic", "Sports", "Social", "Community Service", "Formal", "Other"];
  const organizers = ["SSG Academic Committee", "SSG Sports Committee", "SSG Cultural Committee", "SSG Environmental Committee", "SSG Senior Committee"];

  const handleAddEvent = () => {
    if (newEvent.name && newEvent.date && newEvent.venue) {
      const event = {
        id: eventsData.length + 1,
        ...newEvent,
        expectedAttendees: parseInt(newEvent.expectedAttendees) || 0,
        budget: parseInt(newEvent.budget) || 0,
        actualAttendees: null,
        status: "Planning",
        expenses: 0
      };
      setEventsData([...eventsData, event]);
      setNewEvent({
        name: "",
        description: "",
        date: "",
        time: "",
        venue: "",
        expectedAttendees: "",
        category: "",
        organizer: "",
        budget: ""
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-green-100 text-green-800";
      case "Ongoing": return "bg-blue-100 text-blue-800";
      case "Upcoming": return "bg-yellow-100 text-yellow-800";
      case "Planning": return "bg-purple-100 text-purple-800";
      case "Cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getEventsByStatus = (status: string) => {
    if (status === "all") return eventsData;
    return eventsData.filter(event => event.status.toLowerCase() === status);
  };

  const filteredEvents = eventsData.filter(event => {
    const matchesSearch = event.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || event.status.toLowerCase() === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const upcomingEvents = getEventsByStatus("upcoming");
  const ongoingEvents = getEventsByStatus("ongoing");
  const completedEvents = getEventsByStatus("completed");
  const totalBudget = eventsData.reduce((sum, event) => sum + event.budget, 0);
  const totalExpenses = eventsData.reduce((sum, event) => sum + event.expenses, 0);
  const avgAttendance = completedEvents.length > 0 
    ? Math.round(completedEvents.reduce((sum, event) => sum + (event.actualAttendees || 0), 0) / completedEvents.length)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-school-blue">Event Management</h1>
          <p className="text-gray-600">Organize and track SSG events and activities</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-school-blue hover:bg-school-dark-blue">
              <Plus className="h-4 w-4 mr-2" />
              Create Event
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Event</DialogTitle>
              <DialogDescription>
                Create a new SSG event or activity with details and budget information.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              <div>
                <Label htmlFor="eventName">Event Name</Label>
                <Input
                  id="eventName"
                  value={newEvent.name}
                  onChange={(e) => setNewEvent({...newEvent, name: e.target.value})}
                  placeholder="Event name"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  placeholder="Event description"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                    placeholder="9:00 AM - 5:00 PM"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="venue">Venue</Label>
                <Input
                  id="venue"
                  value={newEvent.venue}
                  onChange={(e) => setNewEvent({...newEvent, venue: e.target.value})}
                  placeholder="Event venue"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expectedAttendees">Expected Attendees</Label>
                  <Input
                    id="expectedAttendees"
                    type="number"
                    value={newEvent.expectedAttendees}
                    onChange={(e) => setNewEvent({...newEvent, expectedAttendees: e.target.value})}
                    placeholder="100"
                  />
                </div>
                <div>
                  <Label htmlFor="budget">Budget (₱)</Label>
                  <Input
                    id="budget"
                    type="number"
                    value={newEvent.budget}
                    onChange={(e) => setNewEvent({...newEvent, budget: e.target.value})}
                    placeholder="10000"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={newEvent.category} onValueChange={(value) => setNewEvent({...newEvent, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="organizer">Organizer</Label>
                <Select value={newEvent.organizer} onValueChange={(value) => setNewEvent({...newEvent, organizer: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select organizer" />
                  </SelectTrigger>
                  <SelectContent>
                    {organizers.map(organizer => (
                      <SelectItem key={organizer} value={organizer}>{organizer}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddEvent} className="w-full bg-school-blue hover:bg-school-dark-blue">
                Create Event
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
                <p className="text-sm font-medium text-gray-600">Total Events</p>
                <p className="text-2xl font-bold text-school-blue">{eventsData.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-school-blue" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Upcoming</p>
                <p className="text-2xl font-bold text-yellow-600">{upcomingEvents.length}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-school-gold">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Budget</p>
                <p className="text-2xl font-bold text-school-gold">₱{totalBudget.toLocaleString()}</p>
              </div>
              <Calendar className="h-8 w-8 text-school-gold" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Attendance</p>
                <p className="text-2xl font-bold text-green-600">{avgAttendance}</p>
              </div>
              <Users className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Events</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-school-blue">All Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search events..."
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
                    <SelectItem value="planning">Planning</SelectItem>
                    <SelectItem value="upcoming">Upcoming</SelectItem>
                    <SelectItem value="ongoing">Ongoing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Event Name</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Venue</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Expected</TableHead>
                      <TableHead>Actual</TableHead>
                      <TableHead>Budget</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredEvents.map((event) => (
                      <TableRow key={event.id}>
                        <TableCell className="font-medium">{event.name}</TableCell>
                        <TableCell>{event.date}</TableCell>
                        <TableCell>{event.venue}</TableCell>
                        <TableCell>{event.category}</TableCell>
                        <TableCell>{event.expectedAttendees}</TableCell>
                        <TableCell>{event.actualAttendees || "-"}</TableCell>
                        <TableCell>₱{event.budget.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(event.status)}>
                            {event.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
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
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <Card key={event.id} className="border-l-4 border-l-yellow-500">
                <CardHeader>
                  <CardTitle className="text-school-blue">{event.name}</CardTitle>
                  <p className="text-sm text-gray-600">{event.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-gray-500" />
                      <span>{event.expectedAttendees} expected attendees</span>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="bg-school-blue hover:bg-school-dark-blue">
                      View Details
                    </Button>
                    <Button size="sm" variant="outline">
                      Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="ongoing" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ongoingEvents.map((event) => (
              <Card key={event.id} className="border-l-4 border-l-blue-500">
                <CardHeader>
                  <CardTitle className="text-school-blue">{event.name}</CardTitle>
                  <Badge className="w-fit bg-blue-100 text-blue-800">Live Event</Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Expected</p>
                        <p className="font-medium">{event.expectedAttendees}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Current</p>
                        <p className="font-medium text-blue-600">{event.actualAttendees || 0}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="bg-school-blue hover:bg-school-dark-blue">
                        Attendance
                      </Button>
                      <Button size="sm" variant="outline">
                        Real-time View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedEvents.map((event) => (
              <Card key={event.id} className="border-l-4 border-l-green-500">
                <CardHeader>
                  <CardTitle className="text-school-blue">{event.name}</CardTitle>
                  <Badge className="w-fit bg-green-100 text-green-800">Completed</Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-gray-600">Attendance Rate</p>
                        <p className="font-medium text-green-600">
                          {Math.round((event.actualAttendees / event.expectedAttendees) * 100)}%
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-600">Budget Used</p>
                        <p className="font-medium">
                          {Math.round((event.expenses / event.budget) * 100)}%
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        Report
                      </Button>
                      <Button size="sm" variant="outline">
                        Feedback
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}