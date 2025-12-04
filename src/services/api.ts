import { projectId, publicAnonKey } from '../utils/supabase/info';
import { createClient } from '@supabase/supabase-js';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-371f376f`;

// cliente do supabase pra autenticacao
export const supabase = createClient(
  `https://${projectId}.supabase.co`,
  publicAnonKey
);

// funcao helper pra todas as chamadas de API
async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${publicAnonKey}`,
    ...options.headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!data.success) {
      console.error(`erro na API ${endpoint}:`, data.error);
      throw new Error(data.error || 'Erro na requisição');
    }

    return data.data;
  } catch (error) {
    console.error(`erro chamando ${endpoint}:`, error);
    throw error;
  }
}

// ===== agendamentos =====

export const agendamentosAPI = {
  async listar() {
    return fetchAPI('/agendamentos');
  },

  async criar(agendamento: any) {
    return fetchAPI('/agendamentos', {
      method: 'POST',
      body: JSON.stringify(agendamento),
    });
  },

  async atualizarStatus(id: string, status: 'pendente' | 'concluido') {
    return fetchAPI(`/agendamentos/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },

  async deletar(id: string) {
    return fetchAPI(`/agendamentos/${id}`, {
      method: 'DELETE',
    });
  },
};

// ===== denuncias =====

export const denunciasAPI = {
  async listar() {
    return fetchAPI('/denuncias');
  },

  async criar(denuncia: any) {
    return fetchAPI('/denuncias', {
      method: 'POST',
      body: JSON.stringify(denuncia),
    });
  },

  async deletar(id: string) {
    return fetchAPI(`/denuncias/${id}`, {
      method: 'DELETE',
    });
  },
};

// ===== calendarios =====

export const calendariosAPI = {
  async listar() {
    return fetchAPI('/calendarios');
  },

  async criar(calendario: any) {
    return fetchAPI('/calendarios', {
      method: 'POST',
      body: JSON.stringify(calendario),
    });
  },

  async atualizar(id: string, calendario: any) {
    return fetchAPI(`/calendarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(calendario),
    });
  },

  async deletar(id: string) {
    return fetchAPI(`/calendarios/${id}`, {
      method: 'DELETE',
    });
  },
};

// ===== autenticacao =====

export const authAPI = {
  async signup(email: string, password: string, tipo: 'governo' | 'empresa', nome: string) {
    return fetchAPI('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, tipo, nome }),
    });
  },

  async signin(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('erro ao fazer login:', error);
      throw error;
    }

    return data;
  },

  async signout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('erro ao fazer logout:', error);
      throw error;
    }
  },

  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      console.error('erro ao obter sessao:', error);
      return null;
    }
    return data.session;
  },

  async getUser(accessToken: string) {
    return fetchAPI('/auth/me', {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });
  },
};

// ===== estatisticas =====

export const statsAPI = {
  async obter() {
    return fetchAPI('/stats');
  },
};

// ===== inicializacao do sistema =====

export const systemAPI = {
  async healthCheck() {
    return fetchAPI('/health');
  },

  async init() {
    return fetchAPI('/init', {
      method: 'POST',
    });
  },
};