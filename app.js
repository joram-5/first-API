const express = require('express');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userroutes');
const app = express();
require('dotenv').config();

//connect to database
 await connectDB();
const { createUser, loginUser } = require('../controller/userservices');        

//middleware

app.use('/api/users', userRoutes);

//start server
const PORT = process.env.PORT || 3000;
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});