const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { Upload } = require('@aws-sdk/lib-storage');
const { v1: uuidv1 } = require('uuid');
const path = require('path');

// AWS S3 Configuration
const awsConfig = {
    region: "ap-south-1",
    bucket: "webhibes3bucket1",
    accessKeyId: "AKIAYLZZKDJTPNK7JUSN",
    secretAccessKey: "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"
};

// Initialize S3 Client (AWS SDK v3)
const s3Client = new S3Client({
    region: awsConfig.region,
    credentials: {
        accessKeyId: awsConfig.accessKeyId,
        secretAccessKey: awsConfig.secretAccessKey
    }
});

// Supported file formats
const SUPPORTED_FORMATS = {
    images: ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp', '.svg', '.ico', '.tiff', '.tif'],
    videos: ['.mp4', '.avi', '.mov', '.wmv', '.flv', '.mkv', '.webm', '.m4v', '.3gp', '.mpeg', '.mpg']
};

// Function to validate file type
function isValidFile(filename) {
    const ext = path.extname(filename).toLowerCase();
    const allFormats = [...SUPPORTED_FORMATS.images, ...SUPPORTED_FORMATS.videos];
    return allFormats.includes(ext);
}

// Function to get file type
function getFileType(filename) {
    const ext = path.extname(filename).toLowerCase();
    if (SUPPORTED_FORMATS.images.includes(ext)) return 'image';
    if (SUPPORTED_FORMATS.videos.includes(ext)) return 'video';
    return 'unknown';
}

async function doUpload(req, folder = null) {
    try {
        console.log('Uploading file...', req.file?.originalname);

        if (!req.file) {
            return {
                status: false,
                message: 'No file provided'
            };
        }

        const originalName = req.file.originalname;
        const ext = path.extname(originalName).toLowerCase();

        // Validate file format
        if (!isValidFile(originalName)) {
            return {
                status: false,
                message: `Unsupported file format. Supported formats: ${[...SUPPORTED_FORMATS.images, ...SUPPORTED_FORMATS.videos].join(', ')}`
            };
        }

        const fileType = getFileType(originalName);
        const uni = uuidv1();
        
        // Construct the S3 key with folder structure
        let key;
        if (folder) {
            key = `${folder}/${uni}${ext}`;
        } else {
            key = `${uni}${ext}`;
        }

        console.log('S3 Key:', key);

        // Prepare upload parameters
        const uploadParams = {
            Bucket: awsConfig.bucket,
            Key: key,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        };

        // Upload to S3 using AWS SDK v3
        const command = new PutObjectCommand(uploadParams);
        const s3Response = await s3Client.send(command);

        console.log("S3 Upload Success:", s3Response);

        const fileUrl = `https://${awsConfig.bucket}.s3.${awsConfig.region}.amazonaws.com/${key}`;

        return {
            status: true,
            originalname: originalName,
            url: fileUrl,
            fileType: fileType,
            data: {
                url: fileUrl,
                etag: s3Response.ETag,
                key: key
            }
        };

    } catch (error) {
        console.error("Error uploading to S3:", error);
        return {
            status: false,
            message: 'Upload failed',
            error: error.message
        };
    }
}

async function multipleUpload(req, folder = null, callback) {
    const files = req.files;
    let sendData = { status: true, data: [] };
    console.log("files", req.files);

    try {
        // Upload all files in parallel
        const uploadPromises = files.map(async (item) => {
            const originalName = item.originalname;
            const ext = path.extname(originalName).toLowerCase();

            // Validate file format
            if (!isValidFile(originalName)) {
                throw new Error(`Unsupported file format for ${originalName}`);
            }

            const fileType = getFileType(originalName);
            const uni = uuidv1();
            
            // Construct the S3 key with folder structure
            let key;
            if (folder) {
                key = `${folder}/${uni}${ext}`;
            } else {
                key = `${uni}${ext}`;
            }

            // Prepare upload parameters
            const uploadParams = {
                Bucket: awsConfig.bucket,
                Key: key,
                Body: item.buffer,
                ContentType: item.mimetype
            };

            // Upload to S3 using AWS SDK v3
            const command = new PutObjectCommand(uploadParams);
            const s3Response = await s3Client.send(command);

            const fileUrl = `https://${awsConfig.bucket}.s3.${awsConfig.region}.amazonaws.com/${key}`;

            return {
                originalname: originalName,
                url: fileUrl,
                fileType: fileType,
                etag: s3Response.ETag,
                key: key
            };
        });

        // Wait for all uploads to complete
        const results = await Promise.all(uploadPromises);
        sendData.data = results;
        
        console.log("Successfully uploaded all files to bucket");
        callback(null, sendData);

    } catch (error) {
        console.log("Error uploading files:", error);
        sendData.status = false;
        sendData.error = error.message;
        callback(error, sendData);
    }
}

async function multipleUploadFile(req, folder = null) {
    const files = req.files;
    let sendData = { status: true, data: [] };

    try {
        // Upload all files in parallel
        const uploadPromises = files.map(async (item) => {
            const originalName = item.originalname;
            const ext = path.extname(originalName).toLowerCase();

            // Validate file format
            if (!isValidFile(originalName)) {
                throw new Error(`Unsupported file format for ${originalName}`);
            }

            const fileType = getFileType(originalName);
            const uni = uuidv1();
            
            // Construct the S3 key with folder structure
            let key;
            if (folder) {
                key = `${folder}/${uni}${ext}`;
            } else {
                key = `${uni}${ext}`;
            }

            // Prepare upload parameters
            const uploadParams = {
                Bucket: awsConfig.bucket,
                Key: key,
                Body: item.buffer,
                ContentType: item.mimetype
            };

            // Upload to S3 using AWS SDK v3
            const command = new PutObjectCommand(uploadParams);
            const s3Response = await s3Client.send(command);

            const fileUrl = `https://${awsConfig.bucket}.s3.${awsConfig.region}.amazonaws.com/${key}`;

            return {
                originalname: originalName,
                url: fileUrl,
                fileType: fileType,
                etag: s3Response.ETag,
                key: key
            };
        });

        // Wait for all uploads to complete
        const results = await Promise.all(uploadPromises);
        sendData.data = results;
        
        console.log("Successfully uploaded all files to bucket");
        return sendData;

    } catch (error) {
        console.log("Error uploading files:", error);
        return { 
            status: false, 
            error: error.message 
        };
    }
}

module.exports = {
    doUpload,
    multipleUpload,
    multipleUploadFile,
    SUPPORTED_FORMATS
};
