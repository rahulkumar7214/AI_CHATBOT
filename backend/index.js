import express from "express";
import dotenv from "dotenv";
import connectDb from "./database/db.js";
import cors from "cors";

dotenv.config();  // this is used to load the environment variables from the .env file

const app = express();

// using middleware
app.use(cors());
app.use(express.json());


//importing routes
import userRoutes from "./routes/userRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";


//using routes
app.use("/api/user", userRoutes);   // this is used to use the routes in the app
app.use("/api/chat", chatRoutes);

app.listen(process.env.PORT, () => {
    console.log(`server is working on port ${process.env.PORT}`);
    connectDb();
});

