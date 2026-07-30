let present = 0;
let absent;
let studentsTotal = 60;
let section = "Class A"

function calculateAbsent() {
    absent = studentsTotal - present;
}

calculateAbsent();

console.log(section + ": 60 Students");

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

let isSunny = true;

if (!isSunny) {
    console.log("It is CLOUDY!")
} else {
    console.log("It is SUNNY!")
}