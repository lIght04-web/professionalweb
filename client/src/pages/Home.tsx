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
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Layout } from "@/components/Layout";

import compassImg from "@assets/screencapture-compass-2025-11-13-19_16_16_1764471274078.png";
import sothebysImg from "@assets/screencapture-sothebysrealty-eng-2025-11-13-19_30_33_1764471301654.png";
import jhlImg from "@assets/screencapture-jhlconstructors-2025-11-27-16_29_25_1764471329091.png";
import meinekeImg from "@assets/screencapture-meineke-2025-11-21-06_32_13_1764471377896.png";

import gymImg from "@assets/stock_images/modern_gym_fitness_c_6b8e7ed4.jpg";
import realEstateImg from "@assets/stock_images/luxury_modern_real_e_3ffc69ec.jpg";
import saasImg from "@assets/stock_images/modern_saas_software_cc56569c.jpg";
import mechanicImg from "@assets/stock_images/auto_mechanic_worksh_ee7a74b4.jpg";
import plumbingImg from "@assets/stock_images/professional_plumber_ffe2b8d9.jpg";
import restaurantImg from "@assets/stock_images/elegant_restaurant_i_944c3389.jpg";
import fashionImg from "@assets/stock_images/fashion_clothing_sto_ef0eee3b.jpg";
import healthcareImg from "@assets/stock_images/modern_medical_healt_ef063768.jpg";

const websiteShowcases = [
  {
    id: 1,
    name: "Compass Real Estate",
    image: compassImg,
  },
  {
    id: 2,
    name: "Sotheby's Realty",
    image: sothebysImg,
  },
  {
    id: 3,
    name: "JHL Constructors",
    image: jhlImg,
  },
  {
    id: 4,
    name: "Meineke Auto",
    image: meinekeImg,
  },
];

const industryShowcase = [
  { id: 1, name: "Gym & Fitness", image: gymImg },
  { id: 2, name: "Real Estate", image: realEstateImg },
  { id: 3, name: "SaaS & Technology", image: saasImg },
  { id: 4, name: "Auto & Mechanical", image: mechanicImg },
  { id: 5, name: "Plumbing Services", image: plumbingImg },
  { id: 6, name: "Restaurant & Dining", image: restaurantImg },
  { id: 7, name: "Fashion & Apparel", image: fashionImg },
  { id: 8, name: "Healthcare & Medical", image: healthcareImg },
];

function HeroBackgroundSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % websiteShowcases.length);
      setScrollPosition(0);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const scrollInterval = setInterval(() => {
      setScrollPosition((prev) => {
        if (prev >= 40) return 0;
        return prev + 0.3;
      });
    }, 50);
    return () => clearInterval(scrollInterval);
  }, [activeIndex]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {websiteShowcases.map((showcase, index) => (
        <div
          key={showcase.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <div 
            className="w-full h-full transition-transform duration-100 ease-linear"
            style={{ 
              transform: index === activeIndex ? `translateY(-${scrollPosition}%)` : 'translateY(0%)'
            }}
          >
            <img
              src={showcase.image}
              alt={showcase.name}
              className="w-full h-auto min-h-full object-cover object-top"
            />
          </div>
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/60 to-background/20" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/40" />
    </div>
  );
}

function AnimatedBrowserMockup() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % websiteShowcases.length);
      setScrollPosition(0);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const scrollInterval = setInterval(() => {
      setScrollPosition((prev) => {
        if (prev >= 60) return 0;
        return prev + 0.5;
      });
    }, 50);
    return () => clearInterval(scrollInterval);
  }, [activeIndex]);

  const activeShowcase = websiteShowcases[activeIndex];

  return (
    <div className="relative w-full aspect-square max-w-lg mx-auto">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl transform rotate-3" />
      <div className="absolute inset-0 bg-card border border-border rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-3 border-b border-border bg-muted/30">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <div className="flex-1 mx-3">
              <div className="h-5 bg-background rounded-full flex items-center px-3">
                <div className="w-2 h-2 rounded-full bg-muted-foreground/30 mr-2" />
                <span className="text-[10px] text-muted-foreground truncate">{activeShowcase.name}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="relative h-[calc(100%-52px)] overflow-hidden">
          {websiteShowcases.map((showcase, index) => (
            <div
              key={showcase.id}
              className={`absolute inset-0 transition-all duration-700 ${
                index === activeIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <div 
                className="w-full transition-transform duration-100 ease-linear"
                style={{ 
                  transform: index === activeIndex ? `translateY(-${scrollPosition}%)` : 'translateY(0%)'
                }}
              >
                <img
                  src={showcase.image}
                  alt={showcase.name}
                  className="w-full h-auto"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full border border-border shadow-lg">
          <span className="text-xs font-medium">{activeShowcase.name}</span>
          <div className="flex gap-1.5 ml-2">
            {websiteShowcases.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveIndex(index);
                  setScrollPosition(0);
                }}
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

function IndustryShowcaseSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % industryShowcase.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + industryShowcase.length) % industryShowcase.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % industryShowcase.length);
  };

  return (
    <div className="relative w-full overflow-hidden rounded-xl">
      <div className="relative aspect-[16/9] w-full">
        {industryShowcase.map((item, index) => (
          <div
            key={item.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center border border-border shadow-lg hover-elevate transition-all"
        aria-label="Previous slide"
        data-testid="button-slideshow-prev"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center border border-border shadow-lg hover-elevate transition-all"
        aria-label="Next slide"
        data-testid="button-slideshow-next"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {industryShowcase.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === activeIndex
                ? "bg-white w-6"
                : "bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
            data-testid={`dot-industry-${index}`}
          />
        ))}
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
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        data-testid="section-hero"
      >
        <HeroBackgroundSlideshow />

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
              <p className="text-lg mb-8 max-w-xl leading-relaxed bg-background/90 backdrop-blur-sm px-4 py-3 rounded-lg border border-border/50">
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

      <section className="py-24" data-testid="section-industry-showcase">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              Multi-Industry Expertise
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              We Create Professional Websites for All Niches
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From fitness centers to restaurants, real estate to healthcare - we design stunning, 
              conversion-focused websites for every industry.
            </p>
          </div>
          
          <IndustryShowcaseSlideshow />
          
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {industryShowcase.map((item) => (
              <Badge 
                key={item.id} 
                variant="outline" 
                className="text-sm py-1.5 px-4"
              >
                {item.name}
              </Badge>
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
