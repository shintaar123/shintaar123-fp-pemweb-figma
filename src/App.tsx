import { useState } from 'react';
import { MenuScreen } from './components/MenuScreen';
import { GeneratorScreen } from './components/GeneratorScreen';
import { Quiz } from './components/games/Quiz';
import { MatchUp } from './components/games/MatchUp';
import { TrueFalse } from './components/games/TrueFalse';
import { FindMatch } from './components/games/FindMatch';
import { WhackAMole } from './components/games/WhackAMole';
import { GameshowQuiz } from './components/games/GameshowQuiz';
import { BalloonPop } from './components/games/BalloonPop';
import { MazeChase } from './components/games/MazeChase';
import { RankOrder } from './components/games/RankOrder';
import { Airplane } from './components/games/Airplane';

export interface Question {
  question: string;
  answer: number;
  options?: number[];
}

export interface GameConfig {
  questions: Question[];
  operation: string;
  difficulty: string;
}

export type GameTemplate = 
  | 'quiz'
  | 'matchup'
  | 'truefalse'
  | 'findmatch'
  | 'whackamole'
  | 'gameshow'
  | 'balloonpop'
  | 'mazechase'
  | 'rankorder'
  | 'airplane';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'menu' | 'generator' | 'game'>('menu');
  const [selectedTemplate, setSelectedTemplate] = useState<GameTemplate | null>(null);
  const [gameConfig, setGameConfig] = useState<GameConfig | null>(null);

  const goToGenerator = () => {
    setCurrentScreen('generator');
  };

  const startGame = (template: GameTemplate, config: GameConfig) => {
    setSelectedTemplate(template);
    setGameConfig(config);
    setCurrentScreen('game');
  };

  const backToGenerator = () => {
    setCurrentScreen('generator');
    setSelectedTemplate(null);
    setGameConfig(null);
  };

  const backToMenu = () => {
    setCurrentScreen('menu');
    setSelectedTemplate(null);
    setGameConfig(null);
  };

  const renderGame = () => {
    if (!gameConfig || !selectedTemplate) return null;

    const gameProps = {
      config: gameConfig,
      onBack: backToGenerator,
    };

    switch (selectedTemplate) {
      case 'quiz':
        return <Quiz {...gameProps} />;
      case 'matchup':
        return <MatchUp {...gameProps} />;
      case 'truefalse':
        return <TrueFalse {...gameProps} />;
      case 'findmatch':
        return <FindMatch {...gameProps} />;
      case 'whackamole':
        return <WhackAMole {...gameProps} />;
      case 'gameshow':
        return <GameshowQuiz {...gameProps} />;
      case 'balloonpop':
        return <BalloonPop {...gameProps} />;
      case 'mazechase':
        return <MazeChase {...gameProps} />;
      case 'rankorder':
        return <RankOrder {...gameProps} />;
      case 'airplane':
        return <Airplane {...gameProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-blue-400">
      {currentScreen === 'menu' ? (
        <MenuScreen onStartGenerator={goToGenerator} />
      ) : currentScreen === 'generator' ? (
        <GeneratorScreen onStartGame={startGame} onBack={backToMenu} />
      ) : (
        renderGame()
      )}
    </div>
  );
}