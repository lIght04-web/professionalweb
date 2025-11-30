import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Smartphone,
  Zap,
  Search,
  ShoppingCart,
  Calendar,
  Shield,
  MessageCircle,
  FileText,
  Code,
  Palette,
  Globe,
  Check,
} from "lucide-react";
import { Layout } from "@/components/Layout";
import { SiReact, SiTailwindcss, SiNextdotjs, SiNodedotjs, SiWordpress, SiShopify } from "react-icons/si";

const services = [
  {
    icon: Smartphone,
    title: "Responsive Web Design",
    description:
      "We create beautiful, mobile-first websites that adapt seamlessly to any screen size. Your customers will have a perfect experience whether they're on a phone, tablet, or desktop.",
    features: [
      "Mobile-first approach",
      "Fluid layouts",
      "Touch-friendly navigation",
      "Retina-ready graphics",
      "Cross-browser compatible",
    ],
  },
  {
    icon: Zap,
    title: "Fast Loading Speed",
    description:
      "Speed matters. We optimize every aspect of your website to ensure lightning-fast load times, reducing bounce rates and improving user satisfaction.",
    features: [
      "Image optimization",
      "Code minification",
      "Lazy loading",
      "CDN integration",
      "Performance monitoring",
    ],
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description:
      "Get found on Google. We build websites with SEO best practices baked in, helping your business rank higher in search results and attract more organic traffic.",
    features: [
      "Keyword research",
      "Meta tags optimization",
      "Schema markup",
      "Sitemap generation",
      "Page speed optimization",
    ],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Integration",
    description:
      "Connect with customers instantly. We integrate WhatsApp buttons and chat widgets so visitors can reach you with a single tap, increasing conversions.",
    features: [
      "Click-to-chat buttons",
      "Pre-filled messages",
      "Floating chat widget",
      "Multi-device support",
      "Business API ready",
    ],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description:
      "Start selling online with a professional e-commerce website. We set up secure payment processing, inventory management, and a smooth checkout experience.",
    features: [
      "Product catalogs",
      "Secure payments",
      "Inventory tracking",
      "Order management",
      "Shipping integration",
    ],
  },
  {
    icon: Calendar,
    title: "Booking Systems",
    description:
      "Let customers book appointments directly through your website. Perfect for service businesses, consultants, and healthcare providers.",
    features: [
      "Online scheduling",
      "Calendar sync",
      "Automated reminders",
      "Staff management",
      "Payment integration",
    ],
  },
  {
    icon: FileText,
    title: "Contact Forms",
    description:
      "Capture leads effectively with custom contact forms. We design forms that convert and integrate with your email or CRM system.",
    features: [
      "Custom form fields",
      "Email notifications",
      "Spam protection",
      "File uploads",
      "CRM integration",
    ],
  },
  {
    icon: Shield,
    title: "Security (SSL)",
    description:
      "Every website includes SSL encryption to protect your visitors' data and boost your Google rankings. Security is never optional.",
    features: [
      "Free SSL certificate",
      "HTTPS encryption",
      "Secure hosting",
      "Regular backups",
      "Malware protection",
    ],
  },
];

const technologies = [
  { icon: SiReact, name: "React" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiTailwindcss, name: "Tailwind CSS" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiWordpress, name: "WordPress" },
  { icon: SiShopify, name: "Shopify" },
];

export default function Services() {
  return (
    <Layout>
      <section className="py-24 bg-gradient-to-b from-card to-background" data-testid="section-services-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Our Services
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Complete Web Solutions for Your Business
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From responsive design to e-commerce, we provide everything you need
              to establish a powerful online presence and grow your business.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24" data-testid="section-services-list">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
                data-testid={`service-detail-${index}`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <Card className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                    <div className="text-center p-8">
                      <service.icon className="w-20 h-20 text-primary/40 mx-auto mb-4" />
                      <span className="text-lg font-medium text-primary/60">
                        {service.title}
                      </span>
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card" data-testid="section-technologies">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Technologies
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built with Modern Tech Stack
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We use industry-leading technologies to build fast, secure, and
              scalable websites that stand the test of time.
            </p>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-8">
            {technologies.map((tech, index) => (
              <div
                key={tech.name}
                className="flex flex-col items-center gap-3 p-6 rounded-xl hover-elevate"
                data-testid={`tech-${index}`}
              >
                <tech.icon className="w-12 h-12 text-muted-foreground" />
                <span className="text-sm font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" data-testid="section-how-we-work">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Our Approach
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How We Deliver Excellence
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our proven process ensures every project is delivered on time, on
              budget, and exceeds expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover-elevate" data-testid="approach-consult">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Globe className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-3">Consult</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We start by understanding your business, goals, and target
                  audience to create the perfect strategy.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-elevate" data-testid="approach-design">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Palette className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-3">Design</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our designers create stunning mockups that align with your brand
                  and convert visitors into customers.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-elevate" data-testid="approach-develop">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Code className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-3">Develop</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We build your website with clean code, ensuring fast performance
                  and easy maintenance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section
        className="py-24 bg-primary text-primary-foreground"
        data-testid="section-services-cta"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss which services are right for your business. Get a free
            consultation and quote today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-background text-foreground hover:bg-background/90"
                data-testid="button-services-contact"
              >
                Get Free Quote <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                data-testid="button-services-pricing"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
