import express  from 'express'
import authRoutes from './routes/auth.js'
const app = express();

//Middlewares
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use((req, res, next) => {
    console.log("Content-Type:", req.headers["content-type"]);
    next();
});

app.use("/api/auth",authRoutes)



export default app;