// Observer Pattern - comunicação baseada em eventos.

export type DomainEvent =
  | { type: 'USER_CREATED'; payload: { userId: string; email: string } }
  | { type: 'ORDER_PAID'; payload: { orderId: string; amount: number } };

export interface Observer {
  update(event: DomainEvent): void | Promise<void>;
}

export class EventManager {
  private observers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.observers.push(observer);
  }

  async notify(event: DomainEvent): Promise<void> {
    for (const obs of this.observers) {
      await obs.update(event);
    }
  }
}

class EmailNotifier implements Observer {
  async update(event: DomainEvent): Promise<void> {
    if (event.type === 'USER_CREATED') {
      console.log(`[EmailNotifier] Enviando e-mail para ${event.payload.email}`);
    }
  }
}

class AnalyticsTracker implements Observer {
  async update(event: DomainEvent): Promise<void> {
    console.log('[AnalyticsTracker] Registrando evento:', event);
  }
}

export async function demoObserver(): Promise<void> {
  const manager = new EventManager();
  manager.subscribe(new EmailNotifier());
  manager.subscribe(new AnalyticsTracker());

  await manager.notify({
    type: 'USER_CREATED',
    payload: { userId: 'u1', email: 'user@example.com' },
  });

  await manager.notify({
    type: 'ORDER_PAID',
    payload: { orderId: 'o1', amount: 499.9 },
  });
}
