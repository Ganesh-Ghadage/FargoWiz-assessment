import app from "./app.js";
import dotenv from "dotenv"

import s3Router from "../routes/s3.routes.js";

dotenv.config();

const PORT = process.env.PORT || 8000;

app.get("/health", (req, res) => {
  res.send("Server is up and running fine")
})


app.use("/api/v1/s3", s3Router)

app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`)
})