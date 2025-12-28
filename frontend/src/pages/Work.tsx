import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WorkCard } from "@/components/WorkCard";
import { WORK_ITEMS } from "@/lib/constants";

export default function Work() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-grow">
        {/* Header */}
        <div className="bg-muted/30 py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-serif text-5xl font-bold mb-4 text-primary">Our Portfolio</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our diverse collection of meticulously crafted events, from intimate gatherings to grand celebrations.
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <section className="py-20 container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {WORK_ITEMS.map((item) => (
              <WorkCard key={item.id} item={item} showActions={true} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
