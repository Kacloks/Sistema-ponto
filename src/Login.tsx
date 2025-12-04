import React, { useState, type FormEvent, type JSX } from 'react';

export default function LoginStandalone(): JSX.Element {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loggedAs, setLoggedAs] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email || !senha) {
      setError('Preencha e-mail e senha.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('E-mail inválido.');
      return;
    }
    // Simular autenticação: se senha menor que 4, erro
    if (senha.length < 4) {
      setError('Senha muito curta (mín. 4 caracteres).');
      return;
    }

    const username = email.split('@')[0];
    setLoggedAs(username.charAt(0).toUpperCase() + username.slice(1));
  }

  const wrapper: React.CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(180deg,#EFF6FF,#FFFFFF)',
    padding: 20
  };

  const card: React.CSSProperties = {
    width: '100%',
    maxWidth: 420,
    padding: 26,
    borderRadius: 16,
    background: '#ffffff',
    boxShadow: '0 8px 30px rgba(2,6,23,0.06)'
  };

  const input: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid #E6EEF8',
    marginBottom: 12,
    fontSize: 14
  };

  const btn: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: 10,
    background: 'linear-gradient(90deg,#3B82F6,#2563EB)',
    color: '#fff',
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer'
  };

  return (
    <div style={wrapper}>
      <div style={card}>
        <h2 style={{ margin: 0 }}>Entrar na conta</h2>
        <p style={{ color: '#475569' }}>Use seu e-mail para acessar o sistema</p>

        {loggedAs ? (
          <div style={{ marginTop: 18 }}>
            <div style={{ fontWeight: 600 }}>Bem-vindo, {loggedAs}!</div>
            <p style={{ color: '#374151' }}>Login simulado com sucesso.</p>
            <button
              onClick={() => { setLoggedAs(null); setEmail(''); setSenha(''); setError(null); }}
              style={{ marginTop: 12, ...btn, background: '#efefef', color: '#111' }}
            >
              Sair (voltar)
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
            <input
              style={input}
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              style={input}
              placeholder="Senha"
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <label style={{ color: '#6B7280', fontSize: 13 }}>
                <input type="checkbox" style={{ marginRight: 8 }} /> Lembrar-me
              </label>
              <button type="button" style={{ background: 'transparent', border: 'none', color: '#2563EB' }}>
                Esqueci a senha
              </button>
            </div>

            <button type="submit" style={btn}>Entrar</button>
            {error && <div style={{ marginTop: 12, color: '#B91C1C' }}>{error}</div>}
            <div style={{ marginTop: 12, color: '#6B7280' }}>
              Não tem conta? <strong style={{ color: '#2563EB' }}>Cadastre-se</strong>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
