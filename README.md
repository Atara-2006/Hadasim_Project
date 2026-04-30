
# מערכת ניטור מיקום לטיולים שנתיים 🗺️

מערכת Full-Stack מתקדמת המאפשרת לצוותי הוראה לנהל ולנטר בזמן אמת את מיקומי התלמידים במהלך פעילויות חוץ. המערכת מחשבת מרחקים גיאוגרפיים באופן אוטומטי ומספקת התראות ויזואליות על חריגה מטווח הביטחון.

## 🚀 תכונות עיקריות

### ממשק מורה (Teacher Dashboard)

* ניטור כיתתי בזמן אמת: תצוגת מפה אינטראקטיבית עם מיקומי כל התלמידים המשויכים למורה.
* זיהוי חריגות: תלמידים מחוץ לטווח מסומנים באדום.
* ניהול סטטוס: טבלה עם מרחק מהמורה וזמן עדכון אחרון.

### ממשק תלמיד (Student Portal)

* סטטוס אישי: בטווח / מחוץ לטווח.
* מפת התמצאות: מיקום אישי עם רדיוס ביטחון.

## 📸 צילומי מסך מהמערכת

* דף כניסה למערכת
<img width="1633" height="889" alt="image" src="https://github.com/user-attachments/assets/aa696cbb-ee12-48b4-bcae-d470f8b8088e" />

* דף הרשמה למשתמשים חדשים
* <img width="1422" height="919" alt="image" src="https://github.com/user-attachments/assets/79c5fba2-2b5e-4790-87df-13fa36ae5dea" />

* לוח הבקרה של המורה<img width="1531" height="320" alt="image" src="https://github.com/user-attachments/assets/46a04a69-0852-4e34-96c3-bdb8a97f2f0b" />
<img width="1408" height="845" alt="image" src="https://github.com/user-attachments/assets/cbf48b43-b8a8-47b6-bb31-978c92e11fab" />

* ממשק סטטוס אישי לתלמיד
* <img width="1454" height="926" alt="image" src="https://github.com/user-attachments/assets/6412042b-f43a-41b5-b36d-9d7451000690" />


## 🛠️ טכנולוגיות וכלים

### צד לקוח (Frontend)

* React (TypeScript)
* Axios
* React-Leaflet
* Tailwind CSS

### צד שרת (Backend)

* Node.js
* Express.js
* REST API
* Geospatial Logic
* Middleware

## 📁 מבנה הפרויקט

### Client

```bash
src/
├── components/
├── services/
├── types/
└── App.tsx
```

### Server

```bash
server/
├── routes/
├── config/
├── controllers/
├── middleware/
└── server.js
```

## ⚙️ התקנה והרצה

```bash
npm install
node server.js
npm run dev
```

## 🧠 לוגיקה מרכזית

המערכת מחשבת מרחק גיאוגרפי בין מיקום המורה למיקום התלמיד. כאשר המרחק חורג מהסף שנקבע, מוחזר isTooFar=true והמערכת מסמנת חריגה באופן ויזואלי.

---
