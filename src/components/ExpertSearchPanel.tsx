import { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Button } from './ui/button';
import { Search } from 'lucide-react';
import { ExpertLevel, ExpertField } from '../types';

interface SearchFilters {
  keyword: string;
  country: string;
  field: ExpertField | 'all';
  level: ExpertLevel | 'all';
  language: string;
}

interface ExpertSearchPanelProps {
  onSearch: (filters: SearchFilters) => void;
}

const fieldLabels: Record<ExpertField, string> = {
  education: '교육',
  health: '보건',
  environment: '환경',
  infrastructure: '인프라',
  governance: '거버넌스',
  agriculture: '농업'
};

const levelLabels: Record<ExpertLevel, string> = {
  beginner: '초급',
  intermediate: '중급',
  advanced: '고급',
  expert: '전문가'
};

export function ExpertSearchPanel({ onSearch }: ExpertSearchPanelProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    keyword: '',
    country: '',
    field: 'all',
    level: 'all',
    language: ''
  });

  const handleSearch = () => {
    onSearch(filters);
  };

  return (
    <Card>
      <CardHeader>
        <h3>전문가 검색</h3>
        <p className="text-sm text-muted-foreground">
          프로젝트 요구사항에 맞는 전문가를 찾아보세요
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="keyword">검색어</Label>
          <Input
            id="keyword"
            placeholder="이름, 기관, 키워드 입력"
            value={filters.keyword}
            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="field">전문분야</Label>
            <Select
              value={filters.field}
              onValueChange={(value) => setFilters({ ...filters, field: value as ExpertField | 'all' })}
            >
              <SelectTrigger id="field">
                <SelectValue placeholder="분야 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체</SelectItem>
                {Object.entries(fieldLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="level">전문가 등급</Label>
            <Select
              value={filters.level}
              onValueChange={(value) => setFilters({ ...filters, level: value as ExpertLevel | 'all' })}
            >
              <SelectTrigger id="level">
                <SelectValue placeholder="등급 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">전체</SelectItem>
                {Object.entries(levelLabels).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="country">국가</Label>
            <Input
              id="country"
              placeholder="예: Vietnam, Kenya"
              value={filters.country}
              onChange={(e) => setFilters({ ...filters, country: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="language">언어</Label>
            <Input
              id="language"
              placeholder="예: English, Korean"
              value={filters.language}
              onChange={(e) => setFilters({ ...filters, language: e.target.value })}
            />
          </div>
        </div>

        <Button onClick={handleSearch} className="w-full">
          <Search className="mr-2 h-4 w-4" />
          검색
        </Button>
      </CardContent>
    </Card>
  );
}
