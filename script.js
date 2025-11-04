(function() {
    const form = document.getElementById('studentForm');
    const list = document.getElementById('studentsList');
    const students = JSON.parse(localStorage.getItem('students') || '[]');

    function renderStudents() {
        list.innerHTML = students.length 
            ? students.map((s, i) => `
                <div class="student-item">
                    <div class="student-info">
                        <div class="student-name">${s.name}</div>
                        <div class="student-details">
                            ID: ${s.id}<br>
                            Email: ${s.email}<br>
                            Grade: ${s.grade}
                        </div>
                    </div>
                    <button class="delete-btn" data-index="${i}">Delete</button>
                </div>
            `).join('')
            : '<div class="empty-state"><p>No students added yet</p></div>';

        [...list.querySelectorAll('.delete-btn')].forEach(btn => {
            btn.addEventListener('click', e => {
                students.splice(+e.target.dataset.index, 1);
                localStorage.setItem('students', JSON.stringify(students));
                renderStudents();
            });

            btn.addEventListener('touchstart', e => {
                e.target.style.opacity = '0.7';
            }, { passive: true });

            btn.addEventListener('touchend', e => {
                e.target.style.opacity = '1';
            }, { passive: true });
        });
    }

    form.addEventListener('submit', e => {
        e.preventDefault();
        students.push({
            name: document.getElementById('name').value,
            id: document.getElementById('id').value,
            email: document.getElementById('email').value,
            grade: document.getElementById('grade').value
        });
        localStorage.setItem('students', JSON.stringify(students));
        form.reset();
        renderStudents();
    });

    renderStudents();
    document.addEventListener('touchstart', () => {}, { passive: true });
})();
