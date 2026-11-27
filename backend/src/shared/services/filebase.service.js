const { PutObjectCommand, ListObjectsV2$, ListObjectsV2Command, GetObjectCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3");
const logger = require("../utils/logger.utils");
const { FILEBASE_BUCKET } = require("../../config/server.config");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const { s3 } = require("../../config/filebase.config");
const path = require("node:path");
const { genRandomUUID } = require("../utils/crypto.utils");

class S3StorageService{
    constructor(s3Client){
        this.service = s3Client;
    }

    async uploadFile(file){
        try {
            const extension = path.extname(file.originalname);
            const key = `products/${genRandomUUID()}${extension}`;
            const command = new PutObjectCommand({
                Bucket: FILEBASE_BUCKET, 
                Key: key,
                Body: file.buffer,
                ContentType: file.mimetype
            });
            await this.service.send(command);
            return key;
        } catch (error) {
            logger.error({
                summary:'FAILED, File upload.', 
                message:error.message, 
                module:'S3StorageService: uploadFile'
            });
            throw error;
        } 
    }

    async listFile(prefix = "",continuationToken = undefined){
        try {
            const command = new ListObjectsV2Command({
                Bucket: FILEBASE_BUCKET, 
                Prefix: prefix,
                MaxKeys:100,
                ContinuationToken: continuationToken
            });
            const response = await this.service.send(command);

            return{
                objects: response.Contents ?? [], 
                isTruncated: response.IsTruncated ?? false,
                nextToken: response.NextContinuationToken ?? null,
            }
        } catch (error) {
            logger.error({
                summary:'FAILED, Feching list of files.', 
                message:error.message, 
                module:'S3StorageService: listFile'
            });
            throw error;
        }
    }

    async generateDownloadUrl(key){
        try {
            const command = new GetObjectCommand({
                Bucket: FILEBASE_BUCKET,
                Key: key,
            });
            return await getSignedUrl(
                this.service, 
                command,
                {
                    expiresIn: 3600
                }
            );   
        } catch (error) {
            logger.error({
                summary:'FAILED, Download Url Generation.', 
                message:error.message, 
                module:'S3StorageService: generateDownloadUrl'
            });
            throw error;
        }
    }

    async deleteFile(key){
        try {
            const command = new DeleteObjectCommand({
                Bucket: FILEBASE_BUCKET,
                Key: key,
            });
            await this.service.send(command);
        } catch (error) {
            logger.error({
                summary:'FAILED, File deletion.', 
                message:error.message, 
                module:'S3StorageService: deleteFile'
            });
            throw error;
        }
    }
}


module.exports = new S3StorageService(s3);