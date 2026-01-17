require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// MongoDB connection - optional for now
const MONGODB_URI = process.env.MONGODB_URI;

// In-memory storage for development
let cars = [];
let videos = [];
let carIdCounter = 1;
let videoIdCounter = 1;

if (MONGODB_URI) {
  mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));
} else {
  console.log('MongoDB not configured - running with in-memory storage');
}

// Car Schema
const carSchema = new mongoose.Schema({
  type: { type: String, required: true },
  color: { type: String, required: true },
  price: { type: String, required: true },
  image: { type: String, required: true },
}, { timestamps: true });

const Car = mongoose.model('Car', carSchema);

// Video Schema
const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  video: { type: String, required: true },
}, { timestamps: true });

const Video = mongoose.model('Video', videoSchema);

// Routes
// GET all cars
app.get('/api/cars', async (req, res) => {
  try {
    if (MONGODB_URI) {
      const cars = await Car.find();
      res.json(cars);
    } else {
      res.json(cars);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new car
app.post('/api/cars', upload.single('image'), async (req, res) => {
  const imagePath = req.file ? `/uploads/${req.file.filename}` : '';

  const carData = {
    type: req.body.type,
    color: req.body.color,
    price: req.body.price,
    image: imagePath,
  };

  try {
    if (MONGODB_URI) {
      const car = new Car(carData);
      const newCar = await car.save();
      res.status(201).json(newCar);
    } else {
      const newCar = {
        _id: carIdCounter++,
        ...carData,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      cars.push(newCar);
      res.status(201).json(newCar);
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update car by ID
app.put('/api/cars/:id', upload.single('image'), async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }

    const imagePath = req.file ? `/uploads/${req.file.filename}` : car.image;

    car.type = req.body.type || car.type;
    car.color = req.body.color || car.color;
    car.price = req.body.price || car.price;
    car.image = imagePath;

    const updatedCar = await car.save();
    res.json(updatedCar);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE car by ID
app.delete('/api/cars/:id', async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Car not found' });
    }
    res.json({ message: 'Car deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Video Routes
// GET all videos
app.get('/api/videos', async (req, res) => {
  try {
    if (MONGODB_URI) {
      const videos = await Video.find();
      res.json(videos);
    } else {
      res.json(videos);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new video
app.post('/api/videos', upload.single('video'), async (req, res) => {
  const videoPath = req.file ? `/uploads/${req.file.filename}` : '';

  const videoData = {
    title: req.body.title,
    video: videoPath,
  };

  try {
    if (MONGODB_URI) {
      const video = new Video(videoData);
      const newVideo = await video.save();
      res.status(201).json(newVideo);
    } else {
      const newVideo = {
        _id: videoIdCounter++,
        ...videoData,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      videos.push(newVideo);
      res.status(201).json(newVideo);
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update video by ID
app.put('/api/videos/:id', upload.single('video'), async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    const videoPath = req.file ? `/uploads/${req.file.filename}` : video.video;

    video.title = req.body.title || video.title;
    video.video = videoPath;

    const updatedVideo = await video.save();
    res.json(updatedVideo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE video by ID
app.delete('/api/videos/:id', async (req, res) => {
  try {
    const video = await Video.findByIdAndDelete(req.params.id);
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }
    res.json({ message: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Keep-alive endpoint for preventing sleep
app.get('/keep-alive', (req, res) => {
  res.status(200).send('Backend is awake!');
});
