import { useState, useEffect } from 'react'
import { loadPlugins, type Plugin, type Operation } from './core/pluginLoader'

function App() {
  const [plugins, setPlugins] = useState<Plugin[]>([])
  const [inputA, setInputA] = useState('')
  const [inputB, setInputB] = useState('')
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [selectedOp, setSelectedOp] = useState<Operation | null>(null)

  useEffect(() => {
    loadPlugins().then(setPlugins)
  }, [])

  const handleExecute = () => {
    setError(null)
    setResult(null)

    if (!selectedOp) {
      setError('Выберите операцию')
      return
    }

    const a = parseFloat(inputA)
    const b = parseFloat(inputB)

    if (isNaN(a)) {
      setError('Введите первое число')
      return
    }

    try {
      const res = selectedOp.execute(a, b)
      setResult(String(res))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ошибка вычисления')
    }
  }

  return (
    <div style={{
      maxWidth: '600px',
      margin: '40px auto',
      fontFamily: 'Segoe UI, Arial, sans-serif',
      background: '#1e1e1e',
      borderRadius: '12px',
      padding: '24px',
      color: 'white',
    }}>
      <h1 style={{ margin: '0 0 20px', fontSize: '24px' }}>🧮 Калькулятор с плагинами</h1>

      {/* Выбор операции */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ margin: '0 0 8px', fontSize: '14px', color: '#aaa' }}>Операция</h3>
        {plugins.length === 0 ? (
          <div style={{ color: '#e74c3c' }}>Нет доступных плагинов</div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {plugins.flatMap((p) =>
              p.operations.map((op) => (
                <button
                  key={`${p.id}-${op.symbol}`}
                  onClick={() => setSelectedOp(op)}
                  style={{
                    padding: '10px 16px',
                    background: selectedOp?.symbol === op.symbol ? '#27ae60' : '#333',
                    color: 'white',
                    border: '1px solid #555',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: 'bold',
                  }}
                  title={op.description}
                >
                  {op.symbol}
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {/* Поля ввода */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
        <input
          type="number"
          placeholder="Число A"
          value={inputA}
          onChange={(e) => setInputA(e.target.value)}
          style={{
            flex: 1,
            padding: '12px',
            fontSize: '18px',
            background: '#111',
            color: 'white',
            border: '1px solid #444',
            borderRadius: '8px',
            outline: 'none',
          }}
        />
        <input
          type="number"
          placeholder="Число B"
          value={inputB}
          onChange={(e) => setInputB(e.target.value)}
          style={{
            flex: 1,
            padding: '12px',
            fontSize: '18px',
            background: '#111',
            color: 'white',
            border: '1px solid #444',
            borderRadius: '8px',
            outline: 'none',
          }}
        />
      </div>

      <button
        onClick={handleExecute}
        style={{
          width: '100%',
          padding: '14px',
          fontSize: '18px',
          background: '#2980b9',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          marginBottom: '16px',
        }}
      >
        Вычислить
      </button>

      {/* Результат / Ошибка */}
      {error && (
        <div style={{
          padding: '12px',
          background: '#2c1111',
          border: '1px solid #e74c3c',
          borderRadius: '8px',
          color: '#e74c3c',
          marginBottom: '12px',
        }}>
          {error}
        </div>
      )}

      {result !== null && (
        <div style={{
          padding: '16px',
          background: '#111',
          border: '1px solid #27ae60',
          borderRadius: '8px',
          fontSize: '28px',
          textAlign: 'center',
        }}>
          {selectedOp?.symbol} = {result}
        </div>
      )}

      {/* Информация о плагинах */}
      <div style={{ marginTop: '20px', fontSize: '12px', color: '#666' }}>
        Загружено плагинов: {plugins.length}
        {plugins.map((p) => (
          <div key={p.id}>• {p.name} ({p.operations.length} оп.)</div>
        ))}
      </div>
    </div>
  )
}

export default App