import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Check,
  X,
  Shield,
  Clock,
  RefreshCw,
  HelpCircle,
} from "lucide-react";
import { Layout } from "@/components/Layout";

const pricingPlans = [
  {
    name: "Starter",
    price: "$499",
    description: "Perfect for small businesses just getting started online",
    features: [
      { text: "Up to 5 Pages", included: true },
      { text: "Mobile Responsive Design", included: true },
      { text: "Basic SEO Setup", included: true },
      { text: "Contact Form", included: true },
      { text: "WhatsApp Button", included: true },
      { text: "SSL Certificate", included: true },
      { text: "1 Month Support", included: true },
      { text: "Blog Setup", included: false },
      { text: "E-commerce Features", included: false },
      { text: "Booking System", included: false },
      { text: "Custom Integrations", included: false },
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Business",
    price: "$999",
    description: "For growing businesses that need more features",
    features: [
      { text: "Up to 10 Pages", included: true },
      { text: "Mobile Responsive Design", included: true },
      { text: "Advanced SEO Setup", included: true },
      { text: "Contact Form", included: true },
      { text: "WhatsApp Integration", included: true },
      { text: "SSL Certificate", included: true },
      { text: "3 Months Support", included: true },
      { text: "Blog Setup", included: true },
      { text: "E-commerce Features", included: false },
      { text: "Booking System", included: false },
      { text: "Custom Integrations", included: true },
    ],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Premium",
    price: "$1,999",
    description: "Full-featured solution for established businesses",
    features: [
      { text: "Unlimited Pages", included: true },
      { text: "Mobile Responsive Design", included: true },
      { text: "Advanced SEO Setup", included: true },
      { text: "Contact Form", included: true },
      { text: "WhatsApp Integration", included: true },
      { text: "SSL Certificate", included: true },
      { text: "6 Months Support", included: true },
      { text: "Blog Setup", included: true },
      { text: "E-commerce Features", included: true },
      { text: "Booking System", included: true },
      { text: "Custom Integrations", included: true },
    ],
    cta: "Get Started",
    popular: false,
  },
];

const addons = [
  {
    name: "E-commerce Add-on",
    price: "$300",
    description: "Add online store functionality to any plan",
  },
  {
    name: "Booking System",
    price: "$200",
    description: "Online appointment scheduling system",
  },
  {
    name: "Blog Setup",
    price: "$150",
    description: "Full blog with categories and tags",
  },
  {
    name: "Monthly Maintenance",
    price: "$99/mo",
    description: "Updates, backups, and support",
  },
  {
    name: "Logo Design",
    price: "$250",
    description: "Professional logo for your brand",
  },
  {
    name: "Content Writing",
    price: "$50/page",
    description: "SEO-optimized website copy",
  },
];

const guarantees = [
  {
    icon: Shield,
    title: "100% Satisfaction",
    description: "Not happy? We'll revise until you are.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "Your website delivered when promised.",
  },
  {
    icon: RefreshCw,
    title: "Free Revisions",
    description: "Unlimited revisions during development.",
  },
  {
    icon: HelpCircle,
    title: "Ongoing Support",
    description: "We're here to help after launch.",
  },
];

export default function Pricing() {
  return (
    <Layout>
      <section className="py-24 bg-gradient-to-b from-card to-background" data-testid="section-pricing-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Pricing
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Transparent Pricing, No Surprises
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Choose the perfect plan for your business. All plans include our
              core features with no hidden fees.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24" data-testid="section-pricing-plans">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <Card
                key={plan.name}
                className={`relative ${
                  plan.popular
                    ? "border-2 border-primary scale-105 shadow-xl z-10"
                    : ""
                }`}
                data-testid={`pricing-plan-${index}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">
                      Most Popular
                    </Badge>
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    {plan.description}
                  </p>

                  <div className="mb-8">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground ml-2">one-time</span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature.text} className="flex items-center gap-3">
                        {feature.included ? (
                          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3 text-primary" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center shrink-0">
                            <X className="w-3 h-3 text-muted-foreground" />
                          </div>
                        )}
                        <span
                          className={`text-sm ${
                            !feature.included ? "text-muted-foreground" : ""
                          }`}
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact">
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      size="lg"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-card" data-testid="section-addons">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Add-ons
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Customize Your Package
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Need additional features? Add these services to any plan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {addons.map((addon, index) => (
              <Card key={addon.name} className="hover-elevate" data-testid={`addon-${index}`}>
                <CardContent className="p-6 flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-semibold mb-1">{addon.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {addon.description}
                    </p>
                  </div>
                  <div className="text-lg font-bold text-primary shrink-0">
                    {addon.price}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" data-testid="section-guarantees">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Our Promise
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Risk-Free Guarantees
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're confident in our work. Here's what we guarantee with every
              project.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map((guarantee, index) => (
              <Card key={guarantee.title} className="text-center" data-testid={`guarantee-${index}`}>
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <guarantee.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">{guarantee.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {guarantee.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-card border-y border-border" data-testid="section-pricing-faq">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-2xl font-bold mb-8 text-center">
            Common Pricing Questions
          </h3>
          <div className="space-y-6">
            <div className="border-b border-border pb-6">
              <h4 className="font-semibold mb-2">Are there any hidden fees?</h4>
              <p className="text-muted-foreground text-sm">
                No. The price you see is what you pay. We'll discuss any optional
                add-ons before you commit, and you're never obligated to purchase
                them.
              </p>
            </div>
            <div className="border-b border-border pb-6">
              <h4 className="font-semibold mb-2">What about hosting costs?</h4>
              <p className="text-muted-foreground text-sm">
                Hosting is not included but typically costs $10-50/month depending
                on your needs. We'll help you choose the best option for your
                budget.
              </p>
            </div>
            <div className="border-b border-border pb-6">
              <h4 className="font-semibold mb-2">
                How long does it take to build?
              </h4>
              <p className="text-muted-foreground text-sm">
                Starter sites typically take 1-2 weeks, Business sites 2-3 weeks,
                and Premium sites 3-4 weeks. Timelines may vary based on content
                availability.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Can I upgrade my plan later?</h4>
              <p className="text-muted-foreground text-sm">
                Absolutely! You can upgrade at any time by paying the difference
                between plans plus a small implementation fee.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-24 bg-primary text-primary-foreground"
        data-testid="section-pricing-cta"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Your Website?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Get a free consultation to discuss your project and receive a
            customized quote.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90"
              data-testid="button-pricing-cta"
            >
              Get Your Free Quote <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
