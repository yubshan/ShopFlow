import {S3Client } from '@aws-sdk/client-s3';
import{FILEBASE_KEY, FILEBASE_SECRET} from './server.config.js'
export const s3 = new S3Client({
    endpoint: 'https://s3.filebase.io',
    region: 'auto', 
    credentials:{
        accessKeyId: FILEBASE_KEY,
        secretAccessKey: FILEBASE_SECRET
    },
});

