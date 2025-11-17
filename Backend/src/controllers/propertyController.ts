import { Request, Response } from 'express';
import { Property } from '../data/types'; 
import { properties } from '../data/properties';
import { users } from '../data/users';           
import { 
    isFavorite, 
    addFavorite as addFavoriteService,       
    removeFavorite as removeFavoriteService, 
    FavoriteStorage 
} from '../services/favoriteService'; 

// --- 1. GET /api/users ---
export const getUsers = (req: Request, res: Response) => {
    return res.json(users);
};

// --- 2. GET /api/properties (พร้อม Pagination) ---
export const getProperties = (req: Request, res: Response) => {
    const userId = req.query.userId as string;
    
    const PAGE_SIZE = 6;
    const page = parseInt(req.query.page as string) || 1; 

    const propertiesWithStatus: Property[] = properties.map(property => {
        let isFavoriteStatus = false;
        if (userId) {
            isFavoriteStatus = isFavorite(userId, property.id);
        }
        return { ...property, isFavorite: isFavoriteStatus } as Property;
    });

    const totalItems = propertiesWithStatus.length;
    const totalPages = Math.ceil(totalItems / PAGE_SIZE); 
    const startIndex = (page - 1) * PAGE_SIZE;
    const endIndex = startIndex + PAGE_SIZE;
    
    const paginatedProperties = propertiesWithStatus.slice(startIndex, endIndex);

    return res.json({
        properties: paginatedProperties,
        totalItems: totalItems,
        totalPages: totalPages,
        currentPage: page,
        pageSize: PAGE_SIZE
    });
};

// --- 3. POST /api/favorites (เพิ่มรายการโปรด) ---
export const addFavorite = (req: Request, res: Response) => {
    const { userId, propertyId } = req.body;
    if (!userId || !propertyId) return res.status(400).json({ message: 'Missing userId or propertyId.' });
    
    const wasAdded = addFavoriteService(userId, propertyId);
    if (wasAdded) return res.status(201).json({ message: 'Property added to favorites.' });
    return res.status(200).json({ message: 'Property already in favorites.' });
};

// --- 4. DELETE /api/favorites (ลบรายการโปรด) ---
export const removeFavorite = (req: Request, res: Response) => {
    const { userId, propertyId } = req.body;
    if (!userId || !propertyId) return res.status(400).json({ message: 'Missing userId or propertyId.' });
    
    const wasRemoved = removeFavoriteService(userId, propertyId);
    if (wasRemoved) return res.status(200).json({ message: 'Property removed from favorites.' });
    return res.status(200).json({ message: 'Property not found in favorites.' });
};

// --- 5. GET /api/favorites/list?userId=... (ดึง Property ที่ Favorite ทั้งหมด) ---
export const getFavoriteProperties = (req: Request, res: Response) => {
    const userId = req.query.userId as string;

    if (!userId) {
        return res.status(400).json({ message: 'Missing userId query parameter.' });
    }

    // ดึง ID ของ Property ที่ User นี้ Favorite ไว้ทั้งหมด
    const favoriteIds: Set<string> = FavoriteStorage[userId] || new Set();

    // กรอง Property ทั้งหมดโดยใช้ Set
    const favoriteProperties: Property[] = properties
        .filter(property => favoriteIds.has(property.id))
        .map(property => ({
            ...property,
            isFavorite: true, 
        }));

    return res.json({
        properties: favoriteProperties,
        totalItems: favoriteProperties.length
    });
};