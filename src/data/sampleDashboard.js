/**
 * Illustrative sample dataset for the Owner Dashboard Preview.
 * Replace this static preview structure with live API responses
 * once the owner dashboard backend endpoints are delivered.
 */
export const SAMPLE_DASHBOARD_DATA = {
  isDemo: true,
  initialActiveBookings: 12,
  hourlyOccupancy: [
    { hour: "08:00", pct: 42, cars: 13 },
    { hour: "10:00", pct: 68, cars: 22 },
    { hour: "12:00", pct: 84, cars: 27 },
    { hour: "14:00", pct: 78, cars: 25 },
    { hour: "16:00", pct: 91, cars: 29 },
    { hour: "18:00", pct: 74, cars: 24 },
    { hour: "20:00", pct: 58, cars: 19 },
  ],
  floors: {
    A: [
      { id: "A-01", status: "occupied", vehicle: "Sedan · Cairo 482", since: "08:45 AM" },
      { id: "A-02", status: "available", vehicle: null, since: null },
      { id: "A-03", status: "reserved", vehicle: "Crossover · Giza 119", since: "10:30 AM" },
      { id: "A-04", status: "reserved", vehicle: "Sedan · Sohag 731", since: "09:30 AM" },
      { id: "A-05", status: "occupied", vehicle: "SUV · Cairo 905", since: "09:10 AM" },
      { id: "A-06", status: "available", vehicle: null, since: null },
      { id: "A-07", status: "reserved", vehicle: "SUV · Alex 214", since: "10:15 AM" },
      { id: "A-08", status: "occupied", vehicle: "Hatchback · Sohag 640", since: "07:50 AM" },
      { id: "A-09", status: "available", vehicle: null, since: null },
      { id: "A-10", status: "occupied", vehicle: "Sedan · Cairo 331", since: "09:05 AM" },
      { id: "A-11", status: "occupied", vehicle: "SUV · Giza 508", since: "08:20 AM" },
      { id: "A-12", status: "available", vehicle: null, since: null },
    ],
    B: [
      { id: "B-01", status: "available", vehicle: null, since: null },
      { id: "B-02", status: "reserved", vehicle: "Compact · Sohag 812", since: "11:00 AM" },
      { id: "B-03", status: "occupied", vehicle: "Sedan · Cairo 129", since: "08:30 AM" },
      { id: "B-04", status: "occupied", vehicle: "SUV · Giza 774", since: "09:40 AM" },
      { id: "B-05", status: "available", vehicle: null, since: null },
      { id: "B-06", status: "available", vehicle: null, since: null },
      { id: "B-07", status: "occupied", vehicle: "Sedan · Alex 601", since: "07:40 AM" },
      { id: "B-08", status: "reserved", vehicle: "Sedan · Sohag 295", since: "11:20 AM" },
      { id: "B-09", status: "occupied", vehicle: "Crossover · Cairo 418", since: "08:55 AM" },
      { id: "B-10", status: "available", vehicle: null, since: null },
      { id: "B-11", status: "occupied", vehicle: "SUV · Sohag 920", since: "09:15 AM" },
      { id: "B-12", status: "available", vehicle: null, since: null },
    ],
    C: [
      { id: "C-01", status: "reserved", vehicle: "VIP Sedan · Cairo 101", since: "10:45 AM" },
      { id: "C-02", status: "occupied", vehicle: "VIP SUV · Giza 880", since: "08:15 AM" },
      { id: "C-03", status: "available", vehicle: null, since: null },
      { id: "C-04", status: "available", vehicle: null, since: null },
      { id: "C-05", status: "reserved", vehicle: "VIP Coupe · Cairo 554", since: "11:10 AM" },
      { id: "C-06", status: "occupied", vehicle: "VIP Sedan · Sohag 307", since: "09:00 AM" },
      { id: "C-07", status: "available", vehicle: null, since: null },
      { id: "C-08", status: "available", vehicle: null, since: null },
    ],
  },
};
