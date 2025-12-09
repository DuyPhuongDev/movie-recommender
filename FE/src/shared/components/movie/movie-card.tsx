import Image from "next/image";
import { Star, Clock } from "lucide-react";
import { Badge } from "@/shared/components/ui/badge";

interface MovieCardProps {
  title: string;
  imageUrl: string;
  rating?: number;
  duration?: string;
  isNew?: boolean;
}

export function MovieCard({
  title,
  imageUrl,
  rating,
  duration,
  isNew,
}: MovieCardProps) {
  return (
    <div className="group relative flex-shrink-0 w-[200px] cursor-pointer">
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-card">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {isNew && (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
            New
          </Badge>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            {rating && (
              <div className="flex items-center gap-2 text-xs mb-1">
                <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                <span>{rating}</span>
              </div>
            )}
            {duration && (
              <div className="flex items-center gap-2 text-xs">
                <Clock className="w-3 h-3" />
                <span>{duration}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      <h3 className="mt-3 text-sm font-medium line-clamp-1">{title}</h3>
    </div>
  );
}
