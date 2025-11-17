import { useEffect, useState } from "react";
import { fetchProperties, toggleFavorite } from "@/integrations/http-api/client";
import { Property } from "@/data/types";

type PropertiesResponse = {
  properties: Property[];
  totalPages: number;
  totalItems: number;
};

import { Link } from "react-router-dom";
import { Heart, Loader2 } from "lucide-react";
import { PropertyCard } from "@/components/PropertyCard";
import { UserSelector } from "@/components/UserSelector";
import { toast } from "sonner";

// --- Pagination Component ---
const Pagination = ({ totalPages, currentPage, onPageChange }: { totalPages: number, currentPage: number, onPageChange: (page: number) => void }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1); 
  return (
    <div className="flex justify-center mt-8 space-x-2">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 border rounded-md disabled:opacity-50 hover:bg-gray-100 transition-colors"
      >
        Previous
      </button>
      {pages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 border rounded-md ${currentPage === page ? 'bg-primary text-white' : 'hover:bg-gray-100 transition-colors'}`}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 border rounded-md disabled:opacity-50 hover:bg-gray-100 transition-colors"
      >
        Next
      </button>
    </div>
  );
};
// --- End Pagination Component ---


const Index = () => {
  // State สำหรับ Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [properties, setProperties] = useState<Property[]>([]); 
  const [favorites, setFavorites] = useState<Set<string>>(new Set()); 
  const [currentUser, setCurrentUser] = useState<string>("");
  const [loading, setLoading] = useState(true);

  // useEffect ที่ 1: ดึง Properties ใหม่เมื่อ User เปลี่ยน (สำคัญมาก)
  useEffect(() => {
    // รีเซ็ตและดึงข้อมูลหน้า 1 ทันทีเมื่อเปลี่ยนผู้ใช้
    setCurrentPage(1); 
    fetchPropertiesData(currentUser, 1); 
  }, [currentUser]); 
  
  // useEffect ที่ 2: ดึง Properties เมื่อ page เปลี่ยน
  useEffect(() => {
    if (currentPage > 0) {
      fetchPropertiesData(currentUser, currentPage); 
    }
  }, [currentPage]); 

  // useEffect ที่ 3: ดึงข้อมูลครั้งแรกเมื่อ Component Mount
  useEffect(() => {
    fetchPropertiesData(currentUser, 1);
  }, []);


  const fetchPropertiesData = async (userId: string = currentUser, page: number = currentPage) => {
    // ป้องกันการเรียกซ้ำถ้า page เป็น 0 (ในกรณีที่ไม่จำเป็น)
    if (page < 1) return; 
    
    setLoading(true);
    try { 
      const data = await fetchProperties(userId, page);
      
      const response: PropertiesResponse = { 
        properties: data.properties || [],
        totalPages: data.totalPages || 1,
        totalItems: data.totalItems || 0,
      };

      setProperties(response.properties || []); 
      
      // อัปเดต State Pagination
      setTotalPages(response.totalPages);
      setTotalItems(response.totalItems);
      
      const favoriteIds: Set<string> = new Set(
        response.properties
          .filter(p => p.isFavorite)
          .map(p => p.id) 
      );
      setFavorites(favoriteIds);
      
    } catch (error) {
      console.error("Error fetching properties:", error);
      toast.error("Failed to load properties");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async (propertyId: string) => {
    if (!currentUser) {
      toast.error("Please select a user first");
      return;
    }
    
    const isFavorited = favorites.has(propertyId);
    const method = isFavorited ? 'Removed' : 'Added';

    try {
      await toggleFavorite(currentUser, propertyId, isFavorited);

      setFavorites((prev) => {
        const newSet = new Set(prev);
        if (isFavorited) {
          newSet.delete(propertyId);
        } else {
          newSet.add(propertyId);
        }
        return newSet;
      });
      toast.success(`${method} to favorites`);
      
    } catch (error) {
      console.error("Error toggling favorite:", error);
      toast.error("Failed to update favorite");
    }
  };
  
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };


  if (loading && properties.length === 0 && currentPage === 1) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const favoriteCount = properties.filter(p => favorites.has(p.id)).length;


  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">PS</span>
              </div>
              <h1 className="text-2xl font-bold text-foreground">PropertyScout</h1>
            </div>
            <div className="flex items-center gap-4">
              <UserSelector value={currentUser} onChange={setCurrentUser} />
              {currentUser && (
                <Link 
                  to="/favorites"
                  className="flex items-center gap-2 px-4 py-2 rounded-md bg-secondary hover:bg-secondary/80 transition-colors"
                >
                  <Heart className={`w-5 h-5 ${favoriteCount > 0 ? 'fill-current text-primary' : 'text-muted-foreground'}`} />
                  <span className="font-medium text-foreground">
                    {favoriteCount}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Featured Properties
          </h2>
          <p className="text-muted-foreground">
            {totalItems} properties available (Page {currentPage} of {totalPages})
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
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
              isFavorited={favorites.has(property.id)}
              onToggleFavorite={() => handleToggleFavorite(property.id)} 
            />
          ))}
        </div>
        
        {totalPages > 1 && (
          <Pagination 
            totalPages={totalPages} 
            currentPage={currentPage} 
            onPageChange={handlePageChange} 
          />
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

export default Index;