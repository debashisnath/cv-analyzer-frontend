# CV Analyzer Frontend

A modern React application for analyzing CVs with AI-powered insights.

## Features

- 🔐 User Authentication (Register/Login/Logout)
- 📤 CV Upload (PDF & DOCX support)
- 📊 Instant CV Analysis
- 📝 Detailed Summary & Insights
- 🎯 Skills Extraction
- 💼 Experience Analysis
- 🎓 Education Detection
- 💪 Strengths Identification
- 💡 Improvement Recommendations
- 📜 CV History Management
- 🗑️ Delete CVs
- 🔄 Token Auto-refresh
- 📱 Responsive Design

## Prerequisites

- Node.js (v22.11.0 or higher)
- npm (v10.9.0 or higher)
- Backend API running on `http://127.0.0.1:8000`

## Installation

1. Navigate to the project directory:
```bash
cd cv-analyzer-frontend
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
cv-analyzer-frontend/
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx    # Route protection component
│   ├── context/
│   │   └── AuthContext.jsx       # Authentication context
│   ├── pages/
│   │   ├── Login.jsx             # Login page
│   │   ├── Register.jsx          # Registration page
│   │   ├── Dashboard.jsx         # Main dashboard
│   │   └── Analysis.jsx          # CV analysis view
│   ├── services/
│   │   └── api.js                # API service layer
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Global styles
│   └── main.jsx                  # Entry point
├── public/
├── index.html
└── package.json
```

## API Configuration

The application connects to the backend API at `http://127.0.0.1:8000`. To change this:

1. Open `src/services/api.js`
2. Update the `API_BASE_URL` constant

## Usage

### 1. Register a New Account
- Navigate to the registration page
- Enter your email and password (min 8 characters)
- Click "Create Account"

### 2. Login
- Enter your registered email and password
- Click "Sign In"

### 3. Upload a CV
- Click the upload area or drag and drop a file
- Supported formats: PDF, DOCX (max 10MB)
- Wait for the upload to complete

### 4. View Analysis
- Once uploaded, the CV will appear in your history
- Click "View Analysis" to see detailed insights
- Review summary, skills, experience, education, strengths, and recommendations

### 5. Manage CVs
- View all your uploaded CVs in the dashboard
- Delete CVs you no longer need
- Navigate between pages if you have many CVs

## Features in Detail

### Authentication
- JWT-based authentication with access and refresh tokens
- Automatic token refresh on expiration
- Secure token storage in localStorage
- Protected routes for authenticated users only

### CV Upload
- Drag and drop or click to upload
- File type validation (PDF, DOCX)
- File size validation (max 10MB)
- Real-time upload progress
- Success/error notifications

### CV Analysis
- Professional summary extraction
- Key skills identification
- Years of experience calculation
- Education qualifications
- Strengths and competencies
- Actionable recommendations

### Dashboard
- Clean, modern interface
- CV history with pagination
- Status indicators (Completed, Processing, Failed)
- Quick actions (View, Delete)
- Responsive grid layout

## Design Features

- 🎨 Modern gradient backgrounds
- 🌈 Eye-catching color scheme
- ✨ Smooth animations and transitions
- 📱 Fully responsive design
- 🎯 Intuitive user interface
- 💫 Loading states and spinners
- ⚡ Fast and performant

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Backend Connection Issues
- Ensure the backend API is running on `http://127.0.0.1:8000`
- Check CORS settings on the backend
- Verify network connectivity

### Upload Failures
- Check file format (PDF or DOCX only)
- Verify file size (must be under 10MB)
- Ensure you're logged in
- Check backend logs for errors

### Token Expiration
- The app automatically refreshes tokens
- If you see login prompts, your refresh token may have expired
- Simply log in again

## Technologies Used

- React 18
- React Router DOM
- Axios
- Vite
- CSS3 (Custom styling)

## License

This project is part of the IBM BOB CV Analyzer system.

## Support

For issues or questions, please contact the development team.