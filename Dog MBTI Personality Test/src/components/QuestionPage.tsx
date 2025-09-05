import { Button } from './ui/button';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { questions } from '../data/mbtiData';
import { ArrowLeft, ArrowRight, X, Moon, Sun } from 'lucide-react';
import exampleImage from 'figma:asset/ca8e7e62277224640e9a66f7512b30fc9b3925f3.png';

interface QuestionPageProps {
  currentQuestion: number;
  answers: Record<number, string>;
  onAnswer: (questionId: number, answer: string) => void;
  onNext: () => void;
  onPrev: () => void;
  onComplete: () => void;
  onHome: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function QuestionPage({ 
  currentQuestion, 
  answers, 
  onAnswer, 
  onNext, 
  onPrev,
  onComplete,
  onHome,
  isDarkMode,
  onToggleDarkMode
}: QuestionPageProps) {
  const question = questions[currentQuestion - 1];
  const selectedAnswer = answers[question.id];

  const handleNext = () => {
    if (currentQuestion === questions.length) {
      onComplete();
    } else {
      onNext();
    }
  };

  // 질문별로 다른 그라데이션과 도형 스타일
  const getQuestionStyle = (questionNumber: number) => {
    const lightStyles = [
      {
        gradient: 'from-green-400 to-green-600',
        shapes: (
          <>
            <div className="absolute top-20 right-8 w-32 h-32 bg-white/20 rounded-full"></div>
            <div className="absolute bottom-40 left-4 w-16 h-16 bg-white/15 rounded-full"></div>
            <div className="absolute top-32 left-12 w-8 h-8 bg-white/25 rounded-full"></div>
          </>
        )
      },
      {
        gradient: 'from-purple-400 to-purple-600',
        shapes: (
          <>
            <div className="absolute top-16 left-8 w-24 h-48 bg-white/20 rounded-full rotate-45"></div>
            <div className="absolute bottom-32 right-8 w-20 h-20 bg-white/15 rounded-full"></div>
            <div className="absolute top-48 right-12 w-12 h-12 bg-white/25 rounded-full"></div>
          </>
        )
      },
      {
        gradient: 'from-lime-300 to-green-400',
        shapes: (
          <>
            <div className="absolute top-24 right-4 w-40 h-20 bg-white/20 rounded-full rotate-12"></div>
            <div className="absolute bottom-48 left-8 w-24 h-24 bg-white/15 rounded-full"></div>
            <div className="absolute top-56 left-16 w-6 h-6 bg-white/30 rounded-full"></div>
          </>
        )
      },
      {
        gradient: 'from-yellow-300 to-lime-400',
        shapes: (
          <>
            <div className="absolute top-20 left-4 w-28 h-56 bg-white/20 rounded-full rotate-12"></div>
            <div className="absolute bottom-40 right-6 w-32 h-16 bg-white/15 rounded-full rotate-45"></div>
            <div className="absolute top-40 right-20 w-10 h-10 bg-white/25 rounded-full"></div>
          </>
        )
      }
    ];

    const darkStyles = [
      {
        gradient: 'from-gray-800 to-gray-900',
        shapes: (
          <>
            <div className="absolute top-20 right-8 w-32 h-32 bg-white/10 rounded-full"></div>
            <div className="absolute bottom-40 left-4 w-16 h-16 bg-white/8 rounded-full"></div>
            <div className="absolute top-32 left-12 w-8 h-8 bg-white/12 rounded-full"></div>
          </>
        )
      },
      {
        gradient: 'from-slate-800 to-slate-900',
        shapes: (
          <>
            <div className="absolute top-16 left-8 w-24 h-48 bg-white/10 rounded-full rotate-45"></div>
            <div className="absolute bottom-32 right-8 w-20 h-20 bg-white/8 rounded-full"></div>
            <div className="absolute top-48 right-12 w-12 h-12 bg-white/12 rounded-full"></div>
          </>
        )
      },
      {
        gradient: 'from-neutral-800 to-neutral-900',
        shapes: (
          <>
            <div className="absolute top-24 right-4 w-40 h-20 bg-white/10 rounded-full rotate-12"></div>
            <div className="absolute bottom-48 left-8 w-24 h-24 bg-white/8 rounded-full"></div>
            <div className="absolute top-56 left-16 w-6 h-6 bg-white/15 rounded-full"></div>
          </>
        )
      },
      {
        gradient: 'from-zinc-800 to-zinc-900',
        shapes: (
          <>
            <div className="absolute top-20 left-4 w-28 h-56 bg-white/10 rounded-full rotate-12"></div>
            <div className="absolute bottom-40 right-6 w-32 h-16 bg-white/8 rounded-full rotate-45"></div>
            <div className="absolute top-40 right-20 w-10 h-10 bg-white/12 rounded-full"></div>
          </>
        )
      }
    ];
    
    const styles = isDarkMode ? darkStyles : lightStyles;
    const index = (questionNumber - 1) % styles.length;
    return styles[index];
  };

  const currentStyle = getQuestionStyle(currentQuestion);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${currentStyle.gradient} relative overflow-hidden`}>
      {/* Background Shapes */}
      {currentStyle.shapes}
      
      {/* Header */}
      <div className="relative z-10 flex items-center justify-between p-4 pt-12">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
          isDarkMode ? 'bg-white/10' : 'bg-white/20'
        }`}>
          <img src={exampleImage} alt="Avatar" className="w-6 h-6 rounded-full object-cover" />
        </div>
        <div className="text-white/80 text-sm font-medium">
          내새꾸 MBTI
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleDarkMode}
            className="w-10 h-10 p-0 text-white/80 hover:text-white hover:bg-white/20"
          >
            {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onHome}
            className="w-10 h-10 p-0 text-white/80 hover:text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Question Number */}
      <div className="relative z-10 text-center mt-8">
        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full text-white font-medium text-lg ${
          isDarkMode ? 'bg-white/10' : 'bg-white/20'
        }`}>
          {currentQuestion}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 pb-40">
        <div className="text-center mb-12">
          <h1 className="text-white text-2xl font-bold leading-tight max-w-xs mx-auto">
            {question.text}
          </h1>
        </div>

        {/* Options */}
        <div className="space-y-4 max-w-sm mx-auto w-full">
          <RadioGroup
            value={selectedAnswer}
            onValueChange={(value) => onAnswer(question.id, value)}
            className="space-y-4"
          >
            {question.options.map((option, index) => (
              <div key={index} className="relative">
                <input
                  type="radio"
                  id={`option-${index}`}
                  name={`question-${question.id}`}
                  value={option.value}
                  checked={selectedAnswer === option.value}
                  onChange={() => onAnswer(question.id, option.value)}
                  className="sr-only"
                />
                <Label 
                  htmlFor={`option-${index}`}
                  className={`
                    block w-full p-4 rounded-2xl text-center cursor-pointer transition-all duration-200
                    ${selectedAnswer === option.value 
                      ? 'bg-white text-gray-900 shadow-lg transform scale-105' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                    }
                  `}
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>

      {/* Fixed Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/10 backdrop-blur-sm p-4 z-20">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handleNext}
            disabled={!selectedAnswer}
            className="w-full h-14 bg-white text-gray-900 hover:bg-white/90 rounded-2xl font-medium text-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {currentQuestion === questions.length ? '결과 보기' : '다음'}
          </Button>
          
          <div className="flex justify-between items-center mt-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onPrev}
              disabled={currentQuestion === 1}
              className="text-white/70 hover:text-white hover:bg-white/20 disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              이전
            </Button>

            <div className="text-white/60 text-sm">
              {currentQuestion} / {questions.length}
            </div>

            <div className="w-16"></div> {/* Spacer for balance */}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
          <div 
            className="h-full bg-white transition-all duration-300"
            style={{ width: `${(currentQuestion / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Bottom padding to account for fixed button */}
      <div className="h-32"></div>
    </div>
  );
}