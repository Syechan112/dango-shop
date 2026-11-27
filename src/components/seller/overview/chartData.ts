import { ChartPoint } from './SalesChart';

export type OverviewPeriod = 'today' | '7days' | '30days';

export const getChartData = (period: OverviewPeriod): ChartPoint[] => {
  if (period === 'today') {
    return [
      { label: '09:00', amount: 89000, ordersCount: 2, heightPercent: 35 },
      { label: '11:00', amount: 134000, ordersCount: 3, heightPercent: 55 },
      { label: '13:00', amount: 245000, ordersCount: 5, heightPercent: 90 },
      { label: '15:00', amount: 180000, ordersCount: 4, heightPercent: 70 },
      { label: '17:00', amount: 270000, ordersCount: 6, heightPercent: 100 },
      { label: '19:00', amount: 215000, ordersCount: 4, heightPercent: 80 },
      { label: '21:00', amount: 92000, ordersCount: 2, heightPercent: 40 },
    ];
  }
  if (period === '30days') {
    return [
      { label: 'Week 1', amount: 1450000, ordersCount: 32, heightPercent: 65 },
      { label: 'Week 2', amount: 1890000, ordersCount: 41, heightPercent: 85 },
      { label: 'Week 3', amount: 2240000, ordersCount: 48, heightPercent: 100 },
      { label: 'Week 4', amount: 1680000, ordersCount: 38, heightPercent: 75 },
    ];
  }
  return [
    { label: 'Mon', amount: 280000, ordersCount: 6, heightPercent: 45 },
    { label: 'Tue', amount: 350000, ordersCount: 8, heightPercent: 60 },
    { label: 'Wed', amount: 210000, ordersCount: 5, heightPercent: 35 },
    { label: 'Thu', amount: 480000, ordersCount: 11, heightPercent: 80 },
    { label: 'Fri', amount: 520000, ordersCount: 12, heightPercent: 90 },
    { label: 'Sat', amount: 620000, ordersCount: 14, heightPercent: 100 },
    { label: 'Sun', amount: 410000, ordersCount: 9, heightPercent: 70 },
  ];
};
