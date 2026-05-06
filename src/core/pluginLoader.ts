// Типы
export type Operation = {
  name: string
  symbol: string
  description: string
  execute: (a: number, b: number) => number
}

export type Plugin = {
  id: string
  name: string
  operations: Operation[]
}

// Загрузка всех плагинов
export async function loadPlugins(): Promise<Plugin[]> {
  const modules = import.meta.glob('../plugins/*.ts', { eager: true })

  const plugins: Plugin[] = []

  for (const path in modules) {
    const mod = modules[path] as Record<string, unknown>
    for (const key in mod) {
      const candidate = mod[key]
      if (isPlugin(candidate)) {
        plugins.push(candidate)
      }
    }
  }

  return plugins
}

function isPlugin(obj: unknown): obj is Plugin {
  if (typeof obj !== 'object' || obj === null) return false
  const p = obj as Record<string, unknown>
  return typeof p.id === 'string' && Array.isArray(p.operations)
}