import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Target,
  Heart,
  Lightbulb,
  Users,
  Award,
  Clock,
  CheckCircle,
  Zap,
} from "lucide-react";
import { Layout } from "@/components/Layout";

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "Every decision we make is focused on delivering measurable results for your business.",
  },
  {
    icon: Heart,
    title: "Client-Focused",
    description:
      "Your success is our success. We're committed to understanding and exceeding your expectations.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We stay ahead of industry trends to bring you the latest and most effective solutions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "We work closely with you throughout the process, ensuring your vision becomes reality.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We start by understanding your business, goals, target audience, and competition to create a solid strategy.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Our designers create stunning, conversion-focused mockups tailored to your brand identity and user needs.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "We build your website using modern technologies, ensuring fast load times and flawless functionality.",
  },
  {
    step: "04",
    title: "Launch & Support",
    description:
      "After thorough testing, we launch your site and provide ongoing support to ensure continued success.",
  },
];

const achievements = [
  { value: "150+", label: "Projects Completed" },
  { value: "50+", label: "Happy Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function About() {
  return (
    <Layout>
      <section className="py-24 bg-gradient-to-b from-card to-background" data-testid="section-about-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              About Us
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Building Digital Success Stories Since 2019
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              LightWeb Smart is a professional web development agency dedicated
              to helping small and medium businesses establish a powerful online
              presence. We combine creativity, technology, and strategy to deliver
              websites that drive real business results.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-border bg-card" data-testid="section-achievements">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={achievement.label} className="text-center" data-testid={`achievement-${index}`}>
                <div className="text-4xl font-bold text-primary mb-2">
                  {achievement.value}
                </div>
                <div className="text-muted-foreground text-sm">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" data-testid="section-mission">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="secondary" className="mb-4">
                Our Mission
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Empowering Businesses Through{" "}
                <span className="text-primary">Digital Excellence</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We believe every business deserves a professional online presence.
                Our mission is to democratize web development by providing
                affordable, high-quality websites that help small and medium
                businesses compete in the digital landscape.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                From local service providers to growing e-commerce brands, we've
                helped over 50 businesses transform their online presence and
                achieve their goals. Our approach combines technical expertise with
                a deep understanding of what makes websites convert visitors into
                customers.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Quality First</h4>
                    <p className="text-sm text-muted-foreground">
                      We never compromise on quality. Every website is built to the
                      highest standards.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">On-Time Delivery</h4>
                    <p className="text-sm text-muted-foreground">
                      We respect your time and always deliver projects within the
                      agreed timeline.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Proven Results</h4>
                    <p className="text-sm text-muted-foreground">
                      Our clients see real improvements in traffic, leads, and
                      conversions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl p-8">
                <div className="w-full h-full bg-card rounded-2xl border border-border flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <Zap className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">LightWeb Smart</h3>
                    <p className="text-muted-foreground">
                      Your Partner in Digital Growth
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card" data-testid="section-values">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Our Values
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Drives Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our core values guide everything we do, from how we work with clients
              to how we approach every project.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={value.title} className="text-center hover-elevate" data-testid={`card-value-${index}`}>
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24" data-testid="section-process">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">
              Our Process
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How We Work
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our streamlined process ensures smooth collaboration and exceptional
              results every time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={step.step} className="relative" data-testid={`process-step-${index}`}>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-border -translate-x-1/2" />
                )}
                <div className="text-5xl font-bold text-primary/20 mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-24 bg-primary text-primary-foreground"
        data-testid="section-about-cta"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help your business grow with a professional,
            conversion-focused website.
          </p>
          <Link href="/contact">
            <Button
              size="lg"
              className="bg-background text-foreground hover:bg-background/90"
              data-testid="button-about-cta"
            >
              Get In Touch <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
