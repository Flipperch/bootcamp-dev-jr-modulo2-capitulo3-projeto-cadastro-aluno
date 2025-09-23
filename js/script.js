//Phone Mask
$("#inputPhone").mask("(99) 99999-9999");

//Students Data Array
var students = [
    {
        id: 1,
        name: "Carla Perez",
        email: "carlaperez@email.com",
        phone: "(15) 91111-1111",
        idCurse: 1,
        period: 1
    },
    {
        id: 2,
        name: "Sérgio Perez",
        email: "sergioperez@email.com",
        phone: "(15) 92222-2222",
        idCurse: 2,
        period: 2
    },
    {
        id: 3,
        name: "Mario Perez",
        email: "marioerez@email.com",
        phone: "(15) 93333-3333",
        idCurse: 3,
        period: 3
    },
];

//Curses Data Array
var curses = [
    { id: 1, name: "Angular" },
    { id: 2, name: "HTML" },
    { id: 3, name: "Java" }
];

//OnLoad
loadCurses();
loadStudents();

//Load all curses and populate selectCurse
function loadCurses() {
    var select = document.getElementById("selectCurse");
    for (var i = 0; i < curses.length; i++) {
        var option = document.createElement("option");
        option.value = curses[i].id;
        option.text = curses[i].name;
        select.appendChild(option);
    }
}

//Load all students
function loadStudents() {
    for (let student of students) {
        addNewRow(student);
    }
}

//Save new student
function save() {
    var student = {
        id: students.length + 1,
        name: document.getElementById("inputName").value,
        email: document.getElementById("inputEmail").value,
        phone: document.getElementById("inputPhone").value,
        idCurse: document.getElementById("selectCurse").value,
        period: getSelectedRadioValue("radioPeriod").value
    };
    addNewRow(student);
    students.push(student);
    document.getElementById("studentForm").reset();
}

//Get selected radio button
function getSelectedRadioValue(name) {
    var radios = document.getElementsByName(name);
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            return radios[i];
        }
    }
    return null;
}

//Add new row
function addNewRow(student) {
    var table = document.getElementById("studentsTable");

    var newRow = table.insertRow();

    //Insert student id
    var idNode = document.createTextNode(student.id);
    newRow.insertCell().appendChild(idNode);

    //Insert student name
    var nameNode = document.createTextNode(student.name);
    newRow.insertCell().appendChild(nameNode);

    //Insert student email
    var emailNode = document.createTextNode(student.email);
    var cell = newRow.insertCell();
    cell.className = 'd-none d-md-table-cell'; //Responsive
    cell.appendChild(emailNode);

    //Insert student phone
    var phoneNode = document.createTextNode(student.phone);
    cell = newRow.insertCell();
    cell.className = 'd-none d-md-table-cell'; //Responsive
    cell.appendChild(phoneNode);

    //Insert student idCurse
    var curseNode = document.createTextNode(curses[student.idCurse - 1].name);
    cell = newRow.insertCell();
    cell.className = 'd-none d-md-table-cell'; //Responsive
    cell.appendChild(curseNode);

    //Insert student period
    var periodNode = "";
    if (student.period == 1) {
        periodNode = document.createTextNode("Manhã");
    } else if (student.period == 2) {
        periodNode = document.createTextNode("Tarde");
    } else if (student.period == 3) {
        periodNode = document.createTextNode("Noite");
    }
    cell = newRow.insertCell();
    cell.className = 'd-none d-md-table-cell'; //Responsive
    cell.appendChild(periodNode);
}