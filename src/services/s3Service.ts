import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'

// Configure the S3 client
const s3Client = new S3Client({
  region: import.meta.env.VITE_AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: import.meta.env.VITE_AWS_ACCESS_KEY_ID || '',
    secretAccessKey: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '',
  },
})

// Function to upload a file to S3
export const uploadFileToS3 = async (file: File, bucketName: string = import.meta.env.VITE_AWS_S3_BUCKET_NAME, key: string): Promise<string> => {
  try {
    const uploadParams = {
      Bucket: bucketName,
      Key: key,
      Body: file,
      ContentType: file.type,
    }

    const command = new PutObjectCommand(uploadParams)
    await s3Client.send(command)
    
    // Return the public URL of the uploaded file
    return `https://${bucketName}.s3.${import.meta.env.VITE_AWS_REGION || 'us-east-1'}.amazonaws.com/${key}`
  } catch (error) {
    console.error('Error uploading file to S3:', error)
    throw error
  }
}

// Function to get a signed URL for a private file
export const getSignedUrlForFile = async (bucketName: string, key: string): Promise<string> => {
  try {
    const command = new GetObjectCommand({
      Bucket: bucketName,
      Key: key,
    })
    
    const signedUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 }) // URL expires in 1 hour
    return signedUrl
  } catch (error) {
    console.error('Error getting signed URL:', error)
    throw error
  }
}

export default {
  uploadFileToS3,
  getSignedUrlForFile,
}