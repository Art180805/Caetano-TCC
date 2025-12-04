import { useState } from 'react';
import { ArrowLeft, LogIn, Shield, Truck, Eye, EyeOff } from 'lucide-react';
import type { Page } from '../App';

interface LoginProps {
  onNavigate: (page: Page) => void;
  onLogin: (type: 'governo' | 'empresa', email: string, password: string) => Promise<void>;
}

export function Login({ onNavigate, onLogin }: LoginProps) {
  const [userType, setUserType] = useState<'governo' | 'empresa'>('governo');
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await onLogin(userType, credentials.email, credentials.password);
    } catch (err: any) {
      setError(err.message || 'Erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-white">
      {/* header com botao voltar */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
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

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* lado esquerdo - info sobre os tipos de acesso */}
          <div className="flex flex-col justify-center">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-[#388E3C] rounded-full flex items-center justify-center">
                  <Shield size={28} className="text-white" />
                </div>
                <h1 className="text-[#212121]">Área Restrita</h1>
              </div>
              <p className="text-gray-600 text-lg">
                Acesso exclusivo para gestores do sistema e empresas executoras de coleta.
              </p>
            </div>

            {/* cards explicativos */}
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-[#388E3C]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield size={24} className="text-[#388E3C]" />
                  </div>
                  <div>
                    <h3 className="text-[#212121] mb-2">Acesso Governo</h3>
                    <p className="text-gray-600 text-sm">
                      Gerencie calendários, visualize rotas, monitore agendamentos e denúncias.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-[#81C784]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E8F5E9] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Truck size={24} className="text-[#388E3C]" />
                  </div>
                  <div>
                    <h3 className="text-[#212121] mb-2">Acesso Empresa</h3>
                    <p className="text-gray-600 text-sm">
                      Visualize sua rota diária, gerencie coletas e dê baixa nas tarefas concluídas.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* lado direito - formulario de login */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-center justify-center gap-3 mb-8">
              <LogIn size={24} className="text-[#388E3C]" />
              <h2 className="text-[#212121]">Entrar no Sistema</h2>
            </div>

            {/* selecao do tipo de usuario */}
            <div className="mb-6">
              <label className="block text-[#212121] mb-3">Tipo de Acesso</label>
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
                  <p className="text-xs text-gray-600 mt-1">Gestor</p>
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
                  <p className="text-xs text-gray-600 mt-1">Executor</p>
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
                <label className="block text-[#212121] mb-2">E-mail</label>
                <input
                  type="email"
                  value={credentials.email}
                  onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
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
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:border-[#388E3C] transition-colors"
                    placeholder="••••••••"
                    required
                    disabled={loading}
                  />
                  {/* botao pra mostrar/esconder senha */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-[#388E3C] rounded focus:ring-[#388E3C]"
                    disabled={loading}
                  />
                  <span className="text-sm text-gray-700">Lembrar-me</span>
                </label>
                <a href="#" className="text-sm text-[#388E3C] hover:underline">
                  Esqueceu a senha?
                </a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#388E3C] text-white rounded-lg hover:bg-[#2E7D32] transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Entrando...
                  </>
                ) : (
                  <>
                    <LogIn size={20} />
                    Entrar no Sistema
                  </>
                )}
              </button>
            </form>

            {/* dica sobre auth real */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700 mb-2">
                  <strong>🔐 Sistema com Autenticação Real</strong>
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  Este sistema usa Supabase Auth. Para criar uma conta de teste:
                </p>
                <ol className="text-sm text-gray-600 list-decimal list-inside space-y-1">
                  <li>Primeiro, crie um usuário com suas credenciais</li>
                  <li>Certifique-se de selecionar o tipo correto (Governo ou Empresa)</li>
                  <li>Use essas mesmas credenciais para fazer login</li>
                </ol>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Ainda não tem uma conta?{' '}
                <button
                  onClick={() => onNavigate('signup')}
                  className="text-[#388E3C] hover:underline font-medium"
                >
                  Criar conta agora
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
