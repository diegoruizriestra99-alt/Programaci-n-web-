/**
 * Servidor HTTP simple para el sitio web del Real Oviedo VIP
 * No requiere dependencias externas - usa Node.js nativo
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

// Cargar variables de entorno desde .env
function loadEnv() {
    try {
        const envPath = path.join(__dirname, '.env');
        if (fs.existsSync(envPath)) {
            const envContent = fs.readFileSync(envPath, 'utf8');
            const envLines = envContent.split('\n');
            
            envLines.forEach(line => {
                const trimmedLine = line.trim();
                if (trimmedLine && !trimmedLine.startsWith('#')) {
                    const [key, ...valueParts] = trimmedLine.split('=');
                    const value = valueParts.join('=').trim();
                    process.env[key] = value;
                }
            });
            
            console.log('✅ Variables de entorno cargadas desde .env');
        }
    } catch (error) {
        console.warn('⚠️  No se pudo cargar .env:', error.message);
    }
}

// Servidor HTTP
const server = http.createServer((req, res) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    
    // Manejar ruta principal
    let filePath = req.url === '/' ? '/tartiere_vip.html' : req.url;
    filePath = path.join(__dirname, filePath);
    
    // Obtener extensión del archivo
    const extname = path.extname(filePath);
    const contentType = MIME_TYPES[extname] || 'application/octet-stream';
    
    // Leer y servir archivo
    fs.readFile(filePath, (error, content) => {
        if (error) {
            if (error.code === 'ENOENT') {
                // Archivo no encontrado - servir index
                fs.readFile(path.join(__dirname, 'tartiere_vip.html'), (err, content) => {
                    if (err) {
                        res.writeHead(500);
                        res.end('Error del servidor');
                    } else {
                        res.writeHead(200, { 'Content-Type': 'text/html' });
                        res.end(content, 'utf-8');
                    }
                });
            } else {
                res.writeHead(500);
                res.end('Error del servidor: ' + error.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

// Cargar variables de entorno
loadEnv();

// Iniciar servidor
server.listen(PORT, () => {
    console.log('🚀 Servidor del Real Oviedo VIP iniciado');
    console.log(`📡 Puerto: ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`🔒 API Key Gemini: ${process.env.GEMINI_API_KEY ? '✅ Configurada' : '❌ No configurada'}`);
    console.log(`📁 Directorio: ${__dirname}`);
    console.log('');
    console.log('📝 Notas de seguridad:');
    console.log('   - El archivo .env está protegido en .gitignore');
    console.log('   - La API key se carga solo en el servidor');
    console.log('   - Para producción, implementa backend proxy');
});