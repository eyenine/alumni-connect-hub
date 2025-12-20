import { useState } from "react";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Search, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const events = [
  {
    id: 1,
    title: "Annual Alumni Reunion 2024",
    date: "March 15, 2024",
    time: "6:00 PM - 10:00 PM",
    location: "IIT JU Campus, Main Auditorium",
    type: "In-Person",
    category: "Reunion",
    attendees: 250,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    description: "Join us for the biggest alumni gathering of the year! Network with fellow graduates, enjoy great food, and celebrate our shared legacy.",
  },
  {
    id: 2,
    title: "Tech Talk: AI in Bangladesh",
    date: "February 28, 2024",
    time: "7:00 PM - 9:00 PM",
    location: "Virtual (Zoom)",
    type: "Virtual",
    category: "Workshop",
    attendees: 180,
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop",
    description: "Explore the latest trends in AI and machine learning with industry experts. Perfect for tech enthusiasts and professionals.",
  },
  {
    id: 3,
    title: "Career Mentorship Workshop",
    date: "March 5, 2024",
    time: "4:00 PM - 6:00 PM",
    location: "IIT JU Conference Hall",
    type: "In-Person",
    category: "Career",
    attendees: 75,
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&h=400&fit=crop",
    description: "Get career guidance from successful alumni. Learn about job hunting, interview skills, and career growth strategies.",
  },
  {
    id: 4,
    title: "Startup Showcase 2024",
    date: "March 20, 2024",
    time: "2:00 PM - 6:00 PM",
    location: "IIT JU Innovation Hub",
    type: "In-Person",
    category: "Networking",
    attendees: 120,
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=400&fit=crop",
    description: "Discover innovative startups founded by IIT JU alumni. Connect with entrepreneurs and explore collaboration opportunities.",
  },
  {
    id: 5,
    title: "Women in Tech Panel Discussion",
    date: "March 8, 2024",
    time: "5:00 PM - 7:00 PM",
    location: "Virtual (Google Meet)",
    type: "Virtual",
    category: "Workshop",
    attendees: 200,
    image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&h=400&fit=crop",
    description: "Celebrate International Women's Day with inspiring stories from women leaders in technology.",
  },
  {
    id: 6,
    title: "Alumni Sports Day",
    date: "April 1, 2024",
    time: "9:00 AM - 5:00 PM",
    location: "IIT JU Sports Complex",
    type: "In-Person",
    category: "Social",
    attendees: 150,
    image: "https://images.unsplash.com/photo-1461896836934- voices-of-the-game?w=600&h=400&fit=crop",
    description: "Relive your campus days with friendly sports competitions. Cricket, football, badminton, and more!",
  },
];

const categories = ["All", "Reunion", "Workshop", "Career", "Networking", "Social"];
const types = ["All", "In-Person", "Virtual"];

export default function Events() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
    const matchesType = selectedType === "All" || event.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-hero-gradient pattern-grid">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <span className="badge-gold mb-4">Community Events</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              Upcoming <span className="text-gradient-gold">Events</span>
            </h1>
            <p className="text-lg text-primary-foreground/70">
              Join networking events, workshops, and reunions. Stay connected with the IIT JU alumni community.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-card border-b border-border sticky top-20 z-30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4 w-full md:w-auto">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Event Type" />
                </SelectTrigger>
                <SelectContent>
                  {types.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {filteredEvents.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No events found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <div
                  key={event.id}
                  className="group bg-card rounded-2xl overflow-hidden border border-border card-hover"
                >
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <Badge
                      className={`absolute top-4 left-4 ${
                        event.type === "Virtual"
                          ? "bg-success text-success-foreground"
                          : "bg-primary text-primary-foreground"
                      }`}
                    >
                      {event.type}
                    </Badge>
                    <Badge className="absolute top-4 right-4 bg-card/90 text-foreground">
                      {event.category}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors line-clamp-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {event.description}
                    </p>
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-accent" />
                        <span className="text-sm">{event.date} • {event.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-accent" />
                        <span className="text-sm">{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-accent" />
                        <span className="text-sm">{event.attendees} attending</span>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-6 pt-4 border-t border-border">
                      <p className="text-sm text-muted-foreground">
                        <span className="text-accent font-medium">Sign in</span> to RSVP for this event
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <Button variant="outline" size="icon" disabled>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="gold" size="sm">1</Button>
              <Button variant="ghost" size="sm">2</Button>
              <Button variant="ghost" size="sm">3</Button>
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
