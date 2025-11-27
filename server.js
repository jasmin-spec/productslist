const express = require('express');
const fs = require('fs'); // To read/write JSON file
const app = express();
app.use(express.json()); // For parsing JSON in POST requests

const PORT = 5000;

// Utility function to read products.json
const readProducts = () => {
  const data = fs.readFileSync('products.json', 'utf-8');
  return JSON.parse(data);
};

// Utility function to write to products.json
const writeProducts = (data) => {
  fs.writeFileSync('products.json', JSON.stringify(data, null, 2));
};

// ---------------- GET: Get all products ----------------
app.get('/getProducts', (req, res) => {
  const products = readProducts();
  res.json(products);
});

// ---------------- POST: Add new product ----------------
app.post('/addProduct', (req, res) => {
  const newProduct = req.body; // Expect { productId, productName, description, Stock }
  const products = readProducts();
  products.push(newProduct);
  writeProducts(products);
  res.json({ message: 'Product added successfully', products });
});

// ---------------- DELETE: Delete 3rd product (productId:3) ----------------
app.delete('/deleteProduct/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  let products = readProducts();
  const exists = products.find(p => p.productId === productId);

  if (!exists) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products = products.filter(p => p.productId !== productId);
  writeProducts(products);
  res.json({ message: 'Product deleted successfully', products });
});

// ---------------- PUT: Update 1st product description (productId:1) ----------------
app.put('/updateProduct/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const newDescription = req.body.description;
  const products = readProducts();
  const product = products.find(p => p.productId === productId);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  product.description = newDescription;
  writeProducts(products);
  res.json({ message: 'Product updated successfully', product });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
