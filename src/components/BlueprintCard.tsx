import type {Blueprint} from '../services/gemini';

interface BlueprintCardProps {
  blueprint: Blueprint;
}

export default function BlueprintCard({blueprint}: BlueprintCardProps) {
  const copyToClipboard = () => {
    let text = `=== BLUEPRINT: ${blueprint.name} ===\n\n`;
    text += `[1. Identidad]\n`;
    text += `- Nombre: ${blueprint.name}\n`;
    text += `- Eslogan: "${blueprint.slogan}"\n`;
    text += `- Propuesta: ${blueprint.valueProp}\n\n`;
    text += `[2. Viabilidad]\n`;
    text += `- Cliente: ${blueprint.target}\n`;
    text += `- Precio: ${blueprint.price}\n`;
    text += `- Riesgos:\n`;
    blueprint.risks.forEach(r => text += `  * ${r}\n`);
    text += `\n[3. Finanzas]\n`;
    text += `- Costos Fijos: ${blueprint.fixedCosts}\n`;
    text += `- Equilibrio: ${blueprint.breakEven}\n\n`;
    text += `[4. Plan 7 Días]\n`;
    blueprint.actionPlan.forEach((s, i) => text += `* Día ${i+1}: ${s}\n`);

    navigator.clipboard.writeText(text).then(() => alert('¡Blueprint copiado!'));
  };

  return (
    <div className="space-y-10 mb-16">
      <div className="border-t border-gray-200 pt-10">
        <h2 className="text-4xl font-extrabold text-gray-950 tracking-tighter mb-2">Tu Blueprint de Lanzamiento</h2>
        <p className="text-xl text-gray-600 font-light">Plan de acción validado para las primeras fases.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Identidad */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-primary/5 hover:border-primary/20 transition">
          <div className="flex items-center gap-4 mb-6">
            <span className="p-3 bg-indigo-50 rounded-2xl text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h10M7 12h4m-4 5h10H7a3 3 0 01-3-3V7a3 3 0 013-3h10a3 3 0 013 3v8a3 3 0 01-3 3H7z" />
              </svg>
            </span>
            <h3 className="text-2xl font-bold text-gray-950">1. Identidad Exprés</h3>
          </div>
          <ul className="space-y-4 text-gray-700 text-lg">
            <li><strong className="text-gray-900">Nombre:</strong> <span className="font-mono text-primary bg-indigo-50 px-2 py-0.5 rounded">{blueprint.name}</span></li>
            <li><strong className="text-gray-900">Eslogan:</strong> <span className="italic">{blueprint.slogan}</span></li>
            <li><strong className="text-gray-900">Propuesta:</strong> {blueprint.valueProp}</li>
          </ul>
        </div>

        {/* Viabilidad */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-primary/5 hover:border-primary/20 transition">
          <div className="flex items-center gap-4 mb-6">
            <span className="p-3 bg-indigo-50 rounded-2xl text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <h3 className="text-2xl font-bold text-gray-950">2. Viabilidad Rápida</h3>
          </div>
          <ul className="space-y-4 text-gray-700 text-lg">
            <li><strong className="text-gray-900">Cliente Ideal:</strong> {blueprint.target}</li>
            <li><strong className="text-gray-900">Precio:</strong> {blueprint.price}</li>
            <li><strong className="text-gray-900">Riesgos (3):</strong>
              <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600 pl-2">
                {blueprint.risks.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </li>
          </ul>
        </div>

        {/* Finanzas */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-primary/5 hover:border-primary/20 transition">
          <div className="flex items-center gap-4 mb-6">
            <span className="p-3 bg-indigo-50 rounded-2xl text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <h3 className="text-2xl font-bold text-gray-950">3. Estructura Financiera</h3>
          </div>
          <div className="space-y-5">
            <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl flex justify-between items-center">
              <span className="text-lg text-gray-700 font-medium">Costos Fijos</span>
              <span className="text-3xl font-extrabold text-gray-950">{blueprint.fixedCosts}</span>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 p-5 rounded-2xl flex justify-between items-center">
              <span className="text-lg text-emerald-800 font-medium">Punto de Equilibrio</span>
              <span className="text-3xl font-extrabold text-emerald-600">{blueprint.breakEven}</span>
            </div>
          </div>
        </div>

        {/* Plan de Acción */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-primary/5 hover:border-primary/20 transition">
          <div className="flex items-center gap-4 mb-6">
            <span className="p-3 bg-indigo-50 rounded-2xl text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </span>
            <h3 className="text-2xl font-bold text-gray-950">4. Plan de 7 Días</h3>
          </div>
          <ol className="relative border-l-2 border-indigo-100 ml-3 space-y-4 text-gray-700 text-lg">
            {blueprint.actionPlan.map((step, i) => (
              <li key={i} className="mb-6 ml-6">
                <span className="absolute flex items-center justify-center w-8 h-8 bg-indigo-100 rounded-full -left-4 ring-4 ring-white text-primary font-bold">
                  {i + 1}
                </span>
                <p className="text-gray-800">Día {i + 1}: {step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="flex justify-center pt-8">
        <button
          onClick={copyToClipboard}
          className="inline-flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-4 px-8 rounded-2xl transition shadow-lg hover:shadow-emerald-500/20 text-lg cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m-3 8v3m-3-3h6" />
          </svg>
          Copiar Blueprint
        </button>
      </div>
    </div>
  );
}
