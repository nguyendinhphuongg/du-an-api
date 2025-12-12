// server.js
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Database giả (in-memory)
let products = [
  { id: 1, name: 'Laptop', price: 15000000, stock: 10 },
  { id: 2, name: 'Phone', price: 8000000, stock: 25 },
  { id: 3, name: 'Tablet', price: 6000000, stock: 15 }
];

// GET - Lấy tất cả sản phẩm
app.get('/api/products', (req, res) => {
  res.json({
    success: true,
    data: products
  });
});

// GET - Lấy sản phẩm theo ID
app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({
      success: false,
      message: 'Không tìm thấy sản phẩm'
    });
  }
  
  res.json({
    success: true,
    data: product
  });
});

// POST - Thêm sản phẩm mới
app.post('/api/products', (req, res) => {
  const { name, price, stock } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({
      success: false,
      message: 'Thiếu thông tin sản phẩm'
    });
  }
  
  const newProduct = {
    id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
    name,
    price,
    stock: stock || 0
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    success: true,
    data: newProduct
  });
});

// PUT - Cập nhật sản phẩm
app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Không tìm thấy sản phẩm'
    });
  }
  
  const { name, price, stock } = req.body;
  products[index] = {
    ...products[index],
    name: name || products[index].name,
    price: price || products[index].price,
    stock: stock !== undefined ? stock : products[index].stock
  };
  
  res.json({
    success: true,
    data: products[index]
  });
});

// DELETE - Xóa sản phẩm
app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Không tìm thấy sản phẩm'
    });
  }
  
  products.splice(index, 1);
  
  res.json({
    success: true,
    message: 'Đã xóa sản phẩm thành công'
  });
});

// Route mặc định
app.get('/', (req, res) => {
  res.json({
    message: 'API đang hoạt động',
    endpoints: {
      'GET /api/products': 'Lấy tất cả sản phẩm',
      'GET /api/products/:id': 'Lấy sản phẩm theo ID',
      'POST /api/products': 'Thêm sản phẩm mới',
      'PUT /api/products/:id': 'Cập nhật sản phẩm',
      'DELETE /api/products/:id': 'Xóa sản phẩm'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});