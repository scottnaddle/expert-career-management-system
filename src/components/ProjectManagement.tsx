import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Project, ProjectApplication, Expert } from '../types';
import { mockProjects, mockProjectApplications, mockExperts } from '../lib/mock-data';
import { 
  Plus, 
  Users, 
  Calendar, 
  MapPin, 
  Edit, 
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Star
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ProjectManagementProps {
  onViewApplications?: (project: Project) => void;
}

export function ProjectManagement({ onViewApplications }: ProjectManagementProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [applicationsDialogOpen, setApplicationsDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const myProjects = mockProjects; // 실제로는 현재 기관의 프로젝트만 필터링
  
  const getProjectApplications = (projectId: string) => {
    return mockProjectApplications.filter(app => app.projectId === projectId);
  };

  const getApplicationStats = (projectId: string) => {
    const applications = getProjectApplications(projectId);
    return {
      total: applications.length,
      applied: applications.filter(a => a.status === 'applied').length,
      underReview: applications.filter(a => a.status === 'under-review').length,
      shortlisted: applications.filter(a => a.status === 'shortlisted').length,
      selected: applications.filter(a => a.status === 'selected').length
    };
  };

  const handleViewApplications = (project: Project) => {
    setSelectedProject(project);
    setApplicationsDialogOpen(true);
  };

  const handleCreateProject = () => {
    toast.success('프로젝트가 등록되었습니다');
    setCreateDialogOpen(false);
  };

  const handleDeleteProject = (project: Project) => {
    toast.success(`"${project.title}" 프로젝트가 삭제되었습니다`);
  };

  const handleUpdateApplicationStatus = (applicationId: string, status: string) => {
    toast.success('지원자 상태가 업데이트되었습니다');
  };

  const getExpertById = (expertId: string): Expert | undefined => {
    return mockExperts.find(e => e.id === expertId);
  };

  const fieldLabels: Record<string, string> = {
    education: '교육',
    health: '보건',
    environment: '환경',
    infrastructure: '인프라',
    governance: '거버넌스',
    agriculture: '농업'
  };

  const levelLabels: Record<string, string> = {
    beginner: '초급',
    intermediate: '중급',
    advanced: '고급',
    expert: '전문가'
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2>프로젝트 관리</h2>
          <p className="text-muted-foreground">
            프로젝트를 등록하고 지원자를 관리하세요
          </p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              새 프로젝트 등록
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>프로젝트 등록</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">프로젝트 제목</Label>
                <Input id="title" placeholder="예: Primary Education Quality Improvement" />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="country">국가</Label>
                  <Input id="country" placeholder="예: Vietnam" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="field">전문 분야</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="education">교육</SelectItem>
                      <SelectItem value="health">보건</SelectItem>
                      <SelectItem value="environment">환경</SelectItem>
                      <SelectItem value="infrastructure">인프라</SelectItem>
                      <SelectItem value="governance">거버넌스</SelectItem>
                      <SelectItem value="agriculture">농업</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="duration">프로젝트 기간</Label>
                  <Input id="duration" placeholder="예: 24 months" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="level">필요 등급</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">초급</SelectItem>
                      <SelectItem value="intermediate">중급</SelectItem>
                      <SelectItem value="advanced">고급</SelectItem>
                      <SelectItem value="expert">전문가</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="languages">필요 언어 (쉼표로 구분)</Label>
                <Input id="languages" placeholder="예: English, Vietnamese" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">프로젝트 설명</Label>
                <Textarea
                  id="description"
                  rows={4}
                  placeholder="프로젝트의 목적, 주요 업무, 필요 역량 등을 상세히 작성하세요"
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
                  취소
                </Button>
                <Button onClick={handleCreateProject}>등록하기</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">전체</TabsTrigger>
          <TabsTrigger value="open">모집중</TabsTrigger>
          <TabsTrigger value="in-progress">진행중</TabsTrigger>
          <TabsTrigger value="completed">완료</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6 space-y-4">
          {myProjects
            .filter(p => activeTab === 'all' || p.status === activeTab)
            .map((project) => {
              const stats = getApplicationStats(project.id);
              
              return (
                <Card key={project.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3>{project.title}</h3>
                              <Badge variant={
                                project.status === 'open' ? 'default' :
                                project.status === 'in-progress' ? 'secondary' : 'outline'
                              }>
                                {project.status === 'open' ? '모집중' :
                                 project.status === 'in-progress' ? '진행중' : '완료'}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {project.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{project.country}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{project.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>지원자: {stats.total}명</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">{fieldLabels[project.field]}</Badge>
                          <Badge variant="outline">{levelLabels[project.requiredLevel]} 이상</Badge>
                          {project.requiredLanguages.map((lang, idx) => (
                            <Badge key={idx} variant="outline">{lang}</Badge>
                          ))}
                        </div>

                        {stats.total > 0 && (
                          <div className="flex gap-2 pt-2">
                            {stats.applied > 0 && (
                              <div className="text-xs text-muted-foreground">
                                새 지원: <span className="text-foreground">{stats.applied}</span>
                              </div>
                            )}
                            {stats.underReview > 0 && (
                              <div className="text-xs text-muted-foreground">
                                심사중: <span className="text-foreground">{stats.underReview}</span>
                              </div>
                            )}
                            {stats.shortlisted > 0 && (
                              <div className="text-xs text-muted-foreground">
                                후보: <span className="text-foreground">{stats.shortlisted}</span>
                              </div>
                            )}
                            {stats.selected > 0 && (
                              <div className="text-xs text-green-600">
                                선정: <span className="">{stats.selected}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleViewApplications(project)}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          지원자 관리 ({stats.total})
                        </Button>
                        <Button size="sm" variant="outline">
                          <Edit className="mr-2 h-4 w-4" />
                          수정
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteProject(project)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          삭제
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

          {myProjects.filter(p => activeTab === 'all' || p.status === activeTab).length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                {activeTab === 'all' ? '등록된 프로젝트가 없습니다' :
                 activeTab === 'open' ? '모집중인 프로젝트가 없습니다' :
                 activeTab === 'in-progress' ? '진행중인 프로젝트가 없습니다' :
                 '완료된 프로젝트가 없습니다'}
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* 지원자 관리 다이얼로그 */}
      <Dialog open={applicationsDialogOpen} onOpenChange={setApplicationsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {selectedProject?.title} - 지원자 관리
            </DialogTitle>
          </DialogHeader>
          
          {selectedProject && (
            <div className="space-y-4">
              {getProjectApplications(selectedProject.id).map((application) => {
                const expert = getExpertById(application.expertId);
                
                return (
                  <Card key={application.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                          {application.expertName.charAt(0)}
                        </div>
                        
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <p>{application.expertName}</p>
                                <Badge variant="outline">
                                  {levelLabels[application.expertLevel]}
                                </Badge>
                                <div className="flex items-center gap-1 text-sm text-yellow-600">
                                  <Star className="h-4 w-4 fill-yellow-600" />
                                  <span>{application.expertRating}</span>
                                </div>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {application.expertFields.map(f => fieldLabels[f]).join(', ')}
                              </p>
                            </div>
                            
                            <Badge variant={
                              application.status === 'selected' ? 'default' :
                              application.status === 'shortlisted' ? 'secondary' :
                              application.status === 'rejected' ? 'destructive' : 'outline'
                            }>
                              {application.status === 'applied' ? '지원' :
                               application.status === 'under-review' ? '심사중' :
                               application.status === 'shortlisted' ? '후보' :
                               application.status === 'selected' ? '선정' : '거절'}
                            </Badge>
                          </div>

                          <div className="text-sm">
                            <p className="mb-2"><strong>자기소개:</strong></p>
                            <p className="text-muted-foreground">{application.coverLetter}</p>
                          </div>

                          <div className="flex gap-4 text-sm text-muted-foreground">
                            <div>
                              <strong>지원일:</strong> {new Date(application.applicationDate).toLocaleDateString('ko-KR')}
                            </div>
                            <div>
                              <strong>투입 가능일:</strong> {new Date(application.availableFrom).toLocaleDateString('ko-KR')}
                            </div>
                            {application.expectedSalary && (
                              <div>
                                <strong>희망 급여:</strong> {application.expectedSalary}
                              </div>
                            )}
                          </div>

                          {application.reviewNotes && (
                            <div className="p-3 rounded-lg bg-muted/50">
                              <p className="text-sm">
                                <strong>검토 메모:</strong> {application.reviewNotes}
                              </p>
                            </div>
                          )}

                          {expert && (
                            <div className="flex gap-2 pt-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  // 전문가 프로필 상세보기
                                  toast.info('전문가 프로필을 확인합니다');
                                }}
                              >
                                <Eye className="mr-2 h-4 w-4" />
                                프로필 보기
                              </Button>
                            </div>
                          )}

                          <div className="flex gap-2 pt-2">
                            {application.status === 'applied' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => handleUpdateApplicationStatus(application.id, 'under-review')}
                                >
                                  <Clock className="mr-2 h-4 w-4" />
                                  심사 시작
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateApplicationStatus(application.id, 'rejected')}
                                >
                                  <XCircle className="mr-2 h-4 w-4" />
                                  거절
                                </Button>
                              </>
                            )}
                            
                            {application.status === 'under-review' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => handleUpdateApplicationStatus(application.id, 'shortlisted')}
                                >
                                  <Star className="mr-2 h-4 w-4" />
                                  후보 등록
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateApplicationStatus(application.id, 'rejected')}
                                >
                                  <XCircle className="mr-2 h-4 w-4" />
                                  거절
                                </Button>
                              </>
                            )}
                            
                            {application.status === 'shortlisted' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => handleUpdateApplicationStatus(application.id, 'selected')}
                                >
                                  <CheckCircle className="mr-2 h-4 w-4" />
                                  최종 선정
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleUpdateApplicationStatus(application.id, 'rejected')}
                                >
                                  <XCircle className="mr-2 h-4 w-4" />
                                  거절
                                </Button>
                              </>
                            )}

                            {application.status === 'selected' && (
                              <Badge className="bg-green-500">
                                <CheckCircle className="mr-2 h-3 w-3" />
                                선정 완료
                              </Badge>
                            )}

                            {application.status === 'rejected' && (
                              <Badge variant="destructive">
                                <XCircle className="mr-2 h-3 w-3" />
                                거절됨
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}

              {getProjectApplications(selectedProject.id).length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  아직 지원자가 없습니다
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
