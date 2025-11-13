// Factory Pattern - criação inteligente de objetos.
// Exemplo: diferentes processadores de pagamento.

export interface PaymentProcessor {
  processPayment(amount: number): Promise<boolean>;
}

class CreditCardProcessor implements PaymentProcessor {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[CreditCard] Processando pagamento de R$ ${amount.toFixed(2)}`);
    // lógica (mock) de integração com gateway de cartão
    return true;
  }
}

class PixProcessor implements PaymentProcessor {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[PIX] Gerando QR Code para R$ ${amount.toFixed(2)}`);
    return true;
  }
}

class BoletoProcessor implements PaymentProcessor {
  async processPayment(amount: number): Promise<boolean> {
    console.log(`[Boleto] Gerando boleto para R$ ${amount.toFixed(2)}`);
    return true;
  }
}

export class PaymentFactory {
  static createProcessor(type: string): PaymentProcessor {
    switch (type) {
      case 'credit':
        return new CreditCardProcessor();
      case 'pix':
        return new PixProcessor();
      case 'boleto':
        return new BoletoProcessor();
      default:
        throw new Error('Invalid payment type');
    }
  }
}

export async function demoFactory(): Promise<void> {
  const tipos = ['credit', 'pix', 'boleto'] as const;

  for (const tipo of tipos) {
    const processor = PaymentFactory.createProcessor(tipo);
    await processor.processPayment(199.9);
  }
}
