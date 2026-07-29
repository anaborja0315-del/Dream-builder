interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({message = 'Consultando al Asesor Experto...'}: LoadingSpinnerProps) {
  return (
    <div className="text-center py-12">
      <div className="ease-linear rounded-full border-4 border-t-4 border-gray-200 h-16 w-16 mx-auto mb-6 animate-spin" style={{borderTopColor: '#4f46e5'}}></div>
      <p className="text-2xl font-semibold text-indigo-950 animate-pulse">{message}</p>
      <p className="text-gray-600 mt-2">Simplificando tu idea y trazando la ruta.</p>
    </div>
  );
}
