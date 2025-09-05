import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { QrCode } from 'lucide-react';
import { mbtiResults } from '../data/mbtiData';

interface ShareCardProps {
  mbtiType: string;
}

export function ShareCard({ mbtiType }: ShareCardProps) {
  const result = mbtiResults[mbtiType];

  if (!result) return null;

  return (
    <Card className="w-full max-w-sm bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0">
      <CardContent className="p-6 space-y-4">
        <div className="text-center space-y-2">
          <div className="text-sm opacity-90">
            우리 개 MBTI 결과는?
          </div>
          <h2 className="text-2xl font-bold">
            {result.type}
          </h2>
          <div className="flex flex-wrap gap-1 justify-center">
            {result.traits.map((trait, index) => (
              <Badge key={index} variant="secondary" className="bg-white/20 text-white border-0">
                {trait}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="opacity-90">밥:</span>
            <span>{result.guide.food.slice(0, 15)}...</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-90">산책:</span>
            <span>{result.guide.walk.slice(0, 15)}...</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-90">장난감:</span>
            <span>{result.guide.toy.slice(0, 15)}...</span>
          </div>
        </div>

        <div className="text-center pt-2 border-t border-white/20">
          <div className="flex items-center justify-center gap-2 text-sm opacity-90">
            <QrCode className="h-4 w-4" />
            👉 지금 테스트하기
          </div>
        </div>
      </CardContent>
    </Card>
  );
}