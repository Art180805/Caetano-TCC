import { useState } from 'react';
import { ArrowLeft, Calendar, Search } from 'lucide-react';
import type { Page, Calendario } from '../App';

interface ConsultaCronogramaProps {
  onNavigate: (page: Page) => void;
  calendarios: Calendario[];
}

export function ConsultaCronograma({ onNavigate, calendarios }: ConsultaCronogramaProps) {
  const [selectedBairro, setSelectedBairro] = useState('');

  const getCalendario = () => {
    return calendarios.find(c => c.bairro === selectedBairro);
  };

  const getFutureDates = (datas: string[]) => {
    const today = new Date();
    return datas.filter(date => new Date(date) >= today).sort();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2 text-[#388E3C] hover:text-[#2E7D32] transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Voltar</span>
          </button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-[#212121] mb-2">Consultar Cronograma de Coleta</h2>
          <p className="text-gray-600">
            Veja as próximas datas de coleta programadas para seu bairro
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <label className="block text-[#212121] mb-4">Selecione seu Bairro</label>
          <div className="flex gap-4">
            <select
              value={selectedBairro}
              onChange={(e) => setSelectedBairro(e.target.value)}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C]"
            >
              <option value="">Escolha um bairro</option>
              {calendarios.map((cal) => (
                <option key={cal.id} value={cal.bairro}>
                  {cal.bairro}
                </option>
              ))}
            </select>
            <button
              className="px-6 py-3 bg-[#81C784] text-white rounded-lg hover:bg-[#66BB6A] flex items-center gap-2"
              disabled={!selectedBairro}
            >
              <Search size={20} />
              Buscar
            </button>
          </div>
        </div>

        {/* Results */}
        {selectedBairro && getCalendario() && (
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <Calendar size={24} className="text-[#388E3C]" />
              <h3 className="text-[#212121]">
                Próximas Coletas - {selectedBairro}
              </h3>
            </div>
            
            {getFutureDates(getCalendario()!.datas).length > 0 ? (
              <div className="space-y-4">
                {getFutureDates(getCalendario()!.datas).map((date, index) => (
                  <div
                    key={date}
                    className="flex items-center justify-between p-4 bg-[#E8F5E9] rounded-lg"
                  >
                    <div>
                      <p className="text-[#212121]">
                        {new Date(date).toLocaleDateString('pt-BR', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Período: Manhã e Tarde
                      </p>
                    </div>
                    {index === 0 && (
                      <span className="px-3 py-1 bg-[#388E3C] text-white text-sm rounded-full">
                        Próxima
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">
                  Não há coletas programadas para este bairro no momento.
                </p>
              </div>
            )}

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Importante:</strong> Coloque os resíduos na calçada até às 7h da manhã do dia programado.
                Não é permitido deixar os materiais na rua antes do dia da coleta.
              </p>
            </div>
          </div>
        )}

        {selectedBairro && !getCalendario() && (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <p className="text-gray-600">
              Não há cronograma cadastrado para este bairro.
            </p>
          </div>
        )}

        {!selectedBairro && (
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="text-center py-8">
              <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600">
                Selecione um bairro para visualizar o cronograma de coleta
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
