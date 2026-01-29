import { createContext, useContext, useState, ReactNode } from "react";
import { districtOfficers } from "./AuthContext";

export type TicketStatus = "pending" | "in_progress" | "resolved" | "closed";
export type Priority = "low" | "medium" | "high" | "critical";

export interface Ticket {
  id: string;
  userId: string;
  userName: string;
  userMobile: string;
  userEmail: string;
  district: string;
  site: string;
  dueDate: string;
  issueDescription: string;
  priority: Priority;
  fromDate?: string;
  contractor: string;
  images: string[];
  status: TicketStatus;
  createdAt: string;
  updatedAt: string;
  deviceId?: string;
  deviceType?: string;
}

// Demo tickets
const initialTickets: Ticket[] = [
  {
    id: "T001",
    userId: "u1",
    userName: "Rajesh Kumar",
    userMobile: "9876543210",
    userEmail: "rajesh.kumar@gmail.com",
    district: "Ranchi",
    site: "Kanke Village",
    dueDate: "2024-02-15",
    issueDescription: "Solar Pump - Kanke: Pump not working since morning. Motor makes unusual noise.",
    priority: "high",
    contractor: "Green Energy Solutions",
    images: [],
    status: "pending",
    createdAt: "2024-02-01T10:30:00",
    updatedAt: "2024-02-01T10:30:00",
    deviceId: "d1",
    deviceType: "solar_pump",
  },
  {
    id: "T002",
    userId: "u2",
    userName: "Priya Devi",
    userMobile: "9876543211",
    userEmail: "priya.devi@gmail.com",
    district: "Dhanbad",
    site: "Jharia Town",
    dueDate: "2024-02-10",
    issueDescription: "Rooftop Solar - Jharia: Inverter showing error code E05. Power output reduced by 50%.",
    priority: "medium",
    contractor: "NA",
    images: [],
    status: "in_progress",
    createdAt: "2024-01-28T14:20:00",
    updatedAt: "2024-02-02T09:15:00",
    deviceId: "d3",
    deviceType: "rooftop_solar",
  },
  {
    id: "T003",
    userId: "u3",
    userName: "Amit Singh",
    userMobile: "9876543212",
    userEmail: "amit.singh@gmail.com",
    district: "Bokaro",
    site: "Sector 4",
    dueDate: "2024-02-08",
    issueDescription: "Mini Grid - Sector 4: Frequent power fluctuations affecting connected households.",
    priority: "critical",
    contractor: "Solar Tech India",
    images: [],
    status: "pending",
    createdAt: "2024-02-03T08:45:00",
    updatedAt: "2024-02-03T08:45:00",
    deviceId: "d6",
    deviceType: "mini_grid",
  },
  {
    id: "T004",
    userId: "u2",
    userName: "Priya Devi",
    userMobile: "9876543211",
    userEmail: "priya.devi@gmail.com",
    district: "Dhanbad",
    site: "Govindpur",
    dueDate: "2024-02-05",
    issueDescription: "High Mast - Govindpur: All lights not working. Complete failure.",
    priority: "high",
    fromDate: "2024-01-30",
    contractor: "NA",
    images: [],
    status: "resolved",
    createdAt: "2024-01-25T16:00:00",
    updatedAt: "2024-02-04T11:30:00",
    deviceId: "d4",
    deviceType: "high_mast",
  },
  {
    id: "T005",
    userId: "u1",
    userName: "Rajesh Kumar",
    userMobile: "9876543210",
    userEmail: "rajesh.kumar@gmail.com",
    district: "Ranchi",
    site: "Ratu Block",
    dueDate: "2024-02-20",
    issueDescription: "Mini Grid - Ratu: Request for capacity upgrade. Current system insufficient for village needs.",
    priority: "low",
    contractor: "Green Energy Solutions",
    images: [],
    status: "closed",
    createdAt: "2024-01-15T12:00:00",
    updatedAt: "2024-01-30T15:45:00",
    deviceId: "d2",
    deviceType: "mini_grid",
  },
];

interface GrievanceContextType {
  tickets: Ticket[];
  addTicket: (ticket: Omit<Ticket, "id" | "createdAt" | "updatedAt" | "status">) => Ticket;
  updateTicketStatus: (ticketId: string, status: TicketStatus) => void;
  getTicketsByUser: (userId: string) => Ticket[];
  getTicketById: (ticketId: string) => Ticket | undefined;
  sendEmailNotification: (ticket: Ticket) => void;
}

const GrievanceContext = createContext<GrievanceContextType | undefined>(undefined);

export function GrievanceProvider({ children }: { children: ReactNode }) {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);

  const addTicket = (ticketData: Omit<Ticket, "id" | "createdAt" | "updatedAt" | "status">): Ticket => {
    const now = new Date().toISOString();
    const newTicket: Ticket = {
      ...ticketData,
      id: `T${String(tickets.length + 1).padStart(3, "0")}`,
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
    setTickets((prev) => [newTicket, ...prev]);
    return newTicket;
  };

  const updateTicketStatus = (ticketId: string, status: TicketStatus) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status, updatedAt: new Date().toISOString() }
          : ticket
      )
    );
  };

  const getTicketsByUser = (userId: string): Ticket[] => {
    return tickets.filter((ticket) => ticket.userId === userId);
  };

  const getTicketById = (ticketId: string): Ticket | undefined => {
    return tickets.find((ticket) => ticket.id === ticketId);
  };

  const sendEmailNotification = (ticket: Ticket) => {
    const officer = districtOfficers.find((o) => o.district === ticket.district);
    if (officer) {
      console.log(`Email notification sent to ${officer.name} (${officer.email}) for ticket ${ticket.id}`);
      console.log(`Subject: New Grievance Ticket - ${ticket.id}`);
      console.log(`Description: ${ticket.issueDescription}`);
    }
  };

  return (
    <GrievanceContext.Provider
      value={{
        tickets,
        addTicket,
        updateTicketStatus,
        getTicketsByUser,
        getTicketById,
        sendEmailNotification,
      }}
    >
      {children}
    </GrievanceContext.Provider>
  );
}

export function useGrievance() {
  const context = useContext(GrievanceContext);
  if (!context) {
    throw new Error("useGrievance must be used within a GrievanceProvider");
  }
  return context;
}
