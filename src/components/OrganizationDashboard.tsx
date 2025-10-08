import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Briefcase, Users, Star, TrendingUp } from 'lucide-react';

export function OrganizationDashboard() {
  const stats = [
    {
      label: '등록된 프로젝트',
      value: '8',
      change: '+2',
      icon: Briefcase,
      color: 'text-blue-500'
    },
    {
      label: '매칭된 전문가',
      value: '24',
      change: '+5',
      icon: Users,
      color: 'text-green-500'
    },
    {
      label: '평균 만족도',
      value: '4.6',
      change: '+0.2',
      icon: Star,
      color: 'text-yellow-500'
    },
    {
      label: '프로젝트 성공률',
      value: '85%',
      change: '+3%',
      icon: TrendingUp,
      color: 'text-purple-500'
    }
  ];

  const recentMatches = [
    {
      expert: '김민준',
      project: 'Primary Education Quality Improvement',
      status: 'active',
      startDate: '2025-09-01'
    },
    {
      expert: 'Sarah Johnson',
      project: 'Maternal Health Enhancement',
      status: 'active',
      startDate: '2025-08-15'
    },
    {
      expert: '박서연',
      project: 'Water Infrastructure Development',
      status: 'completed',
      startDate: '2025-06-01'
    }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2>기관 대시보드</h2>
        <p className="text-muted-foreground">
          프로젝트 현황과 전문가 매칭 성과를 확인하세요
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                  <span className="text-xs text-green-600">{stat.change}</span>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3>최근 매칭 현황</h3>
              <Button variant="ghost" size="sm">전체보기</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMatches.map((match, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex-1">
                    <p className="text-sm">{match.expert}</p>
                    <p className="text-xs text-muted-foreground">{match.project}</p>
                  </div>
                  <Badge variant={match.status === 'active' ? 'default' : 'secondary'}>
                    {match.status === 'active' ? '진행중' : '완료'}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3>빠른 작업</h3>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Briefcase className="mr-2 h-4 w-4" />
              새 프로젝트 등록
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Users className="mr-2 h-4 w-4" />
              전문가 검색
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Star className="mr-2 h-4 w-4" />
              평가 작성
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3>AI 추천 전문가</h3>
              <p className="text-sm text-muted-foreground mb-4">
                진행중인 프로젝트에 적합한 전문가를 AI가 자동으로 추천해드립니다
              </p>
              <Button>추천 받기</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
