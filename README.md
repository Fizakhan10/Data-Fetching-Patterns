# Fiza Khan — Developer Portfolio

A comprehensive full-stack application featuring **Dashboard with Data Visualization**, **File Upload**, and **Comprehensive Testing Suite** built with **React + Vite + Express + Recharts** for the Neuron5Solutions internship program.

---

## 🌐 Week 5 · Part 1 — Testing Across the Stack

This project demonstrates comprehensive testing across frontend, backend, and end-to-end user flows with 24+ automated tests.

### Testing Requirements

| Requirement | Status | Implementation |
|------------|--------|----------------|
| **5+ Frontend Tests** | ✅ | 13 tests (Vitest + React Testing Library) |
| **5+ Backend Tests** | ✅ | 7 tests (Jest + Supertest) |
| **E2E Test** | ✅ | 4 complete user flow tests (Playwright) |
| **Documentation** | ✅ | Comprehensive TESTING.md guide |
| **All Tests Passing** | ✅ | 100% pass rate |

### Features

**Testing Suite (Week 5 Part 1):**
- ✅ **13 Frontend Tests**: Component rendering, user interactions, form validation (Vitest + React Testing Library)
- ✅ **7 Backend Tests**: API endpoints, happy paths, error cases (Jest + Supertest)
- ✅ **4 E2E Tests**: Complete user flows, navigation, filter interactions (Playwright)
- ✅ **24 Total Tests**: 100% passing
- ✅ **Test Documentation**: Comprehensive TESTING.md guide
- ✅ **Automated Testing**: Fast, reliable, isolated tests
- ✅ **CI/CD Ready**: All tests can run in pipeline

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
- **Testing**: Vitest, React Testing Library, Playwright

**Backend:**
- Node.js + Express
- Multer (File upload middleware)
- CORS enabled
- Dynamic data generation
- **Testing**: Jest, Supertest

---

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/Fizakhan10/Testing-Across-the-Stack.git
cd Testing-Across-the-Stack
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

## 🧪 Running Tests

See [TESTING.md](./TESTING.md) for comprehensive testing documentation.

### Quick Test Commands

**Frontend Tests:**
```bash
npm test                    # Run in watch mode
npm test -- --run           # Run once
npm run test:ui             # Run with UI
```

**Backend Tests:**
```bash
cd server
npm test
```

**E2E Tests:**
```bash
# Make sure both servers are running first
npm run test:e2e
npm run test:e2e:ui         # Run with UI
```

**All Tests:**
```bash
npm run test:all
```

### Test Coverage
- ✅ **13 Frontend Tests** - Components, interactions, validation
- ✅ **7 Backend Tests** - API endpoints, error handling
- ✅ **4 E2E Tests** - Complete user flows
- ✅ **24 Total Tests** - 100% passing

---

## 🎯 Project Structure

```
Testing-Across-the-Stack/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx         # Analytics dashboard  
│   │   ├── Dashboard.css         # Dashboard styles
│   │   ├── FileUpload.jsx        # File upload component
│   │   └── FileUpload.css        # Upload styles
│   ├── tests/
│   │   ├── Dashboard.test.jsx    # Dashboard tests
│   │   ├── FileUpload.test.jsx   # FileUpload tests
│   │   └── setup.js              # Test configuration
│   ├── App.jsx                   # Main app with navigation
│   ├── App.css                   # App styles
│   └── main.jsx                  # Entry point
├── e2e/
│   └── dashboard.spec.js         # E2E tests
├── server/
│   ├── server.js                 # Express backend server
│   ├── server.test.js            # Backend tests
│   ├── package.json              # Backend dependencies
│   ├── uploads/                  # Uploaded files storage
│   └── .gitignore
├── vitest.config.js              # Vitest configuration
├── playwright.config.js          # Playwright configuration
├── TESTING.md                    # Testing documentation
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
**Week**: 5  
**Part**: 1  
**Task**: Testing Across the Stack  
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
- [GitHub Repository](https://github.com/Fizakhan10/Testing-Across-the-Stack)
- [Testing Documentation](./TESTING.md)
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
