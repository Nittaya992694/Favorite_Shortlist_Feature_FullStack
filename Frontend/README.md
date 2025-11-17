PropertyScout: Favorite / Shortlist Feature (Full Stack)
โปรเจกต์นี้แสดงการ Implement ฟีเจอร์ Favorite (Shortlist) ในรูปแบบ Full Stack โดยใช้สถาปัตยกรรมแบบ Monorepo (แยก Frontend/Backend) และเน้นประสิทธิภาพ (O(1) Lookup) และประสบการณ์ผู้ใช้ที่ดี (Optimistic UI)

โครงสร้างเทคโนโลยี (Tech Stack)
Frontend,"React, TypeScript, Vite","React Router, Tailwind CSS, Shadcn/ui"
Backend,"Node.js, Express.js, TypeScript",API Routing และ Data Aggregation
Database,In-Memory Storage,ใช้ TypeScript Map / Set เพื่อประสิทธิภาพ O(1)

การติดตั้งและรันโปรเจกต์ (Setup Guide)
ติดตั้ง Dependencies ทั้งหมด: npm install
รัน Backend (API Server): npm start
# API จะรันที่: http://localhost:3001
รัน Frontend (Dev Server): npm run dev
# Frontend จะรันที่: http://localhost:8080
