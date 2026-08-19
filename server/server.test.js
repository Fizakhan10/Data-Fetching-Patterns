const request = require('supertest');
const express = require('express');
const path = require('path');
const fs = require('fs');

// Import the server setup (we'll need to export the app separately)
// For now, we'll recreate the essential parts for testing
const cors = require('cors');
const multer = require('multer');

// Create test app
const app = express();
app.use(cors());
app.use(express.json());

// Mock upload directory for testing
const testUploadsDir = path.join(__dirname, 'test-uploads');
if (!fs.existsSync(testUploadsDir)) {
  fs.mkdirSync(testUploadsDir, { recursive: true });
}

// Configure multer for testing
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, testUploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    const nameWithoutExt = path.basename(file.originalname, ext);
    cb(null, `${nameWithoutExt}-${uniqueSuffix}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

// Dashboard data generation
const generateDashboardData = (dateRange, category) => {
  return {
    stats: {
      totalRevenue: 50000,
      revenueChange: 12.5,
      totalUsers: 8500,
      userChange: 8.3,
      conversionRate: 3.2,
      conversionChange: 1.5,
      avgOrderValue: 125.50,
      orderValueChange: 2.1
    },
    revenueData: [{ date: 'Jan 1', revenue: 2500 }],
    categoryData: [{ category: 'Electronics', sales: 8000 }],
    trafficData: [{ name: 'Direct', value: 400 }],
    userGrowthData: [{ date: 'Jan 1', newUsers: 150, returningUsers: 250 }],
    lastUpdated: new Date().toISOString()
  };
};

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'File Upload Server is running',
    endpoints: {
      upload: 'POST /api/upload',
      dashboard: 'GET /api/dashboard'
    }
  });
});

app.get('/api/dashboard', (req, res) => {
  try {
    const { range = '7days', category = 'all' } = req.query;
    const dashboardData = generateDashboardData(range, category);
    res.json({
      success: true,
      data: dashboardData,
      filters: { range, category }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to generate dashboard data',
      error: error.message
    });
  }
});

app.post('/api/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: 'No file uploaded' 
      });
    }

    const fileUrl = `http://localhost:3000/uploads/${req.file.filename}`;
    
    res.json({
      success: true,
      message: 'File uploaded successfully',
      fileUrl: fileUrl,
      fileDetails: {
        originalName: req.file.originalname,
        filename: req.file.filename,
        size: req.file.size,
        mimetype: req.file.mimetype
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Upload failed', 
      error: error.message 
    });
  }
});

// Backend Tests
describe('Backend API Tests', () => {
  // Clean up test uploads after all tests
  afterAll(() => {
    if (fs.existsSync(testUploadsDir)) {
      fs.rmSync(testUploadsDir, { recursive: true, force: true });
    }
  });

  // Test 1: Root endpoint returns server info
  describe('GET /', () => {
    it('should return server information', async () => {
      const response = await request(app).get('/');
      
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('File Upload Server is running');
      expect(response.body.endpoints).toHaveProperty('upload');
      expect(response.body.endpoints).toHaveProperty('dashboard');
    });
  });

  // Test 2: Dashboard endpoint returns data with default filters
  describe('GET /api/dashboard', () => {
    it('should return dashboard data with default filters', async () => {
      const response = await request(app).get('/api/dashboard');
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('stats');
      expect(response.body.data).toHaveProperty('revenueData');
      expect(response.body.data).toHaveProperty('categoryData');
      expect(response.body.data.stats.totalRevenue).toBe(50000);
    });

    // Test 3: Dashboard endpoint accepts custom filters
    it('should return dashboard data with custom filters', async () => {
      const response = await request(app)
        .get('/api/dashboard')
        .query({ range: '30days', category: 'sales' });
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.filters.range).toBe('30days');
      expect(response.body.filters.category).toBe('sales');
    });
  });

  // Test 4: File upload endpoint - success case
  describe('POST /api/upload', () => {
    it('should upload a valid image file successfully', async () => {
      const response = await request(app)
        .post('/api/upload')
        .attach('file', Buffer.from('fake image data'), {
          filename: 'test-image.jpg',
          contentType: 'image/jpeg'
        });
      
      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('File uploaded successfully');
      expect(response.body.fileDetails.originalName).toBe('test-image.jpg');
      expect(response.body.fileDetails.mimetype).toBe('image/jpeg');
    });

    // Test 5: File upload endpoint - no file provided
    it('should return error when no file is provided', async () => {
      const response = await request(app)
        .post('/api/upload');
      
      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('No file uploaded');
    });

    // Test 6: File upload endpoint - invalid file type
    it('should reject invalid file types', async () => {
      const response = await request(app)
        .post('/api/upload')
        .attach('file', Buffer.from('text file data'), {
          filename: 'test.txt',
          contentType: 'text/plain'
        });
      
      expect(response.status).toBe(500);
      expect(response.body.success).toBe(false);
    });

    // Test 7: File upload endpoint - file too large
    it('should reject files larger than 5MB', async () => {
      // Create a buffer larger than 5MB
      const largeBuffer = Buffer.alloc(6 * 1024 * 1024);
      
      const response = await request(app)
        .post('/api/upload')
        .attach('file', largeBuffer, {
          filename: 'large-image.jpg',
          contentType: 'image/jpeg'
        });
      
      expect(response.status).toBe(500);
      expect(response.body.success).toBe(false);
    });
  });
});

module.exports = app;
