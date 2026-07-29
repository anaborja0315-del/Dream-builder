const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const isDemo = !apiKey || apiKey.includes('YOUR') || apiKey.length < 20;

export interface DreamInput {
  idea: string;
  budget: 'low' | 'medium' | 'high';
}

export interface Question {
  id: string;
  text: string;
  options?: string[];
}

export interface Blueprint {
  name: string;
  slogan: string;
  valueProp: string;
  target: string;
  price: string;
  risks: string[];
  fixedCosts: string;
  breakEven: string;
  actionPlan: string[];
}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function generateQuestions(input: DreamInput): {questions: Question[]; suggestions: string[]} {
  const ideaLower = input.idea.toLowerCase();

  const esNegocioComida = /comida|café|cafe|restaurante|food|truck|pastel|pan|pizz|hamburg|taco|comer|bebida|bar|cafeter/.test(ideaLower);
  const esNegocioTienda = /tienda|ropa|zapato|accesorio|boutique|shop|store|venta/.test(ideaLower);
  const esServicio = /servicio|consultoría|asesoría|freelance|coaching|entren|clase|curso|educación/.test(ideaLower);
  const esDigital = /app|web|digital|online|plataforma|software|tecnolog|blog|youtube|contenido/.test(ideaLower);

  const questions: Question[] = [
    {
      id: 'q1',
      text: '¿Quién es tu cliente ideal? Edad, ocupación, qué busca.',
      options: esNegocioComida
        ? ['Ejecutivos 25-45 años', 'Estudiantes universitarios', 'Familias del vecindario']
        : esDigital
          ? ['Jóvenes 18-30 digitales', 'Empresas pequeñas', 'Freelancers']
          : ['Adultos 25-50 años', 'Mujeres 20-40 años', 'Público general']
    },
    {
      id: 'q2',
      text: '¿Qué te hace diferente de la competencia?',
      options: ['Precio más bajo', 'Mayor calidad', 'Experiencia única', 'Ubicación privilegiada']
    },
    {
      id: 'q3',
      text: '¿Cuánto tiempo puedes dedicarle al inicio?',
      options: ['Tiempo completo (8h/día)', 'Medio tiempo (4h/día)', 'Fines de semana']
    },
    {
      id: 'q4',
      text: '¿Ya tienes local, equipo o algo comprado?',
      options: ['Nada, empiezo desde cero', 'Tengo algo de equipo', 'Ya tengo local/equipo']
    }
  ];

  const suggestions: string[] = [];
  if (esNegocioComida) suggestions.push('Considera ofrecer un menú piloto por 2 semanas antes de lanzar completo');
  if (esDigital) suggestions.push('Crea un MVP (producto mínimo viable) en 1 semana para validar la idea');
  if (input.budget === 'low') suggestions.push('Empieza vendiendo por redes sociales antes de invertir en local');
  if (input.budget === 'high') suggestions.push('Invierte primero en branding y presencia digital profesional');
  suggestions.push('Haz una lista de 5 clientes potenciales y habla con ellos antes de empezar');
  suggestions.push('Define tu propuesta de valor en una frase de menos de 10 palabras');

  return {questions, suggestions};
}

function generateBlueprint(input: DreamInput, answers: Record<string, string>): Blueprint {
  const idea = input.idea;
  const words = idea.split(' ').slice(0, 3);
  const name = words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');

  const budgetMap = {
    low: {costs: '$80 - $200 USD/mes', break: '15-30 ventas/mes', price: '$3 - $8'},
    medium: {costs: '$300 - $800 USD/mes', break: '50-100 ventas/mes', price: '$10 - $25'},
    high: {costs: '$1,000 - $3,000 USD/mes', break: '100-200 ventas/mes', price: '$20 - $50'}
  };
  const budget = budgetMap[input.budget];

  return {
    name: name || 'Mi Negocio',
    slogan: `La mejor experiencia en ${words[0] || 'negocio'} para ti.`,
    valueProp: `${idea.slice(0, 80)} con calidad excepcional.`,
    target: answers.q1 || 'Adultos 25-45 años interesados en calidad.',
    price: `${budget.price} USD por unidad.`,
    risks: [
      'Permisos y licencias locales',
      'Competencia establecida en la zona',
      'Flujo de caja en los primeros 3 meses'
    ],
    fixedCosts: budget.costs,
    breakEven: budget.break,
    actionPlan: [
      'Define tu propuesta de valor y nombre del negocio',
      'Investiga a tu competencia directa (3-5 negocios similares)',
      'Crea un prototipo o menú piloto para probar',
      'Abre cuentas en redes sociales y publica tu concepto',
      'Haz una prueba piloto con 10-15 clientes reales',
      'Recoge feedback y ajusta precios/producto',
      'Lanza oficialmente con una promoción de apertura'
    ]
  };
}

function callGemini(_prompt: string): string {
  throw new Error('API not available - using demo mode');
}

export async function getQuestions(input: DreamInput): Promise<{questions: Question[]; suggestions: string[]}> {
  if (isDemo) {
    console.log('Demo mode: generando preguntas mock');
    await sleep(1500);
    return generateQuestions(input);
  }

  const {GoogleGenAI} = await import('@google/genai');
  const ai = new GoogleGenAI({apiKey});

  const budgetLabels = {low: 'Menos de $500 USD', medium: '$500 - $2,000 USD', high: 'Más de $2,000 USD'};

  const prompt = `IDEA DEL USUARIO: ${input.idea}
PRESUPUESTO: ${budgetLabels[input.budget]}

Responde con un JSON válido:
{
  "questions": [{"id": "q1", "text": "Pregunta", "options": ["A", "B", "C"]}],
  "suggestions": ["Sugerencia 1"]
}`;

  try {
    const response = await ai.models.generateContent({model: 'gemini-2.0-flash', contents: prompt});
    const text = response.text ?? '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid response');
    return JSON.parse(jsonMatch[0]);
  } catch (err) {
    console.warn('API failed, using demo fallback:', err);
    return generateQuestions(input);
  }
}

export async function getBlueprint(input: DreamInput, answers: Record<string, string>): Promise<Blueprint> {
  if (isDemo) {
    console.log('Demo mode: generando blueprint mock');
    await sleep(2000);
    return generateBlueprint(input, answers);
  }

  const {GoogleGenAI} = await import('@google/genai');
  const ai = new GoogleGenAI({apiKey});

  const budgetLabels = {low: 'Menos de $500 USD', medium: '$500 - $2,000 USD', high: 'Más de $2,000 USD'};
  const answersText = Object.entries(answers).map(([id, answer]) => `- ${id}: ${answer}`).join('\n');

  const prompt = `IDEA: ${input.idea}
PRESUPUESTO: ${budgetLabels[input.budget]}
RESPUESTAS: ${answersText}

Genera un blueprint en JSON:
{
  "name": "Nombre", "slogan": "Eslogan", "valueProp": "Propuesta",
  "target": "Cliente", "price": "Precio", "risks": ["R1","R2","R3"],
  "fixedCosts": "Costos", "breakEven": "Equilibrio",
  "actionPlan": ["Paso1","Paso2","Paso3","Paso4","Paso5","Paso6","Paso7"]
}`;

  try {
    const response = await ai.models.generateContent({model: 'gemini-2.0-flash', contents: prompt});
    const text = response.text ?? '';
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('Invalid response');
    return JSON.parse(jsonMatch[0]);
  } catch (err) {
    console.warn('API failed, using demo fallback:', err);
    return generateBlueprint(input, answers);
  }
}
