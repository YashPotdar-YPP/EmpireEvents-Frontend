import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MessageCircle, Phone, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface WorkCardProps {
  item: {
    id: number;
    title: string;
    category: string;
    image: string;
    materials: string[];
    description: string;
  };
  showActions?: boolean;
}

export function WorkCard({ item, showActions = false }: WorkCardProps) {
  return (
    <Card className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
      <div className="relative h-64 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/90 text-primary font-medium backdrop-blur-sm">
            {item.category}
          </Badge>
        </div>
      </div>
      
      <CardHeader>
        <CardTitle className="font-serif text-2xl group-hover:text-primary transition-colors">
          {item.title}
        </CardTitle>
        <CardDescription className="line-clamp-2">
          {item.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Materials Used:</h4>
          <div className="flex flex-wrap gap-2">
            {item.materials.map((mat, idx) => (
              <span key={idx} className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
                {mat}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-4 border-t bg-muted/20">
        {showActions ? (
          <div className="flex gap-2 w-full">
            <Button 
              className="flex-1 bg-[#25D366] hover:bg-[#128C7E] text-white border-none"
              onClick={() => window.open(`https://wa.me/?text=Hi, I'm interested in the ${item.title} setup`, '_blank')}
            >
              <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
            </Button>
            <Link href="/contact" className="flex-1">
              <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                Contact Us
              </Button>
            </Link>
          </div>
        ) : (
          <Link href="/work" className="w-full">
            <Button variant="ghost" className="w-full group-hover:text-primary justify-between">
              See More Details <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}
