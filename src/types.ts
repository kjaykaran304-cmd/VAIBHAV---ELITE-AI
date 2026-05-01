export type ExamType = 'JEE' | 'NEET' | 'NDA' | 'CA' | 'UPSC' | 'Other';

export interface HistoryItem {
  id: string;
  type: 'vidwan' | 'sarthii';
  query: string;
  response: string;
  timestamp: number;
}
