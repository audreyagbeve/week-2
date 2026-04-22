//Loops - Repeated action

// // WHILE LOOP

// let num = 10
// while (num >= 1){
//     console.log(num)
//     num--
// }
// console.log(num)

// //DO WHILE LOOP

// let count = 0
// do{
//     console.log(count)
//     count+=2
// } while(count <= 20)

// // FOR LOOP

// for(let i = 0; i <10; i++){
//     console.log(i)
// }

//Challenge - Print 1-50 using the for loop

// for(let i = 1; i<=50; i++){
//     console.log(i)
// }

//ARRAYS
//A non-primitive data type that can hold multiple values
const myArray = ["a", "b", "c", "d", "e"] //the index is the position of a vlue in an array, it starts at 0
console.log(myArray[3]) //accessing the value at index 3, which is "d"
console.log(myArray[myArray.length - 1]) //accessing the last value in the array, which is "e"
console.log(myArray)
console.log(myArray.length) //length is a property of an array that tells us how many values are in the array
myArray.push("f")
console.log(myArray)
console.log(myArray.length)
myArray.pop() //removes the last value in the array
console.log(myArray)
myArray.unshift("z") //adds a value to the beginning of the array
console.log(myArray)
myArray.shift() //removes the first value in the array
console.log(myArray)