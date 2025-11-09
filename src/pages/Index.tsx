import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Pill, Clock, Calendar, Shield } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Pill className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MediTrack
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Never miss a dose again. Smart medicine reminders that work with your schedule.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => navigate("/auth")}
              className="w-full sm:w-auto"
            >
              Get Started Free
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => navigate("/auth")}
              className="w-full sm:w-auto"
            >
              Sign In
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 max-w-5xl mx-auto">
          <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-soft transition-shadow">
            <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Reminders</h3>
            <p className="text-muted-foreground">
              Set custom alarms with snooze options for each medication
            </p>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-soft transition-shadow">
            <div className="p-3 bg-secondary/10 rounded-xl w-fit mb-4">
              <Calendar className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Weekly Tracking</h3>
            <p className="text-muted-foreground">
              Visualize your medication schedule throughout the week
            </p>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-card hover:shadow-soft transition-shadow">
            <div className="p-3 bg-primary/10 rounded-xl w-fit mb-4">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure & Private</h3>
            <p className="text-muted-foreground">
              Your health data is encrypted and protected
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;