import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import { fileURLToPath } from "url";
import path from "path";
import dotenv from "dotenv";
import mongoose from 'mongoose';
import chatRoutes from './routes/chat.js'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express()
const PORT = process.env.PORT || 8080

app.use(express.json())
app.use(cors({
  origin: process.env.CLIENT_URL || '*'
}))

mongoose.connect(process.env.MONGO_URI)
.then(()=>{ console.log('DB Connected..') })
.catch((err)=>{ console.log(err) })

app.use('/api', chatRoutes)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
