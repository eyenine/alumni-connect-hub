import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Eye, Award, Users, Calendar, Briefcase, GraduationCap, Globe } from "lucide-react";

const stats = [
  { icon: Users, value: "5,000+", label: "Registered Alumni" },
  { icon: Globe, value: "50+", label: "Countries" },
  { icon: Briefcase, value: "500+", label: "Job Placements" },
  { icon: Calendar, value: "25+", label: "Years of Excellence" },
];

const milestones = [
  { year: "1998", title: "Foundation", description: "IIT, Jahangirnagar University was established" },
  { year: "2005", title: "First Alumni Gathering", description: "50 alumni gathered for the first reunion" },
  { year: "2015", title: "Global Network", description: "Alumni network expanded to 30+ countries" },
  { year: "2020", title: "Digital Platform", description: "Launch of the official alumni portal" },
  { year: "2024", title: "5,000 Members", description: "Milestone of 5,000 registered alumni" },
];

const team = [
  {
    name: "Prof. Dr. Ahmed Hossain",
    role: "Director, IIT JU",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Dr. Mahmudul Hasan",
    role: "Alumni Association President",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Fatima Rahman",
    role: "Vice President",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
  },
  {
    name: "Kamal Ahmed",
    role: "General Secretary",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  },
];

export default function About() {
  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-hero-gradient pattern-grid relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="badge-gold mb-4">About Us</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Building <span className="text-gradient-gold">Bridges</span> Between
              <br />Past, Present & Future
            </h1>
            <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
              The IIT JU Alumni Network connects graduates of the Institute of Information Technology, 
              Jahangirnagar University, fostering lifelong relationships and professional growth.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-gold-gradient mx-auto mb-4 flex items-center justify-center shadow-gold">
                  <stat.icon className="w-8 h-8 text-accent-foreground" />
                </div>
                <div className="font-display text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-card rounded-3xl p-10 border border-border">
              <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To create a vibrant, connected community of IIT JU alumni that supports professional 
                development, fosters mentorship opportunities, and strengthens the bond between 
                graduates and their alma mater. We aim to leverage our collective expertise and 
                experience to benefit current students, fellow alumni, and the broader society.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-card rounded-3xl p-10 border border-border">
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-accent-foreground" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To be recognized as one of the most active and influential alumni networks in 
                Bangladesh, known for driving innovation, supporting entrepreneurship, and making 
                meaningful contributions to the technology sector and society at large. We envision 
                a future where every IIT JU graduate feels connected and empowered.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-navy mb-4">Our Journey</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Key Milestones
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />

              {/* Milestones */}
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div
                    key={milestone.year}
                    className={`flex flex-col md:flex-row items-center gap-8 ${
                      index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-card rounded-2xl p-6 border border-border card-hover">
                        <div className="font-display text-2xl font-bold text-accent mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {milestone.description}
                        </p>
                      </div>
                    </div>

                    {/* Dot */}
                    <div className="relative hidden md:block">
                      <div className="w-4 h-4 rounded-full bg-accent border-4 border-background" />
                    </div>

                    <div className="flex-1 hidden md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-gold mb-4">Leadership</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground mt-4">
              Dedicated alumni and faculty members leading our community forward.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="group bg-card rounded-2xl p-6 border border-border card-hover text-center"
              >
                <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden border-4 border-accent/20 group-hover:border-accent transition-colors">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="text-accent text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-hero-gradient pattern-grid">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <GraduationCap className="w-16 h-16 text-accent mx-auto mb-6" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Join Our Growing Community
            </h2>
            <p className="text-primary-foreground/70 mb-8">
              Become part of a network that supports your growth and keeps you connected.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero-gold" size="xl" asChild>
                <Link to="/register">Register Now</Link>
              </Button>
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
