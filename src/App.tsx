import {useState} from 'react';
import DreamForm, {QuestionForm} from './components/DreamForm';
import BlueprintCard from './components/BlueprintCard';
import LoadingSpinner from './components/LoadingSpinner';
import {getQuestions, getBlueprint} from './services/gemini';
import type {DreamInput, Question, Blueprint} from './services/gemini';

const isDemo = !import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY.includes('YOUR') || import.meta.env.VITE_GEMINI_API_KEY.length < 20;

type Step = 'form' | 'questions' | 'loading' | 'results';

export default function App() {
  const [step, setStep] = useState<Step>('form');
  const [dreamInput, setDreamInput] = useState<DreamInput | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (idea: string, budget: 'low' | 'medium' | 'high') => {
    setError(null);
    setDreamInput({idea, budget});
    setStep('loading');

    try {
      const result = await getQuestions({idea, budget});
      setQuestions(result.questions);
      setSuggestions(result.suggestions);
      setStep('questions');
    } catch (err) {
      console.error('Error getQuestions:', err);
      setError('Error al conectar con la IA. Verifica tu API key e intenta de nuevo.');
      setStep('form');
    }
  };

  const handleQuestionsSubmit = async (answers: Record<string, string>) => {
    if (!dreamInput) return;
    setError(null);
    setStep('loading');

    try {
      const result = await getBlueprint(dreamInput, answers);
      setBlueprint(result);
      setStep('results');
    } catch (err) {
      console.error('Error getBlueprint:', err);
      setError('Error al generar el blueprint. Intenta de nuevo.');
      setStep('questions');
    }
  };

  const handleRestart = () => {
    setStep('form');
    setDreamInput(null);
    setQuestions([]);
    setSuggestions([]);
    setBlueprint(null);
    setError(null);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <header className="max-w-4xl mx-auto text-center my-12 md:my-16">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-100 rounded-full mb-4 text-primary shadow-inner">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-950 tracking-tighter mb-4">
          Dream <span className="text-primary">Builder</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto font-light">
          Transforma tu sueño abstracto en un plan de ejecución inmediato.
        </p>
      </header>

      <main className="max-w-4xl mx-auto">
        {isDemo && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-2xl mb-8 text-center">
            <strong>Modo Demo</strong> — Sin API key, la app genera datos de ejemplo. Agrega una key en <code>.env.local</code> para usar IA real.
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 p-4 rounded-2xl mb-8 text-center">
            {error}
          </div>
        )}

        {step === 'form' && (
          <DreamForm onSubmit={handleFormSubmit} loading={false} />
        )}

        {step === 'loading' && <LoadingSpinner />}

        {step === 'questions' && (
          <QuestionForm
            questions={questions}
            suggestions={suggestions}
            onSubmit={handleQuestionsSubmit}
            loading={false}
          />
        )}

        {step === 'results' && blueprint && (
          <>
            <BlueprintCard blueprint={blueprint} />
            <div className="flex justify-center pt-4 pb-8">
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-2 bg-gray-950 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-2xl transition cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Generar otro Blueprint
              </button>
            </div>
          </>
        )}
      </main>

      <footer className="max-w-4xl mx-auto text-center py-10 mt-16 border-t border-gray-100 text-gray-500">
        Dream Builder © 2026 | Asesoría de Negocios con IA
      </footer>
    </div>
  );
}
