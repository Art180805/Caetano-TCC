import { useState } from 'react';
import { LogOut, Calendar, Plus, MapPin, AlertTriangle, CheckCircle, Clock, X, TrendingUp, Users, Package } from 'lucide-react';
import type { Page, Agendamento, Denuncia, Calendario } from '../App';

interface DashboardGovernoProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  agendamentos: Agendamento[];
  denuncias: Denuncia[];
  calendarios: Calendario[];
  onAddCalendario: (calendario: Omit<Calendario, 'id'>) => void;
  onUpdateCalendario: (id: string, datas: string[]) => void;
  userData?: any;
}

export function DashboardGoverno({
  onNavigate,
  onLogout,
  agendamentos,
  denuncias,
  calendarios,
  onAddCalendario,
  onUpdateCalendario,
  userData
}: DashboardGovernoProps) {
  // Controla qual aba está ativa (dashboard, calendário, rotas ou denúncias)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'calendario' | 'rotas' | 'denuncias'>('dashboard');
  
  // Controla se o formulário de novo calendário está visível
  const [showAddCalendario, setShowAddCalendario] = useState(false);
  
  // Estado do formulário de novo calendário
  const [newCalendario, setNewCalendario] = useState({
    bairro: '',
    datas: [] as string[]
  });
  
  // Data temporária para adicionar ao calendário
  const [novaData, setNovaData] = useState('');

  // KPIs - métricas importantes do sistema
  // Calculamos isso aqui ao invés de no backend para ser mais rápido
  const totalAgendamentos = agendamentos.length;
  const agendamentosConcluidos = agendamentos.filter(a => a.status === 'concluido').length;
  const agendamentosPendentes = agendamentos.filter(a => a.status === 'pendente').length;
  const taxaConclusao = totalAgendamentos > 0 ? Math.round((agendamentosConcluidos / totalAgendamentos) * 100) : 0;

  // Adiciona uma data ao calendário que está sendo criado
  const handleAddData = () => {
    if (novaData && !newCalendario.datas.includes(novaData)) {
      setNewCalendario({
        ...newCalendario,
        datas: [...newCalendario.datas, novaData].sort() // Sort mantém as datas organizadas
      });
      setNovaData(''); // Limpa o campo para adicionar outra data
    }
  };

  // Remove uma data do calendário em edição
  const handleRemoveData = (dataToRemove: string) => {
    setNewCalendario({
      ...newCalendario,
      datas: newCalendario.datas.filter(d => d !== dataToRemove)
    });
  };

  // Salva o calendário novo no banco de dados
  const handleAddCalendario = () => {
    if (newCalendario.bairro && newCalendario.datas.length > 0) {
      onAddCalendario({
        bairro: newCalendario.bairro,
        datas: newCalendario.datas
      });
      // Reseta o formulário
      setNewCalendario({ bairro: '', datas: [] });
      setShowAddCalendario(false);
    }
  };

  // Formata data do formato ISO para formato brasileiro
  // Ex: "2025-01-15" vira "15/01/2025"
  const formatDateBR = (dateString: string) => {
    const date = new Date(dateString + 'T12:00:00');
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Agrupa agendamentos pendentes por bairro
  // Isso ajuda a montar as rotas de coleta de forma eficiente
  const getPendingByBairro = () => {
    const byBairro: Record<string, Agendamento[]> = {};
    agendamentos.filter(a => a.status === 'pendente').forEach(a => {
      if (!byBairro[a.bairro]) {
        byBairro[a.bairro] = [];
      }
      byBairro[a.bairro].push(a);
    });
    return byBairro;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#388E3C] rounded-full flex items-center justify-center shadow-md">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M19 21H5C4.45 21 4 20.55 4 20V9C4 8.45 4.45 8 5 8H8V6C8 3.79 9.79 2 12 2C14.21 2 16 3.79 16 6V8H19C19.55 8 20 8.45 20 9V20C20 20.55 19.55 21 19 21Z" fill="white"/>
                </svg>
              </div>
              <div>
                <h1 className="text-[#212121] text-lg">Gestão Municipal</h1>
                <p className="text-sm text-gray-600">
                  {userData?.nome ? `${userData.nome}` : 'Dashboard do Governo'}
                </p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 border-b-2 transition-colors ${
                activeTab === 'dashboard'
                  ? 'border-[#388E3C] text-[#388E3C]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Vis��o Geral
            </button>
            <button
              onClick={() => setActiveTab('calendario')}
              className={`py-4 border-b-2 transition-colors ${
                activeTab === 'calendario'
                  ? 'border-[#388E3C] text-[#388E3C]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Calendários
            </button>
            <button
              onClick={() => setActiveTab('rotas')}
              className={`py-4 border-b-2 transition-colors ${
                activeTab === 'rotas'
                  ? 'border-[#388E3C] text-[#388E3C]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Rotas de Coleta
            </button>
            <button
              onClick={() => setActiveTab('denuncias')}
              className={`py-4 border-b-2 transition-colors relative ${
                activeTab === 'denuncias'
                  ? 'border-[#388E3C] text-[#388E3C]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Denúncias
              {denuncias.length > 0 && (
                <span className="absolute -top-1 -right-2 px-2 py-0.5 bg-[#F44336] text-white text-xs rounded-full">
                  {denuncias.length}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <div>
            <div className="mb-8">
              <h2 className="text-[#212121] mb-2">Painel de Controle</h2>
              <p className="text-gray-600">Acompanhe as métricas e atividades do sistema</p>
            </div>
            
            {/* KPI Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-[#388E3C]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                    <Package size={24} className="text-[#388E3C]" />
                  </div>
                  <span className="text-sm text-gray-600">Total</span>
                </div>
                <p className="text-3xl text-[#212121] mb-1">{totalAgendamentos}</p>
                <p className="text-sm text-gray-600">Agendamentos</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-[#81C784]">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                    <CheckCircle size={24} className="text-[#81C784]" />
                  </div>
                  <span className="text-sm text-gray-600">Finalizados</span>
                </div>
                <p className="text-3xl text-[#212121] mb-1">{agendamentosConcluidos}</p>
                <p className="text-sm text-gray-600">Coletas Realizadas</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-yellow-400">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                    <Clock size={24} className="text-yellow-600" />
                  </div>
                  <span className="text-sm text-gray-600">Pendentes</span>
                </div>
                <p className="text-3xl text-[#212121] mb-1">{agendamentosPendentes}</p>
                <p className="text-sm text-gray-600">Aguardando Coleta</p>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-blue-400">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    <TrendingUp size={24} className="text-blue-600" />
                  </div>
                  <span className="text-sm text-gray-600">Taxa</span>
                </div>
                <p className="text-3xl text-[#212121] mb-1">{taxaConclusao}%</p>
                <p className="text-sm text-gray-600">Conclusão</p>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gradient-to-br from-[#E8F5E9] to-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#388E3C] rounded-lg flex items-center justify-center">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <h3 className="text-[#212121]">Bairros Atendidos</h3>
                </div>
                <p className="text-4xl text-[#388E3C] mb-2">{calendarios.length}</p>
                <p className="text-sm text-gray-600">Calendários ativos no sistema</p>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#F44336] rounded-lg flex items-center justify-center">
                    <AlertTriangle size={20} className="text-white" />
                  </div>
                  <h3 className="text-[#212121]">Denúncias Recebidas</h3>
                </div>
                <p className="text-4xl text-[#F44336] mb-2">{denuncias.length}</p>
                <p className="text-sm text-gray-600">Reportes de descarte irregular</p>
              </div>
            </div>

            {/* Recent Agendamentos */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[#212121]">Agendamentos Recentes</h3>
                <span className="text-sm text-gray-600">Últimos 10 registros</span>
              </div>
              {agendamentos.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Data</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Cidadão</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Bairro</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Resíduos</th>
                        <th className="text-left py-3 px-4 text-sm text-gray-600">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {agendamentos.slice(-10).reverse().map((agendamento) => (
                        <tr key={agendamento.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-[#212121]">
                            {formatDateBR(agendamento.data)}
                          </td>
                          <td className="py-3 px-4 text-[#212121]">{agendamento.nome}</td>
                          <td className="py-3 px-4 text-[#212121]">{agendamento.bairro}</td>
                          <td className="py-3 px-4 text-gray-600 text-sm">
                            {agendamento.tiposResiduos[0]}
                            {agendamento.tiposResiduos.length > 1 && ` +${agendamento.tiposResiduos.length - 1}`}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs ${
                                agendamento.status === 'concluido'
                                  ? 'bg-[#E8F5E9] text-[#388E3C]'
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}
                            >
                              {agendamento.status === 'concluido' ? '✓ Concluído' : '⏳ Pendente'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Package size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600">Nenhum agendamento registrado</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'calendario' && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-[#212121] mb-2">Gestão de Calendários</h2>
                <p className="text-gray-600">Configure as datas de coleta por bairro</p>
              </div>
              <button
                onClick={() => setShowAddCalendario(!showAddCalendario)}
                className="flex items-center gap-2 px-6 py-3 bg-[#388E3C] text-white rounded-lg hover:bg-[#2E7D32] shadow-md hover:shadow-lg transition-all"
              >
                <Plus size={20} />
                Novo Calendário
              </button>
            </div>

            {showAddCalendario && (
              <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-200">
                <h3 className="text-[#212121] mb-6">Adicionar Novo Calendário</h3>
                <div className="space-y-5">
                  <div>
                    <label className="block text-[#212121] mb-2">Nome do Bairro</label>
                    <input
                      type="text"
                      value={newCalendario.bairro}
                      onChange={(e) => setNewCalendario({ ...newCalendario, bairro: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                      placeholder="Ex: Centro, Vila Nova, Jardim das Flores"
                    />
                  </div>
                  <div>
                    <label className="block text-[#212121] mb-3">Datas de Coleta</label>
                    <div className="flex gap-2 mb-4">
                      <input
                        type="date"
                        value={novaData}
                        onChange={(e) => setNovaData(e.target.value)}
                        className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                      />
                      <button
                        onClick={handleAddData}
                        disabled={!novaData}
                        className="px-6 py-3 bg-[#81C784] text-white rounded-lg hover:bg-[#66BB6A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                    {newCalendario.datas.length > 0 && (
                      <div className="bg-[#E8F5E9] p-4 rounded-lg">
                        <p className="text-sm text-[#388E3C] mb-3">
                          <strong>{newCalendario.datas.length} data(s) adicionada(s):</strong>
                        </p>
                        <div className="space-y-2">
                          {newCalendario.datas.map((data) => (
                            <div
                              key={data}
                              className="flex items-center justify-between bg-white p-3 rounded border border-[#81C784]"
                            >
                              <span className="text-[#212121]">{formatDateBR(data)}</span>
                              <button
                                onClick={() => handleRemoveData(data)}
                                className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                              >
                                <X size={18} />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button
                      onClick={handleAddCalendario}
                      disabled={!newCalendario.bairro || newCalendario.datas.length === 0}
                      className="px-6 py-3 bg-[#388E3C] text-white rounded-lg hover:bg-[#2E7D32] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
                    >
                      Criar Calendário
                    </button>
                    <button
                      onClick={() => {
                        setShowAddCalendario(false);
                        setNewCalendario({ bairro: '', datas: [] });
                        setNovaData('');
                      }}
                      className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {calendarios.map((calendario) => (
                <div key={calendario.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                      <MapPin size={20} className="text-[#388E3C]" />
                    </div>
                    <h3 className="text-[#212121]">{calendario.bairro}</h3>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600 mb-3">
                      {calendario.datas.length} data(s) programada(s)
                    </p>
                    {calendario.datas.slice(0, 5).map((data) => (
                      <div key={data} className="flex items-center gap-2 text-sm p-2 bg-gray-50 rounded">
                        <Calendar size={16} className="text-[#388E3C]" />
                        <span className="text-gray-700">
                          {formatDateBR(data)}
                        </span>
                      </div>
                    ))}
                    {calendario.datas.length > 5 && (
                      <p className="text-xs text-gray-500 pt-2">
                        + {calendario.datas.length - 5} datas adicionais
                      </p>
                    )}
                  </div>
                </div>
              ))}
              {calendarios.length === 0 && (
                <div className="col-span-full bg-white rounded-xl shadow-sm p-12 text-center">
                  <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600">Nenhum calendário criado ainda</p>
                  <p className="text-sm text-gray-500 mt-2">Clique em "Novo Calendário" para começar</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'rotas' && (
          <div>
            <div className="mb-8">
              <h2 className="text-[#212121] mb-2">Rotas de Coleta</h2>
              <p className="text-gray-600">Agendamentos organizados por bairro para otimizar as rotas</p>
            </div>
            
            <div className="space-y-6">
              {Object.entries(getPendingByBairro()).map(([bairro, bairroAgendamentos]) => (
                <div key={bairro} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-[#E8F5E9]">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                        <MapPin size={24} className="text-[#388E3C]" />
                      </div>
                      <div>
                        <h3 className="text-[#212121]">{bairro}</h3>
                        <p className="text-sm text-gray-600">
                          {bairroAgendamentos.length} coleta{bairroAgendamentos.length !== 1 ? 's' : ''} pendente{bairroAgendamentos.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {bairroAgendamentos.map((agendamento, index) => (
                      <div key={agendamento.id} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div className="w-8 h-8 bg-[#388E3C] text-white rounded-full flex items-center justify-center flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-[#212121] mb-1">{agendamento.endereco}</p>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                            <span>📦 {agendamento.tiposResiduos[0]}{agendamento.tiposResiduos.length > 1 && ` +${agendamento.tiposResiduos.length - 1}`}</span>
                            <span>📞 {agendamento.telefone}</span>
                            <span>📅 {formatDateBR(agendamento.data)}</span>
                            <span>⏰ {agendamento.hora === '08:00' ? 'Manhã' : 'Tarde'}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              {Object.keys(getPendingByBairro()).length === 0 && (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                  <MapPin size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600">Não há agendamentos pendentes no momento</p>
                  <p className="text-sm text-gray-500 mt-2">As rotas aparecerão aqui quando houver coletas agendadas</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'denuncias' && (
          <div>
            <div className="mb-8">
              <h2 className="text-[#212121] mb-2">Denúncias Recebidas</h2>
              <p className="text-gray-600">Reportes de descarte irregular na cidade</p>
            </div>
            
            {denuncias.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {denuncias.map((denuncia) => (
                  <div key={denuncia.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0">
                        <AlertTriangle size={20} className="text-[#F44336]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-gray-500 mb-2">
                          {new Date(denuncia.createdAt).toLocaleDateString('pt-BR', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })} às{' '}
                          {new Date(denuncia.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                        </p>
                        <p className="text-[#212121] mb-2">📍 {denuncia.endereco}</p>
                        <p className="text-gray-700 text-sm leading-relaxed">{denuncia.descricao}</p>
                      </div>
                    </div>
                    {denuncia.foto && (
                      <div className="mt-4">
                        <img
                          src={denuncia.foto}
                          alt="Foto da denúncia"
                          className="w-full h-48 object-cover rounded-lg border border-gray-200"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <AlertTriangle size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600">Nenhuma denúncia recebida</p>
                <p className="text-sm text-gray-500 mt-2">As denúncias dos cidadãos aparecerão aqui</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}