"use client";

import React, { useState } from "react";

interface LoginModalProps {
  showModal: boolean;
  onClose: () => void;
  onLogin: (type: "aluno" | "personal") => void;
  onRegister: (name: string, email: string, type: "aluno" | "personal") => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ showModal, onClose, onLogin, onRegister }) => {
  const [loginType, setLoginType] = useState<"aluno" | "personal" | null>(null);
  const [modalView, setModalView] = useState<"login" | "register">("login");

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
  };

  const handleClose = () => {
    resetForm();
    setLoginType(null);
    setModalView("login");
    onClose();
  };

  const handleLoginClick = () => {
    if (loginType) {
      onLogin(loginType);
    }
  };

  const handleRegisterClick = () => {
    if (loginType) {
      onRegister(name, email, loginType);
    }
  };

  if (!showModal) {
    return null;
  }

  return (
    <div
      className="fixed top-0 left-0 w-full h-full bg-black/60 flex justify-center items-center z-[1000] border-8 border-red-500"
      style={{ pointerEvents: 'auto' }}
      onClick={handleClose}
    >
      {/* DEBUG: Modal overlay is rendered */}
      <div style={{ position: 'absolute', top: 10, left: 10, background: 'yellow', color: 'black', zIndex: 2000, padding: 8, borderRadius: 8, fontWeight: 'bold' }}>
        MODAL DEBUG: Overlay is rendered
      </div>
      <div
        className="bg-white p-8 rounded-2xl w-[90%] max-w-md relative"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
          {modalView === "login"
            ? loginType
              ? `Login ${loginType.charAt(0).toUpperCase() + loginType.slice(1)}`
              : "Login"
            : loginType
              ? `Cadastro ${loginType.charAt(0).toUpperCase() + loginType.slice(1)}`
              : "Cadastro"}
        </h2>

        {!loginType ? (
          <>
            <p className="text-center mb-4 text-gray-600">Selecione seu perfil:</p>
            <div className="flex justify-center gap-4 mb-4">
              <button
                onClick={() => setLoginType("aluno")}
                className="py-2 px-4 rounded-lg border-2 border-[#ff7f00] bg-white text-[#ff7f00] cursor-pointer font-bold transition-all duration-300 hover:bg-[#ff7f00] hover:text-white"
              >
                Aluno
              </button>
              <button
                onClick={() => setLoginType("personal")}
                className="py-2 px-4 rounded-lg border-2 border-[#ff7f00] bg-white text-[#ff7f00] cursor-pointer font-bold transition-all duration-300 hover:bg-[#ff7f00] hover:text-white"
              >
                Personal
              </button>
            </div>
            {modalView === "login" ? (
              <p className="text-center mt-4">
                Não tem uma conta?{" "}
                <button onClick={() => setModalView("register")} className="bg-none border-none text-[#ff7f00] cursor-pointer font-bold">
                  Cadastre-se
                </button>
              </p>
            ) : (
              <p className="text-center mt-4">
                Já tem uma conta?{" "}
                <button onClick={() => setModalView("login")} className="bg-none border-none text-[#ff7f00] cursor-pointer font-bold">
                  Faça login
                </button>
              </p>
            )}
          </>
        ) : modalView === "login" ? (
          <div className="flex flex-col gap-3">
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="py-2 px-4 rounded-lg border border-gray-300" />
            <input type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} className="py-2 px-4 rounded-lg border border-gray-300" />
            <button onClick={handleLoginClick} className={`py-2 px-4 border-none rounded-lg bg-[#ff7f00] text-white font-bold cursor-pointer hover:bg-[#e67300] ${loginType === 'aluno' ? 'aluno-login' : ''}`}>
              Entrar
            </button>
            <button onClick={() => { setLoginType(null); resetForm(); }} className="py-2 px-4 rounded-lg border border-gray-300 bg-white text-gray-600 cursor-pointer mt-2">
              Voltar
            </button>
          </div>
        ) : (
          // Formulário de Cadastro
          <div className="flex flex-col gap-3">
            <input type="text" placeholder="Nome Completo" value={name} onChange={(e) => setName(e.target.value)} className="py-2 px-4 rounded-lg border border-gray-300" />
            <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="py-2 px-4 rounded-lg border border-gray-300" />
            <input type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} className="py-2 px-4 rounded-lg border border-gray-300" />
            <button onClick={handleRegisterClick} className="py-2 px-4 border-none rounded-lg bg-[#ff7f00] text-white font-bold cursor-pointer hover:bg-[#e67300]">
              Cadastrar
            </button>
            <button onClick={() => { setLoginType(null); resetForm(); }} className="py-2 px-4 rounded-lg border border-gray-300 bg-white text-gray-600 cursor-pointer mt-2">
              Voltar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginModal;