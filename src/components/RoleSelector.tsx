import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { User, Building, ShieldCheck } from 'lucide-react';

interface RoleSelectorProps {
  selectedRole: 'expert' | 'organization' | 'admin' | null;
  onSelectRole: (role: 'expert' | 'organization' | 'admin') => void;
}

export function RoleSelector({ selectedRole, onSelectRole }: RoleSelectorProps) {
  const roles = [
    {
      id: 'expert' as const,
      title: '전문가',
      subtitle: '개인회원',
      description: '경력 등록 및 인증서 발급, 프로젝트 매칭',
      icon: User,
      color: 'bg-blue-500'
    },
    {
      id: 'organization' as const,
      title: '기관',
      subtitle: '기관회원',
      description: '전문가 검색 및 프로젝트 등록, 평가 관리',
      icon: Building,
      color: 'bg-green-500'
    },
    {
      id: 'admin' as const,
      title: '운영기관',
      subtitle: '관리자',
      description: '신청 심사, 인증 발급, 시스템 관리',
      icon: ShieldCheck,
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {roles.map((role) => {
        const Icon = role.icon;
        const isSelected = selectedRole === role.id;
        
        return (
          <Card
            key={role.id}
            className={`cursor-pointer transition-all ${
              isSelected ? 'border-primary border-2 shadow-lg' : 'hover:border-primary/50'
            }`}
            onClick={() => onSelectRole(role.id)}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-lg ${role.color} bg-opacity-10`}>
                  <Icon className={`h-6 w-6 ${role.color.replace('bg-', 'text-')}`} />
                </div>
                <div>
                  <h3>{role.title}</h3>
                  <p className="text-sm text-muted-foreground">{role.subtitle}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {role.description}
              </p>
              <Button
                variant={isSelected ? 'default' : 'outline'}
                className="w-full"
              >
                {isSelected ? '선택됨' : '선택하기'}
              </Button>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
