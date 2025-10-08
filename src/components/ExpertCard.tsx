import { Expert } from '../types';
import { Badge } from './ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Star, MapPin, Briefcase } from 'lucide-react';
import { Button } from './ui/button';

interface ExpertCardProps {
  expert: Expert;
  onViewProfile: (expert: Expert) => void;
}

const levelColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-blue-100 text-blue-800',
  advanced: 'bg-purple-100 text-purple-800',
  expert: 'bg-amber-100 text-amber-800'
};

const levelLabels = {
  beginner: '초급',
  intermediate: '중급',
  advanced: '고급',
  expert: '전문가'
};

const fieldLabels: Record<string, string> = {
  education: '교육',
  health: '보건',
  environment: '환경',
  infrastructure: '인프라',
  governance: '거버넌스',
  agriculture: '농업'
};

export function ExpertCard({ expert, onViewProfile }: ExpertCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={expert.photo} alt={expert.name} />
            <AvatarFallback>{expert.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3>{expert.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge className={levelColors[expert.level]}>
                {levelLabels[expert.level]}
              </Badge>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm text-muted-foreground">{expert.rating}</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-1">
          {expert.fields.map((field) => (
            <Badge key={field} variant="outline" className="text-xs">
              {fieldLabels[field]}
            </Badge>
          ))}
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{expert.countries.slice(0, 2).join(', ')}{expert.countries.length > 2 ? ' +' : ''}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Briefcase className="h-4 w-4" />
          <span>{expert.projectsCompleted}개 프로젝트 완료 · {expert.yearsOfExperience}년 경력</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {expert.languages.slice(0, 3).map((lang, idx) => (
            <span key={idx} className="text-xs text-muted-foreground">
              {lang.language} ({lang.proficiency}){idx < Math.min(2, expert.languages.length - 1) ? ',' : ''}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={() => onViewProfile(expert)} className="w-full">
          프로필 보기
        </Button>
      </CardFooter>
    </Card>
  );
}
