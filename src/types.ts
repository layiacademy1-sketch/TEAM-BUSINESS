export type User = {
  name: string;
  isLoggedIn: boolean;
};

export type Gain = {
  id: string;
  amount: number;
  date: string;
  description: string;
};

export type Event = {
  id: string;
  title: string;
  date: string;
  location: string;
  type: 'Formation' | 'Live' | 'Meetup';
};
