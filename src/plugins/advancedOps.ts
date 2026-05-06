import type { Plugin } from '../core/pluginLoader'

export const advancedOps: Plugin = {
  id: 'advanced',
  name: 'Дополнительные операции',
  operations: [
    {
      name: 'Возведение в квадрат',
      symbol: 'x²',
      description: 'a² (b игнорируется)',
      execute: (a) => a * a,
    },
    {
      name: 'Квадратный корень',
      symbol: '√',
      description: '√a (b игнорируется)',
      execute: (a) => {
        if (a < 0) throw new Error('Корень из отрицательного числа')
        return Math.sqrt(a)
      },
    },
  ],
}