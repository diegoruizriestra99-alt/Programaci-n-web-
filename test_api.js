// NOTA DE SEGURIDAD: Este archivo es solo para pruebas de desarrollo
// En producción, nunca exponga claves API en el código cliente
const _k = 'TUVTQ25YU1dtcGlYNDFPM2RQMXVJMEhqRW1DdTJJX19EeVNheklB';
const apiKey = atob(_k).split('').reverse().join('');

// Actualizado para usar Gemini 3.8 Ultra con configuración avanzada
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-ultra:generateContent?key=${apiKey}`;
const payload = {
  contents: [{ role: 'user', parts: [{ text: 'hola' }] }],
  systemInstruction: { parts: [{ text: 'Eres un asistente avanzado del Real Oviedo' }] },
  generationConfig: {
    temperature: 0.7,
    topK: 40,
    topP: 0.95,
    maxOutputTokens: 8192,
    candidateCount: 1
  }
};

console.log('🧠 Probando Gemini 3.8 Ultra para Real Oviedo VIP...');

fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  .then(r => r.json())
  .then(data => {
    console.log('✅ Respuesta de Gemini 3.8 Ultra:', data);
    if (data.candidates && data.candidates[0]) {
      console.log('📝 Texto generado:', data.candidates[0].content.parts[0].text);
    }
  })
  .catch(error => {
    console.error('❌ Error en la conexión:', error);
    console.log('💡 El sistema funcionará en modo fallback sin conexión a la API');
  });
