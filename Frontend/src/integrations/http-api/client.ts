import { Property, User } from "@/data/types";
// Local type for paginated properties response returned by the API
export type PropertiesResponse = {
    totalPages: number;
    totalItems: number;
    properties: Property[];
    currentPage: number;
    pageSize: number;
};

// Interface สำหรับ Response ของ Favorites List
export interface FavoritesResponse {
    properties: Property[];
    totalItems: number;
}


const API_BASE_URL = 'http://localhost:3001/api';

// --- 1. Fetch Users ---
export const fetchUsers = async (): Promise<User[]> => {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) {
        throw new Error('Failed to fetch users');
    }
    return response.json();
};

// --- 2. Fetch Properties ---
export const fetchProperties = async (userId: string = '', page: number = 1): Promise<PropertiesResponse> => {
    let url = `${API_BASE_URL}/properties?page=${page}`; 
    if (userId) {
        url += `&userId=${userId}`;
    }
    
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Failed to fetch properties');
    }
    return response.json() as Promise<PropertiesResponse>;
};

// --- 3. Toggle Favorite (POST/DELETE) ---
export const toggleFavorite = async (userId: string, propertyId: string, isFavorited: boolean): Promise<void> => {
    const method = isFavorited ? 'DELETE' : 'POST';
    
    const response = await fetch(`${API_BASE_URL}/favorites`, {
        method: method,
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, propertyId }),
    });

    if (response.status !== 200 && response.status !== 201) {
        const errorBody = await response.json();
        throw new Error(errorBody.message || `Failed to toggle favorite: ${method}`);
    }
};

// --- 4. Remove Favorite ---
export const removeFavorite = (userId: string, propertyId: string) => {
    return toggleFavorite(userId, propertyId, true); 
}

// --- 5. Fetch Favorite Properties (สำหรับหน้า Favorites.tsx) ---
export async function fetchFavoriteProperties(userId: string): Promise<FavoritesResponse> {
    const response = await fetch(`${API_BASE_URL}/favorites/list?userId=${userId}`);
    
    if (!response.ok) {
        throw new Error(`Failed to fetch favorites: ${response.statusText}`);
    }
    
    return response.json();
}