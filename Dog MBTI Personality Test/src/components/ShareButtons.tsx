import { Share2, Instagram, MessageCircle, Copy } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

interface ShareButtonsProps {
  result?: string;
  title: string;
  description: string;
}

export function ShareButtons({ result, title, description }: ShareButtonsProps) {
  const url = window.location.href;
  const shareText = result 
    ? `우리 강아지는 ${result}형! ${title} - ${description}`
    : "강아지 MBTI 성격 테스트 - 내새꾸 MBTI";

  const handleShare = (platform: string) => {
    switch (platform) {
      case 'instagram':
        // Instagram doesn't support direct URL sharing, so we copy to clipboard
        navigator.clipboard.writeText(`${shareText}\n${url}`);
        toast.success('Instagram용 텍스트가 복사되었습니다!');
        break;
      case 'threads':
        window.open(`https://threads.net/intent/post?text=${encodeURIComponent(`${shareText}\n${url}`)}`);
        break;
      case 'kakao':
        // Kakao sharing would require SDK setup, so we'll use a fallback
        navigator.clipboard.writeText(`${shareText}\n${url}`);
        toast.success('카카오톡용 텍스트가 복사되었습니다!');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        toast.success('링크가 복사되었습니다!');
        break;
    }
  };

  return (
    <div className="flex gap-2 justify-center flex-wrap">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleShare('instagram')}
        className="flex items-center gap-2 text-white/70 hover:text-white hover:bg-white/20 border border-white/20 hover:border-white/30"
      >
        <Instagram className="h-4 w-4" />
        Instagram
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleShare('threads')}
        className="flex items-center gap-2 text-white/70 hover:text-white hover:bg-white/20 border border-white/20 hover:border-white/30"
      >
        <MessageCircle className="h-4 w-4" />
        Threads
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleShare('kakao')}
        className="flex items-center gap-2 text-white/70 hover:text-white hover:bg-white/20 border border-white/20 hover:border-white/30"
      >
        <MessageCircle className="h-4 w-4" />
        카카오톡
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => handleShare('copy')}
        className="flex items-center gap-2 text-white/70 hover:text-white hover:bg-white/20 border border-white/20 hover:border-white/30"
      >
        <Copy className="h-4 w-4" />
        링크 복사
      </Button>
    </div>
  );
}