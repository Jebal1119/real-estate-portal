// Load environment variables
require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
// serve static files from the UI folder, regardless of current working directory
app.use(express.static(path.join(__dirname, 'real-estate-portal', 'public')));

// MongoDB Connection
const uri = process.env.MONGODB_URI;

// Validate URI early to avoid MongoClient(undefined) error
if (!uri) {
  console.error('❌ MONGODB_URI is not set. Ensure c:\\Users\\Jebel\\Documents\\webtech lab\\exp_8\\.env contains MONGODB_URI');
  process.exit(1);
}

const client = new MongoClient(uri);

let db;
let propertiesCollection;

// Connect to MongoDB
async function connectDB() {
  try {
    await client.connect();
    console.log('✅ Connected to MongoDB Atlas');
    
    db = client.db('realestateDB');
    propertiesCollection = db.collection('properties');
    
    console.log('📊 Database: realestateDB');
    console.log('📁 Collection: properties');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
}

// API Routes

// 1. GET all properties
app.get('/api/properties', async (req, res) => {
  try {
    const properties = await propertiesCollection.find({}).toArray();
    res.json({
      success: true,
      count: properties.length,
      data: properties
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch properties',
      message: error.message
    });
  }
});

// 2. GET single property by ID
app.get('/api/properties/:id', async (req, res) => {
  try {
    const property = await propertiesCollection.findOne({
      _id: new ObjectId(req.params.id)
    });
    
    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Property not found'
      });
    }
    
    res.json({
      success: true,
      data: property
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch property',
      message: error.message
    });
  }
});

// 3. POST - Create new property
app.post('/api/properties', async (req, res) => {
  try {
    const { title, location, price, bedrooms, bathrooms, area, type, description } = req.body;
    
    // Validation
    if (!title || !location || !price) {
      return res.status(400).json({
        success: false,
        error: 'Title, location, and price are required'
      });
    }
    
    const newProperty = {
      title,
      location,
      price: parseFloat(price),
      bedrooms: parseInt(bedrooms) || 0,
      bathrooms: parseInt(bathrooms) || 0,
      area: parseFloat(area) || 0,
      type: type || 'residential',
      description: description || '',
      createdAt: new Date(),
      status: 'available'
    };
    
    const result = await propertiesCollection.insertOne(newProperty);
    
    res.status(201).json({
      success: true,
      message: 'Property created successfully',
      data: {
        _id: result.insertedId,
        ...newProperty
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to create property',
      message: error.message
    });
  }
});

// 4. PUT - Update property
app.put('/api/properties/:id', async (req, res) => {
  try {
    const { title, location, price, bedrooms, bathrooms, area, type, description, status } = req.body;
    
    const updateData = {
      ...(title && { title }),
      ...(location && { location }),
      ...(price && { price: parseFloat(price) }),
      ...(bedrooms && { bedrooms: parseInt(bedrooms) }),
      ...(bathrooms && { bathrooms: parseInt(bathrooms) }),
      ...(area && { area: parseFloat(area) }),
      ...(type && { type }),
      ...(description !== undefined && { description }),
      ...(status && { status }),
      updatedAt: new Date()
    };
    
    const result = await propertiesCollection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: updateData }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({
        success: false,
        error: 'Property not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Property updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to update property',
      message: error.message
    });
  }
});

// 5. DELETE - Delete property
app.delete('/api/properties/:id', async (req, res) => {
  try {
    const result = await propertiesCollection.deleteOne({
      _id: new ObjectId(req.params.id)
    });
    
    if (result.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        error: 'Property not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Property deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to delete property',
      message: error.message
    });
  }
});

// Serve index.html explicitly at root (so node ../server.js or npm start from subfolders works)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'real-estate-portal', 'public', 'index.html'));
});

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await client.close();
  console.log('\n👋 MongoDB connection closed');
  process.exit(0);
});