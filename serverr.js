import express from "express";
import jwt from "jsonwebtoken";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";

const app = express();
app.get("/", (req, res) => {
  res.send("Server berjalan dengan baik!");
});
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/attend", attendanceRoutes);

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
