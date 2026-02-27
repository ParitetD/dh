// ========== РЕГИСТРАЦИЯ ==========
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        
        try {
            const response = await fetch('/register', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (response.ok) {
                alert(data.message);
                window.location.href = '/login';
            } else {
                alert('Ошибка: ' + data.error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Произошла ошибка при регистрации');
        }
    });
}

// ========== ВХОД ==========
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        
        try {
            const response = await fetch('/login', {
                method: 'POST',
                body: formData
            });
            
            if (response.ok) {
                window.location.href = '/dashboard';
            } else {
                const data = await response.json();
                alert('Ошибка: ' + data.error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Произошла ошибка при входе');
        }
    });
}

// ========== СОЗДАНИЕ ПОСТА ==========
const postForm = document.getElementById('postForm');
if (postForm) {
    postForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const title = document.getElementById('postTitle').value;
        const content = document.getElementById('postContent').value;
        
        try {
            const response = await fetch('/api/post', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title, content })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                alert('Пост опубликован!');
                location.reload();
            } else {
                alert('Ошибка: ' + data.error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Произошла ошибка при создании поста');
        }
    });
}

// ========== ЛАЙК ПОСТА ==========
document.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
        e.preventDefault();
        const postId = btn.dataset.postId;
        
        try {
            const response = await fetch(`/api/post/${postId}/like`, {
                method: 'POST'
            });
            
            const data = await response.json();
            
            if (response.ok) {
                const likeCount = btn.querySelector('.like-count');
                likeCount.textContent = data.likes;
            }
        } catch (error) {
            console.error('Error:', error);
        }
    });
});

// ========== КОММЕНТАРИИ ==========
document.querySelectorAll('.comment-form').forEach(form => {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const postId = form.dataset.postId;
        const input = form.querySelector('.comment-input');
        const content = input.value;
        
        if (!content.trim()) return;
        
        try {
            const response = await fetch('/api/comment', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ content, post_id: postId })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                location.reload();
            } else {
                alert('Ошибка: ' + data.error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Произошла ошибка при добавлении комментария');
        }
    });
});

// ========== ФИЛЬТР РАСПИСАНИЯ ==========
const groupSelect = document.getElementById('groupSelect');
if (groupSelect) {
    groupSelect.addEventListener('change', (e) => {
        const group = e.target.value;
        if (group) {
            window.location.href = `/schedule?group=${encodeURIComponent(group)}`;
        }
    });
}

// ========== СОЗДАНИЕ НОВОСТИ ==========
const newsForm = document.getElementById('newsForm');
if (newsForm) {
    newsForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const title = document.getElementById('newsTitle').value;
        const content = document.getElementById('newsContent').value;
        
        try {
            const response = await fetch('/api/news', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title, content })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                alert('Новость опубликована!');
                location.reload();
            } else {
                alert('Ошибка: ' + data.error);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Произошла ошибка при создании новости');
        }
    });
}