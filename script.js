
let students = [    
    {id: 1, name: "Asha", subject: "Computer Science", mark: 92},
    {id: 2, name: "Ravi", subject: "Mathematics", mark: 84}
];

function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "Needs practice";
}

function addStudent() {

    let id = Number(document.getElementById("id").value);
    let name = document.getElementById("name").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let markInput = document.getElementById("mark").value;
    let mark = Number(markInput);

    if (!Number.isInteger(id) || id <= 0 ||
        name === "" || subject === "" ||
        markInput === "" || !Number.isFinite(mark) ||
        mark < 0 || mark > 100) {

        alert("Enter valid student details");
        return;
    }

    if (students.some(s => s.id === id)) {
        alert("Student ID already exists");
        return;
    }

    let newStudent = {
        id: id,
        name: name,
        subject: subject,
        mark: mark
    };

    students.push(newStudent);

    alert("Student Added Successfully");

    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("mark").value = "";

    displayStudents();
    calculateStats();
}

function displayStudents(list = students) {

    let output = "";

    list.forEach(function(s) {

        output += `
            <p>
                ID: ${s.id} |
                Name: ${escapeHTML(s.name)} |
                Subject: ${escapeHTML(s.subject)} |
                Mark: ${s.mark} |
                Grade: ${getGrade(s.mark)}
                <button onclick="deleteStudent(${s.id})">
                    Delete
                </button>
            </p>
        `;
    });

    document.getElementById("records").innerHTML =
        output || "No records found";
}

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

function searchStudent() {

    let query = document.getElementById("search")
                      .value.trim().toLowerCase();

    let result = students.filter(function(s) {

        return s.name.toLowerCase().includes(query) ||
               s.subject.toLowerCase().includes(query);

    });

    displayStudents(result);
}

function deleteStudent(id) {

    students = students.filter(function(s) {
        return s.id !== id;
    });

    displayStudents();
    calculateStats();

    alert("Student Deleted Successfully");
}

function calculateStats() {

    let total = students.length;

    let sum = students.reduce(function(a, s) {
        return a + s.mark;
    }, 0);

    let average = total ? sum / total : 0;

    let highest = total
        ? Math.max(...students.map(s => s.mark))
        : 0;

    document.getElementById("stats").innerHTML = `
        Total Students: ${total}<br>
        Average Mark: ${average.toFixed(2)}<br>
        Highest Mark: ${highest}
    `;
}

function exportJSON() {

    let jsonText = JSON.stringify(students, null, 2);

    let blob = new Blob([jsonText], {
        type: "application/json"
    });

    let link = document.createElement("a");

    let url = URL.createObjectURL(blob);

    link.href = url;
    link.download = "students.json";

    link.click();

    URL.revokeObjectURL(url);
}

async function importJSON() {

    let file = document.getElementById("fileInput").files[0];

    if (!file) {
        alert("Please select a JSON file");
        return;
    }

    try {

        let text = await file.text();

        let records = JSON.parse(text);

        if (!Array.isArray(records) ||
            !records.every(s =>
                s &&
                Number.isInteger(s.id) &&
                s.id > 0 &&
                typeof s.name === "string" &&
                s.name.trim() !== "" &&
                typeof s.subject === "string" &&
                s.subject.trim() !== "" &&
                typeof s.mark === "number" &&
                Number.isFinite(s.mark) &&
                s.mark >= 0 &&
                s.mark <= 100
            ) ||
            new Set(records.map(s => s.id)).size !== records.length) {

            throw new Error("Invalid student data");
        }

        students = records;

        displayStudents();
        calculateStats();

        alert("File Imported Successfully");

    }
    catch(error) {

        alert("Invalid JSON file");

    }
}

function resetData() {

    students = [
        {id: 1, name: "Asha", subject: "Computer Science", mark: 92},
        {id: 2, name: "Ravi", subject: "Mathematics", mark: 84}
    ];

    document.getElementById("search").value = "";
    document.getElementById("fileInput").value = "";

    displayStudents();
    calculateStats();

    alert("Sample Data Restored");
}


displayStudents();
calculateStats();
