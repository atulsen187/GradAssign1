let student = [
    { name: "Surya", roll_no: 12, Marks: 90 },
    { name: "Shanker", roll_no: 11, Marks: 76 },
    { name: "Shena", roll_no: 13, Marks: 71 },
    { name: "Khushi", roll_no: 14, Marks: 78 },
    { name: "Poonam", roll_no: 18, Marks: 48 },
    { name: "Arvind", roll_no: 19, Marks: 22 },
    { name: "Durga", roll_no: 20, Marks: 33},
    { name: "Prabhat", roll_no: 21, Marks: 67 },
    { name: "Mangal;", roll_no: 22, Marks: 10 },
];

student.forEach(s => {
    console.log(`Name: ${s.name}, Roll No: ${s.roll_no}, Marks: ${s.Marks}`);
    Student(s.Marks);
});


function Student(marks) {
    if (marks < 0 && marks > 100) {
        console.log("Invalid Input");
    } else {
        if (marks >= 90) {
            console.log("Grade: A+");
        } else if (marks >= 75) {
            console.log("Grade: A");
        } else if (marks >= 60) {
            console.log("Grade: B");
        } else if (marks >= 45) {
            console.log("Grade: C");
        } else if (marks >= 33) {
            console.log("Grade: D");
        } else {
            console.log("Grade: F");
        }

        let result = (marks >= 33) ? "Pass ✅" : "Fail ❌";
        console.log("Result:", result);
    }
    console.log("-------------------");
}