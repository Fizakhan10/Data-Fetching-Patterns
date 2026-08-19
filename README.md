# Fiza Khan — Developer Portfolio

A comprehensive full-stack application featuring **Dashboard with Data Visualization** and **File Upload** built with **React + Vite + Express + Recharts** for the Neuron5Solutions internship program.

---

## 🌐 Week 4 · Part 2 — Dashboard with Data Visualization

This project demonstrates building a professional analytics dashboard with multiple chart types, real-time data filtering, and backend API integration.

### Requirements

| Requirement | Status | Implementation |
|------------|--------|----------------|
| **3+ Different Visualizations** | ✅ | Line charts (2), Bar chart, Pie chart, + 4 Stat cards |
| **Charting Library** | ✅ | Recharts for React |
| **Backend Data Fetching** | ✅ | Express API with dynamic data generation |
| **Responsive Charts** | ✅ | Mobile-friendly, charts adapt to screen size |
| **Interactive Filters** | ✅ | Date range (7/30/90/365 days) + Category filter |
| **Real-time Updates** | ✅ | Charts update on filter change |

### Features

**Dashboard (Week 4 Part 2):**
- ✅ **4 Stat Cards**: Revenue, Users, Conversion Rate, Avg Order Value with trend indicators
- ✅ **Line Chart**: Revenue trend over time with animated transitions
- ✅ **Bar Chart**: Category performance comparison
- ✅ **Pie Chart**: Traffic sources distribution with percentages
- ✅ **Line Chart**: User growth (new vs returning users)
- ✅ **Interactive Filters**: Date range (7/30/90/365 days) and Category selection
- ✅ **Real-time Updates**: Charts refresh on filter change
- ✅ **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- ✅ **Loading States**: Spinner and animations
- ✅ **Error Handling**: Graceful error display with retry option

**File Upload (Week 4 Part 1):**
- ✅ **Drag & Drop**: Intuitive drag-and-drop zone with visual feedback
- ✅ **File Preview**: Real-time image preview before upload
- ✅ **Validation**: Client-side validation for file type (JPEG, PNG, GIF, WebP) and size (max 5MB)
- ✅ **Progress Tracking**: Real-time upload progress bar with percentage
- ✅ **Backend Integration**: Express server with Multer for secure file storage
- ✅ **Success State**: Beautiful success screen with uploaded image display
- ✅ **Download Link**: View full-size image in new tab
- ✅ **Responsive Design**: Mobile-first approach with smooth animations
- ✅ **Error Handling**: Clear error messages for validation failures and upload errors

---

## 🚀 Tech Stack

**Frontend:**
- React 19.2.7
- Vite (Build Tool)
- Recharts (Data Visualization)
- CSS3 with animations

**Backend:**
- Node.js + Express
- Multer (File upload middleware)
- CORS enabled
- Dynamic data generation

---

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/Fizakhan10/Dashboard-with-Data-Visualization.git
cd Dashboard-with-Data-Visualization
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd server
npm install
```

### 4. Start the Backend Server
```bash
# From the server directory
npm start
```
The server will run on `http://localhost:3000`

### 5. Start the Frontend Development Server
```bash
# From the root directory
npm run dev
```
The frontend will run on `http://localhost:5173`

---

## 🎯 Project Structure

```
Dashboard-with-Data-Visualization/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx         # Analytics dashboard  
│   │   ├── Dashboard.css         # Dashboard styles
│   │   ├── FileUpload.jsx        # File upload component
│   │   └── FileUpload.css        # Upload styles
│   ├── App.jsx                   # Main app with navigation
│   ├── App.css                   # App styles
│   └── main.jsx                  # Entry point
├── server/
│   ├── server.js                 # Express backend server
│   ├── package.json              # Backend dependencies
│   ├── uploads/                  # Uploaded files storage
│   └── .gitignore
├── public/
└── package.json
```

---

## 🔌 API Endpoints

### Dashboard Data
```
GET http://localhost:3000/api/dashboard?range=7days&category=all

Query Parameters:
- range: 7days | 30days | 90days | year
- category: all | sales | marketing | support | development

Response: {
  success: true,
  data: {
    stats: { totalRevenue, totalUsers, conversionRate, avgOrderValue },
    revenueData: [...],
    categoryData: [...],
    trafficData: [...],
    userGrowthData: [...]
  }
}
```

### Upload File
```
POST http://localhost:3000/api/upload
Content-Type: multipart/form-data

Body: { file: [binary] }

Response: {
  success: true,
  message: "File uploaded successfully",
  fileUrl: "http://localhost:3000/uploads/filename-123456.jpg",
  fileDetails: {
    originalName: "image.jpg",
    filename: "image-123456.jpg",
    size: 245678,
    mimetype: "image/jpeg"
  }
}
```

### Get All Files
```
GET http://localhost:3000/api/files

Response: {
  success: true,
  count: 5,
  files: [...]
}
```

### Delete File
```
DELETE http://localhost:3000/api/files/:filename

Response: {
  success: true,
  message: "File deleted successfully"
}
```

---

## ✨ Key Features Implementation

### 1. Drag and Drop Zone
- Visual feedback during drag (color change, scale animation)
- Click to open file picker
- Validates dropped files

### 2. File Validation
- **Allowed Types**: JPEG, PNG, GIF, WebP
- **Max Size**: 5MB
- Clear error messages for validation failures

### 3. Upload Progress
- XMLHttpRequest for progress tracking
- Real-time progress bar (0-100%)
- Smooth animations

### 4. Backend Storage
- Unique filename generation (timestamp + random ID)
- File type validation on server
- Size limit enforcement (5MB)
- Serves uploaded files via static endpoint

### 5. Success State
- Animated success icon
- Full-size image preview
- Download/view link
- Upload another file option

---

## 🎓 Internship Information

**Program**: Neuron5Solutions Web Development Internship  
**Week**: 4  
**Part**: 2  
**Task**: Dashboard with Data Visualization  
**Developer**: Fiza Khan

---

## 📸 Screenshots

_Screenshots and video demonstration will be added upon completion_

### Video Demonstration Checklist:
- [ ] Show drag-and-drop functionality
- [ ] Upload a file and show progress
- [ ] Display uploaded image in UI
- [ ] Try invalid file type/size
- [ ] Show error handling
- [ ] Post on LinkedIn

---

## 🔗 Links

- [Live Demo](#) _(Coming soon)_
- [GitHub Repository](https://github.com/Fizakhan10/Dashboard-with-Data-Visualization)
- [LinkedIn Post](#) _(Coming soon)_

---

## 🚧 Future Enhancements

- [ ] Cloudinary/S3 integration for cloud storage
- [ ] Multiple file upload
- [ ] Image compression before upload
- [ ] File management dashboard
- [ ] Upload history with thumbnails

---

## 📝 License

This project is created for educational purposes as part of the Neuron5Solutions internship program.
