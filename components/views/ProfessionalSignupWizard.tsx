import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Progress } from "../ui/progress";
import { 
  Mail, 
  User, 
  Briefcase, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Star,
  Shield,
  Upload,
  Home
} from "lucide-react";

interface FormData {
  emailAlias: string;
  fullName: string;
  phone: string;
  expertise: string[];
  experience: string;
  credentials: string;
  bio: string;
  hourlyRate: string;
  responseTime: string;
  languages: string[];
  linkedIn: string;
  website: string;
}

interface ProfessionalSignupWizardProps {
  onBackToHomepage: () => void;
}

const expertiseOptions = [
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
  "Psychology",
  "Other"
];

const languageOptions = [
  "English",
  "Spanish",
  "French",
  "German",
  "Italian",
  "Portuguese",
  "Chinese",
  "Japanese",
  "Korean",
  "Other"
];

export default function ProfessionalSignupWizard({ onBackToHomepage }: ProfessionalSignupWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    emailAlias: "",
    fullName: "",
    phone: "",
    expertise: [],
    experience: "",
    credentials: "",
    bio: "",
    hourlyRate: "",
    responseTime: "24",
    languages: ["English"],
    linkedIn: "",
    website: ""
  });
  const [aliasAvailable, setAliasAvailable] = useState<boolean | null>(null);

  const totalSteps = 5;
  const progressPercentage = (currentStep / totalSteps) * 100;

  const checkAliasAvailability = async (alias: string) => {
    // Simulate API call
    setTimeout(() => {
      const unavailableAliases = ["admin", "support", "help", "info", "john"];
      setAliasAvailable(!unavailableAliases.includes(alias.toLowerCase()));
    }, 500);
  };

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleExpertiseChange = (expertise: string, checked: boolean) => {
    if (checked) {
      updateFormData("expertise", [...formData.expertise, expertise]);
    } else {
      updateFormData("expertise", formData.expertise.filter(e => e !== expertise));
    }
  };

  const handleLanguageChange = (language: string, checked: boolean) => {
    if (checked) {
      updateFormData("languages", [...formData.languages, language]);
    } else {
      updateFormData("languages", formData.languages.filter(l => l !== language));
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.emailAlias && aliasAvailable;
      case 2:
        return formData.fullName && formData.phone;
      case 3:
        return formData.expertise.length > 0 && formData.experience && formData.credentials;
      case 4:
        return formData.bio && formData.hourlyRate;
      default:
        return true;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl mb-2">Choose Your PayEmail Address</h2>
              <p className="text-muted-foreground">
                This will be your professional email address where clients can reach you
              </p>
            </div>
            
            <div className="space-y-4">
              <Label htmlFor="alias">Email Alias</Label>
              <div className="flex">
                <Input
                  id="alias"
                  placeholder="yourname"
                  value={formData.emailAlias}
                  onChange={(e) => {
                    updateFormData("emailAlias", e.target.value);
                    if (e.target.value) {
                      checkAliasAvailability(e.target.value);
                    } else {
                      setAliasAvailable(null);
                    }
                  }}
                  className="rounded-r-none"
                />
                <div className="bg-muted border border-l-0 px-3 py-2 rounded-r-md flex items-center">
                  @payemail.com
                </div>
              </div>
              
              {aliasAvailable === true && (
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-sm">Available!</span>
                </div>
              )}
              
              {aliasAvailable === false && (
                <div className="flex items-center gap-2 text-destructive">
                  <span className="text-sm">This alias is already taken</span>
                </div>
              )}
              
              <div className="text-sm text-muted-foreground">
                Choose a professional alias that represents you well. This cannot be changed later.
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <User className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl mb-2">Personal Information</h2>
              <p className="text-muted-foreground">
                Tell us about yourself
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) => updateFormData("fullName", e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={(e) => updateFormData("phone", e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="linkedIn">LinkedIn Profile (Optional)</Label>
                <Input
                  id="linkedIn"
                  placeholder="https://linkedin.com/in/yourname"
                  value={formData.linkedIn}
                  onChange={(e) => updateFormData("linkedIn", e.target.value)}
                />
              </div>
              
              <div>
                <Label htmlFor="website">Personal Website (Optional)</Label>
                <Input
                  id="website"
                  placeholder="https://yourwebsite.com"
                  value={formData.website}
                  onChange={(e) => updateFormData("website", e.target.value)}
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Briefcase className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl mb-2">Professional Details</h2>
              <p className="text-muted-foreground">
                Share your expertise and qualifications
              </p>
            </div>
            
            <div className="space-y-6">
              <div>
                <Label>Areas of Expertise</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {expertiseOptions.map((expertise) => (
                    <div key={expertise} className="flex items-center space-x-2">
                      <Checkbox
                        id={expertise}
                        checked={formData.expertise.includes(expertise)}
                        onCheckedChange={(checked) => 
                          handleExpertiseChange(expertise, checked as boolean)
                        }
                      />
                      <Label htmlFor={expertise} className="text-sm">
                        {expertise}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <Label htmlFor="experience">Years of Experience</Label>
                <Select value={formData.experience} onValueChange={(value) => updateFormData("experience", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-3">1-3 years</SelectItem>
                    <SelectItem value="3-5">3-5 years</SelectItem>
                    <SelectItem value="5-10">5-10 years</SelectItem>
                    <SelectItem value="10+">10+ years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="credentials">Professional Credentials</Label>
                <Textarea
                  id="credentials"
                  placeholder="List your relevant degrees, certifications, and professional qualifications..."
                  value={formData.credentials}
                  onChange={(e) => updateFormData("credentials", e.target.value)}
                  rows={4}
                />
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Star className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl mb-2">Professional Profile</h2>
              <p className="text-muted-foreground">
                Set up your profile and pricing
              </p>
            </div>
            
            <div className="space-y-6">
              <div>
                <Label htmlFor="bio">Professional Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Write a compelling bio that highlights your expertise and experience. This will be shown to potential clients..."
                  value={formData.bio}
                  onChange={(e) => updateFormData("bio", e.target.value)}
                  rows={6}
                />
                <div className="text-sm text-muted-foreground mt-1">
                  {formData.bio.length}/500 characters
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="hourlyRate">Hourly Rate (USD)</Label>
                  <Input
                    id="hourlyRate"
                    type="number"
                    placeholder="50"
                    value={formData.hourlyRate}
                    onChange={(e) => updateFormData("hourlyRate", e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="responseTime">Response Time (hours)</Label>
                  <Select value={formData.responseTime} onValueChange={(value) => updateFormData("responseTime", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">12 hours</SelectItem>
                      <SelectItem value="24">24 hours</SelectItem>
                      <SelectItem value="48">48 hours</SelectItem>
                      <SelectItem value="72">72 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label>Languages</Label>
                <div className="grid grid-cols-3 gap-3 mt-2">
                  {languageOptions.map((language) => (
                    <div key={language} className="flex items-center space-x-2">
                      <Checkbox
                        id={language}
                        checked={formData.languages.includes(language)}
                        onCheckedChange={(checked) => 
                          handleLanguageChange(language, checked as boolean)
                        }
                      />
                      <Label htmlFor={language} className="text-sm">
                        {language}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl mb-2">Review & Submit</h2>
              <p className="text-muted-foreground">
                Review your information and submit for verification
              </p>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Profile Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p>{formData.emailAlias}@payemail.com</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p>{formData.fullName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p>{formData.experience} years</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Hourly Rate</p>
                    <p>${formData.hourlyRate}/hour</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Expertise</p>
                  <div className="flex flex-wrap gap-2">
                    {formData.expertise.map((exp) => (
                      <Badge key={exp} variant="secondary">{exp}</Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Languages</p>
                  <div className="flex flex-wrap gap-2">
                    {formData.languages.map((lang) => (
                      <Badge key={lang} variant="outline">{lang}</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="mb-2">What happens next?</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Your application will be reviewed within 24-48 hours</li>
                <li>• We'll verify your credentials and professional background</li>
                <li>• Once approved, you'll receive your login credentials</li>
                <li>• You can start receiving paid consultations immediately</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-secondary/10 py-12">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBackToHomepage} className="p-2">
                <Home className="h-4 w-4" />
              </Button>
              <h1 className="text-3xl">Join as a Professional</h1>
            </div>
            <Badge variant="outline">Step {currentStep} of {totalSteps}</Badge>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>
        
        <Card className="p-8">
          <CardContent className="p-0">
            {renderStep()}
            
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              
              {currentStep < totalSteps ? (
                <Button
                  onClick={nextStep}
                  disabled={!canProceed()}
                >
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    // Handle final submission
                    alert("Application submitted! We'll review it within 24-48 hours.");
                  }}
                >
                  Submit Application
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}