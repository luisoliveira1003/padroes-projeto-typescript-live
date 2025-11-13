import { describe, it, expect } from 'vitest';
import { InMemoryUserRepository, ConsoleEmailService, ConsoleLogger, UserService } from '../src/repository-di';
import { PaymentFactory } from '../src/factory';
import { PaymentContext, PixStrategy } from '../src/strategy';

describe('Padrões de Projeto com TypeScript - exemplos', () => {
  it('deve criar usuário via UserService (Repository + DI)', async () => {
    const repo = new InMemoryUserRepository();
    const email = new ConsoleEmailService();
    const logger = new ConsoleLogger();

    const service = new UserService(repo, email, logger);

    const user = await service.createUser({
      email: 'teste@example.com',
      name: 'Teste',
    });

    const loaded = await repo.findById(user.id);
    expect(loaded).not.toBeNull();
    expect(loaded?.email).toBe('teste@example.com');
  });

  it('deve criar processador de pagamento via Factory', async () => {
    const processor = PaymentFactory.createProcessor('pix');
    const result = await processor.processPayment(123.45);
    expect(result).toBe(true);
  });

  it('deve processar pagamento com Strategy', async () => {
    const context = new PaymentContext(new PixStrategy());
    const result = await context.execute(50, { pixKey: 'a@b.com' });
    expect(result.success).toBe(true);
  });
});
