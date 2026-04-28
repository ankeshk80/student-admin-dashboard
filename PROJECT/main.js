document.addEventListener('DOMContentLoaded', () => {
    // Shared Logic For Dashboards
    const logoutBtn = document.getElementById('logoutBtn');
    
    // Handle secure route protection
    const path = window.location.pathname;
    const isDashboardPage = path.includes('student.html') || path.includes('admin.html');
    
    if (isDashboardPage && localStorage.getItem('userStatus') !== 'loggedIn') {
        // Redirect unauthorized users to login
        window.location.href = 'index.html';
    }
    
    // Logout capability across all dashboards
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.clear();
            
            // Animate body transition on exit
            document.body.style.transition = 'opacity 0.4s ease-out';
            document.body.style.opacity = '0';
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 400);
        });
    }
});