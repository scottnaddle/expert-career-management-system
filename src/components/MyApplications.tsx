import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CertificateApplication } from '../types';
import { FileText, Eye, Download, Clock } from 'lucide-react';

interface MyApplicationsProps {
  applications: CertificateApplication[];
  onViewDetails?: (application: CertificateApplication) => void;
}

const levelLabels = {
  beginner: '초급',
  intermediate: '중급',
  advanced: '고급',
  expert: '전문가'
};

const fieldLabels = {
  education: '교육',
  health: '보건',
  environment: '환경',
  infrastructure: '인프라',
  governance: '거버넌스',
  agriculture: '농업'
};

export function MyApplications({ applications, onViewDetails }: MyApplicationsProps) {
  return (
    <Card>
      <CardHeader>
        <h3>나의 신청 내역</h3>
        <p className="text-sm text-muted-foreground">
          인증서 발급 신청 현황을 확인하세요
        </p>
      </CardHeader>
      <CardContent>
        {applications.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">신청 내역이 없습니다</p>
            <p className="text-sm text-muted-foreground">
              인증서를 신청하여 전문성을 인정받으세요
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((application) => (
              <div
                key={application.id}
                className="p-4 border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4>{levelLabels[application.requestedLevel]} 인증</h4>
                      <Badge variant={
                        application.status === 'issued' ? 'default' :
                        application.status === 'approved' ? 'default' :
                        application.status === 'under-review' ? 'secondary' :
                        application.status === 'rejected' ? 'destructive' :
                        'outline'
                      }>
                        {application.status === 'draft' && '작성중'}
                        {application.status === 'submitted' && '제출완료'}
                        {application.status === 'under-review' && '심사중'}
                        {application.status === 'approved' && '승인'}
                        {application.status === 'rejected' && '반려'}
                        {application.status === 'issued' && '발급완료'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      신청일: {application.applicationDate}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onViewDetails?.(application)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    상세보기
                  </Button>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {application.requestedFields.map((field) => (
                      <Badge key={field} variant="outline">
                        {fieldLabels[field]}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm pt-2 border-t">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          서류 {application.documents.filter(d => d.status === 'verified').length}/{application.documents.length}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">
                          {application.paymentStatus === 'paid' ? '결제완료' : '결제대기'}
                        </span>
                      </div>
                    </div>
                    <p>{application.fee.toLocaleString()}원</p>
                  </div>
                </div>

                {application.status === 'issued' && (
                  <Button variant="outline" size="sm" className="w-full mt-3">
                    <Download className="h-4 w-4 mr-2" />
                    인증서 다운로드
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
