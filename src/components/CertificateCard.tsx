import { Certificate } from "../types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Award,
  Download,
  Calendar,
  QrCode,
  AlertCircle,
} from "lucide-react";

interface CertificateCardProps {
  certificate: Certificate;
  onDownload?: (certificate: Certificate) => void;
}

const levelLabels = {
  beginner: "초급",
  intermediate: "중급",
  advanced: "고급",
  expert: "전문가",
};

const fieldLabels: Record<string, string> = {
  education: "교육",
  health: "보건",
  environment: "환경",
  infrastructure: "인프라",
  governance: "거버넌스",
  agriculture: "농업",
};

export function CertificateCard({
  certificate,
  onDownload,
}: CertificateCardProps) {
  const isExpiringSoon = () => {
    const expiryDate = new Date(certificate.expiryDate);
    const threeMonthsFromNow = new Date();
    threeMonthsFromNow.setMonth(
      threeMonthsFromNow.getMonth() + 3,
    );
    return (
      expiryDate <= threeMonthsFromNow &&
      certificate.status === "active"
    );
  };

  return (
    <Card className="border-2 border-primary/20">
      <CardHeader>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-lg">
            <Award className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3>{certificate.expertName}</h3>
                <p className="text-sm text-muted-foreground">
                  인증번호: {certificate.certificateNumber}
                </p>
              </div>
              <Badge
                variant={
                  certificate.status === "active"
                    ? "default"
                    : certificate.status === "expired"
                      ? "destructive"
                      : "secondary"
                }
              >
                {certificate.status === "active" && "유효"}
                {certificate.status === "expired" && "만료"}
                {certificate.status === "revoked" && "취소"}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-sm">등급:</span>
          <Badge>{levelLabels[certificate.level]}</Badge>
        </div>
        <div className="flex flex-wrap gap-1">
          <span className="text-sm">전문분야:</span>
          {certificate.fields.map((field) => (
            <Badge key={field} variant="outline">
              {fieldLabels[field]}
            </Badge>
          ))}
        </div>
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              발급일:{" "}
              {new Date(
                certificate.issueDate,
              ).toLocaleDateString("ko-KR")}
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              만료일:{" "}
              {new Date(
                certificate.expiryDate,
              ).toLocaleDateString("ko-KR")}
            </span>
          </div>
        </div>

        {isExpiringSoon() && (
          <div className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg text-sm">
            <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
            <p className="text-yellow-900 dark:text-yellow-100">
              인증서가 곧 만료됩니다. 갱신을 진행해주세요.
            </p>
          </div>
        )}

        <div className="pt-2 border-t">
          <Button variant="ghost" size="sm" className="w-full">
            <QrCode className="mr-2 h-4 w-4" />
            QR 코드 보기
          </Button>
        </div>
      </CardContent>
      {onDownload && (
        <CardFooter>
          <Button
            onClick={() => onDownload(certificate)}
            variant="outline"
            className="w-full"
          >
            <Download className="mr-2 h-4 w-4" />
            PDF 다운로드
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}