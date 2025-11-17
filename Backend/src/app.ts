import express from 'express';
import cors from 'cors';
// ✅ นำเข้า Router แทน Controller โดยตรง
import apiRouter from './routes/api'; 

const app = express();
// ใช้ Port 3001 เพื่อหลีกเลี่ยง Conflict กับ Frontend ที่รันที่ 8080
const PORT = 3001; 

// --- Middlewares ---

// 1. CORS: อนุญาตให้ Frontend (http://localhost:8080) เรียก API ได้
app.use(cors({ origin: 'http://localhost:8080' })); 

// 2. Body Parser: สำหรับการอ่าน JSON ใน Request Body (POST/DELETE)
app.use(express.json()); 

// --- Routes/Endpoints ---

// ใช้ Router ที่นำเข้าจาก api.ts
// Route ทั้งหมดที่อยู่ใน api.ts จะถูกนำมาใช้ภายใต้ /api
app.use('/api', apiRouter); 

// --- Start Server ---

app.listen(PORT, () => {
  // ข้อความนี้จะปรากฏใน Terminal เมื่อ Server เริ่มทำงานสำเร็จ
  console.log(`✅ Express API running at http://localhost:${PORT}`);
});