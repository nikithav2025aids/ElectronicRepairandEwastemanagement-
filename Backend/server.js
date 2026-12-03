const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()

const userRoutes = require("./routes/userRoutes")
const authRoutes = require("./routes/authRoutes")
const errormiddleware = require("./middleware/errorhandlingmiddleware")

const app = express()
connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/user",userRoutes)
app.use("/api/user",authRoutes)

app.get("/api/get",(req,res) => {
    res.status(200).json({
        success: true,
        message: "ok success"
    })
})

app.use(errormiddleware)

app.listen(5000,()=> {
    console.log("server is running on port 5000")
})