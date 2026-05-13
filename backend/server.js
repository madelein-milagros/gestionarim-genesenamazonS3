require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { S3Client, PutObjectCommand, GetObjectCommand, ListObjectsV2Command } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const app = express();
app.use(cors());
app.use(express.json());

// Configuración del cliente S3
const s3Client = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

const BUCKET_NAME = process.env.S3_BUCKET;

// Endpoint 1: Obtener URL firmada para SUBIR (upload)
app.get('/upload-url', async (req, res) => {
  try {
    const { filename, contentType } = req.query;
    
    const command = new PutObjectCommand({
      Bucket: BUCKET_NAME,
      Key: `originales/${filename}`,
      ContentType: contentType
    });

    const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: 200 });
    
    res.json({ uploadUrl });
  } catch (error) {
    console.error('Error generando URL de upload:', error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint 2: Obtener URL firmada para DESCARGAR (view)
app.get('/view-url', async (req, res) => {
  try {
    const { key } = req.query;
    
    const command = new GetObjectCommand({
      Bucket: BUCKET_NAME,
      Key: key
    });

    const viewUrl = await getSignedUrl(s3Client, command, { expiresIn: 200 });
    
    res.json({ viewUrl });
  } catch (error) {
    console.error('Error generando URL de view:', error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint 3: Listar objetos en el bucket
app.get('/list-objects', async (req, res) => {
  try {
    const { prefix = 'originales/' } = req.query;
    
    const command = new ListObjectsV2Command({
      Bucket: BUCKET_NAME,
      Prefix: prefix
    });

    const response = await s3Client.send(command);
    const objects = response.Contents || [];
    
    res.json({ objects });
  } catch (error) {
    console.error('Error listando objetos:', error);
    res.status(500).json({ error: error.message });
  }
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📦 Bucket: ${BUCKET_NAME}`);
  console.log(`🌍 Región: ${process.env.AWS_REGION}`);
});