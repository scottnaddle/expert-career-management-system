import { Expert, Project, Certificate, CertificateApplication, CorrectionRequest, SupportTicket, Document, ProjectApplication } from '../types';

export const mockExperts: Expert[] = [
  {
    id: '1',
    name: '김민준',
    email: 'minjun.kim@example.com',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    level: 'expert',
    fields: ['education', 'governance'],
    countries: ['Vietnam', 'Cambodia', 'Laos'],
    languages: [
      { language: 'Korean', proficiency: 'Native' },
      { language: 'English', proficiency: 'Fluent' },
      { language: 'Vietnamese', proficiency: 'Intermediate' }
    ],
    education: [
      {
        degree: 'Ph.D. in International Development',
        institution: 'Seoul National University',
        year: 2015
      },
      {
        degree: 'M.A. in Education Policy',
        institution: 'Korea University',
        year: 2010
      }
    ],
    experience: [
      {
        title: 'Senior Education Advisor',
        organization: 'KOICA',
        country: 'Vietnam',
        startDate: '2018-03',
        endDate: '2023-12',
        description: 'Led education sector reform project in partnership with Vietnamese Ministry of Education'
      },
      {
        title: 'Project Manager',
        organization: 'UNESCO',
        country: 'Cambodia',
        startDate: '2015-06',
        endDate: '2018-02',
        description: 'Managed teacher training and curriculum development initiatives'
      }
    ],
    certifications: ['PMP', 'International Development Specialist'],
    rating: 4.8,
    projectsCompleted: 15,
    yearsOfExperience: 12
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@example.com',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    level: 'advanced',
    fields: ['health', 'environment'],
    countries: ['Kenya', 'Tanzania', 'Ethiopia'],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Swahili', proficiency: 'Fluent' },
      { language: 'French', proficiency: 'Intermediate' }
    ],
    education: [
      {
        degree: 'M.P.H. in Global Health',
        institution: 'Johns Hopkins University',
        year: 2012
      }
    ],
    experience: [
      {
        title: 'Health Program Coordinator',
        organization: 'WHO',
        country: 'Kenya',
        startDate: '2016-01',
        endDate: '2023-06',
        description: 'Coordinated maternal and child health programs across East Africa'
      }
    ],
    certifications: ['Global Health Specialist', 'Project Management Professional'],
    rating: 4.6,
    projectsCompleted: 10,
    yearsOfExperience: 8
  },
  {
    id: '3',
    name: '박서연',
    email: 'seoyeon.park@example.com',
    photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
    level: 'intermediate',
    fields: ['infrastructure', 'environment'],
    countries: ['Philippines', 'Indonesia', 'Myanmar'],
    languages: [
      { language: 'Korean', proficiency: 'Native' },
      { language: 'English', proficiency: 'Fluent' }
    ],
    education: [
      {
        degree: 'M.Eng. in Civil Engineering',
        institution: 'KAIST',
        year: 2018
      }
    ],
    experience: [
      {
        title: 'Infrastructure Development Specialist',
        organization: 'Asian Development Bank',
        country: 'Philippines',
        startDate: '2019-04',
        endDate: '2024-03',
        description: 'Supervised water and sanitation infrastructure projects'
      }
    ],
    certifications: ['Professional Engineer', 'Sustainability Consultant'],
    rating: 4.4,
    projectsCompleted: 6,
    yearsOfExperience: 5
  },
  {
    id: '4',
    name: 'David Chen',
    email: 'david.chen@example.com',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    level: 'advanced',
    fields: ['agriculture', 'environment'],
    countries: ['Bangladesh', 'Nepal', 'Sri Lanka'],
    languages: [
      { language: 'English', proficiency: 'Native' },
      { language: 'Mandarin', proficiency: 'Fluent' },
      { language: 'Bengali', proficiency: 'Basic' }
    ],
    education: [
      {
        degree: 'Ph.D. in Agricultural Economics',
        institution: 'Cornell University',
        year: 2014
      }
    ],
    experience: [
      {
        title: 'Agricultural Development Advisor',
        organization: 'FAO',
        country: 'Bangladesh',
        startDate: '2015-09',
        endDate: '2023-08',
        description: 'Developed sustainable farming and food security programs'
      }
    ],
    certifications: ['Sustainable Agriculture Expert', 'Climate Adaptation Specialist'],
    rating: 4.7,
    projectsCompleted: 12,
    yearsOfExperience: 10
  }
];

export const mockProjects: Project[] = [
  {
    id: 'p1',
    title: 'Primary Education Quality Improvement Project',
    organization: 'KOICA',
    country: 'Vietnam',
    field: 'education',
    duration: '24 months',
    requiredLanguages: ['English', 'Vietnamese'],
    requiredLevel: 'advanced',
    description: 'Comprehensive teacher training and curriculum development project',
    status: 'open'
  },
  {
    id: 'p2',
    title: 'Maternal Health Enhancement Initiative',
    organization: 'UNICEF',
    country: 'Tanzania',
    field: 'health',
    duration: '18 months',
    requiredLanguages: ['English', 'Swahili'],
    requiredLevel: 'intermediate',
    description: 'Strengthen maternal healthcare services in rural communities',
    status: 'open'
  },
  {
    id: 'p3',
    title: 'Sustainable Water Infrastructure Development',
    organization: 'ADB',
    country: 'Philippines',
    field: 'infrastructure',
    duration: '36 months',
    requiredLanguages: ['English'],
    requiredLevel: 'advanced',
    description: 'Design and implement water supply and sanitation systems',
    status: 'in-progress'
  },
  {
    id: 'p4',
    title: 'Climate-Smart Agriculture Program',
    organization: 'World Bank',
    country: 'Nepal',
    field: 'agriculture',
    duration: '30 months',
    requiredLanguages: ['English', 'Nepali'],
    requiredLevel: 'expert',
    description: 'Promote sustainable farming practices and climate resilience',
    status: 'open'
  }
];

export const mockCertificates: Certificate[] = [
  {
    id: 'c1',
    expertId: '1',
    expertName: '김민준',
    level: 'expert',
    fields: ['education', 'governance'],
    issueDate: '2024-01-15',
    expiryDate: '2027-01-15',
    certificateNumber: 'IDCERT-2024-001',
    qrCode: 'https://example.com/verify/IDCERT-2024-001',
    status: 'active'
  },
  {
    id: 'c2',
    expertId: '2',
    expertName: 'Sarah Johnson',
    level: 'advanced',
    fields: ['health', 'environment'],
    issueDate: '2024-02-20',
    expiryDate: '2027-02-20',
    certificateNumber: 'IDCERT-2024-002',
    qrCode: 'https://example.com/verify/IDCERT-2024-002',
    status: 'active'
  }
];

export const mockApplications: CertificateApplication[] = [
  {
    id: 'app1',
    expertId: '3',
    expertName: '박서연',
    applicationDate: '2025-09-15',
    status: 'under-review',
    requestedLevel: 'advanced',
    requestedFields: ['infrastructure', 'environment'],
    documents: [
      {
        id: 'doc1',
        type: 'education',
        name: '석사 학위증명서.pdf',
        uploadDate: '2025-09-15',
        status: 'verified',
        verifiedDate: '2025-09-20'
      },
      {
        id: 'doc2',
        type: 'experience',
        name: 'ADB_경력증명서.pdf',
        uploadDate: '2025-09-15',
        status: 'verified',
        verifiedDate: '2025-09-22'
      },
      {
        id: 'doc3',
        type: 'qualification',
        name: 'Professional_Engineer_자격증.pdf',
        uploadDate: '2025-09-16',
        status: 'pending'
      }
    ],
    fee: 50000,
    paymentStatus: 'paid'
  },
  {
    id: 'app2',
    expertId: '4',
    expertName: 'David Chen',
    applicationDate: '2025-10-01',
    status: 'submitted',
    requestedLevel: 'expert',
    requestedFields: ['agriculture', 'environment'],
    documents: [
      {
        id: 'doc4',
        type: 'education',
        name: 'PhD_Certificate.pdf',
        uploadDate: '2025-10-01',
        status: 'pending'
      },
      {
        id: 'doc5',
        type: 'experience',
        name: 'FAO_Employment_Letter.pdf',
        uploadDate: '2025-10-01',
        status: 'pending'
      }
    ],
    fee: 75000,
    paymentStatus: 'pending'
  }
];

export const mockCorrectionRequests: CorrectionRequest[] = [
  {
    id: 'cr1',
    expertId: '1',
    expertName: '김민준',
    requestDate: '2025-10-05',
    status: 'pending',
    field: 'experience.endDate',
    currentValue: '2023-12',
    requestedValue: '2024-06',
    reason: '프로젝트 연장으로 인한 종료일 변경',
    documents: ['연장_계약서.pdf']
  }
];

export const mockSupportTickets: SupportTicket[] = [
  {
    id: 'st1',
    userId: '3',
    userName: '박서연',
    category: 'document',
    subject: '경력증명서 업로드 오류',
    description: 'PDF 파일 업로드 시 오류가 발생합니다. 파일 크기는 2MB입니다.',
    status: 'in-progress',
    createdDate: '2025-10-06',
    updatedDate: '2025-10-07',
    responses: [
      {
        author: '관리자',
        message: '문의 주셔서 감사합니다. 파일 형식을 확인 중입니다.',
        date: '2025-10-07'
      }
    ]
  },
  {
    id: 'st2',
    userId: '4',
    userName: 'David Chen',
    category: 'payment',
    subject: '인증서 발급 비용 문의',
    description: '전문가 등급 인증 발급 비용과 결제 방법에 대해 안내 부탁드립니다.',
    status: 'resolved',
    createdDate: '2025-09-28',
    updatedDate: '2025-09-29',
    responses: [
      {
        author: '관리자',
        message: '전문가 등급 인증서는 75,000원이며, 신용카드 또는 계좌이체로 결제 가능합니다.',
        date: '2025-09-29'
      },
      {
        author: 'David Chen',
        message: '감사합니다. 결제 진행하겠습니다.',
        date: '2025-09-29'
      }
    ]
  }
];

export const mockProjectApplications: ProjectApplication[] = [
  {
    id: 'pa1',
    projectId: 'p1',
    expertId: '1',
    expertName: '김민준',
    expertLevel: 'expert',
    expertFields: ['education', 'governance'],
    expertRating: 4.8,
    applicationDate: '2025-10-01',
    status: 'selected',
    coverLetter: '베트남 교육 분야에서 10년 이상의 경험을 보유하고 있으며, 유사 프로젝트를 성공적으로 수행한 경험이 있습니다.',
    availableFrom: '2025-11-01',
    expectedSalary: '협의 가능',
    reviewNotes: '프로젝트 요구사항에 완벽히 부합하는 전문가입니다.'
  },
  {
    id: 'pa2',
    projectId: 'p1',
    expertId: '3',
    expertName: '박서연',
    expertLevel: 'intermediate',
    expertFields: ['infrastructure', 'environment'],
    expertRating: 4.4,
    applicationDate: '2025-10-03',
    status: 'rejected',
    coverLetter: '인프라 개발 경험을 교육 프로젝트에 활용하고자 지원합니다.',
    availableFrom: '2025-11-15',
    reviewNotes: '전문 분야가 프로젝트와 다소 상이함'
  },
  {
    id: 'pa3',
    projectId: 'p2',
    expertId: '2',
    expertName: 'Sarah Johnson',
    expertLevel: 'advanced',
    expertFields: ['health', 'environment'],
    expertRating: 4.6,
    applicationDate: '2025-09-25',
    status: 'shortlisted',
    coverLetter: 'East Africa에서 7년간 모자보건 프로그램을 운영한 경험이 있으며, Swahili 능통자입니다.',
    availableFrom: '2025-10-20',
    expectedSalary: '$5,000/month'
  },
  {
    id: 'pa4',
    projectId: 'p2',
    expertId: '4',
    expertName: 'David Chen',
    expertLevel: 'advanced',
    expertFields: ['agriculture', 'environment'],
    expertRating: 4.7,
    applicationDate: '2025-09-27',
    status: 'under-review',
    coverLetter: '농업 기반 영양 개선 프로그램 경험을 모자보건에 접목하고자 합니다.',
    availableFrom: '2025-11-01'
  },
  {
    id: 'pa5',
    projectId: 'p3',
    expertId: '3',
    expertName: '박서연',
    expertLevel: 'intermediate',
    expertFields: ['infrastructure', 'environment'],
    expertRating: 4.4,
    applicationDate: '2025-10-05',
    status: 'applied',
    coverLetter: 'ADB에서 수행한 상하수도 인프라 프로젝트 경험을 바탕으로 기여하고 싶습니다.',
    availableFrom: '2025-12-01',
    expectedSalary: '$4,500/month'
  }
];
