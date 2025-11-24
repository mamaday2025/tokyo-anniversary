export enum EventType {
  TRANSPORT = 'TRANSPORT',
  FLIGHT = 'FLIGHT',
  STAY = 'STAY',
  FOOD = 'FOOD',
  SIGHTSEEING = 'SIGHTSEEING',
  SHOPPING = 'SHOPPING',
  ACTIVITY = 'ACTIVITY'
}

export interface Link {
  label: string;
  url: string;
}

export interface ItineraryItem {
  time: string;
  endTime?: string;
  title: string;
  type: EventType;
  description?: string[];
  location?: string;
  links?: Link[];
  tags?: string[];
}

export interface DaySchedule {
  id: number;
  date: string;
  dayOfWeek: string;
  title: string;
  summary: string;
  events: ItineraryItem[];
}