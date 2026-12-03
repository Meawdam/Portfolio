# Portfolio

เว็บไซต์ portfolio แบบ static สร้างด้วย Next.js พร้อม deploy ไป GitHub Pages อัตโนมัติเมื่อ push ไปยัง branch `main`

## เริ่มต้นใช้งาน

ต้องติดตั้ง Node.js 20.9 ขึ้นไป จากนั้นรัน:

```bash
npm install
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000) เพื่อดูเว็บไซต์ระหว่างพัฒนา

## ปรับข้อมูล portfolio

แก้ชื่อ คำแนะนำตัว ทักษะ รายละเอียดผลงาน และอีเมลใน `src/app/page.tsx` รวมถึงชื่อเว็บไซต์และคำอธิบายใน `src/app/layout.tsx` ก่อนเผยแพร่

## ตรวจสอบและ build

```bash
npm run lint
npm run build
```

ไฟล์ static ที่พร้อมเผยแพร่จะอยู่ในโฟลเดอร์ `out`

## Deploy ไป GitHub Pages

1. Push repository ขึ้น GitHub โดยใช้ branch `main`
2. เปิด **Settings → Pages** แล้วตั้ง **Build and deployment → Source** เป็น **GitHub Actions**
3. ทุกครั้งที่ push ไป `main` workflow จะ build และ deploy เว็บไซต์ให้อัตโนมัติ

ถ้าชื่อ repository เป็น `username.github.io` เว็บไซต์จะเผยแพร่ที่โดเมนหลักนั้น ถ้าเป็น repository ทั่วไป URL จะอยู่ที่ `username.github.io/repository-name`
