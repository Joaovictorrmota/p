import React from "react";

const Navbar: React.FC = () => {
  return (
    <header className="bg-[#555556] shadow-md p-4 flex justify-between items-center h-20">
      {/* Título da Página Atual */}
      <h2 className="text-2xl font-bold text-white">Painel do Personal</h2>

      {/* Barra de Busca */}
      <div className="relative w-1/3">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">🔍</span>
        <input
          type="text"
          placeholder="Buscar aluno, treino..."
          className="w-full bg-white/10 border border-white/20 text-white placeholder-gray-300 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#fd8200]"
        />
      </div>

      {/* Ícones de Ação e Perfil */}
      <div className="flex items-center space-x-6">
        <button className="text-gray-200 hover:text-white transition-colors">
          <span className="text-2xl">🔔</span>
        </button>
        <div className="w-10 h-10 rounded-full bg-gray-300 cursor-pointer"></div>
      </div>
    </header>
  );
};

export default Navbar;