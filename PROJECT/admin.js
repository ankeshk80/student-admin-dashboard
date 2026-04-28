document.addEventListener('DOMContentLoaded', () => {
    // Sidebar View Routing
    const sidebarMenuItems = document.querySelectorAll('#sidebarMenu li');
    const viewSections = document.querySelectorAll('.view-section');

    sidebarMenuItems.forEach(item => {
        item.addEventListener('click', () => {
            sidebarMenuItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            const targetId = item.getAttribute('data-target');
            viewSections.forEach(section => {
                if (section.id === targetId) {
                    section.classList.add('active');
                } else {
                    section.classList.remove('active');
                }
            });
        });
    });

    // --- User Management Feature ---
    const usersTableBody = document.getElementById('usersTableBody');
    const userSearch = document.getElementById('userSearch');
    
    // Mock Users Data
    let systemUsers = JSON.parse(localStorage.getItem('adminUsers')) || [
        { id: 1, name: 'Alice Smith', role: 'Student', email: 'alice@student.edu', status: 'Active' },
        { id: 2, name: 'Bob Johnson', role: 'Admin', email: 'bob@admin.edu', status: 'Active' },
        { id: 3, name: 'Charlie Davis', role: 'Student', email: 'charlie@student.edu', status: 'Inactive' }
    ];

    function renderUsers(filterText = '') {
        if (!usersTableBody) return;
        usersTableBody.innerHTML = '';
        
        const filtered = systemUsers.filter(u => u.name.toLowerCase().includes(filterText.toLowerCase()));
        
        filtered.forEach(user => {
            const tr = document.createElement('tr');
            const badgeClass = user.status === 'Active' ? 'badge-active' : 'badge-inactive';
            
            tr.innerHTML = `
                <td style="font-weight: 500;">${user.name}</td>
                <td>${user.role}</td>
                <td style="color:var(--text-muted);">${user.email}</td>
                <td><span class="badge ${badgeClass}">${user.status}</span></td>
                <td>
                    <button class="btn btn-outline" style="padding: 4px 10px; font-size:0.8rem;" onclick="alert('Edit action for ${user.name}')">Edit</button>
                    ${user.role !== 'Admin' ? `<button class="btn btn-danger" style="padding: 4px 10px; font-size:0.8rem; margin-left: 5px;" onclick="alert('Block action for ${user.name}')">Block</button>` : ''}
                </td>
            `;
            usersTableBody.appendChild(tr);
        });
        
        if(filtered.length === 0) {
            usersTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 20px; color:var(--text-muted)">No users found matching "${filterText}".</td></tr>`;
        }
    }

    if (userSearch) {
        userSearch.addEventListener('input', (e) => {
            renderUsers(e.target.value);
        });
    }

    // Modal Logic
    const openAddUserBtn = document.getElementById('openAddUserBtn');
    const userModal = document.getElementById('userModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const addUserForm = document.getElementById('addUserForm');

    if (openAddUserBtn && userModal) {
        openAddUserBtn.addEventListener('click', () => {
            userModal.classList.add('active');
            document.getElementById('newUserName').focus();
        });
        
        closeModalBtn.addEventListener('click', () => {
            userModal.classList.remove('active');
        });
        
        // Close if clicking outside the modal content
        userModal.addEventListener('click', (e) => {
            if(e.target === userModal) {
                userModal.classList.remove('active');
            }
        });
    }

    if (addUserForm) {
        addUserForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('newUserName').value;
            const email = document.getElementById('newUserEmail').value;
            const role = document.getElementById('newUserRole').value;
            
            const newUser = {
                id: Date.now(),
                name, email, role, status: 'Active'
            };
            
            systemUsers.unshift(newUser);
            localStorage.setItem('adminUsers', JSON.stringify(systemUsers));
            
            // Clean up and close
            addUserForm.reset();
            userModal.classList.remove('active');
            
            // Re-render and navigate to users page just in case we were on overview
            renderUsers();
            sidebarMenuItems[1].click(); 
        });
    }

    // Initial render
    renderUsers();
});