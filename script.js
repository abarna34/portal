// Save and redirect
function generateAndRedirect() {
    let name = document.getElementById("stuName").value;
    let roll = document.getElementById("stuRoll").value;
    let dept = document.getElementById("stuDept").value;

    if (name && roll && dept) {
        let student = { id: Date.now(), name, roll, dept };
        let students = JSON.parse(localStorage.getItem("allStudents") || "[]");
        students.push(student);
        localStorage.setItem("allStudents", JSON.stringify(students));
        window.location.href = "profile.html";
    } else {
        alert("Please fill all details!");
    }
}

// Display profiles
function displayProfiles() {
    let container = document.getElementById("profileContainer");
    let students = JSON.parse(localStorage.getItem("allStudents") || "[]");

    if (students.length === 0) {
        container.innerHTML = "<h2 style='color:#1a0461;'>No Profiles Found!</h2>";
        return;
    }

    container.innerHTML = students.map((s, index) => `
        <div class="profile-card">
            <div class="avatar">👤</div>
            <h3>${s.name}</h3>
            <p><strong>Roll No:</strong> ${s.roll}</p>
            <p><strong>Dept:</strong> ${s.dept}</p>
            <button class="delete-btn" onclick="deleteProfile(${index})">Delete Profile</button>
        </div>
    `).join('');
}

// Delete profile
function deleteProfile(index) {
    if(confirm("Are you sure you want to delete this profile?")) {
        let students = JSON.parse(localStorage.getItem("allStudents") || "[]");
        students.splice(index, 1);
        localStorage.setItem("allStudents", JSON.stringify(students));
        displayProfiles();
    }
}
