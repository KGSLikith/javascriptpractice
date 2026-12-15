
// Static student data
let students = [
    {
        name: "Likith",
        marks: [90, 85, 95, 80, 90]
    },
    {
        name: "Sai",
        marks: [75, 80, 70, 85, 90]
    },
    {
        name: "Kumar",
        marks: [60, 75, 80, 70, 65]
    }
];
let subjects = ["Python", "JavaScript", "SQL", "HTML", "CSS"];
function calculateTotal(marks) {
    let total = 0;
    for (let i = 0; i < marks.length; i++) {
        total = total + marks[i];
    }
    return total;
}
function calculatePercentage(total) {
    return (total / 500) * 100;
}
function checkResult(marks) {
    for (let i = 0; i < marks.length; i++) {

        if (marks[i] < 35) {
            return "FAIL";
        }
    }

    return "PASS";
}
for (let i = 0; i < students.length; i++) {

    let total = calculateTotal(students[i].marks);
    let percentage = calculatePercentage(total);
    let result = checkResult(students[i].marks);

    console.log("\nStudent Name:", students[i].name);

    for (let j = 0; j < subjects.length; j++) {
        console.log(subjects[j] + ":", students[i].marks[j]);
    }

    console.log("Total Marks:", total);
    console.log("Percentage:", percentage + "%");
    console.log("Result:", result);
}
let highest = students[0];

for (let i = 1; i < students.length; i++) {

    let currentTotal = calculateTotal(students[i].marks);
    let highestTotal = calculateTotal(highest.marks);

    if (currentTotal > highestTotal) {
        highest = students[i];
    }
}

console.log("\n CLASS TOPPER");
console.log("Name:", highest.name);
console.log("Total:", calculateTotal(highest.marks));
console.log("Percentage:", calculatePercentage(calculateTotal(highest.marks)) + "%");
