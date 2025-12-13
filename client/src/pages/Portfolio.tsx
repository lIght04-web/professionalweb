import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ExternalLink, TrendingUp, Users, Clock, Star, CheckCircle, Play } from "lucide-react";

import seoAnalyticsImage from "@assets/GaRL6X7WMAAlF37website2_1765667094990.jpg";
import seoAgencyImage from "@assets/G7GjU3gbgAAa6jtwebsite_1765667094991.jpg";

const videoShowcases = [
  {
    id: "showcase-1",
    title: "Modern Web Animation",
    category: "UI/UX Design",
    video: "/videos/ssstwitter.com_1765665489155_1765667119194.mp4",
  },
  {
    id: "showcase-2",
    title: "Interactive Dashboard",
    category: "SaaS Design",
    video: "/videos/ssstwitter.com_1765665771942_1765667119193.mp4",
  },
  {
    id: "showcase-3",
    title: "E-commerce Flow",
    category: "E-commerce",
    video: "/videos/ssstwitter.com_1765666119387_1765667035510.mp4",
  },
  {
    id: "showcase-4",
    title: "Landing Page Animation",
    category: "Marketing",
    video: "/videos/ssstwitter.com_1765666321286_1765667035510.mp4",
  },
  {
    id: "showcase-5",
    title: "Mobile App Preview",
    category: "App Design",
    video: "/videos/ssstwitter.com_1765666471061_1765667035509.mp4",
  },
  {
    id: "showcase-6",
    title: "Product Showcase",
    category: "Product Design",
    video: "/videos/ssstwitter.com_1765666704134_1765667035508.mp4",
  },
  {
    id: "showcase-7",
    title: "Brand Animation",
    category: "Branding",
    video: "/videos/ssstwitter.com_1765666952956_1765667035508.mp4",
  },
];

const portfolioProjects = [
  {
    id: "analytics-platform",
    title: "Analytics Pro Platform",
    category: "SaaS",
    description: "A comprehensive analytics platform helping businesses track SEO performance and growth metrics.",
    challenge: "The client needed a modern, data-driven platform to help agencies and consultants visualize SEO results.",
    solution: "Built a stunning dark-themed SaaS landing page with animated data visualizations, pricing tiers, and trust indicators.",
    results: [
      { metric: "Conversions", value: "+280%", description: "Increase in sign-ups" },
      { metric: "Bounce Rate", value: "-45%", description: "Improved engagement" },
      { metric: "Page Speed", value: "98", description: "Lighthouse score" },
    ],
    testimonial: {
      quote: "The new platform design has completely transformed our conversion rates. The dark theme and animations really stand out.",
      author: "Michael Chen",
      role: "CEO, Analytics Pro",
    },
    image: seoAnalyticsImage,
    tags: ["SaaS", "Dark Theme", "Analytics", "Modern UI"],
    liveUrl: "#",
    featured: true,
  },
  {
    id: "digiket-seo",
    title: "Digiket SEO Agency",
    category: "Digital Agency",
    description: "A high-impact SEO agency website designed to attract enterprise clients and showcase AI-powered services.",
    challenge: "The agency needed a professional website that conveyed their expertise in AI-enhanced SEO strategies.",
    solution: "Created a clean, modern website with service showcases, pricing packages, and client testimonials with strong CTAs.",
    results: [
      { metric: "Leads", value: "+350%", description: "Monthly inquiries" },
      { metric: "SEO Ranking", value: "Top 3", description: "For target keywords" },
      { metric: "Client Trust", value: "95%", description: "Satisfaction rate" },
    ],
    testimonial: {
      quote: "Our new website perfectly positions us as industry leaders. The design quality speaks volumes about our services.",
      author: "Amanda Roberts",
      role: "Founder, Digiket",
    },
    image: seoAgencyImage,
    tags: ["SEO Agency", "AI Services", "Enterprise", "Lead Generation"],
    liveUrl: "#",
    featured: true,
  },
  {
    id: "bloom-boutique",
    title: "Bloom Boutique",
    category: "E-commerce",
    description: "A luxury flower shop that needed an online presence to reach more customers and streamline orders.",
    challenge: "The client had no online presence and was losing customers to competitors with e-commerce websites.",
    solution: "Built a beautiful e-commerce platform with product galleries, same-day delivery scheduling, and secure payment processing.",
    results: [
      { metric: "Online Sales", value: "+340%", description: "Increase in first 6 months" },
      { metric: "Order Time", value: "-65%", description: "Reduction in order processing" },
      { metric: "Customer Reach", value: "3x", description: "Expanded delivery area" },
    ],
    testimonial: {
      quote: "LightWeb Smart transformed our business. We now reach customers we never could before, and our online sales have exceeded all expectations.",
      author: "Maria Santos",
      role: "Owner, Bloom Boutique",
    },
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=500&fit=crop",
    tags: ["E-commerce", "WooCommerce", "Payment Integration", "Mobile-First"],
    liveUrl: "#",
    featured: true,
  },
  {
    id: "peak-fitness",
    title: "Peak Fitness Studio",
    category: "Business Website",
    description: "A modern fitness studio that needed a website with class booking and membership management.",
    challenge: "Managing class schedules and memberships was done manually, leading to double bookings and frustrated customers.",
    solution: "Created a responsive website with integrated booking system, class schedules, and automated email reminders.",
    results: [
      { metric: "Bookings", value: "+180%", description: "Online class registrations" },
      { metric: "Admin Time", value: "-70%", description: "Saved on scheduling" },
      { metric: "Retention", value: "+45%", description: "Member retention rate" },
    ],
    testimonial: {
      quote: "The booking system has been a game-changer. Our clients love the convenience, and we've eliminated no-shows almost entirely.",
      author: "James Mitchell",
      role: "Founder, Peak Fitness",
    },
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=500&fit=crop",
    tags: ["Booking System", "WordPress", "Responsive Design", "Automation"],
    liveUrl: "#",
    featured: true,
  },
  {
    id: "greenleaf-restaurant",
    title: "GreenLeaf Restaurant",
    category: "Restaurant",
    description: "A farm-to-table restaurant wanting to showcase their menu and accept online reservations.",
    challenge: "Phone-only reservations were limiting capacity and customers couldn't view the seasonal menu online.",
    solution: "Designed an elegant website featuring the menu, story, and integrated reservation system with table management.",
    results: [
      { metric: "Reservations", value: "+220%", description: "Increase in bookings" },
      { metric: "No-Shows", value: "-80%", description: "Reduction with SMS reminders" },
      { metric: "Revenue", value: "+35%", description: "Growth in 3 months" },
    ],
    testimonial: {
      quote: "Our new website perfectly captures the essence of our restaurant. The reservation system alone has paid for the investment many times over.",
      author: "Chef David Park",
      role: "Owner, GreenLeaf Restaurant",
    },
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop",
    tags: ["Restaurant", "Reservations", "Menu Display", "SEO"],
    liveUrl: "#",
    featured: true,
  },
  {
    id: "coastal-realty",
    title: "Coastal Realty Group",
    category: "Real Estate",
    description: "A real estate agency that needed a modern platform to showcase properties and generate leads.",
    challenge: "Their outdated website wasn't mobile-friendly and lacked proper search functionality for properties.",
    solution: "Built a fast, responsive website with advanced property search, virtual tours, and lead capture forms.",
    results: [
      { metric: "Leads", value: "+290%", description: "Monthly lead generation" },
      { metric: "Mobile Traffic", value: "+400%", description: "Increase in mobile users" },
      { metric: "Time on Site", value: "+3min", description: "Average session duration" },
    ],
    testimonial: {
      quote: "The new website has completely transformed how we do business. Our agents now close deals faster with better-qualified leads.",
      author: "Sarah Johnson",
      role: "Broker, Coastal Realty",
    },
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop",
    tags: ["Real Estate", "Property Search", "Lead Generation", "Virtual Tours"],
    liveUrl: "#",
    featured: false,
  },
  {
    id: "urban-threads",
    title: "Urban Threads Clothing",
    category: "E-commerce",
    description: "An independent fashion brand looking to launch their online store and expand beyond local markets.",
    challenge: "Limited to in-store sales only, missing out on the growing online fashion market.",
    solution: "Developed a stylish e-commerce store with size guides, lookbooks, and integrated inventory management.",
    results: [
      { metric: "Online Revenue", value: "$85K", description: "First quarter sales" },
      { metric: "Countries", value: "12+", description: "Shipping destinations" },
      { metric: "Return Rate", value: "< 5%", description: "Below industry average" },
    ],
    testimonial: {
      quote: "Going online was the best decision we made. LightWeb Smart created a store that truly represents our brand aesthetic.",
      author: "Alex Rivera",
      role: "Founder, Urban Threads",
    },
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=500&fit=crop",
    tags: ["E-commerce", "Fashion", "Shopify", "International"],
    liveUrl: "#",
    featured: false,
  },
  {
    id: "clarity-law",
    title: "Clarity Law Partners",
    category: "Professional Services",
    description: "A law firm needing a professional website that builds trust and generates consultation requests.",
    challenge: "Their old website didn't reflect their expertise and wasn't generating quality inquiries.",
    solution: "Created a authoritative website with practice area pages, team profiles, and secure contact forms.",
    results: [
      { metric: "Inquiries", value: "+200%", description: "Monthly consultations" },
      { metric: "Qualified Leads", value: "+85%", description: "Quality improvement" },
      { metric: "SEO Ranking", value: "Top 5", description: "For local keywords" },
    ],
    testimonial: {
      quote: "Our new website positions us as the experts we are. The quality of inquiries has improved dramatically since launch.",
      author: "Jennifer Adams",
      role: "Partner, Clarity Law",
    },
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=500&fit=crop",
    tags: ["Professional Services", "SEO", "Lead Generation", "Trust Building"],
    liveUrl: "#",
    featured: false,
  },
];

const categories = ["All", "E-commerce", "Business Website", "Restaurant", "Real Estate", "Professional Services", "SaaS", "Digital Agency"];

export default function Portfolio() {
  const featuredProjects = portfolioProjects.filter((p) => p.featured);
  const otherProjects = portfolioProjects.filter((p) => !p.featured);

  return (
    <Layout>
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background" data-testid="section-portfolio-hero">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Badge variant="secondary" className="mb-4" data-testid="badge-portfolio">
            Our Work
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Success Stories & Case Studies
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See how we've helped businesses like yours grow online. Each project 
            represents a partnership built on trust, creativity, and results.
          </p>
        </div>
      </section>

      <section className="py-8 border-b" data-testid="section-portfolio-stats">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div data-testid="stat-projects">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">150+</div>
              <div className="text-muted-foreground text-sm">Projects Delivered</div>
            </div>
            <div data-testid="stat-satisfaction">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">98%</div>
              <div className="text-muted-foreground text-sm">Client Satisfaction</div>
            </div>
            <div data-testid="stat-industries">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">25+</div>
              <div className="text-muted-foreground text-sm">Industries Served</div>
            </div>
            <div data-testid="stat-growth">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">3.5x</div>
              <div className="text-muted-foreground text-sm">Avg. Client Growth</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 border-b" data-testid="section-portfolio-categories">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category, index) => (
              <Button
                key={category}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
                data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" data-testid="section-featured-projects">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">Featured Case Studies</h2>
          <div className="space-y-16">
            {featuredProjects.map((project, index) => (
              <Card key={project.id} className="overflow-hidden" data-testid={`card-featured-project-${index}`}>
                <div className="grid lg:grid-cols-2 gap-0">
                  <div className="aspect-video lg:aspect-auto overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-8 lg:p-10 flex flex-col justify-center">
                    <Badge variant="outline" className="w-fit mb-4">{project.category}</Badge>
                    <h3 className="text-2xl md:text-3xl font-bold mb-3">{project.title}</h3>
                    <p className="text-muted-foreground mb-6">{project.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold mb-2">The Challenge</h4>
                      <p className="text-muted-foreground text-sm">{project.challenge}</p>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold mb-2">Our Solution</h4>
                      <p className="text-muted-foreground text-sm">{project.solution}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {project.results.map((result, i) => (
                        <div key={i} className="text-center p-3 bg-primary/5 rounded-lg">
                          <div className="text-xl md:text-2xl font-bold text-primary">{result.value}</div>
                          <div className="text-xs text-muted-foreground">{result.metric}</div>
                        </div>
                      ))}
                    </div>

                    <blockquote className="border-l-4 border-primary pl-4 mb-6">
                      <p className="text-sm italic text-muted-foreground mb-2">"{project.testimonial.quote}"</p>
                      <footer className="text-sm">
                        <strong>{project.testimonial.author}</strong>
                        <span className="text-muted-foreground"> - {project.testimonial.role}</span>
                      </footer>
                    </blockquote>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary/5" data-testid="section-more-projects">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">More Success Stories</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project, index) => (
              <Card key={project.id} className="overflow-hidden hover-elevate" data-testid={`card-project-${index}`}>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3">{project.category}</Badge>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{project.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm mb-4">
                    {project.results.slice(0, 2).map((result, i) => (
                      <div key={i} className="flex items-center gap-1 text-primary">
                        <TrendingUp className="w-4 h-4" />
                        <span className="font-semibold">{result.value}</span>
                        <span className="text-muted-foreground">{result.metric}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {project.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" data-testid="section-video-showcase">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">Design Showcases</Badge>
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Design Process in Motion</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Watch our design concepts come to life. These video showcases demonstrate our 
              attention to detail and commitment to creating stunning digital experiences.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {videoShowcases.map((showcase, index) => (
              <Card key={showcase.id} className="overflow-visible hover-elevate" data-testid={`card-video-showcase-${index}`}>
                <div className="aspect-[9/16] overflow-hidden rounded-t-md relative group bg-muted">
                  <video
                    src={showcase.video}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onMouseEnter={(e) => {
                      const video = e.currentTarget;
                      video.play().catch(() => {});
                    }}
                    onMouseLeave={(e) => {
                      const video = e.currentTarget;
                      video.pause();
                      video.currentTime = 0;
                    }}
                    onTouchStart={(e) => {
                      const video = e.currentTarget;
                      video.play().catch(() => {});
                    }}
                    onTouchEnd={(e) => {
                      const video = e.currentTarget;
                      video.pause();
                      video.currentTime = 0;
                    }}
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Play className="w-5 h-5 text-white ml-0.5" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <Badge variant="outline" className="mb-2 text-xs">{showcase.category}</Badge>
                  <h3 className="font-semibold text-sm">{showcase.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary/5" data-testid="section-process-overview">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">How We Deliver Results</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every successful project follows our proven process, ensuring quality 
              and satisfaction at every step.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discover", description: "We learn about your business, goals, and target audience" },
              { step: "02", title: "Design", description: "Create stunning visuals that align with your brand" },
              { step: "03", title: "Develop", description: "Build your website with clean code and best practices" },
              { step: "04", title: "Deliver", description: "Launch, train, and support your continued success" },
            ].map((item, index) => (
              <div key={item.step} className="text-center" data-testid={`process-step-${index}`}>
                <div className="text-4xl font-bold text-primary/20 mb-2">{item.step}</div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-primary-foreground" data-testid="section-portfolio-cta">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Be Our Next Success Story?
          </h2>
          <p className="opacity-90 mb-8 max-w-2xl mx-auto">
            Join the businesses that have transformed their online presence with LightWeb Smart. 
            Let's discuss how we can help you achieve similar results.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" variant="secondary" data-testid="button-portfolio-cta">
                Start Your Project
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" data-testid="button-view-pricing">
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
