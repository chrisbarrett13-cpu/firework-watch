export type NoiseLevel = 'Low' | 'Moderate' | 'High';
export type NoticeType = 'Private garden' | 'Public display' | 'Event venue' | 'Wedding / celebration';

export type FireworkNotice = {
  id: string | number;
  title: string;
  approximate_area: string;
  postcode_district: string;
  event_date: string;
  start_time: string;
  end_time: string;
  noise_level: NoiseLevel;
  notice_type: NoticeType;
  notes: string;
  distance_miles?: number;
  verified?: boolean;
};
