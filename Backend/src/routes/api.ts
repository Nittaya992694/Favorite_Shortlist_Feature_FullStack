import { Router } from 'express';
import { 
    getUsers, 
    getProperties, 
    addFavorite, 
    removeFavorite, 
    getFavoriteProperties 
} from '../controllers/propertyController'; 

const router = Router();

// GET /api/users
router.get('/users', getUsers);
// GET /api/properties
router.get('/properties', getProperties);

// POST /api/favorites (เพิ่ม)
router.post('/favorites', addFavorite);
// DELETE /api/favorites (ลบ)
router.delete('/favorites', removeFavorite);

// GET /api/favorites/list (ดึงรายการโปรดทั้งหมด)
router.get('/favorites/list', getFavoriteProperties);

export default router;