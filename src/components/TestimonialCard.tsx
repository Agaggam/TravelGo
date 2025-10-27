import { Star } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface TestimonialCardProps {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  location: string;
}

const TestimonialCard = ({
  name,
  avatar,
  rating,
  comment,
  location,
}: TestimonialCardProps) => {
  return (
    <Card className="border-border/50 hover:shadow-lg transition-shadow">
      <CardContent className="p-6 space-y-4">
        <div className="flex gap-4 items-start">
          <img
            src={avatar}
            alt={name}
            className="w-14 h-14 rounded-full object-cover border-2 border-primary/20"
          />
          <div className="flex-1">
            <h4 className="font-semibold text-foreground">{name}</h4>
            <p className="text-sm text-muted-foreground">{location}</p>
            <div className="flex gap-0.5 mt-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < rating
                      ? "fill-accent text-accent"
                      : "fill-muted text-muted"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <p className="text-sm text-muted-foreground italic leading-relaxed">
          "{comment}"
        </p>
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;
