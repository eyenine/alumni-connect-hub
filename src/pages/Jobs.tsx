import { useState } from "react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Building2, Clock, Briefcase, DollarSign, Lock, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const jobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    company: "TechVentures BD",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    remote: "Hybrid",
    experience: "5+ years",
    postedBy: "Mahmudul Hasan (Batch 1998)",
    postedDate: "2 days ago",
    logo: "https://images.unsplash.com/photo-1549924231-f129b911e442?w=100&h=100&fit=crop",
    tags: ["React", "Node.js", "TypeScript"],
  },
  {
    id: 2,
    title: "Product Manager",
    company: "DataPulse Analytics",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    remote: "On-site",
    experience: "3-5 years",
    postedBy: "Kamal Ahmed (Batch 2010)",
    postedDate: "1 week ago",
    logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop",
    tags: ["Product Strategy", "Agile", "Data Analytics"],
  },
  {
    id: 3,
    title: "Machine Learning Engineer",
    company: "AI Solutions Inc",
    location: "Singapore",
    type: "Full-time",
    remote: "Remote",
    experience: "4+ years",
    postedBy: "Fatima Rahman (Batch 2005)",
    postedDate: "3 days ago",
    logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=100&h=100&fit=crop",
    tags: ["Python", "TensorFlow", "MLOps"],
  },
  {
    id: 4,
    title: "Frontend Developer",
    company: "Pathao",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    remote: "Hybrid",
    experience: "2-4 years",
    postedBy: "Rafiq Islam (Batch 2008)",
    postedDate: "5 days ago",
    logo: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100&h=100&fit=crop",
    tags: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: 5,
    title: "Cloud Solutions Architect",
    company: "CloudFirst BD",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    remote: "Remote",
    experience: "6+ years",
    postedBy: "Tanvir Hossain (Batch 2003)",
    postedDate: "1 day ago",
    logo: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=100&h=100&fit=crop",
    tags: ["AWS", "Kubernetes", "Terraform"],
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "TechVentures BD",
    location: "Dhaka, Bangladesh",
    type: "Full-time",
    remote: "On-site",
    experience: "3+ years",
    postedBy: "Mahmudul Hasan (Batch 1998)",
    postedDate: "4 days ago",
    logo: "https://images.unsplash.com/photo-1549924231-f129b911e442?w=100&h=100&fit=crop",
    tags: ["Docker", "CI/CD", "Linux"],
  },
];

const jobTypes = ["All", "Full-time", "Part-time", "Contract", "Internship"];
const remoteOptions = ["All", "Remote", "Hybrid", "On-site"];
const experienceLevels = ["All", "Entry Level", "1-3 years", "3-5 years", "5+ years"];

export default function Jobs() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedRemote, setSelectedRemote] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "All" || job.type === selectedType;
    const matchesRemote = selectedRemote === "All" || job.remote === selectedRemote;
    return matchesSearch && matchesType && matchesRemote;
  });

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-hero-gradient pattern-grid">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="badge-gold mb-4">Career Opportunities</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Job <span className="text-gradient-gold">Board</span>
            </h1>
            <p className="text-lg text-primary-foreground/70">
              Exclusive job opportunities from alumni-led companies and partner organizations.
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
                placeholder="Search jobs or companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4 w-full md:w-auto">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full md:w-40">
                  <Briefcase className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  {jobTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedRemote} onValueChange={setSelectedRemote}>
                <SelectTrigger className="w-full md:w-40">
                  <MapPin className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Work Mode" />
                </SelectTrigger>
                <SelectContent>
                  {remoteOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Jobs List */}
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
                Sign in to view salary information, apply to jobs, and get personalized recommendations.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="stat-card">
              <div className="font-display text-2xl font-bold text-foreground">500+</div>
              <div className="text-sm text-muted-foreground">Active Jobs</div>
            </div>
            <div className="stat-card">
              <div className="font-display text-2xl font-bold text-foreground">150+</div>
              <div className="text-sm text-muted-foreground">Companies</div>
            </div>
            <div className="stat-card">
              <div className="font-display text-2xl font-bold text-foreground">50+</div>
              <div className="text-sm text-muted-foreground">New This Week</div>
            </div>
            <div className="stat-card">
              <div className="font-display text-2xl font-bold text-foreground">1,200+</div>
              <div className="text-sm text-muted-foreground">Placements</div>
            </div>
          </div>

          {/* Jobs */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="group bg-card rounded-2xl p-6 border border-border card-hover"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Logo */}
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={job.logo}
                      alt={job.company}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
                          {job.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Building2 className="w-4 h-4" />
                            <span className="text-sm">{job.company}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">{job.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">{job.postedDate}</span>
                          </div>
                        </div>
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{job.type}</Badge>
                        <Badge className={
                          job.remote === "Remote" ? "bg-success/10 text-success" :
                          job.remote === "Hybrid" ? "bg-warning/10 text-warning" :
                          "bg-primary/10 text-primary"
                        }>
                          {job.remote}
                        </Badge>
                        <Badge variant="outline">{job.experience}</Badge>
                      </div>
                    </div>

                    {/* Tags & Posted By */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-4">
                      <div className="flex flex-wrap gap-2">
                        {job.tags.map((tag) => (
                          <Badge key={tag} className="bg-accent/10 text-accent">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Posted by <span className="text-accent">{job.postedBy}</span>
                      </div>
                    </div>
                  </div>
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
              <Button variant="ghost" size="sm">20</Button>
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
