export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo: string;
  lastVisit: string;
  totalVisits: number;
  notes: string;
  preferredServices: string[];
}

export interface Appointment {
  id: string;
  clientId: string;
  clientName: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  stylist: string;
}

export const clients: Client[] = [
  {
    id: '1',
    name: 'Emma Johnson',
    email: 'emma.j@email.com',
    phone: '(555) 123-4567',
    photo: 'https://images.unsplash.com/photo-1701163802894-99fa45f1c83e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNhbG9uJTIwY3VzdG9tZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzMxNTU2MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    lastVisit: '2026-03-05',
    totalVisits: 12,
    notes: 'Prefers morning appointments. Allergic to certain hair dyes.',
    preferredServices: ['Haircut & Style', 'Highlights']
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '(555) 234-5678',
    photo: 'https://images.unsplash.com/photo-1723537742563-15c3d351dbf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBidXNpbmVzcyUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc3MzExOTgxM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    lastVisit: '2026-02-28',
    totalVisits: 8,
    notes: 'Regular monthly trim. Prefers classic styles.',
    preferredServices: ['Men\'s Haircut', 'Beard Trim']
  },
  {
    id: '3',
    name: 'Sofia Martinez',
    email: 'sofia.m@email.com',
    phone: '(555) 345-6789',
    photo: 'https://images.unsplash.com/photo-1762522921456-cdfe882d36c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczMTExMjU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    lastVisit: '2026-03-08',
    totalVisits: 15,
    notes: 'Loves trying new styles. Books appointments 2 months in advance.',
    preferredServices: ['Balayage', 'Deep Conditioning', 'Haircut & Style']
  },
  {
    id: '4',
    name: 'Patricia Williams',
    email: 'patricia.w@email.com',
    phone: '(555) 456-7890',
    photo: 'https://images.unsplash.com/photo-1761414500568-1348275e08a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXR1cmUlMjB3b21hbiUyMGVsZWdhbnQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzMxNTU2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    lastVisit: '2026-03-01',
    totalVisits: 24,
    notes: 'VIP client. Enjoys complimentary champagne during appointments.',
    preferredServices: ['Color Treatment', 'Blowout', 'Manicure']
  },
  {
    id: '5',
    name: 'Yuki Tanaka',
    email: 'yuki.t@email.com',
    phone: '(555) 567-8901',
    photo: 'https://images.unsplash.com/photo-1761243892035-c3e13829115a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwaGVhZHNob3R8ZW58MXx8fHwxNzczMTMwNzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    lastVisit: '2026-03-06',
    totalVisits: 10,
    notes: 'Prefers natural, low-maintenance styles.',
    preferredServices: ['Haircut & Style', 'Keratin Treatment']
  },
  {
    id: '6',
    name: 'Aisha Robinson',
    email: 'aisha.r@email.com',
    phone: '(555) 678-9012',
    photo: 'https://images.unsplash.com/photo-1633419798503-0b0c628f267c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzczMTA0ODYyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    lastVisit: '2026-03-04',
    totalVisits: 18,
    notes: 'Specializes in protective styles. Refers many new clients.',
    preferredServices: ['Braiding', 'Natural Hair Care', 'Hair Treatment']
  }
];

export const appointments: Appointment[] = [
  {
    id: '1',
    clientId: '1',
    clientName: 'Emma Johnson',
    service: 'Haircut & Style',
    date: '2026-03-10',
    time: '09:00',
    duration: 60,
    status: 'scheduled',
    stylist: 'Sarah'
  },
  {
    id: '2',
    clientId: '3',
    clientName: 'Sofia Martinez',
    service: 'Balayage',
    date: '2026-03-10',
    time: '10:30',
    duration: 180,
    status: 'scheduled',
    stylist: 'Jessica'
  },
  {
    id: '3',
    clientId: '2',
    clientName: 'Michael Chen',
    service: 'Men\'s Haircut',
    date: '2026-03-10',
    time: '14:00',
    duration: 45,
    status: 'scheduled',
    stylist: 'Tom'
  },
  {
    id: '4',
    clientId: '6',
    clientName: 'Aisha Robinson',
    service: 'Braiding',
    date: '2026-03-11',
    time: '09:00',
    duration: 240,
    status: 'scheduled',
    stylist: 'Maria'
  },
  {
    id: '5',
    clientId: '4',
    clientName: 'Patricia Williams',
    service: 'Color Treatment',
    date: '2026-03-11',
    time: '11:00',
    duration: 120,
    status: 'scheduled',
    stylist: 'Sarah'
  },
  {
    id: '6',
    clientId: '5',
    clientName: 'Yuki Tanaka',
    service: 'Keratin Treatment',
    date: '2026-03-12',
    time: '10:00',
    duration: 150,
    status: 'scheduled',
    stylist: 'Jessica'
  },
  {
    id: '7',
    clientId: '1',
    clientName: 'Emma Johnson',
    service: 'Highlights',
    date: '2026-03-05',
    time: '09:30',
    duration: 120,
    status: 'completed',
    stylist: 'Sarah'
  },
  {
    id: '8',
    clientId: '3',
    clientName: 'Sofia Martinez',
    service: 'Haircut & Style',
    date: '2026-03-08',
    time: '13:00',
    duration: 60,
    status: 'completed',
    stylist: 'Jessica'
  },
  {
    id: '9',
    clientId: '2',
    clientName: 'Michael Chen',
    service: 'Men\'s Haircut',
    date: '2026-03-13',
    time: '15:30',
    duration: 45,
    status: 'scheduled',
    stylist: 'Tom'
  },
  {
    id: '10',
    clientId: '4',
    clientName: 'Patricia Williams',
    service: 'Blowout',
    date: '2026-03-14',
    time: '16:00',
    duration: 60,
    status: 'scheduled',
    stylist: 'Sarah'
  }
];
