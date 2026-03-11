const express = require('express')

require('dotenv').config();

const cors = require('cors');

const app = express();

const PORT = process.env.PORT || 5000;

const userRoutes = require('./routes/userRoutes');

const connectDB = require('./config/database');

//connect to database
connectDB()

//MIDDLEWARE
app.use(express.json())
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    optionsSuccessStatus: 200
}))




//routes
app.use('/api/users',userRoutes)

//test route
app.get('/api/health',(req,res)=>{
    res.json({message: "Server is running"})
})

//start server
app.listen(PORT,()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
})