
type Prediction = {
    id: string;
    type?: string;
    position: { lat: number; lng: number };
    status: string;
};

let predictions: Prediction[] = [
    // Ramapuram Predictions
    { id: 'PRED-01', type: 'prediction', position: { lat: 13.0335 + 0.005, lng: 80.1730 + 0.005 }, status: 'High recyclable buildup expected in 24h for Ramapuram.' },
    { id: 'PRED-02', type: 'prediction', position: { lat: 13.0335 - 0.003, lng: 80.1730 - 0.004 }, status: 'Potential hazardous waste accumulation in Ramapuram.' },

    // T. Nagar Predictions
    { id: 'PRED-03', type: 'prediction', position: { lat: 13.040 + 0.002, lng: 80.237 + 0.003 }, status: 'High biodegradable waste volume expected near Panagal Park.' },
    { id: 'PRED-04', type: 'prediction', position: { lat: 13.042, lng: 80.235 }, status: 'Increased plastic waste likely around shopping areas this weekend.' },
];

export const mockRecentReports = [
  { id: 'REP-001', category: 'Recyclable', status: 'Collected', location: 'Ramapuram', date: '2024-10-28' },
  { id: 'REP-002', category: 'Biodegradable', status: 'Pending', location: 'T. Nagar', date: '2024-10-28' },
  { id: 'REP-003', category: 'Hazardous', status: 'Pending', location: 'Guindy', date: '2024-10-27' },
  { id: 'REP-004', category: 'Recyclable', status: 'In Progress', location: 'Ramapuram', date: '2024-10-27' },
  { id: 'REP-005', category: 'Recyclable', status: 'Collected', location: 'T. Nagar', date: '2024-10-26' },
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
  { id: 'REP-006', user: { name: 'Jane Smith' }, category: 'Biodegradable', status: 'Collected', location: 'T. Nagar', date: '2024-10-26' },
  { id: 'REP-007', user: { name: 'Peter Jones' }, category: 'Recyclable', status: 'Pending', location: 'Ramapuram', date: '2024-10-28' },
  { id: 'REP-008', user: { name: 'Mary Jane' }, category: 'Hazardous', status: 'Collected', location: 'Guindy', date: '2024-10-25' },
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

// Mock data for the advanced map
const ramapuramCenter = { lat: 13.0335, lng: 80.1730 };
const tNagarCenter = { lat: 13.040, lng: 80.237 };

const generateRandomPoints = (center: google.maps.LatLngLiteral, radius: number, count: number) => {
    const points = [];
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * radius;
        points.push({
            lat: center.lat + (distance * Math.cos(angle)) / 111.32,
            lng: center.lng + (distance * Math.sin(angle)) / (111.32 * Math.cos(center.lat * Math.PI / 180)),
            weight: Math.random() * 5 + 1
        });
    }
    return points;
}

const generateBins = (center: google.maps.LatLngLiteral, radius: number, count: number) => {
    const bins = [];
    const statuses = ['OK', 'OK', 'OK', 'Needs Maintenance', 'Collection Soon'];
    for (let i = 0; i < count; i++) {
        const angle = (i / count) * 2 * Math.PI;
        const distance = radius * (0.5 + Math.random() * 0.4);
        bins.push({
            id: `BIN-${center.lat.toFixed(2).slice(-2)}-${101 + i}`,
            type: 'bin',
            position: {
                lat: center.lat + (distance * Math.cos(angle)) / 111.32,
                lng: center.lng + (distance * Math.sin(angle)) / (111.32 * Math.cos(center.lat * Math.PI / 180))
            },
            status: statuses[Math.floor(Math.random() * statuses.length)],
            fillLevel: Math.floor(Math.random() * 90) + 10,
            lastCollection: `${Math.floor(Math.random() * 24)}h ago`
        });
    }
    return bins;
}

export const mockMapData = {
    predictions: predictions,
    "Ramapuram": {
        collectionRoute: [
          { lat: 13.0385, lng: 80.1650 },
          { lat: 13.0380, lng: 80.1750 },
          { lat: 13.0320, lng: 80.1780 },
          { lat: 13.0280, lng: 80.1760 },
          { lat: 13.0290, lng: 80.1690 },
          { lat: 13.0350, lng: 80.1660 },
          { lat: 13.0385, lng: 80.1650 },
        ],
        historicalData: Array.from({ length: 7 }, (_, i) => ({
          day: `Day ${i + 1}`,
          hotspots: generateRandomPoints(ramapuramCenter, 0.01, 50 + Math.random() * 50),
          bins: generateBins(ramapuramCenter, 0.008, 8).map(bin => ({...bin, fillLevel: Math.max(10, bin.fillLevel - (7-i)*10) }))
        }))
    },
    "T. Nagar": {
        collectionRoute: [
            { lat: 13.042, lng: 80.235 },
            { lat: 13.045, lng: 80.239 },
            { lat: 13.038, lng: 80.242 },
            { lat: 13.036, lng: 80.236 },
            { lat: 13.042, lng: 80.235 },
        ],
        historicalData: Array.from({ length: 7 }, (_, i) => ({
          day: `Day ${i + 1}`,
          hotspots: generateRandomPoints(tNagarCenter, 0.008, 70 + Math.random() * 60),
          bins: generateBins(tNagarCenter, 0.006, 10).map(bin => ({...bin, fillLevel: Math.max(15, bin.fillLevel - (7-i)*12) }))
        }))
    }
};
