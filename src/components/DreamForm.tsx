import {useState, type FormEvent} from 'react';
import type {Question} from '../services/gemini';

interface DreamFormProps {
  onSubmit: (idea: string, budget: 'low' | 'medium' | 'high') => void;
  loading: boolean;
}

export default function DreamForm({onSubmit, loading}: DreamFormProps) {
  const [idea, setIdea] = useState('');
  const [budget, setBudget] = useState<'low' | 'medium' | 'high' | ''>('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (idea.trim() && budget) {
      onSubmit(idea.trim(), budget as 'low' | 'medium' | 'high');
    }
  };

  return (
    <section className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100 mb-12">
      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="block text-sm font-semibold text-gray-950 mb-2 uppercase tracking-wider">
            1. Describe tu sueño o idea de negocio
          </label>
          <textarea
            rows={4}
            required
            value={idea}
            onChange={e => setIdea(e.target.value)}
            className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-primary transition resize-none text-lg"
            placeholder="Ej: Quiero abrir un food truck de café de especialidad para ejecutivos en la zona financiera..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-950 mb-2 uppercase tracking-wider">
            2. Presupuesto inicial estimado (USD)
          </label>
          <select
            required
            value={budget}
            onChange={e => setBudget(e.target.value as typeof budget)}
            className="w-full px-5 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-primary transition bg-white text-lg appearance-none cursor-pointer">
            <option value="" disabled>Selecciona un rango...</option>
            <option value="low">Menos de $500 USD</option>
            <option value="medium">$500 - $2,000 USD</option>
            <option value="high">Más de $2,000 USD</option>
          </select>
        </div>

        <div>
          <button
            type="submit"
            disabled={loading || !idea.trim() || !budget}
            className="w-full flex items-center justify-center gap-3 bg-gray-950 hover:bg-gray-800 disabled:bg-gray-400 text-white font-bold py-5 px-8 rounded-2xl transition shadow-lg hover:shadow-gray-950/20 text-xl transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer disabled:cursor-not-allowed">
            {loading ? (
              <>
                <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Procesando...</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span>Construir mi Blueprint</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}

interface QuestionFormProps {
  questions: Question[];
  suggestions: string[];
  onSubmit: (answers: Record<string, string>) => void;
  loading: boolean;
}

export function QuestionForm({questions, suggestions, onSubmit, loading}: QuestionFormProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(answers);
  };

  const updateAnswer = (id: string, value: string) => {
    setAnswers(prev => ({...prev, [id]: value}));
  };

  const allAnswered = questions.every(q => answers[q.id]?.trim());

  return (
    <section className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-indigo-100 mb-12">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-gray-950 tracking-tight mb-2">Antes de continuar...</h2>
        <p className="text-lg text-gray-600">Unas preguntas clave para personalizar tu plan:</p>
      </div>

      {suggestions.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-2xl mb-8">
          <p className="text-sm font-semibold text-indigo-900 uppercase tracking-wider mb-3">💡 Ideas para mejorar tu concepto:</p>
          <ul className="space-y-2">
            {suggestions.map((s, i) => (
              <li key={i} className="text-indigo-800 flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map(q => (
          <div key={q.id}>
            <label className="block text-sm font-semibold text-gray-950 mb-2">{q.text}</label>
            {q.options ? (
              <div className="flex flex-wrap gap-3">
                {q.options.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => updateAnswer(q.id, opt)}
                    className={`px-4 py-2 rounded-xl border-2 transition font-medium cursor-pointer ${
                      answers[q.id] === opt
                        ? 'border-primary bg-indigo-50 text-primary'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}>
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <input
                type="text"
                value={answers[q.id] || ''}
                onChange={e => updateAnswer(q.id, e.target.value)}
                className="w-full px-5 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-200 focus:border-primary transition text-lg"
                placeholder="Tu respuesta..."
              />
            )}
          </div>
        ))}

        <button
          type="submit"
          disabled={loading || !allAnswered}
          className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-5 px-8 rounded-2xl transition shadow-lg text-xl cursor-pointer disabled:cursor-not-allowed">
          {loading ? (
            <>
              <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Generando Blueprint...</span>
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Generar mi Blueprint</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
}
