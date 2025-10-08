export type ExpertLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type ExpertField = 'education' | 'health' | 'environment' | 'infrastructure' | 'governance' | 'agriculture';
export type ApplicationStatus = 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected' | 'issued';
export type DocumentType = 'education' | 'experience' | 'qualification' | 'language' | 'recommendation';
export type DocumentStatus = 'pending' | 'verified' | 'rejected';

export interface Expert {
  id: string;
  name: string;
  email: string;
  photo?: string;
  level: ExpertLevel;
  fields: ExpertField[];
  countries: string[];
  languages: { language: string; proficiency: string }[];
  education: {
    degree: string;
    institution: string;
    year: number;
  }[];
  experience: {
    title: string;
    organization: string;
    country: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];
  certifications: string[];
  rating: number;
  projectsCompleted: number;
  yearsOfExperience: number;
}

export interface Project {
  id: string;
  title: string;
  organization: string;
  country: string;
  field: ExpertField;
  duration: string;
  requiredLanguages: string[];
  requiredLevel: ExpertLevel;
  description: string;
  status: 'open' | 'in-progress' | 'completed';
}

export interface Certificate {
  id: string;
  expertId: string;
  expertName: string;
  level: ExpertLevel;
  fields: ExpertField[];
  issueDate: string;
  expiryDate: string;
  certificateNumber: string;
  qrCode: string;
  status: 'active' | 'expired' | 'revoked';
}

export interface Document {
  id: string;
  type: DocumentType;
  name: string;
  uploadDate: string;
  status: DocumentStatus;
  verifiedDate?: string;
  rejectionReason?: string;
}

export interface CertificateApplication {
  id: string;
  expertId: string;
  expertName: string;
  applicationDate: string;
  status: ApplicationStatus;
  requestedLevel: ExpertLevel;
  requestedFields: ExpertField[];
  documents: Document[];
  fee: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  reviewNotes?: string;
}

export interface CorrectionRequest {
  id: string;
  expertId: string;
  expertName: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'rejected';
  field: string;
  currentValue: string;
  requestedValue: string;
  reason: string;
  documents?: string[];
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  category: 'general' | 'technical' | 'document' | 'certificate' | 'payment';
  subject: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  createdDate: string;
  updatedDate: string;
  responses: {
    author: string;
    message: string;
    date: string;
  }[];
}

export interface ProjectApplication {
  id: string;
  projectId: string;
  expertId: string;
  expertName: string;
  expertLevel: ExpertLevel;
  expertFields: ExpertField[];
  expertRating: number;
  applicationDate: string;
  status: 'applied' | 'under-review' | 'shortlisted' | 'selected' | 'rejected';
  coverLetter: string;
  availableFrom: string;
  expectedSalary?: string;
  reviewNotes?: string;
}
