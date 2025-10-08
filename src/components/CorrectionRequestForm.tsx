import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface CorrectionRequestFormProps {
  certificateNumber?: string;
  onSubmit?: (request: any) => void;
}

export function CorrectionRequestForm({ certificateNumber, onSubmit }: CorrectionRequestFormProps) {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  const categories = [
    { value: 'personal-info', label: '개인정보 수정' },
    { value: 'education', label: '학력사항 정정' },
    { value: 'experience', label: '경력사항 정정' },
    { value: 'qualification', label: '자격증 정정' },
    { value: 'language', label: '언어능력 정정' },
    { value: 'other', label: '기타' }
  ];

  const handleSubmit = () => {
    if (!category || !description.trim()) {
      toast.error('모든 필수 항목을 입력해주세요');
      return;
    }

    const request = {
      certificateNumber,
      category,
      description,
      requestDate: new Date().toISOString(),
      status: 'submitted'
    };

    onSubmit?.(request);
    toast.success('정정 요청이 제출되었습니다. 검토 후 연락드리겠습니다.');
    
    // Reset form
    setCategory('');
    setDescription('');
  };

  return (
    <Card>
      <CardHeader>
        <h3>경력 정정 신청</h3>
        <p className="text-sm text-muted-foreground">
          등록된 정보의 수정이 필요한 경우 신청해주세요
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <AlertCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5" />
          <div className="flex-1 text-sm text-blue-900 dark:text-blue-100">
            <p>정정 신청 시 증빙서류가 필요할 수 있습니다.</p>
            <p className="text-xs mt-1 text-blue-700 dark:text-blue-300">
              심사 기간: 영업일 기준 3-5일
            </p>
          </div>
        </div>

        {certificateNumber && (
          <div className="space-y-2">
            <Label>인증번호</Label>
            <p className="text-sm px-3 py-2 bg-muted rounded-md">{certificateNumber}</p>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="category">정정 항목 *</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger id="category">
              <SelectValue placeholder="정정이 필요한 항목을 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">상세 내용 *</Label>
          <Textarea
            id="description"
            placeholder="정정이 필요한 내용을 구체적으로 작성해주세요&#10;예시: 근무기간 오류 - 2020년 3월 → 2020년 5월로 수정 필요"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={6}
          />
          <p className="text-xs text-muted-foreground">
            변경 전/후 내용을 명확히 기재해주세요
          </p>
        </div>

        <div className="flex gap-2">
          <Button onClick={handleSubmit} className="flex-1">
            정정 신청
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              setCategory('');
              setDescription('');
            }}
          >
            초기화
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
