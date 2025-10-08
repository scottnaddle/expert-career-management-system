import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Upload, FileText, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Document, DocumentType } from '../types';
import { toast } from 'sonner@2.0.3';

interface DocumentUploadSectionProps {
  documents: Document[];
  onUpload?: (type: DocumentType, file: File) => void;
}

const documentTypeLabels: Record<DocumentType, string> = {
  education: '학력증명서',
  experience: '경력증명서',
  qualification: '자격증',
  language: '어학능력증명서',
  recommendation: '추천서/평가서'
};

const requiredDocuments: DocumentType[] = ['education', 'experience', 'qualification'];

export function DocumentUploadSection({ documents, onUpload }: DocumentUploadSectionProps) {
  const [uploading, setUploading] = useState<DocumentType | null>(null);

  const handleFileSelect = (type: DocumentType, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.includes('pdf') && !file.type.includes('image')) {
      toast.error('PDF 또는 이미지 파일만 업로드 가능합니다');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('파일 크기는 10MB를 초과할 수 없습니다');
      return;
    }

    setUploading(type);
    
    // Simulate upload
    setTimeout(() => {
      onUpload?.(type, file);
      setUploading(null);
      toast.success(`${documentTypeLabels[type]} 업로드 완료`);
    }, 1500);
  };

  const getDocumentStatus = (type: DocumentType) => {
    return documents.find(doc => doc.type === type);
  };

  return (
    <Card>
      <CardHeader>
        <h3>서류 제출</h3>
        <p className="text-sm text-muted-foreground">
          인증서 발급을 위해 필요한 서류를 업로드해주세요
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Required Documents */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h4>필수 서류</h4>
            <Badge variant="destructive">필수</Badge>
          </div>
          
          {requiredDocuments.map((type) => {
            const doc = getDocumentStatus(type);
            const isUploading = uploading === type;

            return (
              <div key={type} className="space-y-2">
                <Label htmlFor={`upload-${type}`}>{documentTypeLabels[type]}</Label>
                
                {!doc ? (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      disabled={isUploading}
                      onClick={() => document.getElementById(`upload-${type}`)?.click()}
                      className="w-full justify-start"
                    >
                      {isUploading ? (
                        <>
                          <Clock className="mr-2 h-4 w-4 animate-spin" />
                          업로드 중...
                        </>
                      ) : (
                        <>
                          <Upload className="mr-2 h-4 w-4" />
                          파일 선택
                        </>
                      )}
                    </Button>
                    <input
                      id={`upload-${type}`}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => handleFileSelect(type, e)}
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-2 p-3 rounded-lg border bg-muted/50">
                    <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        업로드: {doc.uploadDate}
                        {doc.verifiedDate && ` · 검증: ${doc.verifiedDate}`}
                      </p>
                    </div>
                    {doc.status === 'verified' && (
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    )}
                    {doc.status === 'pending' && (
                      <Clock className="h-5 w-5 text-yellow-600 flex-shrink-0" />
                    )}
                    {doc.status === 'rejected' && (
                      <XCircle className="h-5 w-5 text-destructive flex-shrink-0" />
                    )}
                  </div>
                )}

                {doc?.status === 'rejected' && doc.rejectionReason && (
                  <p className="text-sm text-destructive">
                    반려 사유: {doc.rejectionReason}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Optional Documents */}
        <div className="space-y-4 pt-4 border-t">
          <div className="flex items-center gap-2">
            <h4>선택 서류</h4>
            <Badge variant="secondary">선택</Badge>
          </div>

          {(['language', 'recommendation'] as DocumentType[]).map((type) => {
            const doc = getDocumentStatus(type);
            const isUploading = uploading === type;

            return (
              <div key={type} className="space-y-2">
                <Label htmlFor={`upload-${type}`}>{documentTypeLabels[type]}</Label>
                
                {!doc ? (
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      disabled={isUploading}
                      onClick={() => document.getElementById(`upload-${type}`)?.click()}
                      className="w-full justify-start"
                    >
                      {isUploading ? (
                        <>
                          <Clock className="mr-2 h-4 w-4 animate-spin" />
                          업로드 중...
                        </>
                      ) : (
                        <>
                          <Upload className="mr-2 h-4 w-4" />
                          파일 선택
                        </>
                      )}
                    </Button>
                    <input
                      id={`upload-${type}`}
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => handleFileSelect(type, e)}
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-2 p-3 rounded-lg border bg-muted/50">
                    <FileText className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        업로드: {doc.uploadDate}
                      </p>
                    </div>
                    {doc.status === 'verified' && (
                      <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-2">
          <p>📋 서류 제출 안내</p>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>파일 형식: PDF, JPG, PNG</li>
            <li>파일 크기: 최대 10MB</li>
            <li>공증본 제출 시 심사가 더 빠르게 진행됩니다</li>
            <li>서류 검증은 평균 3~5 영업일 소요됩니다</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
