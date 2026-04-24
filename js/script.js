//Accessing arrays
// const name = "Constantine"
// console.log(typeof(name))
// console.log(name.split()) //Split converts a string into an array. By default, it splits the string by commas. If you want to split the string by a specific character, you can pass that character as an argument to the split() method. For example, if you want to split the string by spaces, you can use name.split(" ").
// console.log(name.split(""))

// let sentence = "I am a girl" 
// console.log(typeof(sentence))//This is a string
// console.log("I am a girl") 
// // console.log(sentence.split())
// // console.log(sentence.split("")) 
// // console.log(sentence.split(" "))

// //Combining arrays and loops
// //Print an array of numbers from 1 to 50
// let num = []
// for(let i = 1; i<=50; i++){
//     num.push(i)
// }
// console.log(num)

// let numbers = []
// let i = 1
// while(i<=50){
//     numbers.push(i)
//     i++
// }
// console.log(numbers)

// let nums = []
// let j = 1
// do{
//     nums.push(j)
//     j++
// }while(j<=50)
// console.log(nums)

// //Challenge 2 Print from 50 to 1 without changing the for loop
// let num2 = []
// for(let i= 1; i<=50; i++){
//     num2.unshift(i) //unshift adds an element to the beginning of an array
// }
// console.log(num2)

//Print an array containing even numbers from 0 to 100
let evenNumbers = []
for(let i =0; i<=100; i++){
    if(i % 2 === 0){
        evenNumbers.push(i)
    }
}
console.log(evenNumbers)

//Print an array containing numbers divisible by 7 from 0 to 100
let div7 = []
for(let i =0; i<=100; i++){
    if(i % 7 === 0){
        div7.push(i)
    }
}
console.log(div7)

/*Print an array of numbers from 0 to 100.
If a number is divisible by 3, print "Fizz" instead of the number.
If a number is divisible by 5, print "Buzz" instead of the number.
If a number is divisible by both 3 and 5, print "FizzBuzz" instead of the number.*/ 
let fizzBuzz = []
for (let i = 0; i<=100; i++){
    if(i%3===0 && i%5===0){
        fizzBuzz.push("FizzBuzz")
    }else if (i%3===0){
        fizzBuzz.push("Fizz")
    }else if (i%5===0){
        fizzBuzz.push("Buzz")
    }else{
        fizzBuzz.push(i)
    }
}
console.log(fizzBuzz)