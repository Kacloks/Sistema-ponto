import React, { useState, type FormEvent, type JSX } from 'react';

export default function CadastroStandalone(): JSX.Element {
  const [form, setForm] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmarSenha: ''
  });
  const [message, setMessage] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setMessage(null);
  }

  function validate() {
    if (!form.nome || !form.email || !form.senha || !form.confirmarSenha) {
      setMessage('Por favor, preencha todos os campos.');
      return false;
    }
    if (form.senha !== form.confirmarSenha) {
      setMessage('As senhas não coincidem.');
      return false;
    }
    // simples validação de e-mail
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setMessage('E-mail inválido.');
      return false;
    }
    return true;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    // Simula envio: em app real, faria fetch/axios para API
    setMessage('Cadastro realizado com sucesso (simulado). Você pode agora fazer login.');
    setForm({ nome: '', email: '', senha: '', confirmarSenha: '' });
  }

  const container: React.CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#F3F4F6',
    padding: '24px'
  };

  const card: React.CSSProperties = {
    width: '100%',
    maxWidth: 460,
    background: '#ffffff',
    borderRadius: 18,
    padding: 28,
    boxShadow: '0 6px 20px rgba(15,23,42,0.08)'
  };

  const input: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid #E5E7EB',
    marginBottom: 12,
    fontSize: 14
  };

  const btn: React.CSSProperties = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: 10,
    background: 'linear-gradient(90deg,#10B981,#059669)',
    color: '#fff',
    border: 'none',
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: 8
  };

  return (
    <div style={container}>
      <div style={card}>
        <h2 style={{ margin: 0, marginBottom: 6 }}>Criar nova conta</h2>
        <p style={{ marginTop: 0, color: '#6B7280' }}>Preencha os dados para começar</p>

        <form onSubmit={handleSubmit}>
          <input
            name="nome"
            placeholder="Nome completo"
            value={form.nome}
            onChange={handleChange}
            style={input}
          />
          <input
            name="email"
            placeholder="E-mail"
            value={form.email}
            onChange={handleChange}
            style={input}
          />
          <input
            name="senha"
            placeholder="Senha"
            type="password"
            value={form.senha}
            onChange={handleChange}
            style={input}
          />
          <input
            name="confirmarSenha"
            placeholder="Confirmar senha"
            type="password"
            value={form.confirmarSenha}
            onChange={handleChange}
            style={input}
          />

          <button type="submit" style={btn}>Criar conta</button>
        </form>

        {message && (
          <div style={{ marginTop: 12, color: message.includes('sucesso') ? '#065F46' : '#B91C1C' }}>
            {message}
          </div>
        )}

        <div style={{ marginTop: 14, color: '#6B7280', fontSize: 14 }}>
          Já tem uma conta? <strong style={{ color: '#059669' }}>Faça login</strong>
        </div>
      </div>
    </div>
  );
}
