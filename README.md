# Ticket Management System

A modern, full-stack ticket management system built with React, TypeScript, Node.js, and Express. This system provides a comprehensive solution for tracking, managing, and analyzing support tickets, feature requests, and bug reports.

## Features

- **Dashboard**: Overview with key metrics and recent tickets
- **Ticket Management**: Create, view, edit, and delete tickets
- **Advanced Filtering**: Search and filter tickets by status, priority, and assignee
- **Status Tracking**: Track tickets through open, in-progress, resolved, and closed states
- **Priority Management**: Set and manage ticket priorities (low, medium, high)
- **Assignment System**: Assign tickets to team members
- **Tagging System**: Organize tickets with custom tags
- **Statistics**: Comprehensive analytics and reporting
- **Responsive Design**: Modern UI that works on all devices
- **Real-time Updates**: Instant feedback and state management

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety and better development experience
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger
- **UUID** - Unique identifier generation

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client

## Project Structure

```
ticket-system/
├── server/                 # Backend server
│   ├── index.js           # Main server file
│   └── package.json       # Server dependencies
├── client/                # Frontend React app
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   ├── types/         # TypeScript types
│   │   ├── App.tsx        # Main app component
│   │   └── index.tsx      # Entry point
│   ├── package.json       # Client dependencies
│   ├── tailwind.config.js # Tailwind configuration
│   └── postcss.config.js  # PostCSS configuration
├── package.json           # Root package.json
└── README.md             # This file
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ticket-system
   ```

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```

   This will install dependencies for the root project, server, and client.

### Running the Application

1. **Start both server and client in development mode**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on `http://localhost:5000`
   - Frontend client on `http://localhost:3000`

2. **Or run them separately**

   **Backend only:**
   ```bash
   npm run server
   ```

   **Frontend only:**
   ```bash
   npm run client
   ```

### Production Build

1. **Build the frontend**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## API Endpoints

### Tickets
- `GET /api/tickets` - Get all tickets (with optional filters)
- `GET /api/tickets/:id` - Get a specific ticket
- `POST /api/tickets` - Create a new ticket
- `PUT /api/tickets/:id` - Update a ticket
- `DELETE /api/tickets/:id` - Delete a ticket

### Statistics
- `GET /api/stats` - Get ticket statistics

### Query Parameters
- `status` - Filter by ticket status (open, in-progress, resolved, closed)
- `priority` - Filter by priority (low, medium, high)
- `assignedTo` - Filter by assignee email

## Usage

### Creating a Ticket
1. Navigate to "New Ticket" from the navigation
2. Fill in the title and description (required)
3. Set priority level
4. Optionally assign to a team member
5. Add relevant tags
6. Click "Create Ticket"

### Managing Tickets
1. View all tickets on the "Tickets" page
2. Use filters to find specific tickets
3. Click on a ticket to view details
4. Edit ticket information inline
5. Update status and priority as work progresses

### Dashboard
- View key metrics at a glance
- See recent ticket activity
- Monitor system performance

### Statistics
- Track ticket distribution by status
- Monitor priority levels
- View resolution rates and trends

## Customization

### Adding New Statuses
1. Update the `Ticket` interface in `client/src/types/index.ts`
2. Modify the status options in relevant components
3. Update the backend validation if needed

### Adding New Fields
1. Extend the `Ticket` interface
2. Update the create/edit forms
3. Modify the API endpoints
4. Update the display components

### Styling
The application uses Tailwind CSS for styling. Customize the design by:
- Modifying `client/tailwind.config.js`
- Adding custom CSS in `client/src/index.css`
- Updating component classes

## Deployment

### Backend Deployment
1. Set environment variables:
   - `PORT` - Server port (default: 5000)
   - `NODE_ENV` - Environment (production/development)

2. Deploy to your preferred hosting service (Heroku, AWS, DigitalOcean, etc.)

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `build` folder to a static hosting service
3. Update the API base URL in production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.

## Roadmap

- [ ] User authentication and authorization
- [ ] File attachments for tickets
- [ ] Email notifications
- [ ] Advanced reporting and analytics
- [ ] Mobile app
- [ ] API rate limiting
- [ ] Database integration (PostgreSQL, MongoDB)
- [ ] Real-time updates with WebSockets
- [ ] Multi-tenant support
- [ ] Integration with external tools (Slack, Jira, etc.)
