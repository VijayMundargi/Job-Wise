import express  from "express";
import dotenv from 'dotenv'
dotenv.config();
import routes from "./routes.js";
const app = express();
import cors from 'cors'


app.use(cors())
app.use(express.json({limit:"50mb"}));
app.use(express.urlencoded({limit: "50mb",extended:true}));




app.use("/api/utils",routes)

app.listen(process.env.PORT,()=>{
    console.log(`Utils service is running on http://localhost:${process.env.PORT}`);
    
})