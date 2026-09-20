/**
 * Configuración de Stripe para el Real Oviedo VIP
 * Para producción, usar claves de Live Mode
 */

const STRIPE_CONFIG = {
    // Claves de prueba (Sandbox)
    publishableKey: 'pk_test_TYooMQauvdEDq54NiTphI7jx', // Clave pública de prueba
    secretKey: 'sk_test_51Mz...', // Clave secreta (nunca exponer en cliente)
    
    // Configuración de pagos
    currency: 'eur',
    locale: 'es',
    
    // Metadatos del negocio
    businessName: 'Real Oviedo S.A.D.',
    businessUrl: 'https://www.realoviedo.es',
    supportEmail: 'hospitality@realoviedo.es',
    
    // Configuración de productos
    products: {
        palco_presidencial: {
            name: 'Palco Presidencial de Honor',
            description: 'Experiencia VIP exclusiva en el Carlos Tartiere',
            price: 5000, // Precio base en centavos
            currency: 'eur'
        },
        palco_corporativo: {
            name: 'Palcos Corporativos Tartière',
            description: 'Hospitalidad premium para empresas',
            price: 185000,
            currency: 'eur'
        },
        palco_herrerita: {
            name: 'Palcos Herrerita',
            description: 'Experiencia carbayona con estándares altos',
            price: 120000,
            currency: 'eur'
        },
        corner_noreste: {
            name: 'Corner Lounge Noreste',
            description: 'Atmósfera trendy y networking',
            price: 85000,
            currency: 'eur'
        },
        corner_sureste: {
            name: 'Corner Club Sureste',
            description: 'Pasión carbayona y fusión gastronómica',
            price: 75000,
            currency: 'eur'
        },
        corner_suroeste: {
            name: 'Corner Experience Suroeste',
            description: 'Enología selecta y vistas premium',
            price: 95000,
            currency: 'eur'
        },
        corner_noroeste: {
            name: 'Corner Business Noroeste',
            description: 'Hub empresarial B2B',
            price: 110000,
            currency: 'eur'
        },
        exp_matchday: {
            name: 'Matchday VIP Total',
            description: 'Experiencia completa del día de partido',
            price: 250000,
            currency: 'eur'
        },
        exp_warmup: {
            name: 'Warm-up Pitchside',
            description: 'Acceso a pie de campo',
            price: 80000,
            currency: 'eur'
        },
        exp_meet: {
            name: 'Meet & Greet con Leyendas',
            description: 'Encuentro exclusivo con jugadores',
            price: 150000,
            currency: 'eur'
        }
    }
};

// Función para inicializar Stripe
function initStripe() {
    if (typeof Stripe === 'undefined') {
        console.error('Stripe.js no está cargado');
        return null;
    }
    
    return Stripe(STRIPE_CONFIG.publishableKey);
}

// Función para crear sesión de checkout
async function createCheckoutSession(productKey, quantity = 1, metadata = {}) {
    try {
        const product = STRIPE_CONFIG.products[productKey];
        if (!product) {
            throw new Error('Producto no encontrado');
        }
        
        // En producción, esto debería hacerse en el servidor
        // Por ahora, simulamos la creación de sesión
        const sessionData = {
            payment_method_types: ['card'],
            line_items: [{
                price_data: {
                    currency: product.currency,
                    product_data: {
                        name: product.name,
                        description: product.description,
                        images: ['https://images.unsplash.com/photo-1518091043644-c1d44570a2c9?auto=format&fit=crop&w=400']
                    },
                    unit_amount: product.price * quantity,
                },
                quantity: 1,
            }],
            mode: 'payment',
            success_url: window.location.origin + '#contacto?payment=success',
            cancel_url: window.location.origin + '#contacto?payment=cancelled',
            metadata: {
                ...metadata,
                product: productKey,
                quantity: quantity.toString(),
                business: STRIPE_CONFIG.businessName
            }
        };
        
        return sessionData;
    } catch (error) {
        console.error('Error creando sesión de checkout:', error);
        throw error;
    }
}

// Exponer configuración globalmente
window.STRIPE_CONFIG = STRIPE_CONFIG;
window.initStripe = initStripe;
window.createCheckoutSession = createCheckoutSession;