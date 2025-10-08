import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { CertificateApplication } from '../types';
import { CheckCircle2, Circle, Clock, XCircle } from 'lucide-react';

interface ApplicationStatusTrackerProps {
  application: CertificateApplication;
}

const statusSteps = [
  { key: 'draft', label: '작성중' },
  { key: 'submitted', label: '제출완료' },
  { key: 'under-review', label: '심사중' },
  { key: 'approved', label: '승인' },
  { key: 'issued', label: '발급완료' }
];

const statusColors = {
  draft: 'secondary',
  submitted: 'default',
  'under-review': 'default',
  approved: 'default',
  rejected: 'destructive',
  issued: 'default'
} as const;

export function ApplicationStatusTracker({ application }: ApplicationStatusTrackerProps) {
  const currentStepIndex = statusSteps.findIndex(step => step.key === application.status);
  const isRejected = application.status === 'rejected';

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <h3>신청 진행상황</h3>
          <Badge variant={statusColors[application.status]}>
            {application.status === 'draft' && '작성중'}
            {application.status === 'submitted' && '제출완료'}
            {application.status === 'under-review' && '심사중'}
            {application.status === 'approved' && '승인'}
            {application.status === 'rejected' && '반려'}
            {application.status === 'issued' && '발급완료'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Status Timeline */}
          <div className="space-y-4">
            {statusSteps.map((step, index) => {
              const isCompleted = index < currentStepIndex || application.status === 'issued';
              const isCurrent = index === currentStepIndex && !isRejected;
              const isUpcoming = index > currentStepIndex && !isRejected;

              return (
                <div key={step.key} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    {isCompleted ? (
                      <CheckCircle2 className="h-6 w-6 text-primary" />
                    ) : isCurrent ? (
                      <Clock className="h-6 w-6 text-primary" />
                    ) : isRejected && index === currentStepIndex ? (
                      <XCircle className="h-6 w-6 text-destructive" />
                    ) : (
                      <Circle className="h-6 w-6 text-muted-foreground" />
                    )}
                    {index < statusSteps.length - 1 && (
                      <div className={`w-0.5 h-8 mt-1 ${isCompleted ? 'bg-primary' : 'bg-border'}`} />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className={`${isCurrent ? '' : 'text-muted-foreground'}`}>
                      {step.label}
                    </p>
                    {isCurrent && (
                      <p className="text-sm text-muted-foreground mt-1">
                        현재 단계입니다
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            {isRejected && (
              <div className="flex items-start gap-3">
                <XCircle className="h-6 w-6 text-destructive" />
                <div>
                  <p className="text-destructive">반려됨</p>
                  {application.reviewNotes && (
                    <p className="text-sm text-muted-foreground mt-1">
                      사유: {application.reviewNotes}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Payment Status */}
          <div className="pt-4 border-t">
            <div className="flex items-center justify-between">
              <p className="text-sm">신청 비용</p>
              <p>{application.fee.toLocaleString()}원</p>
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-sm">결제 상태</p>
              <Badge variant={application.paymentStatus === 'paid' ? 'default' : 'secondary'}>
                {application.paymentStatus === 'paid' && '결제완료'}
                {application.paymentStatus === 'pending' && '결제대기'}
                {application.paymentStatus === 'refunded' && '환불완료'}
              </Badge>
            </div>
          </div>

          {/* Document Status */}
          <div className="pt-4 border-t">
            <p className="text-sm mb-3">제출 서류</p>
            <div className="space-y-2">
              {application.documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between text-sm p-2 rounded-lg bg-muted/50">
                  <span className="flex-1 truncate">{doc.name}</span>
                  <Badge 
                    variant={
                      doc.status === 'verified' ? 'default' :
                      doc.status === 'rejected' ? 'destructive' :
                      'secondary'
                    }
                  >
                    {doc.status === 'verified' && '확인완료'}
                    {doc.status === 'pending' && '검토중'}
                    {doc.status === 'rejected' && '반려'}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
