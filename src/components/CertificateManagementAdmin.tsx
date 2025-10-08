import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { mockCertificates, mockExperts } from '../lib/mock-data';
import { Certificate } from '../types';
import { 
  Award,
  Search,
  Download,
  XCircle,
  RefreshCw,
  Calendar,
  AlertCircle,
  CheckCircle,
  Eye,
  QrCode
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { MoreVertical } from 'lucide-react';

export function CertificateManagementAdmin() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [detailDialogOpen, setDetailDialogOpen] = useState(false);

  // Mock: 인증서에 만료 예정 정보 추가
  const certificates = mockCertificates.map(cert => {
    const expiryDate = new Date(cert.expiryDate);
    const today = new Date();
    const daysUntilExpiry = Math.floor((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    return {
      ...cert,
      daysUntilExpiry,
      isExpiringSoon: daysUntilExpiry < 90 && daysUntilExpiry > 0,
      isExpired: daysUntilExpiry < 0
    };
  });

  const handleRevoke = (certificate: Certificate) => {
    toast.success(`인증서 ${certificate.certificateNumber}가 취소되었습니다`);
  };

  const handleReissue = (certificate: Certificate) => {
    toast.success(`인증서 ${certificate.certificateNumber}가 재발급되었습니다`);
  };

  const handleDownload = (certificate: Certificate) => {
    toast.success('인증서 PDF가 다운로드되었습니다');
  };

  const handleViewDetails = (certificate: Certificate) => {
    setSelectedCertificate(certificate);
    setDetailDialogOpen(true);
  };

  const getExpertById = (expertId: string) => {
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
          <h2>인증서 관리</h2>
          <p className="text-muted-foreground">
            발급된 인증서를 관리하고 만료 예정 알림을 확인하세요
          </p>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">전체</TabsTrigger>
          <TabsTrigger value="active">활성</TabsTrigger>
          <TabsTrigger value="expiring">만료 예정</TabsTrigger>
          <TabsTrigger value="expired">만료됨</TabsTrigger>
          <TabsTrigger value="revoked">취소됨</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="인증번호, 전문가 이름으로 검색..."
              className="pl-10"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>

          <div className="grid gap-4">
            {certificates
              .filter(cert => 
                searchKeyword === '' ||
                cert.certificateNumber.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                cert.expertName.toLowerCase().includes(searchKeyword.toLowerCase())
              )
              .map((certificate) => {
                const expert = getExpertById(certificate.expertId);
                
                return (
                  <Card key={certificate.id} className={
                    certificate.isExpiringSoon ? 'border-yellow-500' :
                    certificate.isExpired ? 'border-red-500' :
                    certificate.status === 'revoked' ? 'border-gray-400' : ''
                  }>
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="p-3 bg-primary/10 rounded-lg flex-shrink-0">
                            <Award className="h-6 w-6 text-primary" />
                          </div>
                          
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3>{certificate.expertName}</h3>
                              <Badge variant="outline">
                                {levelLabels[certificate.level]}
                              </Badge>
                              {certificate.status === 'active' && !certificate.isExpired && !certificate.isExpiringSoon && (
                                <Badge className="bg-green-500">
                                  <CheckCircle className="mr-1 h-3 w-3" />
                                  활성
                                </Badge>
                              )}
                              {certificate.isExpiringSoon && (
                                <Badge className="bg-yellow-500">
                                  <AlertCircle className="mr-1 h-3 w-3" />
                                  만료 예정
                                </Badge>
                              )}
                              {certificate.isExpired && (
                                <Badge variant="destructive">
                                  <XCircle className="mr-1 h-3 w-3" />
                                  만료됨
                                </Badge>
                              )}
                              {certificate.status === 'revoked' && (
                                <Badge variant="outline" className="text-gray-600">
                                  취소됨
                                </Badge>
                              )}
                            </div>
                            
                            <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                              <div>
                                <strong>인증번호:</strong> {certificate.certificateNumber}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                발급일: {new Date(certificate.issueDate).toLocaleDateString('ko-KR')}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                만료일: {new Date(certificate.expiryDate).toLocaleDateString('ko-KR')}
                              </div>
                              {certificate.isExpiringSoon && (
                                <div className="flex items-center gap-1 text-yellow-600">
                                  <AlertCircle className="h-4 w-4" />
                                  {certificate.daysUntilExpiry}일 후 만료
                                </div>
                              )}
                            </div>

                            <div className="flex flex-wrap gap-1">
                              {certificate.fields.map((field) => (
                                <Badge key={field} variant="outline" className="text-xs">
                                  {fieldLabels[field]}
                                </Badge>
                              ))}
                            </div>

                            {expert && (
                              <div className="text-sm text-muted-foreground">
                                <span>이메일: {expert.email}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewDetails(certificate)}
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
                              <DropdownMenuItem onClick={() => handleDownload(certificate)}>
                                <Download className="mr-2 h-4 w-4" />
                                PDF 다운로드
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleReissue(certificate)}>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                재발급
                              </DropdownMenuItem>
                              {certificate.status === 'active' && (
                                <DropdownMenuItem 
                                  onClick={() => handleRevoke(certificate)}
                                  className="text-destructive"
                                >
                                  <XCircle className="mr-2 h-4 w-4" />
                                  취소
                                </DropdownMenuItem>
                              )}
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

        <TabsContent value="active" className="space-y-6">
          <div className="text-center py-12 text-muted-foreground">
            활성 인증서 목록
          </div>
        </TabsContent>

        <TabsContent value="expiring" className="space-y-6">
          <div className="grid gap-4">
            {certificates
              .filter(cert => cert.isExpiringSoon)
              .map((certificate) => (
                <Card key={certificate.id} className="border-yellow-500">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0" />
                      <div className="flex-1">
                        <p>{certificate.expertName} - {certificate.certificateNumber}</p>
                        <p className="text-sm text-muted-foreground">
                          {certificate.daysUntilExpiry}일 후 만료 예정
                        </p>
                      </div>
                      <Button size="sm" variant="outline">
                        알림 발송
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            {certificates.filter(cert => cert.isExpiringSoon).length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                만료 예정 인증서가 없습니다
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="expired" className="space-y-6">
          <div className="text-center py-12 text-muted-foreground">
            만료된 인증서 목록
          </div>
        </TabsContent>

        <TabsContent value="revoked" className="space-y-6">
          <div className="text-center py-12 text-muted-foreground">
            취소된 인증서 목록
          </div>
        </TabsContent>
      </Tabs>

      {/* 인증서 상세 다이얼로그 */}
      <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>인증서 상세 정보</DialogTitle>
          </DialogHeader>
          {selectedCertificate && (
            <div className="space-y-6">
              <div className="p-6 rounded-lg border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg">국제개발협력 전문가 인증서</h3>
                    <p className="text-sm text-muted-foreground">
                      International Development Expert Certificate
                    </p>
                  </div>
                  <QrCode className="h-16 w-16 text-primary" />
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">성명</p>
                    <p className="text-lg">{selectedCertificate.expertName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">인증번호</p>
                    <p>{selectedCertificate.certificateNumber}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">등급</p>
                      <p>{levelLabels[selectedCertificate.level]}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">전문분야</p>
                      <p>{selectedCertificate.fields.map(f => fieldLabels[f]).join(', ')}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">발급일</p>
                      <p>{new Date(selectedCertificate.issueDate).toLocaleDateString('ko-KR')}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">만료일</p>
                      <p>{new Date(selectedCertificate.expiryDate).toLocaleDateString('ko-KR')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={() => handleDownload(selectedCertificate)}>
                  <Download className="mr-2 h-4 w-4" />
                  PDF 다운로드
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => handleReissue(selectedCertificate)}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    재발급
                  </Button>
                  {selectedCertificate.status === 'active' && (
                    <Button 
                      variant="destructive"
                      onClick={() => {
                        handleRevoke(selectedCertificate);
                        setDetailDialogOpen(false);
                      }}
                    >
                      <XCircle className="mr-2 h-4 w-4" />
                      취소
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
