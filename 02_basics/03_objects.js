// singleton
// Object.create

//object literals

const mySym = Symbol("key1")

const JsUser = {
    name:"gayatri",
    "full name":"gayatri kumari",
    [mySym]:"mykey1",
    age: 22,
    location: "ranchi",
    email: "gayatrigoogle.com",
    isLoggedIn: false,
    lastLoginDays: ["monday", "saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"])
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])

JsUser.email ="gayatri@chatgpt.com"
Object.freeze(JsUser)
JsUser.email="gayatri@microsoft.com"
// console.log(JsUser);

JsUser.greeting= function(){
    // console.log("Hello JS user");

}

JsUser.greetingTwo= function(){
    // console.log(`Hello JS user, ${this.name}`);

}


// console.log(JsUser.greeting());
// console.log(JsUser.greetingTwo ());

const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "gayatri"

}
// course.courseInstructor

const {courseInstructor: instructor} = course
// console.log(courseInstructor);
console.log(instructor);

// const navbar = ({company}) => {
                                       //curly braces h eska mtlb destructure kiya ja rha
// }
//  navbar(company= "gayatri")

// {
//     "name": "gayatri",
//     "coursename": "js in hindi",
//     "price": "free"
// }

