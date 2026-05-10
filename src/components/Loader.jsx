import React from 'react';
import { Loader2 } from 'lucide-react';

const Loader = ({ message = "Mengambil data cuaca..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <div className="absolute inset-0 bg-blue-100 rounded-full blur-xl animate-pulse"></div>
        <Loader2 className="h-12 w-12 text-blue-500 animate-spin relative z-10" />
      </div>
      <p className="text-slate-600 font-medium mt-6 animate-pulse">{message}</p>
    </div>
  );
};

export default Loader;
