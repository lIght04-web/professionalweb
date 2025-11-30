import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Layout } from "@/components/Layout";

const faqCategories = [
  {
    title: "General Questions",
    faqs: [
      {
        question: "What services does LightWeb Smart offer?",
        answer:
          "We offer comprehensive web development services including responsive website design, SEO optimization, e-commerce setup, booking systems, WhatsApp integration, and ongoing maintenance. We specialize in creating professional, conversion-focused websites for small and medium businesses.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "The timeline depends on the complexity of your project. A basic Starter website typically takes 1-2 weeks, Business websites take 2-3 weeks, and Premium websites with advanced features like e-commerce can take 3-4 weeks. We'll provide a detailed timeline during our initial consultation.",
      },
      {
        question: "Do you work with businesses outside your local area?",
        answer:
          "Yes! We work with clients worldwide. Most of our communication happens via email, video calls, and messaging apps like WhatsApp. This allows us to serve clients anywhere while maintaining excellent communication.",
      },
      {
        question: "Will my website work on mobile devices?",
        answer:
          "Absolutely. All our websites are built mobile-first, meaning they're designed to look and function perfectly on smartphones, tablets, and desktop computers. This is essential since over 60% of web traffic now comes from mobile devices.",
      },
    ],
  },
  {
    title: "Pricing & Payment",
    faqs: [
      {
        question: "What are your pricing options?",
        answer:
          "We offer three main packages: Starter ($499), Business ($999), and Premium ($1,999). Each package includes different features tailored to various business needs. We also offer add-on services that can be added to any package. Visit our Pricing page for full details.",
      },
      {
        question: "Are there any hidden fees?",
        answer:
          "No hidden fees, ever. The price we quote is the price you pay. Any optional add-ons or extra features will be discussed and agreed upon before work begins. We believe in complete transparency with our pricing.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept bank transfers, credit/debit cards, and PayPal. For larger projects, we typically require a 50% deposit upfront, with the remaining 50% due upon project completion and your approval.",
      },
      {
        question: "Do you offer payment plans?",
        answer:
          "Yes, we offer flexible payment plans for projects over $1,000. You can split your payment into 2-3 installments spread across the project timeline. Contact us to discuss options that work for your budget.",
      },
    ],
  },
  {
    title: "Website Features",
    faqs: [
      {
        question: "What is SEO and why do I need it?",
        answer:
          "SEO (Search Engine Optimization) helps your website appear in Google search results when people look for services you offer. Good SEO means more visibility, more visitors, and ultimately more customers. All our websites include basic SEO setup, with advanced optimization available in higher-tier packages.",
      },
      {
        question: "Can I update the website content myself?",
        answer:
          "Yes! We build websites with user-friendly content management systems (CMS) that allow you to easily update text, images, and other content without technical knowledge. We also provide training to ensure you're comfortable making updates.",
      },
      {
        question: "Do you provide e-commerce solutions?",
        answer:
          "Yes, we build e-commerce websites that allow you to sell products online. This includes product catalogs, secure payment processing, inventory management, and order tracking. E-commerce is included in our Premium package or available as an add-on.",
      },
      {
        question: "What is SSL and do I need it?",
        answer:
          "SSL (Secure Sockets Layer) encrypts data between your website and visitors, protecting sensitive information. It's indicated by the padlock icon in browsers. SSL is essential for security, SEO rankings, and customer trust. All our websites include free SSL certificates.",
      },
    ],
  },
  {
    title: "Support & Maintenance",
    faqs: [
      {
        question: "What happens after my website launches?",
        answer:
          "All packages include a support period (1-6 months depending on your plan) during which we'll fix any issues, answer questions, and make minor adjustments. After this period, you can purchase ongoing maintenance packages or contact us as needed.",
      },
      {
        question: "How do I contact support if I have issues?",
        answer:
          "You can reach us via email, WhatsApp, or phone during business hours. We typically respond within 24 hours on business days. For urgent issues affecting your website's functionality, we prioritize faster response times.",
      },
      {
        question: "Do you offer website maintenance packages?",
        answer:
          "Yes, we offer monthly maintenance packages starting at $99/month. This includes regular updates, security monitoring, backups, and priority support. It's the best way to ensure your website stays secure and up-to-date.",
      },
      {
        question: "What if I'm not satisfied with the final website?",
        answer:
          "Your satisfaction is our priority. We offer unlimited revisions during the development process to ensure you're happy with the result. We won't launch until you approve the final design. Our goal is 100% client satisfaction.",
      },
    ],
  },
  {
    title: "Technical Questions",
    faqs: [
      {
        question: "What about website hosting?",
        answer:
          "Hosting is separate from website development and typically costs $10-50/month depending on your needs. We'll recommend reliable hosting providers and can help you set everything up. Some clients prefer to manage their own hosting, which is perfectly fine.",
      },
      {
        question: "Can you work with my existing domain name?",
        answer:
          "Yes, if you already own a domain name, we can connect your new website to it. If you need a new domain, we can help you choose and register one. Domain registration typically costs $10-20/year depending on the extension.",
      },
      {
        question: "What technologies do you use?",
        answer:
          "We use modern, industry-standard technologies including React, Next.js, Tailwind CSS, and Node.js. For clients who prefer traditional CMS platforms, we also work with WordPress and Shopify. We'll recommend the best solution for your specific needs.",
      },
      {
        question: "Will my website be fast?",
        answer:
          "Speed is a priority. We optimize all our websites for performance, including image compression, code optimization, and proper caching. Most of our websites load in under 3 seconds, which is important for user experience and SEO.",
      },
    ],
  },
];

export default function FAQ() {
  return (
    <Layout>
      <section className="py-24 bg-gradient-to-b from-card to-background" data-testid="section-faq-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              FAQ
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Find answers to common questions about our services, pricing, and
              process. Can't find what you're looking for? Contact us directly.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24" data-testid="section-faq-content">
        <div className="max-w-4xl mx-auto px-6">
          {faqCategories.map((category, categoryIndex) => (
            <div key={category.title} className="mb-12" data-testid={`faq-category-${categoryIndex}`}>
              <h2 className="text-2xl font-bold mb-6">{category.title}</h2>
              <Accordion type="single" collapsible className="space-y-4">
                {category.faqs.map((faq, faqIndex) => (
                  <AccordionItem
                    key={faq.question}
                    value={`${categoryIndex}-${faqIndex}`}
                    className="border border-border rounded-lg px-6"
                    data-testid={`faq-item-${categoryIndex}-${faqIndex}`}
                  >
                    <AccordionTrigger className="text-left font-semibold hover:no-underline py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-card" data-testid="section-faq-contact">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Still Have Questions?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Can't find the answer you're looking for? Our team is here to help.
            Reach out to us and we'll get back to you as soon as possible.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" data-testid="button-faq-contact">
                Contact Us <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg" variant="outline" data-testid="button-faq-whatsapp">
                <MessageCircle className="w-4 h-4 mr-2" />
                Chat on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
