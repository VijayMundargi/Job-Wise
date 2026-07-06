import axios from "axios";
import getBuffer from "../utils/buffer.js";
import { sql } from "../utils/db.js";
import ErrorHandler from "../utils/errorHandler.js";
import { TryCatch } from "../utils/TryCatch.js";
import bcrypt from 'bcrypt'

export const registerUser = TryCatch(async(req,res,next)=> {

    console.log("Body:", req.body);
    console.log("File:", req.file);

    const {name,email,password, phoneNumber,role,bio} = req.body;
    if(!name || !email || !password || !phoneNumber || !role){
        throw new ErrorHandler(400,"Please fill all details")
    }

    const existingUser = await sql`SELECT user_id FROM users WHERE email = ${email}`;
    if(existingUser.length > 0){
        throw new ErrorHandler(409,"User with this email already exists")
    }

    const hashPassword = await bcrypt.hash(password, 10)

    let registerdUser;

    if(role === "recruiter"){
        const [user] = await sql`INSERT INTO users (name,email,password,phone_number,role) VALUES (${name}, ${email},${hashPassword},${phoneNumber},${role}) RETURNING user_id, name, email, phone_number, role, created_at`;
        registerdUser = user;
    } else if(role === "jobseeker"){
        const file = req.file;
        if(!file){
            throw new ErrorHandler(400,"Resume is required for job seekers");
        }

        const fileBuffer = getBuffer(file)
        if(!fileBuffer || !fileBuffer.content){
            throw new ErrorHandler(500, "Falied to generate buffer")
        }
        console.log(process.env.UPLOAD_SERVICE);
        const { data } = await axios.post(`${process.env.UPLOAD_SERVICE}/api/utils/uploads`, {buffer: fileBuffer.content})
        const [user] = await sql`INSERT INTO users (name,email,password,phone_number,role,bio,resume,resume_public_id) VALUES (${name}, ${email},${hashPassword},${phoneNumber},${role},${bio},${data.url}, ${data.public_id}) RETURNING user_id, name, email, phone_number, role, bio,resume,created_at`;
        registerdUser = user
        
    }

  res.json({
    message: "User registered",
    user: registerdUser
});
})