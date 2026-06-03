
function sayMyName(){
console.log("G");
console.log("A");
console.log("Y");
console.log("A");
console.log("T");
console.log("R");
console.log("I");
}

// sayMyName()

// function addTwoNumbers(number1, number2){
//  console.log (  number1 + number2);
// }
function addTwoNumbers(number1, number2){
    // let result = number1 + number2

    // console.log("gayatri");

    // return result
    return number1+number2
}
const result = addTwoNumbers(3,4)
// console.log("Result: ", result);

function loginUserMessage(username = "gauri"){
    if(!username){
    // if(username === undefined){
console.log("Please enter a username");
return
    }
    return `${username} just logged in` 
}

// console.log(loginUserMessage("gayatri"))
// console.log(loginUserMessage("gayatri"))
function calculateCarPrice(...num1){
return num1
}
// console.log(calculateCarPrice(200, 400, 500))

const user = {
    username: "gayatri",
    price: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);

}
//handleObject(user)
handleObject({
    username: "gauri",
    price:  399
})

const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}
console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200, 400, 500, 100000]));