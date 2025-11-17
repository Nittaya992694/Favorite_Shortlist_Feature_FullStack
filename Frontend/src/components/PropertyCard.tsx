import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Bed, Bath, Maximize } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import React from 'react'; // ต้อง Import React เพื่อใช้ React.MouseEvent

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: number;
  pricePerMonth?: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area?: number | null;
  images: string[];
  amenities: string[];
  isFavorited: boolean;
  onToggleFavorite: () => void;
}

export const PropertyCard = ({
  title,
  location,
  price,
  pricePerMonth,
  bedrooms,
  bathrooms,
  area,
  images,
  amenities,
  isFavorited,
  onToggleFavorite,
}: PropertyCardProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount).replace('THB', '฿');
  };

  // รับ Event และเรียก e.stopPropagation()
  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation(); // หยุดไม่ให้ Event ไปถึง Card
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  // รับ Event และเรียก e.stopPropagation()
  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        {images.length > 0 && (
          <>
            <img
              src={images[currentImageIndex]}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage} //ใช้ handlePrevImage 
                  //เพิ่ม z-10 เพื่อให้อยู่เหนือรูปภาพ
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10" 
                  aria-label="Previous image"
                >
                  ←
                </button>
                <button
                  onClick={handleNextImage} //ใช้ handleNextImage
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  aria-label="Next image"
                >
                  →
                </button>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                  {images.map((_, idx) => (
                    <div
                      key={idx}
                      className={`w-1.5 h-1.5 rounded-full ${
                        idx === currentImageIndex ? 'bg-primary' : 'bg-background/60'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}
        <button
          // ป้องกันการคลิกจากปุ่ม Favorite ไม่ให้ไปรบกวน Card
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 z-10 ${ 
            isFavorited
              ? 'bg-primary text-primary-foreground scale-110'
              : 'bg-background/80 text-foreground hover:bg-background'
          }`}
          aria-label={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={`w-5 h-5 transition-all duration-300 ${
              isFavorited ? 'fill-current' : ''
            }`}
          />
        </button>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-1">{title}</h3>
        <p className="text-sm text-muted-foreground mb-3">{location}</p>

        <div className="space-y-2 mb-4">
          {pricePerMonth && (
            <div className="text-xl font-bold text-foreground">
              {formatPrice(pricePerMonth)}/month
            </div>
          )}
          <div className={`font-semibold ${pricePerMonth ? 'text-base text-muted-foreground' : 'text-xl text-foreground'}`}>
            {formatPrice(price)}
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          {bedrooms && (
            <div className="flex items-center gap-1">
              <Bed className="w-4 h-4" />
              <span>{bedrooms} Bedroom{bedrooms > 1 ? 's' : ''}</span>
            </div>
          )}
          {bathrooms && (
            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4" />
              <span>{bathrooms} Bathroom{bathrooms > 1 ? 's' : ''}</span>
            </div>
          )}
          {area && (
            <div className="flex items-center gap-1">
              <Maximize className="w-4 h-4" />
              <span>{area} m²</span>
            </div>
          )}
        </div>

        {amenities.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {amenities.slice(0, 2).map((amenity, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {amenity}
              </Badge>
            ))}
          </div>
        )}

        <Button className="w-full" variant="default">
          Inquire Now
        </Button>
      </div>
    </Card>
  );
};