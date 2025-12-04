import { CheckCircle, X, Calendar, MapPin, Phone } from 'lucide-react';

interface ConfirmacaoModalProps {
  isOpen: boolean;
  onClose: () => void;
  formData?: {
    nome: string;
    telefone: string;
    email: string;
    endereco: string;
    bairro: string;
    tiposResiduos: string[];
    foto: string;
    data: string;
    hora: string;
  };
}

export function ConfirmacaoModal({ isOpen, onClose, formData }: ConfirmacaoModalProps) {
  // nao renderiza nada se o modal ta fechado
  if (!isOpen || !formData) return null;

  // formata a data pro jeito brasileiro
  const dataFormatada = new Date(formData.data + 'T12:00:00').toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  return (
    <>
      {/* overlay escuro - clica fora pra fechar */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* modal no centro - stopPropagation impede de fechar qnd clica dentro */}
        <div 
          className="bg-white rounded-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* x no canto */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>

          {/* icone verde com check */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center">
              <CheckCircle size={40} className="text-[#388E3C]" />
            </div>
          </div>

          <h2 className="text-center text-[#212121] mb-3 text-2xl">
            Agendamento Confirmado!
          </h2>
          
          <p className="text-center text-gray-600 mb-8">
            Sua coleta foi agendada com sucesso. Você receberá uma confirmação por e-mail e SMS.
          </p>

          {/* card com as info principais */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8 space-y-4">
            <h3 className="text-sm text-gray-600 mb-4">Detalhes do Agendamento:</h3>
            
            <div className="flex items-start gap-3">
              <Calendar size={20} className="text-[#388E3C] mt-0.5" />
              <div>
                <p className="text-sm text-gray-600">Data da Coleta</p>
                <p className="text-[#212121]">{dataFormatada}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={20} className="text-[#388E3C] mt-0.5" />
              <div>
                <p className="text-sm text-gray-600">Endereço</p>
                <p className="text-[#212121]">{formData.endereco}</p>
                <p className="text-sm text-gray-600">{formData.bairro}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={20} className="text-[#388E3C] mt-0.5" />
              <div>
                <p className="text-sm text-gray-600">Telefone de Contato</p>
                <p className="text-[#212121]">{formData.telefone}</p>
              </div>
            </div>
          </div>

          {/* aviso importante */}
          <div className="bg-[#E8F5E9] rounded-lg p-4 mb-6">
            <p className="text-sm text-[#388E3C]">
              <strong>Importante:</strong> No dia marcado, deixe os resíduos na calçada antes das 8h da manhã.
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-[#388E3C] text-white py-3 rounded-xl hover:bg-[#2E7D32] transition-colors"
          >
            Entendi
          </button>
        </div>
      </div>
    </>
  );
}