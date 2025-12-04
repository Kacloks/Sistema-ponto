import React, { useState, type JSX } from 'react';
// importe apenas a tela que quer testar
import CadastroStandalone from './Cadastro';
import LoginStandalone from './Login';
import RelatorioStandalone from './Relatório';

export default function App(): JSX.Element {
  const [screen, setScreen] = useState<'cad' | 'login' | 'rel'>('cad');

  return (
    <div>
      <nav style={{ padding: 12, display: 'flex', gap: 8 }}>
        <button onClick={() => setScreen('cad')}>Cadastro</button>
        <button onClick={() => setScreen('login')}>Login</button>
        <button onClick={() => setScreen('rel')}>Relatório</button>
      </nav>

      {screen === 'cad' && <CadastroStandalone />}
      {screen === 'login' && <LoginStandalone />}
      {screen === 'rel' && <RelatorioStandalone />}
    </div>
  );
}
