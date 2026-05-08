import React, { useState } from 'react';
// Importamos el logo directamente para asegurar que cargue siempre
import logoCaja from './assets/logo.gif';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState(1);
  const user = { name: "Araceli", initial: "AE" };

  const modules = [
    { id: 1, name: "Bienvenida" },
    { id: 2, name: "Código de Ética" },
    { id: 3, name: "Reglamento" },
    { id: 4, name: "NOM-035" },
  ];

  // --- PANTALLA DE REGISTRO ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md animate-fadeIn text-center border border-gray-100">
          
          {/* Logo Original */}
          <img src={logoCaja} alt="Logo Caja Huastecas" className="h-16 mx-auto mb-6 block" />
          
          <h2 className="text-2xl font-bold text-gray-800 mb-8 tracking-tight">Registrar Usuario</h2>
          
          <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }} className="space-y-6">
            {/* Botón de Google */}
            <button type="button" className="w-full border py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-50 transition-all border-gray-300">
              <img src="https://www.google.com/favicon.ico" className="w-4" alt="google" />
              <span className="text-sm font-medium text-gray-600">Ingresar con Google</span>
            </button>
            
            <div className="relative py-2 text-center text-xs uppercase text-gray-400">
              <span className="bg-white px-3 z-10 relative text-[10px] tracking-widest font-bold">o ingresa con tu correo</span>
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
            </div>

            {/* Campo: Correo Electrónico */}
            <div className="text-left">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1 tracking-wider">Ingresa tu correo electrónico</label>
              <input 
                required 
                type="email" 
                placeholder="email@domain.com" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-huastecas-blue-header outline-none mt-1 text-sm" 
              />
            </div>

            {/* Campo: Contraseña (AQUÍ ESTÁ LA CORRECCIÓN) */}
            <div className="text-left">
              <label className="text-[10px] font-bold text-gray-400 uppercase ml-1 tracking-wider">Ingresa una contraseña</label>
              <input 
                required 
                type="password" 
                placeholder="••••••••" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-huastecas-blue-header outline-none mt-1 text-sm" 
              />
            </div>

            <button type="submit" className="w-full bg-[#142850] text-white py-4 rounded-xl font-bold hover:bg-black transition-all shadow-lg mt-4 uppercase text-xs tracking-widest">
              Registrarte
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- PANTALLA PRINCIPAL (PLATAFORMA) ---
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 animate-fadeIn font-sans">
      <header className="bg-[#1a237e] text-white shadow-md p-4 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoCaja} alt="Logo" className="h-10 bg-white p-1 rounded" />
            <h1 className="text-lg font-bold hidden md:block">Caja Huastecas</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">{user.name}</p>
              <p className="text-[10px] opacity-70 uppercase tracking-widest">Socio Activo</p>
            </div>
            <div className="w-10 h-10 bg-yellow-400 text-blue-900 rounded-full flex items-center justify-center font-black text-sm border-2 border-white/20">
              {user.initial}
            </div>
          </div>
        </div>
      </header>

      {/* Navegación por pestañas */}
      <nav className="bg-white border-b border-gray-200 sticky top-[72px] z-10 overflow-x-auto no-scrollbar shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex">
          {modules.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveTab(m.id)}
              className={`py-4 px-6 text-[10px] md:text-xs font-bold uppercase tracking-widest whitespace-nowrap border-b-4 transition-all duration-300 ${
                activeTab === m.id 
                  ? 'border-[#e2231a] text-[#1a237e]' 
                  : 'border-transparent text-gray-400 hover:text-gray-600'
              }`}
            >
              {m.id}. {m.name}
            </button>
          ))}
        </div>
      </nav>

      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 p-8 min-h-[500px]">
          {activeTab === 1 ? (
            <div className="flex flex-col items-center text-center animate-fadeIn py-10">
              <div className="text-8xl mb-8 transform hover:scale-110 transition-transform cursor-default">🐯</div>
              <h2 className="text-3xl font-black text-gray-900 mb-4 tracking-tighter uppercase tracking-widest">¡Bienvenida a la familia!</h2>
              <p className="text-gray-500 text-lg italic max-w-lg leading-relaxed mb-10">
                "Hola Araceli, soy Tigrito... estamos emocionados de que formes parte de Caja Huastecas."
              </p>
              <button 
                onClick={() => setActiveTab(2)}
                className="bg-[#e2231a] text-white px-12 py-4 rounded-2xl font-bold uppercase text-[10px] tracking-widest hover:bg-[#b71c1c] transition-all shadow-lg"
              >
                Comenzar Capacitación
              </button>
            </div>
          ) : (
            <div className="text-center text-gray-400 py-20 italic animate-fadeIn">
              Contenido del módulo {activeTab} cargando...
            </div>
          )}
        </div>
      </main>
    </div>
  );
}