const user = {
    username: "gayatri",
    price: 500,            //current context ko refer krta h

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this);
    }
}

// user.welcomeMessage()
// user.username ="gauri"
// user.welcomeMessage()

// console.log(this);

function chai(){
    let username = "gayatri"
    console.log(this.username);
}
chai()

// const chai = function(){
//     let username = " gayatri"
//     console.log(this.username);
// }

const chai = () => {
    let username = " gayatri"
    console.log(this);
}
// chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2                   //curly braces rhega tb hi return likhna h
// }

// const addTwo = (num1, num2) =>   num1 + num2

// const addTwo = (num1, num2) =>  ( num1 + num2)

const addTwo = (num1, num2) =>  ({username:"gayatri"})


console.log(addTwo(3,4))

// const myArray = [2,5,3,7,8]
// myArray.forEach()