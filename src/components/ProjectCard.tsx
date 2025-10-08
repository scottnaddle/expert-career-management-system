import { Project } from '../types';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Clock, Building } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onApply?: (project: Project) => void;
}

const fieldLabels: Record<string, string> = {
  education: '교육',
  health: '보건',
  environment: '환경',
  infrastructure: '인프라',
  governance: '거버넌스',
  agriculture: '농업'
};

const levelLabels = {
  beginner: '초급',
  intermediate: '중급',
  advanced: '고급',
  expert: '전문가'
};

const statusLabels = {
  open: '모집중',
  'in-progress': '진행중',
  completed: '완료'
};

const statusColors = {
  open: 'bg-green-100 text-green-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  completed: 'bg-gray-100 text-gray-800'
};

export function ProjectCard({ project, onApply }: ProjectCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3>{project.title}</h3>
            <div className="flex items-center gap-2 mt-2">
              <Badge className={statusColors[project.status]}>
                {statusLabels[project.status]}
              </Badge>
              <Badge variant="outline">{fieldLabels[project.field]}</Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm">{project.description}</p>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Building className="h-4 w-4" />
          <span>{project.organization}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{project.country}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>{project.duration}</span>
        </div>
        <div className="space-y-1">
          <p className="text-sm">요구사항:</p>
          <div className="flex flex-wrap gap-1">
            <Badge variant="secondary">{levelLabels[project.requiredLevel]} 이상</Badge>
            {project.requiredLanguages.map((lang) => (
              <Badge key={lang} variant="secondary">{lang}</Badge>
            ))}
          </div>
        </div>
      </CardContent>
      {onApply && project.status === 'open' && (
        <CardFooter>
          <Button onClick={() => onApply(project)} className="w-full">
            지원하기
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
