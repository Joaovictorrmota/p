import React from "react";

interface SidebarProps {
  onLogout: () => void;
}

const NavItem = ({ icon, label, active = false }: { icon: string; label: string; active?: boolean }) => (
  <li>
    <a
      href="#"
      className={`flex items-center p-4 my-2 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 ${
        active
          ? "bg-white/20 text-white shadow-lg"
          : "text-white/70 hover:bg-white/10 hover:text-white"
      }`}
    >
      <span className="text-2xl mr-4 w-6 text-center">{icon}</span>
      <span className="font-medium">{label}</span>
    </a>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
  return (
    <aside className="w-64 bg-[#fd8200] text-white flex flex-col p-6 h-screen shadow-2xl">
      {/* Logo */}
      <div className="text-center py-4 mb-8 border-b border-white/20">
        <h1 className="text-2xl font-extrabold text-white">
          MYTRAINER <span className="font-light">Pro</span>
        </h1>
      </div>

      {/* Navegação */}
      <nav className="flex-grow">
        <ul>
          <NavItem icon="🏠" label="Painel" active />
          <NavItem icon="👥" label="Alunos" />
          <NavItem icon="💰" label="Financeiro" />
          <NavItem icon="📅" label="Agenda" />
          <NavItem icon="⚙️" label="Configurações" />
        </ul>
      </nav>

      {/* Rodapé / Logout */}
      <div className="pt-6 border-t border-white/20">
        <button
          onClick={onLogout}
          className="w-full flex items-center p-4 rounded-lg transition-all duration-300 ease-in-out text-white/70 hover:bg-red-600/50 hover:text-white"
        >
          <span className="text-2xl mr-4 w-6 text-center">🚪</span>
          <span className="font-medium">Sair</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;