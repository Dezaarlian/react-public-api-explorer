import React from 'react';
import { ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-8 mt-auto border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <p className="text-sm flex flex-col sm:flex-row items-center gap-1 mb-3">
          <span className="text-slate-400">Sumber Data:</span>
          <a href="https://data.bmkg.go.id/prakiraan-cuaca/" target="_blank" rel="noreferrer" className="font-semibold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
            Badan Meteorologi, Klimatologi, dan Geofisika (BMKG)
            <ExternalLink className="w-3 h-3" />
          </a>
        </p>
        <p className="text-xs text-slate-500 max-w-md">
          Website ini dibuat untuk keperluan Midterm Frontend Development GDGoC. Data yang ditampilkan adalah prakiraan cuaca publik dari API BMKG.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
