import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Users, Calendar, Briefcase, Award } from "lucide-react";

const stats = [
  { icon: Users, value: "5,000+", label: "Alumni Members" },
  { icon: Calendar, value: "100+", label: "Events Yearly" },
  { icon: Briefcase, value: "500+", label: "Job Postings" },
  { icon: Award, value: "25+", label: "Years of Legacy" },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-hero-gradient pattern-grid overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />
      </div>

      <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 mb-8 animate-fade-up">
            <Award className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-primary-foreground">
              Official Alumni Network of IIT, Jahangirnagar University
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground mb-6 animate-fade-up stagger-1">
            Where{" "}
            <span className="text-gradient-gold">Excellence</span>
            <br />
            Meets Connection
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-10 animate-fade-up stagger-2">
            Join a thriving community of IIT JU graduates. Network with industry leaders, 
            discover career opportunities, and stay connected with your alma mater.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up stagger-3">
            <Button variant="hero-gold" size="xl" asChild>
              <Link to="/register">
                Join the Network
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button variant="hero" size="xl" asChild>
              <Link to="/directory">Explore Alumni</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-up stagger-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="relative group"
              >
                <div className="bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/10 rounded-2xl p-6 transition-all duration-300 hover:bg-primary-foreground/10 hover:border-accent/30">
                  <stat.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                  <div className="font-display text-3xl font-bold text-primary-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-primary-foreground/60">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
