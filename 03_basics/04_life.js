//Immediately Invoked Funcion Expressions (IIFE)

(function chai(){
    console.log(`DB CONNECTED`);
})();

( (name) => {
    console.log(`DB CONNECTED TWO`);
} )('gayatri')

