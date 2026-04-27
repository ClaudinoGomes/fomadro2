import { useState, useEffect } from 'react';
import { ScreenName } from './App';
import { shuffleArray, decodeHTML, Question } from './helpers';
import { globalContainerStyle, glassCardStyle } from './home';

interface Props { navigateTo: (screen: ScreenName) => void; }

const Game: React.FC<Props> = ({ navigateTo }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchThemedQuestions = async () => {
      try {
        const urls = [
          'https://opentdb.com/api.php?amount=3&category=11&type=multiple',
          'https://opentdb.com/api.php?amount=3&category=14&type=multiple',
          'https://opentdb.com/api.php?amount=2&category=15&type=multiple',
          'https://opentdb.com/api.php?amount=2&category=31&type=multiple'
        ];

        const responses = await Promise.all(urls.map(url => fetch(url)));
        const dataPromises = responses.map(res => res.json());
        const results = await Promise.all(dataPromises);

        let allQuestions = results.flatMap(data => data.results);
        allQuestions = shuffleArray(allQuestions);

        const formatted = allQuestions.map((q: Question) => ({
          ...q,
          shuffled_answers: shuffleArray([...q.incorrect_answers, q.correct_answer])
        }));
        
        setQuestions(formatted);
        setLoading(false);
      } catch (err) {
        console.error("Erro ao buscar perguntas:", err);
      }
    };

    fetchThemedQuestions();
  }, []);

  const handleAnswer = (answer: string) => {
    const isCorrect = answer === questions[currentIndex].correct_answer;
    const newScore = isCorrect ? score + 1 : score;

    if (currentIndex < questions.length - 1) {
      setScore(newScore);
      setCurrentIndex(currentIndex + 1);
    } else {
      localStorage.setItem('pontuacao_trivia', newScore.toString());
      navigateTo('result');
    }
  };

  if (loading) return (
    <div style={{ ...globalContainerStyle, padding: '20px', textAlign: 'center' }}>
      <h2 style={{ fontFamily: "'Poppins', sans-serif", color: '#38bdf8' }}>Carregando Missão...</h2>
    </div>
  );

  return (
    <div style={{ ...globalContainerStyle, padding: '20px 10px' }}>
      <div style={{ 
        ...glassCardStyle, 
        width: '100%', 
        maxWidth: '500px', 
        padding: 'clamp(20px, 5vw, 40px)', // Padding dinâmico: menor no celular, maior no PC
        boxSizing: 'border-box'
      }}>
        
        {/* Cabeçalho Responsivo */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '25px',
          gap: '10px'
        }}>
          <span style={{ 
            fontFamily: "'Inter', sans-serif", 
            color: '#94a3b8', 
            fontSize: '0.75rem', 
            fontWeight: 600, 
            letterSpacing: '1px' 
          }}>
            QUESTÃO {currentIndex + 1}/{questions.length}
          </span>
          <span style={{ 
            fontFamily: "'Inter', sans-serif", 
            background: 'rgba(56, 189, 248, 0.1)', 
            color: '#38bdf8', 
            padding: '4px 12px', 
            borderRadius: '20px', 
            fontSize: '0.75rem', 
            fontWeight: 600,
            whiteSpace: 'nowrap'
          }}>
            Placar: {score}
          </span>
        </div>
        
        {/* Pergunta com fonte fluida */}
        <h2 style={{ 
          fontFamily: "'Poppins', sans-serif", 
          fontSize: 'clamp(1.1rem, 4vw, 1.3rem)', 
          color: '#f8fafc', 
          marginBottom: '30px', 
          lineHeight: '1.4' 
        }}>
          {decodeHTML(questions[currentIndex].question)}
        </h2>
        
        {/* Grid de Alternativas */}
        <div style={{ display: 'grid', gap: '12px' }}>
          {questions[currentIndex].shuffled_answers.map((alt, i) => (
            <button 
              key={i} 
              onClick={() => handleAnswer(alt)} 
              style={{ 
                padding: '14px 18px', 
                fontFamily: "'Inter', sans-serif",
                fontSize: '14px', 
                cursor: 'pointer',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                backgroundColor: 'rgba(15, 23, 42, 0.6)',
                color: '#e2e8f0',
                textAlign: 'left',
                transition: 'all 0.2s ease',
                fontWeight: 500,
                width: '100%',
                lineHeight: '1.3'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = '#38bdf8';
                e.currentTarget.style.backgroundColor = 'rgba(56, 189, 248, 0.05)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.backgroundColor = 'rgba(15, 23, 42, 0.6)';
              }}
            >
              {decodeHTML(alt)}
            </button>
          ))}
        </div>

        <button 
          onClick={() => navigateTo('home')} 
          style={{ 
            marginTop: '30px', 
            fontFamily: "'Inter', sans-serif",
            backgroundColor: 'transparent', 
            color: '#ef4444', 
            border: 'none', 
            cursor: 'pointer',
            fontWeight: 500,
            fontSize: '0.85rem',
            width: '100%', // No mobile, botões de ação centralizados ajudam o polegar
            textAlign: 'center'
          }}
        >
          Sair da Partida
        </button>
      </div>
    </div>
  );
};

export default Game;