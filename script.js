// ======================
// LOGIN SYSTEM
// ======================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const studentId = document.getElementById("studentId").value;
        const password  = document.getElementById("password").value;
        const errorEl   = document.getElementById("error-message");

        if (studentId === "STU2024001" && password === "Pass@123") {
            localStorage.setItem("loggedIn", "true");
            const btn = loginForm.querySelector(".login-btn");
            btn.innerHTML = `<span>Opening Gallery…</span>`;
            btn.style.background = "var(--gold)";
            btn.style.color      = "var(--ink)";
            setTimeout(() => window.location.href = "dashboard.html", 600);
        } else {
            errorEl.innerText = "— Invalid credentials. Please try again.";
            const box = loginForm.closest(".login-box") || loginForm;
            box.style.animation = "shake 0.35s ease";
            setTimeout(() => box.style.animation = "", 400);
        }
    });
}

// ======================
// LOGOUT
// ======================

function logout() {
    localStorage.removeItem("loggedIn");
}

// ======================
// STUDENT MANAGEMENT
// ======================

let students = JSON.parse(localStorage.getItem("students")) || [];

const studentForm = document.getElementById("studentForm");

if (studentForm) {
    displayStudents();

    studentForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const student = {
            id:         Date.now(),
            name:       document.getElementById("name").value,
            roll:       document.getElementById("roll").value,
            email:      document.getElementById("email").value,
            department: document.getElementById("department").value,
            semester:   document.getElementById("semester").value
        };

        students.push(student);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents();
        studentForm.reset();

        flashConfirm(studentForm.querySelector(".add-btn"), "Enrolled ✦");
    });
}

function displayStudents() {
    const tableBody = document.querySelector("#studentTable tbody");
    if (!tableBody) return;

    if (students.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding:40px 0;
                    font-family:var(--font-display); font-style:italic;
                    color:var(--ink-muted); font-size:1rem;">
                    No artists enrolled yet.
                </td>
            </tr>`;
        return;
    }

    tableBody.innerHTML = "";
    students.forEach((student, i) => {
        const row = document.createElement("tr");
        row.style.animationDelay = `${i * 40}ms`;
        row.innerHTML = `
            <td><span style="font-family:var(--font-display);font-size:1rem;">${student.name}</span></td>
            <td><span style="font-size:12px;letter-spacing:0.06em;color:var(--ink-muted);">${student.roll}</span></td>
            <td style="font-size:13px;color:var(--ink-soft);">${student.email}</td>
            <td>
                <span style="font-size:9px;letter-spacing:0.15em;text-transform:uppercase;
                    color:var(--gold-dim);border:1px solid var(--gold-light);
                    padding:3px 9px;background:rgba(201,168,76,0.05);">
                    ${student.department}
                </span>
            </td>
            <td style="font-size:13px;color:var(--ink-muted);">${student.semester}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${student.id})">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${student.id})">Remove</button>
            </td>`;
        tableBody.appendChild(row);
    });
}

function deleteStudent(id) {
    students = students.filter(s => s.id !== id);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (!student) return;

    document.getElementById("name").value       = student.name;
    document.getElementById("roll").value       = student.roll;
    document.getElementById("email").value      = student.email;
    document.getElementById("department").value = student.department;
    document.getElementById("semester").value   = student.semester;

    deleteStudent(id);

    document.querySelector(".form-container")
        .scrollIntoView({ behavior: "smooth", block: "start" });

    const btn = document.querySelector("#studentForm .add-btn span");
    if (btn) btn.innerText = "Update Registry";
}

// ======================
// COURSE MANAGEMENT
// ======================

let courses = JSON.parse(localStorage.getItem("courses")) || [];

const courseForm = document.getElementById("courseForm");

if (courseForm) {
    displayCourses();

    courseForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const course = {
            id:         Date.now(),
            courseCode: document.getElementById("courseCode").value,
            courseName: document.getElementById("courseName").value,
            faculty:    document.getElementById("faculty").value,
            credits:    document.getElementById("credits").value,
            schedule:   document.getElementById("schedule").value,
            room:       document.getElementById("room").value
        };

        courses.push(course);
        localStorage.setItem("courses", JSON.stringify(courses));
        displayCourses();
        courseForm.reset();

        flashConfirm(courseForm.querySelector(".add-btn"), "Catalogued ✦");
    });
}

function displayCourses() {
    const tableBody = document.querySelector("#courseTable tbody");
    if (!tableBody) return;

    if (courses.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:40px 0;
                    font-family:var(--font-display); font-style:italic;
                    color:var(--ink-muted); font-size:1rem;">
                    No courses catalogued yet.
                </td>
            </tr>`;
        return;
    }

    tableBody.innerHTML = "";
    courses.forEach((course, i) => {
        const row = document.createElement("tr");
        row.style.animationDelay = `${i * 40}ms`;
        row.innerHTML = `
            <td><span style="font-size:12px;letter-spacing:0.08em;color:var(--ink-muted);">${course.courseCode}</span></td>
            <td><span style="font-family:var(--font-display);font-size:1rem;">${course.courseName}</span></td>
            <td style="font-size:13px;color:var(--ink-soft);">${course.faculty}</td>
            <td style="text-align:center;font-family:var(--font-display);font-size:1.1rem;">${course.credits}</td>
            <td style="font-size:13px;color:var(--ink-muted);">${course.schedule}</td>
            <td style="font-size:13px;color:var(--ink-muted);">${course.room}</td>
            <td>
                <button class="edit-btn" onclick="editCourse(${course.id})">Edit</button>
                <button class="delete-btn" onclick="deleteCourse(${course.id})">Remove</button>
            </td>`;
        tableBody.appendChild(row);
    });
}

function deleteCourse(id) {
    courses = courses.filter(c => c.id !== id);
    localStorage.setItem("courses", JSON.stringify(courses));
    displayCourses();
}

function editCourse(id) {
    const course = courses.find(c => c.id === id);
    if (!course) return;

    document.getElementById("courseCode").value = course.courseCode;
    document.getElementById("courseName").value = course.courseName;
    document.getElementById("faculty").value    = course.faculty;
    document.getElementById("credits").value    = course.credits;
    document.getElementById("schedule").value   = course.schedule;
    document.getElementById("room").value       = course.room;

    deleteCourse(id);

    document.querySelector(".form-container")
        .scrollIntoView({ behavior: "smooth", block: "start" });

    const btn = document.querySelector("#courseForm .add-btn span");
    if (btn) btn.innerText = "Update Collection";
}

// ======================
// HELPERS
// ======================

function flashConfirm(btn, label) {
    if (!btn) return;
    const span = btn.querySelector("span") || btn;
    const original = span.innerText;
    span.innerText = label;
    btn.style.background    = "var(--gold)";
    btn.style.color         = "var(--ink)";
    btn.style.borderColor   = "var(--gold)";
    setTimeout(() => {
        span.innerText          = original;
        btn.style.background    = "";
        btn.style.color         = "";
        btn.style.borderColor   = "";
    }, 1500);
}

// Add shake keyframe dynamically
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `
    @keyframes shake {
        0%,100% { transform: translateX(0); }
        20%      { transform: translateX(-8px); }
        40%      { transform: translateX(8px); }
        60%      { transform: translateX(-5px); }
        80%      { transform: translateX(5px); }
    }`;
document.head.appendChild(shakeStyle);