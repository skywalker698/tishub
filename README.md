# TIS APP Services Center

ศูนย์รวมทางลัดไปยัง 30 Applications เดิมของ TIS ในรูปแบบ Responsive PWA

## Deploy บน GitHub Pages
1. สร้าง Repository ใหม่ชื่อ `TIS-App-Services-Center` ในบัญชี `skywalker698`
2. อัปโหลดไฟล์และโฟลเดอร์ทั้งหมดในโปรเจกต์นี้ไปไว้ที่ root ของ Repository
3. เปิด Settings > Pages
4. เลือก Build and deployment: Deploy from a branch
5. เลือก Branch `main` และ Folder `/ (root)` แล้วกด Save
6. รอ GitHub Pages Deploy แล้วเปิด:
   https://skywalker698.github.io/TIS-App-Services-Center/

## วิธีใช้งาน
- คลิกการ์ดหรือ "เปิด Application" เพื่อเปิดระบบเดิมในแท็บใหม่
- กดดาวเพื่อเพิ่ม/นำออกจากรายการโปรด
- ใช้ช่องค้นหาและตัวกรองหมวดหมู่
- ประวัติการเปิดล่าสุดและรายการโปรดเก็บใน LocalStorage ของ Browser/อุปกรณ์นั้น
- ติดตั้ง PWA ผ่านปุ่ม "ติดตั้ง APP" หรือเมนู Install ของ Browser
- iPhone/iPad: เปิดด้วย Safari > Share > Add to Home Screen

## ข้อควรทราบ
- ระบบนี้เป็น Portal/Launcher ไม่ได้รวมระบบ Login เดิมเข้าด้วยกัน
- แต่ละ Application ยังคงใช้ URL และระบบยืนยันตัวตนเดิม
- PWA cache เฉพาะไฟล์ของ Portal ไม่ได้ทำให้แอปปลายทางใช้งาน Offline
- Service Worker ใช้ scope เฉพาะ Repository นี้ ไม่แตะต้องเว็บไซต์เดิม
- การติดตั้ง PWA และการแสดงปุ่ม Install ขึ้นอยู่กับ Browser/อุปกรณ์
- Google Fonts เป็นทรัพยากรภายนอก หากไม่มีอินเทอร์เน็ตจะใช้ฟอนต์สำรอง
