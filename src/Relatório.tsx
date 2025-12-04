import React, { useState, type FormEvent, type JSX } from 'react';

type Entry = {
  id: string;
  start: string; // HH:MM
  end: string;   // HH:MM
  note?: string;
  hours: number;
};

export default function RelatorioStandalone(): JSX.Element {
  const [date, setDate] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [entries, setEntries] = useState<Entry[]>([
    { id: '1', start: '09:00', end: '12:00', note: 'Atendimento A', hours: 3 },
    { id: '2', start: '13:00', end: '17:30', note: 'Desenvolvimento', hours: 4.5 }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ start: '', end: '', note: '' });

  function calcHours(start: string, end: string) {
    const s = start.split(':').map(Number);
    const e = end.split(':').map(Number);
    const startMs = new Date(2000, 0, 1, s[0], s[1]).getTime();
    const endMs = new Date(2000, 0, 1, e[0], e[1]).getTime();
    return Math.max(0, Math.round(((endMs - startMs) / (1000 * 60 * 60)) * 10) / 10);
  }

  function addEntry(e: FormEvent) {
    e.preventDefault();
    if (!form.start || !form.end) return;
    const hours = calcHours(form.start, form.end);
    const newEntry: Entry = {
      id: Date.now().toString(),
      start: form.start,
      end: form.end,
      note: form.note || undefined,
      hours
    };
    setEntries(prev => [...prev, newEntry]);
    setForm({ start: '', end: '', note: '' });
    setShowForm(false);
  }

  function deleteEntry(id: string) {
    setEntries(prev => prev.filter(x => x.id !== id));
  }

  const total = entries.reduce((s, it) => s + it.hours, 0);

  const container: React.CSSProperties = {
    minHeight: '100vh',
    background: '#F8FAFC',
    padding: 20,
    fontFamily: 'sans-serif'
  };

  const header: React.CSSProperties = {
    maxWidth: 1000,
    margin: '0 auto 18px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const card: React.CSSProperties = {
    maxWidth: 1000,
    margin: '0 auto',
    background: '#fff',
    borderRadius: 14,
    padding: 18,
    boxShadow: '0 8px 24px rgba(2,6,23,0.06)'
  };

  const btnPrimary: React.CSSProperties = {
    padding: '10px 14px',
    borderRadius: 10,
    background: '#10B981',
    color: '#fff',
    border: 'none',
    cursor: 'pointer'
  };

  return (
    <div style={container}>
      <div style={header}>
        <div>
          <h1 style={{ margin: 0 }}>Relatório Diário</h1>
          <small style={{ color: '#64748B' }}>Visualize seus registros por dia</small>
        </div>
        <div>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>

      <div style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <strong>Total de horas:</strong> <span>{total.toFixed(1)}h</span>
          </div>
          <div>
            <button onClick={() => setShowForm(v => !v)} style={{ ...btnPrimary }}>
              {showForm ? 'Fechar' : 'Adicionar registro'}
            </button>
          </div>
        </div>

        {showForm && (
          <form onSubmit={addEntry} style={{ marginBottom: 12, display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                type="time"
                value={form.start}
                onChange={(e) => setForm({ ...form, start: e.target.value })}
                required
                style={{ padding: 8, borderRadius: 8, border: '1px solid #E6E6E6' }}
              />
              <input
                type="time"
                value={form.end}
                onChange={(e) => setForm({ ...form, end: e.target.value })}
                required
                style={{ padding: 8, borderRadius: 8, border: '1px solid #E6E6E6' }}
              />
              <input
                placeholder="Observação (opcional)"
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
                style={{ flex: 1, padding: 8, borderRadius: 8, border: '1px solid #E6E6E6' }}
              />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="submit" style={{ ...btnPrimary }}>Salvar</button>
              <button type="button" onClick={() => { setShowForm(false); setForm({ start: '', end: '', note: '' }); }} style={{ padding: '10px 14px', borderRadius: 10, background: '#F3F4F6', border: 'none' }}>
                Cancelar
              </button>
            </div>
          </form>
        )}

        <div>
          {entries.length === 0 ? (
            <div style={{ padding: 36, textAlign: 'center', color: '#94A3B8' }}>
              Nenhum registro para esta data.
            </div>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
              {entries.map((it) => (
                <li key={it.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 10, border: '1px solid #EEF2F6' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{it.note || 'Registro'}</div>
                    <div style={{ color: '#64748B' }}>{it.start} — {it.end}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <div style={{ textAlign: 'right' }}>{it.hours}h</div>
                    <button onClick={() => deleteEntry(it.id)} style={{ padding: 8, borderRadius: 8, border: 'none', background: '#fee2e2', color: '#b91c1c', cursor: 'pointer' }}>
                      Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
