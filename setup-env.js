/**
 * Script para generar configuración local desde .env
 * Ejecutar: node setup-env.js
 */

const fs = require('fs');
const path = require('path');

// Leer archivo .env
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
    console.error('❌ Archivo .env no encontrado');
    process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');

// Parsear variables de entorno
const envVars = {};
envContent.split('\n').forEach(line => {
    const trimmedLine = line.trim();
    if (trimmedLine && !trimmedLine.startsWith('#')) {
        const [key, ...valueParts] = trimmedLine.split('=');
        const value = valueParts.join('=').trim();
        envVars[key] = value;
    }
});

// Generar archivo de configuración local
const configContent = `/**
 * Archivo de configuración local generado automáticamente
 * NO EDITAR MANUALMENTE - Se regenera desde .env
 * Generado: ${new Date().toISOString()}
 */

// Variables de entorno cargadas desde .env
window.GEMINI_API_KEY = '${envVars.GEMINI_API_KEY || ''}';
window.APP_ENV = 'development';
window.APP_DEBUG = 'true';

console.log('[Config Local] ✅ Variables de entorno cargadas desde .env');
`;

const configLocalPath = path.join(__dirname, 'config.local.js');
fs.writeFileSync(configLocalPath, configContent);

console.log('✅ Archivo config.local.js generado exitosamente');
console.log('📝 Ubicación:', configLocalPath);
console.log('⚠️  IMPORTANTE: config.local.js está en .gitignore y no se subirá al repositorio');