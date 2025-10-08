import { Expert } from '../types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader } from './ui/card';
import { GraduationCap, Briefcase, Award, Globe } from 'lucide-react';

interface ExpertProfileDialogProps {
  expert: Expert | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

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

export function ExpertProfileDialog({ expert, open, onOpenChange }: ExpertProfileDialogProps) {
  if (!expert) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={expert.photo} alt={expert.name} />
              <AvatarFallback>{expert.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <DialogTitle>{expert.name}</DialogTitle>
              <DialogDescription>{expert.email}</DialogDescription>
              <div className="flex items-center gap-2 mt-2">
                <Badge>{levelLabels[expert.level]}</Badge>
                {expert.fields.map((field) => (
                  <Badge key={field} variant="outline">
                    {fieldLabels[field]}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="education" className="mt-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="education">학력</TabsTrigger>
            <TabsTrigger value="experience">경력</TabsTrigger>
            <TabsTrigger value="languages">언어</TabsTrigger>
            <TabsTrigger value="certifications">자격증</TabsTrigger>
          </TabsList>

          <TabsContent value="education" className="space-y-4">
            {expert.education.map((edu, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <GraduationCap className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <h4>{edu.degree}</h4>
                      <p className="text-sm text-muted-foreground">{edu.institution}</p>
                      <p className="text-sm text-muted-foreground">{edu.year}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="experience" className="space-y-4">
            {expert.experience.map((exp, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <Briefcase className="h-5 w-5 text-primary mt-1" />
                    <div className="flex-1">
                      <h4>{exp.title}</h4>
                      <p className="text-sm text-muted-foreground">{exp.organization} · {exp.country}</p>
                      <p className="text-sm text-muted-foreground">{exp.startDate} ~ {exp.endDate}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{exp.description}</p>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="languages" className="space-y-4">
            {expert.languages.map((lang, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Globe className="h-5 w-5 text-primary" />
                      <h4>{lang.language}</h4>
                    </div>
                    <Badge variant="secondary">{lang.proficiency}</Badge>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="certifications" className="space-y-4">
            {expert.certifications.map((cert, idx) => (
              <Card key={idx}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-primary" />
                    <h4>{cert}</h4>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
