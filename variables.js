let present = 0;
let absent;
let students_total = 60;

function calculateAbsent() {
    absent = students_total - present;
}

calculateAbsent();

console.log("Class A: 60 Students");

if(present === 1) {
    console.log(present + " student is present.");
    console.log(absent + " students are absent.");
} else if (absent === 1){
    console.log(present + " students are present.");
    console.log(absent + " is absent.");
} else if (present === 0) {
    console.log("All students are absent!");
} else if (absent === 0) {
    console.log("All students are present!");
} else {
    console.log(present + " students are present.");
    console.log(absent + " students are absent.");
}

