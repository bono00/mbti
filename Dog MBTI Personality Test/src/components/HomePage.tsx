import { Button } from './ui/button';
import { ShareButtons } from './ShareButtons';
import { Moon, Sun } from 'lucide-react';
import exampleImage from 'figma:asset/ca8e7e62277224640e9a66f7512b30fc9b3925f3.png';

interface HomePageProps {
  onStartTest: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function HomePage({ onStartTest, isDarkMode, onToggleDarkMode }: HomePageProps) {
  return (
    <div className={`min-h-screen relative overflow-hidden ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 to-gray-800' 
        : 'bg-gradient-to-br from-blue-500 to-purple-600'
    }`}>
      {/* Background Shapes */}
      <div className={`absolute top-16 right-8 w-40 h-40 rounded-full ${
        isDarkMode ? 'bg-white/10' : 'bg-white/20'
      }`}></div>
      <div className={`absolute bottom-32 left-8 w-24 h-24 rounded-full ${
        isDarkMode ? 'bg-white/8' : 'bg-white/15'
      }`}></div>
      <div className={`absolute top-1/3 left-12 w-16 h-16 rounded-full ${
        isDarkMode ? 'bg-white/12' : 'bg-white/25'
      }`}></div>
      <div className={`absolute bottom-16 right-16 w-32 h-16 rounded-full rotate-45 ${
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
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleDarkMode}
          className="w-10 h-10 p-0 text-white/80 hover:text-white hover:bg-white/20"
        >
          {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-6 pb-16">
        <div className="text-center mb-16">
          <div className="w-32 h-32 mx-auto mb-8 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-6xl">🐕</span>
          </div>
          
          <h1 className="text-white text-3xl font-bold leading-tight mb-4">
            강아지 MBTI<br />성격 테스트
          </h1>
          
          <p className="text-white/80 text-lg">
            우리 강아지 성격 유형을<br />알아보세요
          </p>
        </div>

        <div className="space-y-6 max-w-sm mx-auto w-full">
          <Button 
            onClick={onStartTest}
            className="w-full h-14 text-lg font-medium bg-white text-gray-900 hover:bg-white/90 rounded-2xl shadow-lg"
          >
            테스트 시작하기
          </Button>

          <div className="text-center">
            <p className="text-white/60 text-sm mb-4">
              친구들과 함께 해보세요!
            </p>
            <div className="flex justify-center">
              <div className="bg-white/10 p-4 rounded-2xl">
                <ShareButtons 
                  title="강아지 MBTI 성격 테스트"
                  description="우리 강아지 성격 유형을 알아보세요 🐶"
                />
              </div>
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