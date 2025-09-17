# MERN Stack Task Management Platform

A comprehensive full-stack task management and collaboration platform built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring real-time communication, authentication, and advanced project management capabilities.

## 🚀 Features

### Core Functionality
- **User Authentication & Authorization**: JWT-based auth with role-based access control
- **Project Management**: Create, manage, and collaborate on projects
- **Task Management**: Kanban-style task board with drag-and-drop functionality
- **Real-time Communication**: WebSocket integration for live updates and notifications
- **Team Collaboration**: Add team members, assign tasks, and track progress
- **Comments System**: Real-time commenting on tasks
- **File Attachments**: Upload and manage task attachments
- **Advanced Filtering**: Search and filter tasks by status, priority, assignee

### Technical Features
- **RESTful API**: Comprehensive backend API with proper error handling
- **Real-time Updates**: Socket.io for live collaboration
- **Database Integration**: MongoDB with Mongoose ODM
- **Input Validation**: Server-side validation with express-validator
- **Security**: Helmet, rate limiting, password hashing with bcrypt
- **Responsive Design**: Mobile-first responsive UI
- **Performance Optimization**: Efficient database queries and caching

## 🛠 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **Socket.io** - Real-time communication
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **helmet** - Security middleware
- **cors** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Axios** - HTTP client
- **Socket.io-client** - Real-time client

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd mern-task-management
```

### 2. Install Dependencies
```bash
# Install all dependencies
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your-super-secret-jwt-key-here
MAX_FILE_SIZE=10485760
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas cloud service
```

### 5. Run the Application
```bash
# Start both frontend and backend concurrently
npm run dev-full

# Or run separately:
# Backend only
npm run server

# Frontend only
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 🏗 Project Structure

```
├── server/                 # Backend code
│   ├── models/            # Database models
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Task.js
│   ├── routes/            # API routes
│   │   ├── auth.js
│   │   ├── projects.js
│   │   ├── tasks.js
│   │   └── users.js
│   ├── middleware/        # Custom middleware
│   │   └── auth.js
│   └── server.js          # Main server file
├── src/                   # Frontend code
│   ├── components/        # React components
│   │   ├── auth/         # Authentication components
│   │   ├── dashboard/    # Dashboard components
│   │   ├── projects/     # Project management
│   │   ├── tasks/        # Task management
│   │   └── team/         # Team management
│   ├── context/          # React context
│   │   └── AuthContext.jsx
│   ├── hooks/            # Custom hooks
│   │   └── useSocket.js
│   ├── services/         # API services
│   │   └── api.js
│   └── App.tsx           # Main App component
└── package.json
```

## 🔐 Authentication & Authorization

### User Roles
- **User**: Basic user with access to assigned projects and tasks
- **Manager**: Can create projects and manage team members
- **Admin**: Full system access including user management

### Protected Routes
All API routes except authentication endpoints require valid JWT tokens.

### Password Security
- Passwords are hashed using bcrypt with salt rounds of 12
- JWT tokens expire after 7 days
- Secure HTTP-only cookie support available

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile

### Projects
- `GET /api/projects` - Get user projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `POST /api/projects/:id/members` - Add team member

### Tasks
- `GET /api/tasks` - Get tasks with filters
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/comments` - Add comment

### Users
- `GET /api/users` - Get users (for team member selection)
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id/role` - Update user role (admin only)
- `PUT /api/users/:id/status` - Activate/deactivate user (admin only)

## 🔄 Real-time Features

### WebSocket Events
- `join-project` - Join project room for real-time updates
- `task-updated` - Broadcast task updates
- `new-comment` - Broadcast new comments
- `typing` - Show typing indicators
- `project-created` - Notify about new projects
- `member-added` - Notify about new team members

### Live Updates
- Task status changes
- New comments and replies
- Project updates
- Team member additions
- Typing indicators

## 🎨 UI/UX Features

### Design System
- **Color Palette**: Professional blue, green, and gray tones
- **Typography**: Clean, readable fonts with proper hierarchy
- **Components**: Reusable, accessible components
- **Responsive**: Mobile-first design approach

### User Experience
- **Intuitive Navigation**: Clear sidebar navigation
- **Quick Actions**: Easy access to common tasks
- **Visual Feedback**: Loading states, success/error messages
- **Keyboard Shortcuts**: Productivity enhancements
- **Dark Mode**: Optional dark theme support

## 🔒 Security Features

### Backend Security
- **Helmet**: Security headers
- **Rate Limiting**: Prevent abuse
- **Input Validation**: Comprehensive validation
- **SQL Injection Prevention**: Mongoose ODM protection
- **XSS Protection**: Input sanitization
- **CORS**: Controlled cross-origin requests

### Authentication Security
- **JWT Tokens**: Secure token-based auth
- **Password Hashing**: bcrypt with high salt rounds
- **Token Expiration**: Automatic token refresh
- **Role-based Access**: Granular permissions

## 📊 Performance Optimizations

### Database
- **Indexing**: Optimized database queries
- **Pagination**: Efficient data loading
- **Population**: Selective field population
- **Aggregation**: Complex query optimization

### Frontend
- **Code Splitting**: Lazy loading components
- **Memoization**: React.memo and useMemo
- **Virtual Scrolling**: Large list optimization
- **Image Optimization**: Compressed assets

## 🧪 Testing

### Backend Testing
```bash
# Run backend tests
npm run test:server
```

### Frontend Testing
```bash
# Run frontend tests
npm run test:client
```

### Integration Testing
```bash
# Run full test suite
npm run test
```

## 🚀 Deployment

### Production Build
```bash
# Build frontend
npm run build

# Start production server
npm start
```

### Environment Variables (Production)
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/taskmanager
JWT_SECRET=your-production-jwt-secret
```

### Deployment Platforms
- **Backend**: Heroku, DigitalOcean, AWS EC2
- **Frontend**: Netlify, Vercel, AWS S3
- **Database**: MongoDB Atlas, AWS DocumentDB

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Codveda Internship Program** - For providing the learning opportunity
- **MERN Stack Community** - For excellent documentation and resources
- **Open Source Contributors** - For the amazing libraries and tools

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact: [your-email@example.com]
- Documentation: [Link to detailed docs]

---

**Built with ❤️ for the Codveda Internship Program**

#CodvedaJourney #CodvedaExperience #FutureWithCodveda #MERNStack #FullStackDevelopment