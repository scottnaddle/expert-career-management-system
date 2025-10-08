import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Shield, Search, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function CertificateVerification() {
  const [certificateNumber, setCertificateNumber] = useState('');
  const [verificationResult, setVerificationResult] = useState<{
    valid: boolean;
    data?: {
      expertName: string;
      level: string;
      fields: string[];
      issueDate: string;
      expiryDate: string;
      status: string;
    };
  } | null>(null);

  const handleVerify = () => {
    if (!certificateNumber) {
      toast.error('인증서 번호를 입력해주세요');
      return;
    }

    // Mock verification
    if (certificateNumber === 'IDCERT-2024-001' || certificateNumber === 'IDCERT-2024-002') {
      setVerificationResult({
        valid: true,
        data: {
          expertName: certificateNumber === 'IDCERT-2024-001' ? '김민준' : 'Sarah Johnson',
          level: certificateNumber === 'IDCERT-2024-001' ? '전문가' : '고급',
          fields: certificateNumber === 'IDCERT-2024-001' ? ['교육', '거버넌스'] : ['보건', '환경'],
          issueDate: certificateNumber === 'IDCERT-2024-001' ? '2024-01-15' : '2024-02-20',
          expiryDate: certificateNumber === 'IDCERT-2024-001' ? '2027-01-15' : '2027-02-20',
          status: 'active'
        }
      });
      toast.success('인증서가 확인되었습니다');
    } else {
      setVerificationResult({
        valid: false
      });
      toast.error('유효하지 않은 인증서 번호입니다');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2>인증서 진위확인</h2>
        <p className="text-muted-foreground">
          인증서 번호로 발급 여부와 유효성을 확인할 수 있습니다
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-primary" />
            <div>
              <h3>온라인 진위확인</h3>
              <p className="text-sm text-muted-foreground">
                QR 코드 스캔 또는 인증서 번호 입력
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cert-number">인증서 번호</Label>
              <div className="flex gap-2">
                <Input
                  id="cert-number"
                  placeholder="예: IDCERT-2024-001"
                  value={certificateNumber}
                  onChange={(e) => setCertificateNumber(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleVerify()}
                />
                <Button onClick={handleVerify}>
                  <Search className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-2">
              <p>💡 확인 방법</p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>인증서에 표시된 번호를 정확히 입력해주세요</li>
                <li>QR 코드를 스캔하면 자동으로 확인됩니다</li>
                <li>발급된 인증서만 조회 가능합니다</li>
              </ul>
            </div>
          </div>

          {verificationResult && (
            <div className="pt-6 border-t">
              {verificationResult.valid && verificationResult.data ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <CheckCircle className="h-8 w-8 text-green-600 flex-shrink-0" />
                    <div>
                      <p className="text-green-900 dark:text-green-100">
                        유효한 인증서입니다
                      </p>
                      <p className="text-sm text-green-700 dark:text-green-300">
                        이 인증서는 정상적으로 발급되었으며 현재 유효합니다
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">전문가 이름</p>
                      <p>{verificationResult.data.expertName}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">등급</p>
                      <Badge>{verificationResult.data.level}</Badge>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">전문분야</p>
                      <div className="flex flex-wrap gap-1">
                        {verificationResult.data.fields.map((field, index) => (
                          <Badge key={index} variant="outline">{field}</Badge>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">발급일</p>
                      <p>{verificationResult.data.issueDate}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">만료일</p>
                      <p>{verificationResult.data.expiryDate}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">상태</p>
                      <Badge variant="default">유효</Badge>
                    </div>
                  </div>

                  <div className="p-4 bg-muted/50 rounded-lg text-sm">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <p className="text-muted-foreground">
                        이 정보는 인증서 발급 시점 기준입니다. 
                        최신 정보는 발급 기관에 문의하시기 바랍니다.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                  <XCircle className="h-8 w-8 text-destructive flex-shrink-0" />
                  <div>
                    <p className="text-destructive">
                      유효하지 않은 인증서입니다
                    </p>
                    <p className="text-sm text-destructive/80">
                      인증서 번호를 확인하시거나 발급 기관에 문의해주세요
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Shield className="h-12 w-12 text-muted-foreground mb-4" />
          <h3>QR 코드 스캔</h3>
          <p className="text-sm text-muted-foreground text-center mb-4">
            인증서의 QR 코드를 스캔하여 빠르게 확인하세요
          </p>
          <Button variant="outline">카메라로 스캔하기</Button>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardContent className="pt-6 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <CheckCircle className="h-6 w-6 text-primary" />
            </div>
            <h4>신뢰성 보장</h4>
            <p className="text-sm text-muted-foreground mt-2">
              공식 발급 기관에서 검증된 인증서
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <Shield className="h-6 w-6 text-primary" />
            </div>
            <h4>실시간 확인</h4>
            <p className="text-sm text-muted-foreground mt-2">
              언제 어디서나 즉시 진위 확인 가능
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 text-center">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <AlertCircle className="h-6 w-6 text-primary" />
            </div>
            <h4>투명한 정보</h4>
            <p className="text-sm text-muted-foreground mt-2">
              발급 정보와 유효기간 공개
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
