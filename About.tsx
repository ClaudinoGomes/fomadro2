import { useState } from 'react';
import { ScreenName } from './App';
import { globalContainerStyle, glassCardStyle, buttonStylePrimary } from './home';
import { Image } from 'react-native';


interface Props { navigateTo: (screen: ScreenName) => void; }

const About: React.FC<Props> = ({ navigateTo }) => {
  return (
    <div style={globalContainerStyle}>
      <div style={{ 
        ...glassCardStyle, 
        padding: '40px 30px',
        maxWidth: '550px',
        maxHeight: '85vh',
        overflowY: 'auto',
        scrollbarWidth: 'thin',
        scrollbarColor: 'rgba(56, 189, 248, 0.5) transparent'
      }}>
        
        {/* Cabeçalho do Perfil */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '15px' }}>
            <Image source={require('./assets/foto.jpeg')}
              alt="Avatar"
              style={{ 
                width: '100px', 
                height: '100px',
                borderRadius: '50%', 
                border: '3px solid #38bdf8',
                padding: '4px',
                backgroundColor: '#0f172a',
                objectFit: 'cover' // Garante que a foto não fique esticada
              }} 
            />
          </div>
          <h1 style={{ fontFamily: "'Poppins', sans-serif", margin: '0 0 5px 0', color: '#f8fafc', fontSize: '1.8rem' }}>
            Carlos Eduardo Claudino Gomes
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", color: '#38bdf8', fontWeight: 500, fontSize: '0.95rem' }}>
            Desenvolvedor | Análise e Desenvolvimento de Sistemas
          </p>
        </div>
        
        {/* ... restante do código permanece igual ... */}
        <Section 
          title="🎯 Objetivo Educacional" 
          summary="Utilizar o entretenimento da cultura pop como ferramenta para o aprendizado prático do inglês."
          fullText="O Trivia Acadêmico utiliza a força do entretenimento como catalisador para o aprendizado e a fixação do idioma inglês..."
        />

        <Section 
          title="⚙️ Como Funciona (Tech Stack)" 
          summary="Interface SPA desenvolvida com React e integração de APIs para dados em tempo real."
          fullText="Construído com React e TypeScript, o app consome a OpenTDB API..."
        />
        
        <Section title="📬 Conecte-se Comigo">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '10px' }}>
            <ContactLink icon="📱" label="WhatsApp" href="#" />
            <ContactLink icon="📧" label="E-mail" href="mailto:kayron@exemplo.com" />
            <ContactLink icon="💼" label="LinkedIn" href="#" />
            <ContactLink icon="💻" label="GitHub" href="#" />
          </div>
        </Section>
        
        <button 
          onClick={() => navigateTo('home')} 
          style={{ 
            ...buttonStylePrimary, 
            width: '100%', 
            marginTop: '20px',
            background: 'rgba(255, 255, 255, 0.1)', 
            border: '1px solid rgba(255, 255, 255, 0.2)', 
            boxShadow: 'none' 
          }}
        >
          Voltar ao Início
        </button>
      </div>
    </div>
  );
};

// --- COMPONENTES AUXILIARES (Section e ContactLink) ---
// (Mantidos conforme seu original)

const Section = ({ title, summary, fullText, children }: { title: string, summary?: string, fullText?: string, children?: React.ReactNode }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div style={{ 
      backgroundColor: 'rgba(15, 23, 42, 0.5)',
      borderRadius: '16px',
      padding: '20px',
      textAlign: 'left',
      marginBottom: '20px',
      border: '1px solid rgba(255, 255, 255, 0.05)'
    }}>
      <h3 style={{ fontFamily: "'Poppins', sans-serif", color: '#e2e8f0', fontSize: '1.1rem', margin: '0 0 10px 0' }}>{title}</h3>
      <div style={{ fontFamily: "'Inter', sans-serif", color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6' }}>
        {children}
        {summary && !isExpanded && <span>{summary}</span>}
        {fullText && isExpanded && <span>{fullText}</span>}
        {(summary && fullText) && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              display: 'block', marginTop: '10px', background: 'none', border: 'none',
              color: '#38bdf8', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600,
              padding: 0, textDecoration: 'underline'
            }}
          >
            {isExpanded ? 'Ver menos' : 'Ver tudo'}
          </button>
        )}
      </div>
    </div>
  );
};

const ContactLink = ({ icon, label, href }: { icon: string, label: string, href: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer"
    style={{ 
      display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none',
      backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '10px 15px',
      borderRadius: '10px', transition: 'background-color 0.2s ease'
    }}
  >
    <span style={{ fontSize: '1.2rem' }}>{icon}</span>
    <span style={{ fontFamily: "'Inter', sans-serif", color: '#cbd5e1', fontSize: '0.85rem', fontWeight: 500 }}>{label}</span>
  </a>
);

export default About;