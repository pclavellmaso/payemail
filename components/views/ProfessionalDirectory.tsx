import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Slider } from "../ui/slider";
import { 
  Search, 
  Star, 
  Clock, 
  Mail, 
  Filter,
  MapPin,
  CheckCircle,
  Home,
  MessageCircle,
  Globe,
  Eye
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
}

interface ProfessionalDirectoryProps {
  onBackToHomepage: () => void;
  onViewProfessional: (professionalId: string) => void;
}

const mockProfessionals: Professional[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "Senior Business Strategy Consultant",
    email: "sarah.chen@payemail.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face",
    expertise: ["Business Strategy", "Marketing", "Finance"],
    experience: "10+",
    hourlyRate: 125,
    responseTime: "12",
    rating: 4.9,
    reviewCount: 47,
    bio: "Former McKinsey consultant with 10+ years helping startups and Fortune 500 companies develop winning strategies. Specialized in market entry, competitive analysis, and growth planning.",
    languages: ["English", "Chinese"],
    location: "San Francisco, CA",
    verified: true,
    completedProjects: 156
  },
  {
    id: "2",
    name: "Michael Rodriguez",
    title: "Corporate Lawyer & Legal Advisor",
    email: "michael.rodriguez@payemail.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    expertise: ["Legal", "Business Strategy"],
    experience: "10+",
    hourlyRate: 200,
    responseTime: "24",
    rating: 4.8,
    reviewCount: 32,
    bio: "Corporate attorney with expertise in contract law, intellectual property, and business formation. Harvard Law graduate with 12 years at top-tier law firms.",
    languages: ["English", "Spanish"],
    location: "New York, NY",
    verified: true,
    completedProjects: 89
  },
  {
    id: "3",
    name: "Dr. Emily Watson",
    title: "Healthcare Innovation Specialist",
    email: "emily.watson@payemail.com",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face",
    expertise: ["Healthcare", "Technology"],
    experience: "5-10",
    hourlyRate: 90,
    responseTime: "24",
    rating: 4.7,
    reviewCount: 28,
    bio: "Medical doctor turned healthtech entrepreneur. Expertise in digital health solutions, medical device development, and healthcare policy. Published researcher with 15+ peer-reviewed papers.",
    languages: ["English"],
    location: "Boston, MA",
    verified: true,
    completedProjects: 73
  },
  {
    id: "4",
    name: "Alex Kim",
    title: "Full-Stack Developer & Tech Architect",
    email: "alex.kim@payemail.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    expertise: ["Technology", "Engineering"],
    experience: "5-10",
    hourlyRate: 85,
    responseTime: "12",
    rating: 4.9,
    reviewCount: 41,
    bio: "Senior software engineer with experience at Google and Meta. Specialized in scalable web applications, cloud architecture, and DevOps. Expert in React, Node.js, and AWS.",
    languages: ["English", "Korean"],
    location: "Seattle, WA",
    verified: true,
    completedProjects: 124
  },
  {
    id: "5",
    name: "Jennifer Park",
    title: "Digital Marketing Strategist",
    email: "jennifer.park@payemail.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    expertise: ["Marketing", "Design"],
    experience: "3-5",
    hourlyRate: 75,
    responseTime: "24",
    rating: 4.6,
    reviewCount: 35,
    bio: "Creative marketing professional with expertise in social media strategy, content marketing, and brand development. Helped 50+ businesses increase their online presence and revenue.",
    languages: ["English"],
    location: "Austin, TX",
    verified: true,
    completedProjects: 97
  },
  {
    id: "6",
    name: "Robert Johnson",
    title: "Real Estate Investment Advisor",
    email: "robert.johnson@payemail.com",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face",
    expertise: ["Real Estate", "Finance"],
    experience: "10+",
    hourlyRate: 110,
    responseTime: "48",
    rating: 4.8,
    reviewCount: 22,
    bio: "Licensed real estate broker and investment advisor with 15+ years in commercial and residential properties. Specialized in market analysis, investment strategies, and property valuation.",
    languages: ["English"],
    location: "Miami, FL",
    verified: true,
    completedProjects: 68
  }
];

const expertiseOptions = [
  "All Expertise",
  "Business Strategy",
  "Marketing",
  "Legal",
  "Technology",
  "Finance",
  "Healthcare",
  "Education",
  "Real Estate",
  "Consulting",
  "Design",
  "Engineering",
  "Psychology"
];

export default function ProfessionalDirectory({ onBackToHomepage, onViewProfessional }: ProfessionalDirectoryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedExpertise, setSelectedExpertise] = useState("All Expertise");
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [sortBy, setSortBy] = useState("rating");
  const [filteredProfessionals, setFilteredProfessionals] = useState(mockProfessionals);

  const filterProfessionals = () => {
    let filtered = mockProfessionals.filter(professional => {
      const matchesSearch = professional.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           professional.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           professional.bio.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesExpertise = selectedExpertise === "All Expertise" || 
                              professional.expertise.includes(selectedExpertise);
      
      const matchesPrice = professional.hourlyRate >= priceRange[0] && 
                          professional.hourlyRate <= priceRange[1];
      
      return matchesSearch && matchesExpertise && matchesPrice;
    });

    // Sort professionals
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "price-low":
          return a.hourlyRate - b.hourlyRate;
        case "price-high":
          return b.hourlyRate - a.hourlyRate;
        case "experience":
          return b.completedProjects - a.completedProjects;
        default:
          return 0;
      }
    });

    setFilteredProfessionals(filtered);
  };

  // Apply filters whenever search term, expertise, or price range changes
  useState(() => {
    filterProfessionals();
  });

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setTimeout(filterProfessionals, 100);
  };

  const handleExpertiseChange = (value: string) => {
    setSelectedExpertise(value);
    setTimeout(filterProfessionals, 100);
  };

  const handlePriceRangeChange = (value: number[]) => {
    setPriceRange(value);
    setTimeout(filterProfessionals, 300);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setTimeout(filterProfessionals, 100);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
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
              <Button variant="ghost" onClick={onBackToHomepage} className="p-2">
                <Home className="h-4 w-4" />
              </Button>
              <div className="flex items-center space-x-2">
                <Mail className="h-8 w-8 text-primary" />
                <span className="text-xl">PayEmail</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="hidden md:flex">
                {filteredProfessionals.length} Professionals
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Find Your Expert
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse our directory of verified professionals ready to provide quality answers to your questions
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-secondary/10 rounded-lg p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by name, title, or expertise..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div>
              <Select value={selectedExpertise} onValueChange={handleExpertiseChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Expertise" />
                </SelectTrigger>
                <SelectContent>
                  {expertiseOptions.map((expertise) => (
                    <SelectItem key={expertise} value={expertise}>
                      {expertise}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Select value={sortBy} onValueChange={handleSortChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="experience">Most Experienced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Price Range: ${priceRange[0]} - ${priceRange[1]}/hour</span>
            </div>
            <Slider
              value={priceRange}
              onValueChange={handlePriceRangeChange}
              max={300}
              min={0}
              step={5}
              className="w-full"
            />
          </div>
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfessionals.map((professional) => (
            <Card key={professional.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => onViewProfessional(professional.id)}>
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={professional.avatar} alt={professional.name} />
                      <AvatarFallback>{professional.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{professional.name}</CardTitle>
                        {professional.verified && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                      <CardDescription className="text-sm">{professional.title}</CardDescription>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    {renderStars(professional.rating)}
                    <span className="ml-1">{professional.rating} ({professional.reviewCount})</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {professional.bio}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {professional.expertise.slice(0, 3).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {professional.expertise.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{professional.expertise.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{professional.responseTime}h response</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{professional.location}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-4 border-t">
                  <div>
                    <span className="text-2xl">${professional.hourlyRate}</span>
                    <span className="text-muted-foreground">/hour</span>
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewProfessional(professional.id);
                      }}
                    >
                      <Eye className="h-4 w-4 mr-1" />
                      View Profile
                    </Button>
                    <Button 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle direct hire
                      }}
                    >
                      Hire Now
                    </Button>
                  </div>
                </div>
                
                <div className="text-xs text-muted-foreground">
                  {professional.completedProjects} completed projects • 
                  Speaks {professional.languages.join(', ')}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProfessionals.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl mb-2">No professionals found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria or browse all professionals</p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => {
                setSearchTerm("");
                setSelectedExpertise("All Expertise");
                setPriceRange([0, 300]);
                setTimeout(filterProfessionals, 100);
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}