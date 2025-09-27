"use client";

import React, { useState } from "react";
import MyTrainerLanding from "./MyTrainerLanding";
import PersonalDashboard from "@/components/dashboard/PersonalDashboard";

const Page: React.FC = () => {
  const [loggedInAs, setLoggedInAs] = useState<"aluno" | "personal" | null>(null);
  console.log('loggedInAs:', loggedInAs);

  const handleLogin = (type: "aluno" | "personal") => {
    setLoggedInAs(type);
  };

  const handleRegister = (name: string, email: string, type: "aluno" | "personal") => {
    console.log(`Registrando ${name} (${email}) como ${type}`);
    setLoggedInAs(type);
  };

  if (loggedInAs === "personal") {
    return <PersonalDashboard onLogout={() => setLoggedInAs(null)} />;
  }

  if (loggedInAs === "aluno") {
    return (
      <div className="hero" style={{ minHeight: '60vh', justifyContent: 'center', flexDirection: 'column', textAlign: 'center' }}>
        <h1 className="modal-title" style={{ color: '#ff6600', marginBottom: 24 }}>Dashboard do Aluno <span style={{ fontSize: 18, color: '#888' }}>(Em construção)</span></h1>
        <button
          onClick={() => setLoggedInAs(null)}
          className="cta"
          style={{ maxWidth: 200, margin: '0 auto', marginTop: 16 }}
        >
          Sair
        </button>
      </div>
    );
  }

  return <MyTrainerLanding onLogin={handleLogin} onRegister={handleRegister} />;
};

export default Page;
