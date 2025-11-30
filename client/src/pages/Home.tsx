import { Link } from "wouter";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Smartphone,
  Zap,
  Search,
  ShoppingCart,
  Calendar,
  Shield,
  MessageCircle,
  FileText,
  ArrowRight,
  Check,
  Star,
  Users,
  Award,
  Clock,
  Store,
  Utensils,
  Briefcase,
  Heart,
  Camera,
} from "lucide-react";
import { Layout } from "@/components/Layout";

const websiteShowcases = [
  {
    id: 1,
    type: "E-Commerce",
    icon: Store,
    primaryColor: "from-violet-500 to-purple-600",
    accentColor: "bg-violet-500",
    layout: "ecommerce",
  },
  {
    id: 2,
    type: "Restaurant",
    icon: Utensils,
    primaryColor: "from-orange-500 to-red-500",
    accentColor: "bg-orange-500",
    layout: "restaurant",
  },
  {
    id: 3,
    type: "Business",
    icon: Briefcase,
    primaryColor: "from-blue-500 to-cyan-500",
    accentColor: "bg-blue-500",
    layout: "business",
  },
  {
    id: 4,
    type: "Healthcare",
    icon: Heart,
    primaryColor: "from-teal-500 to-emerald-500",
    accentColor: "bg-teal-500",
    layout: "healthcare",
  },
  {
    id: 5,
    type: "Portfolio",
    icon: Camera,
    primaryColor: "from-pink-500 to-rose-500",
    accentColor: "bg-pink-500",
    layout: "portfolio",
  },
];

function WebsiteShowcase({ showcase, isActive }: { showcase: typeof websiteShowcases[0]; isActive: boolean }) {
  const renderLayout = () => {
    switch (showcase.layout) {
      case "ecommerce":
        return (
          <div className="h-full bg-white dark:bg-slate-900 rounded-lg overflow-hidden">
            <div className="h-6 bg-violet-600 flex items-center justify-between px-3">
              <div className="flex items-center gap-2">
                <Store className="w-3 h-3 text-white" />
                <span className="text-white text-[10px] font-bold">ShopStyle</span>
              </div>
              <div className="flex gap-2">
                <div className="h-1.5 bg-white/60 rounded w-8" />
                <div className="h-1.5 bg-white/60 rounded w-8" />
                <div className="h-4 bg-white rounded-full px-2 flex items-center">
                  <ShoppingCart className="w-2 h-2 text-violet-600" />
                </div>
              </div>
            </div>
            <div className="p-3">
              <div className="h-16 bg-gradient-to-r from-violet-500 to-purple-600 rounded-lg flex items-center justify-center mb-3">
                <div className="text-center">
                  <div className="text-white text-xs font-bold">SUMMER SALE</div>
                  <div className="text-white/90 text-[10px]">Up to 50% Off</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["Dress", "Shoes", "Bags"].map((item, i) => (
                  <div key={i} className="bg-gray-100 dark:bg-slate-800 rounded-lg p-2">
                    <div className="h-10 bg-gradient-to-br from-violet-200 to-purple-200 dark:from-violet-900 dark:to-purple-900 rounded mb-1" />
                    <div className="text-[8px] font-medium text-gray-700 dark:text-gray-300">{item}</div>
                    <div className="text-[8px] text-violet-600 font-bold">$49.99</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "restaurant":
        return (
          <div className="h-full bg-white dark:bg-slate-900 rounded-lg overflow-hidden">
            <div className="h-20 bg-gradient-to-r from-orange-500 to-red-500 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Utensils className="w-5 h-5 text-white mx-auto mb-1" />
                  <div className="text-white text-sm font-bold">La Cuisine</div>
                  <div className="text-white/80 text-[9px]">Fine Dining Experience</div>
                </div>
              </div>
            </div>
            <div className="p-3">
              <div className="flex justify-center gap-3 mb-3">
                {["Menu", "Reservations", "Contact"].map((item, i) => (
                  <div key={i} className={`text-[8px] ${i === 1 ? 'text-orange-500 font-bold' : 'text-gray-500'}`}>{item}</div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {["Steak", "Pasta", "Seafood", "Desserts"].map((item, i) => (
                  <div key={i} className="bg-gradient-to-br from-orange-100 to-red-50 dark:from-orange-900/30 dark:to-red-900/30 rounded-lg p-2 text-center">
                    <div className="text-[9px] font-medium text-gray-700 dark:text-gray-300">{item}</div>
                  </div>
                ))}
              </div>
              <div className="mt-2 bg-orange-500 rounded-lg py-1 text-center">
                <span className="text-white text-[9px] font-medium">Book a Table</span>
              </div>
            </div>
          </div>
        );
      case "business":
        return (
          <div className="h-full bg-white dark:bg-slate-900 rounded-lg overflow-hidden">
            <div className="h-5 bg-blue-600 flex items-center justify-between px-3">
              <div className="flex items-center gap-1">
                <Briefcase className="w-2.5 h-2.5 text-white" />
                <span className="text-white text-[9px] font-bold">TechCorp</span>
              </div>
              <div className="flex gap-2">
                {["About", "Services", "Contact"].map((item, i) => (
                  <div key={i} className="text-white/80 text-[7px]">{item}</div>
                ))}
              </div>
            </div>
            <div className="p-3">
              <div className="h-14 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center px-3 mb-3">
                <div>
                  <div className="text-white text-[10px] font-bold">Innovate. Transform. Grow.</div>
                  <div className="text-white/80 text-[8px]">Enterprise Solutions</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mb-2">
                {[
                  { icon: Zap, label: "Fast" },
                  { icon: Shield, label: "Secure" },
                  { icon: Users, label: "Support" }
                ].map((item, i) => (
                  <div key={i} className="text-center">
                    <div className="w-6 h-6 mx-auto bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-1">
                      <item.icon className="w-3 h-3 text-blue-600" />
                    </div>
                    <div className="text-[7px] text-gray-600 dark:text-gray-400">{item.label}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <div className="flex-1 bg-blue-500 rounded py-1 text-center">
                  <span className="text-white text-[8px]">Get Started</span>
                </div>
                <div className="flex-1 border border-blue-500 rounded py-1 text-center">
                  <span className="text-blue-500 text-[8px]">Learn More</span>
                </div>
              </div>
            </div>
          </div>
        );
      case "healthcare":
        return (
          <div className="h-full bg-white dark:bg-slate-900 rounded-lg overflow-hidden">
            <div className="h-6 bg-teal-600 flex items-center justify-between px-3">
              <div className="flex items-center gap-1">
                <Heart className="w-3 h-3 text-white" />
                <span className="text-white text-[9px] font-bold">MediCare+</span>
              </div>
              <div className="h-4 bg-white rounded-full px-2 flex items-center">
                <span className="text-teal-600 text-[7px] font-medium">Book Now</span>
              </div>
            </div>
            <div className="p-3">
              <div className="h-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-lg flex items-center px-3 mb-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-2">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-white text-[9px] font-bold">24/7 Healthcare</div>
                  <div className="text-white/80 text-[7px]">Expert Doctors Available</div>
                </div>
              </div>
              <div className="space-y-2">
                {["General Checkup", "Specialist Care", "Emergency"].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 bg-teal-50 dark:bg-teal-900/20 rounded-lg p-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full" />
                    <span className="text-[8px] text-gray-700 dark:text-gray-300">{item}</span>
                    <ArrowRight className="w-2 h-2 text-teal-500 ml-auto" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "portfolio":
        return (
          <div className="h-full bg-white dark:bg-slate-900 rounded-lg overflow-hidden">
            <div className="h-5 flex items-center justify-between px-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-1">
                <Camera className="w-2.5 h-2.5 text-pink-500" />
                <span className="text-[9px] font-bold text-gray-800 dark:text-gray-200">Alex Studio</span>
              </div>
              <div className="flex gap-2">
                {["Work", "About", "Contact"].map((item, i) => (
                  <div key={i} className="text-gray-500 text-[7px]">{item}</div>
                ))}
              </div>
            </div>
            <div className="p-3">
              <div className="grid grid-cols-2 gap-2 mb-2">
                <div className="h-16 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                  <Camera className="w-6 h-6 text-white/80" />
                </div>
                <div className="space-y-2">
                  <div className="h-7 bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg" />
                  <div className="h-7 bg-gradient-to-r from-rose-400 to-orange-400 rounded-lg" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-1">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className={`h-8 rounded bg-gradient-to-br ${
                    i % 3 === 0 ? 'from-pink-300 to-rose-400' :
                    i % 3 === 1 ? 'from-purple-300 to-pink-400' :
                    'from-rose-300 to-orange-400'
                  }`} />
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`absolute inset-0 transition-all duration-700 ${
        isActive ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}
    >
      {renderLayout()}
    </div>
  );
}

function AnimatedBrowserMockup() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % websiteShowcases.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const activeShowcase = websiteShowcases[activeIndex];

  return (
    <div className="relative w-full aspect-square max-w-lg mx-auto">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl transform rotate-3 animate-pulse" />
      <div className="absolute inset-0 bg-card border border-border rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-border bg-muted/30">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <div className="flex-1 mx-4">
              <div className="h-5 bg-background rounded-full flex items-center px-3">
                <div className="w-2 h-2 rounded-full bg-muted-foreground/30 mr-2" />
                <div className="h-2 bg-muted rounded w-32" />
              </div>
            </div>
          </div>
        </div>
        <div className="p-4 relative h-[calc(100%-56px)]">
          {websiteShowcases.map((showcase, index) => (
            <WebsiteShowcase
              key={showcase.id}
              showcase={showcase}
              isActive={index === activeIndex}
            />
          ))}
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-background/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
          <activeShowcase.icon className={`w-4 h-4`} style={{ color: activeShowcase.accentColor.replace("bg-", "") === "violet-500" ? "#8b5cf6" : activeShowcase.accentColor.replace("bg-", "") === "orange-500" ? "#f97316" : activeShowcase.accentColor.replace("bg-", "") === "blue-500" ? "#3b82f6" : activeShowcase.accentColor.replace("bg-", "") === "teal-500" ? "#14b8a6" : "#ec4899" }} />
          <span className="text-xs font-medium">{activeShowcase.type}</span>
          <div className="flex gap-1.5 ml-2">
            {websiteShowcases.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "bg-primary w-4"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                data-testid={`dot-showcase-${index}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const stats = [
  { value: "150+", label: "Projects Delivered", icon: Award },
  { value: "98%", label: "Client Satisfaction", icon: Star },
  { value: "5+", label: "Years Experience", icon: Clock },
  { value: "50+", label: "Happy Clients", icon: Users },
];

const services = [
  {
    icon: Smartphone,
    title: "Responsive Design",
    description:
      "Websites that look stunning on every device - desktop, tablet, and mobile.",
  },
  {
    icon: Zap,
    title: "Fast Loading",
    description:
      "Optimized performance for lightning-fast load times and better user experience.",
  },
  {
    icon: Search,
    title: "SEO-Ready",
    description:
      "Built with search engines in mind to help your business get discovered online.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Integration",
    description:
      "Connect with customers instantly through integrated WhatsApp buttons.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Ready",
    description:
      "Sell products online with secure payment processing and inventory management.",
  },
  {
    icon: Calendar,
    title: "Booking Systems",
    description:
      "Let customers book appointments directly through your website.",
  },
];

const benefits = [
  "Custom designs tailored to your brand",
  "Mobile-first responsive approach",
  "Fast page load speeds under 3 seconds",
  "Search engine optimization included",
  "Secure SSL certificate setup",
  "Easy content management system",
  "Ongoing support and maintenance",
  "Conversion-focused layouts",
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Owner, Bloom Boutique",
    content:
      "LightWeb Smart transformed our online presence completely. Our new website loads incredibly fast and looks beautiful on all devices. Sales increased by 40% within the first month!",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "CEO, TechStart Solutions",
    content:
      "Professional, responsive, and delivered on time. The team understood our vision perfectly and created a website that truly represents our brand. Highly recommended!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Founder, Wellness Hub",
    content:
      "The booking system they integrated has saved us hours of admin work. Our clients love how easy it is to schedule appointments. Best investment we've made!",
    rating: 5,
  },
];

const pricingPreview = [
  {
    name: "Starter",
    price: "$499",
    description: "Perfect for small businesses",
    features: ["5 Pages", "Mobile Responsive", "Basic SEO", "Contact Form"],
  },
  {
    name: "Business",
    price: "$999",
    description: "For growing businesses",
    features: [
      "10 Pages",
      "Advanced SEO",
      "WhatsApp Integration",
      "Blog Setup",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "$1,999",
    description: "Full-featured solution",
    features: [
      "Unlimited Pages",
      "E-commerce Ready",
      "Booking System",
      "Priority Support",
    ],
  },
];

export default function Home() {
  return (
    <Layout>
      <section
        className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-background via-card to-background overflow-hidden"
        data-testid="section-hero"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(var(--primary)/0.05),transparent_50%)]" />

        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <Badge variant="secondary" className="mb-6">
                Professional Web Development
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
                Build Your Dream Website{" "}
                <span className="text-primary">Today</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl leading-relaxed">
                We create professional, responsive, and fast-loading websites
                that help small and medium businesses thrive online. Get a
                website that converts visitors into customers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact">
                  <Button size="lg" className="text-base" data-testid="button-hero-start">
                    Get Started <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/pricing">
                  <Button
                    variant="outline"
                    size="lg"
                    className="text-base"
                    data-testid="button-hero-pricing"
                  >
                    View Pricing
                  </Button>
                </Link>
              </div>
            </div>

            <div className="hidden lg:block relative animate-fade-in-delay-2">
              <AnimatedBrowserMockup />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card border-y border-border" data-testid="section-stats">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`text-center animate-fade-in-delay-${Math.min(index + 1, 3)}`}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl md:text-4xl font-bold mb-1" data-testid={`stat-value-${index}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" data-testid="section-services">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Our Services
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need for Online Success
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From responsive design to e-commerce, we provide comprehensive web
              solutions tailored to your business needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="group hover-elevate transition-all duration-300"
                data-testid={`card-service-${index}`}
              >
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline" size="lg" data-testid="button-view-services">
                View All Services <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card" data-testid="section-why-choose">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                Why Choose Us
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                We Build Websites That{" "}
                <span className="text-primary">Drive Results</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                With over 5 years of experience and 150+ successful projects,
                we've helped businesses like yours establish a powerful online
                presence. Our focus is on creating websites that not only look
                great but also convert visitors into customers.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3"
                    data-testid={`benefit-${index}`}
                  >
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/about">
                  <Button size="lg" data-testid="button-learn-more">
                    Learn More About Us <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <Card className="p-6">
                    <div className="text-4xl font-bold text-primary mb-2">
                      &lt;3s
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Average page load time
                    </p>
                  </Card>
                  <Card className="p-6 bg-primary text-primary-foreground">
                    <Shield className="w-8 h-8 mb-3" />
                    <div className="font-semibold mb-1">SSL Secured</div>
                    <p className="text-sm opacity-90">
                      Every website comes with free SSL
                    </p>
                  </Card>
                </div>
                <div className="space-y-4 mt-8">
                  <Card className="p-6">
                    <FileText className="w-8 h-8 text-primary mb-3" />
                    <div className="font-semibold mb-1">SEO Optimized</div>
                    <p className="text-sm text-muted-foreground">
                      Built for search engines
                    </p>
                  </Card>
                  <Card className="p-6">
                    <div className="text-4xl font-bold text-primary mb-2">
                      24/7
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Support availability
                    </p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24" data-testid="section-testimonials">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Testimonials
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our satisfied
              clients have to say about working with us.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={testimonial.name}
                className="hover-elevate transition-all duration-300"
                data-testid={`card-testimonial-${index}`}
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card" data-testid="section-pricing-preview">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Pricing
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Transparent Pricing for Every Budget
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect plan for your business. No hidden fees, no
              surprises.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPreview.map((plan, index) => (
              <Card
                key={plan.name}
                className={`relative ${
                  plan.popular
                    ? "border-2 border-primary scale-105 shadow-xl"
                    : ""
                }`}
                data-testid={`card-pricing-${index}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    {plan.description}
                  </p>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">one-time</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/pricing">
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                    >
                      Get Started
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/pricing">
              <Button variant="outline" size="lg" data-testid="button-view-pricing">
                View Full Pricing Details <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="py-24 bg-primary text-primary-foreground"
        data-testid="section-cta"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Online Presence?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Get a professional website that attracts customers and grows your
            business. Let's discuss your project today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
                data-testid="button-cta-contact"
              >
                Get Your Free Quote <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid="button-cta-whatsapp"
              >
                <MessageCircle className="w-4 h-4 mr-2" /> Chat on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
