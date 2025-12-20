# Hướng Dẫn Chạy Dự Án IIP Map

## 🚀 Khởi Động Nhanh

### Frontend (Next.js)
```bash
cd iip-map-ui
npm run dev
```
- URL: http://localhost:3000

### Backend (.NET)
```bash
cd adminiip/src/admin.iipmap.Web
dotnet run
```
- URL: https://localhost:44304
- Admin Login: `admin` / `123456a@A`

---

## 📋 Các Lệnh Chi Tiết

### Frontend Commands

#### Development
```bash
cd iip-map-ui
npm run dev          # Chạy development server
npm run build        # Build production
npm run start        # Chạy production build
npm run lint         # Check linting
```

#### Cache Management
```bash
cd iip-map-ui
npm run clean        # Xóa cache và build files
.\clean-cache.bat    # Windows: Xóa cache (nếu có file này)
```

### Backend Commands

#### Development
```bash
cd adminiip/src/admin.iipmap.Web
dotnet run                    # Chạy backend
dotnet watch run              # Chạy với hot reload
dotnet build                  # Build project
dotnet clean                  # Clean build files
```

#### Database Migration
```bash
cd adminiip/src/admin.iipmap.DbMigrator
dotnet run                    # Chạy migration
```

---

## 🔧 Troubleshooting

### Frontend Issues
- **Port đã được sử dụng**: Thay đổi port trong `package.json` hoặc kill process
- **Module not found**: Chạy `npm install`
- **Cache issues**: Xóa folder `.next` và chạy lại

### Backend Issues
- **Port conflict**: Thay đổi port trong `appsettings.json`
- **Database connection**: Kiểm tra connection string trong `appsettings.json`
- **Certificate issues**: Trust development certificate với `dotnet dev-certs https --trust`

---

## 📦 Dependencies

### Frontend
- Node.js >= 16.x
- npm hoặc yarn

### Backend
- .NET 7.0 SDK hoặc cao hơn
- SQL Server (hoặc database tương thích)

---

## 🌐 URLs Quan Trọng

- **Frontend**: http://localhost:3000
- **Backend API**: https://localhost:44304
- **Backend Swagger**: https://localhost:44304/swagger

---

## 📝 Notes

- Đảm bảo backend chạy trước khi test các tính năng cần API
- File `.env.local` chứa cấu hình môi trường cho frontend
- File `appsettings.json` chứa cấu hình cho backend
