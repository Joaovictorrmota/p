
"use client";
import "./landing.css";

import React, { useState } from "react";
import { motion } from "framer-motion";
import LoginModal from "../components/auth/LoginModal";
            
            


interface MyTrainerLandingProps {
  onLogin: (type: "aluno" | "personal") => void;
  onRegister: (name: string, email: string, type: "aluno" | "personal") => void;
}

const MyTrainerLanding: React.FC<MyTrainerLandingProps> = ({ onLogin, onRegister }) => {
  const [showModal, setShowModal] = useState(false);

  const planos = [
    { nome: "Plano Básico", preco: "449,90", descricao: "Ideal para quem está começando.", beneficios: ["Até 10 alunos", "Treinos personalizados", "Acompanhamento básico"], destaque: false },
    { nome: "Plano Pro", preco: "799,80", descricao: "Para o personal que busca mais.", beneficios: ["Alunos ilimitados", "Treinos avançados", "Acompanhamento completo", "Controle financeiro"], destaque: true },
    { nome: "Plano Premium", preco: "954,98", descricao: "A solução completa para academias.", beneficios: ["Tudo do Plano Pro", "Gestão de múltiplos personais", "Relatórios avançados"], destaque: false },
  ];

  const handleLogin = (type: "aluno" | "personal") => {
    console.log("Tentativa de login como:", type);
    if (type === "personal") {
      onLogin("personal"); // conecta ao painel do personal
    } else {
      onLogin(type);
    }
    setShowModal(false);
  };

  const handleRegister = (name: string, email: string, type: "aluno" | "personal") => {
    console.log("Tentativa de cadastro como:", type);
    console.log("Nome:", name);
    alert(`Cadastro de ${name} como ${type} simulado com sucesso!`);
    onRegister(name, email, type);
    setShowModal(false);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
      }}
    >
      {/* Navbar */}
      <nav className="flex justify-between items-center py-4 px-8 bg-white shadow-md">
        <div className="text-2xl font-bold text-[#ff7f00]">MyTrainer</div>
        <ul className="flex list-none gap-6">
          {["Home", "Sobre", "Serviços", "Planos"].map((item, index) => (
            <li key={index} className="cursor-pointer font-medium text-gray-800 hover:text-[#ff7f00]">{item}</li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="bg-[#ff7f00] text-black py-3 px-6 rounded-lg font-bold cursor-pointer transition-all duration-300 hover:bg-[#e67300]"
        >
          Login
        </button>
      </nav>

      {/* Hero Section (removido conforme solicitado) */}

      {/* Novo box acima do box dos planos */}
      <div style={{
        marginTop: -30,
        width: '100vw',
        position: 'relative',
        zIndex: 3,
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
      }}>
        <div style={{
          background: '#fff',
          boxShadow: '0 4px 32px rgba(0,0,0,0.10)',
          width: '100vw',
          padding: 0,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <img
            src="/sidebar.png"
            alt="Sidebar"
            style={{ width: '100vw', height: 'auto', display: 'block' }}
          />
        </div>
      </div>

      {/* Box para os cards de planos */}
      <div style={{
        marginTop: 30,
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{
          background: '#b6a8a8ff',
          borderRadius: 24,
          boxShadow: '0 4px 32px rgba(0,0,0,0.10)',
          maxWidth: 1200,
          width: '90%',
          padding: '48px 32px',
        }}>
          <h2 className="text-3xl mb-8 text-[#ff7f00] font-bold">Nossos Planos</h2>
          <div className="flex flex-wrap justify-center gap-8 lg:flex-row flex-col items-center w-full">
            {planos.map((plano, index) => (
              <motion.div
                key={index}
                className={`bg-white p-8 rounded-2xl w-[270px] shadow-lg ${plano.destaque ? "border-2 border-[#ff7f00]" : ""}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10, scale: 1.05, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.5 }}
              >
                <h3 className="text-2xl mb-4 text-[#ff7f00] font-bold uppercase">{plano.nome}</h3>
                <div className="flex items-end justify-center gap-1 mb-4">
                  <span className="text-base text-gray-600">R$</span>
                  <span className="text-3xl font-bold text-gray-800">{plano.preco.split(',')[0]}</span>
                  <span className="text-base text-gray-600">,{plano.preco.split(',')[1]}/mês</span>
                </div>
                <p className="text-sm text-gray-500 mb-4">{plano.descricao}</p>
                <ul className="list-none mb-4 text-left">
                  {plano.beneficios.map((beneficio, i) => (
                    <li key={i} className="mb-2 text-gray-800">✓ {beneficio}</li>
                  ))}
                </ul>
                <button className="w-full py-2 rounded-lg border-none bg-[#ff7f00] text-black font-bold cursor-pointer hover:bg-[#e67300]">Assinar Agora</button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <LoginModal
        showModal={showModal}
        onClose={() => setShowModal(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </div>
  );
};

export default MyTrainerLanding;