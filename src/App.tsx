import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Button } from './components/ui/button';
import { Card, CardContent, CardHeader } from './components/ui/card';
import { ExpertCard } from './components/ExpertCard';
import { ExpertProfileDialog } from './components/ExpertProfileDialog';
import { ExpertSearchPanel } from './components/ExpertSearchPanel';
import { CertificateCard } from './components/CertificateCard';
import { ProjectCard } from './components/ProjectCard';
import { DashboardStats } from './components/DashboardStats';
import { ApplicationStatusTracker } from './components/ApplicationStatusTracker';
import { DocumentUploadSection } from './components/DocumentUploadSection';
import { SupportSection } from './components/SupportSection';
import { CertificateVerification } from './components/CertificateVerification';
import { MyApplications } from './components/MyApplications';
import { RoleSelector } from './components/RoleSelector';
import { OrganizationDashboard } from './components/OrganizationDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { ExpertEvaluationForm } from './components/ExpertEvaluationForm';
import { CorrectionRequestForm } from './components/CorrectionRequestForm';
import { OnboardingGuide } from './components/OnboardingGuide';
import { ExpertDashboard } from './components/ExpertDashboard';
import { LoginDialog } from './components/LoginDialog';
import { SignupDialog } from './components/SignupDialog';
import { ProjectManagement } from './components/ProjectManagement';
import { MemberManagement } from './components/MemberManagement';
import { CertificateManagementAdmin } from './components/CertificateManagementAdmin';
import { SystemSettings } from './components/SystemSettings';
import { mockExperts, mockProjects, mockCertificates, mockApplications, mockSupportTickets } from './lib/mock-data';
import { Expert, Certificate, Project, CertificateApplication, DocumentType } from './types';
import { Users, FileCheck, Briefcase, LayoutDashboard, Menu, HelpCircle, Shield, FileText, UserCog, Award, Settings } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './components/ui/dialog';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [userRole, setUserRole] = useState<'expert' | 'organization' | 'admin' | null>(null);
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [filteredExperts, setFilteredExperts] = useState(mockExperts);
  const [selectedApplication, setSelectedApplication] = useState<CertificateApplication | null>(null);
  const [applicationDialogOpen, setApplicationDialogOpen] = useState(false);
  const [loginDialogOpen, setLoginDialogOpen] = useState(false);
  const [signupDialogOpen, setSignupDialogOpen] = useState(false);

  const handleViewProfile = (expert: Expert) => {
    setSelectedExpert(expert);
    setProfileDialogOpen(true);
  };

  const handleSearch = (filters: any) => {
    let results = mockExperts;

    if (filters.keyword) {
      results = results.filter((expert) =>
        expert.name.toLowerCase().includes(filters.keyword.toLowerCase()) ||
        expert.experience.some((exp) =>
          exp.organization.toLowerCase().includes(filters.keyword.toLowerCase())
        )
      );
    }

    if (filters.field && filters.field !== 'all') {
      results = results.filter((expert) => expert.fields.includes(filters.field));
    }

    if (filters.level && filters.level !== 'all') {
      results = results.filter((expert) => expert.level === filters.level);
    }

    if (filters.country) {
      results = results.filter((expert) =>
        expert.countries.some((country) =>
          country.toLowerCase().includes(filters.country.toLowerCase())
        )
      );
    }

    if (filters.language) {
      results = results.filter((expert) =>
        expert.languages.some((lang) =>
          lang.language.toLowerCase().includes(filters.language.toLowerCase())
        )
      );
    }

    setFilteredExperts(results);
    toast.success(`${results.length}명의 전문가를 찾았습니다`);
  };

  const handleDownloadCertificate = (certificate: Certificate) => {
    toast.success('인증서 PDF가 다운로드되었습니다');
  };

  const handleApplyProject = (project: Project) => {
    toast.success(`"${project.title}" 프로젝트에 지원되었습니다`);
  };

  const handleViewApplicationDetails = (application: CertificateApplication) => {
    setSelectedApplication(application);
    setApplicationDialogOpen(true);
  };

  const handleDocumentUpload = (type: DocumentType, file: File) => {
    console.log('Uploading document:', type, file.name);
  };

  const handleLoginSuccess = (role: 'expert' | 'organization' | 'admin') => {
    setUserRole(role);
    setActiveTab('dashboard');
  };

  const handleSignupSuccess = (role: 'expert' | 'organization' | 'admin') => {
    setUserRole(role);
    setActiveTab('dashboard');
  };

  const handleSwitchToSignup = () => {
    setLoginDialogOpen(false);
    setSignupDialogOpen(true);
  };

  const handleSwitchToLogin = () => {
    setSignupDialogOpen(false);
    setLoginDialogOpen(true);
  };

  const handleLogout = () => {
    setUserRole(null);
    setActiveTab('dashboard');
    toast.success('로그아웃되었습니다');
  };

  const getNavigationItems = () => {
    const commonItems = [
      { id: 'dashboard', label: '대시보드', icon: LayoutDashboard }
    ];

    if (userRole === 'expert') {
      return [
        ...commonItems,
        { id: 'my-profile', label: '나의 인증 신청', icon: FileText },
        { id: 'projects', label: '프로젝트 매칭', icon: Briefcase },
        { id: 'certificates', label: '인증서 관리', icon: FileCheck },
        { id: 'verification', label: '인증서 진위확인', icon: Shield },
        { id: 'support', label: '고객지원', icon: HelpCircle }
      ];
    } else if (userRole === 'organization') {
      return [
        ...commonItems,
        { id: 'experts', label: '전문가 검색', icon: Users },
        { id: 'projects', label: '프로젝트 관리', icon: Briefcase },
        { id: 'evaluation', label: '전문가 평가', icon: FileCheck },
        { id: 'verification', label: '인증서 진위확인', icon: Shield },
        { id: 'support', label: '고객지원', icon: HelpCircle }
      ];
    } else if (userRole === 'admin') {
      return [
        ...commonItems,
        { id: 'members', label: '회원 관리', icon: UserCog },
        { id: 'applications', label: '인증 심사', icon: FileCheck },
        { id: 'certificates-admin', label: '인증서 관리', icon: Award },
        { id: 'experts', label: '전문가 검색', icon: Users },
        { id: 'verification', label: '인증서 진위확인', icon: Shield },
        { id: 'settings', label: '시스템 설정', icon: Settings },
        { id: 'support', label: '고객지원', icon: HelpCircle }
      ];
    }

    return commonItems;
  };

  const NavigationContent = () => (
    <div className="space-y-1">
      {getNavigationItems().map((item) => {
        const Icon = item.icon;
        return (
          <Button
            key={item.id}
            variant={activeTab === item.id ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => setActiveTab(item.id)}
          >
            <Icon className="mr-2 h-4 w-4" />
            {item.label}
          </Button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {userRole && (
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="md:hidden">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left">
                    <div className="mt-8">
                      <NavigationContent />
                    </div>
                  </SheetContent>
                </Sheet>
              )}
              <div>
                <h1>국제개발협력 전문가 인증시스템</h1>
                <p className="text-sm text-muted-foreground">
                  International Development Expert Certification System
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {userRole ? (
                <>
                  <div className="hidden sm:flex items-center gap-2 mr-2 px-3 py-1.5 bg-primary/10 rounded-md text-sm">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <span>{userRole === 'expert' ? '전문가' : 
                           userRole === 'organization' ? '기관' : '관리자'}</span>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setUserRole(null)}>
                    역할 변경
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleLogout}>
                    로그아웃
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" size="sm" onClick={() => setLoginDialogOpen(true)}>
                    로그인
                  </Button>
                  <Button size="sm" onClick={() => setSignupDialogOpen(true)}>
                    회원가입
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar Navigation - Desktop */}
          {userRole && (
            <aside className="hidden md:block w-64 flex-shrink-0">
              <div className="sticky top-24">
                <Card>
                  <CardHeader>
                    <h3>메뉴</h3>
                  </CardHeader>
                  <CardContent>
                    <NavigationContent />
                  </CardContent>
                </Card>
              </div>
            </aside>
          )}

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {!userRole ? (
              <div className="space-y-8">
                <div className="text-center space-y-4">
                  <h2>환영합니다</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    국제개발협력 전문가의 체계적인 경력 관리 및 프로젝트 매칭 서비스를 제공합니다
                  </p>
                  <div className="flex justify-center gap-3 pt-2">
                    <Button size="lg" onClick={() => setSignupDialogOpen(true)}>
                      지금 시작하기
                    </Button>
                    <Button size="lg" variant="outline" onClick={() => setLoginDialogOpen(true)}>
                      로그인
                    </Button>
                  </div>
                </div>

                <Card className="border-2">
                  <CardContent className="pt-6">
                    <div className="grid gap-8 md:grid-cols-3">
                      <div className="text-center space-y-3">
                        <div className="inline-flex p-3 bg-blue-500/10 rounded-lg">
                          <FileCheck className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3>공식 인증</h3>
                        <p className="text-sm text-muted-foreground">
                          전문가 경력을 검증하고 공식 인증서를 발급받으세요
                        </p>
                      </div>
                      <div className="text-center space-y-3">
                        <div className="inline-flex p-3 bg-green-500/10 rounded-lg">
                          <Users className="h-8 w-8 text-green-600" />
                        </div>
                        <h3>전문가 매칭</h3>
                        <p className="text-sm text-muted-foreground">
                          AI 기반 추천으로 프로젝트에 최적의 전문가를 찾으세요
                        </p>
                      </div>
                      <div className="text-center space-y-3">
                        <div className="inline-flex p-3 bg-purple-500/10 rounded-lg">
                          <Shield className="h-8 w-8 text-purple-600" />
                        </div>
                        <h3>신뢰성 검증</h3>
                        <p className="text-sm text-muted-foreground">
                          QR 코드 기반 온라인 진위확인으로 신뢰를 보장합니다
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <div>
                  <h3 className="text-center mb-6">서비스 소개</h3>
                  <div className="grid gap-6 lg:grid-cols-3">
                    <OnboardingGuide userRole="expert" />
                    <OnboardingGuide userRole="organization" />
                    <OnboardingGuide userRole="admin" />
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-4">
                    데모 체험을 원하시나요? 역할을 선택하여 시스템을 둘러보세요
                  </p>
                  <RoleSelector selectedRole={userRole} onSelectRole={setUserRole} />
                </div>
              </div>
            ) : activeTab === 'dashboard' && userRole === 'expert' ? (
              <ExpertDashboard onNavigate={setActiveTab} />
            ) : activeTab === 'dashboard' && userRole === 'organization' ? (
              <OrganizationDashboard />
            ) : activeTab === 'dashboard' && userRole === 'admin' ? (
              <AdminDashboard onReviewApplication={handleViewApplicationDetails} onNavigate={setActiveTab} />
            ) : null}

            {activeTab === 'experts' && userRole && (
              <div className="space-y-8">
                <div>
                  <h2>전문가 검색</h2>
                  <p className="text-muted-foreground">
                    프로젝트에 적합한 전문가를 찾아보세요
                  </p>
                </div>

                <ExpertSearchPanel onSearch={handleSearch} />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-muted-foreground">
                      {filteredExperts.length}명의 전문가
                    </p>
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredExperts.map((expert) => (
                      <ExpertCard
                        key={expert.id}
                        expert={expert}
                        onViewProfile={handleViewProfile}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'evaluation' && userRole === 'organization' && (
              <div className="space-y-8">
                <div>
                  <h2>전문�� 평가</h2>
                  <p className="text-muted-foreground">
                    프로젝트에 참여한 전문가를 평가하세요
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <ExpertEvaluationForm
                    expertName="김민준"
                    projectTitle="Primary Education Quality Improvement Project"
                  />
                  <Card>
                    <CardHeader>
                      <h3>평가 가이드</h3>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <p className="text-sm">
                          <strong>전문성:</strong> 해당 분야의 전문 지식과 기술력
                        </p>
                        <p className="text-sm">
                          <strong>의사소통:</strong> 명확한 의사전달 및 협업 능력
                        </p>
                        <p className="text-sm">
                          <strong>신뢰성:</strong> 약속 이행 및 책임감
                        </p>
                        <p className="text-sm">
                          <strong>문제해결:</strong> 어려운 상황 대처 능력
                        </p>
                        <p className="text-sm">
                          <strong>종합평가:</strong> 전반적인 프로젝트 기여도
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === 'projects' && userRole === 'organization' && (
              <ProjectManagement />
            )}

            {activeTab === 'projects' && userRole === 'expert' && (
              <div className="space-y-8">
                <div>
                  <h2>프로젝트 매칭</h2>
                  <p className="text-muted-foreground">
                    진행중인 프로젝트와 모집공고를 확인하세요
                  </p>
                </div>

                <Tabs defaultValue="open">
                  <TabsList>
                    <TabsTrigger value="open">모집중</TabsTrigger>
                    <TabsTrigger value="in-progress">진행중</TabsTrigger>
                    <TabsTrigger value="completed">완료</TabsTrigger>
                  </TabsList>

                  <TabsContent value="open" className="mt-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      {mockProjects
                        .filter((p) => p.status === 'open')
                        .map((project) => (
                          <ProjectCard
                            key={project.id}
                            project={project}
                            onApply={handleApplyProject}
                          />
                        ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="in-progress" className="mt-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      {mockProjects
                        .filter((p) => p.status === 'in-progress')
                        .map((project) => (
                          <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="completed" className="mt-6">
                    <div className="text-center py-12 text-muted-foreground">
                      완료된 프로젝트가 없습니다
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            )}

            {activeTab === 'my-profile' && userRole === 'expert' && (
              <div className="space-y-8">
                <div>
                  <h2>나의 인증 신청</h2>
                  <p className="text-muted-foreground">
                    인증서 발급 신청 및 진행상황을 관리하세요
                  </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                  <div className="lg:col-span-2 space-y-6">
                    <MyApplications
                      applications={mockApplications}
                      onViewDetails={handleViewApplicationDetails}
                    />
                    
                    <DocumentUploadSection
                      documents={mockApplications[0]?.documents || []}
                      onUpload={handleDocumentUpload}
                    />
                  </div>

                  <div>
                    {mockApplications[0] && (
                      <ApplicationStatusTracker application={mockApplications[0]} />
                    )}
                  </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <Card className="border-dashed">
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <FileCheck className="h-12 w-12 text-muted-foreground mb-4" />
                      <h3>새 인증서 신청</h3>
                      <p className="text-sm text-muted-foreground text-center mb-4">
                        경력과 성과를 등록하고 공식 인증서를 발급받으세요
                      </p>
                      <Button>인증서 신청하기</Button>
                    </CardContent>
                  </Card>

                  <CorrectionRequestForm
                    certificateNumber={mockCertificates[0]?.certificateNumber}
                  />
                </div>
              </div>
            )}

            {activeTab === 'certificates' && userRole === 'expert' && (
              <div className="space-y-8">
                <div>
                  <h2>인증서 관리</h2>
                  <p className="text-muted-foreground">
                    발급된 공식 인증서를 확인하고 다운로드하세요
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {mockCertificates.map((certificate) => (
                    <CertificateCard
                      key={certificate.id}
                      certificate={certificate}
                      onDownload={handleDownloadCertificate}
                    />
                  ))}
                </div>

                <Card className="border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <FileCheck className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3>새 인증서 신청</h3>
                    <p className="text-sm text-muted-foreground text-center mb-4">
                      경력과 성과를 등록하고 공식 인증서를 발급받으세요
                    </p>
                    <Button>인증서 신청하기</Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'verification' && userRole && (
              <CertificateVerification />
            )}

            {activeTab === 'support' && userRole && (
              <SupportSection tickets={mockSupportTickets} userRole={userRole} />
            )}

            {activeTab === 'members' && userRole === 'admin' && (
              <MemberManagement />
            )}

            {activeTab === 'applications' && userRole === 'admin' && (
              <AdminDashboard onReviewApplication={handleViewApplicationDetails} />
            )}

            {activeTab === 'certificates-admin' && userRole === 'admin' && (
              <CertificateManagementAdmin />
            )}

            {activeTab === 'settings' && userRole === 'admin' && (
              <SystemSettings />
            )}
          </main>
        </div>
      </div>

      <ExpertProfileDialog
        expert={selectedExpert}
        open={profileDialogOpen}
        onOpenChange={setProfileDialogOpen}
      />

      <Dialog open={applicationDialogOpen} onOpenChange={setApplicationDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>인증 신청 상세</DialogTitle>
          </DialogHeader>
          {selectedApplication && (
            <div className="space-y-6">
              <ApplicationStatusTracker application={selectedApplication} />
              <DocumentUploadSection
                documents={selectedApplication.documents}
                onUpload={handleDocumentUpload}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      <LoginDialog
        open={loginDialogOpen}
        onOpenChange={setLoginDialogOpen}
        onSwitchToSignup={handleSwitchToSignup}
        onLoginSuccess={handleLoginSuccess}
      />

      <SignupDialog
        open={signupDialogOpen}
        onOpenChange={setSignupDialogOpen}
        onSwitchToLogin={handleSwitchToLogin}
        onSignupSuccess={handleSignupSuccess}
      />
    </div>
  );
}
