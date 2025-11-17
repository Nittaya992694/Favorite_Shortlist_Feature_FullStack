import { Property } from './types';

// ----------------------------------------------------
//  ส่วนที่ 1: กำหนด Path รูปภาพ (อ้างอิงจาก public folder) 
// ----------------------------------------------------

// รูปภาพ Condo
const c3 = "/condo/c3.jpg";
const c3_1 = "/condo/c3-1.jpg";
const c3_2 = "/condo/c3-2.jpg";

const c2 = "/condo/c2.jpg";
const c2_1 = "/condo/c2-1.jpg";
const c2_2 = "/condo/c2-2.jpg";

const c1 = "/condo/c1-1.jpg";
const c1_2 = "/condo/c1-2.jpg";
const c1_3 = "/condo/c1-3.jpg";

const c4 = "/condo/c4.jpg";
const c4_1 = "/condo/c4-1.jpg";
const c4_2 = "/condo/c4-2.jpg";


// รูปภาพ House 
const h2 = "/house/h2.jpg";
const h2_1 = "/house/h2-1.jpg";

const h7 = "/house/h7.jpg";
const h7_1 = "/house/h7-1.jpg";

const h3 = "/house/h3.jpg";
const h3_1 = "/house/h3-1.jpg";
const h3_2 = "/house/h3-2.jpg";

const h5 = "/house/h5.jpg";
const h5_1 = "/house/h5-1.jpg";
const h5_2 = "/house/h5-2.jpg";

const h1 = "/house/h1.jpg";
const h1_1 = "/house/h1-1.jpg";

const h6 = "/house/h6.jpg";
const h6_1 = "/house/h6-1.jpg";
const h6_2 = "/house/h6-2.jpg";
const h6_3 = "/house/h6-3.jpg";

// รูปภาพ Placeholder
// const PLACEHOLDER = "/placeholder.svg";


// ----------------------------------------------------
// ส่วนที่ 2: รายการอสังหา 10 รายการ (เเสดงเฉพาะรายการที่มีรูปภาพจริง) 
// ----------------------------------------------------
export const properties: Property[] = [
  {
    id: "prop-01",
    title: "Modern Condo",
    description: "คอนโดทันสมัย ใกล้ BTS",
    location: "บางนา, กรุงเทพ",
    price: 12000000,
    price_per_month: 40000,
    bedrooms: 1,
    bathrooms: 1,
    area: 45,
    property_type: "Condo",
    images: [c3, c3_1, c3_2],
    amenities: ["Pool", "Gym"],
    isFavorite: false
  },
  {
    id: "prop-02",
    title: "Commercial Suite",
    description: "อาคารพาณิชย์ พร้อมสำนักงาน",
    location: "สาทร, กรุงเทพ",
    price: 25000000,
    price_per_month: null,
    bedrooms: 0,
    bathrooms: 2,
    area: 120,
    property_type: "Commercial",
    images: [c2, c2_1, c2_2],
    amenities: ["Office", "Parking"],
    isFavorite: false
  },
  {
    id: "prop-04",
    title: "Modern House",
    description: "บ้านโมเดิร์น 2 ชั้น",
    location: "นนทบุรี",
    price: 20000000,
    price_per_month: null,
    bedrooms: 3,
    bathrooms: 2,
    area: 180,
    property_type: "House",
    images: [h2, h2_1],
    amenities: ["Garden", "Garage"],
    isFavorite: false
  },
  {
    id: "prop-05",
    title: "Townhouse",
    description: "ทาวน์เฮ้าส์ ใกล้ทางด่วน",
    location: "ลาดพร้าว, กรุงเทพ",
    price: 9000000,
    price_per_month: null,
    bedrooms: 3,
    bathrooms: 3,
    area: 140,
    property_type: "Townhouse",
    images: [h7, h7_1],
    amenities: ["Roof Terrace", "Parking"],
    isFavorite: false
  },
  {
    id: "prop-06",
    title: "Luxury Mansion",
    description: "แมสชั่นหรู พร้อมสระว่ายน้ำ",
    location: "วัฒนา, กรุงเทพ",
    price: 80000000,
    price_per_month: null,
    bedrooms: 5,
    bathrooms: 6,
    area: 600,
    property_type: "House",
    images: [h3, h3_1, h3_2],
    amenities: ["Pool", "Garden", "Gym"],
    isFavorite: false
  },
  {
    id: "prop-09",
    title: "Condo Riverside",
    description: "คอนโดติดแม่น้ำ วิวแม่น้ำ",
    location: "เจริญกรุง, กรุงเทพ",
    price: 28000000,
    price_per_month: 95000,
    bedrooms: 2,
    bathrooms: 2,
    area: 90,
    property_type: "Condo",
    images: [c1, c1_2, c1_3],
    amenities: ["River View", "Boat Shuttle"],
    isFavorite: false
  },
  {
    id: "prop-10",
    title: "Compact Condo",
    description: "คอนโดขนาดกะทัดรัด สำหรับคนโสด",
    location: "สุขุมวิท, กรุงเทพ",
    price: 9000000,
    price_per_month: 30000,
    bedrooms: 1,
    bathrooms: 1,
    area: 35,
    property_type: "Condo",
    images: [c4, c4_1, c4_2],
    amenities: ["Near BTS", "Gym"],
    isFavorite: false
  },
  {
    id: "prop-11",
    title: "Family House",
    description: "บ้านครอบครัว ใกล้โรงเรียน",
    location: "มีนบุรี, กรุงเทพ",
    price: 25000000,
    price_per_month: null,
    bedrooms: 4,
    bathrooms: 2,
    area: 220,
    property_type: "House",
    images: [h5, h5_1, h5_2],
    amenities: ["Garden", "Playground"],
    isFavorite: false
  },
  {
    id: "prop-12",
    title: "Modern Townhouse",
    description: "ทาวน์เฮ้าส์ สไตล์โมเดิร์น",
    location: "พระโขนง, กรุงเทพ",
    price: 12000000,
    price_per_month: null,
    bedrooms: 3,
    bathrooms: 3,
    area: 160,
    property_type: "Townhouse",
    images: [h1, h1_1],
    amenities: ["Terrace", "Parking"],
    isFavorite: false
  },
  {
    id: "prop-14",
    title: "Eco House",
    description: "บ้านรักษ์โลก มีสวนแนวตั้ง",
    location: "บางพลี, สมุทรปราการ",
    price: 28000000,
    price_per_month: null,
    bedrooms: 3,
    bathrooms: 2,
    area: 200,
    property_type: "House",
    images: [h6, h6_1, h6_2, h6_3],
    amenities: ["Vertical Garden", "Solar Panel"],
    isFavorite: false
  },
];