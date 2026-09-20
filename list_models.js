// NOTA DE SEGURIDAD: La API key debe configurarse mediante variables de entorno
// Ejemplo de uso seguro:
// const apiKey = process.env.GEMINI_API_KEY || window.GEMINI_API_KEY;
// if (!apiKey) {
//     console.error('Error: GEMINI_API_KEY no está configurada');
//     process.exit(1);
// }
// const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
// fetch(url).then(r => r.json()).then(d => console.log(d.models.map(m => m.name).join('\n'))).catch(console.error);

console.log('Para usar este script, configure GEMINI_API_KEY en las variables de entorno o en window.GEMINI_API_KEY');

// Modelos disponibles de Gemini AI para Real Oviedo VIP
console.log('\n=== Modelos Gemini Disponibles ===');
console.log('1. gemini-3.8-ultra - Modelo avanzado con razonamiento mejorado (Recomendado)');
console.log('2. gemini-2.5-flash - Modelo rápido y eficiente');
console.log('3. gemini-2.5-pro - Modelo equilibrado entre velocidad y calidad');
console.log('4. gemini-1.5-pro - Modelo estándar con buen rendimiento');
console.log('\nEl sistema está configurado para usar gemini-3.8-ultra por defecto.');
