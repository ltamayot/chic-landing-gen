import { useParams } from "react-router-dom";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import SEOHead from "@/components/SEOHead";
import { Badge } from "@/components/ui/badge";
import { Calendar, User } from "lucide-react";
import { formatDate, getPost } from "@/lib/blog";
import NotFound from "./NotFound";

const BlogPost = () => {
  const { slug } = useParams();
  const currentPost = getPost(slug);

  if (!currentPost) {
    return <NotFound />;
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      "Medicina Integrativa": "bg-primary text-primary-foreground",
      Fertilidad: "bg-accent text-accent-foreground",
      "Medicina Funcional": "bg-secondary text-secondary-foreground",
      "Medicina Tradicional China": "bg-primary/80 text-primary-foreground",
      Bienestar: "bg-accent/80 text-accent-foreground",
      Nutrición: "bg-secondary/80 text-secondary-foreground",
    };
    return colors[category as keyof typeof colors] || "bg-primary text-primary-foreground";
  };

  const currentUrl = `/blog/${slug}`;

  return (
    <div className="min-h-screen bg-sage">
      {/* SEO Meta Tags and Schema */}
      <SEOHead
        title={currentPost.seoTitle}
        description={currentPost.description}
        keywords={currentPost.keywords}
        author={currentPost.author === "Sara Tamayo" ? "Dra. Sara Tamayo" : currentPost.author}
        publishDate={currentPost.publishDate}
        modifiedDate={currentPost.modifiedDate}
        image={currentPost.image.startsWith("/") ? `https://www.saori.com.co${currentPost.image}` : currentPost.image}
        url={currentUrl}
        type="article"
        category={currentPost.category}
        readingTime={currentPost.readingTime}
        schemas={{
          blogPost: true,
          faq: currentPost.faqs,
          breadcrumb: [
            { name: "Inicio", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: currentPost.title, url: currentUrl }
          ]
        }}
      />
      
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-sage pt-28 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between">
            {/* Left spacer - aligns with logo */}
            <div className="hidden md:block w-[calc(32px+8px+theme(spacing.6))]"></div>

            {/* Title and author container */}
            <div className="flex-1 text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-foreground mb-8 leading-[1.1] tracking-tight px-2">
                {currentPost.title}
              </h1>

              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-foreground">{currentPost.author}</div>
                    <div className="text-sm text-muted-foreground">{formatDate(currentPost.publishDate)}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right spacer - aligns with social icons */}
            <div className="hidden md:block w-[calc(theme(spacing.4)+theme(spacing.5)+theme(spacing.2)+theme(spacing.4)+theme(spacing.5)+theme(spacing.2))]"></div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="container mx-auto px-4 md:px-6 mt-12">
          <div className="flex justify-between">
            {/* Left spacer - aligns with logo */}
            <div className="hidden md:block w-[calc(32px+8px+theme(spacing.6))]"></div>

            {/* Image container */}
            <div className="flex-1">
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <img 
                  src={currentPost.image} 
                  alt={currentPost.title} 
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              {/* Divider line below image */}
              <div className="w-full h-1 bg-gray-400 mt-8"></div>
            </div>

            {/* Right spacer - aligns with social icons */}
            <div className="hidden md:block w-[calc(theme(spacing.4)+theme(spacing.5)+theme(spacing.2)+theme(spacing.4)+theme(spacing.5)+theme(spacing.2))]"></div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-sage">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between">
            {/* Left spacer - aligns with logo */}
            <div className="hidden md:block w-[calc(32px+8px+theme(spacing.6))]"></div>

            {/* Content */}
            <div className="flex-1 max-w-none">
              <div
                className="text-left md:text-justify"
                style={{
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontSize: "17px",
                  lineHeight: "1.6",
                  color: "#333333",
                }}
                dangerouslySetInnerHTML={{
                  __html: currentPost.content
                    .replace(
                      /<p>/g,
                      '<p style="margin-bottom: 1.5rem; font-size: 17px; line-height: 1.6; color: #333333;">',
                    )
                    .replace(
                      /<h2>/g,
                      "<h2 style=\"font-size: 21px; font-weight: bold; margin-top: 24px; margin-bottom: 16px; color: #333333; font-family: Georgia, 'Times New Roman', serif;\">",
                    )
                    .replace(/<ul>/g, '<ul style="margin-bottom: 1.5rem; color: #333333;">')
                    .replace(
                      /<li>/g,
                      '<li style="margin-bottom: 8px; font-size: 17px; line-height: 1.6; color: #333333;">',
                    )
                    .replace(/<strong>/g, '<strong style="font-weight: bold; color: #333333;">'),
                }}
              />

              {currentPost.faqs.length > 0 && (
                <div
                  className="mt-12 pt-8 border-t border-gray-400"
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif', lineHeight: "1.6", color: "#333333" }}
                >
                  <h2 className="text-[21px] font-bold mb-6">Preguntas frecuentes</h2>
                  {currentPost.faqs.map((faq) => (
                    <div key={faq.question} className="mb-6 text-[17px]">
                      <h3 className="font-bold mb-2">{faq.question}</h3>
                      <p>{faq.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right spacer - aligns with social icons */}
            <div className="hidden md:block w-[calc(theme(spacing.4)+theme(spacing.5)+theme(spacing.2)+theme(spacing.4)+theme(spacing.5)+theme(spacing.2))]"></div>
          </div>
        </div>
      </section>

      <BookingSection />
      <Footer />
    </div>
  );
};

export default BlogPost;
