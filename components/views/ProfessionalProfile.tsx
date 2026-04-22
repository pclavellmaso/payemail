import { useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Separator } from "../ui/separator";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  Star, 
  Clock, 
  Mail, 
  MapPin,
  CheckCircle,
  Home,
  MessageCircle,
  Globe,
  ArrowLeft,
  Calendar,
  DollarSign,
  Award,
  TrendingUp,
  Users,
  ThumbsUp,
  ExternalLink,
  Send
} from "lucide-react";

interface Professional {
  id: string;
  name: string;
  title: string;
  email: string;
  avatar: string;
  expertise: string[];
  experience: string;
  hourlyRate: number;
  responseTime: string;
  rating: number;
  reviewCount: number;
  bio: string;
  languages: string[];
  location: string;
  verified: boolean;
  completedProjects: number;
  credentials: string[];
  portfolio: Array<{
    title: string;
    description: string;
    category: string;
    outcome: string;
  }>;
  reviews: Array<{
    id: string;
    clientName: string;
    rating: number;
    comment: string;
    date: string;
    category: string;
  }>;
  availableServices: Array<{
    title: string;
    description: string;
    price: number;
    duration: string;
  }>;
}

interface ProfessionalProfileProps {
  professionalId: string;
  onBackToDirectory: () => void;
  onBackToHomepage: () => void;
}

// Mock data for the professional profile
const mockProfessional: Professional = {
  id: "1",
  name: "Sarah Chen",
  title: "Senior Business Strategy Consultant",
  email: "sarah.chen@payemail.com",
  avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
  expertise: ["Business Strategy", "Marketing", "Finance", "Growth Planning"],
  experience: "10+",
  hourlyRate: 125,
  responseTime: "12",
  rating: 4.9,
  reviewCount: 47,
  bio: "Former McKinsey consultant with 10+ years helping startups and Fortune 500 companies develop winning strategies. I specialize in market entry, competitive analysis, and growth planning. My approach combines analytical rigor with creative problem-solving to deliver actionable insights that drive real business results.\n\nI've worked across industries including technology, healthcare, finance, and retail, helping companies navigate complex strategic challenges and unlock new growth opportunities.",
  languages: ["English", "Chinese", "Spanish"],
  location: "San Francisco, CA",
  verified: true,
  completedProjects: 156,
  credentials: [
    "MBA from Stanford Graduate School of Business",
    "Former Principal at McKinsey & Company",
    "Certified Strategic Planning Professional (CSPP)",
    "Published author on business strategy topics"
  ],
  portfolio: [
    {
      title: "Tech Startup Market Entry Strategy",
      description: "Developed comprehensive market entry strategy for fintech startup entering European markets",
      category: "Market Analysis",
      outcome: "Client achieved 300% growth in first year, expanded to 5 countries"
    },
    {
      title: "Fortune 500 Digital Transformation",
      description: "Led strategic planning for digital transformation initiative at large retail corporation",
      category: "Digital Strategy",
      outcome: "Increased online revenue by 150% and reduced operational costs by 25%"
    },
    {
      title: "Healthcare Innovation Roadmap",
      description: "Created innovation roadmap for healthcare technology company expanding into AI solutions",
      category: "Innovation Strategy",
      outcome: "Successfully launched 3 new AI products, captured 40% market share"
    }
  ],
  reviews: [
    {
      id: "1",
      clientName: "Michael Torres",
      rating: 5,
      comment: "Sarah's strategic insights were invaluable for our company's expansion. Her analysis was thorough and her recommendations were spot-on. We saw immediate results.",
      date: "2024-01-15",
      category: "Business Strategy"
    },
    {
      id: "2",
      clientName: "Jennifer Wang",
      rating: 5,
      comment: "Outstanding work on our market analysis. Sarah provided detailed competitive insights that helped us reposition our product successfully.",
      date: "2024-01-10",
      category: "Market Analysis"
    },
    {
      id: "3",
      clientName: "David Rodriguez",
      rating: 4,
      comment: "Very professional and knowledgeable. The strategic framework Sarah provided is still guiding our decision-making months later.",
      date: "2024-01-05",
      category: "Growth Planning"
    },
    {
      id: "4",
      clientName: "Lisa Chen",
      rating: 5,
      comment: "Sarah helped us navigate a complex acquisition decision. Her due diligence framework was comprehensive and saved us from a potentially costly mistake.",
      date: "2023-12-20",
      category: "Business Strategy"
    }
  ],
  availableServices: [
    {
      title: "Strategic Consultation",
      description: "45-minute video call to discuss your strategic challenges and get expert advice",
      price: 95,
      duration: "45 minutes"
    },
    {
      title: "Market Analysis Report",
      description: "Comprehensive market analysis with competitive landscape and opportunities",
      price: 350,
      duration: "3-5 days"
    },
    {
      title: "Strategic Planning Session",
      description: "Full-day strategic planning workshop with actionable roadmap",
      price: 950,
      duration: "1 day + follow-up"
    }
  ]
};

export default function ProfessionalProfile({ professionalId, onBackToDirectory, onBackToHomepage }: ProfessionalProfileProps) {
  const [selectedService, setSelectedService] = useState("");
  const [messageText, setMessageText] = useState("");
  const [showContactForm, setShowContactForm] = useState(false);

  const professional = mockProfessional; // In real app, fetch by professionalId

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const renderLargeStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBackToDirectory} className="p-2">
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" onClick={onBackToHomepage} className="p-2">
                <Home className="h-4 w-4" />
              </Button>
              <div className="flex items-center space-x-2">
                <Mail className="h-8 w-8 text-primary" />
                <span className="text-xl">PayEmail</span>
              </div>
            </div>
            <Badge variant="outline" className="hidden md:flex">
              Professional Profile
            </Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Professional Header */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/20 rounded-lg p-8 mb-8">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="md:col-span-2">
              <div className="flex items-start gap-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={professional.avatar} alt={professional.name} />
                  <AvatarFallback className="text-2xl">
                    {professional.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl">{professional.name}</h1>
                    {professional.verified && (
                      <CheckCircle className="h-6 w-6 text-green-500" />
                    )}
                  </div>
                  <p className="text-xl text-muted-foreground mb-4">{professional.title}</p>
                  
                  <div className="flex items-center gap-6 mb-4">
                    <div className="flex items-center gap-1">
                      {renderLargeStars(professional.rating)}
                      <span className="ml-2 text-lg">{professional.rating}</span>
                      <span className="text-muted-foreground">({professional.reviewCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{professional.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {professional.expertise.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{professional.responseTime}h response time</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{professional.completedProjects} projects completed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4" />
                      <span>Speaks {professional.languages.join(', ')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-background rounded-lg p-6 shadow-sm">
              <div className="text-center mb-4">
                <div className="text-3xl">${professional.hourlyRate}</div>
                <div className="text-muted-foreground">per hour</div>
              </div>
              <div className="space-y-3">
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={() => setShowContactForm(!showContactForm)}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Contact Sarah
                </Button>
                <Button variant="outline" className="w-full" size="lg">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Call
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        {showContactForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Send a Message to {professional.name}</CardTitle>
              <CardDescription>
                Describe your project or question to get a personalized response
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="service">Select Service Type</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a service type" />
                  </SelectTrigger>
                  <SelectContent>
                    {professional.availableServices.map((service) => (
                      <SelectItem key={service.title} value={service.title}>
                        {service.title} - ${service.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="message">Your Message</Label>
                <Textarea
                  id="message"
                  placeholder="Describe your project, timeline, and specific questions..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  rows={4}
                />
              </div>
              <div className="flex gap-3">
                <Button>
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="outline" onClick={() => setShowContactForm(false)}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="about" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
            <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>About {professional.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {professional.bio.split('\n\n').map((paragraph, index) => (
                        <p key={index} className="text-muted-foreground">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Credentials</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {professional.credentials.map((credential, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Award className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <span className="text-sm">{credential}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Experience</span>
                        <span>{professional.experience} years</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Projects</span>
                        <span>{professional.completedProjects}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Rating</span>
                        <span>{professional.rating}/5.0</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Response Time</span>
                        <span>{professional.responseTime}h</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="services" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {professional.availableServices.map((service) => (
                <Card key={service.title} className="relative">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{service.title}</CardTitle>
                        <CardDescription className="mt-2">
                          {service.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-2xl">${service.price}</div>
                          <div className="text-sm text-muted-foreground">{service.duration}</div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{service.duration}</span>
                        </div>
                      </div>
                      <Button className="w-full">
                        <DollarSign className="h-4 w-4 mr-2" />
                        Book Service
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-6">
            <div className="grid gap-6">
              {professional.portfolio.map((project, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{project.title}</CardTitle>
                        <Badge variant="secondary" className="mt-2">
                          {project.category}
                        </Badge>
                      </div>
                      <TrendingUp className="h-5 w-5 text-green-500" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <ThumbsUp className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-green-800">Results</span>
                      </div>
                      <p className="text-sm text-green-700">{project.outcome}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <div className="grid gap-6">
              {professional.reviews.map((review) => (
                <Card key={review.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span>{review.clientName}</span>
                          <Badge variant="outline" className="text-xs">
                            {review.category}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          {renderStars(review.rating)}
                          <span className="text-sm text-muted-foreground">
                            {new Date(review.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}