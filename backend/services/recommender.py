import os
import joblib
import numpy as np
from .calculator import calculate_bmi, calculate_bmr, calculate_tdee, get_bmi_category, adjust_calories_for_goal

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'model.pkl')

# Load model if available
model = None
try:
    if os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
except Exception:
    model = None


def activity_to_numeric(activity_level):
    mapping = {
        'sedentary': 1,
        'light': 2,
        'moderate': 3,
        'active': 4,
        'very_active': 5
    }
    return mapping.get(activity_level.lower(), 3)


def goal_to_numeric(goal):
    mapping = {
        'lose_weight': 1,
        'maintain': 2,
        'gain_muscle': 3
    }
    return mapping.get(goal.lower(), 2)


def predict_health_metrics(age, height, weight, gender, activity_level, fitness_goal):
    """
    Stage 1: Predict objective health metrics using ML or formula-based fallback.
    Returns dict with bmi, bmr, tdee, bmi_category, recommended_calories.
    """
    bmi = calculate_bmi(weight, height)
    bmr = calculate_bmr(weight, height, age, gender)
    tdee = calculate_tdee(bmr, activity_level)
    recommended_calories = adjust_calories_for_goal(tdee, fitness_goal)
    bmi_category = get_bmi_category(bmi)

    # If ML model is available, we could override or blend predictions
    if model is not None:
        try:
            features = np.array([[age, height, weight, activity_to_numeric(activity_level), goal_to_numeric(fitness_goal), bmi, bmr]])
            pred_category = model.predict(features)[0]
            # Use ML prediction as supplementary info if needed
            # For now, we keep formula-based as primary for reliability
        except Exception:
            pass

    return {
        'bmi': bmi,
        'bmr': bmr,
        'tdee': tdee,
        'bmi_category': bmi_category,
        'recommended_calories': recommended_calories
    }


def recommend_diet_plan(age, height, weight, gender, activity_level, fitness_goal, bmi, bmr, tdee, recommended_calories):
    """
    Stage 2: Hybrid AI - Rule-based diet recommendation based on ML-predicted metrics.
    """
    bmi_category = get_bmi_category(bmi)

    # Rules for diet selection
    if fitness_goal == 'lose_weight':
        if bmi_category in ['Overweight', 'Obese']:
            if recommended_calories < 1500:
                return 'OMAD', 'One Meal A Day - extreme calorie restriction for rapid weight loss.'
            elif recommended_calories < 2000:
                return 'Intermittent Fasting', '16:8 fasting schedule to promote fat burning.'
            else:
                return 'DASH Diet', 'Balanced approach to reduce calories while maintaining nutrition.'
        else:
            return 'Balanced Diet', 'Moderate calorie reduction with balanced macros.'

    elif fitness_goal == 'gain_muscle':
        if recommended_calories > 2800:
            return 'Balanced Diet', 'High protein, high calorie diet to support muscle growth.'
        else:
            return 'Balanced Diet', 'Lean bulking with moderate calorie surplus.'

    elif fitness_goal == 'maintain':
        if bmi_category == 'Normal':
            return 'Balanced Diet', 'Well-rounded nutrition to maintain current health.'
        elif bmi_category == 'Underweight':
            return 'Balanced Diet', 'Nutrient-dense foods to reach healthy weight.'
        else:
            return 'DASH Diet', 'Heart-healthy diet to gradually normalize BMI.'

    # Default fallback
    return 'Balanced Diet', 'General balanced nutrition plan suitable for most individuals.'


def recommend_exercises(fitness_goal, activity_level, bmi_category):
    goal = (fitness_goal or '').lower()
    activity = (activity_level or '').lower()

    plan_library = {
        'lose_weight': [
            {'name': 'Incline Treadmill Intervals', 'duration': 28, 'focus': 'Fat burn', 'intensity': 'high'},
            {'name': 'Kettlebell Circuit', 'duration': 24, 'focus': 'Full-body conditioning', 'intensity': 'moderate'},
            {'name': 'Post-Workout Walk', 'duration': 20, 'focus': 'Recovery and steps', 'intensity': 'low'},
        ],
        'gain_muscle': [
            {'name': 'Upper Body Strength Split', 'duration': 50, 'focus': 'Hypertrophy', 'intensity': 'high'},
            {'name': 'Lower Body Compound Session', 'duration': 55, 'focus': 'Strength and size', 'intensity': 'high'},
            {'name': 'Mobility Finisher', 'duration': 12, 'focus': 'Recovery quality', 'intensity': 'low'},
        ],
        'maintain': [
            {'name': 'Balanced Push-Pull Session', 'duration': 40, 'focus': 'General fitness', 'intensity': 'moderate'},
            {'name': 'Zone 2 Cardio Ride', 'duration': 35, 'focus': 'Endurance', 'intensity': 'moderate'},
            {'name': 'Core and Mobility Flow', 'duration': 18, 'focus': 'Stability', 'intensity': 'low'},
        ],
    }

    recommendations = plan_library.get(goal, plan_library['maintain'])

    if bmi_category in ['Overweight', 'Obese']:
        recommendations = recommendations + [
            {'name': 'Low-Impact Bike Session', 'duration': 25, 'focus': 'Joint-friendly cardio', 'intensity': 'low'}
        ]

    if activity in ['sedentary', 'light']:
        recommendations = [
            {**item, 'coach_note': 'Start with steady pacing and prioritize consistency.'}
            for item in recommendations
        ]
    else:
        recommendations = [
            {**item, 'coach_note': 'Push intensity with clean form and track progression.'}
            for item in recommendations
        ]

    return recommendations[:4]

