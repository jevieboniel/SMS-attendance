import { useState } from "react";
import { 
  LayoutDashboard, 
  Users, 
  DollarSign, 
  PiggyBank, 
  Calendar, 
  FileText, 
  User,
  Menu,
  GraduationCap
} from "lucide-react";
import { Button } from "./components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from "./components/ui/sheet";
import { Toaster } from "./components/ui/sonner";
import { Dashboard } from "./components/Dashboard";
import { AttendanceChecker } from "./components/AttendanceChecker";
import { FinesManagement } from "./components/FinesManagement";
import { Contributions } from "./components/Contributions";
import { EventManagement } from "./components/EventManagement";
import { Reports } from "./components/Reports";
import { StudentPortal } from "./components/StudentPortal";

type NavigationItem = {
  id: string;
  label: string;
  icon: any;
  component?: any;
};

const navigationItems: NavigationItem[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, component: Dashboard },
  { id: "attendance", label: "Attendance Checker", icon: Users, component: AttendanceChecker },
  { id: "fines", label: "Fines Management", icon: DollarSign, component: FinesManagement },
  { id: "contributions", label: "Contributions", icon: PiggyBank, component: Contributions },
  { id: "events", label: "Event Management", icon: Calendar, component: EventManagement },
  { id: "reports", label: "Reports", icon: FileText, component: Reports },
  { id: "profile", label: "Student Portal", icon: User, component: StudentPortal }
];

function Sidebar({ activeTab, setActiveTab, className = "" }: { 
  activeTab: string; 
  setActiveTab: (tab: string) => void; 
  className?: string;
}) {
  return (
    <div className={`bg-school-blue text-white p-6 ${className}`}>
      {/* Logo and Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-school-gold p-2 rounded-lg">
            <GraduationCap className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-lg">TMC SSG</h2>
            <p className="text-xs text-blue-200">Management System</p>
          </div>
        </div>
        <div className="text-xs text-blue-200">
          Trinidad Municipal College
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
              activeTab === item.id
                ? "bg-school-gold text-white shadow-lg"
                : "text-blue-100 hover:bg-blue-700 hover:text-white"
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-6 border-t border-blue-600">
        <div className="text-xs text-blue-200 text-center">
          © 2024 TMC SSG System
        </div>
      </div>
    </div>
  );
}

function PlaceholderComponent({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-school-blue mb-4">{title}</h2>
        <p className="text-gray-600">This module is coming soon!</p>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    const activeItem = navigationItems.find(item => item.id === activeTab);
    
    if (activeItem?.component) {
      const Component = activeItem.component;
      return <Component />;
    }
    
    return <PlaceholderComponent title={activeItem?.label || "Dashboard"} />;
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-80">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} className="h-full" />
      </div>

      {/* Mobile Sidebar */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden fixed top-4 left-4 z-50 bg-white shadow-lg"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-80">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation Menu</SheetTitle>
            <SheetDescription>
              Main navigation menu for the TMC SSG Management System
            </SheetDescription>
          </SheetHeader>
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} className="h-full" />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6 lg:p-8">
          {renderContent()}
        </div>
      </div>
      
      <Toaster />
    </div>
  );
}