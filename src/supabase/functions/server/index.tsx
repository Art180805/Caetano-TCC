import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { logger } from 'npm:hono/logger';
import { createClient } from 'jsr:@supabase/supabase-js@2';
import * as kv from './kv_store.tsx';

const app = new Hono();

// libera cors pra qualquer origem e ativa o logger
app.use('*', cors());
app.use('*', logger(console.log));

// cliente supabase com permissoes de admin
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

// ===== AGENDAMENTOS =====

// GET /agendamentos - lista todos
app.get('/make-server-371f376f/agendamentos', async (c) => {
  try {
    const agendamentos = await kv.getByPrefix('agendamento:');
    return c.json({ success: true, data: agendamentos });
  } catch (error) {
    console.error('deu ruim ao listar agendamentos:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// POST /agendamentos - cria novo
app.post('/make-server-371f376f/agendamentos', async (c) => {
  try {
    const body = await c.req.json();
    const id = `agendamento:${Date.now()}`; // id unico baseado no timestamp
    
    const agendamento = {
      id,
      ...body,
      status: 'pendente', // sempre comeca pendente
      createdAt: new Date().toISOString()
    };

    await kv.set(id, agendamento);
    return c.json({ success: true, data: agendamento });
  } catch (error) {
    console.error('erro criando agendamento:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// PATCH /agendamentos/:id/status - atualiza status
app.patch('/make-server-371f376f/agendamentos/:id/status', async (c) => {
  try {
    const id = c.req.param('id');
    const { status } = await c.req.json();
    
    const agendamento = await kv.get(id);
    if (!agendamento) {
      return c.json({ success: false, error: 'Agendamento não encontrado' }, 404);
    }

    agendamento.status = status;
    agendamento.updatedAt = new Date().toISOString();
    
    await kv.set(id, agendamento);
    return c.json({ success: true, data: agendamento });
  } catch (error) {
    console.error('erro atualizando status:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// DELETE /agendamentos/:id
app.delete('/make-server-371f376f/agendamentos/:id', async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(id);
    return c.json({ success: true });
  } catch (error) {
    console.error('erro deletando agendamento:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ===== DENUNCIAS =====

// GET /denuncias - lista todas
app.get('/make-server-371f376f/denuncias', async (c) => {
  try {
    const denuncias = await kv.getByPrefix('denuncia:');
    return c.json({ success: true, data: denuncias });
  } catch (error) {
    console.error('erro listando denuncias:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// POST /denuncias - cria nova
app.post('/make-server-371f376f/denuncias', async (c) => {
  try {
    const body = await c.req.json();
    const id = `denuncia:${Date.now()}`;
    
    const denuncia = {
      id,
      ...body,
      createdAt: new Date().toISOString()
    };

    await kv.set(id, denuncia);
    return c.json({ success: true, data: denuncia });
  } catch (error) {
    console.error('erro criando denuncia:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// DELETE /denuncias/:id
app.delete('/make-server-371f376f/denuncias/:id', async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(id);
    return c.json({ success: true });
  } catch (error) {
    console.error('erro deletando denuncia:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ===== CALENDARIOS =====

// GET /calendarios - lista todos
app.get('/make-server-371f376f/calendarios', async (c) => {
  try {
    const calendarios = await kv.getByPrefix('calendario:');
    return c.json({ success: true, data: calendarios });
  } catch (error) {
    console.error('erro listando calendarios:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// POST /calendarios - cria novo
app.post('/make-server-371f376f/calendarios', async (c) => {
  try {
    const body = await c.req.json();
    const id = `calendario:${Date.now()}`;
    
    const calendario = {
      id,
      ...body,
      createdAt: new Date().toISOString()
    };

    await kv.set(id, calendario);
    return c.json({ success: true, data: calendario });
  } catch (error) {
    console.error('erro criando calendario:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// PUT /calendarios/:id - atualiza calendario
app.put('/make-server-371f376f/calendarios/:id', async (c) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();
    
    const calendario = await kv.get(id);
    if (!calendario) {
      return c.json({ success: false, error: 'Calendário não encontrado' }, 404);
    }

    const updatedCalendario = {
      ...calendario,
      ...body,
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(id, updatedCalendario);
    return c.json({ success: true, data: updatedCalendario });
  } catch (error) {
    console.error('erro atualizando calendario:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// DELETE /calendarios/:id
app.delete('/make-server-371f376f/calendarios/:id', async (c) => {
  try {
    const id = c.req.param('id');
    await kv.del(id);
    return c.json({ success: true });
  } catch (error) {
    console.error('erro deletando calendario:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ===== AUTENTICACAO =====

// POST /auth/signup - cria novo usuario
app.post('/make-server-371f376f/auth/signup', async (c) => {
  try {
    const { email, password, tipo, nome } = await c.req.json();
    
    // cria usuario no supabase auth - auto-confirma email pq nao tem servidor de email configurado
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { 
        tipo, // 'governo' ou 'empresa'
        nome 
      }
    });

    if (error) {
      console.error('erro criando usuario:', error);
      return c.json({ success: false, error: error.message }, 400);
    }

    return c.json({ success: true, data: data.user });
  } catch (error) {
    console.error('erro no signup:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// GET /auth/me - pega info do usuario logado
app.get('/make-server-371f376f/auth/me', async (c) => {
  try {
    // pega o token do header Authorization
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    
    if (!accessToken) {
      return c.json({ success: false, error: 'Token não fornecido' }, 401);
    }

    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (error || !user) {
      return c.json({ success: false, error: 'Token inválido' }, 401);
    }

    // retorna só o necessario
    return c.json({ 
      success: true, 
      data: {
        id: user.id,
        email: user.email,
        tipo: user.user_metadata?.tipo,
        nome: user.user_metadata?.nome
      }
    });
  } catch (error) {
    console.error('erro pegando usuario:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ===== ESTATISTICAS =====

// GET /stats - calcula e retorna estatisticas gerais
app.get('/make-server-371f376f/stats', async (c) => {
  try {
    const agendamentos = await kv.getByPrefix('agendamento:');
    const denuncias = await kv.getByPrefix('denuncia:');
    
    const stats = {
      totalAgendamentos: agendamentos.length,
      agendamentosConcluidos: agendamentos.filter((a: any) => a.status === 'concluido').length,
      agendamentosPendentes: agendamentos.filter((a: any) => a.status === 'pendente').length,
      totalDenuncias: denuncias.length,
      // agrupa agendamentos por bairro
      agendamentosPorBairro: agendamentos.reduce((acc: any, a: any) => {
        acc[a.bairro] = (acc[a.bairro] || 0) + 1;
        return acc;
      }, {}),
      // pega os 10 ultimos agendamentos
      ultimosAgendamentos: agendamentos
        .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 10)
    };

    return c.json({ success: true, data: stats });
  } catch (error) {
    console.error('erro calculando stats:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// ===== INICIALIZACAO =====

// GET /health - checa se o servidor ta vivo
app.get('/make-server-371f376f/health', (c) => {
  return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// POST /init - cria dados iniciais se nao tiver nada no banco
app.post('/make-server-371f376f/init', async (c) => {
  try {
    const existingCalendarios = await kv.getByPrefix('calendario:');
    
    // so cria se nao tiver nada ainda
    if (existingCalendarios.length === 0) {
      // calendario padrao pra 3 bairros
      const calendariosDefault = [
        {
          id: 'calendario:1',
          bairro: 'Centro',
          datas: ['2025-12-05', '2025-12-12', '2025-12-19', '2025-12-26'],
          createdAt: new Date().toISOString()
        },
        {
          id: 'calendario:2',
          bairro: 'Jardim das Flores',
          datas: ['2025-12-06', '2025-12-13', '2025-12-20', '2025-12-27'],
          createdAt: new Date().toISOString()
        },
        {
          id: 'calendario:3',
          bairro: 'Vila Nova',
          datas: ['2025-12-07', '2025-12-14', '2025-12-21', '2025-12-28'],
          createdAt: new Date().toISOString()
        }
      ];

      for (const calendario of calendariosDefault) {
        await kv.set(calendario.id, calendario);
      }

      return c.json({ 
        success: true, 
        message: 'Dados inicializados com sucesso',
        data: { calendarios: calendariosDefault.length }
      });
    }

    return c.json({ 
      success: true, 
      message: 'Dados já existem' 
    });
  } catch (error) {
    console.error('erro inicializando:', error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// inicia o servidor
Deno.serve(app.fetch);
