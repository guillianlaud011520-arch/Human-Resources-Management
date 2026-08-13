// ===== STATE =====
let currentUser = null;
let isAuthenticated = false;
let currentPage = 'overview';

// ===== SAMPLE DATA =====
const avatarColors = ['#2563eb', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ef4444', '#ec4899', '#6366f1'];

let employees = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah.johnson@hrms.com', dept: 'Engineering', position: 'Senior Developer', salary: 8500, phone: '+1 555 0101', joinDate: '2024-01-15', status: 'active' },
    { id: 2, name: 'Mike Chen', email: 'mike.chen@hrms.com', dept: 'Engineering', position: 'Frontend Developer', salary: 7200, phone: '+1 555 0102', joinDate: '2024-03-22', status: 'active' },
    { id: 3, name: 'Emma Wilson', email: 'emma.wilson@hrms.com', dept: 'Marketing', position: 'Marketing Manager', salary: 6800, phone: '+1 555 0103', joinDate: '2023-11-08', status: 'active' },
    { id: 4, name: 'David Miller', email: 'david.miller@hrms.com', dept: 'Sales', position: 'Sales Executive', salary: 6200, phone: '+1 555 0104', joinDate: '2024-05-14', status: 'active' },
    { id: 5, name: 'Lisa Brown', email: 'lisa.brown@hrms.com', dept: 'Finance', position: 'Financial Analyst', salary: 7400, phone: '+1 555 0105', joinDate: '2023-08-01', status: 'active' },
    { id: 6, name: 'James Taylor', email: 'james.taylor@hrms.com', dept: 'Operations', position: 'Operations Lead', salary: 6900, phone: '+1 555 0106', joinDate: '2024-02-19', status: 'active' },
    { id: 7, name: 'Anna Garcia', email: 'anna.garcia@hrms.com', dept: 'Human Resources', position: 'HR Specialist', salary: 5800, phone: '+1 555 0107', joinDate: '2024-06-03', status: 'active' },
    { id: 8, name: 'Robert Lee', email: 'robert.lee@hrms.com', dept: 'Engineering', position: 'Backend Developer', salary: 7800, phone: '+1 555 0108', joinDate: '2023-09-25', status: 'active' },
    { id: 9, name: 'Maria Rodriguez', email: 'maria.rodriguez@hrms.com', dept: 'Marketing', position: 'Content Strategist', salary: 5600, phone: '+1 555 0109', joinDate: '2024-04-11', status: 'active' },
    { id: 10, name: 'Tom Anderson', email: 'tom.anderson@hrms.com', dept: 'Sales', position: 'Account Manager', salary: 6500, phone: '+1 555 0110', joinDate: '2023-12-05', status: 'inactive' }
];

let attendance = [
    { id: 1, empId: 1, date: '2026-08-13', checkIn: '08:45', checkOut: '17:30', status: 'present' },
    { id: 2, empId: 2, date: '2026-08-13', checkIn: '09:10', checkOut: '18:00', status: 'late' },
    { id: 3, empId: 3, date: '2026-08-13', checkIn: '08:30', checkOut: '17:15', status: 'present' },
    { id: 4, empId: 4, date: '2026-08-13', checkIn: '09:25', checkOut: '18:30', status: 'late' },
    { id: 5, empId: 5, date: '2026-08-13', checkIn: '08:50', checkOut: '17:45', status: 'present' },
    { id: 6, empId: 6, date: '2026-08-13', checkIn: '08:40', checkOut: '17:20', status: 'present' },
    { id: 7, empId: 7, date: '2026-08-13', checkIn: '09:05', checkOut: '17:50', status: 'late' },
    { id: 8, empId: 8, date: '2026-08-13', checkIn: '08:55', checkOut: '18:10', status: 'present' },
    { id: 9, empId: 9, date: '2026-08-13', checkIn: '08:35', checkOut: '17:25', status: 'present' },
    { id: 10, empId: 10, date: '2026-08-13', checkIn: null, checkOut: null, status: 'absent' }
];

let leaveRequests = [
    { id: 1, empId: 1, type: 'Annual', from: '2026-08-20', to: '2026-08-24', reason: 'Family vacation', status: 'pending' },
    { id: 2, empId: 3, type: 'Sick', from: '2026-08-14', to: '2026-08-15', reason: 'Medical appointment', status: 'pending' },
    { id: 3, empId: 5, type: 'Personal', from: '2026-08-18', to: '2026-08-18', reason: 'Personal errands', status: 'approved' },
    { id: 4, empId: 8, type: 'Annual', from: '2026-09-01', to: '2026-09-05', reason: 'Traveling abroad', status: 'pending' },
    { id: 5, empId: 2, type: 'Sick', from: '2026-08-10', to: '2026-08-11', reason: 'Flu recovery', status: 'approved' },
    { id: 6, empId: 6, type: 'Unpaid', from: '2026-08-25', to: '2026-08-29', reason: 'Extended personal leave', status: 'rejected' },
    { id: 7, empId: 9, type: 'Annual', from: '2026-08-27', to: '2026-08-28', reason: 'Weekend getaway', status: 'pending' }
];

let payrollRecords = [
    { id: 1, empId: 1, month: '2026-08', base: 8500, allowances: 500, deductions: 850, status: 'paid' },
    { id: 2, empId: 2, month: '2026-08', base: 7200, allowances: 400, deductions: 720, status: 'paid' },
    { id: 3, empId: 3, month: '2026-08', base: 6800, allowances: 450, deductions: 680, status: 'paid' },
    { id: 4, empId: 4, month: '2026-08', base: 6200, allowances: 350, deductions: 620, status: 'paid' },
    { id: 5, empId: 5, month: '2026-08', base: 7400, allowances: 500, deductions: 740, status: 'paid' },
    { id: 6, empId: 6, month: '2026-08', base: 6900, allowances: 400, deductions: 690, status: 'paid' },
    { id: 7, empId: 7, month: '2026-08', base: 5800, allowances: 300, deductions: 580, status: 'paid' },
    { id: 8, empId: 8, month: '2026-08', base: 7800, allowances: 450, deductions: 780, status: 'paid' },
    { id: 9, empId: 9, month: '2026-08', base: 5600, allowances: 300, deductions: 560, status: 'paid' },
    { id: 10, empId: 10, month: '2026-08', base: 6500, allowances: 350, deductions: 650, status: 'unpaid' }
];

// ===== HELPERS =====
function formatCurrency(amount) {
    return '$' + amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function formatDate(dateStr) {
    if (!dateStr) return '-';
    const date = new Date(dateStr + 'T12:00:00');
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function getInitials(name) {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

function getAvatarColor(id) {
    return avatarColors[id % avatarColors.length];
}

function getEmployee(id) {
    return employees.find(e => e.id === id);
}

function getEmployeeName(id) {
    const emp = getEmployee(id);
    return emp ? emp.name : 'Unknown';
}

function getEmployeeDept(id) {
    const emp = getEmployee(id);
    return emp ? emp.dept : '-';
}

function calcLeaveDays(from, to) {
    const start = new Date(from + 'T12:00:00');
    const end = new Date(to + 'T12:00:00');
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff + 1;
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== AUTH =====
function showAuth() {
    document.getElementById('authView').classList.remove('hidden');
    document.getElementById('dashboardView').classList.add('hidden');
}

function showDashboard() {
    document.getElementById('authView').classList.add('hidden');
    document.getElementById('dashboardView').classList.remove('hidden');
    document.getElementById('userAvatar').textContent = currentUser ? getInitials(currentUser.name) : 'J';
    document.getElementById('userName').textContent = currentUser ? currentUser.name : 'John Doe';
    document.getElementById('userEmail').textContent = currentUser ? currentUser.email : 'john@example.com';
    document.getElementById('pageSubtitle').textContent = `Welcome back, ${currentUser ? currentUser.name.split(' ')[0] : 'John'}!`;

    initDashboard();
}

function switchAuthForm(showLogin) {
    document.getElementById('loginForm').classList.toggle('hidden', !showLogin);
    document.getElementById('registerForm').classList.toggle('hidden', showLogin);
}

// Login handler
document.getElementById('loginFormElement').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }

    const storedUser = localStorage.getItem('hrms_user');
    if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.email.toLowerCase() === email.toLowerCase() && user.password === password) {
            currentUser = user;
            isAuthenticated = true;
            showToast(`Welcome back, ${user.name.split(' ')[0]}!`, 'success');
            showDashboard();
            return;
        }
    }

    // Demo fallback - allow any login
    currentUser = {
        name: email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        email: email,
        password: password
    };
    isAuthenticated = true;
    document.getElementById('rememberMe').checked && localStorage.setItem('hrms_user', JSON.stringify(currentUser));
    showToast('Logged in successfully!', 'success');
    showDashboard();
});

// Register handler
document.getElementById('registerFormElement').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;

    if (name.length < 2) {
        showToast('Please enter your full name', 'error');
        return;
    }
    if (password.length < 6) {
        showToast('Password must be at least 6 characters', 'error');
        return;
    }
    if (password !== confirm) {
        showToast('Passwords do not match', 'error');
        return;
    }

    const user = { name, email, password };
    localStorage.setItem('hrms_user', JSON.stringify(user));
    currentUser = user;
    isAuthenticated = true;
    showToast('Account created successfully!', 'success');
    showDashboard();
});

// Show/hide forms
document.getElementById('showRegister').addEventListener('click', (e) => {
    e.preventDefault();
    switchAuthForm(false);
});

document.getElementById('showLogin').addEventListener('click', (e) => {
    e.preventDefault();
    switchAuthForm(true);
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
    isAuthenticated = false;
    currentUser = null;
    document.getElementById('loginFormElement').reset();
    document.getElementById('registerFormElement').reset();
    switchAuthForm(true);
    showToast('Logged out successfully');
    showAuth();
});

// ===== NAVIGATION =====
function navigateTo(page) {
    currentPage = page;

    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });

    // Update pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const targetPage = document.getElementById(`page-${page}`);
    if (targetPage) targetPage.classList.add('active');

    // Update title
    const titles = {
        overview: 'Overview',
        employees: 'Employees',
        attendance: 'Attendance',
        leave: 'Leave Requests',
        payroll: 'Payroll',
        profile: 'My Profile'
    };
    document.getElementById('pageTitle').textContent = titles[page] || 'Overview';

    // Close sidebar on mobile
    document.getElementById('sidebar').classList.remove('open');

    // Update data for page
    if (page === 'employees') renderEmployees();
    if (page === 'attendance') renderAttendance();
    if (page === 'leave') renderLeave();
    if (page === 'payroll') renderPayroll();
    if (page === 'profile') renderProfile();
}

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => navigateTo(item.dataset.page));
});

// Hamburger menu
document.getElementById('hamburgerBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
});

// ===== EMPLOYEES =====
function renderEmployees() {
    const searchTerm = (document.getElementById('empSearch')?.value || '').toLowerCase();
    const deptFilter = document.getElementById('empDeptFilter')?.value || 'all';

    let filtered = [...employees];

    if (deptFilter !== 'all') {
        filtered = filtered.filter(e => e.dept === deptFilter);
    }

    if (searchTerm) {
        filtered = filtered.filter(e =>
            e.name.toLowerCase().includes(searchTerm) ||
            e.email.toLowerCase().includes(searchTerm) ||
            e.position.toLowerCase().includes(searchTerm) ||
            e.dept.toLowerCase().includes(searchTerm)
        );
    }

    const tbody = document.getElementById('employeesTableBody');

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">No employees found</td></tr>';
        return;
    }

    tbody.innerHTML = filtered.map(emp => `
        <tr>
            <td>
                <div class="emp-cell">
                    <div class="emp-avatar" style="background:${getAvatarColor(emp.id)}">${getInitials(emp.name)}</div>
                    <div>
                        <div class="emp-name">${emp.name}</div>
                        <div class="emp-email">${emp.email}</div>
                    </div>
                </div>
            </td>
            <td>${emp.dept}</td>
            <td>${emp.position}</td>
            <td>${emp.email}</td>
            <td><span class="badge ${emp.status}">${emp.status.charAt(0).toUpperCase() + emp.status.slice(1)}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn-action btn-edit" onclick="openEmployeeModal(${emp.id})">Edit</button>
                    <button class="btn-action btn-delete" onclick="deleteEmployee(${emp.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function populateDeptFilter() {
    const depts = [...new Set(employees.map(e => e.dept))];
    const select = document.getElementById('empDeptFilter');
    select.innerHTML = '<option value="all">All Departments</option>' +
        depts.map(d => `<option value="${d}">${d}</option>`).join('');
}

function openEmployeeModal(id = null) {
    const modal = document.getElementById('employeeModal');
    const form = document.getElementById('employeeForm');
    form.reset();

    document.getElementById('employeeModalTitle').textContent = id ? 'Edit Employee' : 'Add Employee';

    if (id) {
        const emp = getEmployee(id);
        if (!emp) return;
        document.getElementById('empId').value = emp.id;
        document.getElementById('empName').value = emp.name;
        document.getElementById('empEmail').value = emp.email;
        document.getElementById('empDept').value = emp.dept;
        document.getElementById('empPosition').value = emp.position;
        document.getElementById('empSalary').value = emp.salary;
        document.getElementById('empPhone').value = emp.phone || '';
        document.getElementById('empJoinDate').value = emp.joinDate;
    } else {
        document.getElementById('empId').value = '';
        document.getElementById('empJoinDate').value = new Date().toISOString().split('T')[0];
    }

    modal.classList.remove('hidden');
}

function closeEmployeeModal() {
    document.getElementById('employeeModal').classList.add('hidden');
}

document.getElementById('employeeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('empId').value;
    const name = document.getElementById('empName').value.trim();
    const email = document.getElementById('empEmail').value.trim();
    const dept = document.getElementById('empDept').value;
    const position = document.getElementById('empPosition').value.trim();
    const salary = parseFloat(document.getElementById('empSalary').value);
    const phone = document.getElementById('empPhone').value.trim();
    const joinDate = document.getElementById('empJoinDate').value;

    if (name.length < 2) {
        showToast('Please enter a valid name', 'error');
        return;
    }
    if (!email.includes('@')) {
        showToast('Please enter a valid email', 'error');
        return;
    }
    if (!salary || salary <= 0) {
        showToast('Please enter a valid salary', 'error');
        return;
    }

    if (id) {
        const emp = getEmployee(parseInt(id));
        if (emp) {
            emp.name = name;
            emp.email = email;
            emp.dept = dept;
            emp.position = position;
            emp.salary = salary;
            emp.phone = phone;
            emp.joinDate = joinDate;
            showToast('Employee updated successfully!', 'success');
        }
    } else {
        const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
        employees.push({
            id: newId,
            name, email, dept, position, salary, phone, joinDate,
            status: 'active'
        });
        showToast('Employee added successfully!', 'success');
    }

    closeEmployeeModal();
    populateDeptFilter();
    renderEmployees();
    updateOverview();
});

function deleteEmployee(id) {
    const emp = getEmployee(id);
    if (!emp) return;

    if (confirm(`Delete employee "${emp.name}"? This will also remove their attendance, leave, and payroll records.`)) {
        employees = employees.filter(e => e.id !== id);
        attendance = attendance.filter(a => a.empId !== id);
        leaveRequests = leaveRequests.filter(l => l.empId !== id);
        payrollRecords = payrollRecords.filter(p => p.empId !== id);
        showToast('Employee deleted', 'success');
        populateDeptFilter();
        renderEmployees();
        updateOverview();
    }
}

document.getElementById('empSearch')?.addEventListener('input', renderEmployees);
document.getElementById('empDeptFilter')?.addEventListener('change', renderEmployees);

// ===== ATTENDANCE =====
function renderAttendance() {
    const date = document.getElementById('attDate').value || new Date().toISOString().split('T')[0];
    const tbody = document.getElementById('attendanceTableBody');

    // Get attendance for selected date
    const records = attendance.filter(a => a.date === date);

    // Build rows for all employees
    const rows = employees.map(emp => {
        const record = records.find(r => r.empId === emp.id);
        const status = record ? record.status : 'absent';
        const checkIn = record ? (record.checkIn || '-') : '-';
        const checkOut = record ? (record.checkOut || '-') : '-';

        let action = '';
        if (status === 'absent') {
            action = `<button class="btn-action btn-checkin" onclick="checkIn(${emp.id}, '${date}')">Check In</button>`;
        } else if (status === 'present' || status === 'late') {
            action = `<button class="btn-action btn-checkout" onclick="checkOut(${emp.id}, '${date}')">Check Out</button>`;
        }

        return `
            <tr>
                <td>
                    <div class="emp-cell">
                        <div class="emp-avatar" style="background:${getAvatarColor(emp.id)}">${getInitials(emp.name)}</div>
                        <div>
                            <div class="emp-name">${emp.name}</div>
                            <div class="emp-email">${emp.email}</div>
                        </div>
                    </div>
                </td>
                <td>${emp.dept}</td>
                <td>${checkIn}</td>
                <td>${checkOut}</td>
                <td><span class="badge ${status}">${status.charAt(0).toUpperCase() + status.slice(1)}</span></td>
                <td>${action}</td>
            </tr>
        `;
    }).join('');

    tbody.innerHTML = rows;
}

function checkIn(empId, date) {
    const now = new Date();
    const time = now.toTimeString().split(' ')[0].slice(0, 5);
    const hour = now.getHours();

    const existing = attendance.find(a => a.empId === empId && a.date === date);
    const status = hour >= 9 ? 'late' : 'present';

    if (existing) {
        existing.checkIn = time;
        existing.status = status;
    } else {
        attendance.push({ id: attendance.length + 1, empId, date, checkIn: time, checkOut: null, status });
    }

    showToast(`${getEmployeeName(empId)} checked in at ${time}`, 'success');
    renderAttendance();
    updateOverview();
}

function checkOut(empId, date) {
    const now = new Date();
    const time = now.toTimeString().split(' ')[0].slice(0, 5);

    const record = attendance.find(a => a.empId === empId && a.date === date);
    if (record) {
        record.checkOut = time;
        showToast(`${getEmployeeName(empId)} checked out at ${time}`, 'success');
    }

    renderAttendance();
    updateOverview();
}

function markAllPresent() {
    const date = document.getElementById('attDate').value || new Date().toISOString().split('T')[0];

    employees.forEach(emp => {
        const existing = attendance.find(a => a.empId === emp.id && a.date === date);
        if (!existing) {
            attendance.push({
                id: attendance.length + 1,
                empId: emp.id,
                date,
                checkIn: '09:00',
                checkOut: '17:00',
                status: 'present'
            });
        } else if (existing.status === 'absent') {
            existing.checkIn = '09:00';
            existing.checkOut = '17:00';
            existing.status = 'present';
        }
    });

    showToast('All employees marked as present', 'success');
    renderAttendance();
    updateOverview();
}

document.getElementById('attDate')?.addEventListener('change', renderAttendance);

// ===== LEAVE REQUESTS =====
function renderLeave() {
    const filter = document.getElementById('leaveFilter')?.value || 'all';
    let filtered = [...leaveRequests];

    if (filter !== 'all') {
        filtered = filtered.filter(l => l.status === filter);
    }

    // Sort: pending first, then by date
    filtered.sort((a, b) => {
        if (a.status === 'pending' && b.status !== 'pending') return -1;
        if (a.status !== 'pending' && b.status === 'pending') return 1;
        return new Date(a.from) - new Date(b.from);
    });

    const tbody = document.getElementById('leaveTableBody');

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No leave requests found</td></tr>';
        return;
    }

    tbody.innerHTML = filtered.map(leave => {
        const days = calcLeaveDays(leave.from, leave.to);
        let actions = '';
        if (leave.status === 'pending') {
            actions = `
                <div class="action-btns">
                    <button class="btn-action btn-approve" onclick="approveLeave(${leave.id})">Approve</button>
                    <button class="btn-action btn-reject" onclick="rejectLeave(${leave.id})">Reject</button>
                </div>
            `;
        } else {
            actions = '<span style="color:var(--text-light);font-size:12px">—</span>';
        }

        return `
            <tr>
                <td>
                    <div class="emp-cell">
                        <div class="emp-avatar" style="background:${getAvatarColor(leave.empId)}">${getInitials(getEmployeeName(leave.empId))}</div>
                        <div>
                            <div class="emp-name">${getEmployeeName(leave.empId)}</div>
                            <div class="emp-email">${getEmployeeDept(leave.empId)}</div>
                        </div>
                    </div>
                </td>
                <td>${leave.type}</td>
                <td>${formatDate(leave.from)}</td>
                <td>${formatDate(leave.to)}</td>
                <td>${days}</td>
                <td>${leave.reason}</td>
                <td><span class="badge ${leave.status}">${leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}</span></td>
                <td>${actions}</td>
            </tr>
        `;
    }).join('');
}

function openLeaveModal() {
    const select = document.getElementById('leaveEmployee');
    select.innerHTML = employees.map(e => `<option value="${e.id}">${e.name} (${e.dept})</option>`).join('');
    document.getElementById('leaveForm').reset();
    document.getElementById('leaveModal').classList.remove('hidden');
}

function closeLeaveModal() {
    document.getElementById('leaveModal').classList.add('hidden');
}

document.getElementById('leaveForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const empId = parseInt(document.getElementById('leaveEmployee').value);
    const type = document.getElementById('leaveType').value;
    const from = document.getElementById('leaveFrom').value;
    const to = document.getElementById('leaveTo').value;
    const reason = document.getElementById('leaveReason').value.trim();

    if (!empId) {
        showToast('Please select an employee', 'error');
        return;
    }
    if (!from || !to) {
        showToast('Please select dates', 'error');
        return;
    }
    if (new Date(to) < new Date(from)) {
        showToast('End date cannot be before start date', 'error');
        return;
    }
    if (reason.length < 3) {
        showToast('Please provide a reason', 'error');
        return;
    }

    const newId = leaveRequests.length > 0 ? Math.max(...leaveRequests.map(l => l.id)) + 1 : 1;
    leaveRequests.push({ id: newId, empId, type, from, to, reason, status: 'pending' });

    closeLeaveModal();
    renderLeave();
    updateOverview();
    showToast('Leave request submitted!', 'success');
});

function approveLeave(id) {
    const leave = leaveRequests.find(l => l.id === id);
    if (leave) {
        leave.status = 'approved';
        showToast(`Leave approved for ${getEmployeeName(leave.empId)}`, 'success');
        renderLeave();
        updateOverview();
    }
}

function rejectLeave(id) {
    const leave = leaveRequests.find(l => l.id === id);
    if (leave) {
        leave.status = 'rejected';
        showToast(`Leave rejected for ${getEmployeeName(leave.empId)}`, 'info');
        renderLeave();
        updateOverview();
    }
}

document.getElementById('leaveFilter')?.addEventListener('change', renderLeave);

// ===== PAYROLL =====
function renderPayroll() {
    const month = document.getElementById('payrollMonth')?.value || '2026-08';
    const tbody = document.getElementById('payrollTableBody');

    const records = payrollRecords.filter(r => r.month === month);

    if (records.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No payroll records for this month. Click "Generate Payroll" to create them.</td></tr>';
        return;
    }

    tbody.innerHTML = records.map(rec => {
        const emp = getEmployee(rec.empId);
        if (!emp) return '';
        const netPay = rec.base + rec.allowances - rec.deductions;

        return `
            <tr>
                <td>
                    <div class="emp-cell">
                        <div class="emp-avatar" style="background:${getAvatarColor(rec.empId)}">${getInitials(emp.name)}</div>
                        <div>
                            <div class="emp-name">${emp.name}</div>
                            <div class="emp-email">${emp.email}</div>
                        </div>
                    </div>
                </td>
                <td>${emp.dept}</td>
                <td>${formatCurrency(rec.base)}</td>
                <td>${formatCurrency(rec.allowances)}</td>
                <td>-${formatCurrency(rec.deductions)}</td>
                <td><strong>${formatCurrency(netPay)}</strong></td>
                <td><span class="badge ${rec.status}">${rec.status.charAt(0).toUpperCase() + rec.status.slice(1)}</span></td>
                <td>
                    <div class="action-btns">
                        <button class="btn-action btn-view" onclick="viewPayslip(${rec.id})">Payslip</button>
                        <button class="btn-action btn-edit" onclick="togglePayStatus(${rec.id})">${rec.status === 'paid' ? 'Mark Unpaid' : 'Mark Paid'}</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function generatePayroll() {
    const month = document.getElementById('payrollMonth')?.value || '2026-08';

    // Generate records for any employees missing from this month
    let generated = 0;
    employees.forEach(emp => {
        const exists = payrollRecords.find(r => r.empId === emp.id && r.month === month);
        if (!exists) {
            payrollRecords.push({
                id: payrollRecords.length + 1,
                empId: emp.id,
                month,
                base: emp.salary,
                allowances: Math.round(emp.salary * 0.06),
                deductions: Math.round(emp.salary * 0.1),
                status: 'unpaid'
            });
            generated++;
        }
    });

    if (generated > 0) {
        showToast(`Payroll generated for ${generated} employee(s)`, 'success');
    } else {
        showToast('Payroll already generated for this month', 'info');
    }

    renderPayroll();
    updateOverview();
}

function viewPayslip(id) {
    const rec = payrollRecords.find(r => r.id === id);
    if (!rec) return;
    const emp = getEmployee(rec.empId);
    if (!emp) return;

    const netPay = rec.base + rec.allowances - rec.deductions;
    const monthName = new Date(rec.month + '-01T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const payslip = `
        ═══════════════════════════════
        HRMS PAYSLIP - ${monthName}
        ═══════════════════════════════
        Employee: ${emp.name}
        ID: EMP-${String(emp.id).padStart(3, '0')}
        Department: ${emp.dept}
        Position: ${emp.position}
        ───────────────────────────────
        Base Salary:    ${formatCurrency(rec.base)}
        Allowances:     ${formatCurrency(rec.allowances)}
        Deductions:    -${formatCurrency(rec.deductions)}
        ───────────────────────────────
        NET PAY:        ${formatCurrency(netPay)}
        Status:         ${rec.status.toUpperCase()}
        ═══════════════════════════════
    `;

    alert(payslip);
}

function togglePayStatus(id) {
    const rec = payrollRecords.find(r => r.id === id);
    if (rec) {
        rec.status = rec.status === 'paid' ? 'unpaid' : 'paid';
        showToast(`Payroll marked as ${rec.status}`, 'success');
        renderPayroll();
        updateOverview();
    }
}

document.getElementById('payrollMonth')?.addEventListener('change', renderPayroll);

// ===== PROFILE =====
function renderProfile() {
    if (!currentUser) return;

    document.getElementById('profileAvatar').textContent = getInitials(currentUser.name);
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('settingsName').value = currentUser.name;
    document.getElementById('settingsEmail').value = currentUser.email;

    // Find matching employee if exists
    const emp = employees.find(e => e.email.toLowerCase() === currentUser.email.toLowerCase());
    if (emp) {
        document.getElementById('profileDept').textContent = emp.dept;
        document.getElementById('profilePosition').textContent = emp.position;
        document.getElementById('profileEmpId').textContent = `EMP-${String(emp.id).padStart(3, '0')}`;
        document.getElementById('profileJoinDate').textContent = formatDate(emp.joinDate);
        document.getElementById('profileSalary').textContent = formatCurrency(emp.salary);
        document.getElementById('settingsPhone').value = emp.phone || '';
    }
}

function saveProfile() {
    const name = document.getElementById('settingsName').value.trim();
    const email = document.getElementById('settingsEmail').value.trim();
    const phone = document.getElementById('settingsPhone').value.trim();
    const address = document.getElementById('settingsAddress').value.trim();

    if (name.length < 2) {
        showToast('Please enter a valid name', 'error');
        return;
    }
    if (!email.includes('@')) {
        showToast('Please enter a valid email', 'error');
        return;
    }

    if (currentUser) {
        currentUser.name = name;
        currentUser.email = email;
        localStorage.setItem('hrms_user', JSON.stringify(currentUser));
        document.getElementById('userName').textContent = name;
        document.getElementById('userEmail').textContent = email;
        document.getElementById('userAvatar').textContent = getInitials(name);
        document.getElementById('pageSubtitle').textContent = `Welcome back, ${name.split(' ')[0]}!`;
    }

    // Update matching employee
    const emp = employees.find(e => e.email.toLowerCase() === email.toLowerCase());
    if (emp) {
        emp.name = name;
        emp.phone = phone || emp.phone;
    }

    renderProfile();
    showToast('Profile updated successfully!', 'success');
}

function changePassword() {
    const current = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;

    if (!current) {
        showToast('Please enter your current password', 'error');
        return;
    }
    if (newPass.length < 6) {
        showToast('New password must be at least 6 characters', 'error');
        return;
    }

    if (currentUser && currentUser.password && current !== currentUser.password) {
        showToast('Current password is incorrect', 'error');
        return;
    }

    if (currentUser) {
        currentUser.password = newPass;
        localStorage.setItem('hrms_user', JSON.stringify(currentUser));
    }

    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    showToast('Password changed successfully!', 'success');
}

// ===== OVERVIEW =====
function updateOverview() {
    const today = new Date().toISOString().split('T')[0];

    // Total employees
    document.getElementById('totalEmployees').textContent = employees.length;

    // Present today
    const todayRecords = attendance.filter(a => a.date === today && (a.status === 'present' || a.status === 'late'));
    document.getElementById('presentToday').textContent = todayRecords.length;

    // Pending leave
    const pending = leaveRequests.filter(l => l.status === 'pending').length;
    document.getElementById('pendingLeave').textContent = pending;

    // Monthly payroll
    const currentMonth = '2026-08';
    const monthlyPayroll = payrollRecords
        .filter(r => r.month === currentMonth)
        .reduce((sum, r) => sum + (r.base + r.allowances - r.deductions), 0);
    document.getElementById('monthlyPayroll').textContent = formatCurrency(monthlyPayroll);

    // Recent leave
    renderRecentLeave();
}

function renderRecentLeave() {
    const container = document.getElementById('recentLeave');
    const recent = [...leaveRequests]
        .sort((a, b) => new Date(b.from) - new Date(a.from))
        .slice(0, 5);

    if (recent.length === 0) {
        container.innerHTML = '<div class="empty-state">No leave requests yet</div>';
        return;
    }

    container.innerHTML = recent.map(leave => `
        <div class="leave-item">
            <div class="leave-icon">🏖️</div>
            <div class="leave-info">
                <div class="leave-name">${getEmployeeName(leave.empId)} · ${leave.type} Leave</div>
                <div class="leave-date">${formatDate(leave.from)} → ${formatDate(leave.to)} · ${calcLeaveDays(leave.from, leave.to)} day(s)</div>
            </div>
            <span class="badge ${leave.status}">${leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}</span>
        </div>
    `).join('');
}

// ===== CHARTS =====
let deptChart = null;
let attendanceChart = null;

function initCharts() {
    const deptCtx = document.getElementById('deptChart');
    const attCtx = document.getElementById('attendanceChart');

    // Department distribution
    const deptCounts = {};
    employees.forEach(e => {
        deptCounts[e.dept] = (deptCounts[e.dept] || 0) + 1;
    });

    const deptColors = ['#2563eb', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'];

    if (deptChart) deptChart.destroy();
    deptChart = new Chart(deptCtx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(deptCounts),
            datasets: [{
                data: Object.values(deptCounts),
                backgroundColor: deptColors.slice(0, Object.keys(deptCounts).length),
                borderWidth: 2,
                borderColor: '#fff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: { size: 11 }
                    }
                }
            },
            cutout: '60%'
        }
    });

    // Attendance this week
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const presentData = [8, 9, 7, 9, 8];
    const lateData = [1, 0, 2, 1, 1];
    const absentData = [1, 1, 1, 0, 1];

    if (attendanceChart) attendanceChart.destroy();
    attendanceChart = new Chart(attCtx, {
        type: 'bar',
        data: {
            labels: days,
            datasets: [
                {
                    label: 'Present',
                    data: presentData,
                    backgroundColor: '#10b981',
                    borderRadius: 4
                },
                {
                    label: 'Late',
                    data: lateData,
                    backgroundColor: '#f59e0b',
                    borderRadius: 4
                },
                {
                    label: 'Absent',
                    data: absentData,
                    backgroundColor: '#ef4444',
                    borderRadius: 4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: { size: 11 }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        stepSize: 2
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// ===== INIT =====
function initDashboard() {
    populateDeptFilter();
    renderEmployees();
    renderAttendance();
    renderLeave();
    renderPayroll();
    renderProfile();
    updateOverview();
    setTimeout(initCharts, 100);
}

// ===== BOOT =====
document.addEventListener('DOMContentLoaded', () => {
    // Check remembered user
    const storedUser = localStorage.getItem('hrms_user');

    if (storedUser) {
        try {
            const user = JSON.parse(storedUser);
            document.getElementById('loginEmail').value = user.email || '';
        } catch (e) {
            // Ignore parse errors
        }
    }

    // Demo: show auth view first
    showAuth();
});