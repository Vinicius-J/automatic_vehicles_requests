export interface PreviewRequest {
  sequence: number;
  date: string;

  driver: string;
}

export interface PreviewSummary {
  totalRequests: number;
  totalDays: number;
  totalDrivers: number;
}

export interface PreviewResponse {
  isSuccessful: boolean;
  message: string;

  data?: {
    summary: PreviewSummary;
    requests: PreviewRequest[];
  };
}
