let students = [
    { id: 101, name: "Arun", course: "BCA", mark: 85 },
    { id: 102, name: "Meera", course: "BBA", mark: 45 },
    { id: 103, name: "Rahul", course: "BCom", mark: 75 },
    { id: 104, name: "Anu", course: "BSc", mark: 35 },
    { id: 105, name: "John", course: "BCA", mark: 50 }
];

let container = document.getElementById("studentContainer");

students.forEach((student) => {

    let status;
    let statusClass;

    if (student.mark >= 50) {
        status = "Passed";
        statusClass = "passed";
    } else {
        status = "Failed";
        statusClass = "failed";
    }

    container.innerHTML += `
        <div class="card">
            <h2>${student.name}</h2>
            <p>ID: ${student.id}</p>
            <p>Course: ${student.course}</p>
            <p>Mark: ${student.mark}</p>
            <p>Status: <span class="${statusClass}">
                ${status}
            </span></p>
        </div>
    `;

});