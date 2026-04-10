let marks = 80;
let grade;

switch (true) {
    case (marks >= 70):
        grade = "b";
        break;
    case (marks >= 80):
        grade = "a";
        break;
    
    case (marks >= 50):
        grade = "c";
        break;
    default:
        grade = "d";
}

console.log("Grade:", grade);
