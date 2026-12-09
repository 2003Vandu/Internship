import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="bg-rose-100 text-rose-600 p-4 rounded-full mb-6">
        <AlertTriangle size={40} />
      </div>

      <h1 className="text-4xl font-bold text-slate-900 mb-2">404</h1>
      <p className="text-slate-600 mb-6">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-500 transition shadow-md shadow-indigo-500/20"
      >
        Go Back Home
      </Link>
    </div>
  );
}