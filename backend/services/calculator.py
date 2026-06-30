def calculate_bmi(weight_kg, height_cm):
    """Calculate Body Mass Index."""
    height_m = height_cm / 100
    bmi = weight_kg / (height_m ** 2)
    return round(bmi, 2)


def get_bmi_category(bmi):
    """Classify BMI into categories."""
    if bmi < 18.5:
        return 'Underweight'
    elif 18.5 <= bmi < 25:
        return 'Normal'
    elif 25 <= bmi < 30:
        return 'Overweight'
    else:
        return 'Obese'


def calculate_bmr(weight_kg, height_cm, age, gender):
    """
    Calculate Basal Metabolic Rate using Mifflin-St Jeor Equation.
    BMR = 10W + 6.25H - 5A + 5 (male)
    BMR = 10W + 6.25H - 5A - 161 (female)
    """
    if gender.lower() == 'male':
        bmr = (10 * weight_kg) + (6.25 * height_cm) - (5 * age) + 5
    else:
        bmr = (10 * weight_kg) + (6.25 * height_cm) - (5 * age) - 161
    return round(bmr, 2)


def calculate_tdee(bmr, activity_level):
    """
    Calculate Total Daily Energy Expenditure.
    """
    multipliers = {
        'sedentary': 1.2,
        'light': 1.375,
        'moderate': 1.55,
        'active': 1.725,
        'very_active': 1.9
    }
    multiplier = multipliers.get(activity_level.lower(), 1.2)
    return round(bmr * multiplier, 2)


def adjust_calories_for_goal(tdee, goal):
    """
    Adjust recommended calories based on fitness goal.
    """
    adjustments = {
        'lose_weight': -500,
        'maintain': 0,
        'gain_muscle': 300
    }
    adjustment = adjustments.get(goal.lower(), 0)
    return round(tdee + adjustment, 2)

