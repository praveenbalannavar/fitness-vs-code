from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import Config
from models import db, User
from routes import auth_bp, user_bp, fitness_bp, admin_bp
from werkzeug.security import generate_password_hash

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Initialize extensions
    db.init_app(app)
    JWTManager(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Register blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(user_bp)
    app.register_blueprint(fitness_bp)
    app.register_blueprint(admin_bp)

    @app.route('/')
    def index():
        return {'message': 'FitAI Backend API is running'}

    return app


def init_db():
    app = create_app()
    with app.app_context():
        db.create_all()
        # Create default admin if not exists
        admin = User.query.filter_by(username='admin').first()
        if not admin:
            admin_user = User(
                username='admin',
                email='admin@fitai.com',
                password_hash=generate_password_hash('admin123'),
                role='admin'
            )
            db.session.add(admin_user)
            db.session.commit()
            print('Default admin created: admin / admin123')
        print('Database initialized.')


if __name__ == '__main__':
    import sys
    if len(sys.argv) > 1 and sys.argv[1] == 'initdb':
        init_db()
    else:
        app = create_app()
        with app.app_context():
            db.create_all()
            # Ensure admin exists
            admin = User.query.filter_by(username='admin').first()
            if not admin:
                admin_user = User(
                    username='admin',
                    email='admin@fitai.com',
                    password_hash=generate_password_hash('admin123'),
                    role='admin'
                )
                db.session.add(admin_user)
                db.session.commit()
        app.run(debug=True, host='0.0.0.0', port=5000)

