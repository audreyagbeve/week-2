// object

const student = {
    name: "Audrey",
    age: 24,
    isFemale: true,
    hobby: "reading",
    courses: ["Javascript", "Git", "HTML", "CSS"],
    action: function() {
        console.log(`${this.name} enjoys ${this.hobby}`)
    }
}

let number = 25.889373
console.log(number)
console.log(typeof number)
console.log(number.toFixed(2))

//Using the Math object
console.log(Math.ceil(number))
console.log(Math.floor(number))
console.log(Math.round(number))
console.log(Math.random().toFixed(0))
console.log(Math.round(Math.random() * 10))
console.log(Math.random() * 10 + 1) // generates a random number between 1 and 10
console.log(Math.floor(Math.random() * 12) + 1) // generates a random number between 1 and 12

//A function that can return a random character from your name. You enter your name and it logss a random character from it.
function randName(){
    let name = prompt("Enter your name")
    let isValid = !!name
    if (isValid) {
        let nameLength = name.length
        let randomIndex = Math.floor(Math.random() * nameLength)
        console.log(name[randomIndex])
    } else {
        console.log("Please enter a valid name")
    }
    
}   
randName()