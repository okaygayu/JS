var c= 300
let a = 300

if(true){
let a = 10
const b= 20            // curly braces hi scope h{}
// var c= 30
console.log("INNER: ", a);
}

// for (let i=0; i< array.length; i++){
//     const element = array[i];
// }

console.log(a);
// console.log(b);
// console.log(c);

function one(){
    const username = "gayatri"
    function two(){
        const website ="youtube"
       
    }
     console.log(website);
        two()
}
// one()

if(true){
    const username ="gayatri"
    if(username === "gayatri"){
        const website ="youtube"
        console.log(username + website);
    }
 }
console.log(username);
