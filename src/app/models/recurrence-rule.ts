export interface RecurrenceRule {
  startDate: Date;
  endDate: Date;
  startTime: string;
  endTime: string;
  type: 'daily' | 'weekly' | 'monthly';
  interval?: number;
  weekdays?: number[];
}
