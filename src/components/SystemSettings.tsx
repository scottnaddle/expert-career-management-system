import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Settings, 
  DollarSign, 
  Bell, 
  FileText,
  Save,
  Plus,
  Trash2
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function SystemSettings() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoApproval, setAutoApproval] = useState(false);

  const handleSave = () => {
    toast.success('설정이 저장되었습니다');
  };

  return (
    <div className="space-y-8">
      <div>
        <h2>시스템 설정</h2>
        <p className="text-muted-foreground">
          시스템 정책 및 운영 설정을 관리하세요
        </p>
      </div>

      <Tabs defaultValue="fees">
        <TabsList>
          <TabsTrigger value="fees">
            <DollarSign className="mr-2 h-4 w-4" />
            발급 비용
          </TabsTrigger>
          <TabsTrigger value="policies">
            <FileText className="mr-2 h-4 w-4" />
            정책 관리
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="mr-2 h-4 w-4" />
            알림 설정
          </TabsTrigger>
          <TabsTrigger value="general">
            <Settings className="mr-2 h-4 w-4" />
            일반 설정
          </TabsTrigger>
        </TabsList>

        {/* 발급 비용 */}
        <TabsContent value="fees" className="space-y-6">
          <Card>
            <CardHeader>
              <h3>인증서 발급 비용 설정</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="beginner-fee">초급 인증서</Label>
                  <div className="flex gap-2">
                    <Input
                      id="beginner-fee"
                      type="number"
                      defaultValue="30000"
                      placeholder="비용 (원)"
                    />
                    <span className="flex items-center text-sm text-muted-foreground">원</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="intermediate-fee">중급 인증서</Label>
                  <div className="flex gap-2">
                    <Input
                      id="intermediate-fee"
                      type="number"
                      defaultValue="50000"
                      placeholder="비용 (원)"
                    />
                    <span className="flex items-center text-sm text-muted-foreground">원</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="advanced-fee">고급 인증서</Label>
                  <div className="flex gap-2">
                    <Input
                      id="advanced-fee"
                      type="number"
                      defaultValue="70000"
                      placeholder="비용 (원)"
                    />
                    <span className="flex items-center text-sm text-muted-foreground">원</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expert-fee">전문가 인증서</Label>
                  <div className="flex gap-2">
                    <Input
                      id="expert-fee"
                      type="number"
                      defaultValue="75000"
                      placeholder="비용 (원)"
                    />
                    <span className="flex items-center text-sm text-muted-foreground">원</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reissue-discount">재발급 할인율</Label>
                <div className="flex gap-2">
                  <Input
                    id="reissue-discount"
                    type="number"
                    defaultValue="50"
                    placeholder="할인율 (%)"
                  />
                  <span className="flex items-center text-sm text-muted-foreground">%</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="expedited-fee">신속 발급 추가 비용</Label>
                <div className="flex gap-2">
                  <Input
                    id="expedited-fee"
                    type="number"
                    defaultValue="25000"
                    placeholder="추가 비용 (원)"
                  />
                  <span className="flex items-center text-sm text-muted-foreground">원</span>
                </div>
              </div>

              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                비용 설정 저장
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 정책 관리 */}
        <TabsContent value="policies" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3>인증서 유효기간 설정</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="validity-period">인증서 유효기간</Label>
                <div className="flex gap-2">
                  <Input
                    id="validity-period"
                    type="number"
                    defaultValue="3"
                    placeholder="기간 (년)"
                  />
                  <span className="flex items-center text-sm text-muted-foreground">년</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="renewal-notice">갱신 안내 기간</Label>
                <div className="flex gap-2">
                  <Input
                    id="renewal-notice"
                    type="number"
                    defaultValue="90"
                    placeholder="기간 (일)"
                  />
                  <span className="flex items-center text-sm text-muted-foreground">일 전</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  만료 전 지정된 기간에 전문가에게 갱신 안내를 발송합니다
                </p>
              </div>

              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                정책 저장
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <h3>심사 기준 설정</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="review-period">표준 심사 기간</Label>
                <div className="flex gap-2">
                  <Input
                    id="review-period"
                    type="number"
                    defaultValue="7"
                    placeholder="기간 (일)"
                  />
                  <span className="flex items-center text-sm text-muted-foreground">영업일</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="expedited-period">신속 심사 기간</Label>
                <div className="flex gap-2">
                  <Input
                    id="expedited-period"
                    type="number"
                    defaultValue="3"
                    placeholder="기간 (일)"
                  />
                  <span className="flex items-center text-sm text-muted-foreground">영업일</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="min-experience">최소 경력 요구사항 (전문가 등급)</Label>
                <div className="flex gap-2">
                  <Input
                    id="min-experience"
                    type="number"
                    defaultValue="10"
                    placeholder="경력 (년)"
                  />
                  <span className="flex items-center text-sm text-muted-foreground">년</span>
                </div>
              </div>

              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                기준 저장
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 알림 설정 */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <h3>이메일 알림 설정</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="space-y-0.5">
                  <p>새 회원 가입 알림</p>
                  <p className="text-sm text-muted-foreground">
                    새 전문가 또는 기관이 가입하면 관리자에게 알림
                  </p>
                </div>
                <Switch
                  checked={emailNotifications}
                  onCheckedChange={setEmailNotifications}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="space-y-0.5">
                  <p>인증서 신청 알림</p>
                  <p className="text-sm text-muted-foreground">
                    새 인증서 신청이 접수되면 알림
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="space-y-0.5">
                  <p>인증서 만료 예정 알림</p>
                  <p className="text-sm text-muted-foreground">
                    인증서 만료 90일 전 전문가에게 자동 발송
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="space-y-0.5">
                  <p>지원자 알림</p>
                  <p className="text-sm text-muted-foreground">
                    프로젝트에 새 지원자가 등록되면 기관에 알림
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                알림 설정 저장
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 일반 설정 */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <h3>시스템 기본 설정</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="space-y-0.5">
                  <p>자동 승인 (테스트용)</p>
                  <p className="text-sm text-muted-foreground">
                    새 회원을 자동으로 승인합니다
                  </p>
                </div>
                <Switch
                  checked={autoApproval}
                  onCheckedChange={setAutoApproval}
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="space-y-0.5">
                  <p>다크 모드</p>
                  <p className="text-sm text-muted-foreground">
                    시스템 기본 테마 설정
                  </p>
                </div>
                <Switch />
              </div>

              <div className="space-y-2">
                <Label htmlFor="support-email">고객지원 이메일</Label>
                <Input
                  id="support-email"
                  type="email"
                  defaultValue="support@idcert.org"
                  placeholder="이메일 주소"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="support-hours">고객지원 운영시간</Label>
                <Input
                  id="support-hours"
                  defaultValue="평일 09:00-18:00"
                  placeholder="운영시간"
                />
              </div>

              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                일반 설정 저장
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3>시스템 정보</h3>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">버전:</span>
                <span>v1.0.0</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">마지막 업데이트:</span>
                <span>2025-10-08</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">등록 회원 수:</span>
                <span>1,234명</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">발급 인증서:</span>
                <span>856건</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
