import { ScreenName } from './App';

interface Props { navigateTo: (screen: ScreenName) => void; }

const Home: React.FC<Props> = ({ navigateTo }) => {
  return (
    <div style={globalContainerStyle}>
      <div style={glassCardStyle}>
        <div style={{ fontSize: '56px', marginBottom: '15px', textShadow: '0 0 20px rgba(56, 189, 248, 0.5)' }}>🎮</div>
        <h1 style={{ fontFamily: "'Poppins', sans-serif", color: '#fff', marginBottom: '10px', fontSize: '2.2rem' }}>
          Quiz<span style={{ color: '#38bdf8' }}>Geek</span>
        </h1>
        <p style={{ fontFamily: "'Inter', sans-serif", color: '#94a3b8', marginBottom: '40px', fontSize: '1.1rem' }}>
          Teste seus conhecimentos nerdísticos agora!
        </p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <button 
            onClick={() => navigateTo('game')}
            style={buttonStylePrimary}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Iniciar Jogo
          </button>
          
          <button 
            onClick={() => navigateTo('result')}
            style={buttonStyleSecondary}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            📊 Ver Última Pontuação
          </button>
          
          <button 
            onClick={() => navigateTo('about')}
            style={buttonStyleSecondary}
            onMouseOver={(e) => e.currentTarget.style.color = '#fff'}
            onMouseOut={(e) => e.currentTarget.style.color = '#64748b'}
          >
            Sobre o Desenvolvedor
          </button>
        </div>
      </div>
    </div>
  );
};

// Estilos Globais Reutilizáveis
export const globalContainerStyle: React.CSSProperties = {
  minHeight: '100vh', 
  background: 'radial-gradient(circle at top center, #1e293b 0%, #0f172a 100%)', 
  display: 'flex', 
  alignItems: 'center', 
  justifyContent: 'center',
  padding: '20px',
  color: '#fff'
};

export const glassCardStyle: React.CSSProperties = {
  
  padding: '50px 40px', 
  borderRadius: '24px', 
  maxWidth: '420px',
  width: '100%',
  textAlign: 'center'
};

export const buttonStylePrimary: React.CSSProperties = {
  padding: '16px',
  fontFamily: "'Inter', sans-serif",
  fontSize: '16px',
  fontWeight: 600,
  cursor: 'pointer',
  borderRadius: '14px',
  border: 'none',
  background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
  color: 'white',
  boxShadow: '0 4px 15px rgba(37, 99, 235, 0.4)',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
};

export const buttonStyleSecondary: React.CSSProperties = {
  padding: '14px',
  fontFamily: "'Inter', sans-serif",
  fontSize: '15px',
  fontWeight: 500,
  cursor: 'pointer',
  borderRadius: '14px',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  backgroundColor: 'transparent',
  color: '#e2e8f0',
  transition: 'all 0.2s ease'
};

;

export default Home;