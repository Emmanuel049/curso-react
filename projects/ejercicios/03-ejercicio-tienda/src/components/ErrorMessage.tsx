interface ErrorMessageProps {
    message?: string;
    onRetry?: () => void;
  }
  
  export function ErrorMessage({
    message = 'Ocurrió un error inesperado',
    onRetry,
  }: ErrorMessageProps) {
    return (
      <div className="text-center py-12">
        <div className="text-5xl mb-4">⚠️</div>
        <p className="text-red-600 font-semibold mb-4">
          {message}
        </p>
  
        {onRetry && (
          <button
            onClick={onRetry}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-all"
          >
            Reintentar
          </button>
        )}
      </div>
    );
  }
  