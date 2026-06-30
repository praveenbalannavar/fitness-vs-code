# FitAI - AI-Powered Fitness & Diet Recommendation Web Application

## 1. Introduction to the Domain

The project belongs to the **HealthTech and Fitness Technology** domain, focusing on the development of a web-based application that supports fitness tracking, diet planning, calorie analysis, and intelligent recommendations.

With the increasing adoption of digital health platforms, there is a growing need for AI-enabled systems that can analyze user fitness data, assist individuals in achieving health goals, and generate meaningful insights.

This application integrates **Machine Learning, Data Analytics, and Generative AI** into a unified system, with a web application serving as the primary user interface.

### Key Objectives of the Domain:
- Digitization and management of user fitness data
- AI-based diet and workout recommendations
- Calorie and nutrition tracking
- Intelligent health analysis
- Automated reporting and insights

---

## 2. Area of Work

### Project Overview
The project involves developing an AI-powered fitness and diet recommendation web application (**FitAI**) designed to simulate real-world fitness platforms.

The application acts as an interface where users can input their personal health data and receive AI-driven recommendations.

### Application Modules

#### 1. User Fitness Data Management Module
- Input and storage of user details:
  - Age
  - Height
  - Weight
  - Activity level
  - Fitness goals

#### 2. Health & Fitness Classification Module (Machine Learning)
- ML model analyzes:
  - BMI category (Underweight / Normal / Overweight)
  - Calorie requirements
- Uses engineered features like:
  - BMI
  - BMR
  - Activity level

#### 3. Diet Recommendation Module
- Personalized diet plans based on:
  - User's BMI category
  - Caloric needs (TDEE)
  - Fitness goals (weight loss, maintenance, muscle gain)
- Rule-based diet type selection combined with ML predictions

#### 4. Meal & Exercise Tracking Module
- Log daily meals with nutritional breakdown
- Record exercises with duration, intensity, and calories burned
- Track daily step count

#### 5. Fitness Report Module
- AI-generated fitness summaries
- Progress tracking over time
- Personalized health insights

#### 6. Admin Dashboard Module
- System-wide statistics and analytics
- User management
- Aggregated data visualization with charts
- Meal, exercise, and diet plan oversight

---

## 3. Tech Stack

### Backend
- **Flask** - Python web framework
- **Flask-SQLAlchemy** - ORM for database operations
- **Flask-JWT-Extended** - JWT authentication
- **Flask-CORS** - Cross-origin resource sharing
- **scikit-learn** - Machine learning model training
- **pandas & numpy** - Data processing
- **SQLite** - Database

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Recharts** - Data visualization charts

---

## 4. Learning Outcomes

### Technical Skills Gained
- Full-stack web development (React + Flask)
- Integration of AI models with web applications
- Machine learning for fitness recommendations
- Data preprocessing and feature engineering
- UI/UX design with Tailwind CSS

### Challenges Faced and Solutions

| Challenge | Solution |
|-----------|----------|
| Low accuracy in diet prediction | Implemented hybrid AI (ML + rule-based system) |
| Integrating frontend with backend | Used Flask APIs with CORS for smooth communication |
| Handling multiple datasets | Cleaned and structured datasets properly |

### Core Logic Used
- **Two-stage recommendation system**: ML model predicts BMI category and calorie requirements, then rule-based logic selects appropriate diet plan
- **BMR Calculation (Mifflin-St Jeor Equation)**:
  - Male: `BMR = (10 × Weight[kg]) + (6.25 × Height[cm]) - (5 × Age[years]) + 5`
  - Female: `BMR = (10 × Weight[kg]) + (6.25 × Height[cm]) - (5 × Age[years]) - 161`
- **TDEE Calculation**: BMR multiplied by activity factor
  - Sedentary: × 1.2 | Light: × 1.375 | Moderate: × 1.55 | Active: × 1.725 | Very Active: × 1.9
- **Calorie Adjustment**: Based on fitness goal
  - Lose Weight: TDEE - 500 kcal
  - Maintain: TDEE + 0 kcal
  - Gain Muscle: TDEE + 300 kcal

---

## 5. Future Scope

The system currently provides:
- Personalized diet plans
- Fitness tracking
- Intelligent insights

This system can be extended with:
- **Wearable integration** - Connect with fitness bands and smartwatches
- **Real-time tracking** - Live activity monitoring
- **Advanced AI models** - Deep learning for more accurate predictions
- **Social features** - Community challenges and leaderboards
- **Nutrition database** - Integration with external food APIs
- **Mobile application** - Native iOS/Android apps

---

## 6. Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- npm or yarn

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py initdb  # Initialize database
python app.py         # Start server on port 5000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev  # Start dev server on port 5174
```

### Default Credentials
- **Admin**: username: `admin`, password: `admin123`
- **User**: Register via the application

---

## 7. API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/register` | POST | User registration |
| `/api/auth/login` | POST | User login |
| `/api/user/profile` | GET | Get user profile |
| `/api/user/meals` | GET/POST | Get/add meals |
| `/api/user/exercises` | GET/POST | Get/add exercises |
| `/api/fitness/calculate` | POST | Calculate fitness metrics |
| `/api/fitness/profile` | GET | Get fitness profile |
| `/api/fitness/recommendation` | GET | Get diet recommendations |
| `/api/fitness/report` | GET | Generate fitness report |
| `/api/admin/dashboard` | GET | Admin dashboard stats |
| `/api/admin/users` | GET | List all users |
| `/api/admin/aggregates` | GET | Weekly aggregated data |

---

## 8. Project Structure

```
fitness vs code/
├── backend/
│   ├── app.py                 # Flask application factory
│   ├── config.py              # Configuration settings
│   ├── requirements.txt       # Python dependencies
│   ├── model.pkl              # Trained ML model
│   ├── train_model.py         # Model training script
│   ├── instance/fitai.db      # SQLite database
│   ├── models/                # SQLAlchemy models
│   ├── routes/                # API blueprints
│   └── services/              # Business logic
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    └── src/
        ├── App.jsx            # Main app component
        ├── api/api.js         # Axios instance
        ├── context/           # Auth context
        ├── components/        # Shared components
        └── pages/             # Page components
            ├── admin/         # Admin pages
            └── user/          # User pages
```

---

**Developed as part of AI-Powered Fitness & Diet Recommendation System**
