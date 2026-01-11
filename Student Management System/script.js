
let students = [];
let editIndex = null;

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

// Handle form submission

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const grade = document.getElementById("grade").value;

    if (editIndex === null) {
        students.push({ name, age, grade });
    } else {
        students[editIndex] = { name, age, grade };
        editIndex = null;
        form.querySelector("button").innerText = "Add Student";
    }

    form.reset();
    displayStudents();
});

// Function to display students in the table

function displayStudents() {
    studentList.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.grade}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;

        studentList.appendChild(row);
    });
}

// Function to edit a student

function editStudent(index) {
    document.getElementById("name").value = students[index].name;
    document.getElementById("age").value = students[index].age;
    document.getElementById("grade").value = students[index].grade;

    editIndex = index;
    form.querySelector("button").innerText = "Update Student";
}

// Function to delete a student

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}
