import { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner@2.0.3';
import { LandingPage } from './components/LandingPage';
import { AgendamentoForm } from './components/AgendamentoForm';
import { ConsultaCronograma } from './components/ConsultaCronograma';
import { Denuncias } from './components/Denuncias';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { DashboardGoverno } from './components/DashboardGoverno';
import { DashboardEmpresa } from './components/DashboardEmpresa';
import { 
  agendamentosAPI, 
  denunciasAPI, 
  calendariosAPI, 
  authAPI,
  systemAPI 
} from './services/api';

// rotas do sistema - basicamente as telas que o usuario pode acessar
export type Page = 'landing' | 'agendamento' | 'cronograma' | 'denuncias' | 'login' | 'signup' | 'dashboard-governo' | 'dashboard-empresa';

// estrutura de um agendamento - o que a gente guarda quando alguem agenda uma coleta
export interface Agendamento {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  endereco: string;
  bairro: string;
  tiposResiduos: string[]; // array pq pode escolher mais de um tipo
  foto?: string; // opcional, nem todo mundo manda foto
  data: string;
  hora: string;
  status: 'pendente' | 'concluido';
  createdAt: string;
}

// estrutura de uma denuncia - quando reportam descarte irregular
export interface Denuncia {
  id: string;
  descricao: string;
  foto?: string;
  endereco: string;
  createdAt: string;
}

// calendario de coletas por bairro
export interface Calendario {
  id: string;
  bairro: string;
  datas: string[];
}

export default function App() {
  // controla qual tela ta sendo mostrada
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  
  // usuario ta logado ou nao
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // tipo de usuario: governo ou empresa
  const [userType, setUserType] = useState<'governo' | 'empresa' | null>(null);
  
  // dados do sistema
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [denuncias, setDenuncias] = useState<Denuncia[]>([]);
  const [calendarios, setCalendarios] = useState<Calendario[]>([]);
  
  // mostra tela de loading enquanto carrega os dados
  const [loading, setLoading] = useState(true);
  
  // info do usuario logado
  const [userData, setUserData] = useState<any>(null);

  // roda assim que o app abre - carrega tudo que precisa
  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      setLoading(true);
      
      // inicializa o sistema (cria dados padrão se precisar)
      await systemAPI.init();
      
      // ve se ja tem alguem logado
      const session = await authAPI.getSession();
      if (session) {
        const user = await authAPI.getUser(session.access_token);
        setIsAuthenticated(true);
        setUserType(user.tipo);
        setUserData(user);
        // manda direto pro dashboard certo
        setCurrentPage(user.tipo === 'governo' ? 'dashboard-governo' : 'dashboard-empresa');
      }

      // puxa todos os dados do backend
      await loadData();
    } catch (error) {
      console.error('deu ruim ao inicializar:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadData = async () => {
    try {
      // puxa tudo de uma vez pra ser mais rapido
      const [agendamentosData, denunciasData, calendariosData] = await Promise.all([
        agendamentosAPI.listar(),
        denunciasAPI.listar(),
        calendariosAPI.listar(),
      ]);

      setAgendamentos(agendamentosData);
      setDenuncias(denunciasData);
      setCalendarios(calendariosData);
    } catch (error) {
      console.error('erro carregando dados:', error);
    }
  };

  const handleLogin = async (tipo: 'governo' | 'empresa', email: string, password: string) => {
    try {
      const data = await authAPI.signin(email, password);
      const user = await authAPI.getUser(data.session.access_token);
      
      // checa se o tipo ta certo - nao pode governo tentar entrar como empresa
      if (user.tipo !== tipo) {
        throw new Error(`Você está tentando acessar como ${tipo}, mas seu usuário é do tipo ${user.tipo}`);
      }

      setIsAuthenticated(true);
      setUserType(tipo);
      setUserData(user);
      setCurrentPage(tipo === 'governo' ? 'dashboard-governo' : 'dashboard-empresa');
      
      // recarrega os dados
      await loadData();
    } catch (error: any) {
      console.error('erro no login:', error);
      alert(error.message || 'Erro ao fazer login. Verifique suas credenciais.');
      throw error;
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.signout();
      setIsAuthenticated(false);
      setUserType(null);
      setUserData(null);
      setCurrentPage('landing');
    } catch (error) {
      console.error('erro no logout:', error);
    }
  };

  const addAgendamento = async (agendamento: Omit<Agendamento, 'id' | 'createdAt' | 'status'>) => {
    try {
      const newAgendamento = await agendamentosAPI.criar(agendamento);
      setAgendamentos([...agendamentos, newAgendamento]);
      
      // formata a data pra mostrar bonito no toast
      const dataFormatada = new Date(agendamento.data + 'T12:00:00').toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
      });
      
      toast.success('Agendamento Confirmado!', {
        description: `Coleta agendada para ${dataFormatada}. Você receberá confirmação por e-mail e SMS.`,
        duration: 6000,
      });
      
      return newAgendamento;
    } catch (error) {
      console.error('erro criando agendamento:', error);
      toast.error('Erro ao criar agendamento', {
        description: 'Não foi possível completar seu agendamento. Tente novamente.',
      });
      throw error;
    }
  };

  const addDenuncia = async (denuncia: Omit<Denuncia, 'id' | 'createdAt'>) => {
    try {
      const newDenuncia = await denunciasAPI.criar(denuncia);
      setDenuncias([...denuncias, newDenuncia]);
      
      toast.success('Denúncia Registrada!', {
        description: 'Sua denúncia foi registrada e será analisada pela equipe responsável.',
        duration: 5000,
      });
      
      return newDenuncia;
    } catch (error) {
      console.error('erro criando denuncia:', error);
      toast.error('Erro ao registrar denúncia', {
        description: 'Não foi possível registrar sua denúncia. Tente novamente.',
      });
      throw error;
    }
  };

  const updateAgendamentoStatus = async (id: string, status: 'pendente' | 'concluido') => {
    try {
      await agendamentosAPI.atualizarStatus(id, status);
      setAgendamentos(agendamentos.map(a => a.id === id ? { ...a, status } : a));
      
      if (status === 'concluido') {
        toast.success('Coleta Concluída!', {
          description: 'O agendamento foi marcado como concluído com sucesso.',
          duration: 3000,
        });
      }
    } catch (error) {
      console.error('erro atualizando status:', error);
      toast.error('Erro ao atualizar status', {
        description: 'Não foi possível atualizar o status. Tente novamente.',
      });
      throw error;
    }
  };

  const addCalendario = async (calendario: Omit<Calendario, 'id'>) => {
    try {
      const newCalendario = await calendariosAPI.criar(calendario);
      setCalendarios([...calendarios, newCalendario]);
      
      toast.success('Calendário Criado!', {
        description: `Calendário para ${calendario.bairro} foi criado com ${calendario.datas.length} data(s).`,
        duration: 4000,
      });
      
      return newCalendario;
    } catch (error) {
      console.error('erro criando calendario:', error);
      toast.error('Erro ao criar calendário', {
        description: 'Não foi possível criar o calendário. Tente novamente.',
      });
      throw error;
    }
  };

  const updateCalendario = async (id: string, datas: string[]) => {
    try {
      const calendario = calendarios.find(c => c.id === id);
      if (!calendario) return;

      const updated = await calendariosAPI.atualizar(id, { ...calendario, datas });
      setCalendarios(calendarios.map(c => c.id === id ? updated : c));
    } catch (error) {
      console.error('erro atualizando calendario:', error);
      throw error;
    }
  };

  // loading spinner enquanto carrega
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#388E3C] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando sistema...</p>
        </div>
      </div>
    );
  }

  // renderiza a tela certa baseado no currentPage
  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-right" richColors />
      {currentPage === 'landing' && (
        <LandingPage 
          onNavigate={setCurrentPage}
        />
      )}
      {currentPage === 'agendamento' && (
        <AgendamentoForm 
          onNavigate={setCurrentPage}
          onSubmit={addAgendamento}
          calendarios={calendarios}
        />
      )}
      {currentPage === 'cronograma' && (
        <ConsultaCronograma 
          onNavigate={setCurrentPage}
          calendarios={calendarios}
        />
      )}
      {currentPage === 'denuncias' && (
        <Denuncias 
          onNavigate={setCurrentPage}
          onSubmit={addDenuncia}
        />
      )}
      {currentPage === 'login' && !isAuthenticated && (
        <Login 
          onNavigate={setCurrentPage}
          onLogin={handleLogin}
        />
      )}
      {currentPage === 'signup' && !isAuthenticated && (
        <Signup 
          onNavigate={setCurrentPage}
        />
      )}
      {currentPage === 'dashboard-governo' && isAuthenticated && userType === 'governo' && (
        <DashboardGoverno 
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
          agendamentos={agendamentos}
          denuncias={denuncias}
          calendarios={calendarios}
          onAddCalendario={addCalendario}
          onUpdateCalendario={updateCalendario}
          userData={userData}
        />
      )}
      {currentPage === 'dashboard-empresa' && isAuthenticated && userType === 'empresa' && (
        <DashboardEmpresa 
          onNavigate={setCurrentPage}
          onLogout={handleLogout}
          agendamentos={agendamentos}
          onUpdateStatus={updateAgendamentoStatus}
          userData={userData}
        />
      )}
    </div>
  );
}