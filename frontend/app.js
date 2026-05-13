const API_URL = 'http://localhost:3000';

// 1. Cargar imágenes al iniciar
document.addEventListener('DOMContentLoaded', loadImages);

// 2. Escuchar el formulario
document.getElementById('uploadForm').addEventListener('submit', handleUpload);

// --- FUNCIÓN DE SUBIDA (Con Validaciones) ---
async function handleUpload(e) {
  e.preventDefault();
  
  const fileInput = document.getElementById('fileInput');
  const file = fileInput.files[0];
  const uploadBtn = document.getElementById('uploadBtn');
  
  if (!file) {
    alert('❌ Por favor selecciona un archivo');
    return;
  }
  
  // ✅ VALIDACIÓN TIPO
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    alert('❌ Error: Solo imágenes (JPG, PNG, GIF, WebP)');
    return;
  }
  
  // ✅ VALIDACIÓN TAMAÑO (5MB)
  if (file.size > 5 * 1024 * 1024) {
    alert('❌ Error: Archivo muy grande (>5MB)');
    return;
  }
  
  uploadBtn.disabled = true;
  uploadBtn.textContent = 'Subiendo...';
  
  try {
    // 1. Pedir URL firmada al backend
    const response = await fetch(`${API_URL}/upload-url?filename=${file.name}&contentType=${file.type}`);
    const { uploadUrl } = await response.json();
    
    // 2. Subir DIRECTO a S3
    await fetch(uploadUrl, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': file.type }
    });
    
    alert('✅ Imagen subida');
    fileInput.value = '';
    loadImages(); // Recargar galería
    
  } catch (error) {
    alert('❌ Error: ' + error.message);
  } finally {
    uploadBtn.disabled = false;
    uploadBtn.textContent = 'Subir Imagen';
  }
}

// --- FUNCIÓN DE GALERÍA (La que faltaba) ---
async function loadImages() {
  const gallery = document.getElementById('gallery');
  gallery.innerHTML = '<p style="color:white; text-align:center; width:100%;">Cargando imágenes...</p>';
  
  try {
    // 1. Pedir lista de objetos al backend
    const response = await fetch(`${API_URL}/list-objects?prefix=originales/`);
    const { objects } = await response.json();
    
    gallery.innerHTML = ''; // Limpiar
    
    if (!objects || objects.length === 0) {
      gallery.innerHTML = '<p style="color:white; text-align:center; width:100%;">No hay imágenes</p>';
      return;
    }
    
    // 2. Mostrar cada imagen
    for (const obj of objects) {
      if (obj.Key.endsWith('/')) continue; // Saltar carpetas
      
      // Obtener URL firmada para VER la imagen
      const viewRes = await fetch(`${API_URL}/view-url?key=${encodeURIComponent(obj.Key)}`);
      const { viewUrl } = await viewRes.json();
      
      const card = document.createElement('div');
      card.className = 'image-card';
      card.innerHTML = `
        <img src="${viewUrl}" alt="${obj.Key}">
        <div class="image-info">
          <div class="image-name">${obj.Key.split('/').pop()}</div>
          <div class="image-size">${(obj.Size / 1024).toFixed(2)} KB</div>
        </div>
      `;
      gallery.appendChild(card);
    }
    
  } catch (error) {
    console.error(error);
    gallery.innerHTML = '<p style="color:white;">Error al cargar galería</p>';
  }
}