"use client";

import React from "react";
import Navbar from "../components/dashboard/Navbar";
import Sidebar from "../components/dashboard/Sidebar";
import {
  BarChart3,
  Calendar,
  CircleDollarSign,
  LayoutDashboard,
  Users,
} from "lucide-react";

// --- Dados Mock (Fictícios) para o Dashboard ---
const mockDashboardData = {
  sessionsToday: { completed: 3, total: 4 },
  netRevenue: 2150.0,
  revenueChange: 0.12, // +12%
  avgAttendance: 0.87, // 87%
  urgentTasks: 3,
  students: [
    { id: 1, name: "João da Silva", goal: "Perder 5kg", progress: 0.75, workoutsCompleted: 4, workoutsTotal: 5, avatar: "joao.png" },
    { id: 2, name: "Ana Lúcia", goal: "Ganhar Massa", progress: 0.9, workoutsCompleted: 5, workoutsTotal: 5, avatar: "ana.png" },
    { id: 3, name: "Pedro Rocha", goal: "Aumentar Força", progress: 0.5, workoutsCompleted: 3, workoutsTotal: 4, avatar: "pedro.png" },
    { id: 4, name: "Maria Santos", goal: "Flexibilidade", progress: 0.3, workoutsCompleted: 2, workoutsTotal: 5, avatar: "maria.png" },
  ],
  financial: { inTime: 0.88, overdue: 0.12, overdueClient: "Maria Santos", nextDue: "Pedro Rocha" },
};

// --- Componentes Reutilizáveis do Dashboard ---

interface MetricCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, description, icon }) => (
  <div className="bg-white p-4 rounded-lg shadow-md flex-1 min-w-[200px]">
    <div className="flex items-center justify-between text-gray-500 mb-2"> 
      <h3 className="uppercase text-sm font-medium">{title}</h3>
      <div className="text-orange-500">{icon}</div>
    </div>
    <p className="text-3xl font-bold text-gray-900">{value}</p>
    <p className={`text-sm mt-1 ${description.includes("+") ? "text-green-600" : "text-gray-500"}`}>{description}</p>
  </div>
);

interface StudentCardProps {
  student: (typeof mockDashboardData.students)[0];
}

const StudentCard: React.FC<StudentCardProps> = ({ student }) => (
  <div className="flex items-center bg-white p-4 my-2 rounded-lg shadow-sm hover:shadow-md transition duration-200">
    <div className="w-12 h-12 rounded-full bg-gray-300 mr-4 flex-shrink-0">
      {/* <img src={student.avatar} alt={student.name} className="w-full h-full rounded-full object-cover" /> */}
    </div>
    <div className="flex-grow">
      <h4 className="text-lg font-semibold text-gray-800">{student.name}</h4>
      <p className="text-sm text-gray-500">Meta: {student.goal}</p>
      <div className="w-full bg-gray-200 rounded-full h-2.5 mt-1">
        <div className="bg-orange-500 h-2.5 rounded-full" style={{ width: `${student.progress * 100}%` }}></div>
      </div>
    </div>
    <div className="text-right ml-4 flex-shrink-0">
      <p className="text-sm font-medium text-blue-600">{Math.round(student.progress * 100)}%</p>
      <p className="text-xs text-gray-500">{student.workoutsCompleted}/{student.workoutsTotal} Treinos</p>
    </div>
    <button className="ml-4 p-2 bg-gray-100 rounded-full hover:bg-orange-100 text-orange-500">
      <span className="text-xl">→</span>
    </button>
  </div>
);

const FinancialSummary: React.FC = () => (
  <div className="bg-gray-800 p-6 rounded-lg shadow-xl text-white h-full">
    <h2 className="text-xl font-bold mb-6 border-b border-gray-700 pb-2 text-orange-400">VISÃO GERAL FINANCEIRA</h2>
    <p className="text-gray-400">Receita Líquida Mensal:</p>
    <p className="text-4xl font-extrabold mb-6">R$ {mockDashboardData.netRevenue.toFixed(2).replace(".", ",")}</p>
    <div className="mb-8">
      <p className="text-sm font-semibold mb-2">Evolução (Últimos 6 Meses)</p>
      <div className="h-20 bg-gray-700 rounded-lg flex items-center justify-center text-gray-500">Gráfico de Linhas (Fictício)</div>
    </div>
    <div className="mb-6">
      <p className="text-sm font-semibold mb-2">Status de Pagamento</p>
      <div className="flex space-x-2 h-6">
        <div className="bg-green-500 rounded-lg" style={{ width: `${mockDashboardData.financial.inTime * 100}%` }} title={`${Math.round(mockDashboardData.financial.inTime * 100)}% em Dia`}></div>
        <div className="bg-red-500 rounded-lg" style={{ width: `${mockDashboardData.financial.overdue * 100}%` }} title={`${Math.round(mockDashboardData.financial.overdue * 100)}% Atrasado`}></div>
      </div>
    </div>
    <div className="text-sm mt-4">
      <p className="font-semibold text-red-400">Atrasado: {mockDashboardData.financial.overdueClient}</p>
      <p className="font-semibold text-yellow-400">Próx. Vencimento: {mockDashboardData.financial.nextDue}</p>
    </div>
  </div>
);

const TaskList: React.FC = () => (
  <div className="bg-white p-6 rounded-lg shadow-xl mt-6">
    <h2 className="text-xl font-bold mb-4 border-b pb-2 text-gray-800">PENDÊNCIAS ADMINISTRATIVAS</h2>
    <ul className="space-y-3">
      <li className="flex items-center text-red-600 font-medium">
        <span className="mr-2">⚠️</span>
        <strong>URGENTE:</strong> Responder {mockDashboardData.urgentTasks} Mensagens no Chat.
      </li>
      <li className="flex items-center text-blue-600">
        <span className="mr-2">📄</span>
        Revisar Ficha de Treino da Ana Lúcia.
      </li>
      <li className="flex items-center text-orange-600">
        <span className="mr-2">💲</span>
        Enviar Lembrete para Maria Santos.
      </li>
    </ul>
  </div>
);

const PersonalDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const { students, sessionsToday, netRevenue, revenueChange, avgAttendance, urgentTasks } = mockDashboardData;
  const formattedRevenueChange = `${revenueChange > 0 ? "+" : ""}${Math.round(revenueChange * 100)}%`;

  return (
    <div className="grid grid-cols-[256px_1fr] h-screen bg-gray-100 font-sans">
      <Sidebar onLogout={onLogout} />

      {/* Conteúdo Principal */}
      <main className="flex flex-col overflow-hidden">
        <Navbar />

        {/* Área de conteúdo com scroll */}
        <div className="p-6 overflow-y-auto">
          {/* ÁREA SUPERIOR: METAS E ATIVIDADES */}
          <div className="flex flex-wrap gap-4 mb-8">
            <MetricCard title="SESSÕES HOJE" value={`${sessionsToday.completed}/${sessionsToday.total}`} description="Agendadas / Concluídas" icon={<Calendar size={24} />} />
            <MetricCard title="RECEITA LÍQUIDA" value={`R$ ${netRevenue.toFixed(2).replace(".", ",")}`} description={`${formattedRevenueChange} em relação ao mês passado`} icon={<CircleDollarSign size={24} />} />
            <MetricCard title="ASSIDUIDade MÉDIA" value={`${Math.round(avgAttendance * 100)}%`} description="Média de comparecimento (Semanal)" icon={<BarChart3 size={24} />} />
            <MetricCard title="ALUNOS ATIVOS" value={students.length} description="Total de alunos na plataforma" icon={<Users size={24} />} />
          </div>
          {/* LAYOUT PRINCIPAL: ALUNOS (Esquerda) e FINANCEIRO/ADMIN (Direita) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* COLUNA ESQUERDA: ALUNOS */}
            <div className="lg:col-span-2">
              <h3 className="text-xl font-bold mb-4 text-gray-700">MEUS ALUNOS ATIVOS</h3>
              <div className="space-y-3">
                {students.map((student) => (
                  <StudentCard key={student.id} student={student} />
                ))}
              </div>
            </div>

            {/* COLUNA DIREITA: FINANCEIRO E ADMIN */}
            <div className="lg:col-span-1">
              <FinancialSummary />
              <TaskList />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PersonalDashboard;