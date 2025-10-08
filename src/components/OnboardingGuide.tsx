import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { UserPlus, FileText, FileCheck, Award, Briefcase, Star } from 'lucide-react';

interface OnboardingGuideProps {
  userRole: 'expert' | 'organization' | 'admin';
}

export function OnboardingGuide({ userRole }: OnboardingGuideProps) {
  const expertSteps = [
    {
      icon: UserPlus,
      title: '회원가입',
      description: '기본 정보를 등록하고 계정을 생성하세요',
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      icon: FileText,
      title: '경력 등록',
      description: '학력, 경력, 자격증, 언어능력 등을 입력하세요',
      color: 'text-green-500',
      bg: 'bg-green-50 dark:bg-green-950/20'
    },
    {
      icon: FileCheck,
      title: '서류 제출',
      description: '증빙서류를 업로드하고 검증을 받으세요',
      color: 'text-yellow-500',
      bg: 'bg-yellow-50 dark:bg-yellow-950/20'
    },
    {
      icon: Award,
      title: '인증서 발급',
      description: '심사 완료 후 공식 인증서를 받으세요',
      color: 'text-purple-500',
      bg: 'bg-purple-50 dark:bg-purple-950/20'
    },
    {
      icon: Briefcase,
      title: '프로젝트 매칭',
      description: '적합한 프로젝트에 지원하고 참여하세요',
      color: 'text-pink-500',
      bg: 'bg-pink-50 dark:bg-pink-950/20'
    },
    {
      icon: Star,
      title: '평가 받기',
      description: '프로젝트 완료 후 평가를 축적하세요',
      color: 'text-orange-500',
      bg: 'bg-orange-50 dark:bg-orange-950/20'
    }
  ];

  const organizationSteps = [
    {
      icon: UserPlus,
      title: '기관 등록',
      description: '기관 정보를 등록하고 승인을 받으세요',
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      icon: Briefcase,
      title: '프로젝트 등록',
      description: '프로젝트 요구사항을 상세히 작성하세요',
      color: 'text-green-500',
      bg: 'bg-green-50 dark:bg-green-950/20'
    },
    {
      icon: FileCheck,
      title: '전문가 검색',
      description: 'AI 추천 또는 검색으로 적합한 전문가를 찾으세요',
      color: 'text-yellow-500',
      bg: 'bg-yellow-50 dark:bg-yellow-950/20'
    },
    {
      icon: Award,
      title: '후보자 검증',
      description: '인증서를 확인하고 전문가를 선정하세요',
      color: 'text-purple-500',
      bg: 'bg-purple-50 dark:bg-purple-950/20'
    },
    {
      icon: Star,
      title: '평가 제출',
      description: '프로젝트 종료 후 전문가를 평가하세요',
      color: 'text-pink-500',
      bg: 'bg-pink-50 dark:bg-pink-950/20'
    }
  ];

  const adminSteps = [
    {
      icon: FileCheck,
      title: '신청 접수',
      description: '전문가의 인증 신청을 확인하세요',
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-950/20'
    },
    {
      icon: FileText,
      title: '서류 검토',
      description: '제출된 증빙서류를 검토하고 진위를 확인하세요',
      color: 'text-green-500',
      bg: 'bg-green-50 dark:bg-green-950/20'
    },
    {
      icon: Award,
      title: '승인/보완요청',
      description: '심사 결과에 따라 승인 또는 보완을 요청하세요',
      color: 'text-yellow-500',
      bg: 'bg-yellow-50 dark:bg-yellow-950/20'
    },
    {
      icon: FileCheck,
      title: '인증서 발급',
      description: '공식 인증서를 발급하고 기록을 유지하세요',
      color: 'text-purple-500',
      bg: 'bg-purple-50 dark:bg-purple-950/20'
    }
  ];

  const steps = userRole === 'expert' ? expertSteps : 
                userRole === 'organization' ? organizationSteps : 
                adminSteps;

  return (
    <Card className="h-full">
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="text-center pb-2">
            <h3 className="text-lg">
              {userRole === 'expert' ? '전문가 인증 절차' :
               userRole === 'organization' ? '기관 이용 절차' :
               '관리자 업무 흐름'}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {userRole === 'expert' ? '경력 등록부터 프로젝트 매칭까지' :
               userRole === 'organization' ? '전문가 검색부터 평가까지' :
               '신청 접수부터 인증서 발급까지'}
            </p>
          </div>

          <div className="space-y-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/30"
                >
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary flex-shrink-0">
                    <span className="text-xs">{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">{step.title}</p>
                  </div>
                  <div className={`p-1.5 rounded-lg ${step.bg} flex-shrink-0`}>
                    <Icon className={`h-4 w-4 ${step.color}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
