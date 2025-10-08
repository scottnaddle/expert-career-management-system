import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  UserCircle, 
  FileText, 
  Award, 
  Briefcase, 
  Star, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  FileCheck,
  Edit
} from 'lucide-react';
import { mockCertificates, mockProjects, mockApplications } from '../lib/mock-data';

interface ExpertDashboardProps {
  onNavigate?: (tab: string) => void;
}

export function ExpertDashboard({ onNavigate }: ExpertDashboardProps) {
  // 프로필 완성도 계산
  const profileCompleteness = 85;
  
  // 나의 인증 현황
  const myCertificates = mockCertificates.filter(cert => cert.expertId === '1');
  const myApplications = mockApplications.filter(app => app.expertId === '3');
  
  // 추천 프로젝트 (나의 전문분야와 매칭)
  const recommendedProjects = mockProjects.filter(p => p.status === 'open').slice(0, 3);

  // 나의 통계
  const myStats = {
    yearsExperience: 12,
    projectsCompleted: 15,
    rating: 4.8,
    certificatesIssued: myCertificates.length
  };

  return (
    <div className="space-y-8">
      <div>
        <h2>전문가 대시보드</h2>
        <p className="text-muted-foreground">
          나의 경력 및 인증 현황을 한눈에 확인하세요
        </p>
      </div>

      {/* 빠른 액션 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card 
          className="cursor-pointer hover:shadow-md transition-shadow border-2 border-primary/20"
          onClick={() => onNavigate?.('my-profile')}
        >
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <FileCheck className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm">인증서 신청</p>
                <p className="text-xs text-muted-foreground mt-1">새 인증 발급</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => onNavigate?.('my-profile')}
        >
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <Edit className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm">경력 등록</p>
                <p className="text-xs text-muted-foreground mt-1">프로필 업데이트</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => onNavigate?.('projects')}
        >
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="p-3 bg-purple-500/10 rounded-lg">
                <Briefcase className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm">프로젝트 찾기</p>
                <p className="text-xs text-muted-foreground mt-1">매칭 기회</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => onNavigate?.('certificates')}
        >
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center gap-3">
              <div className="p-3 bg-orange-500/10 rounded-lg">
                <Award className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm">인증서 관리</p>
                <p className="text-xs text-muted-foreground mt-1">발급 내역</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 나의 통계 */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">경력 기간</p>
                <p className="text-2xl">{myStats.yearsExperience}년</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <Briefcase className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">완료 프로젝트</p>
                <p className="text-2xl">{myStats.projectsCompleted}개</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-500/10 rounded-lg">
                <Star className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">평균 평가</p>
                <p className="text-2xl">{myStats.rating}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 rounded-lg">
                <Award className="h-5 w-5 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">발급 인증서</p>
                <p className="text-2xl">{myStats.certificatesIssued}개</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* 프로필 완성도 */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3>프로필 완성도</h3>
              <Badge variant="outline">{profileCompleteness}%</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Progress value={profileCompleteness} />
              <p className="text-sm text-muted-foreground">
                프로필 완성도가 높을수록 프로젝트 매칭 가능성이 높아집니다
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm">기본 정보 등록</p>
                  <p className="text-xs text-muted-foreground">이름, 이메일, 연락처</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm">학력 정보 등록</p>
                  <p className="text-xs text-muted-foreground">2개 학위 등록 완료</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm">경력 정보 등록</p>
                  <p className="text-xs text-muted-foreground">2개 경력 등록 완료</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
                <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm">추천서 업로드</p>
                  <p className="text-xs text-muted-foreground">추천서를 추가하면 신뢰도가 향상됩니다</p>
                </div>
                <Button size="sm" variant="outline">추가</Button>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
                <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm">프로필 사진 등록</p>
                  <p className="text-xs text-muted-foreground">전문적인 프로필 사진을 추가하세요</p>
                </div>
                <Button size="sm" variant="outline">업로드</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 인증 현황 */}
        <Card>
          <CardHeader>
            <h3>인증 현황</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            {myCertificates.map((cert) => {
              const expiryDate = new Date(cert.expiryDate);
              const today = new Date();
              const daysUntilExpiry = Math.floor((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
              const isExpiringSoon = daysUntilExpiry < 90;

              return (
                <div key={cert.id} className="p-3 rounded-lg border">
                  <div className="flex items-start gap-2 mb-2">
                    <Award className="h-4 w-4 text-primary mt-1" />
                    <div className="flex-1">
                      <p className="text-sm">
                        {cert.level === 'expert' ? '전문가' :
                         cert.level === 'advanced' ? '고급' :
                         cert.level === 'intermediate' ? '중급' : '초급'} 등급
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {cert.certificateNumber}
                      </p>
                    </div>
                  </div>
                  {isExpiringSoon && (
                    <Badge variant="outline" className="text-xs">
                      <Clock className="h-3 w-3 mr-1" />
                      {daysUntilExpiry}일 후 만료
                    </Badge>
                  )}
                </div>
              );
            })}

            {myApplications.map((app) => (
              <div key={app.id} className="p-3 rounded-lg border border-dashed">
                <div className="flex items-start gap-2 mb-2">
                  <Clock className="h-4 w-4 text-muted-foreground mt-1" />
                  <div className="flex-1">
                    <p className="text-sm">신청 심사 중</p>
                    <p className="text-xs text-muted-foreground">
                      {app.applicationDate}
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {app.status === 'submitted' ? '제출 완료' :
                   app.status === 'under-review' ? '심사 중' :
                   app.status === 'approved' ? '승인' : '대기'}
                </Badge>
              </div>
            ))}

            <Button 
              className="w-full" 
              variant="outline"
              onClick={() => onNavigate?.('my-profile')}
            >
              <FileCheck className="mr-2 h-4 w-4" />
              새 인증서 신청
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* 추천 프로젝트 */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <h3>나에게 맞는 프로젝트</h3>
              <p className="text-sm text-muted-foreground mt-1">
                전문분야와 경력을 기반으로 추천합니다
              </p>
            </div>
            <Button variant="outline" onClick={() => onNavigate?.('projects')}>
              전체 보기
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recommendedProjects.map((project) => (
              <div
                key={project.id}
                className="p-4 rounded-lg border hover:border-primary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Briefcase className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1">{project.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          {project.organization} · {project.country}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="text-xs">
                            {project.field === 'education' ? '교육' :
                             project.field === 'health' ? '보건' :
                             project.field === 'infrastructure' ? '인프라' :
                             project.field === 'agriculture' ? '농업' :
                             project.field === 'environment' ? '환경' : '거버넌스'}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            기간: {project.duration}
                          </Badge>
                          <Badge className="text-xs bg-green-500/10 text-green-700 dark:text-green-400">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            매칭률 95%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button size="sm">지원하기</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 나의 활동 */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <h3>최근 활동</h3>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <FileCheck className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm">인증서 신청 제출</p>
                <p className="text-xs text-muted-foreground">2일 전</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <Edit className="h-5 w-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm">경력 정보 업데이트</p>
                <p className="text-xs text-muted-foreground">5일 전</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              <Briefcase className="h-5 w-5 text-purple-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm">프로젝트 지원</p>
                <p className="text-xs text-muted-foreground">1주 전</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h3>알림</h3>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
              <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm">인증서 만료 예정</p>
                <p className="text-xs text-muted-foreground">
                  전문가 등급 인증서가 89일 후 만료됩니다
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-950/20">
              <Briefcase className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm">새 프로젝트 추천</p>
                <p className="text-xs text-muted-foreground">
                  3개의 새로운 프로젝트가 등록되었습니다
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
              <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm">서류 검증 완료</p>
                <p className="text-xs text-muted-foreground">
                  경력증명서 검증이 완료되었습니다
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
