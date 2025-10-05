import express from "express"
import cors from "cors"
import router from "./app/config/routes"
import globalErrorHandler from "./app/config/middleWear/globalErrorHandler"
import notFound from "./app/config/middleWear/notFound"
import cookieParser from "cookie-parser"


const app = express()

// Middlewares
app.use(cors())
app.use(express.json())
app.use(cookieParser())
app.use("/api/v1", router )

app.get("/", (req, res) => {
    res.send("hello legalmate.!!!")
})

app.use(notFound)
app.use(globalErrorHandler)

export default app