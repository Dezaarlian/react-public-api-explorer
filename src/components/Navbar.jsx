import React from 'react';
import { CloudSun } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-blue-100 p-2 rounded-xl group-hover:bg-blue-200 transition-colors">
              <CloudSun className="h-6 w-6 text-blue-600" />
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">WeatherAPI<span className="text-blue-600">Explorer</span></span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
