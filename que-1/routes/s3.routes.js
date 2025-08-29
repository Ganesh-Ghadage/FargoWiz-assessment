import { Router } from "express";
import { upload } from "../utils/storage.js";
import { s3ImageUploadContoller } from "../controllers/s3.controller.js";

const s3Router = Router()

s3Router.post('/upload-image', upload.single("image"), s3ImageUploadContoller)

export default s3Router