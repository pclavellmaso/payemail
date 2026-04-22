import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { CheckCircle, Mail, Shield, Clock, Star, Users, ArrowRight } from "lucide-react";

interface HomepageProps {
  onLoginClick: () => void;
  onJoinAsProfessional: () => void;
  onBrowseProfessionals: () => void;
}

export default function Homepage({ onJoinAsProfessional, onBrowseProfessionals }: HomepageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Mail className="h-8 w-8 text-primary" />
            <span className="text-xl font-semibold">PayEmail</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <button 
              onClick={onBrowseProfessionals}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Browse Professionals
            </button>
            <a href="#benefits" className="text-muted-foreground hover:text-foreground transition-colors">
              Benefits
            </a>
            <a href="#plans" className="text-muted-foreground hover:text-foreground transition-colors">
              Plans
            </a>
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <Button variant="outline">Sign In</Button>
            <Button onClick={onJoinAsProfessional}>Join as Professional</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-br from-background to-secondary/20">
        <div className="container mx-auto max-w-4xl">
          <Badge className="mb-6">✨ Get Professional Responses</Badge>
          <h1 className="text-4xl md:text-6xl mb-6 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Contact Professionals.<br />
            Get Real Answers.
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            PayEmail connects you with verified professionals who provide well-evaluated, 
            quality responses for a small fee. No more ignored messages or generic replies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6" onClick={onBrowseProfessionals}>
              Browse Professionals
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6" onClick={onJoinAsProfessional}>
              Join as Professional
            </Button>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>10,000+ Professionals</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>100% Verified</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Why Choose PayEmail?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the difference of guaranteed professional responses
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <CardHeader>
                <CardTitle>Guaranteed Response</CardTitle>
                <CardDescription>
                  Every professional is committed to providing thoughtful, well-researched answers to your questions.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <CardHeader>
                <CardTitle>Verified Professionals</CardTitle>
                <CardDescription>
                  All professionals are verified with credentials and track records in their respective fields.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <CardHeader>
                <CardTitle>Fast Turnaround</CardTitle>
                <CardDescription>
                  Get professional responses within 24-48 hours, ensuring you never wait too long for answers.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl mb-4">How It Works</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="mb-2">Choose Your Professional</h4>
                    <p className="text-muted-foreground">Browse our verified professionals by expertise and ratings.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="mb-2">Pay & Send Your Question</h4>
                    <p className="text-muted-foreground">Pay a small fee and send your detailed question or request.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="mb-2">Get Quality Response</h4>
                    <p className="text-muted-foreground">Receive a well-researched, professional response within 24-48 hours.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-secondary/20 rounded-lg p-8">
              <h4 className="mb-4">Success Stories</h4>
              <div className="space-y-4">
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-sm mb-2">"Got invaluable business advice from a startup consultant. Worth every penny!"</p>
                  <p className="text-xs text-muted-foreground">- Sarah M., Entrepreneur</p>
                </div>
                <div className="bg-background p-4 rounded-lg">
                  <p className="text-sm mb-2">"The legal advice I received helped me avoid a costly mistake."</p>
                  <p className="text-xs text-muted-foreground">- Mike R., Small Business Owner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-20 px-4 bg-secondary/10">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Pay only for what you need. No subscriptions, no hidden fees.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <CardHeader>
                <CardTitle>Basic Question</CardTitle>
                <CardDescription>Quick professional advice</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl">$5</span>
                  <span className="text-muted-foreground">/question</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Up to 200 words response</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>24-48 hour turnaround</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>One follow-up question</span>
                  </li>
                </ul>
                <Button className="w-full">Get Started</Button>
              </CardContent>
            </Card>

            <Card className="p-6 border-primary shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Detailed Consultation</CardTitle>
                    <CardDescription>In-depth professional guidance</CardDescription>
                  </div>
                  <Badge>Popular</Badge>
                </div>
                <div className="mt-4">
                  <span className="text-3xl">$15</span>
                  <span className="text-muted-foreground">/consultation</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Up to 500 words response</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>24-48 hour turnaround</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Three follow-up questions</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Resources & references</span>
                  </li>
                </ul>
                <Button className="w-full">Get Started</Button>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardHeader>
                <CardTitle>Premium Analysis</CardTitle>
                <CardDescription>Comprehensive professional review</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl">$35</span>
                  <span className="text-muted-foreground">/analysis</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Detailed report (1000+ words)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>48-72 hour turnaround</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Unlimited follow-ups</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Action plan included</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Priority support</span>
                  </li>
                </ul>
                <Button className="w-full">Get Started</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Ready to Get Real Answers?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of professionals who trust PayEmail for quality responses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6" onClick={onBrowseProfessionals}>
              Browse Professionals
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" onClick={onJoinAsProfessional}>
              Join as Professional
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Mail className="h-6 w-6 text-primary" />
                <span className="text-lg">PayEmail</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Connecting you with verified professionals for quality responses.
              </p>
            </div>
            <div>
              <h4 className="mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">How it works</a></li>
                <li><a href="#" className="hover:text-foreground">Pricing</a></li>
                <li><button onClick={onBrowseProfessionals} className="hover:text-foreground">Professionals</button></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Careers</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Help Center</a></li>
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 PayEmail. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}