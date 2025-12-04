// Script helper para criar usuários de teste
// Execute este código no console do navegador para criar usuários de demonstração

import { authAPI } from '../services/api';

export async function createTestUsers() {
  try {
    console.log('🔧 Criando usuários de teste...');
    
    // Criar usuário do Governo
    try {
      await authAPI.signup(
        'governo@teste.com',
        'senha123',
        'governo',
        'Gestor Municipal'
      );
      console.log('✅ Usuário Governo criado: governo@teste.com / senha123');
    } catch (error) {
      console.log('⚠️ Usuário Governo já existe ou erro:', error);
    }

    // Criar usuário da Empresa
    try {
      await authAPI.signup(
        'empresa@teste.com',
        'senha123',
        'empresa',
        'Empresa Coletora LTDA'
      );
      console.log('✅ Usuário Empresa criado: empresa@teste.com / senha123');
    } catch (error) {
      console.log('⚠️ Usuário Empresa já existe ou erro:', error);
    }

    console.log('\n📋 Credenciais de teste:');
    console.log('Governo: governo@teste.com / senha123');
    console.log('Empresa: empresa@teste.com / senha123');
    
  } catch (error) {
    console.error('❌ Erro ao criar usuários:', error);
  }
}

// Para usar, execute no console do navegador:
// import { createTestUsers } from './utils/create-test-users';
// createTestUsers();
