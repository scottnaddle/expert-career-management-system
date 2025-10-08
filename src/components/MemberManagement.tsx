import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { mockExperts } from '../lib/mock-data';
import { Expert } from '../types';
import { 
  Users, 
  Building, 
  Search, 
  UserCheck, 
  UserX, 
  Eye, 
  Mail,
  Phone,
  Calendar,
  Award,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreVertical
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export function MemberManagement() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedMember, setSelectedMember] = useState<Expert | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);

  // Mock data - 실제로는 API에서 가져옴
  const experts = mockExperts.map(expert => ({
    ...expert,
    status: Math.random() > 0.7 ? 'pending' : Math.random() > 0.5 ? 'active' : 'inactive',
    registrationDate: '2024-01-15',
    lastLogin: '2025-10-08'
  }));

  const organizations = [
    {
      id: 'org1',
      name: 'KOICA',
      contactPerson: '김철수',
      email: 'admin@koica.go.kr',
      phone: '02-1234-5678',
      status: 'active',
      registrationDate: '2023-06-10',
      projectsPosted: 12
    },
    {
      id: 'org2',
      name: 'UNICEF Korea',
      contactPerson: 'Sarah Park',
      email: 'contact@unicef.kr',
      phone: '02-2345-6789',
      status: 'active',
      registrationDate: '2023-08-22',
      projectsPosted: 8
    },
    {
      id: 'org3',
      name: 'World Vision',
      contactPerson: '이영희',
      email: 'info@worldvision.or.kr',
      phone: '02-3456-7890',
      status: 'pending',
      registrationDate: '2025-10-05',
      projectsPosted: 0
    }
  ];

  const handleApprove = (memberId: string, type: 'expert' | 'organization') => {
    toast.success(`${type === 'expert' ? '전문가' : '기관'} 회원이 승인되었습니다`);
  };

  const handleSuspend = (memberId: string, type: 'expert' | 'organization') => {
    toast.success(`${type === 'expert' ? '전문가' : '기관'} 회원이 정지되었습니다`);
  };

  const handleDelete = (memberId: string, type: 'expert' | 'organization') => {
    toast.success(`${type === 'expert' ? '전문가' : '기관'} 회원이 삭제되었습니다`);
  };

  const handleViewDetails = (member: any) => {
    setSelectedMember(member);
    setDetailDialogOpen(true);
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: { variant: 'default' as const, label: '활성', color: 'text-green-600' },
      pending: { variant: 'secondary' as const, label: '승인대기', color: 'text-yellow-600' },
      inactive: { variant: 'outline' as const, label: '비활성', color: 'text-gray-600' }
    };
    return variants[status as keyof typeof variants] || variants.active;
  };

  return (
    <div className="space-y-8">
      <div>
        <h2>회원 관리</h2>
        <p className="text-muted-foreground">
          전문가 및 기관 회원을 관리하세요
        </p>
      </div>

      <Tabs defaultValue="experts">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="experts">
            <Users className="mr-2 h-4 w-4" />
            전문가 회원
          </TabsTrigger>
          <TabsTrigger value="organizations">
            <Building className="mr-2 h-4 w-4" />
            기관 회원
          </TabsTrigger>
        </TabsList>

        {/* 전문가 회원 탭 */}
        <TabsContent value="experts" className="space-y-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="이름, 이메일로 검색..."
                className="pl-10"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="상태" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체</SelectItem>
                <SelectItem value="active">활성</SelectItem>
                <SelectItem value="pending">승인대기</SelectItem>
                <SelectItem value="inactive">비활성</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4">
            {experts
              .filter(expert => 
                (selectedStatus === 'all' || expert.status === selectedStatus) &&
                (searchKeyword === '' || 
                 expert.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                 expert.email.toLowerCase().includes(searchKeyword.toLowerCase()))
              )
              .map((expert) => {
                const statusInfo = getStatusBadge(expert.status);
                
                return (
                  <Card key={expert.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            {expert.name.charAt(0)}
                          </div>
                          
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2">
                              <p>{expert.name}</p>
                              <Badge variant={statusInfo.variant}>
                                {statusInfo.label}
                              </Badge>
                              <Badge variant="outline">
                                {expert.level === 'expert' ? '전문가' :
                                 expert.level === 'advanced' ? '고급' :
                                 expert.level === 'intermediate' ? '중급' : '초급'}
                              </Badge>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                <span>{expert.email}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>가입: {expert.registrationDate}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Award className="h-4 w-4" />
                                <span>완료 프로젝트: {expert.projectsCompleted}개</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <span>최근 로그인: {expert.lastLogin}</span>
                              </div>
                            </div>

                            <div className="flex flex-wrap gap-1">
                              {expert.fields.map((field) => (
                                <Badge key={field} variant="outline" className="text-xs">
                                  {field === 'education' ? '교육' :
                                   field === 'health' ? '보건' :
                                   field === 'environment' ? '환경' :
                                   field === 'infrastructure' ? '인프라' :
                                   field === 'governance' ? '거버넌스' : '농업'}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewDetails(expert)}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            상세
                          </Button>
                          
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button size="sm" variant="ghost">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {expert.status === 'pending' && (
                                <DropdownMenuItem onClick={() => handleApprove(expert.id, 'expert')}>
                                  <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                                  승인
                                </DropdownMenuItem>
                              )}
                              {expert.status === 'active' && (
                                <DropdownMenuItem onClick={() => handleSuspend(expert.id, 'expert')}>
                                  <AlertCircle className="mr-2 h-4 w-4 text-yellow-600" />
                                  정지
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem 
                                onClick={() => handleDelete(expert.id, 'expert')}
                                className="text-destructive"
                              >
                                <XCircle className="mr-2 h-4 w-4" />
                                삭제
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </TabsContent>

        {/* 기관 회원 탭 */}
        <TabsContent value="organizations" className="space-y-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="기관명, 담당자명으로 검색..."
                className="pl-10"
              />
            </div>
            <Select>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="상태" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체</SelectItem>
                <SelectItem value="active">활성</SelectItem>
                <SelectItem value="pending">승인대기</SelectItem>
                <SelectItem value="inactive">비활성</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4">
            {organizations.map((org) => {
              const statusInfo = getStatusBadge(org.status);
              
              return (
                <Card key={org.id}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Building className="h-6 w-6" />
                        </div>
                        
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2">
                            <h3>{org.name}</h3>
                            <Badge variant={statusInfo.variant}>
                              {statusInfo.label}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              <span>담당자: {org.contactPerson}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              <span>{org.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="h-4 w-4" />
                              <span>{org.phone}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              <span>가입: {org.registrationDate}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-muted-foreground">
                              등록 프로젝트: <strong className="text-foreground">{org.projectsPosted}개</strong>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          상세
                        </Button>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button size="sm" variant="ghost">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {org.status === 'pending' && (
                              <DropdownMenuItem onClick={() => handleApprove(org.id, 'organization')}>
                                <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                                승인
                              </DropdownMenuItem>
                            )}
                            {org.status === 'active' && (
                              <DropdownMenuItem onClick={() => handleSuspend(org.id, 'organization')}>
                                <AlertCircle className="mr-2 h-4 w-4 text-yellow-600" />
                                정지
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem 
                              onClick={() => handleDelete(org.id, 'organization')}
                              className="text-destructive"
                            >
                              <XCircle className="mr-2 h-4 w-4" />
                              삭제
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* 회원 상세 다이얼로그 */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>회원 상세 정보</DialogTitle>
          </DialogHeader>
          {selectedMember && (
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl">{selectedMember.name.charAt(0)}</span>
                </div>
                <div className="flex-1">
                  <h3>{selectedMember.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedMember.email}</p>
                </div>
              </div>

              <div className="grid gap-4">
                <div>
                  <h4 className="mb-2">학력</h4>
                  <div className="space-y-2">
                    {selectedMember.education.map((edu, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-muted/50">
                        <p className="text-sm">{edu.degree}</p>
                        <p className="text-sm text-muted-foreground">
                          {edu.institution} ({edu.year})
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="mb-2">경력</h4>
                  <div className="space-y-2">
                    {selectedMember.experience.map((exp, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-muted/50">
                        <p className="text-sm">{exp.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {exp.organization} · {exp.country}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {exp.startDate} ~ {exp.endDate}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
