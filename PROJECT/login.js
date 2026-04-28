document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    
    // Clear any existing session on the login page
    localStorage.removeItem('userStatus');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const role = document.getElementById('role').value;
            
            // Store session data (Mock Authentication)
            localStorage.setItem('userStatus', 'loggedIn');
            localStorage.setItem('username', username);
            localStorage.setItem('role', role);
            
            // UI Feedback during login
            const btn = loginForm.querySelector('.btn-primary');
            btn.innerHTML = 'Authenticating...';
            btn.disabled = true;
            btn.style.opacity = '0.8';
            
            // Simulate network delay then route to respective dashboard
            setTimeout(() => {
                if (role === 'admin') {
                    window.location.href = 'admin.html';
                } else {
                    window.location.href = 'student.html';
                }
            }, 600);
        });
    }
});