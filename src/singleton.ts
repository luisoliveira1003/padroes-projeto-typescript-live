// Singleton - uma única instância para gerenciar um recurso global.
// Exemplo inspirado no slide de DatabaseManager.

class DatabaseManager {
  private static instance: DatabaseManager;
  private connected = false;

  private constructor() {}

  static getInstance(): DatabaseManager {
    if (!DatabaseManager.instance) {
      DatabaseManager.instance = new DatabaseManager();
    }
    return DatabaseManager.instance;
  }

  async connect(): Promise<void> {
    if (this.connected) {
      console.log('[DB] Já conectado, reutilizando conexão.');
      return;
    }
    // Aqui poderia entrar a lógica real de conexão (Prisma, TypeORM, etc.)
    console.log('[DB] Conectando ao banco de dados...');
    await new Promise((resolve) => setTimeout(resolve, 200));
    this.connected = true;
    console.log('[DB] Conexão estabelecida.');
  }
}

export async function demoSingleton(): Promise<void> {
  const db1 = DatabaseManager.getInstance();
  const db2 = DatabaseManager.getInstance();

  console.log('As instâncias são iguais?', db1 === db2);

  await db1.connect();
  await db2.connect();
}
