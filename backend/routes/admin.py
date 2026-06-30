from datetime import date, timedelta
from functools import wraps

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt
from sqlalchemy import func

from models import db, User, FitnessProfile, Meal, Exercise, DietPlan, Report

admin_bp = Blueprint('admin', __name__, url_prefix='/api/admin')


def admin_required(fn):
    @wraps(fn)
    @jwt_required()
    def wrapper(*args, **kwargs):
        claims = get_jwt()
        if claims.get('role') != 'admin':
            return jsonify({'message': 'Admin access required'}), 403
        return fn(*args, **kwargs)
    return wrapper


def _daily_aggregates(days=7):
    points = []
    for i in range(days - 1, -1, -1):
        day = date.today() - timedelta(days=i)
        cal_in = db.session.query(func.sum(Meal.calories)).filter(Meal.date == day).scalar() or 0
        cal_out = db.session.query(func.sum(Exercise.calories_burned)).filter(Exercise.date == day).scalar() or 0
        steps = db.session.query(func.sum(Exercise.steps)).filter(Exercise.date == day).scalar() or 0
        workouts = db.session.query(func.sum(Exercise.duration)).filter(Exercise.date == day).scalar() or 0
        points.append({
            'date': str(day),
            'calories_in': round(cal_in, 2),
            'calories_out': round(cal_out, 2),
            'steps': int(steps),
            'workout_minutes': int(workouts),
        })
    return points


def _member_status(profile):
    if not profile:
        return 'onboarding'
    if profile.fitness_goal == 'gain_muscle':
        return 'building'
    if profile.fitness_goal == 'lose_weight':
        return 'cutting'
    return 'maintaining'


@admin_bp.route('/dashboard', methods=['GET'])
@admin_required
def dashboard():
    profiles = FitnessProfile.query.all()
    users = User.query.filter(User.role != 'admin').all()
    total_users = len(users)
    total_meals = Meal.query.count()
    total_exercises = Exercise.query.count()
    active_plans = DietPlan.query.filter_by(is_active=True).count()
    reports_count = Report.query.count()

    today = date.today()
    today_calories_in = db.session.query(func.sum(Meal.calories)).filter(Meal.date == today).scalar() or 0
    today_calories_out = db.session.query(func.sum(Exercise.calories_burned)).filter(Exercise.date == today).scalar() or 0
    today_steps = db.session.query(func.sum(Exercise.steps)).filter(Exercise.date == today).scalar() or 0

    average_bmi = round(sum((profile.bmi or 0) for profile in profiles) / len(profiles), 2) if profiles else 0
    completion_rate = round((len(profiles) / total_users) * 100, 1) if total_users else 0
    active_today = len({exercise.user_id for exercise in Exercise.query.filter(Exercise.date == today).all()})

    goal_breakdown = {
        'lose_weight': sum(1 for profile in profiles if profile.fitness_goal == 'lose_weight'),
        'maintain': sum(1 for profile in profiles if profile.fitness_goal == 'maintain'),
        'gain_muscle': sum(1 for profile in profiles if profile.fitness_goal == 'gain_muscle'),
    }

    return jsonify({
        'stats': {
            'total_users': total_users,
            'total_meals': total_meals,
            'total_exercises': total_exercises,
            'active_plans': active_plans,
            'reports_count': reports_count,
            'average_bmi': average_bmi,
            'completion_rate': completion_rate,
            'active_today': active_today,
            'today_calories_in': round(today_calories_in, 2),
            'today_calories_out': round(today_calories_out, 2),
            'today_steps': int(today_steps),
        },
        'goal_breakdown': goal_breakdown,
        'aggregates': _daily_aggregates(7),
    }), 200


@admin_bp.route('/users', methods=['GET'])
@admin_required
def get_users():
    search = (request.args.get('search') or '').strip().lower()
    goal = (request.args.get('goal') or '').strip().lower()
    status = (request.args.get('status') or '').strip().lower()

    users = User.query.filter(User.role != 'admin').order_by(User.created_at.desc()).all()
    result = []

    for user in users:
        profile = FitnessProfile.query.filter_by(user_id=user.id).first()
        meals_count = Meal.query.filter_by(user_id=user.id).count()
        exercises_count = Exercise.query.filter_by(user_id=user.id).count()
        latest_report = Report.query.filter_by(user_id=user.id).order_by(Report.created_at.desc()).first()

        row = {
            **user.to_dict(),
            'profile': profile.to_dict() if profile else None,
            'status': _member_status(profile),
            'meals_count': meals_count,
            'exercises_count': exercises_count,
            'latest_report_date': latest_report.created_at.isoformat() if latest_report else None,
        }

        haystack = f"{user.username} {user.email}".lower()
        if search and search not in haystack:
            continue
        if goal and (not profile or profile.fitness_goal != goal):
            continue
        if status and row['status'] != status:
            continue

        result.append(row)

    return jsonify(result), 200


@admin_bp.route('/users/<int:user_id>', methods=['GET'])
@admin_required
def get_user_detail(user_id):
    user = User.query.get_or_404(user_id)
    profile = FitnessProfile.query.filter_by(user_id=user_id).first()
    meals = Meal.query.filter_by(user_id=user_id).order_by(Meal.date.desc(), Meal.created_at.desc()).all()
    exercises = Exercise.query.filter_by(user_id=user_id).order_by(Exercise.date.desc(), Exercise.created_at.desc()).all()
    plans = DietPlan.query.filter_by(user_id=user_id).order_by(DietPlan.created_at.desc()).all()
    reports = Report.query.filter_by(user_id=user_id).order_by(Report.created_at.desc()).all()

    progress = []
    for i in range(6, -1, -1):
        day = date.today() - timedelta(days=i)
        day_meals = [meal for meal in meals if meal.date == day]
        day_exercises = [exercise for exercise in exercises if exercise.date == day]
        progress.append({
            'date': str(day),
            'calories_in': round(sum(meal.calories for meal in day_meals), 2),
            'calories_out': round(sum(exercise.calories_burned for exercise in day_exercises), 2),
            'steps': sum(exercise.steps for exercise in day_exercises),
            'workout_minutes': sum(exercise.duration for exercise in day_exercises),
        })

    return jsonify({
        'user': user.to_dict(),
        'profile': profile.to_dict() if profile else None,
        'meals': [meal.to_dict() for meal in meals],
        'exercises': [exercise.to_dict() for exercise in exercises],
        'plans': [plan.to_dict() for plan in plans],
        'reports': [report.to_dict() for report in reports[:5]],
        'progress': progress,
        'status': _member_status(profile),
    }), 200


@admin_bp.route('/users/<int:user_id>', methods=['DELETE'])
@admin_required
def delete_user(user_id):
    user = User.query.get_or_404(user_id)
    if user.role == 'admin':
        return jsonify({'message': 'Cannot remove admin users'}), 400

    Report.query.filter_by(user_id=user_id).delete()
    DietPlan.query.filter_by(user_id=user_id).delete()
    Exercise.query.filter_by(user_id=user_id).delete()
    Meal.query.filter_by(user_id=user_id).delete()
    FitnessProfile.query.filter_by(user_id=user_id).delete()
    db.session.delete(user)
    db.session.commit()

    return jsonify({'message': 'User removed successfully'}), 200


@admin_bp.route('/meals', methods=['GET'])
@admin_required
def get_all_meals():
    meals = Meal.query.order_by(Meal.date.desc(), Meal.created_at.desc()).all()
    return jsonify([meal.to_dict() for meal in meals]), 200


@admin_bp.route('/exercises', methods=['GET'])
@admin_required
def get_all_exercises():
    exercises = Exercise.query.order_by(Exercise.date.desc(), Exercise.created_at.desc()).all()
    return jsonify([exercise.to_dict() for exercise in exercises]), 200


@admin_bp.route('/plans', methods=['GET'])
@admin_required
def get_all_plans():
    plans = DietPlan.query.order_by(DietPlan.created_at.desc()).all()
    return jsonify([plan.to_dict() for plan in plans]), 200


@admin_bp.route('/reports', methods=['GET'])
@admin_required
def get_all_reports():
    reports = Report.query.order_by(Report.created_at.desc()).all()
    return jsonify([report.to_dict() for report in reports]), 200


@admin_bp.route('/aggregates', methods=['GET'])
@admin_required
def get_aggregates():
    return jsonify(_daily_aggregates(7)), 200
