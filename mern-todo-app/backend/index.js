const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const taskRoutes = require('./routes/task');

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB (reads from env var MONGO_CONN)
connectDB();

// Routes
app.use('/task', taskRoutes);

app.get('/', (req, res) => res.send('🚀 MERN Todo Backend is running'));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`✅ Server started on port ${port}`));
