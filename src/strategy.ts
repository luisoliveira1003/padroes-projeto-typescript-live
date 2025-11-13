// Strategy Pattern - algoritmos intercambiáveis.
// Exemplo: múltiplas estratégias de pagamento.

export type PaymentResult = {
  success: boolean;
  transactionId?: string;
};

export interface PaymentStrategy {
  process(amount: number, details: any): Promise<PaymentResult>;
}

export class CreditCardStrategy implements PaymentStrategy {
  async process(amount: number, details: { cardNumber: string }): Promise<PaymentResult> {
    console.log('[CreditCardStrategy] Validando cartão', details.cardNumber);
    console.log('[CreditCardStrategy] Processando pagamento de', amount);
    return { success: true, transactionId: 'cc-123' };
  }
}

export class PixStrategy implements PaymentStrategy {
  async process(amount: number, details: { pixKey: string }): Promise<PaymentResult> {
    console.log('[PixStrategy] Gerando QRCode para chave', details.pixKey);
    return { success: true, transactionId: 'pix-456' };
  }
}

export class BoletoStrategy implements PaymentStrategy {
  async process(amount: number, details: { document: string }): Promise<PaymentResult> {
    console.log('[BoletoStrategy] Gerando boleto para documento', details.document);
    return { success: true, transactionId: 'bol-789' };
  }
}

export class PaymentContext {
  constructor(private strategy: PaymentStrategy) {}

  setStrategy(strategy: PaymentStrategy): void {
    this.strategy = strategy;
  }

  async execute(amount: number, details: any): Promise<PaymentResult> {
    return this.strategy.process(amount, details);
  }
}

export async function demoStrategy(): Promise<void> {
  const context = new PaymentContext(new CreditCardStrategy());

  await context.execute(100, { cardNumber: '4111 1111 1111 1111' });

  context.setStrategy(new PixStrategy());
  await context.execute(50, { pixKey: 'user@pix.com' });

  context.setStrategy(new BoletoStrategy());
  await context.execute(200, { document: '123.456.789-00' });
}
