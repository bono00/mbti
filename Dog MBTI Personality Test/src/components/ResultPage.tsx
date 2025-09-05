import { Button } from './ui/button';
import { ShareButtons } from './ShareButtons';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mbtiResults } from '../data/mbtiData';
import { RefreshCw, X, Moon, Sun } from 'lucide-react';
import exampleImage from 'figma:asset/ca8e7e62277224640e9a66f7512b30fc9b3925f3.png';

interface ResultPageProps {
  mbtiType: string;
  onRestart: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function ResultPage({ mbtiType, onRestart, isDarkMode, onToggleDarkMode }: ResultPageProps) {
  const result = mbtiResults[mbtiType];

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p>결과를 찾을 수 없습니다.</p>
          <Button onClick={onRestart} className="mt-4">
            다시 시작하기
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen relative overflow-hidden ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-green-400 to-blue-500'
    }`}>
      {/* Background Shapes */}
      <div className={`absolute top-20 right-8 w-32 h-32 rounded-full ${
        isDarkMode ? 'bg-white/10' : 'bg-white/20'
      }`}></div>
      <div className={`absolute bottom-40 left-4 w-16 h-16 rounded-full ${
        isDarkMode ? 'bg-white/8' : 'bg-white/15'
      }`}></div>
      <div className={`absolute top-32 left-12 w-8 h-8 rounded-full ${
        isDarkMode ? 'bg-white/12' : 'bg-white/25'
      }`}></div>
      <div className={`absolute bottom-16 right-16 w-40 h-20 rounded-full rotate-12 ${
        isDarkMode ? 'bg-white/10' : 'bg-white/20'
      }`}></div>
      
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
            onClick={onRestart}
            className="w-10 h-10 p-0 text-white/80 hover:text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 px-6 pb-8">
        <div className="text-center mb-8">
          <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
            isDarkMode ? 'bg-white/10' : 'bg-white/20'
          }`}>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1609348490161-a879e4327ae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMGRvZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1NjgwODI5MXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt={`${result.type} 강아지 캐릭터`}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          
          <h1 className="text-white text-2xl font-bold mb-2">
            우리 강아지는 {result.type}형! 🎉
          </h1>
          
          <h2 className="text-white/80 text-lg mb-4">
            {result.title}
          </h2>

          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {result.traits.map((trait, index) => (
              <span key={index} className={`px-3 py-1 text-white text-sm rounded-full ${
                isDarkMode ? 'bg-white/10' : 'bg-white/20'
              }`}>
                {trait}
              </span>
            ))}
          </div>

          <p className="text-white/90 text-base leading-relaxed max-w-xs mx-auto">
            {result.description}
          </p>
        </div>

        {/* Guide Cards */}
        <div className="space-y-4 max-w-sm mx-auto">
          <h3 className="text-white text-lg font-medium text-center mb-4">
            우리 강아지 케어 가이드
          </h3>
          
          <div className={`rounded-2xl p-4 ${
            isDarkMode ? 'bg-white/10' : 'bg-white/20'
          }`}>
            <h4 className="flex items-center gap-2 text-white font-medium mb-2">
              🍽 밥 습관
            </h4>
            <p className="text-white/80 text-sm leading-relaxed">
              {result.guide.food}
            </p>
          </div>

          <div className={`rounded-2xl p-4 ${
            isDarkMode ? 'bg-white/10' : 'bg-white/20'
          }`}>
            <h4 className="flex items-center gap-2 text-white font-medium mb-2">
              🚶 산책 코스
            </h4>
            <p className="text-white/80 text-sm leading-relaxed">
              {result.guide.walk}
            </p>
          </div>

          <div className={`rounded-2xl p-4 ${
            isDarkMode ? 'bg-white/10' : 'bg-white/20'
          }`}>
            <h4 className="flex items-center gap-2 text-white font-medium mb-2">
              🧸 장난감
            </h4>
            <p className="text-white/80 text-sm leading-relaxed">
              {result.guide.toy}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-6 max-w-sm mx-auto mt-8">
          <Button
            onClick={onRestart}
            className="w-full h-12 bg-white text-gray-900 hover:bg-white/90 rounded-2xl flex items-center justify-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            다시 테스트하기
          </Button>

          <div className="text-center">
            <p className="text-white/60 text-sm mb-4">
              결과를 친구들과 공유해보세요!
            </p>
            <div className={`p-4 rounded-2xl ${
              isDarkMode ? 'bg-white/5' : 'bg-white/10'
            }`}>
              <ShareButtons 
                result={result.type}
                title={result.title}
                description={result.description}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Brand */}
      <div className="relative z-10 text-center pb-8">
        <div className="text-white/80 font-bold text-lg">
          내새꾸 MBTI
        </div>
      </div>
    </div>
  );
}