// Ponto de entrada da live "Alguns Padrões de Projeto com TypeScript".
// Aqui chamamos as funções de demonstração definidas em arquivos separados.

import { demoSingleton } from './singleton';
import { demoFactory } from './factory';
import { demoRepositoryDI } from './repository-di';
import { demoObserver } from './observer';
import { demoDecorator } from './decorator';
import { demoStrategy } from './strategy';

console.log('=== Singleton ===');
demoSingleton();

console.log('\n=== Factory ===');
demoFactory();

console.log('\n=== Repository + Dependency Injection ===');
demoRepositoryDI();

console.log('\n=== Observer ===');
demoObserver();

console.log('\n=== Decorator ===');
demoDecorator();

console.log('\n=== Strategy ===');
demoStrategy();
