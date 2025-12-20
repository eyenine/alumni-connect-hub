import { useState } from "react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Building2, GraduationCap, Lock, ChevronLeft, ChevronRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const alumni = [
  {
    id: 1,
    name: "Dr. Mahmudul Hasan",
    batch: "1998",
    role: "Chief Technology Officer",
    company: "TechVentures BD",
    location: "Dhaka, Bangladesh",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    skills: ["Machine Learning", "Leadership", "Strategy"],
  },
  {
    id: 2,
    name: "Fatima Rahman",
    batch: "2005",
    role: "Director of Engineering",
    company: "Google Singapore",
    location: "Singapore",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
    skills: ["Cloud Computing", "Team Management", "Go"],
  },
  {
    id: 3,
    name: "Kamal Ahmed",
    batch: "2010",
    role: "Founder & CEO",
    company: "DataPulse Analytics",
    location: "Dhaka, Bangladesh",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
    skills: ["Entrepreneurship", "Data Science", "Python"],
  },
  {
    id: 4,
    name: "Nusrat Jahan",
    batch: "2012",
    role: "Senior Product Manager",
    company: "Microsoft",
    location: "Seattle, USA",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    skills: ["Product Strategy", "Agile", "UX Design"],
  },
  {
    id: 5,
    name: "Rafiq Islam",
    batch: "2008",
    role: "VP of Engineering",
    company: "Pathao",
    location: "Dhaka, Bangladesh",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    skills: ["System Design", "Mobile Development", "Leadership"],
  },
  {
    id: 6,
    name: "Sabrina Akter",
    batch: "2015",
    role: "Machine Learning Engineer",
    company: "Meta",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face",
    skills: ["Deep Learning", "PyTorch", "NLP"],
  },
  {
    id: 7,
    name: "Tanvir Hossain",
    batch: "2003",
    role: "Principal Architect",
    company: "Amazon Web Services",
    location: "Dublin, Ireland",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    skills: ["Cloud Architecture", "Distributed Systems", "Java"],
  },
  {
    id: 8,
    name: "Ayesha Khan",
    batch: "2018",
    role: "Full Stack Developer",
    company: "Stripe",
    location: "San Francisco, USA",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face",
    skills: ["React", "Node.js", "TypeScript"],
  },
];

const batchYears = ["All", "2018-2024", "2010-2017", "2000-2009", "Before 2000"];
const locations = ["All", "Bangladesh", "USA", "UK", "Singapore", "Other"];

export default function Directory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const filteredAlumni = alumni.filter((person) => {
    const matchesSearch = person.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-hero-gradient pattern-grid">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="badge-gold mb-4">Alumni Network</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Alumni <span className="text-gradient-gold">Directory</span>
            </h1>
            <p className="text-lg text-primary-foreground/70">
              Connect with fellow IIT JU graduates across the globe. Find mentors, collaborators, and old friends.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-8 bg-card border-b border-border sticky top-20 z-30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4 w-full md:w-auto">
              <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                <SelectTrigger className="w-full md:w-40">
                  <GraduationCap className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Batch Year" />
                </SelectTrigger>
                <SelectContent>
                  {batchYears.map((batch) => (
                    <SelectItem key={batch} value={batch}>
                      {batch}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="w-full md:w-40">
                  <MapPin className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Info Banner */}
          <div className="mb-8 p-4 rounded-xl bg-accent/10 border border-accent/20 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-foreground font-medium">Limited Access</p>
              <p className="text-muted-foreground text-sm">
                Sign in to view contact information, send messages, and access full profiles.
              </p>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredAlumni.map((person) => (
              <div
                key={person.id}
                className="group bg-card rounded-2xl p-6 border border-border card-hover text-center"
              >
                {/* Avatar */}
                <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-accent/20 group-hover:border-accent transition-colors">
                  <AvatarImage src={person.image} alt={person.name} />
                  <AvatarFallback className="bg-primary text-primary-foreground font-display text-2xl">
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>

                {/* Info */}
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                  {person.name}
                </h3>
                <p className="text-sm text-accent font-medium mb-2">
                  Batch of {person.batch}
                </p>
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                  <Building2 className="w-4 h-4" />
                  <span className="text-sm truncate">{person.role}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{person.company}</p>
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{person.location}</span>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap justify-center gap-2">
                  {person.skills.slice(0, 2).map((skill) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {person.skills.length > 2 && (
                    <Badge variant="secondary" className="text-xs">
                      +{person.skills.length - 2}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <Button variant="outline" size="icon" disabled>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="gold" size="sm">1</Button>
              <Button variant="ghost" size="sm">2</Button>
              <Button variant="ghost" size="sm">3</Button>
              <span className="text-muted-foreground">...</span>
              <Button variant="ghost" size="sm">10</Button>
            </div>
            <Button variant="outline" size="icon">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
