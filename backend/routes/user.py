from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, User, Meal, Exercise

user_bp = Blueprint('user', __name__, url_prefix='/api/user')

@user_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    user_id = int(get_jwt_identity())
    user = User.query.get_or_404(user_id)
    return jsonify({'user': user.to_dict()}), 200

@user_bp.route('/meals', methods=['GET'])
@jwt_required()
def get_meals():
    user_id = int(get_jwt_identity())
    meals = Meal.query.filter_by(user_id=user_id).order_by(Meal.date.desc()).all()
    return jsonify([m.to_dict() for m in meals]), 200

@user_bp.route('/meals', methods=['POST'])
@jwt_required()
def add_meal():
    user_id = int(get_jwt_identity())
    data = request.get_json()
    meal = Meal(
        user_id=user_id,
        name=data.get('name'),
        calories=data.get('calories'),
        protein=data.get('protein', 0),
        carbs=data.get('carbs', 0),
        fats=data.get('fats', 0),
        meal_type=data.get('meal_type', 'snack')
    )
    db.session.add(meal)
    db.session.commit()
    return jsonify(meal.to_dict()), 201

@user_bp.route('/exercises', methods=['GET'])
@jwt_required()
def get_exercises():
    user_id = int(get_jwt_identity())
    exercises = Exercise.query.filter_by(user_id=user_id).order_by(Exercise.date.desc()).all()
    return jsonify([e.to_dict() for e in exercises]), 200

@user_bp.route('/exercises', methods=['POST'])
@jwt_required()
def add_exercise():
    user_id = int(get_jwt_identity())
    data = request.get_json()
    exercise = Exercise(
        user_id=user_id,
        name=data.get('name'),
        duration=data.get('duration'),
        calories_burned=data.get('calories_burned'),
        steps=data.get('steps', 0),
        intensity=data.get('intensity', 'moderate')
    )
    db.session.add(exercise)
    db.session.commit()
    return jsonify(exercise.to_dict()), 201

