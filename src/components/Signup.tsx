import { useState } from 'react';
import { ArrowLeft, UserPlus, Shield, Truck, Eye, EyeOff } from 'lucide-react';
import type { Page } from '../App';
import { authAPI } from '../services/api';

interface SignupProps {
  onNavigate: (page: Page) => void;
}

export function Signup({ onNavigate }: SignupProps) {
  const [userType, setUserType] = useState<'governo' | 'empresa'>('governo');
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // validacoes basicas
    if (formData.password !== formData.confirmPassword) {
      setError('As senhas não coincidem');
      return;
    }

    if (formData.password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    setLoading(true);
    
    try {
      await authAPI.signup(formData.email, formData.password, userType, formData.nome);
      setSuccess(true);
      
      // redireciona pro login em 2 segundos
      setTimeout(() => {
        onNavigate('login');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Erro ao criar conta');
    } finally {
      setLoading(false);
    }
  };

  // tela de sucesso - mostra spinner e redireciona
  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-white flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center mx-auto mb-6">
            <UserPlus size={40} className="text-[#388E3C]" />
          </div>
          <h2 className="text-[#212121] mb-4">Conta Criada com Sucesso!</h2>
          <p className="text-gray-600 mb-6">
            Sua conta foi criada. Redirecionando para a página de login...
          </p>
          <div className="w-8 h-8 border-4 border-[#388E3C] border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-white">
      {/* header com botao voltar */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => onNavigate('login')}
            className="flex items-center gap-2 text-[#388E3C] hover:text-[#2E7D32] transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Voltar ao Login</span>
          </button>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-center gap-3 mb-8">
            <UserPlus size={24} className="text-[#388E3C]" />
            <h2 className="text-[#212121]">Criar Nova Conta</h2>
          </div>

          {/* escolhe tipo de conta */}
          <div className="mb-6">
            <label className="block text-[#212121] mb-3">Tipo de Conta</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setUserType('governo')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  userType === 'governo'
                    ? 'border-[#388E3C] bg-[#E8F5E9]'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Shield size={24} className={`mx-auto mb-2 ${userType === 'governo' ? 'text-[#388E3C]' : 'text-gray-400'}`} />
                <p className="text-[#212121]">Governo</p>
                <p className="text-xs text-gray-600 mt-1">Gestor Municipal</p>
              </button>
              <button
                type="button"
                onClick={() => setUserType('empresa')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  userType === 'empresa'
                    ? 'border-[#388E3C] bg-[#E8F5E9]'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Truck size={24} className={`mx-auto mb-2 ${userType === 'empresa' ? 'text-[#388E3C]' : 'text-gray-400'}`} />
                <p className="text-[#212121]">Empresa</p>
                <p className="text-xs text-gray-600 mt-1">Executor de Coleta</p>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* mostra erro se tiver */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-[#212121] mb-2">Nome Completo / Razão Social</label>
              <input
                type="text"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                placeholder={userType === 'governo' ? 'Ex: João Silva' : 'Ex: Empresa Coletora LTDA'}
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-[#212121] mb-2">E-mail</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                placeholder="seu@email.com"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-[#212121] mb-2">Senha</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                  placeholder="Mínimo 6 caracteres"
                  required
                  disabled={loading}
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[#212121] mb-2">Confirmar Senha</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                placeholder="Digite a senha novamente"
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#388E3C] text-white rounded-lg hover:bg-[#2E7D32] transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Criando conta...
                </>
              ) : (
                <>
                  <UserPlus size={20} />
                  Criar Conta
                </>
              )}
            </button>
          </form>

          {/* aviso sobre demo */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="bg-amber-50 p-4 rounded-lg">
              <p className="text-sm text-gray-700 mb-2">
                <strong>⚠️ Importante</strong>
              </p>
              <p className="text-sm text-gray-600">
                Esta funcionalidade é para demonstração. Em produção, o cadastro seria feito pelo administrador do sistema após validação.
              </p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Já tem uma conta?{' '}
              <button
                onClick={() => onNavigate('login')}
                className="text-[#388E3C] hover:underline"
              >
                Fazer login
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
