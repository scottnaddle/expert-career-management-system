import { Card, CardContent, CardHeader } from './ui/card';
import { Users, FileCheck, TrendingUp, Award } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
}

function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <p className="text-sm text-muted-foreground">{title}</p>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <h2>{value}</h2>
          {trend && (
            <span className="text-sm text-green-600">
              {trend}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export function DashboardStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="등록된 전문가"
        value="1,247"
        icon={<Users className="h-4 w-4 text-muted-foreground" />}
        trend="+12% 이번 달"
      />
      <StatCard
        title="발급된 인증서"
        value="892"
        icon={<FileCheck className="h-4 w-4 text-muted-foreground" />}
        trend="+8% 이번 달"
      />
      <StatCard
        title="진행중인 프로젝트"
        value="34"
        icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
      />
      <StatCard
        title="매칭 성공률"
        value="73%"
        icon={<Award className="h-4 w-4 text-muted-foreground" />}
        trend="+3% 이번 달"
      />
    </div>
  );
}
