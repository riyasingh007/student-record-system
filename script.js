let students = JSON.parse(localStorage.getItem("students")) || [];

// Add Student
function addStudent(){

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let id = document.getElementById("id").value;
    let marks = document.getElementById("marks").value;

    if(name === "" || roll === "" || id === "" || marks === ""){
        alert("Fill all fields");
        return;
    }

    let student = {
        name: name,
        roll: roll,
        id: id,
        marks: marks
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    loadStudents();
}

// Load Student List
function loadStudents(){

    let list = document.getElementById("list");
    list.innerHTML = "";

    students.forEach((s, index)=>{

        let div = document.createElement("div");
        div.className = "card";
        div.innerText = s.name;

        div.onclick = function(){
            showDetails(index);
        };

        list.appendChild(div);
    });
}

// Show Details
function showDetails(index){

    let s = students[index];

    document.getElementById("details").innerHTML = `
    <b>Name:</b> ${s.name} <br>
    <b>Roll No:</b> ${s.roll} <br>
    <b>ID:</b> ${s.id} <br>
    <b>Marks:</b> ${s.marks}
    `;
}

// Load on start
loadStudents();