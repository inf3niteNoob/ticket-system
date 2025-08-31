import axios from 'axios';
import { Ticket, TicketStats, CreateTicketData, UpdateTicketData } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const ticketApi = {
  // Get all tickets with optional filters
  getTickets: async (filters?: { status?: string; priority?: string; assignedTo?: string }): Promise<Ticket[]> => {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.priority) params.append('priority', filters.priority);
    if (filters?.assignedTo) params.append('assignedTo', filters.assignedTo);
    
    const response = await api.get(`/tickets?${params.toString()}`);
    return response.data;
  },

  // Get a single ticket by ID
  getTicket: async (id: string): Promise<Ticket> => {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
  },

  // Create a new ticket
  createTicket: async (ticketData: CreateTicketData): Promise<Ticket> => {
    const response = await api.post('/tickets', ticketData);
    return response.data;
  },

  // Update an existing ticket
  updateTicket: async (id: string, ticketData: UpdateTicketData): Promise<Ticket> => {
    const response = await api.put(`/tickets/${id}`, ticketData);
    return response.data;
  },

  // Delete a ticket
  deleteTicket: async (id: string): Promise<void> => {
    await api.delete(`/tickets/${id}`);
  },

  // Get ticket statistics
  getStats: async (): Promise<TicketStats> => {
    const response = await api.get('/stats');
    return response.data;
  },
};

export default api;
