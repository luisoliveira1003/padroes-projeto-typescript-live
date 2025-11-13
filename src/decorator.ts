// Decorator Pattern - adicionando comportamento sem modificar a classe diretamente.
// Aqui usamos um decorator de método para logar execução e duração.

export function LogExecution(
  target: any,
  propertyName: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  descriptor.value = async function (...args: any[]) {
    console.log(`[LogExecution] Executando ${propertyName} com args:`, args);
    const start = Date.now();
    const result = await originalMethod.apply(this, args);
    const duration = Date.now() - start;
    console.log(`[LogExecution] ${propertyName} levou ${duration}ms`);
    return result;
  };
}

class UserController {
  constructor(private readonly repo: { findById(id: string): Promise<{ id: string; name: string } | null> }) {}

  @LogExecution
  async getUser(id: string): Promise<{ id: string; name: string } | null> {
    // simula uma operação assíncrona
    await new Promise((resolve) => setTimeout(resolve, 100));
    return this.repo.findById(id);
  }
}

export async function demoDecorator(): Promise<void> {
  const repo = {
    async findById(id: string) {
      console.log('[Repo] Buscando usuário', id);
      return { id, name: 'Usuário Decorator' };
    },
  };

  const controller = new UserController(repo);
  const user = await controller.getUser('123');
  console.log('Usuário retornado:', user);
}
