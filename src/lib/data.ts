export const mockRecentReports = [
  { id: 'REP-001', category: 'Recyclable', status: 'Collected', location: 'Area_12', date: '2024-10-28' },
  { id: 'REP-002', category: 'Biodegradable', status: 'Pending', location: 'Downtown', date: '2024-10-28' },
  { id: 'REP-003', category: 'Hazardous', status: 'Pending', location: 'Suburbia', date: '2024-10-27' },
  { id: 'REP-004', category: 'Recyclable', status: 'In Progress', location: 'Area_12', date: '2024-10-27' },
  { id: 'REP-005', category: 'Recyclable', status: 'Collected', location: 'Industrial Park', date: '2024-10-26' },
];

export const mockUserReports = [
    { id: 'WST-843', category: 'Recyclable', status: 'Collected', date: '2024-10-28', imageId: 'waste-report-1' },
    { id: 'WST-842', category: 'Biodegradable', status: 'Collected', date: '2024-10-25', imageId: 'waste-report-2' },
    { id: 'WST-839', category: 'Recyclable', status: 'Pending', date: '2024-10-29', imageId: 'waste-report-1' },
    { id: 'WST-835', category: 'Hazardous', status: 'In Progress', date: '2024-10-28', imageId: 'waste-report-3' },
    { id: 'WST-831', category: 'Recyclable', status: 'Collected', date: '2024-10-22', imageId: 'waste-report-1' },
    { id: 'WST-821', category: 'Recyclable', status: 'Collected', date: '2024-10-18', imageId: 'waste-report-1' },
];

export const mockWasteReports = [
  ...mockRecentReports.map(r => ({ ...r, user: { name: 'John Doe' } })),
  { id: 'REP-006', user: { name: 'Jane Smith' }, category: 'Biodegradable', status: 'Collected', location: 'Downtown', date: '2024-10-26' },
  { id: 'REP-007', user: { name: 'Peter Jones' }, category: 'Recyclable', status: 'Pending', location: 'Area_12', date: '2024-10-28' },
  { id: 'REP-008', user: { name: 'Mary Jane' }, category: 'Hazardous', status: 'Collected', location: 'Suburbia', date: '2024-10-25' },
];

export const mockWorkers = [
    { id: 'WKR-01', name: 'Mike Johnson' },
    { id: 'WKR-02', name: 'Sarah Williams' },
    { id: 'WKR-03', name: 'David Brown' },
];

export const mockWeeklyData = [
  { day: 'Mon', biodegradable: 120, recyclable: 200, hazardous: 10 },
  { day: 'Tue', biodegradable: 140, recyclable: 220, hazardous: 15 },
  { day: 'Wed', biodegradable: 150, recyclable: 210, hazardous: 12 },
  { day: 'Thu', biodegradable: 130, recyclable: 250, hazardous: 20 },
  { day: 'Fri', biodegradable: 160, recyclable: 260, hazardous: 25 },
  { day: 'Sat', biodegradable: 180, recyclable: 290, hazardous: 30 },
  { day: 'Sun', biodegradable: 170, recyclable: 280, hazardous: 28 },
];

export const mockWorkerPerformance = [
    { name: 'Mike J.', tasks: 25 },
    { name: 'Sarah W.', tasks: 32 },
    { name: 'David B.', tasks: 18 },
    { name: 'Emily R.', tasks: 28 },
    { name: 'Chris G.', tasks: 22 },
];
