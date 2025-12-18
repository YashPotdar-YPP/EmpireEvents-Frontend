import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EventCarousel } from "@/components/EventCarousel";
import { WorkCard } from "@/components/WorkCard";
import { WORK_ITEMS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";

export default function Home() {
  // Take only first 3 items for the home page work section
  const featuredWork = WORK_ITEMS.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Carousel Section */}
        <section className="w-full">
          <EventCarousel />
        </section>

        {/* Introduction Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <h2 className="font-serif text-4xl font-bold mb-6 text-primary">Crafting Unforgettable Memories</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              At Lumina Events, we transform ordinary spaces into extraordinary experiences. 
              Whether it's a fairytale wedding, a high-impact corporate gathering, or an intimate celebration, 
              our attention to detail and passion for design ensures your event is nothing short of spectacular.
            </p>
            <div className="flex justify-center gap-4">
              <div className="flex flex-col items-center p-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <span className="font-serif font-semibold">Premium Quality</span>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <span className="font-serif font-semibold">Expert Design</span>
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <Star className="w-6 h-6 text-primary" />
                </div>
                <span className="font-serif font-semibold">Timeless Elegance</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Work Section */}
        <section className="py-20 container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-4xl font-bold mb-2">Our Recent Masterpieces</h2>
              <p className="text-muted-foreground">A glimpse into our portfolio of stunning events</p>
            </div>
            <Link href="/work">
              <Button variant="outline" className="hidden md:flex group border-primary text-primary hover:bg-primary hover:text-white">
                View All Work <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredWork.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <Link href="/work">
              <Button variant="outline" className="w-full border-primary text-primary">
                View All Work
              </Button>
            </Link>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-serif text-4xl font-bold mb-6">Ready to Plan Your Dream Event?</h2>
            <p className="text-primary-foreground/90 text-xl mb-8 max-w-2xl mx-auto">
              Let's discuss your vision and bring it to life with our expert team.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-semibold px-8">
                Get in Touch
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
