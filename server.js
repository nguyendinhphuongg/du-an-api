const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files từ thư mục public
app.use(express.static(path.join(__dirname, 'public')));

// Kết nối MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/duanapi')
.then(() => console.log('✅ Kết nối MongoDB thành công!'))
.catch(err => console.error('❌ Lỗi kết nối MongoDB:', err));

// API Routes
app.use('/api/auth', require('./routes/auth'));

// Route test API
app.get('/api', (req, res) => {
  res.json({ message: '🚀 API đang chạy!' });
});

// Route mặc định - serve file HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🎉 Server đang chạy trên port ${PORT}`);
  console.log(`📱 Giao diện: http://localhost:${PORT}`);
  console.log(`🔧 API Test: http://localhost:${PORT}/api`);
});