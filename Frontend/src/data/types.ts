// Frontend/src/data/types.ts

// Interface สำหรับทรัพย์สินที่มาจาก Express.js Backend
export interface Property {
  id: string;
  title: string;
  description: string | null;
  location: string;
  price: number;
  price_per_month: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area: number | null;
  property_type: string | null;
  images: string[];
  amenities: string[];
  // isFavorite ต้องมี เพราะ Backend API ส่งมา
  isFavorite: boolean; 
}

// Interface สำหรับข้อมูลผู้ใช้
export interface User {
    id: string;
    name: string;
}