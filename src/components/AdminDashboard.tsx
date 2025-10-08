import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { FileCheck, Clock, CheckCircle, XCircle, AlertCircle, Users, Award, Briefcase, TrendingUp, Activity } from 'lucide-react';
import { mockApplications, mockExperts, mockProjects, mockCertificates } from '../lib/mock-data';
import { CertificateApplication } from '../types';

interface AdminDashboardProps {
  onReviewApplication?: (application: CertificateApplication) => void;
  onNavigate?: (tab: string) => void;
}

export function AdminDashboard({ onReviewApplication, onNavigate }: AdminDashboardProps) {
  // 시스템 전체 통계
  const systemOverview = [
    {
      label: '등록 전문가',
      value: mockExperts.length.toString(),
      icon: Users,
      color: 'text-blue-500',
      bg: 'bg-blue-500/10'
    },
    {
      label: '발급 인증서',
      value: mockCertificates.length.toString(),
      icon: Award,
      color: 'text-green-500',
      bg: 'bg-green-500/10'
    },
    {
      label: '진행 프로젝트',
      value: mockProjects.filter(p => p.status === 'in-progress').length.toString(),
      icon: Briefcase,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10'
    },
    {
      label: '이번 주 신청',
      value: '24',
      icon: TrendingUp,
      color: 'text-orange-500',
      bg: 'bg-orange-500/10'
    }
  ];

  const stats = [
    {
      label: '대기중인 신청',
      value: '12',
      icon: Clock,
      color: 'text-orange-500'
    },
    {
      label: '심사중',
      value: '8',
      icon: FileCheck,
      color: 'text-blue-500'
    },
    {
      label: '승인완료',
      value: '145',
      icon: CheckCircle,
      color: 'text-green-500'
    },
    {
      label: '보완요청',
      value: '3',
      icon: AlertCircle,
      color: 'text-yellow-500'
    }
  ];

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'submitted':
        return { label: '제출완료', variant: 'secondary' as const, color: 'text-blue-500' };
      case 'under-review':
        return { label: '심사중', variant: 'default' as const, color: 'text-orange-500' };
      case 'approved':
        return { label: '승인', variant: 'default' as const, color: 'text-green-500' };
      case 'rejected':
        return { label: '반려', variant: 'destructive' as const, color: 'text-red-500' };
      default:
        return { label: status, variant: 'outline' as const, color: 'text-gray-500' };
    }
  };

  const pendingApplications = mockApplications.filter(
    app => app.status === 'submitted' || app.status === 'under-review'
  );

  return (
    <div className="space-y-8">
      <div>
        <h2>관리자 대시보드</h2>
        <p className="text-muted-foreground">
          인증 신청 심사 및 시스템 관리
        </p>
      </div>

      {/* 빠른 액션 */}
      {onNavigate && (
        <div className="grid gap-4 md:grid-cols-4">
          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow border-2 border-primary/20"
            onClick={() => onNavigate('members')}
          >
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm">회원 관리</p>
                  <p className="text-xs text-muted-foreground mt-1">전문가/기관 회원</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('certificates-admin')}
          >
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-3 bg-green-500/10 rounded-lg">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm">인증서 관리</p>
                  <p className="text-xs text-muted-foreground mt-1">발급/만료 관리</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('experts')}
          >
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-3 bg-purple-500/10 rounded-lg">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm">전문가 검색</p>
                  <p className="text-xs text-muted-foreground mt-1">전문가 조회</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate('settings')}
          >
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-3 bg-orange-500/10 rounded-lg">
                  <Activity className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm">시스템 설정</p>
                  <p className="text-xs text-muted-foreground mt-1">정책/비용 관리</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 시스템 전체 현황 */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {systemOverview.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${stat.bg}`}>
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 신청 심사 현황 */}
      <div>
        <h3 className="mb-4">신청 심사 현황</h3>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className={`h-5 w-5 ${stat.color}`} />
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                  <p className="text-3xl">{stat.value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">대기중 신청</TabsTrigger>
          <TabsTrigger value="review">심사중</TabsTrigger>
          <TabsTrigger value="completed">완료</TabsTrigger>
          <TabsTrigger value="system">시스템 관리</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6 space-y-4">
          {pendingApplications.map((application) => {
            const statusInfo = getStatusInfo(application.status);
            
            return (
              <Card key={application.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          {application.expertName.charAt(0)}
                        </div>
                        <div>
                          <p>{application.expertName}</p>
                          <p className="text-sm text-muted-foreground">
                            신청일: {new Date(application.applicationDate).toLocaleDateString('ko-KR')}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Badge variant="outline">
                          {application.requestedLevel === 'expert' ? '전문가' :
                           application.requestedLevel === 'advanced' ? '고급' :
                           application.requestedLevel === 'intermediate' ? '중급' : '초급'}
                        </Badge>
                        {application.requestedFields.map((field) => (
                          <Badge key={field} variant="outline">
                            {field === 'education' ? '교육' :
                             field === 'health' ? '보건' :
                             field === 'environment' ? '환경' :
                             field === 'infrastructure' ? '인프라' :
                             field === 'governance' ? '거버넌스' : '농업'}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <FileCheck className="h-4 w-4 text-muted-foreground" />
                          <span>서류: {application.documents.length}건</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>
                            검증완료: {application.documents.filter(d => d.status === 'verified').length}건
                          </span>
                        </div>
                        {application.paymentStatus === 'paid' && (
                          <Badge variant="outline" className="text-green-600">
                            결제완료
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <Badge variant={statusInfo.variant}>
                        {statusInfo.label}
                      </Badge>
                      <Button
                        size="sm"
                        onClick={() => onReviewApplication?.(application)}
                      >
                        심사하기
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {pendingApplications.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              대기중인 신청이 없습니다
            </div>
          )}
        </TabsContent>

        <TabsContent value="review" className="mt-6">
          <div className="text-center py-12 text-muted-foreground">
            심사중인 신청을 관리하세요
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <div className="text-center py-12 text-muted-foreground">
            완료된 신청 내역
          </div>
        </TabsContent>

        <TabsContent value="system" className="mt-6 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <h3>사용자 관리</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">전문가 회원</span>
                  </div>
                  <span>1,234명</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span className="text-sm">기관 회원</span>
                  </div>
                  <span>89개</span>
                </div>
                <Button variant="outline" className="w-full mt-2">
                  회원 관리
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3>인증서 관리</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span className="text-sm">발급된 인증서</span>
                  </div>
                  <span>856건</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm">만료 예정</span>
                  </div>
                  <span>23건</span>
                </div>
                <Button variant="outline" className="w-full mt-2">
                  인증서 관리
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <h3>최근 등록 전문가</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockExperts.slice(0, 5).map((expert) => (
                <div
                  key={expert.id}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors"
                >
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    {expert.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{expert.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {expert.fields.map(f => 
                        f === 'education' ? '교육' :
                        f === 'health' ? '보건' :
                        f === 'environment' ? '환경' :
                        f === 'infrastructure' ? '인프라' :
                        f === 'governance' ? '거버넌스' : '농업'
                      ).join(', ')}
                    </p>
                  </div>
                  <Badge variant="outline">
                    {expert.level === 'expert' ? '전문가' :
                     expert.level === 'advanced' ? '고급' :
                     expert.level === 'intermediate' ? '중급' : '초급'}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3>시스템 활동 로그</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <Activity className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm">새 전문가 등록</p>
                  <p className="text-xs text-muted-foreground">박서연 - 5분 전</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <Activity className="h-5 w-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm">인증서 발급 완료</p>
                  <p className="text-xs text-muted-foreground">김민준 - 전문가 등급 - 30분 전</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <Activity className="h-5 w-5 text-purple-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm">새 프로젝트 등록</p>
                  <p className="text-xs text-muted-foreground">KOICA - 1시간 전</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
