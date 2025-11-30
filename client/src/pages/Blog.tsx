import { Link } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight, User } from "lucide-react";

const blogPosts = [
  {
    id: "why-every-small-business-needs-website-2024",
    title: "Why Every Small Business Needs a Professional Website in 2024",
    excerpt: "In today's digital-first world, having a professional website isn't just an option—it's essential for business survival and growth. Learn why investing in your online presence pays off.",
    category: "Business Growth",
    author: "LightWeb Team",
    date: "November 28, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
  },
  {
    id: "top-website-design-trends",
    title: "Top Website Design Trends That Convert Visitors to Customers",
    excerpt: "Discover the latest design trends that not only look great but also drive conversions. From minimalist aesthetics to strategic CTAs, learn what works.",
    category: "Web Design",
    author: "LightWeb Team",
    date: "November 25, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=400&fit=crop",
  },
  {
    id: "seo-basics-small-business",
    title: "SEO Basics: How to Get Your Website Found on Google",
    excerpt: "Search engine optimization doesn't have to be complicated. This beginner's guide covers the essential SEO strategies every small business owner should know.",
    category: "SEO",
    author: "LightWeb Team",
    date: "November 22, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=400&fit=crop",
  },
  {
    id: "ecommerce-website-essentials",
    title: "E-commerce Website Essentials: What You Need to Sell Online",
    excerpt: "Planning to sell online? Learn about the must-have features for a successful e-commerce website, from payment gateways to inventory management.",
    category: "E-commerce",
    author: "LightWeb Team",
    date: "November 18, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop",
  },
  {
    id: "mobile-first-design-importance",
    title: "Mobile-First Design: Why Your Website Must Work on Phones",
    excerpt: "Over 60% of web traffic comes from mobile devices. If your website isn't mobile-friendly, you're losing customers. Here's how to fix that.",
    category: "Web Design",
    author: "LightWeb Team",
    date: "November 15, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop",
  },
  {
    id: "website-speed-optimization",
    title: "Speed Matters: How to Make Your Website Load Faster",
    excerpt: "Slow websites kill conversions. Learn practical tips to optimize your website's loading speed and keep visitors engaged.",
    category: "Performance",
    author: "LightWeb Team",
    date: "November 10, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
  },
];

const categories = ["All", "Business Growth", "Web Design", "SEO", "E-commerce", "Performance"];

export default function Blog() {
  return (
    <Layout>
      <section className="pt-32 pb-16 bg-gradient-to-b from-primary/5 to-background" data-testid="section-blog-hero">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Badge variant="secondary" className="mb-4" data-testid="badge-blog">
            Blog & Insights
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Web Design Tips & Business Insights
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Expert advice, industry trends, and actionable strategies to help your business 
            succeed online. Stay informed with our latest articles.
          </p>
        </div>
      </section>

      <section className="py-12 border-b" data-testid="section-blog-categories">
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

      <section className="py-16" data-testid="section-blog-posts">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card 
                key={post.id} 
                className="overflow-hidden group hover-elevate"
                data-testid={`card-blog-post-${index}`}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3" data-testid={`badge-category-${index}`}>
                    {post.category}
                  </Badge>
                  <h3 className="text-xl font-semibold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    <Link href={`/blog/${post.id}`} data-testid={`link-blog-post-${index}`}>
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {post.date.split(",")[0]}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary/5" data-testid="section-newsletter">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-muted-foreground mb-6">
            Get the latest web design tips, business insights, and exclusive offers 
            delivered straight to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              data-testid="input-newsletter-email"
            />
            <Button data-testid="button-subscribe">
              Subscribe
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            No spam, unsubscribe anytime.
          </p>
        </div>
      </section>

      <section className="py-16" data-testid="section-blog-cta">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Transform Your Online Presence?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Stop reading about success—start achieving it. Let's discuss how we can 
            build a website that drives real results for your business.
          </p>
          <Link href="/contact">
            <Button size="lg" data-testid="button-blog-cta">
              Get Your Free Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}

export { blogPosts };
