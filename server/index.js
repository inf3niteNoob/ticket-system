const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// In-memory storage (in production, use a database)
let tickets = [
    {
        id: '1',
        title: 'Fix login issue',
        description: 'Users are unable to log in with valid credentials',
        status: 'open',
        priority: 'high',
        assignedTo: 'john.doe@company.com',
        createdBy: 'admin@company.com',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tags: ['authentication', 'bug']
    },
    {
        id: '2',
        title: 'Add dark mode',
        description: 'Implement dark mode theme for better user experience',
        status: 'in-progress',
        priority: 'medium',
        assignedTo: 'jane.smith@company.com',
        createdBy: 'admin@company.com',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date().toISOString(),
        tags: ['feature', 'ui']
    }
];

// Routes
app.get('/api/tickets', (req, res) => {
    const { status, priority, assignedTo } = req.query;
    let filteredTickets = [...tickets];

    if (status) {
        filteredTickets = filteredTickets.filter(ticket => ticket.status === status);
    }
    if (priority) {
        filteredTickets = filteredTickets.filter(ticket => ticket.priority === priority);
    }
    if (assignedTo) {
        filteredTickets = filteredTickets.filter(ticket => ticket.assignedTo === assignedTo);
    }

    res.json(filteredTickets);
});

app.get('/api/tickets/:id', (req, res) => {
    const ticket = tickets.find(t => t.id === req.params.id);
    if (!ticket) {
        return res.status(404).json({ error: 'Ticket not found' });
    }
    res.json(ticket);
});

app.post('/api/tickets', (req, res) => {
    const { title, description, priority, assignedTo, tags } = req.body;

    if (!title || !description) {
        return res.status(400).json({ error: 'Title and description are required' });
    }

    const newTicket = {
        id: uuidv4(),
        title,
        description,
        status: 'open',
        priority: priority || 'medium',
        assignedTo: assignedTo || null,
        createdBy: 'admin@company.com', // In production, get from auth
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        tags: tags || []
    };

    tickets.push(newTicket);
    res.status(201).json(newTicket);
});

app.put('/api/tickets/:id', (req, res) => {
    const ticketIndex = tickets.findIndex(t => t.id === req.params.id);
    if (ticketIndex === -1) {
        return res.status(404).json({ error: 'Ticket not found' });
    }

    const updatedTicket = {
        ...tickets[ticketIndex],
        ...req.body,
        updatedAt: new Date().toISOString()
    };

    tickets[ticketIndex] = updatedTicket;
    res.json(updatedTicket);
});

app.delete('/api/tickets/:id', (req, res) => {
    const ticketIndex = tickets.findIndex(t => t.id === req.params.id);
    if (ticketIndex === -1) {
        return res.status(404).json({ error: 'Ticket not found' });
    }

    tickets.splice(ticketIndex, 1);
    res.status(204).send();
});

// Get ticket statistics
app.get('/api/stats', (req, res) => {
    const stats = {
        total: tickets.length,
        open: tickets.filter(t => t.status === 'open').length,
        inProgress: tickets.filter(t => t.status === 'in-progress').length,
        resolved: tickets.filter(t => t.status === 'resolved').length,
        closed: tickets.filter(t => t.status === 'closed').length,
        highPriority: tickets.filter(t => t.priority === 'high').length,
        mediumPriority: tickets.filter(t => t.priority === 'medium').length,
        lowPriority: tickets.filter(t => t.priority === 'low').length
    };
    res.json(stats);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
