# Rural Workers Marketplace

A platform connecting rural skilled workers (mason, plumber, electrician, carpenter, painter, etc.) with nearby customers.

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT + bcrypt
- **Maps**: Google Maps API
- **Communication**: WhatsApp integration

## Features

### For Customers
- Search and filter workers by profession, price, rating, and distance
- View detailed worker profiles with reviews
- Book workers for specific dates and times
- Track booking status and history
- Leave reviews and ratings
- Direct WhatsApp communication

### For Workers
- Create and manage professional profiles
- Set pricing and availability
- Accept/decline booking requests
- Track earnings and analytics
- Manage customer communications

### For Admins
- Approve/reject worker registrations
- Manage users and bookings
- View platform analytics
- Monitor reviews and reports

## Project Structure

```
INNOTECH/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication & validation
│   ├── uploads/         # File storage
│   ├── server.js        # Main server file
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/  # Reusable UI components
    │   ├── pages/       # Route components
    │   ├── context/     # React context providers
    │   ├── services/    # API calls
    │   └── utils/       # Helper functions
    ├── public/
    └── package.json
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Git

### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env`:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/rural-workers
   JWT_SECRET=your_jwt_secret_key_here
   TWILIO_ACCOUNT_SID=your_twilio_account_sid
   TWILIO_AUTH_TOKEN=your_twilio_auth_token
   TWILIO_PHONE_NUMBER=your_twilio_phone_number
   GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   ```

4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

### Database Setup
1. Install MongoDB locally or use MongoDB Atlas
2. Create a database named `rural-workers`
3. The application will automatically create collections on first run

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login user

### Workers
- `GET /api/workers` - Search workers with filters
- `GET /api/workers/:id` - Get worker details
- `POST /api/workers` - Create worker profile
- `PUT /api/workers/:id` - Update worker profile

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/:id` - Get booking details
- `PUT /api/bookings/:id/status` - Update booking status
- `GET /api/bookings/user/all` - Get user bookings

### Reviews
- `POST /api/reviews` - Add review
- `GET /api/reviews/worker/:workerId` - Get worker reviews

### Admin
- `GET /api/admin/pending` - Get pending worker approvals
- `POST /api/admin/verify` - Approve/reject worker
- `GET /api/admin/analytics` - Get platform analytics

## User Roles

1. **Customer**: Can search, book workers, and leave reviews
2. **Worker**: Can create profile, manage bookings, and track earnings
3. **Admin**: Can approve workers and manage the platform

## Key Features Implementation

### Search & Filtering
- Geospatial queries using MongoDB 2dsphere index
- Filter by profession, price range, rating, and distance
- Sort by distance or rating

### Booking System
- Real-time booking status updates
- Calendar-based availability
- Automatic pricing calculation

### Review System
- 5-star rating system
- Automatic worker rating updates
- Review moderation capabilities

### Authentication
- JWT-based authentication
- Role-based access control
- Secure password hashing with bcrypt

## Deployment

### Frontend (Vercel/Netlify)
1. Build the project: `npm run build`
2. Deploy the `dist` folder

### Backend (Render/Railway)
1. Set environment variables
2. Deploy with start command: `npm start`

### Database (MongoDB Atlas)
1. Create cluster and get connection string
2. Update MONGODB_URI in environment variables

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.