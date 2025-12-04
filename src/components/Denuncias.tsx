import { useState } from 'react';
import { ArrowLeft, Upload, X, AlertTriangle } from 'lucide-react';
import type { Page, Denuncia } from '../App';

interface DenunciasProps {
  onNavigate: (page: Page) => void;
  onSubmit: (denuncia: Omit<Denuncia, 'id' | 'createdAt'>) => void;
}

export function Denuncias({ onNavigate, onSubmit }: DenunciasProps) {
  const [formData, setFormData] = useState({
    descricao: '',
    endereco: '',
    foto: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setSubmitted(true);
  };

  const isValid = formData.descricao && formData.endereco;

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
        {!submitted ? (
          <>
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle size={28} className="text-[#F44336]" />
                <h2 className="text-[#212121]">Denunciar Descarte Irregular</h2>
              </div>
              <p className="text-gray-600">
                Ajude a manter nossa cidade limpa reportando descartes irregulares de resíduos
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-[#212121] mb-2">Descrição da Denúncia *</label>
                  <textarea
                    value={formData.descricao}
                    onChange={(e) => handleInputChange('descricao', e.target.value)}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#F44336] resize-none"
                    placeholder="Descreva o que você encontrou (tipo de resíduo, quantidade aproximada, há quanto tempo está no local, etc.)"
                  />
                </div>

                <div>
                  <label className="block text-[#212121] mb-2">Endereço/Localização *</label>
                  <input
                    type="text"
                    value={formData.endereco}
                    onChange={(e) => handleInputChange('endereco', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#F44336]"
                    placeholder="Rua, número, ponto de referência ou bairro"
                  />
                </div>

                <div>
                  <label className="block text-[#212121] mb-2">Foto (Opcional mas recomendado)</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    {formData.foto ? (
                      <div className="relative">
                        <img
                          src={formData.foto}
                          alt="Preview"
                          className="max-h-64 mx-auto rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => handleInputChange('foto', '')}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <label className="cursor-pointer">
                        <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                        <span className="text-gray-600">Clique para fazer upload da foto</span>
                        <p className="text-sm text-gray-500 mt-2">
                          Uma foto ajuda nossa equipe a avaliar a situação
                        </p>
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

                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <p className="text-sm text-gray-700">
                    <strong>Atenção:</strong> Denúncias falsas podem gerar multas. 
                    Certifique-se de que as informações fornecidas são verdadeiras e precisas.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={!isValid}
                  className="w-full py-4 bg-[#F44336] text-white rounded-lg hover:bg-[#E53935] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Enviar Denúncia
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle size={40} className="text-[#388E3C]" />
            </div>
            <h2 className="text-[#212121] mb-4">Denúncia Enviada com Sucesso!</h2>
            <p className="text-gray-600 mb-8">
              Obrigado por contribuir com a limpeza da nossa cidade. 
              Sua denúncia será analisada pela equipe responsável.
            </p>
            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <p className="text-sm text-gray-600">
                Você receberá um retorno sobre a denúncia em até 5 dias úteis.
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ descricao: '', endereco: '', foto: '' });
                }}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
              >
                Nova Denúncia
              </button>
              <button
                onClick={() => onNavigate('landing')}
                className="px-6 py-3 bg-[#388E3C] text-white rounded-lg hover:bg-[#2E7D32]"
              >
                Voltar ao Início
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
