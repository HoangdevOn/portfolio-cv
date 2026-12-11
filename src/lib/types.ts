// Nội dung đã chốt — types dùng chung cho portfolio Vũ Đình Hoàng.
// Không thêm field ngoài brief; ToolItem có thêm `note?` vì dữ liệu toolbox
// dùng `note` (ghi chú kênh) thay vì `category`.

export interface FaqItem {
  q: string;
  a: string;
}

export interface WorkItem {
  index: string;
  title: string;
  tags: string;
  desc: string;
}

export interface ProjectTab {
  id: string;
  tab: string;
  title: string;
  desc: string;
}

export interface ExperienceRole {
  period: string;
  role: string;
  company: string;
  points: string[];
  badge?: string;
}

export interface AgentDataset {
  id: string;
  group: 'experience' | 'channel';
  label: string;
  sub: string;
}

export interface AgentAnalysis {
  id: string;
  context: string;
  strengths: string[];
  growth: string[];
  workflow: string[];
}

export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  problem: string;
  solution: string;
  results: string[];
  aiExtra: string[];
}

export interface ToolItem {
  name: string;
  note?: string;
  category?: string;
}

export interface AppFrame {
  title: string;
  tags: string;
}

export interface EducationItem {
  title: string;
  detail: string;
}

export interface PlanWeek {
  week: string;
  title: string;
  points: string[];
}
