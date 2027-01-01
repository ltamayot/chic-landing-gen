import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ChevronRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { blogPosts, formatDate } from "@/lib/blog";

const featuredBlog = blogPosts.find((post) => post.featured) ?? blogPosts[0];
const otherPosts = blogPosts.filter((post) => post !== featuredBlog);

const Blog = () => {
  const [visibleBlogs, setVisibleBlogs] = useState(8);

  const showMoreBlogs = () => {
    setVisibleBlogs(prev => prev + 8);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      "Medicina Integrativa": "bg-primary text-primary-foreground",
      "Fertilidad": "bg-accent text-accent-foreground",
      "Medicina Funcional": "bg-secondary text-secondary-foreground",
      "Medicina Tradicional China": "bg-primary/80 text-primary-foreground",
      "Bienestar": "bg-accent/80 text-accent-foreground",
      "Nutrición": "bg-secondary/80 text-secondary-foreground"
    };
    return colors[category as keyof typeof colors] || "bg-primary text-primary-foreground";
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Blog de Medicina Integrativa | Artículos de Salud y Bienestar | SAORI"
        description="Explora artículos sobre Medicina Tradicional China, Medicina Funcional, acupuntura, fertilidad y tratamientos integrales. Consejos de salud por la Dra. Sara Tamayo en Bogotá."
        keywords={[
          "blog medicina integrativa",
          "artículos medicina tradicional china",
          "blog medicina funcional",
          "acupuntura blog",
          "salud integrativa bogotá",
          "medicina natural artículos",
          "blog salud holística",
          "consejos medicina china",
          "tratamientos naturales colombia"
        ]}
        url="/blog"
        type="website"
        schemas={{
          breadcrumb: [
            { name: "Inicio", url: "/" },
            { name: "Blog", url: "/blog" }
          ]
        }}
      />
      <Navigation />
      
      {/* Hero Section with Featured Article */}
      <section className="relative pt-32 pb-32 overflow-hidden" style={{ backgroundColor: 'hsl(120, 16%, 76%)' }}>
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary-lighter/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-sage-dark/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-lighter/5 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          {/* Hero Title */}
          <div className="text-center mb-16">
            <span className="text-primary uppercase tracking-[0.2em] text-sm font-medium mb-6 block">
              BIENVENIDO AL BLOG
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-normal text-primary mb-6 leading-tight">
              Medicina Integrativa
            </h1>
            <p className="text-lg md:text-xl text-primary/80 max-w-3xl mx-auto leading-relaxed">
              Explora el equilibrio perfecto entre la sabiduría milenaria y la ciencia moderna para transformar tu bienestar
            </p>
          </div>

          {/* Featured Article Card */}
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <Badge className="bg-primary/20 text-primary border-primary/40 px-4 py-2 text-xs uppercase tracking-wider shadow-lg">
                Artículo Destacado
              </Badge>
            </div>
            
            <div className="bg-gradient-to-br from-background/95 via-background/90 to-background/85 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-8 md:p-12 border border-primary/20 hover:border-primary/30 transition-all duration-300 hover:shadow-[0_8px_40px_rgb(0,0,0,0.16)]">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-normal text-foreground mb-5 leading-tight">
                {featuredBlog.title}
              </h2>
              
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {featuredBlog.excerpt}
              </p>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{featuredBlog.author}</span>
                </div>
                <span>•</span>
                <span>5 min de lectura</span>
              </div>
              
              <Button 
                asChild
                variant="secondary" 
                size="lg"
                className="group bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg"
              >
                <Link to={`/blog/${featuredBlog.slug}`} onClick={() => window.scrollTo(0, 0)}>
                  Leer Artículo
                  <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid Section */}
      <section className="relative py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-light text-foreground mb-4">
              Últimos Artículos
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mantente al día con las últimas investigaciones y tendencias en medicina integrativa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {otherPosts.map((post, index) => (
              <article 
                key={post.slug} 
                className={`relative bg-background rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group border border-border/20 ${index < visibleBlogs ? "" : "hidden"}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={`${post.title} - Artículo de ${post.category} por ${post.author}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width="400"
                    height="300"
                  />
                </div>
                
                <div className="p-6">
                  <Badge className={`mb-3 ${getCategoryColor(post.category)}`} variant="secondary">
                    {post.category}
                  </Badge>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-3 leading-tight group-hover:text-primary transition-colors">
                    <Link to={`/blog/${post.slug}`} onClick={() => window.scrollTo(0, 0)} className="after:absolute after:inset-0">
                      {post.title}
                    </Link>
                  </h3>
                  
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{formatDate(post.publishDate)}</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Show More Button */}
          {visibleBlogs < otherPosts.length && (
            <div className="text-center mt-12">
              <Button 
                variant="outline" 
                size="lg"
                onClick={showMoreBlogs}
                className="px-8"
              >
                Cargar Más Artículos
              </Button>
            </div>
          )}
        </div>
        {/* Divider line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
