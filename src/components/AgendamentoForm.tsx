import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Upload, X, Info, Calendar as CalendarIcon, MapPin, Package, AlertCircle } from 'lucide-react';
import { ConfirmacaoModal } from './ConfirmacaoModal';
import type { Page, Agendamento, Calendario } from '../App';

interface AgendamentoFormProps {
  onNavigate: (page: Page) => void;
  onSubmit: (agendamento: Omit<Agendamento, 'id' | 'createdAt' | 'status'>) => void;
  calendarios: Calendario[];
}

export function AgendamentoForm({ onNavigate, onSubmit, calendarios }: AgendamentoFormProps) {
  const [step, setStep] = useState(1);
  // Estado para controlar o modal de confirmação
  const [showConfirmacao, setShowConfirmacao] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    endereco: '',
    bairro: '',
    tiposResiduos: [] as string[],
    foto: '',
    data: '',
    hora: '08:00'
  });

  const tiposResiduos = [
    'Móveis (sofás, cadeiras, mesas)',
    'Eletrodomésticos (geladeira, fogão, máquina de lavar)',
    'Eletrônicos (TV, computador, impressora)',
    'Entulho (madeira, cimento, tijolos)',
    'Colchões e estofados',
    'Outros'
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleTipoResiduoToggle = (tipo: string) => {
    const current = formData.tiposResiduos;
    if (current.includes(tipo)) {
      setFormData({ ...formData, tiposResiduos: current.filter(t => t !== tipo) });
    } else {
      setFormData({ ...formData, tiposResiduos: [...current, tipo] });
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleInputChange('foto', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    onSubmit(formData);
    // Mostra o modal de confirmação no centro da tela
    setShowConfirmacao(true);
  };

  // Função para fechar o modal e voltar para a landing page
  const handleCloseConfirmacao = () => {
    setShowConfirmacao(false);
    onNavigate('landing');
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.nome && formData.telefone && formData.email;
      case 2:
        return formData.endereco && formData.bairro && formData.tiposResiduos.length > 0;
      case 3:
        return formData.data && formData.hora;
      default:
        return false;
    }
  };

  const getSuggestedDates = () => {
    const calendario = calendarios.find(c => c.bairro === formData.bairro);
    if (!calendario) return [];
    return calendario.datas.filter(date => new Date(date) > new Date());
  };

  const stepTitles = [
    { title: 'Seus Dados', icon: <Info size={20} /> },
    { title: 'Endereço e Resíduo', icon: <MapPin size={20} /> },
    { title: 'Data e Horário', icon: <CalendarIcon size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 text-[#388E3C] hover:text-[#2E7D32] transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Voltar ao Início</span>
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {step < 4 && (
          <>
            {/* Header Info */}
            <div className="text-center mb-12">
              <h1 className="text-[#212121] mb-4">Agendar Coleta de Cata-Bagulho</h1>
              <p className="text-gray-600 text-lg">
                Preencha as informações abaixo para solicitar sua coleta gratuita
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-md ${
                          s < step
                            ? 'bg-[#388E3C] text-white'
                            : s === step
                            ? 'bg-[#388E3C] text-white ring-4 ring-[#E8F5E9]'
                            : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        {s < step ? <Check size={24} /> : stepTitles[s - 1].icon}
                      </div>
                      <div className="mt-3 text-center">
                        <p className={`text-sm ${s <= step ? 'text-[#388E3C]' : 'text-gray-400'}`}>
                          Passo {s}
                        </p>
                        <p className={`text-xs mt-1 ${s <= step ? 'text-gray-700' : 'text-gray-400'}`}>
                          {stepTitles[s - 1].title}
                        </p>
                      </div>
                    </div>
                    {s < 3 && (
                      <div
                        className={`flex-1 h-1 mx-4 transition-all ${
                          s < step ? 'bg-[#388E3C]' : 'bg-gray-200'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Important Notice */}
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg mb-8 shadow-sm">
              <div className="flex items-start gap-4">
                <Info size={24} className="text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-[#212121] mb-2">
                    <strong>📅 Importante sobre o agendamento:</strong>
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Quando você faz o agendamento <strong>hoje</strong>, a coleta será realizada na 
                    <strong className="text-blue-600"> próxima data disponível</strong> no calendário do seu bairro. 
                    Consulte as datas disponíveis na etapa de confirmação.
                  </p>
                </div>
              </div>
            </div>

            {/* Form Content */}
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
              {step === 1 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                      <Info size={20} className="text-[#388E3C]" />
                    </div>
                    <div>
                      <h2 className="text-[#212121]">Dados para Contato</h2>
                      <p className="text-sm text-gray-600">Precisamos dessas informações para confirmação</p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-[#212121] mb-2">
                        Nome Completo <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.nome}
                        onChange={(e) => handleInputChange('nome', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                        placeholder="Digite seu nome completo"
                      />
                    </div>

                    <div>
                      <label className="block text-[#212121] mb-2">
                        Telefone com DDD <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.telefone}
                        onChange={(e) => handleInputChange('telefone', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                        placeholder="(00) 00000-0000"
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        💬 Usaremos este número para confirmar a coleta via SMS
                      </p>
                    </div>

                    <div>
                      <label className="block text-[#212121] mb-2">
                        E-mail <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                        placeholder="seu@email.com"
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        📧 Você receberá a confirmação do agendamento por e-mail
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                      <MapPin size={20} className="text-[#388E3C]" />
                    </div>
                    <div>
                      <h2 className="text-[#212121]">Local da Coleta</h2>
                      <p className="text-sm text-gray-600">Onde devemos buscar os resíduos?</p>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-[#212121] mb-2">
                        Endereço Completo <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.endereco}
                        onChange={(e) => handleInputChange('endereco', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                        placeholder="Rua, número, complemento (ex: apto 101)"
                      />
                      <p className="text-xs text-gray-500 mt-2">
                        📍 Deixe os itens na calçada em frente ao endereço
                      </p>
                    </div>

                    <div>
                      <label className="block text-[#212121] mb-2">
                        Bairro <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.bairro}
                        onChange={(e) => handleInputChange('bairro', e.target.value)}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                      >
                        <option value="">Selecione seu bairro</option>
                        {calendarios.map((cal) => (
                          <option key={cal.id} value={cal.bairro}>
                            {cal.bairro}
                          </option>
                        ))}
                      </select>
                      {formData.bairro && (
                        <p className="text-xs text-green-600 mt-2 flex items-center gap-2">
                          <Check size={14} />
                          Serviço disponível neste bairro
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[#212121] mb-3">
                        Tipos de Resíduos <span className="text-red-500">*</span>
                      </label>
                      <p className="text-sm text-gray-600 mb-4">
                        Selecione todos os tipos que você deseja descartar:
                      </p>
                      <div className="space-y-3">
                        {tiposResiduos.map((tipo) => (
                          <label
                            key={tipo}
                            className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                              formData.tiposResiduos.includes(tipo)
                                ? 'border-[#388E3C] bg-[#E8F5E9] shadow-sm'
                                : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={formData.tiposResiduos.includes(tipo)}
                              onChange={() => handleTipoResiduoToggle(tipo)}
                              className="w-5 h-5 text-[#388E3C] rounded focus:ring-[#388E3C] mt-0.5"
                            />
                            <span className="ml-3 text-[#212121]">{tipo}</span>
                          </label>
                        ))}
                      </div>
                      {formData.tiposResiduos.length > 0 && (
                        <div className="mt-4 p-4 bg-[#E8F5E9] rounded-lg">
                          <p className="text-sm text-[#388E3C] flex items-center gap-2">
                            <Check size={16} />
                            <strong>
                              {formData.tiposResiduos.length} tipo{formData.tiposResiduos.length > 1 ? 's' : ''} selecionado{formData.tiposResiduos.length > 1 ? 's' : ''}
                            </strong>
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-[#212121] mb-2">
                        Foto dos Resíduos (Opcional)
                      </label>
                      <p className="text-sm text-gray-600 mb-3">
                        Adicionar uma foto ajuda nossa equipe a se preparar melhor
                      </p>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#388E3C] transition-colors">
                        {formData.foto ? (
                          <div className="relative">
                            <img
                              src={formData.foto}
                              alt="Preview"
                              className="max-h-64 mx-auto rounded-lg shadow-md"
                            />
                            <button
                              onClick={() => handleInputChange('foto', '')}
                              className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 shadow-lg"
                            >
                              <X size={20} />
                            </button>
                          </div>
                        ) : (
                          <label className="cursor-pointer block">
                            <Upload size={40} className="mx-auto text-gray-400 mb-3" />
                            <span className="text-gray-700">Clique para fazer upload da foto</span>
                            <p className="text-xs text-gray-500 mt-2">JPG, PNG ou HEIC até 10MB</p>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handlePhotoUpload}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-[#E8F5E9] rounded-lg flex items-center justify-center">
                      <CalendarIcon size={20} className="text-[#388E3C]" />
                    </div>
                    <div>
                      <h2 className="text-[#212121]">Data e Horário da Coleta</h2>
                      <p className="text-sm text-gray-600">Escolha quando a coleta deve acontecer</p>
                    </div>
                  </div>

                  {/* Alert Box */}
                  <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mb-6">
                    <div className="flex items-start gap-4">
                      <AlertCircle size={24} className="text-yellow-600 flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-[#212121] mb-2">
                          <strong>⏰ Atenção:</strong>
                        </p>
                        <p className="text-gray-700 text-sm leading-relaxed">
                          Ao fazer o agendamento hoje, <strong>a coleta será realizada em um dos próximos dias disponíveis</strong> no 
                          calendário do seu bairro. Escolha a melhor data abaixo e deixe os itens na calçada 
                          <strong> no dia e horário selecionados</strong>.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-[#212121] mb-3">
                        Selecione a Data <span className="text-red-500">*</span>
                      </label>
                      {getSuggestedDates().length > 0 ? (
                        <>
                          <div className="grid gap-3">
                            {getSuggestedDates().slice(0, 5).map((date) => {
                              const dateObj = new Date(date + 'T12:00:00');
                              const isSelected = formData.data === date;
                              return (
                                <button
                                  key={date}
                                  onClick={() => handleInputChange('data', date)}
                                  className={`p-4 border-2 rounded-lg text-left transition-all ${
                                    isSelected
                                      ? 'border-[#388E3C] bg-[#E8F5E9] shadow-md'
                                      : 'border-gray-300 hover:border-[#388E3C] hover:bg-gray-50'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <p className={`${isSelected ? 'text-[#388E3C]' : 'text-[#212121]'}`}>
                                        {dateObj.toLocaleDateString('pt-BR', {
                                          weekday: 'long',
                                          year: 'numeric',
                                          month: 'long',
                                          day: 'numeric'
                                        })}
                                      </p>
                                      <p className="text-sm text-gray-600 mt-1">
                                        Disponível para coleta
                                      </p>
                                    </div>
                                    {isSelected && (
                                      <Check size={24} className="text-[#388E3C]" />
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                          <p className="text-xs text-gray-500 mt-3">
                            💡 Mostrando as próximas datas disponíveis para seu bairro
                          </p>
                        </>
                      ) : (
                        <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-lg">
                          <p className="text-red-800">
                            <strong>Ops!</strong> Não há datas disponíveis para o bairro <strong>{formData.bairro}</strong> no momento.
                          </p>
                          <p className="text-sm text-red-700 mt-2">
                            Entre em contato com a Secretaria de Limpeza Urbana para mais informações.
                          </p>
                        </div>
                      )}
                    </div>

                    {formData.data && (
                      <div>
                        <label className="block text-[#212121] mb-3">
                          Horário da Coleta <span className="text-red-500">*</span>
                        </label>
                        <div className="grid md:grid-cols-2 gap-4">
                          <button
                            onClick={() => handleInputChange('hora', '08:00')}
                            className={`p-6 border-2 rounded-lg text-left transition-all ${
                              formData.hora === '08:00'
                                ? 'border-[#388E3C] bg-[#E8F5E9] shadow-md'
                                : 'border-gray-300 hover:border-[#388E3C] hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-2xl">🌅</span>
                              {formData.hora === '08:00' && (
                                <Check size={24} className="text-[#388E3C]" />
                              )}
                            </div>
                            <p className={`${formData.hora === '08:00' ? 'text-[#388E3C]' : 'text-[#212121]'}`}>
                              Período da Manhã
                            </p>
                            <p className="text-sm text-gray-600 mt-1">Entre 08:00 e 12:00</p>
                          </button>

                          <button
                            onClick={() => handleInputChange('hora', '14:00')}
                            className={`p-6 border-2 rounded-lg text-left transition-all ${
                              formData.hora === '14:00'
                                ? 'border-[#388E3C] bg-[#E8F5E9] shadow-md'
                                : 'border-gray-300 hover:border-[#388E3C] hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-2xl">☀️</span>
                              {formData.hora === '14:00' && (
                                <Check size={24} className="text-[#388E3C]" />
                              )}
                            </div>
                            <p className={`${formData.hora === '14:00' ? 'text-[#388E3C]' : 'text-[#212121]'}`}>
                              Período da Tarde
                            </p>
                            <p className="text-sm text-gray-600 mt-1">Entre 14:00 e 18:00</p>
                          </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-3">
                          ⏰ A coleta será realizada dentro da janela de horário selecionada
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Summary Box */}
                  {formData.data && (
                    <div className="mt-8 bg-gradient-to-br from-[#E8F5E9] to-white p-6 rounded-xl border-2 border-[#81C784] shadow-md">
                      <h4 className="text-[#388E3C] mb-4 flex items-center gap-2">
                        <Package size={20} />
                        <strong>Resumo do Agendamento</strong>
                      </h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">📍 Endereço:</span>
                          <span className="text-[#212121]">{formData.endereco}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">🏘️ Bairro:</span>
                          <span className="text-[#212121]">{formData.bairro}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">📦 Tipo(s):</span>
                          <span className="text-[#212121]">{formData.tiposResiduos.length} item(ns)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">📅 Data:</span>
                          <span className="text-[#212121]">
                            {new Date(formData.data + 'T12:00:00').toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">⏰ Horário:</span>
                          <span className="text-[#212121]">
                            {formData.hora === '08:00' ? 'Manhã (08:00-12:00)' : 'Tarde (14:00-18:00)'}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
                className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-800 hover:bg-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft size={20} />
                Voltar
              </button>
              {step < 3 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  disabled={!isStepValid()}
                  className="flex items-center gap-2 px-8 py-3 bg-[#388E3C] text-white rounded-lg hover:bg-[#2E7D32] disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transition-all"
                >
                  Próximo Passo
                  <ArrowRight size={20} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!isStepValid()}
                  className="flex items-center gap-2 px-8 py-3 bg-[#388E3C] text-white rounded-lg hover:bg-[#2E7D32] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all"
                >
                  <Check size={20} />
                  Confirmar Agendamento
                </button>
              )}
            </div>
          </>
        )}

        {step === 4 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-gradient-to-br from-[#E8F5E9] to-[#81C784] rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
              <Check size={48} className="text-[#388E3C]" />
            </div>
            <h2 className="text-[#212121] mb-4">🎉 Agendamento Confirmado!</h2>
            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
              Sua solicitação foi registrada com sucesso no sistema.<br />
              Você receberá uma confirmação por <strong>e-mail</strong> e <strong>SMS</strong>.
            </p>
            
            <div className="bg-gradient-to-br from-[#E8F5E9] to-white p-8 rounded-xl mb-8 border-2 border-[#81C784] shadow-md">
              <h4 className="text-[#388E3C] mb-6">
                <strong>📋 Informações da Coleta</strong>
              </h4>
              
              <div className="space-y-4 text-left">
                <div className="flex items-start gap-3">
                  <CalendarIcon size={20} className="text-[#388E3C] mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Data da Coleta</p>
                    <p className="text-[#212121]">
                      {new Date(formData.data + 'T12:00:00').toLocaleDateString('pt-BR', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="mt-1">
                    <circle cx="12" cy="12" r="10" stroke="#388E3C" strokeWidth="2"/>
                    <path d="M12 6V12L16 14" stroke="#388E3C" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  <div>
                    <p className="text-sm text-gray-600">Horário Estimado</p>
                    <p className="text-[#212121]">
                      {formData.hora === '08:00' ? 'Manhã (08:00 - 12:00)' : 'Tarde (14:00 - 18:00)'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-[#388E3C] mt-1" />
                  <div>
                    <p className="text-sm text-gray-600">Endereço de Coleta</p>
                    <p className="text-[#212121]">{formData.endereco}</p>
                    <p className="text-gray-600 text-sm">{formData.bairro}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mb-8 text-left">
              <p className="text-[#212121] mb-2">
                <strong>📝 Lembre-se:</strong>
              </p>
              <ul className="text-gray-700 text-sm space-y-2">
                <li>• Deixe os itens na <strong>calçada em frente ao endereço</strong></li>
                <li>• Coloque os resíduos até <strong>às 7h da manhã</strong> do dia agendado</li>
                <li>• Não bloqueie passagem de pedestres</li>
                <li>• Mantenha seu telefone disponível para contato</li>
              </ul>
            </div>

            <button
              onClick={() => onNavigate('landing')}
              className="px-8 py-4 bg-[#388E3C] text-white rounded-lg hover:bg-[#2E7D32] shadow-lg hover:shadow-xl transition-all"
            >
              Voltar ao Início
            </button>
          </div>
        )}
      </div>

      {/* Modal de Confirmação */}
      <ConfirmacaoModal
        isOpen={showConfirmacao}
        onClose={handleCloseConfirmacao}
        formData={formData}
      />
    </div>
  );
}