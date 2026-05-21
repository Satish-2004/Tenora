export type RoomType = 'AC' | 'Non AC';

export type PaymentStatus = 'Paid' | 'Unpaid' | 'Pending' | 'Overdue';

export type TicketCategory = 'Electrical' | 'Water' | 'Cleaning' | 'Internet' | 'Furniture' | 'Food' | 'Bathroom' | 'Other';

export type TicketStatus = 'Pending' | 'In Progress' | 'Resolved';

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  roomNo: string;
  roomType: RoomType;
  hostelName: string;
  monthlyFee: number;
  dueAmount: number;
  paymentStatus: PaymentStatus;
  joinDate: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: TicketCategory;
  status: TicketStatus;
  date: string;
  imageUrl?: string;
}

export interface DashboardData {
  tenant: Tenant;
  facilities: string[];
  recentTickets: Ticket[];
}

export interface UserSession {
  token: string;
  tenant: Tenant;
}
