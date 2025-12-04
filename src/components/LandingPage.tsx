import { Calendar, FileText, AlertTriangle, LogIn, Recycle, ArrowRight } from 'lucide-react';
import type { Page } from '../App';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* header fixo - fica sempre visivel no topo */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* logo + nome */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#388E3C] rounded-full flex items-center justify-center">
                <Recycle size={20} className="text-white" />
              </div>
              <span className="text-[#212121]">Cata-Bagulho Digital</span>
            </div>
            
            {/* botao de login pros gestores */}
            <button
              onClick={() => onNavigate('login')}
              className="flex items-center gap-2 px-4 py-2 text-[#388E3C] hover:bg-[#E8F5E9] rounded-lg transition-colors"
            >
              <LogIn size={18} />
              <span className="text-sm">Área Restrita</span>
            </button>
          </div>
        </div>
      </header>

      {/* hero - primeira coisa que a galera ve quando entra */}
      <section className="pt-20 pb-32 bg-gradient-to-b from-[#f8fdf8] to-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          {/* badge chamativo dizendo que eh gratis */}
          <div className="inline-block px-4 py-1.5 bg-[#E8F5E9] rounded-full mb-8">
            <span className="text-sm text-[#388E3C]">Serviço 100% Gratuito</span>
          </div>
          
          <h1 className="text-[#212121] mb-6 text-4xl md:text-5xl">
            Descarte de Resíduos<br />
            Volumosos Simplificado
          </h1>
          
          <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
            Agende a coleta de móveis velhos, eletrodomésticos e entulho<br />
            sem sair de casa. Rápido, fácil e gratuito.
          </p>
          
          {/* botao principal - CTA */}
          <button
            onClick={() => onNavigate('agendamento')}
            className="inline-flex items-center gap-2 bg-[#388E3C] text-white px-8 py-4 rounded-xl hover:bg-[#2E7D32] transition-all shadow-lg hover:shadow-xl"
          >
            Agendar Coleta Grátis
            <ArrowRight size={20} />
          </button>
          
          {/* mostra que eh rapidao */}
          <p className="text-sm text-gray-500 mt-4">
            Leva apenas 3 minutos
          </p>
        </div>
      </section>

      {/* como funciona - explica em 3 passos simples */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[#212121] mb-3 text-3xl">Como Funciona</h2>
            <p className="text-gray-600">Simples assim</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#388E3C] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl shadow-lg">
                1
              </div>
              <h3 className="text-[#212121] mb-3">Preencha o Formulário</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Informe seus dados e o endereço onde os resíduos serão coletados
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#388E3C] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl shadow-lg">
                2
              </div>
              <h3 className="text-[#212121] mb-3">Escolha a Data</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Selecione uma data disponível no calendário do seu bairro
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#81C784] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-2xl shadow-lg">
                3
              </div>
              <h3 className="text-[#212121] mb-3">Aguarde a Coleta</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Deixe os itens na calçada no dia marcado e pronto!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* cards dos servicos */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[#212121] mb-3 text-3xl">Nossos Serviços</h2>
            <p className="text-gray-600">Escolha o que você precisa</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* agendamento */}
            <button
              onClick={() => onNavigate('agendamento')}
              className="bg-white p-8 rounded-2xl text-left hover:shadow-xl transition-all group border border-gray-100"
            >
              <div className="w-12 h-12 bg-[#E8F5E9] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#388E3C] transition-colors">
                <Calendar size={24} className="text-[#388E3C] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-[#212121] mb-3">Agendar Coleta</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Solicite a coleta de resíduos volumosos
              </p>
            </button>

            {/* cronograma */}
            <button
              onClick={() => onNavigate('cronograma')}
              className="bg-white p-8 rounded-2xl text-left hover:shadow-xl transition-all group border border-gray-100"
            >
              <div className="w-12 h-12 bg-[#E8F5E9] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#388E3C] transition-colors">
                <FileText size={24} className="text-[#388E3C] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-[#212121] mb-3">Ver Cronograma</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Consulte as datas de coleta do seu bairro
              </p>
            </button>

            {/* denuncias */}
            <button
              onClick={() => onNavigate('denuncias')}
              className="bg-white p-8 rounded-2xl text-left hover:shadow-xl transition-all group border border-gray-100"
            >
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#F44336] transition-colors">
                <AlertTriangle size={24} className="text-[#F44336] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-[#212121] mb-3">Fazer Denúncia</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Reporte descarte irregular de resíduos
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* o que coletamos */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-[#212121] mb-3 text-3xl">O Que Coletamos</h2>
            <p className="text-gray-600">Resíduos volumosos aceitos</p>
          </div>
          
          {/* lista de badges com os tipos */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {[
              'Móveis',
              'Eletrodomésticos',
              'Eletrônicos',
              'Colchões',
              'Entulho',
              'Madeiras'
            ].map((item) => (
              <span
                key={item}
                className="px-6 py-3 bg-[#E8F5E9] text-[#388E3C] rounded-full text-sm"
              >
                {item}
              </span>
            ))}
          </div>
          
          {/* disclaimer do que NAO aceitamos */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong className="text-[#212121]">Não coletamos:</strong> Lixo doméstico comum, 
              resíduos hospitalares, produtos químicos, pneus ou materiais perigosos.
            </p>
          </div>
        </div>
      </section>

      {/* cta final - ultima chance de converter */}
      <section className="py-20 bg-[#388E3C]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-white mb-6 text-3xl">
            Pronto para Agendar?
          </h2>
          <p className="text-white/90 mb-8 text-lg">
            Faça o descarte correto e contribua para uma cidade mais limpa
          </p>
          <button
            onClick={() => onNavigate('agendamento')}
            className="inline-flex items-center gap-2 bg-white text-[#388E3C] px-8 py-4 rounded-xl hover:bg-gray-50 transition-all shadow-lg"
          >
            Agendar Agora
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* footer */}
      <footer className="bg-[#212121] text-white py-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#388E3C] rounded-full flex items-center justify-center">
                  <Recycle size={16} className="text-white" />
                </div>
                <span className="text-sm">Cata-Bagulho Digital</span>
              </div>
              <p className="text-gray-400 text-sm">
                Gestão inteligente de coleta de resíduos volumosos
              </p>
            </div>
            
            <div>
              <h4 className="text-sm mb-3">Serviços</h4>
              <div className="space-y-2 text-sm">
                <button 
                  onClick={() => onNavigate('agendamento')} 
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Agendar Coleta
                </button>
                <button 
                  onClick={() => onNavigate('cronograma')} 
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Ver Cronograma
                </button>
                <button 
                  onClick={() => onNavigate('denuncias')} 
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Fazer Denúncia
                </button>
              </div>
            </div>

            <div>
              <h4 className="text-sm mb-3">Precisa de Ajuda?</h4>
              <p className="text-gray-400 text-sm">
                Entre em contato com a<br />
                Secretaria de Limpeza Urbana
              </p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-6 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 Cata-Bagulho Digital
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}