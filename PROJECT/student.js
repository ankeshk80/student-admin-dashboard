document.addEventListener('DOMContentLoaded', () => {
    // Top Bar Greeting
    const studentNameSpan = document.getElementById('studentName');
    const storedName = localStorage.getItem('username') || 'Student';
    if (studentNameSpan) {
        studentNameSpan.textContent = storedName.charAt(0).toUpperCase() + storedName.slice(1);
    }

    // Sidebar View Routing
    const sidebarMenuItems = document.querySelectorAll('#sidebarMenu li');
    const viewSections = document.querySelectorAll('.view-section');

    sidebarMenuItems.forEach(item => {
        item.addEventListener('click', () => {
            // Update active sidebar item
            sidebarMenuItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Show target view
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

    // --- Productivity Todo List Feature ---
    const todoForm = document.getElementById('todoForm');
    const todoInput = document.getElementById('todoInput');
    const todoTopic = document.getElementById('todoTopic');
    const todoList = document.getElementById('todoList');
    const taskCountBadge = document.getElementById('taskCount');

    // Load from local storage
    let tasks = JSON.parse(localStorage.getItem('studentTasks')) || [
        { id: 1, text: 'Read Chapter 4 of Intro to CS', topic: 'CS 101', completed: false },
        { id: 2, text: 'Submit Math Assignment', topic: 'MATH 302', completed: true }
    ];

    function renderTasks() {
        if (!todoList) return;
        todoList.innerHTML = '';
        let activeCount = 0;

        tasks.forEach(task => {
            if (!task.completed) activeCount++;
            
            const li = document.createElement('li');
            li.className = `todo-item ${task.completed ? 'completed' : ''}`;
            const topicHtml = task.topic ? `<small style="color:var(--primary); font-size:0.75rem; font-weight:600; margin-top:2px;">[${task.topic.toUpperCase()}]</small>` : '';
            li.innerHTML = `
                <div style="display:flex; align-items:center; flex:1;">
                    <input type="checkbox" class="todo-checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
                    <div style="display:flex; flex-direction:column;">
                        <span class="todo-text">${task.text}</span>
                        ${topicHtml}
                    </div>
                </div>
                <button class="todo-delete" data-id="${task.id}">&times;</button>
            `;
            todoList.appendChild(li);
        });

        if (taskCountBadge) taskCountBadge.textContent = `${activeCount} Active Tasks`;

        // Add listeners to checkboxes and delete buttons
        document.querySelectorAll('.todo-checkbox').forEach(box => {
            box.addEventListener('change', (e) => {
                const taskId = parseInt(e.target.getAttribute('data-id'));
                const task = tasks.find(t => t.id === taskId);
                if (task) task.completed = e.target.checked;
                saveAndRender();
            });
        });

        document.querySelectorAll('.todo-delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const taskId = parseInt(e.target.getAttribute('data-id'));
                tasks = tasks.filter(t => t.id !== taskId);
                saveAndRender();
            });
        });
    }

    function saveAndRender() {
        localStorage.setItem('studentTasks', JSON.stringify(tasks));
        renderTasks();
    }

    if (todoForm) {
        todoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = todoInput.value.trim();
            const topic = todoTopic ? todoTopic.value.trim() : '';
            if (text) {
                tasks.push({ id: Date.now(), text, topic, completed: false });
                todoInput.value = '';
                if(todoTopic) todoTopic.value = '';
                saveAndRender();
            }
        });
    }

    // Quick Add Button
    const quickAddBtn = document.getElementById('quickAddBtn');
    if (quickAddBtn) {
        quickAddBtn.addEventListener('click', () => {
             // Go to productivity view automatically and focus input
             sidebarMenuItems[1].click();
             todoInput.focus();
        });
    }

    // Initial render
    renderTasks();

    // --- Academic Records Feature ---
    const semesterSelect = document.getElementById('semesterSelect');
    const semesterTitle = document.getElementById('semesterTitle');
    const semesterGPA = document.getElementById('semesterGPA');
    const gradesTableBody = document.getElementById('gradesTableBody');

    const academicRecords = [
        {
            id: 'spring2026',
            title: 'Spring 2026 (Current)',
            gpa: '3.8',
            courses: [
                { code: 'CS 101', name: 'Intro to Computer Science', credits: 3, grade: 'A' },
                { code: 'MATH 302', name: 'Advanced Mathematics', credits: 4, grade: 'B+' },
                { code: 'HIST 201', name: 'Modern World History', credits: 3, grade: 'A-' },
                { code: 'ENG 201', name: 'Technical Writing', credits: 3, grade: 'A' },
                { code: 'BIO 101', name: 'General Biology', credits: 4, grade: 'B' }
            ]
        },
        {
            id: 'fall2025',
            title: 'Fall 2025',
            gpa: '3.6',
            courses: [
                { code: 'ENG 101', name: 'Freshman Composition', credits: 3, grade: 'A' },
                { code: 'PHYS 101', name: 'Introductory Physics', credits: 4, grade: 'B' },
                { code: 'CS 100', name: 'Computing Fundamentals', credits: 3, grade: 'B+' },
                { code: 'MATH 101', name: 'Calculus I', credits: 4, grade: 'A-' },
                { code: 'CHEM 101', name: 'General Chemistry', credits: 4, grade: 'B' }
            ]
        },
        {
            id: 'spring2025',
            title: 'Spring 2025',
            gpa: '3.9',
            courses: [
                { code: 'ECON 101', name: 'Microeconomics', credits: 3, grade: 'A' },
                { code: 'STAT 200', name: 'Applied Statistics', credits: 4, grade: 'A' },
                { code: 'ENG 102', name: 'Literature and Comp', credits: 3, grade: 'A-' },
                { code: 'COMP 201', name: 'Data Structures', credits: 4, grade: 'A' },
                { code: 'ART 100', name: 'Art History', credits: 3, grade: 'B+' }
            ]
        },
        {
            id: 'fall2024',
            title: 'Fall 2024',
            gpa: '3.7',
            courses: [
                { code: 'PSY 101', name: 'Intro to Psychology', credits: 3, grade: 'A-' },
                { code: 'SOC 101', name: 'Intro to Sociology', credits: 3, grade: 'B+' },
                { code: 'COMP 101', name: 'Programming Concepts', credits: 4, grade: 'A' },
                { code: 'MATH 100', name: 'Pre-Calculus', credits: 3, grade: 'A' },
                { code: 'PHIL 101', name: 'Logic and Reason', credits: 3, grade: 'A-' }
            ]
        }
    ];

    function renderGrades(semesterId) {
        if (!gradesTableBody) return;
        const record = academicRecords.find(r => r.id === semesterId) || academicRecords[0];
        
        semesterTitle.textContent = record.title;
        semesterGPA.textContent = `GPA: ${record.gpa}`;
        
        gradesTableBody.innerHTML = '';
        record.courses.forEach(course => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td style="font-weight: 500; color:var(--primary);">${course.code}</td>
                <td>${course.name}</td>
                <td style="color:var(--text-muted);">${course.credits}</td>
                <td style="font-weight: bold;">${course.grade}</td>
            `;
            gradesTableBody.appendChild(tr);
        });
    }

    if (semesterSelect) {
        // Populate select box
        academicRecords.forEach(record => {
            const option = document.createElement('option');
            option.value = record.id;
            option.textContent = record.title;
            semesterSelect.appendChild(option);
        });

        // Handle Change
        semesterSelect.addEventListener('change', (e) => {
            renderGrades(e.target.value);
        });

        // Init
        renderGrades(academicRecords[0].id);
    }

    // --- Syllabus Modal Logic ---
    const syllabusModal = document.getElementById('syllabusModal');
    const closeSyllabusBtn = document.getElementById('closeSyllabusBtn');
    const syllabusTitle = document.getElementById('syllabusTitle');
    const syllabusContent = document.getElementById('syllabusContent');

    const courseSyllabi = {
        'CS101': {
            title: 'CS 101: Intro to Computer Science',
            content: `
                <div style="margin-bottom:15px; padding-bottom:15px; border-bottom:1px solid var(--glass-border);">
                    <strong style="color:white;">Instructor:</strong> Dr. Alan Turing<br>
                    <strong style="color:white;">Office Hours:</strong> Mon & Wed 2:00 PM - 4:00 PM
                </div>
                <strong style="color:white; display:block; margin-bottom:5px;">Course Objectives:</strong>
                <ul style="margin-left: 20px; margin-bottom: 15px;">
                    <li>Understand fundamental programming concepts using Python.</li>
                    <li>Master basic logical data structures and algorithms.</li>
                    <li>Develop problem-solving skills using code.</li>
                </ul>
                <strong style="color:white; display:block; margin-bottom:5px;">Grading System:</strong>
                <p>40% Assignments, 20% Midterm Exam, 40% Final Project.</p>`
        },
        'MATH302': {
            title: 'MATH 302: Advanced Mathematics',
            content: `
                <div style="margin-bottom:15px; padding-bottom:15px; border-bottom:1px solid var(--glass-border);">
                    <strong style="color:white;">Instructor:</strong> Dr. Katherine Johnson<br>
                    <strong style="color:white;">Office Hours:</strong> Tue & Thu 10:00 AM - 12:00 PM
                </div>
                <strong style="color:white; display:block; margin-bottom:5px;">Course Objectives:</strong>
                <ul style="margin-left: 20px; margin-bottom: 15px;">
                    <li>Achieve a deep dive into multi-variable calculus.</li>
                    <li>Applying abstract mathematical theory to real world physics.</li>
                </ul>
                <strong style="color:white; display:block; margin-bottom:5px;">Grading System:</strong>
                <p>30% Quizzes, 30% Midterm, 40% Final Exam.</p>`
        },
        'HIST201': {
            title: 'HIST 201: Modern World History',
            content: `
                <div style="margin-bottom:15px; padding-bottom:15px; border-bottom:1px solid var(--glass-border);">
                    <strong style="color:white;">Instructor:</strong> Prof. Howard Zinn<br>
                    <strong style="color:white;">Office Hours:</strong> Friday 1:00 PM - 3:00 PM
                </div>
                <strong style="color:white; display:block; margin-bottom:5px;">Course Objectives:</strong>
                <ul style="margin-left: 20px; margin-bottom: 15px;">
                    <li>Analyze global historical movements from the 1800s to the present.</li>
                    <li>Write critical essays on modern socioeconomic impacts.</li>
                </ul>
                <strong style="color:white; display:block; margin-bottom:5px;">Grading System:</strong>
                <p>50% Essays, 20% Class Participation, 30% Final Exam.</p>`
        }
    };

    document.querySelectorAll('.syllabus-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const courseKey = e.target.getAttribute('data-course');
            const data = courseSyllabi[courseKey];
            
            if (data && syllabusModal) {
                syllabusTitle.textContent = data.title;
                syllabusContent.innerHTML = data.content;
                syllabusModal.classList.add('active');
            }
        });
    });

    if (syllabusModal && closeSyllabusBtn) {
        closeSyllabusBtn.addEventListener('click', () => syllabusModal.classList.remove('active'));
        syllabusModal.addEventListener('click', (e) => {
            if (e.target === syllabusModal) syllabusModal.classList.remove('active');
        });
    }
});