# 🖼️ Galería de Imágenes S3 - Laboratorio Cloud

Aplicación web segura para gestionar imágenes en Amazon S3 mediante **Presigned URLs**. Desarrollada como parte del laboratorio práctico de *Desarrollo de Soluciones en la Nube*, enfocada en identidad, cifrado, ciclo de vida y principios de mínimo privilegio.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)
![AWS S3](https://img.shields.io/badge/AWS-S3-orange)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## ✨ Características Principales

- 🔒 **Bucket 100% Privado** – Sin acceso público, todo el tráfico usa URLs firmadas.
- 📤 **Subida Directa a S3** – El navegador envía archivos directamente a S3 sin pasar por el backend.
- ✅ **Validaciones Estrictas** – Solo formatos permitidos (jpg, jpeg, png, gif, webp) y límite de 5 MB.
- 🔄 **Presigned URLs Temporales** – Expiración configurable para subidas y visualizaciones.
- 📜 **IAM & Políticas Mínimas** – Usuario con permisos estrictos y política de bucket que fuerza HTTPS.
- 🗄️ **Lifecycle & Versioning** – Reglas de ciclo de vida activadas y versionado de objetos.
- 🛡️ **Cifrado** – SSE‑S3 por defecto en todos los objetos.

---

## 🛠️ Stack Tecnológico

| Capa         | Tecnología                          |
|--------------|-------------------------------------|
| Backend      | Node.js + Express + AWS SDK v3      |
| Frontend     | HTML5 + CSS3 + Vanilla JavaScript   |
| Nube         | Amazon S3, IAM, CloudTrail, CORS    |
| Seguridad    | Presigned URLs, SSE‑S3, Block Public Access, HTTPS forzado |

---

## 📋 Requisitos Previos

- Node.js **v18+**
- Cuenta de AWS con permisos para crear buckets S3 y roles IAM
- AWS CLI configurado (opcional, útil para validaciones)
- Editor de código (VS Code recomendado)

---

## 🚀 Instalación y Ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/madelein-milagros/gestionarim-genesenamazonS3.git
cd s3-image-gallery-lab
2. Instalar dependencias del backend
bash
cd backend
npm install
3. Configurar variables de entorno
Crea un archivo .env dentro de la carpeta backend/ con el siguiente contenido:

AWS_REGION=us-east-2
S3_BUCKET=lab-imagenes-TU-APELLIDO-FECHA
AWS_ACCESS_KEY_ID=TU_ACCESS_KEY
AWS_SECRET_ACCESS_KEY=TU_SECRET_KEY
PORT=3000
⚠️ Nunca subas este archivo a Git – ya está incluido en .gitignore.

4. Iniciar el servidor
node server.js
El backend correrá en http://localhost:3000 ✅

5. Abrir el frontend
Abre el archivo frontend/index.html con Live Server (extensión de VS Code) o cualquier servidor local.
La aplicación cargará automáticamente las imágenes del bucket.

🛡️ Configuración de Seguridad en AWS
Para que la aplicación funcione correctamente, el bucket debe tener estas configuraciones:

🔹 Política de Bucket (forzar HTTPS)
json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "DenyInsecureConnections",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:*",
      "Resource": [
        "arn:aws:s3:::TU-BUCKET",
        "arn:aws:s3:::TU-BUCKET/*"
      ],
      "Condition": {
        "Bool": {
          "aws:SecureTransport": "false"
        }
      }
    }
  ]
}
🔹 Configuración CORS
json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["PUT", "GET"],
    "AllowedOrigins": ["http://localhost:5500", "http://localhost:3000"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3000
  }
]
🌐 En producción, reemplaza localhost por tu dominio real.

📁 Estructura del Proyecto
text
├── backend/
│   ├── .env                # 🔒 Credenciales (no subir a Git)
│   ├── .gitignore
│   ├── package.json
│   └── server.js           # API Express + Presigned URLs
├── frontend/
│   ├── index.html          # Estructura y UI
│   ├── styles.css          # Estilos
│   └── app.js              # Lógica frontend + validaciones
└── README.md
⚠️ Notas de Seguridad Críticas
Nunca expongas tus Access Keys en el frontend ni en repositorios públicos.

El archivo .env está en .gitignore. Si clonas este repo, crea tu propio .env con tus claves.

En entornos reales, usa IAM Roles para el backend (EC2, Lambda) en lugar de claves estáticas.

Al finalizar el laboratorio, vacía y elimina el bucket y rota/elimina las claves IAM para evitar costos innecesarios.

🧹 Limpieza de Recursos
Vacía el bucket de S3 (elimina todos los objetos).

Elimina el bucket.

Elimina el usuario IAM creado o sus claves de acceso.

📚 Contexto Académico
Este proyecto aplica los siguientes conceptos de la nube:

IAM Policies (mínimo privilegio)

S3 Security (Block Public Access, CORS, HTTPS)

Versioning y Lifecycle Rules

Presigned URLs (subida y visualización)

Integración Full‑Stack con AWS SDK v3

👤 Autora
Milagros Ramos
