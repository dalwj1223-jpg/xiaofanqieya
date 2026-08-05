import { useState } from 'react';
import { ScreenState, PersonalityType } from './types';
import { QUESTIONS, PERSONALITY_DETAILS } from './data';
import { HomePage } from './components/HomePage';
import { QuestionPage } from './components/QuestionPage';
import { LoadingPage } from './components/LoadingPage';
import { ResultPage } from './components/ResultPage';
import { ShareModal } from './components/ShareModal';

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('home');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, PersonalityType>>({});
  const [selectedOptionId, setSelectedOptionId] = useState<('A' | 'B' | 'C' | 'D') | null>(null);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Start the test
  const handleStartQuiz = () => {
    setScreen('quiz');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setSelectedOptionId(null);
  };

  // Select an option for current question
  const handleSelectOption = (optionId: 'A' | 'B' | 'C' | 'D') => {
    const currentQ = QUESTIONS[currentQuestionIndex];
    const selectedOpt = currentQ.options.find((o) => o.id === optionId);
    if (!selectedOpt) return;

    setSelectedOptionId(optionId);
    setAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: selectedOpt.personality,
    }));
  };

  // Move to next question or show result
  const handleNextQuestion = () => {
    if (selectedOptionId === null) return; // Must select an answer first

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      const nextIdx = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIdx);
      // Restore previous answer if exists for next question
      const existingAnsType = answers[nextIdx];
      if (existingAnsType) {
        const nextQ = QUESTIONS[nextIdx];
        const opt = nextQ.options.find((o) => o.personality === existingAnsType);
        setSelectedOptionId(opt ? opt.id : null);
      } else {
        setSelectedOptionId(null);
      }
    } else {
      // Transition to loading animation screen before result
      setScreen('loading');
    }
  };

  // Move to previous question
  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      const prevIdx = currentQuestionIndex - 1;
      setCurrentQuestionIndex(prevIdx);
      const prevAnsType = answers[prevIdx];
      if (prevAnsType) {
        const prevQ = QUESTIONS[prevIdx];
        const opt = prevQ.options.find((o) => o.personality === prevAnsType);
        setSelectedOptionId(opt ? opt.id : null);
      } else {
        setSelectedOptionId(null);
      }
    } else {
      setScreen('home');
    }
  };

  // Calculate scores tally
  const getScoresTally = (): Record<PersonalityType, number> => {
    const tally: Record<PersonalityType, number> = {
      笋失惨重: 0,
      葱动消费: 0,
      精打细蒜: 0,
      菇注一掷: 0,
      姜就一下: 0,
    };

    (Object.values(answers) as PersonalityType[]).forEach((pType) => {
      if (tally[pType] !== undefined) {
        tally[pType] += 1;
      }
    });

    return tally;
  };

  // Determine winning personality
  const getResultPersonality = (): PersonalityType => {
    const tally = getScoresTally();
    let winningType: PersonalityType = '笋失惨重';
    let maxVotes = -1;

    // Order priority if tied
    const order: PersonalityType[] = ['笋失惨重', '葱动消费', '精打细蒜', '菇注一掷', '姜就一下'];

    for (const typeKey of order) {
      const votes = tally[typeKey] || 0;
      if (votes > maxVotes) {
        maxVotes = votes;
        winningType = typeKey;
      }
    }

    return winningType;
  };

  const winningType = getResultPersonality();
  const personalityDetail = PERSONALITY_DETAILS[winningType];
  const currentQuestion = QUESTIONS[currentQuestionIndex];

  return (
    <div className="relative w-full min-h-screen bg-[#ea6138] flex items-center justify-center p-0 sm:p-6 font-sans text-stone-900 overflow-x-hidden">
      {/* Vintage Collage Background Elements */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none"></div>
      <div className="absolute top-12 left-12 w-56 h-56 bg-amber-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-12 right-12 w-80 h-80 bg-rose-300/30 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Side Decorative Collage Stickers for Large Screens */}
      <div className="absolute top-16 right-12 space-y-5 hidden xl:block z-0 pointer-events-none">
        <div className="px-5 py-2.5 bg-[#fef8e7] border-2 border-amber-950/20 rounded-2xl shadow-lg flex items-center justify-center font-black text-sm rotate-3 transform hover:rotate-6 transition-transform">
          葱动消费 🌿
        </div>
        <div className="px-5 py-2.5 bg-[#fff1cc] border-2 border-amber-950/20 rounded-2xl shadow-lg flex items-center justify-center font-black text-sm -rotate-3 transform hover:-rotate-6 transition-transform">
          笋失惨重 🎋
        </div>
        <div className="px-5 py-2.5 bg-[#fce7f3] border-2 border-amber-950/20 rounded-2xl shadow-lg flex items-center justify-center font-black text-sm rotate-2 text-pink-900">
          菇注一掷 🍄
        </div>
        <div className="px-5 py-2.5 bg-[#e0f2fe] border-2 border-amber-950/20 rounded-2xl shadow-lg flex items-center justify-center font-black text-sm -rotate-4 text-sky-900">
          姜就一下 🫚
        </div>
        <div className="px-5 py-2.5 bg-[#dcfce7] border-2 border-amber-950/20 rounded-2xl shadow-lg flex items-center justify-center font-black text-sm rotate-3 text-emerald-900">
          精打细蒜 🧄
        </div>
      </div>

      <div className="absolute bottom-10 left-10 text-white/60 font-black text-4xl leading-none tracking-tight hidden lg:block pointer-events-none italic font-serif">
        VINTAGE<br />COLLAGE<br />ART
      </div>

      {/* Main App H5 Mobile Stage Wrapper with 375x812 iPhone Dimensions */}
      <div className="relative w-full sm:w-[375px] max-w-[375px] h-[100vh] sm:h-[812px] max-h-[812px] bg-[#fbf8ed] sm:rounded-[40px] border-0 sm:border-4 sm:border-stone-800/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col z-10 shrink-0">
        
        {/* Render current screen */}
        <div className="flex-1 relative overflow-hidden flex flex-col">
          {screen === 'home' && (
            <HomePage
              onStart={handleStartQuiz}
              onShare={() => setIsShareModalOpen(true)}
            />
          )}

          {screen === 'quiz' && (
            <QuestionPage
              question={currentQuestion}
              currentIndex={currentQuestionIndex}
              totalQuestions={QUESTIONS.length}
              selectedOptionId={selectedOptionId}
              onSelectOption={handleSelectOption}
              onNext={handleNextQuestion}
              onPrev={handlePrevQuestion}
              onBackToHome={() => setScreen('home')}
              onShare={() => setIsShareModalOpen(true)}
            />
          )}

          {screen === 'loading' && (
            <LoadingPage
              onComplete={() => setScreen('result')}
              onShare={() => setIsShareModalOpen(true)}
            />
          )}

          {screen === 'result' && (
            <ResultPage
              personality={personalityDetail}
              scores={getScoresTally()}
              onRestart={handleStartQuiz}
              onShare={() => setIsShareModalOpen(true)}
            />
          )}
        </div>

      </div>

      {/* Global Share Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        personality={screen === 'result' ? personalityDetail : undefined}
      />
    </div>
  );
}
