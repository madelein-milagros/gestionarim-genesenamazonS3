🖼️ Galería de Imágenes S3 - Laboratorio Cloud
Aplicación web segura para gestionar imágenes en Amazon S3 utilizando Presigned URLs. Desarrollada como parte del laboratorio práctico de Desarrollo de Soluciones en la Nube, enfocada en identidad, cifrado, ciclo de vida y principios de mínimo privilegio.
Características Principales
🔒 Bucket 100% Privado: Sin acceso público, todo el tráfico pasa por URLs firmadas.
📤 Subida Directa a S3: El navegador sube archivos directamente a S3 sin pasar por el backend.
✅ Validaciones Estrictas: Bloqueo de tipos no permitidos y límite de tamaño (5MB).
🔄 Presigned URLs Temporales: Expiración configurable para uploads y visualización.
📜 IAM & Políticas: Usuario con permisos mínimos y política de bucket que fuerza HTTPS.
️ Lifecycle & Versioning: Configuración de reglas de ciclo de vida y versionado activado.
🛠️ Stack Tecnológico
Capa
Tecnología
Backend
Node.js + Express + AWS SDK v3
Frontend
HTML5 + CSS3 + Vanilla JavaScript
Cloud
Amazon S3, IAM, CloudTrail, CORS
Seguridad
Presigned URLs, SSE-S3, Block Public Access, HTTPS forzado
📋 Requisitos Previos
Node.js v18+
Cuenta de AWS con permisos para crear S3 e IAM
AWS CLI configurado (opcional para validaciones)
Editor de código (VS Code recomendado)
🚀 Instalación y Ejecución
Clonar el repositorio
git clone https://github.com/madelein-milagros/gestionarim-genesenamazonS3.git

cd s3-image-gallery-lab

Instalar dependencias del backend
cd backend
npm install

Configurar variables de entorno
Crear un archivo .env en la carpeta backend/ con la siguiente estructura:
AWS_REGION=us-east-2
S3_BUCKET=lab-imagenes-TU-APELLIDO-FECHA
AWS_ACCESS_KEY_ID=TU_ACCESS_KEY
AWS_SECRET_ACCESS_KEY=TU_SECRET_KEY
PORT=3000

Iniciar el servidor
node server.js

✅ El backend estará corriendo en http://localhost:3000
Abrir el frontend
Abre frontend/index.html con Live Server (extensión de VS Code) o un servidor local.
La aplicación cargará automáticamente las imágenes del bucket.
🛡️ Configuración de Seguridad en AWS
Para que la aplicación funcione correctamente, el bucket debe tener configurado:
🔹 Política de Bucket (Forzar HTTPS)
json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "DenyInsecureConnections",
    "Effect": "Deny",
    "Principal": "*",
    "Action": "s3:*",
    "Resource": ["arn:aws:s3:::TU-BUCKET", "arn:aws:s3:::TU-BUCKET/*"],
    "Condition": { "Bool": { "aws:SecureTransport": "false" } }
  }]
}

🔹 Configuración CORS
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["PUT", "GET"],
    "AllowedOrigins": ["http://localhost:5500", "http://localhost:3000"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3000
  }
]


📁 Estructura del Proyecto
├── backend/
│   ├── .env                # 🔒 Credenciales (NUNCA subir a Git)
│   ├── .gitignore
│   ├── package.json
│   └── server.js           # API Express + Presigned URLs
├── frontend/
│   ├── index.html          # Estructura y UI
│   ├── styles.css          # Estilos separados
│   └── app.js              # Lógica frontend + Validaciones
└── README.md

⚠️ Notas de Seguridad Críticas
Nunca expongas tus Access Keys en el frontend ni en repositorios públicos.
El archivo .env está en .gitignore. Si clonas este repo, crea tu propio .env con tus credenciales.
🌐 CORS en producción: Reemplaza localhost por tu dominio real en la configuración CORS del bucket.
️ Limpieza: Al finalizar, vacía y elimina el bucket, y rota/elimina las claves IAM para evitar cargos.
📚 Contexto Académico
IAM Policies, S3 Security, Versioning, Lifecycle, Presigned URLs, Full-Stack Integration
👤 Autora
Milagros Ramos