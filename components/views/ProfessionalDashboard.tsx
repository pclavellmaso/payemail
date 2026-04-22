import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";
import { 
  BarChart3,
  Bell,
  Calendar,
  DollarSign,
  Home,
  LogOut,
  Mail,
  MessageCircle,
  Settings,
  Star,
  TrendingUp,
  User,
  Users,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Search
} from "lucide-react";

interface ProfessionalDashboardProps {
  userEmail: string;
  onLogout: () => void;
}

interface Message {
  id: string;
  clientName: string;
  subject: string;
  preview: string;
  timestamp: string;
  status: 'new' | 'replied' | 'pending';
  amount: number;
}

interface Earning {
  id: string;
  clientName: string;
  service: string;
  amount: number;
  date: string;
  status: 'completed' | 'pending';
}

const mockMessages: Message[] = [
  {
    id: "1",
    clientName: "John Smith",
    subject: "Business Strategy Consultation",
    preview: "I need help developing a go-to-market strategy for my SaaS startup...",
    timestamp: "2 hours ago",
    status: "new",
    amount: 125
  },
  {
    id: "2",
    clientName: "Maria Garcia",
    subject: "Market Analysis Request",
    preview: "Could you provide insights on the fintech market in Latin America?",
    timestamp: "5 hours ago",
    status: "replied",
    amount: 350
  },
  {
    id: "3",
    clientName: "David Chen",
    subject: "Strategic Planning Session",
    preview: "Looking for a comprehensive strategic planning workshop...",
    timestamp: "1 day ago",
    status: "pending",
    amount: 950
  }
];

const mockEarnings: Earning[] = [
  {
    id: "1",
    clientName: "Alice Johnson",
    service: "Strategic Consultation",
    amount: 125,
    date: "2024-01-20",
    status: "completed"
  },
  {
    id: "2",
    clientName: "Robert Lee",
    service: "Market Analysis Report",
    amount: 350,
    date: "2024-01-18",
    status: "completed"
  },
  {
    id: "3",
    clientName: "Lisa Wang",
    service: "Planning Session",
    amount: 950,
    date: "2024-01-15",
    status: "pending"
  }
];

export default function ProfessionalDashboard({ userEmail, onLogout }: ProfessionalDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [notifications, setNotifications] = useState(3);

  const professionalName = "Sarah Chen";
  const professionalTitle = "Senior Business Strategy Consultant";

  const stats = {
    totalEarnings: 12450,
    monthlyEarnings: 3200,
    activeClients: 8,
    completedProjects: 156,
    averageRating: 4.9,
    responseTime: "12h"
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-green-500';
      case 'replied': return 'bg-blue-500';
      case 'pending': return 'bg-yellow-500';
      case 'completed': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const renderSidebar = () => (
    <div className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-2">
          <Mail className="h-8 w-8 text-sidebar-primary" />
          <span className="text-xl font-semibold text-sidebar-foreground">PayEmail</span>
        </div>
      </div>

      {/* Profile Section */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face" />
            <AvatarFallback>SC</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sidebar-foreground truncate">{professionalName}</p>
            <p className="text-sm text-sidebar-foreground/70 truncate">{professionalTitle}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-6">
        <ul className="space-y-2">
          {[
            { id: 'overview', label: 'Overview', icon: Home },
            { id: 'messages', label: 'Messages', icon: MessageCircle, badge: notifications },
            { id: 'earnings', label: 'Earnings', icon: DollarSign },
            { id: 'calendar', label: 'Calendar', icon: Calendar },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge variant="destructive" className="ml-auto h-5 w-5 flex items-center justify-center p-0 text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-6 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent"
          onClick={onLogout}
        >
          <LogOut className="h-5 w-5 mr-3" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-3xl mb-2">Welcome back, {professionalName}!</h1>
        <p className="text-muted-foreground">Here's what's happening with your account today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalEarnings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +12.5%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.monthlyEarnings.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +8.2%
              </span>
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeClients}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600 flex items-center">
                <ArrowUpRight className="h-3 w-3 mr-1" />
                +2
              </span>
              new this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold">{stats.averageRating}</div>
              <div className="flex">{renderStars(stats.averageRating)}</div>
            </div>
            <p className="text-xs text-muted-foreground">Based on 47 reviews</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Messages</CardTitle>
            <CardDescription>Latest client inquiries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockMessages.slice(0, 3).map((message) => (
                <div key={message.id} className="flex items-start gap-3 p-3 rounded-lg border">
                  <div className={`w-2 h-2 rounded-full mt-2 ${getStatusColor(message.status)}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium truncate">{message.clientName}</p>
                      <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                    </div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{message.subject}</p>
                    <p className="text-xs text-muted-foreground truncate">{message.preview}</p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant="secondary" className="text-xs">
                        ${message.amount}
                      </Badge>
                      <Badge variant={message.status === 'new' ? 'default' : 'secondary'} className="text-xs">
                        {message.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Messages
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>Your key metrics this month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">Response Rate</span>
                <span className="text-sm font-medium">98%</span>
              </div>
              <Progress value={98} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">Client Satisfaction</span>
                <span className="text-sm font-medium">4.9/5</span>
              </div>
              <Progress value={98} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">Project Completion</span>
                <span className="text-sm font-medium">96%</span>
              </div>
              <Progress value={96} className="h-2" />
            </div>
            <div className="pt-4 border-t">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">{stats.completedProjects}</div>
                  <div className="text-xs text-muted-foreground">Total Projects</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">{stats.responseTime}</div>
                  <div className="text-xs text-muted-foreground">Avg Response</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderMessages = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl mb-2">Messages</h1>
          <p className="text-muted-foreground">Manage your client communications</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {mockMessages.map((message) => (
          <Card key={message.id} className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className={`w-3 h-3 rounded-full mt-2 ${getStatusColor(message.status)}`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{message.clientName}</h3>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">${message.amount}</Badge>
                      <span className="text-sm text-muted-foreground">{message.timestamp}</span>
                    </div>
                  </div>
                  <h4 className="font-medium text-muted-foreground mb-2">{message.subject}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{message.preview}</p>
                  <div className="flex items-center justify-between">
                    <Badge 
                      variant={message.status === 'new' ? 'default' : 'secondary'}
                      className="capitalize"
                    >
                      {message.status === 'new' && <AlertCircle className="h-3 w-3 mr-1" />}
                      {message.status === 'replied' && <CheckCircle className="h-3 w-3 mr-1" />}
                      {message.status === 'pending' && <Clock className="h-3 w-3 mr-1" />}
                      {message.status}
                    </Badge>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">View</Button>
                      <Button size="sm">Reply</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Earnings</h1>
        <p className="text-muted-foreground">Track your income and payments</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">${stats.totalEarnings.toLocaleString()}</div>
            <p className="text-sm text-muted-foreground mt-2">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${stats.monthlyEarnings.toLocaleString()}</div>
            <p className="text-sm text-green-600 mt-2">+12.5% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600">$950</div>
            <p className="text-sm text-muted-foreground mt-2">Awaiting completion</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Your latest earnings and payments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockEarnings.map((earning) => (
              <div key={earning.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">{earning.clientName}</p>
                  <p className="text-sm text-muted-foreground">{earning.service}</p>
                  <p className="text-xs text-muted-foreground">{earning.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">+${earning.amount}</p>
                  <Badge 
                    variant={earning.status === 'completed' ? 'default' : 'secondary'}
                    className="mt-1"
                  >
                    {earning.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'messages':
        return renderMessages();
      case 'earnings':
        return renderEarnings();
      case 'calendar':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl">Calendar</h1>
            <Card>
              <CardContent className="p-8 text-center">
                <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Calendar integration coming soon</p>
              </CardContent>
            </Card>
          </div>
        );
      case 'analytics':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl">Analytics</h1>
            <Card>
              <CardContent className="p-8 text-center">
                <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Detailed analytics coming soon</p>
              </CardContent>
            </Card>
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl">Profile</h1>
            <Card>
              <CardContent className="p-8 text-center">
                <User className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Profile management coming soon</p>
              </CardContent>
            </Card>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6">
            <h1 className="text-3xl">Settings</h1>
            <Card>
              <CardContent className="p-8 text-center">
                <Settings className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Settings panel coming soon</p>
              </CardContent>
            </Card>
          </div>
        );
      default:
        return renderOverview();
    }
  };

  return (
    <div className="flex h-screen bg-background">
      {renderSidebar()}
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-background border-b border-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold capitalize">{activeTab}</h2>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              {notifications > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {notifications}
                </Badge>
              )}
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarImage src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face" />
              <AvatarFallback>SC</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}