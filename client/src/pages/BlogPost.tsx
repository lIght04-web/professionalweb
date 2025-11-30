import { Link, useParams } from "wouter";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Clock, ArrowLeft, ArrowRight, User, Share2, Facebook, Twitter, Linkedin } from "lucide-react";
import { blogPosts } from "./Blog";

const blogContent: Record<string, { content: string[] }> = {
  "why-every-small-business-needs-website-2024": {
    content: [
      "In the digital age, your website is often the first impression potential customers have of your business. It's not just an online brochure—it's a powerful tool that can drive growth, build credibility, and open new revenue streams.",
      "## The Numbers Don't Lie",
      "Consider these statistics: 97% of consumers search online for local businesses. 75% of users judge a company's credibility based on their website design. Businesses with websites grow 40% faster than those without.",
      "## 24/7 Availability",
      "Unlike a physical store, your website never closes. Customers can learn about your products, read reviews, and even make purchases at 3 AM on a Sunday. This around-the-clock availability means you're always working, even when you're not.",
      "## Building Trust and Credibility",
      "A professional website signals that you're a legitimate business. It provides a platform to showcase testimonials, display certifications, and share your expertise through blog content. This trust-building is invaluable in converting browsers into buyers.",
      "## Competitive Advantage",
      "If your competitors have websites and you don't, you're already losing potential customers. A well-designed website levels the playing field and can even give smaller businesses an edge over larger competitors through better user experience and targeted content.",
      "## Cost-Effective Marketing",
      "Compared to traditional advertising, a website offers incredible ROI. Combined with SEO and content marketing, your website becomes a lead-generation machine that works year-round for a fraction of the cost of print or TV advertising.",
      "## The Bottom Line",
      "Investing in a professional website isn't an expense—it's an investment in your business's future. The question isn't whether you can afford a website; it's whether you can afford not to have one.",
    ],
  },
  "top-website-design-trends": {
    content: [
      "Great design isn't just about aesthetics—it's about creating experiences that guide visitors toward taking action. Here are the top design trends that are proven to boost conversions.",
      "## Minimalist Design with Purpose",
      "Less is more. Clean layouts with plenty of white space help visitors focus on what matters most: your value proposition and call-to-action. Remove clutter and let your content breathe.",
      "## Strategic Color Psychology",
      "Colors evoke emotions and influence decisions. Warm colors like orange and red create urgency, while blues build trust. Use your primary color strategically on CTAs to draw attention.",
      "## Mobile-First Approach",
      "With over 60% of traffic coming from mobile devices, designing for smartphones first ensures the best experience for the majority of your visitors. Then enhance for larger screens.",
      "## Compelling CTAs Above the Fold",
      "Your most important call-to-action should be visible without scrolling. Use contrasting colors, action-oriented text, and create visual hierarchy that naturally leads the eye to your CTA.",
      "## Social Proof Integration",
      "Testimonials, reviews, and trust badges reduce friction and build confidence. Place them strategically near decision points to reassure visitors at crucial moments.",
      "## Fast Loading Speed",
      "Every second of load time costs you conversions. Optimize images, minimize code, and leverage caching. Aim for under 3 seconds on mobile devices.",
      "## Clear Visual Hierarchy",
      "Guide visitors through your content using size, color, and spacing. The most important elements should be the most prominent. Create a clear path from headline to CTA.",
    ],
  },
  "seo-basics-small-business": {
    content: [
      "Search Engine Optimization (SEO) is how you get found on Google without paying for ads. Here's a practical guide to the fundamentals every business owner should understand.",
      "## Keywords: The Foundation",
      "Keywords are the phrases people type into Google. Research what your potential customers are searching for, then naturally incorporate those terms into your website content. Tools like Google Keyword Planner can help.",
      "## On-Page Optimization",
      "Each page should have a unique title tag, meta description, and header structure. Use your target keywords in these elements, but write for humans first, search engines second.",
      "## Quality Content is King",
      "Google rewards websites that provide valuable, original content. Regular blog posts, helpful guides, and in-depth service pages signal expertise and keep visitors engaged.",
      "## Local SEO for Local Business",
      "If you serve a local area, claim your Google Business Profile. Encourage reviews, maintain consistent NAP (Name, Address, Phone) across the web, and include location-specific keywords.",
      "## Technical SEO Basics",
      "Ensure your site loads fast, works on mobile, uses HTTPS, and has a clear structure. Submit your sitemap to Google Search Console and fix any crawl errors.",
      "## Building Authority Through Links",
      "Backlinks from reputable websites signal trust to Google. Focus on creating linkable content and building relationships with industry publications and local organizations.",
      "## Patience and Consistency",
      "SEO is a long-term strategy. Results take months, not days. Consistent effort in creating quality content and maintaining your site will compound over time.",
    ],
  },
  "ecommerce-website-essentials": {
    content: [
      "Selling online opens your business to customers worldwide. Here's what you need to create a successful e-commerce website.",
      "## Secure Payment Processing",
      "Customers need to trust your payment system. Use established payment gateways like Stripe or PayPal. Display security badges and ensure your site uses SSL encryption.",
      "## Professional Product Photography",
      "Online shoppers can't touch your products. High-quality images from multiple angles, with zoom functionality, help bridge this gap. Include lifestyle photos showing products in use.",
      "## Clear Product Descriptions",
      "Don't just list features—explain benefits. Answer common questions, include specifications, and use bullet points for scannability. Good descriptions reduce returns and support inquiries.",
      "## Streamlined Checkout Process",
      "Every extra step in checkout loses customers. Offer guest checkout, minimize form fields, show progress indicators, and provide multiple payment options.",
      "## Inventory Management",
      "Nothing frustrates customers like ordering an out-of-stock item. Implement real-time inventory tracking and set up low-stock alerts to prevent overselling.",
      "## Shipping Transparency",
      "Display shipping costs and delivery times before checkout. Offer free shipping thresholds to increase order values. Provide tracking information automatically.",
      "## Mobile Shopping Experience",
      "Over half of e-commerce traffic comes from mobile. Ensure your product pages, cart, and checkout work flawlessly on smartphones with large touch targets and easy navigation.",
    ],
  },
  "mobile-first-design-importance": {
    content: [
      "Mobile devices now account for over 60% of all web traffic. If your website doesn't work well on phones, you're losing the majority of potential customers.",
      "## The Shift to Mobile",
      "People use their phones for everything—researching products, finding local businesses, making purchases. Your website needs to meet them where they are.",
      "## What Mobile-First Means",
      "Mobile-first design starts with the smallest screen and scales up. This ensures the core experience is perfect for mobile users, then enhanced for tablet and desktop.",
      "## Common Mobile Problems",
      "Text too small to read. Buttons too close together. Horizontal scrolling required. Slow loading over cellular networks. These issues drive visitors away immediately.",
      "## Touch-Friendly Design",
      "Fingers are bigger than mouse cursors. Buttons and links need adequate size and spacing. Menus should be easy to navigate with one thumb.",
      "## Performance on Cellular",
      "Mobile users often have slower connections. Optimize images, minimize code, and prioritize above-the-fold content. Every KB matters on mobile.",
      "## Google's Mobile-First Indexing",
      "Google now primarily uses the mobile version of your site for ranking. A poor mobile experience directly hurts your search visibility.",
      "## The Competitive Edge",
      "While many businesses still have outdated mobile experiences, investing in mobile-first design sets you apart and captures customers your competitors are losing.",
    ],
  },
  "website-speed-optimization": {
    content: [
      "Website speed directly impacts your bottom line. A one-second delay can reduce conversions by 7%. Here's how to make your site lightning fast.",
      "## Why Speed Matters",
      "Users expect pages to load in under 3 seconds. Slower sites have higher bounce rates, lower engagement, and worse search rankings. Speed equals revenue.",
      "## Image Optimization",
      "Images are often the biggest culprits. Compress images without visible quality loss, use modern formats like WebP, and implement lazy loading for below-the-fold content.",
      "## Minimize HTTP Requests",
      "Every file—images, scripts, stylesheets—requires a separate request. Combine files where possible, use CSS sprites, and eliminate unnecessary resources.",
      "## Enable Browser Caching",
      "Caching stores files locally so returning visitors don't have to re-download everything. Set appropriate cache headers for different file types.",
      "## Use a Content Delivery Network",
      "CDNs distribute your content across global servers. Visitors load files from the nearest location, dramatically reducing latency for international audiences.",
      "## Optimize Code",
      "Minify CSS, JavaScript, and HTML. Remove unused code and plugins. Defer non-critical scripts that don't affect initial page render.",
      "## Choose Quality Hosting",
      "Cheap hosting often means slow servers. Invest in quality hosting with good uptime, fast SSDs, and server-level caching. It's the foundation of site speed.",
      "## Regular Testing",
      "Use tools like Google PageSpeed Insights and GTmetrix to monitor performance. Set benchmarks and continuously optimize as your site grows.",
    ],
  },
};

export default function BlogPost() {
  const params = useParams<{ id: string }>();
  const postId = params.id;
  
  const post = blogPosts.find((p) => p.id === postId);
  const content = postId ? blogContent[postId] : null;
  
  if (!post || !content) {
    return (
      <Layout>
        <section className="pt-32 pb-16 min-h-[60vh] flex items-center">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The blog post you're looking for doesn't exist or has been moved.
            </p>
            <Link href="/blog">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const currentIndex = blogPosts.findIndex((p) => p.id === postId);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;
  const relatedPosts = blogPosts.filter((p) => p.id !== postId && p.category === post.category).slice(0, 2);

  return (
    <Layout>
      <article data-testid="blog-post-article">
        <section className="pt-32 pb-8" data-testid="section-post-header">
          <div className="max-w-4xl mx-auto px-6">
            <Link href="/blog">
              <Button variant="ghost" size="sm" className="mb-6" data-testid="button-back-to-blog">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
            
            <Badge variant="outline" className="mb-4" data-testid="badge-post-category">
              {post.category}
            </Badge>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight" data-testid="text-post-title">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
          </div>
        </section>

        <section className="pb-8" data-testid="section-post-image">
          <div className="max-w-5xl mx-auto px-6">
            <div className="aspect-video rounded-xl overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
                data-testid="img-post-featured"
              />
            </div>
          </div>
        </section>

        <section className="py-8" data-testid="section-post-content">
          <div className="max-w-3xl mx-auto px-6">
            <div className="prose prose-lg max-w-none">
              {content.content.map((paragraph, index) => {
                if (paragraph.startsWith("## ")) {
                  return (
                    <h2 key={index} className="text-2xl font-bold mt-8 mb-4">
                      {paragraph.replace("## ", "")}
                    </h2>
                  );
                }
                return (
                  <p key={index} className="text-muted-foreground leading-relaxed mb-4">
                    {paragraph}
                  </p>
                );
              })}
            </div>

            <div className="mt-12 pt-8 border-t">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-sm text-muted-foreground">Share this article:</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" data-testid="button-share-twitter">
                    <Twitter className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" data-testid="button-share-facebook">
                    <Facebook className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon" data-testid="button-share-linkedin">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 border-t" data-testid="section-post-navigation">
          <div className="max-w-4xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-4">
              {prevPost ? (
                <Link href={`/blog/${prevPost.id}`}>
                  <Card className="hover-elevate h-full" data-testid="card-prev-post">
                    <CardContent className="p-6">
                      <span className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                        <ArrowLeft className="w-4 h-4" />
                        Previous Article
                      </span>
                      <h4 className="font-semibold line-clamp-2">{prevPost.title}</h4>
                    </CardContent>
                  </Card>
                </Link>
              ) : (
                <div />
              )}
              {nextPost && (
                <Link href={`/blog/${nextPost.id}`}>
                  <Card className="hover-elevate h-full" data-testid="card-next-post">
                    <CardContent className="p-6 text-right">
                      <span className="text-sm text-muted-foreground flex items-center justify-end gap-2 mb-2">
                        Next Article
                        <ArrowRight className="w-4 h-4" />
                      </span>
                      <h4 className="font-semibold line-clamp-2">{nextPost.title}</h4>
                    </CardContent>
                  </Card>
                </Link>
              )}
            </div>
          </div>
        </section>

        {relatedPosts.length > 0 && (
          <section className="py-16 bg-primary/5" data-testid="section-related-posts">
            <div className="max-w-5xl mx-auto px-6">
              <h3 className="text-2xl font-bold mb-8 text-center">Related Articles</h3>
              <div className="grid md:grid-cols-2 gap-8">
                {relatedPosts.map((related, index) => (
                  <Link key={related.id} href={`/blog/${related.id}`}>
                    <Card className="overflow-hidden hover-elevate" data-testid={`card-related-${index}`}>
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={related.image}
                          alt={related.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardContent className="p-6">
                        <Badge variant="outline" className="mb-3">{related.category}</Badge>
                        <h4 className="font-semibold line-clamp-2">{related.title}</h4>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

      <section className="py-16" data-testid="section-post-cta">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Put These Ideas Into Action?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can implement these strategies for your business 
            and create a website that drives real results.
          </p>
          <Link href="/contact">
            <Button size="lg" data-testid="button-post-cta">
              Get Your Free Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
