// Simple beginner-level birthday reminder

// List of students
var students = [
    { name: "Rahul", dob: "2004-11-28" },
    { name: "Anita", dob: "2004-02-21" },
    { name: "Vijay", dob: "2004-11-28" }
];

function checkBirthday() {
    var today = new Date();
    var day = today.getDate();
    var month = today.getMonth() + 1;

    var message = "";
    var found = false;

    for (var i = 0; i < students.length; i++) {
        var d = new Date(students[i].dob);
        var dDay = d.getDate();
        var dMonth = d.getMonth() + 1;

        if (dDay == day && dMonth == month) {
            message += "Today is " + students[i].name + "'s Birthday!<br>";
            found = true;
        }
    }

    if (!found) {
        message = "No birthdays today.";
    }

    document.getElementById("output").innerHTML = message;
}