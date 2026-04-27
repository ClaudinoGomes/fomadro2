import { useState } from 'react';
import Home from './home';
import Game from './Game';
import Result from './Result';
import About from './About';

// Definimos os nomes das telas para evitar erros de digitação
export type ScreenName = 'home' | 'game' | 'result' | 'about';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>('home');

  const navigateTo = (screen: ScreenName) => {
    setCurrentScreen(screen);
  };

  return (
    <main style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
      {currentScreen === 'home' && <Home navigateTo={navigateTo} />}
      {currentScreen === 'game' && <Game navigateTo={navigateTo} />}
      {currentScreen === 'result' && <Result navigateTo={navigateTo} />}
      {currentScreen === 'about' && <About navigateTo={navigateTo} />}
    </main>
  );
};

export default App;