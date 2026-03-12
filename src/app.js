require("dotenv").config()
const express = require("express")
const app = express()
const mongoose = require("mongoose")
const cors = require("cors")
const cp = require("cookie-parser")

const { productRouter } = require("./Routes/Product")
const { userRouter } = require("./Routes/User")
const { buyerRuter } = require("./Routes/Buyer")

app.use(cors({
    origin: true,
    methods: ["GET", "PUT", "PATCH", "DELETE", "POST"],
    credentials: true
}))

app.use(cp())
app.use(express.json())

app.use("/api", userRouter)
app.use("/api", buyerRuter)
app.use("/api", productRouter)

mongoose.connect(process.env.MONGODB_URL)
.then(() => {
    console.log("DB Connected Successfully")

    app.listen(process.env.PORT, () => {
        console.log("Server Running on:", process.env.PORT)
    })
})
.catch((err) => {
    console.log("DB Connection Failed:", err.message)
})