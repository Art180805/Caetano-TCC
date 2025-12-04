import { useState } from 'react';
import { LogOut, MapPin, CheckCircle, Clock, Phone, Calendar, Package, TrendingUp } from 'lucide-react';
import type { Page, Agendamento } from '../App';

interface DashboardEmpresaProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
  agendamentos: Agendamento[];
  onUpdateStatus: (id: string, status: 'pendente' | 'concluido') => void;
  userData?: any;
}

export function DashboardEmpresa({
  onNavigate,
  onLogout,
  agendamentos,
  onUpdateStatus,
  userData
}: DashboardEmpresaProps) {
  // Data selecionada - começa com hoje
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Filtra agendamentos do dia selecionado
  const agendamentosDoDia = agendamentos.filter(a => a.data === selectedDate);
  const pendentes = agendamentosDoDia.filter(a => a.status === 'pendente');
  const concluidos = agendamentosDoDia.filter(a => a.status === 'concluido');
  
  // Calcula o progresso percentual do dia
  const progressoPorcentagem = agendamentosDoDia.length > 0 
    ? Math.round((concluidos.length / agendamentosDoDia.length) * 100) 
    : 0;

  // Pega todas as datas que têm agendamentos (para sugerir ao usuário)
  const datasDisponiveis = [...new Set(agendamentos.map(a => a.data))].sort();

  // Agrupa agendamentos pendentes por bairro
  // Isso otimiza a rota - a empresa vai num bairro e faz todas as coletas de lá
  const getRotaOtimizada = () => {
    const byBairro: Record<string, Agendamento[]> = {};
    pendentes.forEach(a => {
      if (!byBairro[a.bairro]) {
        byBairro[a.bairro] = [];
      }
      byBairro[a.bairro].push(a);
    });
    return byBairro;
  };

  // Helper para formatar datas
  const formatDateBR = (dateString: string) => {
    const date = new Date(dateString + 'T12:00:00');
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#388E3C] rounded-full flex items-center justify-center shadow-md">
                <Package size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-[#212121] text-lg">Operações de Coleta</h1>
                <p className="text-sm text-gray-600">
                  {userData?.nome ? `${userData.nome}` : 'Dashboard da Empresa'}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Date Selector */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
              <Calendar size={20} className="text-[#388E3C]" />
            </div>
            <div>
              <label className="block text-[#212121] mb-1">Data de Coleta</label>
              <p className="text-sm text-gray-600">Selecione o dia para visualizar as tarefas</p>
            </div>
          </div>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full md:w-auto px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
          />
          {datasDisponiveis.length > 0 && agendamentosDoDia.length === 0 && (
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
              <p className="text-sm text-[#212121] mb-3">
                <strong>📅 Datas com agendamentos:</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                {datasDisponiveis.map(data => (
                  <button
                    key={data}
                    onClick={() => setSelectedDate(data)}
                    className="px-4 py-2 bg-[#388E3C] text-white rounded-lg text-sm hover:bg-[#2E7D32] transition-colors shadow-sm"
                  >
                    {new Date(data + 'T12:00:00').toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'short'
                    })}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-[#388E3C]">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                <Package size={24} className="text-[#388E3C]" />
              </div>
            </div>
            <p className="text-3xl text-[#212121] mb-1">{agendamentosDoDia.length}</p>
            <p className="text-sm text-gray-600">Total do Dia</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-yellow-400">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center">
                <Clock size={24} className="text-yellow-600" />
              </div>
            </div>
            <p className="text-3xl text-[#212121] mb-1">{pendentes.length}</p>
            <p className="text-sm text-gray-600">Pendentes</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-[#81C784]">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                <CheckCircle size={24} className="text-[#81C784]" />
              </div>
            </div>
            <p className="text-3xl text-[#212121] mb-1">{concluidos.length}</p>
            <p className="text-sm text-gray-600">Concluídos</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-blue-400">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <TrendingUp size={24} className="text-blue-600" />
              </div>
            </div>
            <p className="text-3xl text-[#212121] mb-1">{progressoPorcentagem}%</p>
            <p className="text-sm text-gray-600">Progresso</p>
          </div>
        </div>

        {/* Progress Bar */}
        {agendamentosDoDia.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-gray-600">Progresso do Dia</p>
              <p className="text-sm text-[#388E3C]">
                {concluidos.length} de {agendamentosDoDia.length} concluídos
              </p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-[#388E3C] to-[#81C784] h-3 rounded-full transition-all duration-500"
                style={{ width: `${progressoPorcentagem}%` }}
              />
            </div>
          </div>
        )}

        {/* Lista de Tarefas */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
              <MapPin size={20} className="text-[#388E3C]" />
            </div>
            <div>
              <h2 className="text-[#212121]">Rota de Coleta</h2>
              <p className="text-sm text-gray-600">Tarefas organizadas por bairro</p>
            </div>
          </div>

          {Object.keys(getRotaOtimizada()).length > 0 ? (
            <>
              {Object.entries(getRotaOtimizada()).map(([bairro, bairroAgendamentos]) => (
                <div key={bairro} className="mb-8 last:mb-0">
                  <div className="bg-gradient-to-r from-[#E8F5E9] to-white p-5 rounded-xl mb-4 border-l-4 border-[#388E3C]">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-[#388E3C]">📍 {bairro}</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {bairroAgendamentos.length} coleta{bairroAgendamentos.length !== 1 ? 's' : ''} pendente{bairroAgendamentos.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {bairroAgendamentos.map((agendamento, index) => (
                      <div
                        key={agendamento.id}
                        className="border-2 border-gray-200 rounded-xl p-5 hover:border-[#388E3C] hover:shadow-md transition-all bg-gradient-to-br from-white to-gray-50"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 bg-[#388E3C] text-white rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="text-[#212121] mb-1">{agendamento.nome}</h4>
                                <p className="text-gray-600 flex items-center gap-2">
                                  <MapPin size={16} />
                                  {agendamento.endereco}
                                </p>
                              </div>
                              <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                                ⏳ Pendente
                              </span>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                              <div className="flex items-center gap-2 text-sm bg-gray-50 p-3 rounded-lg">
                                <Phone size={16} className="text-[#388E3C]" />
                                <span className="text-gray-700">{agendamento.telefone}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm bg-gray-50 p-3 rounded-lg">
                                <Clock size={16} className="text-[#388E3C]" />
                                <span className="text-gray-700">
                                  {agendamento.hora === '08:00' ? '🌅 Manhã (08:00 - 12:00)' : '☀️ Tarde (14:00 - 18:00)'}
                                </span>
                              </div>
                            </div>

                            <div className="bg-[#E8F5E9] p-4 rounded-lg mb-4">
                              <p className="text-sm text-[#388E3C] mb-2">
                                <strong>📦 Tipos de Resíduo:</strong>
                              </p>
                              <ul className="space-y-1">
                                {agendamento.tiposResiduos.map((tipo, idx) => (
                                  <li key={idx} className="text-[#212121] text-sm">• {tipo}</li>
                                ))}
                              </ul>
                            </div>

                            {agendamento.foto && (
                              <div className="mb-4">
                                <p className="text-sm text-gray-600 mb-2">Foto do resíduo:</p>
                                <img
                                  src={agendamento.foto}
                                  alt="Foto do resíduo"
                                  className="w-full max-h-48 object-cover rounded-lg border-2 border-gray-200"
                                />
                              </div>
                            )}

                            <button
                              onClick={() => onUpdateStatus(agendamento.id, 'concluido')}
                              className="w-full py-3 bg-[#388E3C] text-white rounded-lg hover:bg-[#2E7D32] flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                            >
                              <CheckCircle size={20} />
                              Marcar como Concluído
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          ) : (
            <div className="text-center py-16">
              {agendamentosDoDia.length === 0 ? (
                <>
                  <Calendar size={64} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600 mb-2">Não há coletas agendadas para esta data</p>
                  <p className="text-sm text-gray-500">Selecione outra data ou aguarde novos agendamentos</p>
                </>
              ) : (
                <>
                  <CheckCircle size={64} className="mx-auto text-[#388E3C] mb-4" />
                  <p className="text-[#388E3C] mb-2">🎉 Parabéns!</p>
                  <p className="text-gray-600">Todas as coletas do dia foram concluídas com sucesso!</p>
                </>
              )}
            </div>
          )}
        </div>

        {/* Concluídos */}
        {concluidos.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                <CheckCircle size={20} className="text-[#388E3C]" />
              </div>
              <div>
                <h2 className="text-[#212121]">Coletas Concluídas</h2>
                <p className="text-sm text-gray-600">{concluidos.length} coleta(s) finalizada(s) hoje</p>
              </div>
            </div>

            <div className="space-y-3">
              {concluidos.map((agendamento) => (
                <div
                  key={agendamento.id}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-[#E8F5E9] to-white rounded-lg border-l-4 border-[#388E3C]"
                >
                  <div>
                    <p className="text-[#212121]">{agendamento.nome}</p>
                    <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                      <MapPin size={14} />
                      {agendamento.endereco}
                    </p>
                  </div>
                  <CheckCircle size={24} className="text-[#388E3C]" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}