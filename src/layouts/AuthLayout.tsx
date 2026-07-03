import React from 'react';
import { Outlet } from 'react-router-dom';
import { Toast } from '../components/Toast';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden select-none">
      {/* Decorative enterprise background meshes/shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-classic opacity-5 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-enterprise-success opacity-5 blur-3xl rounded-full translate-x-1/3 translate-y-1/3" />

      {/* Content wrapper */}
      <div className="w-full max-w-md relative z-10">
        <Outlet />
      </div>

      {/* Global Toast notifications inside login */}
      <Toast />
    </div>
  );
};
