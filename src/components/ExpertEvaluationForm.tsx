import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Star } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ExpertEvaluationFormProps {
  expertName: string;
  projectTitle: string;
  onSubmit?: (evaluation: any) => void;
}

export function ExpertEvaluationForm({ expertName, projectTitle, onSubmit }: ExpertEvaluationFormProps) {
  const [ratings, setRatings] = useState({
    expertise: 0,
    communication: 0,
    reliability: 0,
    problemSolving: 0,
    overall: 0
  });
  const [comments, setComments] = useState('');

  const categories = [
    { key: 'expertise' as const, label: '전문성' },
    { key: 'communication' as const, label: '의사소통' },
    { key: 'reliability' as const, label: '신뢰성' },
    { key: 'problemSolving' as const, label: '문제해결 능력' },
    { key: 'overall' as const, label: '종합 평가' }
  ];

  const handleRatingClick = (category: keyof typeof ratings, rating: number) => {
    setRatings({ ...ratings, [category]: rating });
  };

  const handleSubmit = () => {
    const allRated = Object.values(ratings).every(r => r > 0);
    if (!allRated) {
      toast.error('모든 항목을 평가해주세요');
      return;
    }

    const evaluation = {
      expertName,
      projectTitle,
      ratings,
      comments,
      date: new Date().toISOString()
    };

    onSubmit?.(evaluation);
    toast.success('평가가 제출되었습니다');
  };

  return (
    <Card>
      <CardHeader>
        <h3>전문가 평가</h3>
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">전문가: {expertName}</p>
          <p className="text-sm text-muted-foreground">프로젝트: {projectTitle}</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {categories.map((category) => (
          <div key={category.key} className="space-y-2">
            <Label>{category.label}</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => handleRatingClick(category.key, rating)}
                  className="focus:outline-none transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-8 w-8 ${
                      rating <= ratings[category.key]
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-sm text-muted-foreground self-center">
                {ratings[category.key] > 0 ? `${ratings[category.key]}점` : '미평가'}
              </span>
            </div>
          </div>
        ))}

        <div className="space-y-2">
          <Label htmlFor="comments">상세 의견 (선택사항)</Label>
          <Textarea
            id="comments"
            placeholder="전문가에 대한 상세한 피드백을 작성해주세요"
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows={4}
          />
        </div>

        <Button onClick={handleSubmit} className="w-full">
          평가 제출
        </Button>
      </CardContent>
    </Card>
  );
}
