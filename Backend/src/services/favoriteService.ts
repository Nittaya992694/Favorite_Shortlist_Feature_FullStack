// 1. กำหนด Type สำหรับ FavoriteStorage (Object Map)
export type FavoriteStorage = {
    [userId: string]: Set<string>;
};

// 2. Initial State ของ Favorite Storage
export const FavoriteStorage: FavoriteStorage = {}; 


// --- 1. ตรวจสอบสถานะ Favorite (O(1) Lookup) ---
export const isFavorite = (userId: string, propertyId: string): boolean => {
    if (!userId || !FavoriteStorage[userId]) {
        return false;
    }
    return FavoriteStorage[userId].has(propertyId); 
};

// --- 2. เพิ่ม Favorite (O(1) Add) ---
export const addFavorite = (userId: string, propertyId: string): boolean => {
    if (!userId) return false;

    if (!FavoriteStorage[userId]) {
        FavoriteStorage[userId] = new Set<string>();
    }
    
    const sizeBefore = FavoriteStorage[userId].size;
    FavoriteStorage[userId].add(propertyId);

    return FavoriteStorage[userId].size > sizeBefore; 
};

// --- 3. ลบ Favorite (O(1) Delete) ---
export const removeFavorite = (userId: string, propertyId: string): boolean => {
    if (!userId || !FavoriteStorage[userId]) {
        return false;
    }
    
    return FavoriteStorage[userId].delete(propertyId);
};