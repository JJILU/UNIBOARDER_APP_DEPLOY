import express from "express"
import "dotenv/config"

// import routes
import authRoutes from "./routes/authRoutes.js"

// import configs
import { connectDB } from "./lib/db.js";


// create express app 
const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// routes
app.use("/api/auth", authRoutes);

// listen to requests
const PORT = process.env.PORT || 3000
console.log({PORT})


// connect to db then listen to requests
connectDB()
.then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });  
})
