export interface CreateLeadInput {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  message: string;
}

export interface Lead extends CreateLeadInput {
  id: string;
  createdAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string>;
}
