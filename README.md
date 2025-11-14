# Next-Gen CRM System

A modern, full-featured Customer Relationship Management (CRM) platform built with React, Redux Toolkit, and Local Storage. Designed for fast-scaling startups that need real-time insights, automated follow-ups, and collaborative workflows.

![Next-Gen CRM](https://img.shields.io/badge/React-18.2.0-blue) ![Redux Toolkit](https://img.shields.io/badge/Redux-2.0.1-purple) ![Vite](https://img.shields.io/badge/Vite-5.0.8-green)

## 🚀 Features

### Core Features

- **🔐 Authentication & Role Management**
  - JWT-based authentication (simulated)
  - Role-based access control (Admin, Manager, Sales Executive)
  - Secure password handling with bcryptjs
  - Session management with localStorage

- **👥 Lead Management**
  - Complete CRUD operations for leads
  - Lead ownership tracking and assignment
  - Status pipeline management (New → Contacted → Qualified → Proposal → Negotiation → Won/Lost)
  - Lead history tracking
  - Advanced filtering and search

- **📊 Activity Timeline**
  - Track notes, calls, meetings, emails, and status changes
  - Detailed activity history per lead
  - Activity duration tracking for calls and meetings
  - User attribution for all activities

- **🔔 Real-time Notifications**
  - WebSocket-like notification system (simulated)
  - Notification center with unread count
  - Automated notifications for:
    - New lead assignments
    - Lead status changes
    - Activity additions
    - Lead updates

- **📈 Dashboard & Analytics**
  - Comprehensive performance metrics
  - Interactive charts using Recharts:
    - Lead status distribution (Pie Chart)
    - Monthly trends (Line Chart)
    - Lead performance (Bar Chart)
    - Win/Loss analysis
  - Real-time statistics
  - Recent leads overview

- **🔗 Integration Layer**
  - Support for third-party integrations:
    - HubSpot CRM
    - Slack notifications
    - Zapier webhooks
  - Configurable API keys and webhooks
  - Integration status management

- **⚙️ Settings & Data Management**
  - User profile management
  - Data export functionality
  - Storage statistics
  - System information

## 🏗️ Architecture

### Technology Stack

- **Frontend Framework**: React 18.2.0
- **State Management**: Redux Toolkit 2.0.1
- **Routing**: React Router DOM 6.20.0
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6
- **Charts**: Recharts 2.10.3
- **Icons**: React Icons 4.12.0
- **Notifications**: React Hot Toast 2.4.1
- **Date Handling**: date-fns 3.0.0
- **Authentication**: bcryptjs, jsonwebtoken (simulated)

### Project Structure

```
next-gen-crm/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Auth/           # Authentication components
│   │   ├── Layout/         # Layout components (Header, Sidebar)
│   │   ├── Leads/          # Lead-related components
│   │   ├── Activities/       # Activity components
│   │   └── Integrations/   # Integration components
│   ├── pages/              # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Leads.jsx
│   │   ├── LeadDetail.jsx
│   │   ├── Activities.jsx
│   │   ├── Integrations.jsx
│   │   └── Settings.jsx
│   ├── store/              # Redux store configuration
│   │   ├── store.js
│   │   └── slices/         # Redux slices
│   │       ├── authSlice.js
│   │       ├── leadsSlice.js
│   │       ├── activitiesSlice.js
│   │       ├── notificationsSlice.js
│   │       └── integrationsSlice.js
│   ├── utils/              # Utility functions
│   │   ├── localStorage.js
│   │   ├── auth.js
│   │   └── constants.js
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 📊 Database Schema (Local Storage Structure)

### Entity Relationship Diagram

```
┌─────────────┐
│    Users    │
├─────────────┤
│ id (PK)     │
│ name        │
│ email       │
│ password    │
│ role        │
│ createdAt   │
└──────┬──────┘
       │
       │ 1:N
       │
┌──────▼──────┐
│    Leads    │
├─────────────┤
│ id (PK)     │
│ name        │
│ email       │
│ phone       │
│ company     │
│ status      │
│ value       │
│ assignedTo  │──┐
│ notes       │  │
│ history[]   │  │
│ createdAt   │  │
│ updatedAt   │  │
└──────┬──────┘  │
       │         │
       │ 1:N     │
       │         │
┌──────▼──────┐  │
│ Activities  │  │
├─────────────┤  │
│ id (PK)     │  │
│ leadId (FK) │──┘
│ type        │
│ description │
│ duration    │
│ userId (FK)  │──┐
│ userName    │  │
│ createdAt   │  │
└─────────────┘  │
                 │
┌────────────────▼──────┐
│   Notifications       │
├───────────────────────┤
│ id (PK)               │
│ type                  │
│ title                 │
│ message               │
│ userId (FK)           │──┐
│ read                  │  │
│ createdAt             │  │
└───────────────────────┘  │
                            │
┌───────────────────────────▼──────┐
│        Integrations              │
├──────────────────────────────────┤
│ id (PK)                          │
│ type                             │
│ name                             │
│ webhookUrl                       │
│ apiKey                           │
│ apiSecret                        │
│ active                           │
│ createdAt                        │
│ updatedAt                        │
└──────────────────────────────────┘
```

### Relationships

- **Users → Leads**: One-to-Many (A user can have multiple leads assigned)
- **Leads → Activities**: One-to-Many (A lead can have multiple activities)
- **Users → Activities**: One-to-Many (A user can create multiple activities)
- **Users → Notifications**: One-to-Many (A user can have multiple notifications)

### Users
```javascript
{
  id: string,
  name: string,
  email: string,
  password: string (hashed),
  role: 'admin' | 'manager' | 'sales_executive',
  createdAt: ISO string
}
```

### Leads
```javascript
{
  id: string,
  name: string,
  email: string,
  phone: string,
  company: string,
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost',
  value: number,
  assignedTo: string (user id),
  notes: string,
  history: Array<{
    type: string,
    oldValue: string,
    newValue: string,
    changedBy: string,
    changedAt: ISO string
  }>,
  createdAt: ISO string,
  updatedAt: ISO string
}
```

### Activities
```javascript
{
  id: string,
  leadId: string,
  type: 'note' | 'call' | 'meeting' | 'email' | 'status_change',
  description: string,
  duration: number (minutes, optional),
  userId: string,
  userName: string,
  createdAt: ISO string
}
```

### Notifications
```javascript
{
  id: string,
  type: string,
  title: string,
  message: string,
  userId: string,
  read: boolean,
  createdAt: ISO string
}
```

### Integrations
```javascript
{
  id: string,
  type: 'hubspot' | 'slack' | 'zapier',
  name: string,
  webhookUrl: string,
  apiKey: string,
  apiSecret: string,
  active: boolean,
  createdAt: ISO string,
  updatedAt: ISO string
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Masai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Default Login Credentials

The application comes with three default users:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@crm.com | admin123 |
| Manager | manager@crm.com | manager123 |
| Sales Executive | sales@crm.com | sales123 |


## 📝 API Documentation (Local Storage Simulation)

Since this is a frontend-only application, all "API" operations are simulated through Redux actions and localStorage. Here's how the data flow works:

### Authentication

- **Login**: `dispatch(login(email, password))`
- **Register**: `dispatch(register(userData))`
- **Logout**: `dispatch(logoutUser())`

### Leads

- **Get All Leads**: `useSelector((state) => state.leads.leads)`
- **Create Lead**: `dispatch(addLead(leadData))`
- **Update Lead**: `dispatch(updateLead({ id, updates }))`
- **Delete Lead**: `dispatch(deleteLead(id))`

### Activities

- **Get Activities**: `useSelector((state) => state.activities.activities)`
- **Add Activity**: `dispatch(addActivity(activityData))`
- **Update Activity**: `dispatch(updateActivity({ id, updates }))`
- **Delete Activity**: `dispatch(deleteActivity(id))`

### Notifications

- **Get Notifications**: `useSelector((state) => state.notifications.notifications)`
- **Add Notification**: `dispatch(addNotification(notificationData))`
- **Mark as Read**: `dispatch(markAsRead(id))`
- **Mark All as Read**: `dispatch(markAllAsRead())`

## 🎨 UI/UX Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile
- **Modern UI**: Clean, professional interface built with Tailwind CSS
- **Real-time Updates**: Instant UI updates when data changes
- **Toast Notifications**: User-friendly feedback for all actions
- **Loading States**: Proper loading indicators for async operations
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Accessibility**: Semantic HTML and ARIA labels where appropriate

## 🔒 Security Features

- **Password Hashing**: Uses bcryptjs for password hashing (simulated)
- **JWT-like Tokens**: Token-based authentication system
- **Role-based Access Control**: Different permissions for different roles
- **Input Validation**: Form validation on all inputs
- **XSS Protection**: React's built-in XSS protection

## 📈 Performance Optimizations

- **Code Splitting**: Automatic code splitting with Vite
- **Memoization**: React.memo and useMemo for expensive computations
- **Lazy Loading**: Components loaded on demand
- **Optimized Re-renders**: Redux Toolkit's optimized state updates
- **Local Storage Caching**: Efficient data persistence

## 🧪 Testing

While the assessment doesn't require extensive testing, the application is structured to support:

- Unit tests with Jest
- Component tests with React Testing Library
- Integration tests for Redux slices

To add tests:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

## 🚢 Production Build

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Preview production build**
   ```bash
   npm run preview
   ```

3. **Deploy**
   The `dist` folder contains the production-ready build that can be deployed to any static hosting service (Vercel, Netlify, AWS S3, etc.)

## 📦 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔮 Future Enhancements

- Backend API integration
- Real WebSocket support
- Email integration
- Advanced reporting
- Mobile app
- Multi-language support
- Dark mode
- Advanced search and filters
- Bulk operations
- Import/Export CSV

## 📄 License

This project is created for Masters' Union Assessment.

## 👨‍💻 Author

Built for Masters' Union Next-Gen CRM System Challenge

## 🙏 Acknowledgments

- React Team for the amazing framework
- Redux Team for state management
- Vite Team for the build tool
- Tailwind CSS for the utility-first CSS framework
- Recharts for beautiful charts

---

**Note**: This is a frontend-only implementation using localStorage for data persistence. In a production environment, this would be connected to a backend API with a proper database.

