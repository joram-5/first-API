const express = require('express');
require('dotenv').config();
const connectDB = require('./config/database');
const userRoutes = require('./routes/userroutes');

const app = express();

//connect to database
connectDB();

//middleware
app.use(express.json());

//routes
app.use('/api/users', userRoutes);

//start server
const PORT = process.env.PORT || 3600;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});