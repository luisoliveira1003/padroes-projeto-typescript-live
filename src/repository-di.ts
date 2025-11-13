// Repository Pattern + Dependency Injection
// Abstraindo acesso a dados e injetando dependências em serviços.

export type User = {
  id: string;
  email: string;
  name: string;
};

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  save(user: User): Promise<User>;
}

export class InMemoryUserRepository implements UserRepository {
  private users = new Map<string, User>();

  async findById(id: string): Promise<User | null> {
    return this.users.get(id) ?? null;
  }

  async save(user: User): Promise<User> {
    this.users.set(user.id, user);
    return user;
  }
}

export interface EmailService {
  sendWelcome(email: string): Promise<void>;
}

export class ConsoleEmailService implements EmailService {
  async sendWelcome(email: string): Promise<void> {
    console.log(`[Email] Enviando e-mail de boas-vindas para ${email}`);
  }
}

export interface Logger {
  error(err: unknown): void;
  info(msg: string): void;
}

export class ConsoleLogger implements Logger {
  error(err: unknown): void {
    console.error('[ERROR]', err);
  }
  info(msg: string): void {
    console.log('[INFO]', msg);
  }
}

export class UserService {
  constructor(
    private readonly userRepo: UserRepository,
    private readonly emailService: EmailService,
    private readonly logger: Logger
  ) {}

  async createUser(userData: Omit<User, 'id'>): Promise<User> {
    try {
      const user: User = {
        id: Math.random().toString(36).substring(2),
        ...userData,
      };
      const saved = await this.userRepo.save(user);
      await this.emailService.sendWelcome(saved.email);
      this.logger.info(`Usuário criado: ${saved.id}`);
      return saved;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}

export async function demoRepositoryDI(): Promise<void> {
  const repo = new InMemoryUserRepository();
  const email = new ConsoleEmailService();
  const logger = new ConsoleLogger();

  const service = new UserService(repo, email, logger);

  const user = await service.createUser({
    email: 'aluno@example.com',
    name: 'Aluno Pós-Tech',
  });

  console.log('Usuário retornado pelo service:', user);
}
