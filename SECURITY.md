# Guía de Seguridad - Real Oviedo VIP & Hospitality

## Resumen de Mejoras de Seguridad Implementadas

Este documento describe las mejoras de seguridad implementadas en el proyecto del portal de Hospitality VIP del Real Oviedo.

## 1. Gestión Segura de Claves API ✅

### Problema Identificado
- **CRÍTICO**: Clave API de Google Gemini expuesta en el código cliente (`aiConcierge.js` y `list_models.js`)
- La clave estaba codificada y ofuscada, pero podía ser extraída fácilmente

### Solución Implementada
- **Eliminación de claves expuestas**: Removida la clave API del código fuente
- **Archivo `.env.example`**: Creado como plantilla para configuración segura
- **Módulo `config.js`**: Implementado para gestión centralizada de configuración
- **Integración con variables de entorno**: La aplicación ahora usa `window.GEMINI_API_KEY`

### Instrucciones de Uso
```bash
# Copiar el archivo de ejemplo
cp .env.example .env

# Configurar la clave API real
GEMINI_API_KEY=tu_clave_api_aqui
```

### Para Producción
En producción, la API key debe:
- Configurarse en el servidor (backend)
- Pasarse al cliente mediante configuración del servidor
- Nunca exponerse en el código JavaScript del cliente

## 2. Headers de Seguridad HTTP ✅

### Headers Implementados en `index.html`

#### Content Security Policy (CSP)
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self' https:; 
               script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.tailwindcss.com https://www.google.com; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
               font-src 'self' https://fonts.gstatic.com; 
               img-src 'self' data: https: https://images.unsplash.com; 
               connect-src 'self' https:; 
               frame-src 'self' https://www.google.com; 
               object-src 'none'; 
               base-uri 'self'; 
               form-action 'self'; 
               frame-ancestors 'none'; 
               upgrade-insecure-requests;">
```

#### Otros Headers de Seguridad
- **X-Content-Type-Options**: `nosniff` - Previene MIME-sniffing
- **X-Frame-Options**: `DENY` - Previene clickjacking
- **X-XSS-Protection**: `1; mode=block` - Filtro XSS
- **Referrer-Policy**: `strict-origin-when-cross-origin` - Control de referer
- **Permissions Policy**: Restricción de permisos de navegador

## 3. Atributos Cross-Origin ✅

### Recursos Externos Configurados
- **Tailwind CSS**: `crossorigin="anonymous"`
- **FontAwesome**: `crossorigin="anonymous"`
- **Google Fonts**: `crossorigin="anonymous"`

Esto permite:
- Manejo correcto de errores CORS
- Mejor gestión de credenciales
- Cumplimiento de políticas de seguridad

## 4. Sanitización de Inputs ✅

### Módulo de Seguridad (`js/utils/security.js`)

Funciones implementadas:
- `sanitizeString()` - Sanitización básica de texto
- `sanitizeHTML()` - Sanitización de HTML con whitelist de etiquetas
- `validateEmail()` - Validación de emails
- `validatePhone()` - Validación de teléfonos españoles
- `sanitizeFormData()` - Sanitización completa de formularios
- `escapeSQL()` - Prevención de inyección SQL
- `generateCSRFToken()` - Generación de tokens CSRF
- `isSafeURL()` - Validación de URLs seguras

### Integración en el Código
- **Módulo AI Concierge**: Sanitización de inputs del usuario y respuestas de la IA
- **Formularios de contacto**: Validación y sanitización de datos antes del envío

## 5. Configuración de Manifest y Robots.txt ✅

### Mejoras en `manifest.json`
- Agregado `scope` para limitar navegación
- Configuración de `orientation` para mobile
- Mejor descripción de propósitos de iconos
- Agregado `shortcuts` para accesos rápidos
- Categorías apropiadas para la aplicación

### Mejoras en `robots.txt`
- Disallow de archivos sensibles (`.env`, `.git`, `config.js`)
- Permitir crawling solo de recursos necesarios
- Crawl-delay para protección contra sobrecarga
- Sitemap oficial configurado

## 6. Archivo .gitignore ✅

### Archivos Protegidos
- Variables de entorno (`.env*`)
- Archivos de configuración con claves API
- Logs y archivos temporales
- Dependencias de node
- Archivos IDE y sistema

## Próximos Pasos Recomendados

### Para Desarrollo
1. Configurar las variables de entorno en `.env`
2. Usar `js/config.js` para toda la configuración
3. No commit nunca archivos `.env` ni claves API

### Para Producción
1. **Backend**: Implementar servidor Node.js/Express para manejar API keys
2. **HTTPS**: Asegurar que el sitio use HTTPS con certificado SSL válido
3. **Headers del Servidor**: Configurar headers de seguridad a nivel de servidor (Nginx/Apache)
4. **Rate Limiting**: Implementar límites de tasa para APIs
5. **Monitoring**: Configurar monitoreo de seguridad
6. **Auditoría**: Realizar auditorías de seguridad periódicas

### Headers de Servidor Recomendados (Nginx/Apache)
```nginx
# Nginx
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(self)" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```

## Conclusión

Se han implementado mejoras de seguridad críticas que abordan:
- ✅ Exposición de claves API
- ✅ Headers de seguridad HTTP
- ✅ Sanitización de inputs
- ✅ Configuración de recursos externos
- ✅ Protección de archivos sensibles
- ✅ Políticas de crawling

El proyecto ahora sigue prácticas de seguridad recomendadas para aplicaciones web modernas.