import { s3client } from "../utils/s3.js";
import {PutObjectCommand} from "@aws-sdk/client-s3"

export const s3ImageUploadContoller = async (req, res) => {
  try {
    const image = req.file;

    if(!image){
      return res.status(400).json({error: "No file found"});
    }

    await s3client.send(new PutObjectCommand({
      Bucket: process.env.AWS_BUCKET_NAME,
      Key: image.originalname,
      Body: image.buffer,
      ContentType: image.mimetype
    }))

    res.status(200).json({message: "Image uploaded successful"})

  } catch (error) {
    res.status(500).json({error: "Image uploaded failed"})
  }
}