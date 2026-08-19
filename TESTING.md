# 🧪 Testing Documentation - Week 5 Part 1

## Testing Across the Stack

This project includes comprehensive testing at multiple levels:
- **Frontend Tests**: Component testing with Vitest + React Testing Library
- **Backend Tests**: API testing with Jest + Supertest
- **E2E Tests**: Full user flow testing with Playwright

---

## 📊 Test Coverage Summary

### Frontend Tests (13 tests)
- **Dashboard Component**: 7 tests
- **FileUpload Component**: 6 tests

### Backend Tests (7 tests)
- **Root Endpoint**: 1 test
- **Dashboard API**: 2 tests
- **File Upload API**: 4 tests

### E2E Tests (4 tests)
- **Complete User Flow**: 1 test
- **Filter Interaction**: 1 test
- **Error Handling**: 1 test
- **Navigation**: 1 test

**Total: 24 Tests**

---

## 🚀 Quick Start - Run All Tests

### Prerequisites
Make sure dependencies are installed:
```bash
# Frontend dependencies
npm install

# Backend dependencies
cd server
npm install
```

### Run All Tests
```bash
# From root directory
npm run test:all
```

---

## 📝 Frontend Tests (Vitest + React Testing Library)

### What We Test:
- ✅ Component rendering
- ✅ User interactions (clicks, form inputs)
- ✅ Filter changes
- ✅ Loading states
- ✅ Error handling
- ✅ File validation
- ✅ Form validation

### Run Frontend Tests:
```bash
# Run tests in watch mode
npm test

# Run tests once
npm test -- --run

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

### Frontend Test Files:
- `src/tests/Dashboard.test.jsx` - Dashboard component tests (7 tests)
- `src/tests/FileUpload.test.jsx` - File upload component tests (6 tests)
- `src/tests/setup.js` - Test configuration

### Dashboard Tests:
1. **Loading State** - Verifies loading spinner appears initially
2. **Data Rendering** - Checks dashboard renders with data
3. **Date Range Filter** - Tests filter updates trigger API calls
4. **Category Filter** - Tests category selection updates data
5. **Error Display** - Verifies error messages show correctly
6. **Retry Button** - Tests retry functionality after error
7. **Chart Titles** - Ensures all chart titles render

### FileUpload Tests:
1. **Component Render** - Verifies upload UI displays
2. **Invalid File Type** - Tests rejection of non-image files
3. **File Too Large** - Tests size limit validation (5MB)
4. **Valid File Preview** - Tests preview generation for valid files
5. **Disabled Button** - Verifies upload button state
6. **Clear Button** - Tests file selection reset

---

## 🔧 Backend Tests (Jest + Supertest)

### What We Test:
- ✅ API endpoints (happy path)
- ✅ API endpoints (error cases)
- ✅ Request validation
- ✅ Response formats
- ✅ Error handling
- ✅ File upload functionality

### Run Backend Tests:
```bash
cd server
npm test
```

### Backend Test File:
- `server/server.test.js` - All backend API tests (7 tests)

### Backend Tests:
1. **Server Info** - Tests root endpoint returns server information
2. **Dashboard Default** - Tests dashboard API with default filters
3. **Dashboard Custom** - Tests dashboard API with custom filters
4. **Upload Success** - Tests successful file upload
5. **Upload No File** - Tests error when no file provided
6. **Upload Invalid Type** - Tests rejection of invalid file types
7. **Upload Too Large** - Tests rejection of files >5MB

---

## 🎭 E2E Tests (Playwright)

### What We Test:
- ✅ Complete user flows
- ✅ Navigation between pages
- ✅ Filter interactions with real backend
- ✅ Error states
- ✅ Tab switching
- ✅ Data persistence

### Run E2E Tests:
```bash
# Make sure both servers are running:
# Terminal 1:
cd server && npm start

# Terminal 2:
npm run dev

# Terminal 3 (run tests):
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

### E2E Test File:
- `e2e/dashboard.spec.js` - End-to-end user flow tests (4 tests)

### E2E Tests:
1. **Complete Flow** - Tests full user journey:
   - Dashboard loads with data
   - All stat cards visible
   - All charts rendered
   - Date range filter changes data
   - Category filter changes data
   - Navigate to File Upload tab
   - Navigate back to Dashboard
   
2. **Filter Interaction** - Tests filter updates:
   - Initial state verification
   - Date range change updates UI
   - Category change updates UI
   - Footer reflects current filters
   
3. **Error Handling** - Tests error states:
   - Backend down scenario
   - Error message display
   - Retry button presence
   
4. **Navigation** - Tests tab switching:
   - Active tab highlighting
   - Content switches correctly
   - State management

---

## 📋 Test Details

### Dashboard Component Tests (7)

#### Test 1: Loading State
```javascript
it('should show loading state initially')
```
- Renders Dashboard component
- Checks for "Loading dashboard data" text
- Verifies spinner is visible

#### Test 2: Data Rendering
```javascript
it('should render dashboard with data after loading')
```
- Waits for data to load
- Verifies "Analytics Dashboard" title
- Checks stat cards display correct values
- Validates Total Revenue: $50,000
- Validates Total Users: 8,500

#### Test 3: Date Range Filter
```javascript
it('should update data when date range filter changes')
```
- Selects "30 days" from dropdown
- Verifies API call includes `range=30days`
- Checks data updates

#### Test 4: Category Filter
```javascript
it('should update data when category filter changes')
```
- Selects "sales" from dropdown
- Verifies API call includes `category=sales`
- Checks data updates

#### Test 5: Error Display
```javascript
it('should show error message when fetch fails')
```
- Mocks network error
- Verifies error message displays
- Checks "Error Loading Dashboard" text

#### Test 6: Retry Button
```javascript
it('should retry fetching data when retry button is clicked')
```
- Triggers initial error
- Clicks "Try Again" button
- Verifies successful data load

#### Test 7: Chart Titles
```javascript
it('should render all chart titles')
```
- Checks "Revenue Trend" title
- Checks "Category Performance" title
- Checks "Traffic Sources" title
- Checks "User Growth" title

### FileUpload Component Tests (6)

#### Test 1: Component Render
```javascript
it('should render file upload component')
```
- Verifies component displays
- Checks for "File/Image Upload" title
- Checks for "Click to upload" text

#### Test 2: Invalid File Type
```javascript
it('should show error for invalid file type')
```
- Uploads .txt file
- Verifies error message: "Only JPEG, PNG, GIF, and WebP images are allowed"

#### Test 3: File Too Large
```javascript
it('should show error for file size exceeding limit')
```
- Creates 6MB file
- Verifies error: "File size must be less than 5MB"

#### Test 4: Valid File Preview
```javascript
it('should show preview for valid image file')
```
- Uploads valid 1MB JPEG
- Checks filename displays
- Verifies preview appears

#### Test 5: Disabled Button
```javascript
it('should disable upload button when no file is selected')
```
- Checks upload button is disabled initially

#### Test 6: Clear Button
```javascript
it('should clear file selection when clear button is clicked')
```
- Selects a file
- Clicks "Clear" button
- Verifies file is removed
- Checks initial state restored

### Backend API Tests (7)

#### Test 1: Server Info
```javascript
it('should return server information')
```
- GET /
- Status: 200
- Response contains server message and endpoints

#### Test 2: Dashboard Default
```javascript
it('should return dashboard data with default filters')
```
- GET /api/dashboard
- Status: 200
- Response has stats, revenueData, categoryData

#### Test 3: Dashboard Custom
```javascript
it('should return dashboard data with custom filters')
```
- GET /api/dashboard?range=30days&category=sales
- Verifies filters are applied
- Checks response includes filter values

#### Test 4: Upload Success
```javascript
it('should upload a valid image file successfully')
```
- POST /api/upload (with JPEG file)
- Status: 200
- Response has fileUrl and fileDetails

#### Test 5: Upload No File
```javascript
it('should return error when no file is provided')
```
- POST /api/upload (no file)
- Status: 400
- Error: "No file uploaded"

#### Test 6: Upload Invalid Type
```javascript
it('should reject invalid file types')
```
- POST /api/upload (with .txt file)
- Status: 500
- Verifies rejection

#### Test 7: Upload Too Large
```javascript
it('should reject files larger than 5MB')
```
- POST /api/upload (6MB file)
- Status: 500
- Verifies size limit enforcement

### E2E Tests (4)

#### Test 1: Complete User Flow
```javascript
test('Complete user flow: Navigate dashboard, change filters, switch to upload, and back')
```
- Dashboard loads
- All cards visible
- All charts rendered
- Change date range to 30 days
- Change category to sales
- Navigate to File Upload
- Navigate back to Dashboard

#### Test 2: Filter Interaction
```javascript
test('Dashboard filter interaction updates charts')
```
- Verify initial date range is 7 days
- Change to 90 days
- Footer shows "Last 90 Days"
- Change category to marketing
- Footer shows "Category: marketing"

#### Test 3: Error Handling
```javascript
test('Error handling: Dashboard shows error state when backend is down')
```
- Tests both scenarios (backend up/down)
- Verifies error message or success
- Checks retry button if error

#### Test 4: Navigation
```javascript
test('Navigation between tabs works correctly')
```
- Dashboard tab active initially
- Click File Upload tab
- File Upload tab becomes active
- Dashboard tab inactive
- Click Dashboard tab
- Dashboard tab active again

---

## 🎯 Test Commands Reference

### Frontend (Vitest)
```bash
npm test                    # Run tests in watch mode
npm test -- --run           # Run once
npm run test:ui             # Run with UI
npm run test:coverage       # Run with coverage report
```

### Backend (Jest)
```bash
cd server
npm test                    # Run all backend tests
```

### E2E (Playwright)
```bash
npm run test:e2e            # Run E2E tests
npm run test:e2e:ui         # Run with Playwright UI
npx playwright show-report  # View HTML report
```

### All Tests
```bash
npm run test:all            # Run frontend + E2E tests
```

---

## 📊 Expected Test Results

### Frontend Tests
```
✓ src/tests/Dashboard.test.jsx (7)
  ✓ Dashboard Component (7)
    ✓ should show loading state initially
    ✓ should render dashboard with data after loading
    ✓ should update data when date range filter changes
    ✓ should update data when category filter changes
    ✓ should show error message when fetch fails
    ✓ should retry fetching data when retry button is clicked
    ✓ should render all chart titles

✓ src/tests/FileUpload.test.jsx (6)
  ✓ FileUpload Component (6)
    ✓ should render file upload component
    ✓ should show error for invalid file type
    ✓ should show error for file size exceeding limit
    ✓ should show preview for valid image file
    ✓ should disable upload button when no file is selected
    ✓ should clear file selection when clear button is clicked

Test Files  2 passed (2)
Tests  13 passed (13)
```

### Backend Tests
```
 PASS  server.test.js
  Backend API Tests
    GET /
      ✓ should return server information
    GET /api/dashboard
      ✓ should return dashboard data with default filters
      ✓ should return dashboard data with custom filters
    POST /api/upload
      ✓ should upload a valid image file successfully
      ✓ should return error when no file is provided
      ✓ should reject invalid file types
      ✓ should reject files larger than 5MB

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
```

### E2E Tests
```
Running 4 tests using 1 worker

  ✓ dashboard.spec.js:5:3 › Complete user flow (8s)
  ✓ dashboard.spec.js:58:3 › Dashboard filter interaction updates charts (5s)
  ✓ dashboard.spec.js:80:3 › Error handling (3s)
  ✓ dashboard.spec.js:98:3 › Navigation between tabs works correctly (4s)

  4 passed (20s)
```

---

## 🎥 Video Recording Checklist

When recording your test demonstration video:

1. **Setup** (5 sec)
   - Show terminal ready
   - Mention testing stack (Vitest, Jest, Playwright)

2. **Frontend Tests** (30 sec)
   - Run `npm test -- --run`
   - Show 13 tests passing
   - Highlight Dashboard tests (7)
   - Highlight FileUpload tests (6)

3. **Backend Tests** (30 sec)
   - cd to server folder
   - Run `npm test`
   - Show 7 tests passing
   - Mention API endpoint coverage

4. **E2E Tests** (45 sec)
   - Make sure servers are running
   - Run `npm run test:e2e`
   - Show 4 tests passing
   - Mention full user flow testing

5. **Test Summary** (10 sec)
   - 24 total tests
   - 100% passing
   - Frontend, Backend, E2E coverage

**Total: ~2 minutes**

---

## 📱 LinkedIn Post Template

```
🧪 Week 5 Part 1 Complete! Testing Across the Stack ✅

Just implemented comprehensive testing for my full-stack app!

✨ Test Coverage:
✅ 13 Frontend tests (Vitest + React Testing Library)
✅ 7 Backend tests (Jest + Supertest)
✅ 4 E2E tests (Playwright)
✅ 24 Total tests - 100% passing!

🛠️ Testing Stack:
• Frontend: Vitest + React Testing Library
• Backend: Jest + Supertest
• E2E: Playwright
• Coverage: Components, APIs, User Flows

📚 What I Tested:
• Component rendering & interactions
• Form validation & error handling
• API endpoints (happy & error paths)
• File upload functionality
• User flows & navigation
• Filter interactions
• Loading & error states

💡 Key Learnings:
• Writing effective unit tests
• API testing strategies
• E2E test automation
• Test-driven development practices
• Mocking & stubbing techniques
• Coverage optimization

All tests passing! Check out the video 👇

#Testing #WebDevelopment #QA #Automation #ReactJS #NodeJS #Playwright
#Neuron5Solutions #Internship #TestDrivenDevelopment #100DaysOfCode

🔗 GitHub: https://github.com/Fizakhan10/Testing-Across-the-Stack
```

---

## ✅ Testing Best Practices Followed

1. **Isolated Tests** - Each test is independent
2. **Descriptive Names** - Test names explain what they test
3. **Arrange-Act-Assert** - Clear test structure
4. **Mock External Dependencies** - API calls are mocked
5. **Happy & Error Paths** - Both scenarios covered
6. **Fast Execution** - Tests run quickly
7. **Readable Assertions** - Clear expectations
8. **Setup/Teardown** - Proper cleanup

---

## 🎓 What You Learned

- Writing unit tests with Vitest
- Component testing with React Testing Library
- API testing with Jest and Supertest
- E2E testing with Playwright
- Test coverage strategies
- Mocking and stubbing
- Test automation
- CI/CD test integration preparation

---

**Repository**: https://github.com/Fizakhan10/Testing-Across-the-Stack  
**Total Tests**: 24  
**Status**: All Passing ✅
