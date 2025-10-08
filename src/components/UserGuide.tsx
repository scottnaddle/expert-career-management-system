import { Card, CardContent, CardHeader } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Badge } from './ui/badge';
import { AlertCircle, CheckCircle, FileText, HelpCircle } from 'lucide-react';

interface UserGuideProps {
  userRole: 'expert' | 'organization' | 'admin';
}

export function UserGuide({ userRole }: UserGuideProps) {
  const expertFAQ = [
    {
      question: '인증서 신청 절차가 복잡한가요?',
      answer: '절차를 간소화했습니다. 1) 경력 정보 입력 → 2) 서류 업로드 → 3) 심사 대기 → 4) 인증서 발급의 4단계로 진행됩니다. 각 단계마다 명확한 안내와 체크리스트를 제공합니다.',
      category: 'process'
    },
    {
      question: '어떤 증빙서류가 필요한가요?',
      answer: '필수: 학력증명서, 경력증명서 / 선택: 자격증, 언어능력증명서, 추천서. 각 서류는 PDF, JPG, PNG 형식으로 업로드 가능하며, 파일당 최대 10MB까지 지원합니다.',
      category: 'documents'
    },
    {
      question: '서류 준비가 어려운데 도움을 받을 수 있나요?',
      answer: '고객지원 > 1:1 문의를 통해 언제든지 문의하세요. 서류 양식 샘플과 작성 가이드도 제공됩니다. 평균 응답 시간은 영업일 기준 1-2일입니다.',
      category: 'support'
    },
    {
      question: '경력 정보를 잘못 입력했어요. 어떻게 수정하나요?',
      answer: '인증서 관리 > 경력 정정 신청 메뉴에서 수정 요청할 수 있습니다. 수정 사유와 증빙서류를 첨부하면 3-5일 이내 검토 후 반영됩니다.',
      category: 'correction'
    },
    {
      question: '인증서 발급 비용과 기간은?',
      answer: '기본 발급: 50,000원 (심사기간 7-10일) / 신속 발급: 75,000원 (심사기간 3-5일). 결제는 신용카드, 계좌이체 가능합니다.',
      category: 'fee'
    },
    {
      question: '인증서 유효기간은 얼마나 되나요?',
      answer: '발급일로부터 3년간 유효합니다. 만료 3개월 전 갱신 안내를 발송하며, 갱신 시 간소화된 절차로 진행됩니다.',
      category: 'validity'
    }
  ];

  const organizationFAQ = [
    {
      question: '전문가 정보가 충분하지 않으면 어떻게 하나요?',
      answer: '모든 전문가는 공식 인증을 거쳐 등록되며, 상세한 경력사항과 프로젝트 이력을 확인할 수 있습니다. 추가 정보가 필요하면 전문가에게 직접 문의 가능합니다.',
      category: 'information'
    },
    {
      question: '인증서 진위를 어떻게 확인하나요?',
      answer: '인증서 진위확인 메뉴에서 인증번호 또는 QR 코드로 즉시 확인 가능합니다. 모든 인증서는 온라인 데이터베이스와 연동되어 실시간 검증됩니다.',
      category: 'verification'
    },
    {
      question: '전문가 매칭 정확성을 높이려면?',
      answer: '프로젝트 요구사항을 구체적으로 작성하세요. 필요한 전문분야, 언어능력, 국가 경험, 자격 요건을 상세히 기입하면 AI가 더 정확한 추천을 제공합니다.',
      category: 'matching'
    },
    {
      question: '전문가 평가는 어떻게 하나요?',
      answer: '프로젝트 종료 후 전문가 평가 메뉴에서 5개 항목(전문성, 의사소통, 신뢰성, 문제해결, 종합)을 평가합니다. 평가는 전문가의 역량 지표로 활용됩니다.',
      category: 'evaluation'
    }
  ];

  const adminFAQ = [
    {
      question: '서류 검토 시 우선순위는?',
      answer: '1) 결제완료 신청 우선 처리 2) 신청일 순서 3) 신속발급 요청. 대시보드에서 상태별로 필터링하여 효율적으로 관리할 수 있습니다.',
      category: 'priority'
    },
    {
      question: '불완전한 서류 제출 시 처리 방법은?',
      answer: '신청 상세 화면에서 "보완 요청" 버튼을 클릭하고 필요한 서류와 사유를 명시하세요. 자동으로 신청자에게 이메일 알림이 발송됩니다.',
      category: 'incomplete'
    },
    {
      question: '인증서 발급 후 오류 발견 시?',
      answer: '인증서 관리 메뉴에서 재발급 또는 정정 처리할 수 있습니다. 모든 변경 이력은 감사 추적(audit trail)에 기록됩니다.',
      category: 'error'
    },
    {
      question: '사용자 문의 관리는 어떻게 하나요?',
      answer: '고객지원 메뉴에서 모든 문의를 카테고리별로 확인하고 답변할 수 있습니다. 답변 템플릿 기능으로 빠른 응대가 가능합니다.',
      category: 'support'
    }
  ];

  const faqList = userRole === 'expert' ? expertFAQ :
                  userRole === 'organization' ? organizationFAQ :
                  adminFAQ;

  const tips = userRole === 'expert' ? [
    '서류는 최신 버전으로 준비하세요 (6개월 이내 발급 권장)',
    '경력사항은 시작일/종료일을 정확히 기입하세요',
    '추천서는 공식 이메일 주소로 발송된 것이 유효합니다',
    '프로필 사진은 전문적인 이미지를 사용하세요'
  ] : userRole === 'organization' ? [
    '프로젝트 요구사항은 가능한 구체적으로 작성하세요',
    '전문가 검색 시 여러 필터를 조합하여 사용하세요',
    '평가는 프로젝트 종료 후 즉시 작성하는 것이 좋습니다',
    'AI 추천 전문가는 과거 매칭 데이터를 기반으로 제안됩니다'
  ] : [
    '서류 검토 시 체크리스트를 활용하세요',
    '보완 요청은 명확하고 구체적으로 작성하세요',
    '주간 통계를 확인하여 업무량을 파악하세요',
    '정기적으로 시스템 로그를 점검하세요'
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <h3>자주 묻는 질문 (FAQ)</h3>
          <p className="text-sm text-muted-foreground">
            {userRole === 'expert' ? '전문가 회원들이 자주 묻는 질문입니다' :
             userRole === 'organization' ? '기관 회원들이 자주 묻는 질문입니다' :
             '관리자들이 자주 묻는 질문입니다'}
          </p>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqList.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>
                  <div className="flex items-center gap-2 text-left">
                    <HelpCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="pl-6 space-y-2">
                    <p className="text-sm">{faq.answer}</p>
                    <Badge variant="outline" className="text-xs">
                      {faq.category === 'process' ? '절차' :
                       faq.category === 'documents' ? '서류' :
                       faq.category === 'support' ? '지원' :
                       faq.category === 'correction' ? '정정' :
                       faq.category === 'fee' ? '비용' :
                       faq.category === 'validity' ? '유효기간' :
                       faq.category === 'information' ? '정보' :
                       faq.category === 'verification' ? '검증' :
                       faq.category === 'matching' ? '매칭' :
                       faq.category === 'evaluation' ? '평가' :
                       faq.category === 'priority' ? '우선순위' :
                       faq.category === 'incomplete' ? '보완' :
                       faq.category === 'error' ? '오류' : '기타'}
                    </Badge>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3>유용한 팁</h3>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tips.map((tip, index) => (
              <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm">{tip}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-6 w-6 text-blue-600 dark:text-blue-400 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-blue-900 dark:text-blue-100 mb-2">추가 도움이 필요하신가요?</h4>
              <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
                고객지원 메뉴에서 1:1 문의를 남겨주세요. 전문 상담원이 영업일 기준 1-2일 이내 답변드립니다.
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                <Badge variant="outline">이메일: support@idcert.org</Badge>
                <Badge variant="outline">운영시간: 평일 09:00-18:00</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
