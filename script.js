const departments = [
    { code: 'CS', name: 'Computer Science' },
    { code: 'EE', name: 'Electrical Engineering' },
    { code: 'ME', name: 'Mechanical Engineering' },
    { code: 'CE', name: 'Civil Engineering' },
    { code: 'MATH', name: 'Mathematics' },
    { code: 'PHYS', name: 'Physics' },
    { code: 'CHEM', name: 'Chemistry' },
    { code: 'BIO', name: 'Biology' },
    { code: 'ECON', name: 'Economics' },
    { code: 'ENG', name: 'English' }
];

const courses = [
    { code: 'CS101', name: 'Introduction to Programming', department: 'CS', capacity: 30, enrolled: 0 },
    { code: 'CS201', name: 'Data Structures', department: 'CS', capacity: 25, enrolled: 0 },
    { code: 'CS301', name: 'Algorithms', department: 'CS', capacity: 20, enrolled: 0 },
    { code: 'MATH101', name: 'Calculus I', department: 'MATH', capacity: 40, enrolled: 0 },
    { code: 'PHYS101', name: 'Physics I', department: 'PHYS', capacity: 35, enrolled: 0 },
    { code: 'ENG101', name: 'Composition I', department: 'ENG', capacity: 30, enrolled: 0 },
    { code: 'EE101', name: 'Circuit Analysis', department: 'EE', capacity: 25, enrolled: 0 }
];

const students = [
    { id: 'S1001', name: 'Alice Johnson', department: 'CS', registered: [] },
    { id: 'S1002', name: 'Bob Smith', department: 'EE', registered: [] },
    { id: 'S1003', name: 'Charlie Brown', department: 'MATH', registered: [] }
];

const state = {
    activeTab: 'home',
    currentStudent: null
};

const tabButtons = {
    home: document.getElementById('tab-home'),
    student: document.getElementById('tab-student'),
    admin: document.getElementById('tab-admin')
};

const panels = {
    home: document.getElementById('home-panel'),
    student: document.getElementById('student-panel'),
    admin: document.getElementById('admin-panel')
};

const studentLoginBtn = document.getElementById('student-login-btn');
const studentIdInput = document.getElementById('student-id-input');
const studentDashboard = document.getElementById('student-dashboard');
const studentInfoBox = document.getElementById('student-info');
const studentResults = document.getElementById('student-results');
const studentRegisterBtn = document.getElementById('student-register-btn');
const studentDropBtn = document.getElementById('student-drop-btn');
const studentViewRegisteredBtn = document.getElementById('student-view-registered-btn');
const showDeptCoursesBtn = document.getElementById('show-dept-courses-btn');

const adminViewDeptsBtn = document.getElementById('admin-view-depts-btn');
const adminViewStudentsBtn = document.getElementById('admin-view-students-btn');
const adminViewCoursesBtn = document.getElementById('admin-view-courses-btn');
const adminAddStudentBtn = document.getElementById('admin-add-student-btn');
const adminAddCourseBtn = document.getElementById('admin-add-course-btn');
const adminManageRegistrationBtn = document.getElementById('admin-manage-registration-btn');
const adminSearchDeptBtn = document.getElementById('admin-search-dept-btn');
const adminResults = document.getElementById('admin-results');

function setActiveTab(tab) {
    state.activeTab = tab;
    Object.keys(tabButtons).forEach(key => {
        tabButtons[key].classList.toggle('active', key === tab);
        panels[key].classList.toggle('active', key === tab);
    });
    if (tab === 'student') {
        studentResults.innerHTML = '';
        studentDashboard.classList.add('hidden');
    }
    if (tab === 'admin') {
        adminResults.innerHTML = '<p>Select an admin action above.</p>';
    }
}

Object.entries(tabButtons).forEach(([key, button]) => {
    button.addEventListener('click', () => setActiveTab(key));
});

function findStudent(id) {
    return students.find(student => student.id.toUpperCase() === id.toUpperCase()) || null;
}

function findCourse(code) {
    return courses.find(course => course.code.toUpperCase() === code.toUpperCase()) || null;
}

function renderCoursesTable(courseList) {
    if (!courseList || courseList.length === 0) {
        return '<p>No courses found.</p>';
    }
    let rows = courseList.map(course => {
        const statusClass = course.enrolled >= course.capacity ? 'status-full' : 'status-open';
        const statusLabel = course.enrolled >= course.capacity ? 'Full' : 'Open';
        return `<tr><td>${course.code}</td><td>${course.name}</td><td>${course.department}</td><td>${course.enrolled}/${course.capacity}</td><td><span class="status-pill ${statusClass}">${statusLabel}</span></td></tr>`;
    }).join('');
    return `<table><thead><tr><th>Course Code</th><th>Name</th><th>Department</th><th>Enrolled</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function renderStudentsTable(studentList) {
    if (!studentList || studentList.length === 0) {
        return '<p>No students found.</p>';
    }
    const rows = studentList.map(student => `<tr><td>${student.id}</td><td>${student.name}</td><td>${student.department}</td><td>${student.registered.length}</td></tr>`).join('');
    return `<table><thead><tr><th>Student ID</th><th>Name</th><th>Department</th><th>Registered Courses</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function renderDepartments() {
    const rows = departments.map(dept => `<tr><td>${dept.code}</td><td>${dept.name}</td></tr>`).join('');
    return `<table><thead><tr><th>Code</th><th>Name</th></tr></thead><tbody>${rows}</tbody></table>`;
}

studentLoginBtn.addEventListener('click', () => {
    const id = studentIdInput.value.trim();
    const student = findStudent(id);
    if (!student) {
        studentResults.innerHTML = `<p style="color:#b91c1c;">Student ID not found. Try S1001, S1002, or S1003.</p>`;
        studentDashboard.classList.add('hidden');
        return;
    }
    state.currentStudent = student;
    studentInfoBox.innerHTML = `<strong>${student.name}</strong><br />ID: ${student.id}<br />Department: ${student.department}`;
    studentDashboard.classList.remove('hidden');
    studentResults.innerHTML = `<p>Welcome, ${student.name}. Use the buttons below to manage your courses.</p>`;
});

showDeptCoursesBtn.addEventListener('click', () => {
    if (!state.currentStudent) return;
    const deptCourses = courses.filter(course => course.department === state.currentStudent.department);
    studentResults.innerHTML = `<h3>${state.currentStudent.department} Department Courses</h3>${renderCoursesTable(deptCourses)}`;
});

studentRegisterBtn.addEventListener('click', () => {
    if (!state.currentStudent) return;
    const courseCode = prompt('Enter the course code to register (for example, CS101):');
    if (!courseCode) return;
    const course = findCourse(courseCode);
    if (!course) {
        studentResults.innerHTML = `<p style="color:#b91c1c;">Course ${courseCode.toUpperCase()} not found.</p>`;
        return;
    }
    if (state.currentStudent.registered.includes(course.code)) {
        studentResults.innerHTML = `<p style="color:#b91c1c;">You are already registered in ${course.code}.</p>`;
        return;
    }
    if (course.enrolled >= course.capacity) {
        studentResults.innerHTML = `<p style="color:#b91c1c;">${course.code} is already full.</p>`;
        return;
    }
    course.enrolled += 1;
    state.currentStudent.registered.push(course.code);
    studentResults.innerHTML = `<p style="color:#166534;">Successfully registered ${state.currentStudent.id} in ${course.code}.</p>`;
});

studentDropBtn.addEventListener('click', () => {
    if (!state.currentStudent) return;
    const courseCode = prompt('Enter the course code to drop:');
    if (!courseCode) return;
    const normalized = courseCode.toUpperCase();
    const index = state.currentStudent.registered.indexOf(normalized);
    if (index === -1) {
        studentResults.innerHTML = `<p style="color:#b91c1c;">You are not registered in ${normalized}.</p>`;
        return;
    }
    const course = findCourse(normalized);
    if (course) {
        course.enrolled = Math.max(0, course.enrolled - 1);
    }
    state.currentStudent.registered.splice(index, 1);
    studentResults.innerHTML = `<p style="color:#166534;">Dropped ${normalized} successfully.</p>`;
});

studentViewRegisteredBtn.addEventListener('click', () => {
    if (!state.currentStudent) return;
    if (state.currentStudent.registered.length === 0) {
        studentResults.innerHTML = '<p>You have no registered courses.</p>';
        return;
    }
    const registeredCourses = state.currentStudent.registered.map(code => {
        const course = findCourse(code);
        return course ? `<li>${course.code} - ${course.name}</li>` : `<li>${code} - [Not found]</li>`;
    }).join('');
    studentResults.innerHTML = `<h3>Registered Courses</h3><ul>${registeredCourses}</ul>`;
});

adminViewDeptsBtn.addEventListener('click', () => {
    adminResults.innerHTML = `<h3>All Departments</h3>${renderDepartments()}`;
});

adminViewStudentsBtn.addEventListener('click', () => {
    adminResults.innerHTML = `<h3>Students</h3>${renderStudentsTable(students)}`;
});

adminViewCoursesBtn.addEventListener('click', () => {
    const deptCode = prompt('Enter a department code to view courses:');
    if (!deptCode) return;
    const upper = deptCode.toUpperCase();
    const list = courses.filter(c => c.department === upper);
    adminResults.innerHTML = `<h3>Courses for ${upper}</h3>${renderCoursesTable(list)}`;
});

adminAddStudentBtn.addEventListener('click', () => {
    const id = prompt('Enter new student ID (for example, S1004):');
    if (!id) return;
    if (findStudent(id)) {
        adminResults.innerHTML = `<p style="color:#b91c1c;">Student ${id.toUpperCase()} already exists.</p>`;
        return;
    }
    const name = prompt('Enter student name:');
    if (!name) return;
    const dept = prompt('Enter department code:');
    if (!dept) return;
    students.push({ id: id.toUpperCase(), name, department: dept.toUpperCase(), registered: [] });
    adminResults.innerHTML = `<p style="color:#166534;">Added student ${id.toUpperCase()} successfully.</p>`;
});

adminAddCourseBtn.addEventListener('click', () => {
    const code = prompt('Enter new full course code (for example, CS401):');
    if (!code) return;
    if (findCourse(code)) {
        adminResults.innerHTML = `<p style="color:#b91c1c;">Course ${code.toUpperCase()} already exists.</p>`;
        return;
    }
    const name = prompt('Enter course name:');
    if (!name) return;
    const dept = prompt('Enter department code for the course:');
    if (!dept) return;
    const capacityRaw = prompt('Enter capacity (number):');
    const capacity = parseInt(capacityRaw, 10);
    if (Number.isNaN(capacity) || capacity <= 0) {
        adminResults.innerHTML = '<p style="color:#b91c1c;">Invalid capacity value.</p>';
        return;
    }
    courses.push({ code: code.toUpperCase(), name, department: dept.toUpperCase(), capacity, enrolled: 0 });
    adminResults.innerHTML = `<p style="color:#166534;">Added course ${code.toUpperCase()} successfully.</p>`;
});

adminManageRegistrationBtn.addEventListener('click', () => {
    const studentId = prompt('Enter student ID to manage:');
    if (!studentId) return;
    const student = findStudent(studentId);
    if (!student) {
        adminResults.innerHTML = `<p style="color:#b91c1c;">Student ${studentId.toUpperCase()} not found.</p>`;
        return;
    }
    const action = prompt('Enter action: register or drop');
    if (!action) return;
    const courseCode = prompt('Enter course code:');
    if (!courseCode) return;
    const course = findCourse(courseCode);
    if (!course) {
        adminResults.innerHTML = `<p style="color:#b91c1c;">Course ${courseCode.toUpperCase()} not found.</p>`;
        return;
    }
    const normalized = course.code;
    if (action.toLowerCase() === 'register') {
        if (student.registered.includes(normalized)) {
            adminResults.innerHTML = `<p style="color:#b91c1c;">Student already registered in ${normalized}.</p>`;
            return;
        }
        if (course.enrolled >= course.capacity) {
            adminResults.innerHTML = `<p style="color:#b91c1c;">${normalized} is full.</p>`;
            return;
        }
        student.registered.push(normalized);
        course.enrolled += 1;
        adminResults.innerHTML = `<p style="color:#166534;">Registered ${student.id} in ${normalized}.</p>`;
    } else if (action.toLowerCase() === 'drop') {
        const index = student.registered.indexOf(normalized);
        if (index === -1) {
            adminResults.innerHTML = `<p style="color:#b91c1c;">Student is not registered in ${normalized}.</p>`;
            return;
        }
        student.registered.splice(index, 1);
        course.enrolled = Math.max(0, course.enrolled - 1);
        adminResults.innerHTML = `<p style="color:#166534;">Dropped ${normalized} for student ${student.id}.</p>`;
    } else {
        adminResults.innerHTML = '<p style="color:#b91c1c;">Action must be register or drop.</p>';
    }
});

adminSearchDeptBtn.addEventListener('click', () => {
    const deptCode = prompt('Enter department code to search:');
    if (!deptCode) return;
    const upper = deptCode.toUpperCase();
    const department = departments.find(d => d.code === upper);
    if (!department) {
        adminResults.innerHTML = `<p style="color:#b91c1c;">Department ${upper} not found.</p>`;
        return;
    }
    const coursesInDept = courses.filter(c => c.department === upper);
    adminResults.innerHTML = `<h3>${upper} - ${department.name}</h3>${renderCoursesTable(coursesInDept)}`;
});

setActiveTab('home');
