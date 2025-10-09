const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./Configs/MongoDB')
const app = express()
const AuthRoutes = require('./Routes/AuthRoutes')
const uploadRoutes = require('./Routes/UploadRoute')
const adminRoute = require('./Routes/AdminRoute')
dotenv.config()
app.use(express.json())
app.use(cors({
    origin: ['http://localhost:5173', 'https://netflix-frontend-jade.vercel.app','https://netflix-backend-3-u4wj.onrender.com', 'http://localhost:4000', 'https://netflix-admin-theta.vercel.app/'], 
    credentials: true,
     methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ["Content-Type", "Authorization"]
}))
connectDB();

const PORT = process.env.PORT || 4000
app.use('/api/auth', AuthRoutes)
app.use('/api/upload', uploadRoutes)
app.use('/api/admin', adminRoute)
app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);

})