import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Download, 
  ArrowLeft, 
  Zap, 
  Monitor, 
  Search, 
  ShoppingCart, 
  Calendar, 
  Wrench, 
  Rocket, 
  CheckCircle,
  Phone,
  Mail,
  Globe
} from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const services = [
  { icon: Monitor, title: "Custom Website Design", description: "Unique, brand-aligned designs" },
  { icon: ShoppingCart, title: "E-commerce Solutions", description: "Sell products online securely" },
  { icon: Search, title: "SEO Optimization", description: "Rank higher on Google" },
  { icon: Calendar, title: "Booking Systems", description: "Let clients book appointments" },
  { icon: Wrench, title: "Website Maintenance", description: "Keep your site running smoothly" },
  { icon: Rocket, title: "Performance Optimization", description: "Fast-loading, optimized sites" },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$499",
    description: "Perfect for small businesses just starting online",
    features: [
      "5-page responsive website",
      "Mobile-optimized design",
      "Contact form",
      "Basic SEO setup",
      "Social media integration",
      "1 month support",
    ],
  },
  {
    name: "Business",
    price: "$999",
    popular: true,
    description: "Ideal for growing businesses",
    features: [
      "10-page responsive website",
      "Custom design & branding",
      "Advanced contact forms",
      "Full SEO optimization",
      "Blog/News section",
      "Google Analytics",
      "3 months support",
    ],
  },
  {
    name: "Premium",
    price: "$1,999",
    description: "Complete solution for established businesses",
    features: [
      "Unlimited pages",
      "E-commerce functionality",
      "Custom booking system",
      "Advanced SEO & marketing",
      "Priority support",
      "Training sessions",
      "6 months support",
    ],
  },
];

export default function Brochure() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="print:hidden bg-card border-b px-6 py-4 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Website
            </Button>
          </Link>
          <Button onClick={handlePrint} data-testid="button-download-pdf">
            <Download className="w-4 h-4 mr-2" />
            Download PDF
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12 print:py-0 print:px-0">
        <div className="print:p-8">
          <header className="text-center mb-12 print:mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-7 h-7 text-primary-foreground" />
              </div>
              <span className="text-3xl font-bold tracking-tight">
                LightWeb<span className="text-primary">Smart</span>
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              Professional Web Development Services
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Beautiful, fast, and conversion-focused websites for small and medium businesses
            </p>
          </header>

          <section className="mb-12 print:mb-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Our Services</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {services.map((service) => (
                <Card key={service.title} className="text-center">
                  <CardContent className="p-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <service.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1">{service.title}</h3>
                    <p className="text-xs text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-12 print:mb-8 print:break-before-page">
            <h2 className="text-2xl font-bold mb-6 text-center">Pricing Plans</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {pricingPlans.map((plan) => (
                <Card 
                  key={plan.name} 
                  className={`relative ${plan.popular ? "border-primary border-2" : ""}`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                      Most Popular
                    </Badge>
                  )}
                  <CardContent className="p-5">
                    <div className="text-center mb-4">
                      <h3 className="text-lg font-bold">{plan.name}</h3>
                      <div className="text-3xl font-bold text-primary mt-2">{plan.price}</div>
                      <p className="text-xs text-muted-foreground mt-1">{plan.description}</p>
                    </div>
                    <ul className="space-y-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="mb-12 print:mb-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Why Choose LightWeb Smart?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-3">Our Promise</h3>
                <ul className="space-y-2">
                  {[
                    "100% satisfaction guarantee",
                    "On-time project delivery",
                    "Transparent pricing, no hidden fees",
                    "Free consultation and quote",
                    "Ongoing support and maintenance",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-3">By the Numbers</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-primary/5 rounded-lg">
                    <div className="text-2xl font-bold text-primary">150+</div>
                    <div className="text-xs text-muted-foreground">Projects Delivered</div>
                  </div>
                  <div className="text-center p-3 bg-primary/5 rounded-lg">
                    <div className="text-2xl font-bold text-primary">98%</div>
                    <div className="text-xs text-muted-foreground">Client Satisfaction</div>
                  </div>
                  <div className="text-center p-3 bg-primary/5 rounded-lg">
                    <div className="text-2xl font-bold text-primary">5+</div>
                    <div className="text-xs text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="text-center p-3 bg-primary/5 rounded-lg">
                    <div className="text-2xl font-bold text-primary">24/7</div>
                    <div className="text-xs text-muted-foreground">Support Available</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="border-t pt-8">
            <h2 className="text-2xl font-bold mb-6 text-center">Get in Touch</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-center">
                <h3 className="font-semibold mb-4">Contact Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Mail className="w-4 h-4 text-primary" />
                    <span>hello@lightwebsmart.com</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-primary" />
                    <span>+1 (234) 567-890</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <SiWhatsapp className="w-4 h-4 text-primary" />
                    <span>+1 (234) 567-890</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-sm">
                    <Globe className="w-4 h-4 text-primary" />
                    <span>www.lightwebsmart.com</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <h3 className="font-semibold mb-4">Ready to Start?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Schedule your free consultation today and discover how we can help grow your business online.
                </p>
                <div className="print:hidden">
                  <Link href="/contact">
                    <Button data-testid="button-brochure-contact">
                      Get Your Free Quote
                    </Button>
                  </Link>
                </div>
                <div className="hidden print:block text-sm text-primary font-semibold">
                  Visit www.lightwebsmart.com/contact
                </div>
              </div>
            </div>
          </section>

          <footer className="mt-12 pt-6 border-t text-center text-xs text-muted-foreground">
            <p> {new Date().getFullYear()} LightWeb Smart. All rights reserved.</p>
            <p className="mt-1">Professional Web Development Services</p>
          </footer>
        </div>
      </div>

      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 1cm;
          }
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:block {
            display: block !important;
          }
        }
      `}</style>
    </div>
  );
}
