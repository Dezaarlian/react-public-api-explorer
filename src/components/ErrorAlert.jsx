import React from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

const ErrorAlert = ({ error, onRetry }) => {
  return (
    <div className="bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-2xl p-8 flex flex-col items-center text-center max-w-lg mx-auto my-12 shadow-sm">
      <div className="bg-red-100 p-3 rounded-full mb-4">
        <AlertTriangle className="h-10 w-10 text-red-500" />
      </div>
      <h3 className="text-xl font-bold text-red-800 mb-2">Gagal Memuat Data</h3>
      <p className="text-red-600 mb-6">{error || "Terjadi kesalahan saat mengambil data dari API BMKG. Silakan coba lagi nanti."}</p>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-colors shadow-sm"
        >
          <RefreshCcw className="w-4 h-4" />
          Coba Lagi
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
