from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    role = db.Column(db.String(20), default='user')  # 'user' or 'admin'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    fitness_profile = db.relationship('FitnessProfile', backref='user', uselist=False, lazy=True)
    meals = db.relationship('Meal', backref='user', lazy=True)
    exercises = db.relationship('Exercise', backref='user', lazy=True)
    reports = db.relationship('Report', backref='user', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'role': self.role,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class FitnessProfile(db.Model):
    __tablename__ = 'fitness_profiles'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    age = db.Column(db.Integer, nullable=False)
    height = db.Column(db.Float, nullable=False)  # cm
    weight = db.Column(db.Float, nullable=False)  # kg
    gender = db.Column(db.String(10), nullable=False)
    activity_level = db.Column(db.String(20), nullable=False)  # sedentary, light, moderate, active, very_active
    fitness_goal = db.Column(db.String(30), nullable=False)  # lose_weight, maintain, gain_muscle
    bmi = db.Column(db.Float)
    bmr = db.Column(db.Float)
    tdee = db.Column(db.Float)
    bmi_category = db.Column(db.String(20))
    recommended_calories = db.Column(db.Float)
    recommended_diet = db.Column(db.String(30))
    updated_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'age': self.age,
            'height': self.height,
            'weight': self.weight,
            'gender': self.gender,
            'activity_level': self.activity_level,
            'fitness_goal': self.fitness_goal,
            'bmi': self.bmi,
            'bmr': self.bmr,
            'tdee': self.tdee,
            'bmi_category': self.bmi_category,
            'recommended_calories': self.recommended_calories,
            'recommended_diet': self.recommended_diet,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }

class Meal(db.Model):
    __tablename__ = 'meals'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    calories = db.Column(db.Float, nullable=False)
    protein = db.Column(db.Float, default=0)
    carbs = db.Column(db.Float, default=0)
    fats = db.Column(db.Float, default=0)
    meal_type = db.Column(db.String(20), nullable=False)  # breakfast, lunch, dinner, snack
    date = db.Column(db.Date, default=lambda: datetime.utcnow().date())
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'name': self.name,
            'calories': self.calories,
            'protein': self.protein,
            'carbs': self.carbs,
            'fats': self.fats,
            'meal_type': self.meal_type,
            'date': self.date.isoformat() if self.date else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Exercise(db.Model):
    __tablename__ = 'exercises'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    duration = db.Column(db.Integer, nullable=False)  # minutes
    calories_burned = db.Column(db.Float, nullable=False)
    steps = db.Column(db.Integer, default=0)
    intensity = db.Column(db.String(20), default='moderate')  # low, moderate, high
    date = db.Column(db.Date, default=lambda: datetime.utcnow().date())
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'name': self.name,
            'duration': self.duration,
            'calories_burned': self.calories_burned,
            'steps': self.steps,
            'intensity': self.intensity,
            'date': self.date.isoformat() if self.date else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class DietPlan(db.Model):
    __tablename__ = 'diet_plans'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    plan_name = db.Column(db.String(50), nullable=False)
    description = db.Column(db.Text)
    daily_calories = db.Column(db.Float, nullable=False)
    protein_ratio = db.Column(db.Float, default=0.3)
    carbs_ratio = db.Column(db.Float, default=0.4)
    fats_ratio = db.Column(db.Float, default=0.3)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'plan_name': self.plan_name,
            'description': self.description,
            'daily_calories': self.daily_calories,
            'protein_ratio': self.protein_ratio,
            'carbs_ratio': self.carbs_ratio,
            'fats_ratio': self.fats_ratio,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

class Report(db.Model):
    __tablename__ = 'reports'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    report_type = db.Column(db.String(30), nullable=False)  # daily_summary, weekly_report
    content = db.Column(db.Text, nullable=False)
    summary_data = db.Column(db.JSON)
    date = db.Column(db.Date, default=lambda: datetime.utcnow().date())
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'report_type': self.report_type,
            'content': self.content,
            'summary_data': self.summary_data,
            'date': self.date.isoformat() if self.date else None,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

