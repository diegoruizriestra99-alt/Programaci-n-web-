/**
 * Servidor Express para el sitio web del Real Oviedo VIP
 * Sistema de carga segura de variables de entorno y serving de archivos estáticos
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use(express.static(path.join(__dirname)));

// Endpoint para obtener configuración del cliente (sin exponer API key directamente)
app.get('/api/config', (req, res) => {
    // No enviamos la API key completa al cliente por seguridad
    const hasApiKey = !!process.env.GEMINI_API_KEY;
    
    res.json({
        gemini: {
            enabled: hasApiKey,
            model: 'gemini-3.8-ultra',
            // Enviamos indicador de si está configurado, pero no la key
            hasApiKey: hasApiKey
        },
        app: {
            name: 'Real Oviedo VIP',
            version: '3.8 Ultra',
            environment: process.env.NODE_ENV || 'development'
        }
    });
});

// Endpoint proxy para llamadas a Gemini API (más seguro)
app.post('/api/gemini/generate', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
        return res.status(500).json({ 
            error: 'API Key no configurada en el servidor',
            message: 'Contacte al administrador del sistema'
        });
    }

    try {
        const { prompt, config } = req.body;
        
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-ultra:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }],
                generationConfig: config || {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 8192,
                    candidateCount: 1
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Error en API Gemini: ${response.status}`);
        }

        const data = await response.json();
        res.json(data);
        
    } catch (error) {
        console.error('Error en proxy Gemini:', error);
        res.status(500).json({ 
            error: 'Error procesando solicitud',
            message: error.message 
        });
    }
});

// Endpoint de salud del servidor
app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development',
        geminiConfigured: !!process.env.GEMINI_API_KEY,
        stripeConfigured: !!process.env.STRIPE_SECRET_KEY
    });
});

// Endpoint para crear sesión de Stripe (requiere backend real en producción)
app.post('/api/create-stripe-session', async (req, res) => {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
    
    if (!stripeSecretKey) {
        return res.status(500).json({ 
            error: 'Stripe Secret Key no configurada',
            message: 'Configure STRIPE_SECRET_KEY en .env'
        });
    }

    try {
        const { productKey, quantity, metadata } = req.body;
        
        // En producción, aquí usaríamos la librería de Stripe Node.js
        // const stripe = require('stripe')(stripeSecretKey);
        // const session = await stripe.checkout.sessions.create({...});
        
        // Por ahora, simulamos la respuesta para desarrollo
        const sessionId = 'cs_test_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        
        res.json({
            sessionId: sessionId,
            publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_TYooMQauvdEDq54NiTphI7jx',
            success: true,
            // En producción, esto sería la URL real de Stripe
            checkoutUrl: `https://checkout.stripe.com/pay/${sessionId}`
        });
        
    } catch (error) {
        console.error('Error creando sesión Stripe:', error);
        res.status(500).json({ 
            error: 'Error procesando solicitud Stripe',
            message: error.message 
        });
    }
});

// Página principal - servir el HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'tartiere_vip.html'));
});

// Manejo de errores
app.use((err, req, res, next) => {
    console.error('Error del servidor:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log('🚀 Servidor del Real Oviedo VIP iniciado');
    console.log(`📡 Puerto: ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`🔒 API Key Gemini: ${process.env.GEMINI_API_KEY ? '✅ Configurada' : '❌ No configurada'}`);
    console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
});