document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Sidebar Navigation Logic ---
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all nav items and pages
            navItems.forEach(nav => nav.classList.remove('active'));
            pages.forEach(page => page.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Show corresponding page
            const targetId = item.getAttribute('data-target');
            const targetPage = document.getElementById(targetId);
            if(targetPage) {
                targetPage.classList.add('active');
            }
        });
    });

    // --- 1.5 Notification Dropdown Logic ---
    const notifBtn = document.getElementById('notificationBtn');
    const notifDropdown = document.getElementById('notificationDropdown');
    
    if (notifBtn && notifDropdown) {
        notifBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            notifDropdown.classList.toggle('show');
        });

        // Click ra ngoài để đóng dropdown
        document.addEventListener('click', (e) => {
            if (!notifDropdown.contains(e.target) && e.target !== notifBtn) {
                notifDropdown.classList.remove('show');
            }
        });
    }

    // --- 2. Student List & Focus View Simulation ---
    // Mock Data cho danh sách sinh viên
    const students = [
        { id: 'SE1501', name: 'Nguyễn Văn A', score: 92, status: 'Tập trung', avatar: 'A' },
        { id: 'SE1502', name: 'Trần Thị B', score: 88, status: 'Thảo luận', avatar: 'B' },
        { id: 'SE1503', name: 'Lê Hoàng C', score: 45, status: 'Mất tập trung', avatar: 'C', warning: true },
        { id: 'SE1504', name: 'Phạm Văn D', score: 75, status: 'Tập trung', avatar: 'D' },
        { id: 'SE1505', name: 'Hoàng Minh E', score: 95, status: 'Giơ tay', avatar: 'E' },
        { id: 'SE1506', name: 'Vũ Quốc F', score: 60, status: 'Mất tập trung', avatar: 'F', warning: true },
        { id: 'SE1507', name: 'Đặng Ngọc G', score: 82, status: 'Thảo luận', avatar: 'G' },
        { id: 'SE1508', name: 'Bùi Thị H', score: 90, status: 'Tập trung', avatar: 'H' },
    ];

    const studentListEl = document.getElementById('studentList');
    const studentFocusPanel = document.getElementById('studentFocusPanel');
    const focusOverlay = document.getElementById('focusOverlay');
    const closeFocusBtn = document.getElementById('closeFocusBtn');
    
    if(studentListEl && studentFocusPanel) {
        // Render list
        students.forEach((student, index) => {
            const li = document.createElement('li');
            li.className = 'student-item';
            li.setAttribute('data-index', index);
            if (student.warning) li.setAttribute('data-status', 'warning');

            let scoreClass = 'high';
            if (student.score < 70) scoreClass = 'low';
            else if (student.score < 85) scoreClass = 'med';

            li.innerHTML = `
                <div class="student-info">
                    <div class="avatar">${student.avatar}</div>
                    <div>
                        <h4 class="student-name">${student.name}</h4>
                        <span class="student-id">${student.id} - ${student.status}</span>
                    </div>
                </div>
                <div class="student-score ${scoreClass}">${student.score}</div>
            `;
            
            li.addEventListener('click', () => openStudentFocus(index, li));
            studentListEl.appendChild(li);
        });

        // Open Focus View Function
        function openStudentFocus(index, liElement) {
            // Highlight selected in list
            document.querySelectorAll('.student-item').forEach(el => el.classList.remove('selected'));
            if(liElement) liElement.classList.add('selected');

            const student = students[index];
            
            // Update DOM with student info
            document.getElementById('focusAvatar').textContent = student.avatar;
            document.getElementById('focusName').textContent = student.name;
            document.getElementById('focusId').textContent = 'ID: ' + student.id;
            
            const scoreEl = document.getElementById('focusScore');
            scoreEl.textContent = student.score;
            // Set color based on score
            if (student.score >= 85) scoreEl.style.color = 'var(--color-success)';
            else if (student.score >= 70) scoreEl.style.color = 'var(--color-warning)';
            else scoreEl.style.color = 'var(--color-danger)';
            
            document.getElementById('focusStatus').textContent = student.status;

            // Show view with animation
            studentFocusPanel.classList.add('open');
            if(focusOverlay) focusOverlay.classList.add('open');
            
            // Trigger chart render (Function defined in charts.js)
            if (typeof window.renderStudentFocusChart === 'function') {
                window.renderStudentFocusChart(student);
            }
        }

        // Close Focus View
        function closeFocus() {
            studentFocusPanel.classList.remove('open');
            if(focusOverlay) focusOverlay.classList.remove('open');
            document.querySelectorAll('.student-item').forEach(el => el.classList.remove('selected'));
        }

        if(closeFocusBtn) closeFocusBtn.addEventListener('click', closeFocus);
        if(focusOverlay) focusOverlay.addEventListener('click', closeFocus);
    }
});
