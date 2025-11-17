import { useEffect, useState } from "react";
import { fetchFavoriteProperties, removeFavorite } from "@/integrations/http-api/client"; 
import { Property } from "@/data/types"; 
import { PropertyCard } from "@/components/PropertyCard";
import { UserSelector } from "@/components/UserSelector";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2, Heart, ArrowUpDown } from "lucide-react";
import { Link } from "react-router-dom";

type SortOption = 
  | "date-newest" 
  | "date-oldest" 
  | "price-low" 
  | "price-high" 
  | "bedrooms-most" 
  | "bedrooms-least";

const Favorites = () => {
  const [properties, setProperties] = useState<Property[]>([]); 
  const [currentUser, setCurrentUser] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("date-newest");

  useEffect(() => {
    if (currentUser) {
      fetchUserFavorites();
    } else {
      setProperties([]);
    }
  }, [currentUser]);

  const fetchUserFavorites = async () => {
    setLoading(true);
    try {
      // เรียก fetchFavoriteProperties ซึ่งดึงรายการทั้งหมด (ไม่สนใจ Pagination)
      const response = await fetchFavoriteProperties(currentUser); 
      
      setProperties(response.properties);
      
    } catch (error) {
      console.error("Error fetching favorites:", error);
      toast.error("Failed to load favorites");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (propertyId: string) => {
    if (!currentUser) return;

    try {
      await removeFavorite(currentUser, propertyId); 

      // อัปเดต State ใน Frontend โดยการ Filter ออก
      setProperties((prev) => prev.filter((p) => p.id !== propertyId));
      toast.success("Removed from favorites");
    } catch (error) {
      console.error("Error removing favorite:", error);
      toast.error("Failed to remove favorite");
    }
  };

  /**
   * 🛠️ แก้ไข Logic: Implement การเรียงลำดับตามวันที่ (โดยใช้ ID เป็น Proxy)
   * และยืนยัน Logic การเรียงลำดับตามตัวเลขทั้งหมด
   */
  const sortProperties = (props: Property[]): Property[] => {
    // ใช้ spread operator เพื่อคัดลอก Array ก่อนการ Sort เพื่อไม่ให้กระทบ State เดิม
    const sorted = [...props];
    
    switch (sortBy) {
      case "price-low":
        // ราคาต่ำไปสูง: a - b
        return sorted.sort((a, b) => a.price - b.price);
      case "price-high":
        // ราคาสูงไปต่ำ: b - a
        return sorted.sort((a, b) => b.price - a.price);
      case "bedrooms-most":
        // ห้องนอนมากไปน้อย: b - a
        return sorted.sort((a, b) => (b.bedrooms || 0) - (a.bedrooms || 0));
      case "bedrooms-least":
        // ห้องนอนน้อยไปมาก: a - b
        return sorted.sort((a, b) => (a.bedrooms || 0) - (b.bedrooms || 0));
      case "date-newest":
        // ล่าสุดไปเก่าสุด: ใช้ ID เป็น String Comparison (localeCompare) โดยให้ b ขึ้นก่อน
        return sorted.sort((a, b) => b.id.localeCompare(a.id));
      case "date-oldest":
        // เก่าสุดไปล่าสุด: ใช้ ID เป็น String Comparison โดยให้ a ขึ้นก่อน
        return sorted.sort((a, b) => a.id.localeCompare(b.id));
      default:
        // Default คือ date-newest
        return sorted.sort((a, b) => b.id.localeCompare(a.id));
    }
  };

  const sortedProperties = sortProperties(properties);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">PS</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground">PropertyScout</h1>
            </Link>
            <UserSelector value={currentUser} onChange={setCurrentUser} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Heart className="w-8 h-8 text-primary fill-current" />
                <h2 className="text-3xl font-bold text-foreground">My Favorites</h2>
              </div>
              {currentUser && (
                <p className="text-muted-foreground">
                  {properties.length} {properties.length === 1 ? 'property' : 'properties'} saved
                </p>
              )}
            </div>
            {currentUser && properties.length > 0 && (
              <div className="flex items-center gap-3">
                <ArrowUpDown className="w-5 h-5 text-muted-foreground" />
                {/* 🟢 Select Component: ใช้ sortBy State และ onValueChange เพื่ออัปเดต */}
                <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date-newest">Newest First</SelectItem>
                    <SelectItem value="date-oldest">Oldest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="bedrooms-most">Most Bedrooms</SelectItem>
                    <SelectItem value="bedrooms-least">Least Bedrooms</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </div>

        {!currentUser ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Select a user to view favorites
            </h3>
            <p className="text-muted-foreground">
              Choose a user from the dropdown above to see their saved properties
            </p>
          </div>
        ) : loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No favorites yet
            </h3>
            <p className="text-muted-foreground mb-6">
              Start exploring properties and save your favorites to see them here
            </p>
            <Link
              to="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-md hover:opacity-90 transition-opacity font-medium"
            >
              Browse Properties
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 🟢 ใช้ sortedProperties ในการ Render */}
            {sortedProperties.map((property) => (
              <PropertyCard
                key={property.id}
                id={property.id}
                title={property.title}
                location={property.location}
                price={property.price}
                pricePerMonth={property.price_per_month}
                bedrooms={property.bedrooms}
                bathrooms={property.bathrooms}
                area={property.area}
                images={property.images}
                amenities={property.amenities}
                isFavorited={true} 
                onToggleFavorite={() => handleRemoveFavorite(property.id)} 
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[hsl(var(--ps-dark-blue))] text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm opacity-90">
            © 2025 PropertyScout. Thailand's Best Property Platform
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Favorites;