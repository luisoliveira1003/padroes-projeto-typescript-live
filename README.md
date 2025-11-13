# Alguns Padrões de Projeto com TypeScript

Exemplos utilizados/planejados para a live **Alguns Padrões de Projeto com TypeScript**.

Baseado nos tópicos:

- Motivação e contexto histórico de padrões de projeto
- TypeScript no backend
- Padrões criacionais, estruturais e comportamentais aplicados a backend
- Padrões abordados:
  - Singleton
  - Factory
  - Repository
  - Dependency Injection
  - Observer
  - Decorator
  - Strategy
- Combinação de padrões em arquiteturas modernas (microserviços, event-driven, etc.)

## Requisitos

- Node.js 18+
- npm, yarn ou pnpm

## Como rodar

```bash
# instalar dependências
npm install

# rodar exemplos no modo desenvolvimento
npm run dev

# rodar testes
npm test

# compilar para JavaScript
npm run build

# executar a versão compilada
npm start
```

## Arquivos principais

- `src/singleton.ts` — exemplo de `DatabaseManager` singleton
- `src/factory.ts` — factory de processadores de pagamento
- `src/repository-di.ts` — repository + serviço com injeção de dependência
- `src/observer.ts` — EventManager com observers de notificação
- `src/decorator.ts` — decorator de método para log de execução
- `src/strategy.ts` — estratégias de pagamento (cartão, pix, boleto)
- `src/index.ts` — ponto de entrada que executa todos os exemplos
