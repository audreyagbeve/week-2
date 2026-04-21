function gradeChecker(){
    let score = parseFloat(prompt("Enter your score:"));
    let isValid
    if (score >= 0 && score <= 100){
        isValid = true
    } else{
        isValid = false
    }

    if (isValid){
        if (score >= 70){
            alert("You got an A!")
        } else if (69 >= score && score >= 60){
            alert("You got a B")
        } else if (60 > score && score >= 50){
            alert("You got a C")
        } else if (50 > score && score >= 45){
            alert("You got a D")
        } else if (45 > score && score >= 40){
            alert("You got an E")
        } else {alert("You got an F")}
    } else {
        alert("Invalid score. Please enter a number between 0 and 100.")
    }
}
gradeChecker()
