import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Mail, Lock, User, Building, Phone, Chrome } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface SignupDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSwitchToLogin: () => void;
  onSignupSuccess: (role: 'expert' | 'organization' | 'admin') => void;
}

export function SignupDialog({ open, onOpenChange, onSwitchToLogin, onSignupSuccess }: SignupDialogProps) {
  const [step, setStep] = useState<'role' | 'info'>('role');
  const [selectedRole, setSelectedRole] = useState<'expert' | 'organization' | 'admin'>('expert');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    organization: '',
    agreeTerms: false,
    agreePrivacy: false
  });
  const [loading, setLoading] = useState(false);

  const handleSocialSignup = (provider: 'google' | 'facebook' | 'kakao') => {
    toast.info(`${provider === 'google' ? '구글' : provider === 'facebook' ? '페이스북' : '카카오'} 회원가입 진행 중...`);
    
    // 시뮬레이션: 실제로는 OAuth 흐름 후 역할 선택
    setStep('role');
  };

  const handleRoleSelect = () => {
    setStep('info');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('비밀번호가 일치하지 않습니다');
      return;
    }

    if (!formData.agreeTerms || !formData.agreePrivacy) {
      toast.error('필수 약관에 동의해주세요');
      return;
    }

    setLoading(true);
    
    // 시뮬레이션: 실제로는 API 호출
    setTimeout(() => {
      setLoading(false);
      toast.success('회원가입이 완료되었습니다');
      onSignupSuccess(selectedRole);
      onOpenChange(false);
      // 폼 초기화
      setStep('role');
      setFormData({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        organization: '',
        agreeTerms: false,
        agreePrivacy: false
      });
    }, 1500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>회원가입</DialogTitle>
          <DialogDescription>
            {step === 'role' ? '사용자 유형을 선택하세요' : '회원 정보를 입력하세요'}
          </DialogDescription>
        </DialogHeader>

        {step === 'role' ? (
          <div className="space-y-6">
            {/* 소셜 회원가입 */}
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full h-11"
                onClick={() => handleSocialSignup('google')}
              >
                <Chrome className="mr-2 h-5 w-5" />
                Google로 계속하기
              </Button>

              <Button
                variant="outline"
                className="w-full h-11 bg-[#1877F2] hover:bg-[#1877F2]/90 text-white border-[#1877F2]"
                onClick={() => handleSocialSignup('facebook')}
              >
                <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook으로 계속하기
              </Button>

              <Button
                variant="outline"
                className="w-full h-11 bg-[#FEE500] hover:bg-[#FEE500]/90 text-[#000000] border-[#FEE500]"
                onClick={() => handleSocialSignup('kakao')}
              >
                <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 0 1-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3zm5.907 8.06l1.47-1.424a.472.472 0 0 0-.656-.68l-1.928 1.866V9.282a.472.472 0 0 0-.944 0v2.557a.471.471 0 0 0 0 .222V13.5a.472.472 0 0 0 .944 0v-1.363l.427-.413 1.428 2.033a.472.472 0 1 0 .773-.543l-1.514-2.155zm-2.958 1.924h-1.46V9.297a.472.472 0 0 0-.943 0v4.159c0 .26.21.472.471.472h1.932a.472.472 0 1 0 0-.944zm-5.857-1.092l.696-1.707.638 1.707H9.092zm2.523.488l.002-.016a.469.469 0 0 0-.127-.32l-1.046-2.8a.69.69 0 0 0-.627-.474.696.696 0 0 0-.653.447l-1.661 4.075a.472.472 0 0 0 .874.357l.33-.813h2.07l.299.8a.472.472 0 1 0 .884-.33l-.345-.926zM8.293 9.302a.472.472 0 0 0-.471-.472H4.577a.472.472 0 1 0 0 .944h1.16v3.736a.472.472 0 0 0 .944 0V9.774h1.14c.261 0 .472-.212.472-.472z"/>
                </svg>
                카카오로 계속하기
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  또는 이메일로 가입
                </span>
              </div>
            </div>

            {/* 역할 선택 */}
            <div className="space-y-4">
              <Label>가입 유형 선택</Label>
              <RadioGroup value={selectedRole} onValueChange={(value) => setSelectedRole(value as any)}>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3 p-4 rounded-lg border hover:border-primary cursor-pointer transition-colors">
                    <RadioGroupItem value="expert" id="expert" className="mt-1" />
                    <label htmlFor="expert" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2 mb-1">
                        <User className="h-4 w-4" />
                        <p className="text-sm">전문가 (개인회원)</p>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        경력 등록 및 인증서 발급, 프로젝트 매칭
                      </p>
                    </label>
                  </div>

                  <div className="flex items-start space-x-3 p-4 rounded-lg border hover:border-primary cursor-pointer transition-colors">
                    <RadioGroupItem value="organization" id="organization" className="mt-1" />
                    <label htmlFor="organization" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2 mb-1">
                        <Building className="h-4 w-4" />
                        <p className="text-sm">기관 (기관회원)</p>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        전문가 검색 및 프로젝트 등록, 평가 관리
                      </p>
                    </label>
                  </div>
                </div>
              </RadioGroup>

              <Button className="w-full" onClick={handleRoleSelect}>
                다음
              </Button>
            </div>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">이미 계정이 있으신가요?</span>{' '}
              <Button
                type="button"
                variant="link"
                className="px-1"
                onClick={onSwitchToLogin}
              >
                로그인
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="signup-name">
                {selectedRole === 'organization' ? '기관명' : '이름'}
              </Label>
              <div className="relative">
                {selectedRole === 'organization' ? (
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                ) : (
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                )}
                <Input
                  id="signup-name"
                  placeholder={selectedRole === 'organization' ? '기관명을 입력하세요' : '이름을 입력하세요'}
                  className="pl-10"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-email">이메일</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="example@email.com"
                  className="pl-10"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-phone">연락처</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signup-phone"
                  type="tel"
                  placeholder="010-0000-0000"
                  className="pl-10"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
            </div>

            {selectedRole === 'organization' && (
              <div className="space-y-2">
                <Label htmlFor="signup-org">담당자명</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="signup-org"
                    placeholder="담당자 이름을 입력하세요"
                    className="pl-10"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="signup-password">비밀번호</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signup-password"
                  type="password"
                  placeholder="8자 이상 입력하세요"
                  className="pl-10"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  minLength={8}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="signup-confirm-password">비밀번호 확인</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="signup-confirm-password"
                  type="password"
                  placeholder="비밀번호를 다시 입력하세요"
                  className="pl-10"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                  minLength={8}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="terms"
                  checked={formData.agreeTerms}
                  onCheckedChange={(checked) => setFormData({ ...formData, agreeTerms: checked as boolean })}
                />
                <label htmlFor="terms" className="text-sm cursor-pointer select-none">
                  [필수] 이용약관에 동의합니다{' '}
                  <Button
                    type="button"
                    variant="link"
                    className="px-0 h-auto text-xs"
                    onClick={() => toast.info('이용약관 보기')}
                  >
                    보기
                  </Button>
                </label>
              </div>

              <div className="flex items-start space-x-2">
                <Checkbox
                  id="privacy"
                  checked={formData.agreePrivacy}
                  onCheckedChange={(checked) => setFormData({ ...formData, agreePrivacy: checked as boolean })}
                />
                <label htmlFor="privacy" className="text-sm cursor-pointer select-none">
                  [필수] 개인정보 처리방침에 동의합니다{' '}
                  <Button
                    type="button"
                    variant="link"
                    className="px-0 h-auto text-xs"
                    onClick={() => toast.info('개인정보 처리방침 보기')}
                  >
                    보기
                  </Button>
                </label>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => setStep('role')}
              >
                이전
              </Button>
              <Button type="submit" className="flex-1" disabled={loading}>
                {loading ? '가입 중...' : '가입하기'}
              </Button>
            </div>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">이미 계정이 있으신가요?</span>{' '}
              <Button
                type="button"
                variant="link"
                className="px-1"
                onClick={onSwitchToLogin}
              >
                로그인
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
