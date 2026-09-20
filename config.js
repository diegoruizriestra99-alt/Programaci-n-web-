/**
 * Configuración segura para el sitio web del Real Oviedo
 * Sistema de carga dinámica de variables de entorno
 */

// Función para cargar variables de entorno desde .env
async function loadEnvConfig() {
    try {
        // Intentar cargar el archivo .env
        const response = await fetch('.env');
        if (response.ok) {
            const envContent = await response.text();
            const envLines = envContent.split('\n');
            
            envLines.forEach(line => {
                const trimmedLine = line.trim();
                if (trimmedLine && !trimmedLine.startsWith('#')) {
                    const [key, ...valueParts] = trimmedLine.split('=');
                    const value = valueParts.join('=').trim();
                    
                    // Asignar variables al window
                    if (key === 'GEMINI_API_KEY') {
                        window.GEMINI_API_KEY = value;
                    } else {
                        window[key] = value;
                    }
                }
            });
            
            console.log('[Config] ✅ Variables de entorno cargadas desde .env');
            return true;
        }
    } catch (error) {
        console.warn('[Config] ⚠️ No se pudo cargar .env:', error.message);
    }
    
    // Fallback: intentar leer desde localStorage (para desarrollo)
    const storedKey = localStorage.getItem('GEMINI_API_KEY');
    if (storedKey) {
        window.GEMINI_API_KEY = storedKey;
        console.log('[Config] ✅ API Key cargada desde localStorage');
        return true;
    }
    
    return false;
}

// Configuración de Gemini 3.8 Ultra
const CONFIG = {
    gemini: {
        apiKey: window.GEMINI_API_KEY || null,
        enabled: !!window.GEMINI_API_KEY,
        model: 'gemini-3.8-ultra',
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
        candidateCount: 1
    },
    
    // Capacidades avanzadas de IA
    aiCapabilities: {
        multimodal: true,
        memoryContextual: true,
        analisisPredictivo: true,
        generacionContextual: true
    },
    
    // Configuración del sitio
    app: {
        name: 'Real Oviedo VIP',
        version: '3.8 Ultra',
        environment: window.APP_ENV || 'development',
        debug: window.APP_DEBUG === 'true'
    }
};

// Validación de configuración
function validateConfig() {
    if (!CONFIG.gemini.apiKey) {
        console.warn('[Config] ⚠️ API Key de Gemini no configurada. El asistente IA funcionará en modo fallback.');
        console.warn('[Config] 💡 Para activar la IA, configura GEMINI_API_KEY en .env o usa localStorage');
        return false;
    }
    
    // Mostrar solo información segura (no la key completa)
    const maskedKey = CONFIG.gemini.apiKey.substring(0, 8) + '...' + CONFIG.gemini.apiKey.substring(CONFIG.gemini.apiKey.length - 4);
    console.log('[Config] ✅ API Key de Gemini configurada:', maskedKey);
    console.log('[Config] 🤖 Modelo:', CONFIG.gemini.model);
    console.log('[Config] 🎯 Capacidades activas:', Object.keys(CONFIG.aiCapabilities).filter(k => CONFIG.aiCapabilities[k]).join(', '));
    return true;
}

// Inicialización asíncrona de configuración
async function initConfig() {
    await loadEnvConfig();
    
    // Actualizar CONFIG con la key cargada
    CONFIG.gemini.apiKey = window.GEMINI_API_KEY || null;
    CONFIG.gemini.enabled = !!window.GEMINI_API_KEY;
    
    // Exponer configuración globalmente
    window.CONFIG = CONFIG;
    window.validateConfig = validateConfig;
    
    // Validar configuración
    validateConfig();
}

// Función auxiliar para guardar API key en localStorage (para desarrollo)
window.saveApiKey = function(key) {
    localStorage.setItem('GEMINI_API_KEY', key);
    console.log('[Config] 🔐 API Key guardada en localStorage');
    location.reload();
};

// Auto-inicialización
if (typeof window !== 'undefined') {
    initConfig();
}