import { ScreenName } from './App';
import { globalContainerStyle, glassCardStyle, buttonStylePrimary, buttonStyleSecondary } from './home';

interface Props { navigateTo: (screen: ScreenName) => void; }

const Result: React.FC<Props> = ({ navigateTo }) => {
  const lastScore = parseInt(localStorage.getItem('pontuacao_trivia') || "0", 10);
  
  // Feedback dinâmico baseado na nota
  const getFeedbackMessage = () => {
    if (lastScore >= 8) return { text: "Impressionante!", color: '#10b981', emoji: '🏆' };
    if (lastScore >= 5) return { text: "incrivel!", color: '#f59e0b', emoji: '⭐' };
    return { text: "Não foi dessa vez", color: '#ef4444', emoji: '📚' };
  };

  const feedback = getFeedbackMessage();

  return (
    <div style={globalContainerStyle}>
      <div style={glassCardStyle}>
        <div style={{ fontSize: '48px', marginBottom: '10px' }}>{feedback.emoji}</div>
        <h1 style={{ fontFamily: "'Poppins', sans-serif", color: '#f8fafc', fontSize: '1.8rem', marginBottom: '5px' }}>
          Missão Concluída
        </h1>
        <p style={{ fontFamily: "'Inter', sans-serif", color: feedback.color, fontWeight: 600, marginBottom: '30px' }}>
          {feedback.text}
        </p>
        
        <div style={{ 
          backgroundColor: 'rgba(15, 23, 42, 0.5)', 
          border: '1px solid rgba(255, 255, 255, 0.05)',
          padding: '40px 20px', 
          borderRadius: '20px', 
          marginBottom: '35px' 
        }}>
          <p style={{ fontFamily: "'Inter', sans-serif", color: '#94a3b8', fontSize: '1rem', margin: '0 0 10px 0' }}>Sua Pontuação</p>
          <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: '4.5rem', fontWeight: 700, color: '#38bdf8', lineHeight: '1' }}>
            {lastScore}<span style={{ fontSize: '2rem', color: '#64748b' }}>/10</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <button 
            onClick={() => navigateTo('game')}
            style={{ ...buttonStylePrimary, background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)' }}
          >
            Jogar Novamente
          </button>
          
          <button 
            onClick={() => navigateTo('home')}
            style={buttonStyleSecondary}
          >
            Voltar ao Menu
          </button>
        </div>
      </div>
    </div>
  );
};
export default Result;