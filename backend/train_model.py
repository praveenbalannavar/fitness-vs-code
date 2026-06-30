import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# Generate synthetic training data
np.random.seed(42)
n_samples = 1000

ages = np.random.randint(18, 70, n_samples)
heights = np.random.randint(150, 200, n_samples)
weights = np.random.randint(45, 120, n_samples)
activity_levels = np.random.choice(['sedentary', 'light', 'moderate', 'active', 'very_active'], n_samples)
goals = np.random.choice(['lose_weight', 'maintain', 'gain_muscle'], n_samples)

# Calculate BMI and BMR
bmi = weights / ((heights / 100) ** 2)
bmr = 10 * weights + 6.25 * heights - 5 * ages + np.where(np.random.randint(0, 2, n_samples) == 1, 5, -161)

activity_map = {'sedentary': 1, 'light': 2, 'moderate': 3, 'active': 4, 'very_active': 5}
goal_map = {'lose_weight': 1, 'maintain': 2, 'gain_muscle': 3}

activity_num = [activity_map[a] for a in activity_levels]
goal_num = [goal_map[g] for g in goals]

# Define target: BMI category
def bmi_category(b):
    if b < 18.5:
        return 'Underweight'
    elif b < 25:
        return 'Normal'
    elif b < 30:
        return 'Overweight'
    else:
        return 'Obese'

categories = [bmi_category(b) for b in bmi]

# Build DataFrame
df = pd.DataFrame({
    'age': ages,
    'height': heights,
    'weight': weights,
    'activity_level': activity_num,
    'goal': goal_num,
    'bmi': bmi,
    'bmr': bmr,
    'category': categories
})

X = df[['age', 'height', 'weight', 'activity_level', 'goal', 'bmi', 'bmr']]
y = df['category']

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

accuracy = model.score(X_test, y_test)
print(f"Model accuracy: {accuracy:.4f}")

# Save model
model_path = os.path.join(os.path.dirname(__file__), 'model.pkl')
joblib.dump(model, model_path)
print(f"Model saved to {model_path}")

