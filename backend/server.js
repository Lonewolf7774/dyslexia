const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); // Force Node to use Google DNS for SRV queries

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const preferencesRouter = require('./routes/preferences');
const authRouter = require('./routes/auth'); // <--- ADD THIS
const classroomRouter = require('./routes/classroom');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/preferences', preferencesRouter);
app.use('/api/auth', authRouter); // <--- ADD THIS
app.use('/api/classroom', classroomRouter);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('🔌 Connected securely to MongoDB Atlas Cluster!');
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error('❌ Atlas connection error:', err));