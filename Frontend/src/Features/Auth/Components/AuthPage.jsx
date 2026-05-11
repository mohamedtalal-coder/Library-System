import React, { useEffect, useState } from 'react';
import LoginForm from './LogInForm';
import RegisterForm from './ResgisterForm';
import { useLocation } from 'react-router-dom';

const AuthPage = () => {
  const location = useLocation();
  const [isLogin, setIsLogin] = useState(location.state?.isLogin ?? true);

  // Fix 6: listen to navbar auth-switch event when already on /auth
  useEffect(() => {
    const handler = (e) => setIsLogin(e.detail.isLogin);
    window.addEventListener("auth-switch", handler);
    return () => window.removeEventListener("auth-switch", handler);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl flex overflow-hidden max-w-5xl w-full min-h-[600px]">
        {/* Left Side */}
        <div className="hidden md:flex md:w-1/2 bg-zinc-100 p-12 flex-col justify-between relative">
          <div>
            <h1 className="text-2xl font-bold text-blue-700 mb-2">BookLibrary</h1>
            <p className="text-zinc-500">Quiet productivity for every reader.</p>
          </div>
          <div className="relative z-10 bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-white">
            <img src="https://media.istockphoto.com/id/1367269418/photo/public-library-indoors-bookshelves-full-of-books.jpg?s=612x612&w=0&k=20&c=g-fgpxq2XoPCFLmARq7AXGlV5Nx8TX8JsswWq2oK2Tk=" alt="Library UI" className="rounded-xl shadow-sm" />
          </div>
          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-blue-600">auto_stories</span>
              <div>
                <h3 className="font-bold text-zinc-800">Curated Collections</h3>
                <p className="text-xs text-zinc-500">Access thousands of titles in a clean environment.</p>
              </div>
            </div>
          </div>
        </div>
        {/* Right Side */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          {isLogin ? (
            <LoginForm onSwitch={() => setIsLogin(false)} />
          ) : (
            <RegisterForm onSwitch={() => setIsLogin(true)} />
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
