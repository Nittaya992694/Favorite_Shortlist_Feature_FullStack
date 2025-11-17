export interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  price_per_month: number | null;
  bedrooms: number;
  bathrooms: number;
  area: number;
  property_type: "Condo" | "House" | "Townhouse" | "Commercial";
  images: string[];
  amenities: string[];
  isFavorite: boolean;
}
export interface User {
  id: string; 
  name: string;
}

export interface Favorite {
    user_identifier: string;
    property_id: string;
}

// ส่วนที่ Export
export interface PropertiesResponse {
    properties: Property[];
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
}