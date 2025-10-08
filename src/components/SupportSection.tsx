import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { SupportTicket } from '../types';
import { MessageSquare, HelpCircle, BookOpen, Send, CheckCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { UserGuide } from './UserGuide';

interface SupportSectionProps {
  tickets?: SupportTicket[];
  userRole?: 'expert' | 'organization' | 'admin';
}

const faqs = [
  {
    category: 'registration',
    question: '전문가 등록은 어떻게 하나요?',
    answer: '회원가입 후 마이페이지에서 학력, 경력, 자격증 정보를 입력하고 관련 서류를 업로드하시면 됩니다. 서류 검증 후 전문가로 등록됩니다.'
  },
  {
    category: 'certification',
    question: '인증서 발급에는 얼마나 걸리나요?',
    answer: '서류 제출 및 결제 완료 후 평균 5~7 영업일이 소요됩니다. 심사 상황에 따라 다소 차이가 있을 수 있습니다.'
  },
  {
    category: 'certification',
    question: '인증서 유효기간은 얼마인가요?',
    answer: '인증서는 발급일로부터 3년간 유효합니다. 유효기간 만료 전 갱신 신청이 가능합니다.'
  },
  {
    category: 'payment',
    question: '발급 비용은 어떻게 되나요?',
    answer: '초급 30,000원, 중급 50,000원, 고급 70,000원, 전문가 등급 75,000원입니다. 재발급 시에는 50% 할인된 금액이 적용됩니다.'
  },
  {
    category: 'document',
    question: '서류가 반려되었습니다. 어떻게 해야 하나요?',
    answer: '반려 사유를 확인하신 후, 해당 서류를 보완하여 재제출하시면 됩니다. 정정 신청 메뉴에서 수정 요청도 가능합니다.'
  },
  {
    category: 'matching',
    question: '프로젝트 매칭은 어떻게 이루어지나요?',
    answer: '기관이 등록한 프로젝트 요구사항과 전문가 프로필을 매칭하여 추천합니다. 전문가는 직접 프로젝트를 검색하고 지원할 수도 있습니다.'
  }
];

export function SupportSection({ tickets = [], userRole = 'expert' }: SupportSectionProps) {
  const [newTicket, setNewTicket] = useState({
    category: '',
    subject: '',
    description: ''
  });
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSubmitTicket = () => {
    if (!newTicket.category || !newTicket.subject || !newTicket.description) {
      toast.error('모든 항목을 입력해주세요');
      return;
    }

    toast.success('문의가 접수되었습니다. 빠른 시일 내에 답변드리겠습니다.');
    setDialogOpen(false);
    setNewTicket({ category: '', subject: '', description: '' });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2>고객지원</h2>
        <p className="text-muted-foreground">
          자주 묻는 질문과 1:1 문의를 확인하세요
        </p>
      </div>

      <Tabs defaultValue="faq">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="faq">
            <HelpCircle className="h-4 w-4 mr-2" />
            FAQ
          </TabsTrigger>
          <TabsTrigger value="tickets">
            <MessageSquare className="h-4 w-4 mr-2" />
            1:1 문의
          </TabsTrigger>
          <TabsTrigger value="guides">
            <BookOpen className="h-4 w-4 mr-2" />
            가이드
          </TabsTrigger>
        </TabsList>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-6">
          <Card>
            <CardHeader>
              <h3>자주 묻는 질문</h3>
              <p className="text-sm text-muted-foreground">
                가장 많이 문의하시는 내용을 정리했습니다
              </p>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tickets Tab */}
        <TabsContent value="tickets" className="space-y-6">
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
              {tickets.length}건의 문의
            </p>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  새 문의하기
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>1:1 문의하기</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">문의 유형</Label>
                    <Select
                      value={newTicket.category}
                      onValueChange={(value) => setNewTicket({ ...newTicket, category: value })}
                    >
                      <SelectTrigger id="category">
                        <SelectValue placeholder="유형 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">일반 문의</SelectItem>
                        <SelectItem value="technical">기술 문제</SelectItem>
                        <SelectItem value="document">서류 관련</SelectItem>
                        <SelectItem value="certificate">인증서 관련</SelectItem>
                        <SelectItem value="payment">결제 관련</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">제목</Label>
                    <Input
                      id="subject"
                      placeholder="문의 제목을 입력하세요"
                      value={newTicket.subject}
                      onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">내용</Label>
                    <Textarea
                      id="description"
                      placeholder="문의 내용을 상세히 입력해주세요"
                      rows={6}
                      value={newTicket.description}
                      onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                    />
                  </div>

                  <Button onClick={handleSubmitTicket} className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    문의 접수
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-4">
            {tickets.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">문의 내역이 없습니다</p>
                  <p className="text-sm text-muted-foreground">
                    궁금한 사항이 있으시면 문의해주세요
                  </p>
                </CardContent>
              </Card>
            ) : (
              tickets.map((ticket) => (
                <Card key={ticket.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4>{ticket.subject}</h4>
                          <Badge variant={
                            ticket.status === 'resolved' ? 'default' :
                            ticket.status === 'in-progress' ? 'secondary' :
                            'outline'
                          }>
                            {ticket.status === 'open' && '접수'}
                            {ticket.status === 'in-progress' && '처리중'}
                            {ticket.status === 'resolved' && '해결'}
                            {ticket.status === 'closed' && '종료'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {ticket.createdDate} · {ticket.category}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm">{ticket.description}</p>
                    
                    {ticket.responses.length > 0 && (
                      <div className="space-y-3 pt-4 border-t">
                        {ticket.responses.map((response, index) => (
                          <div key={index} className="flex gap-3">
                            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                              {response.author === '관리자' ? '관' : response.author.charAt(0)}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <p className="text-sm">{response.author}</p>
                                <p className="text-xs text-muted-foreground">{response.date}</p>
                              </div>
                              <p className="text-sm text-muted-foreground">{response.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* Guides Tab */}
        <TabsContent value="guides" className="space-y-6">
          <UserGuide userRole={userRole} />
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-2">전문가 등록 가이드</h4>
                    <p className="text-sm text-muted-foreground">
                      전문가 등록부터 인증서 발급까지 단계별 안내
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-2">서류 제출 가이드</h4>
                    <p className="text-sm text-muted-foreground">
                      필수 서류와 제출 방법, 검증 절차 안내
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-2">프로젝트 매칭 가이드</h4>
                    <p className="text-sm text-muted-foreground">
                      프로젝트 검색 및 지원 방법 안내
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <HelpCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-2">인증서 갱신 가이드</h4>
                    <p className="text-sm text-muted-foreground">
                      인증서 유효기간 및 갱신 절차 안내
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
              <h3>동영상 가이드</h3>
              <p className="text-sm text-muted-foreground text-center mb-4">
                시스템 사용법을 동영상으로 확인하세요
              </p>
              <Button variant="outline">동영상 보기</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
