from datetime import date, timedelta

from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity

from models import db, User, FitnessProfile, Meal, Exercise, DietPlan, Report
from services import predict_health_metrics, recommend_diet_plan, generate_fitness_summary
from services.recommender import recommend_exercises

fitness_bp = Blueprint('fitness', __name__, url_prefix='/api/fitness')


def _serialize_plan(plan):
    return plan.to_dict() if plan else None


def _build_progress_series(meals, exercises):
    today = date.today()
    progress = []

    for days_ago in range(6, -1, -1):
        target_day = today - timedelta(days=days_ago)
        day_meals = [meal for meal in meals if meal.date == target_day]
        day_exercises = [exercise for exercise in exercises if exercise.date == target_day]
        progress.append({
            'date': str(target_day),
            'calories_in': round(sum(meal.calories for meal in day_meals), 2),
            'calories_out': round(sum(exercise.calories_burned for exercise in day_exercises), 2),
            'steps': sum(exercise.steps for exercise in day_exercises),
            'workout_minutes': sum(exercise.duration for exercise in day_exercises),
        })

    return progress


def _generate_chat_reply(profile, message):
    prompt = (message or '').lower()
    if not prompt.strip():
        return "Tell me what you ate, how you trained, or what goal you want to hit, and I'll coach from there."

    if 'protein' in prompt:
        return "Aim to anchor each meal with protein. A simple rule is 20-35g per meal from eggs, Greek yogurt, chicken, tofu, or dal."
    if 'weight' in prompt or 'fat' in prompt:
        return "For steady fat loss, protect protein, keep steps high, and stay close to your calorie target most days instead of trying to be perfect every day."
    if 'muscle' in prompt or 'strength' in prompt:
        return "For muscle gain, prioritize progressive overload, recovery sleep, and a small calorie surplus around your recommended intake."
    if 'meal' in prompt or 'diet' in prompt:
        diet_name = profile.recommended_diet if profile else 'balanced performance nutrition'
        return f"Your current plan points toward {diet_name.lower()}. Build meals around lean protein, fiber, slow carbs, and hydration."
    if 'cardio' in prompt:
        return "Use cardio to support the plan, not punish yourself. Two to four focused sessions plus daily walking is usually enough for most members."
    return "Your consistency is the lever that matters most. Keep your calories intentional, train with purpose, and review the trend over the week instead of one single day."


@fitness_bp.route('/calculate', methods=['POST'])
@jwt_required()
def calculate_fitness():
    user_id = int(get_jwt_identity())
    data = request.get_json()

    age = data.get('age')
    height = data.get('height')
    weight = data.get('weight')
    gender = data.get('gender')
    activity_level = data.get('activity_level')
    fitness_goal = data.get('fitness_goal')

    if not all([age, height, weight, gender, activity_level, fitness_goal]):
        return jsonify({'message': 'All fields are required'}), 400

    metrics = predict_health_metrics(age, height, weight, gender, activity_level, fitness_goal)
    diet_name, diet_desc = recommend_diet_plan(
        age, height, weight, gender, activity_level, fitness_goal,
        metrics['bmi'], metrics['bmr'], metrics['tdee'], metrics['recommended_calories']
    )
    exercise_plan = recommend_exercises(fitness_goal, activity_level, metrics['bmi_category'])

    profile = FitnessProfile.query.filter_by(user_id=user_id).first()
    if not profile:
        profile = FitnessProfile(user_id=user_id)
        db.session.add(profile)

    profile.age = age
    profile.height = height
    profile.weight = weight
    profile.gender = gender
    profile.activity_level = activity_level
    profile.fitness_goal = fitness_goal
    profile.bmi = metrics['bmi']
    profile.bmr = metrics['bmr']
    profile.tdee = metrics['tdee']
    profile.bmi_category = metrics['bmi_category']
    profile.recommended_calories = metrics['recommended_calories']
    profile.recommended_diet = diet_name
    db.session.commit()

    plan = DietPlan.query.filter_by(user_id=user_id, is_active=True).first()
    if plan:
        plan.is_active = False
    new_plan = DietPlan(
        user_id=user_id,
        plan_name=diet_name,
        description=diet_desc,
        daily_calories=metrics['recommended_calories'],
        is_active=True
    )
    db.session.add(new_plan)
    db.session.commit()

    return jsonify({
        'metrics': metrics,
        'diet_plan': {
            'name': diet_name,
            'description': diet_desc,
            'daily_calories': metrics['recommended_calories']
        },
        'exercise_suggestions': exercise_plan
    }), 200


@fitness_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_fitness_profile():
    user_id = int(get_jwt_identity())
    profile = FitnessProfile.query.filter_by(user_id=user_id).first()
    if not profile:
        return jsonify({'message': 'Profile not found'}), 404
    return jsonify(profile.to_dict()), 200


@fitness_bp.route('/recommendation', methods=['GET'])
@jwt_required()
def get_recommendation():
    user_id = int(get_jwt_identity())
    profile = FitnessProfile.query.filter_by(user_id=user_id).first()
    if not profile:
        return jsonify({'message': 'Profile not found'}), 404

    plan = DietPlan.query.filter_by(user_id=user_id, is_active=True).first()
    exercise_plan = recommend_exercises(profile.fitness_goal, profile.activity_level, profile.bmi_category)
    return jsonify({
        'profile': profile.to_dict(),
        'active_plan': _serialize_plan(plan),
        'exercise_suggestions': exercise_plan
    }), 200


@fitness_bp.route('/dashboard', methods=['GET'])
@jwt_required()
def get_dashboard():
    user_id = int(get_jwt_identity())
    user = User.query.get_or_404(user_id)
    profile = FitnessProfile.query.filter_by(user_id=user_id).first()
    meals = Meal.query.filter_by(user_id=user_id).order_by(Meal.date.desc(), Meal.created_at.desc()).all()
    exercises = Exercise.query.filter_by(user_id=user_id).order_by(Exercise.date.desc(), Exercise.created_at.desc()).all()
    plan = DietPlan.query.filter_by(user_id=user_id, is_active=True).first()
    latest_report = Report.query.filter_by(user_id=user_id).order_by(Report.created_at.desc()).first()

    progress = _build_progress_series(meals, exercises)
    today_stats = progress[-1] if progress else {'calories_in': 0, 'calories_out': 0, 'steps': 0, 'workout_minutes': 0}

    if latest_report:
        report_payload = {'report': latest_report.content, 'summary': latest_report.summary_data}
    else:
        report_text, summary_data = generate_fitness_summary(user, profile, meals, exercises)
        report_payload = {'report': report_text, 'summary': summary_data}

    coach_notes = [
        "Hit your calorie target within a sustainable range, not with extreme restriction.",
        "Use protein and steps as your daily non-negotiables.",
        "If energy is low, improve sleep and hydration before changing the whole plan.",
    ]

    return jsonify({
        'user': user.to_dict(),
        'profile': profile.to_dict() if profile else None,
        'active_plan': _serialize_plan(plan),
        'exercise_suggestions': recommend_exercises(
            profile.fitness_goal if profile else 'maintain',
            profile.activity_level if profile else 'moderate',
            profile.bmi_category if profile else 'Normal'
        ),
        'progress': progress,
        'today': today_stats,
        'recent_meals': [meal.to_dict() for meal in meals[:5]],
        'recent_exercises': [exercise.to_dict() for exercise in exercises[:5]],
        'report': report_payload,
        'coach_notes': coach_notes,
    }), 200


@fitness_bp.route('/report', methods=['GET'])
@jwt_required()
def get_report():
    user_id = int(get_jwt_identity())
    user = User.query.get_or_404(user_id)
    profile = FitnessProfile.query.filter_by(user_id=user_id).first()
    meals = Meal.query.filter_by(user_id=user_id).all()
    exercises = Exercise.query.filter_by(user_id=user_id).all()

    report_text, summary_data = generate_fitness_summary(user, profile, meals, exercises)

    report = Report(
        user_id=user_id,
        report_type='daily_summary',
        content=report_text,
        summary_data=summary_data
    )
    db.session.add(report)
    db.session.commit()

    return jsonify({
        'report': report_text,
        'summary': summary_data
    }), 200


@fitness_bp.route('/meal-analysis', methods=['POST'])
@jwt_required()
def analyze_meal():
    data = request.get_json() or {}
    meal_name = data.get('meal_name', 'Uploaded meal')
    notes = data.get('notes', '')

    lower_notes = f"{meal_name} {notes}".lower()
    if any(token in lower_notes for token in ['fried', 'burger', 'pizza', 'dessert']):
        verdict = 'Higher calorie meal'
        guidance = 'Balance this meal with lighter choices later and add a walk after eating.'
        estimated_calories = 780
    elif any(token in lower_notes for token in ['salad', 'grilled', 'rice', 'dal', 'chicken']):
        verdict = 'Balanced recovery meal'
        guidance = 'Strong choice for satiety and recovery. Add hydration and vegetables if they are missing.'
        estimated_calories = 520
    else:
        verdict = 'Moderate mixed meal'
        guidance = 'Looks workable. Center the plate on protein first, then portion carbs based on training demand.'
        estimated_calories = 610

    return jsonify({
        'meal_name': meal_name,
        'verdict': verdict,
        'guidance': guidance,
        'estimated_calories': estimated_calories,
        'macro_split': {
            'protein': '30%',
            'carbs': '40%',
            'fats': '30%'
        }
    }), 200


@fitness_bp.route('/chat', methods=['POST'])
@jwt_required()
def chat():
    user_id = int(get_jwt_identity())
    profile = FitnessProfile.query.filter_by(user_id=user_id).first()
    data = request.get_json() or {}
    message = data.get('message', '')

    return jsonify({
        'message': message,
        'reply': _generate_chat_reply(profile, message)
    }), 200
