import type { Plugin } from '../core/pluginLoader'

export const basicOps: Plugin = {
  id: 'basic',
  name: 'Базовые операции',
  operations: [
    {
      name: 'Сложение',
      symbol: '+',
      description: 'a + b',
      execute: (a, b) => a + b,
    },
    {
      name: 'Вычитание',
      symbol: '-',
      description: 'a - b',
      execute: (a, b) => a - b,
    },
    {
      name: 'Умножение',
      symbol: '*',
      description: 'a * b',
      execute: (a, b) => a * b,
    },
    {
      name: 'Деление',
      symbol: '/',
      description: 'a / b',
      execute: (a, b) => {
        if (b === 0) throw new Error('Деление на ноль')
        return a / b
      },
    },
  ],
}