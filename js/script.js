//Accessing arrays
// const name = "Constantine"
// console.log(typeof(name))
// console.log(name.split()) //Split converts a string into an array. By default, it splits the string by commas. If you want to split the string by a specific character, you can pass that character as an argument to the split() method. For example, if you want to split the string by spaces, you can use name.split(" ").
// console.log(name.split(""))

let sentence = "I am a girl" 
console.log(typeof(sentence))//This is a string
console.log("I am a girl") 
// console.log(sentence.split())
// console.log(sentence.split("")) 
// console.log(sentence.split(" "))

//Combining arrays and loops
//Print an array of numbers from 1 to 50
let num = []
for(let i = 1; i<=50; i++){
    num.push(i)
}
console.log(num)

let numbers = []
let i = 1
while(i<=50){
    numbers.push(i)
    i++
}
console.log(numbers)

let nums = []
let j = 1
do{
    nums.push(j)
    j++
}while(j<=50)
console.log(nums)

//Challenge 2 Print from 50 to 1 without changing the for loop
let num2 = []
for(let i= 1; i<=50; i++){
    num2.unshift(i) //unshift adds an element to the beginning of an array
}
console.log(num2)