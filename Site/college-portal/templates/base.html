from flask import Flask, render_template, request, jsonify, session, redirect, url_for
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime
import os

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-change-this'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///college.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# ========== МОДЕЛИ БАЗЫ ДАННЫХ ==========

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    group = db.Column(db.String(50))  # Группа студента (например, "101-A")
    role = db.Column(db.String(20), default='student')  # student, teacher, admin
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    posts = db.relationship('Post', backref='author', lazy=True, cascade='all, delete-orphan')
    comments = db.relationship('Comment', backref='author', lazy=True, cascade='all, delete-orphan')

class Schedule(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    group = db.Column(db.String(50), nullable=False)
    subject = db.Column(db.String(120), nullable=False)
    teacher = db.Column(db.String(120))
    day = db.Column(db.String(20), nullable=False)  # Понедельник, Вторник...
    time_start = db.Column(db.String(10), nullable=False)  # HH:MM
    time_end = db.Column(db.String(10), nullable=False)    # HH:MM
    classroom = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class Post(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text, nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    likes = db.Column(db.Integer, default=0)
    
    comments = db.relationship('Comment', backref='post', lazy=True, cascade='all, delete-orphan')

class Comment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.Text, nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    post_id = db.Column(db.Integer, db.ForeignKey('post.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    likes = db.Column(db.Integer, default=0)

class News(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text, nullable=False)
    author_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    author = db.relationship('User', backref='news')

# ========== МАРШРУТЫ (ROUTES) ==========

@app.route('/')
def index():
    news = News.query.order_by(News.created_at.desc()).limit(3).all()
    return render_template('index.html', news=news)

# ===== РЕГИСТРАЦИЯ И ВХОД =====

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        username = request.form.get('username')
        email = request.form.get('email')
        password = request.form.get('password')
        confirm_password = request.form.get('confirm_password')
        group = request.form.get('group', '')
        
        # Проверки
        if not username or not email or not password:
            return jsonify({'error': 'Все поля обязательны'}), 400
        
        if password != confirm_password:
            return jsonify({'error': 'Пароли не совпадают'}), 400
        
        if User.query.filter_by(email=email).first():
            return jsonify({'error': 'Email уже зарегистрирован'}), 400
        
        if User.query.filter_by(username=username).first():
            return jsonify({'error': 'Пользователь уже существует'}), 400
        
        # Создание пользователя
        user = User(
            username=username,
            email=email,
            password=generate_password_hash(password),
            group=group,
            role='student'
        )
        db.session.add(user)
        db.session.commit()
        
        return jsonify({'success': True, 'message': 'Регистрация успешна! Войдите в систему.'}), 201
    
    return render_template('register.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')
        
        user = User.query.filter_by(email=email).first()
        
        if user and check_password_hash(user.password, password):
            session['user_id'] = user.id
            session['username'] = user.username
            session['role'] = user.role
            return redirect(url_for('dashboard'))
        else:
            return jsonify({'error': 'Неверный email или пароль'}), 401
    
    return render_template('login.html')

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('index'))

# ===== ЛИЧНЫЙ КАБИНЕТ =====

@app.route('/dashboard')
def dashboard():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    
    user = User.query.get(session['user_id'])
    return render_template('profile.html', user=user)

# ===== РАСПИСАНИЕ =====

@app.route('/schedule')
def schedule():
    group = request.args.get('group')
    
    if not group:
        if 'user_id' in session:
            user = User.query.get(session['user_id'])
            group = user.group
    
    schedules = Schedule.query.filter_by(group=group).order_by(
        Schedule.day, Schedule.time_start
    ).all() if group else []
    
    groups = db.session.query(Schedule.group).distinct().all()
    groups = [g[0] for g in groups]
    
    return render_template('schedule.html', schedules=schedules, groups=groups, selected_group=group)

# ===== ФОРУМ =====

@app.route('/forum')
def forum():
    page = request.args.get('page', 1, type=int)
    posts = Post.query.order_by(Post.created_at.desc()).paginate(page=page, per_page=10)
    return render_template('forum.html', posts=posts)

@app.route('/api/post', methods=['POST'])
def create_post():
    if 'user_id' not in session:
        return jsonify({'error': 'Требуется авторизация'}), 401
    
    data = request.get_json()
    post = Post(
        title=data.get('title'),
        content=data.get('content'),
        user_id=session['user_id']
    )
    db.session.add(post)
    db.session.commit()
    
    return jsonify({'success': True, 'post_id': post.id}), 201

@app.route('/api/post/<int:post_id>/like', methods=['POST'])
def like_post(post_id):
    post = Post.query.get(post_id)
    if post:
        post.likes += 1
        db.session.commit()
        return jsonify({'likes': post.likes})
    return jsonify({'error': 'Пост не найден'}), 404

@app.route('/api/comment', methods=['POST'])
def create_comment():
    if 'user_id' not in session:
        return jsonify({'error': 'Требуется авторизация'}), 401
    
    data = request.get_json()
    comment = Comment(
        content=data.get('content'),
        user_id=session['user_id'],
        post_id=data.get('post_id')
    )
    db.session.add(comment)
    db.session.commit()
    
    return jsonify({'success': True, 'comment_id': comment.id}), 201

# ===== НОВОСТИ =====

@app.route('/news')
def news():
    page = request.args.get('page', 1, type=int)
    news_items = News.query.order_by(News.created_at.desc()).paginate(page=page, per_page=5)
    return render_template('news.html', news=news_items)

@app.route('/api/news', methods=['POST'])
def create_news():
    if 'user_id' not in session or session.get('role') != 'admin':
        return jsonify({'error': 'Доступ запрещен'}), 403
    
    data = request.get_json()
    news_item = News(
        title=data.get('title'),
        content=data.get('content'),
        author_id=session['user_id']
    )
    db.session.add(news_item)
    db.session.commit()
    
    return jsonify({'success': True, 'news_id': news_item.id}), 201

# ===== ОБРАБОТКА ОШИБОК =====

@app.errorhandler(404)
def not_found(e):
    return render_template('404.html'), 404

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)