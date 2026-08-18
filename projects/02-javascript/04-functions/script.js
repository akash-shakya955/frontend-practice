
function greet() {
    console.log("Hello JavaScript");

}

greet()


function greetUser(name) {
    console.log("Hello", name);

}

greetUser("Akash")
greetUser("Rahul")
greetUser("Ankit")



function add(a, b) {
    console.log(a + b);

}

add(10, 5)
add(2, 5)
add(10, 15)


function multiply(a, b) {
    return a * b
}

let result = multiply(5, 10);

console.log(result);


function square(num) {
    return num * num;
}

console.log(square(5));
console.log(square(10));


const addNum = function (a, b) {
    return a + b
}

console.log(addNum(10, 20));


const subtract = function (a, b) {
    return a - b
}

console.log(subtract(10, 5));
console.log(subtract(20, 18));


const multiplyNums = function (a, b) {
    return a * b
}

console.log(multiplyNums(5, 10));


const greets = function(name){
    return `Hello ${name}`
}

console.log(greets("Akash"));
console.log(greets("Sanjay"));


const subtracts =(a, b) => {
    return a - b;
}

console.log(subtracts(10, 5));


const cube = (num) => num * num * num;

console.log(cube(2));
console.log(cube(3));


// *************************************** Default Parameters ****************************


function greett(name = "Guest"){
    console.log(`Hello ${name}`);
    
}
greett("Akash")
greett()


function adds(a = 0, b = 0){
    return a + b;
}

console.log(adds(5, 10));
console.log(adds(10));
console.log(adds());


// ****************************** Rest Parameters ... ***************************


function addPara(...numbers){
    console.log(numbers);
    
}

addPara(10, 20, 30, 40, 50);


function addSumNum(...numbers){
    let sum = 0;

    for (const num of numbers) {
        sum = sum + num;
    }

    return sum;
}

console.log(addSumNum(10, 20));
console.log(addSumNum(10, 20, 30));



// ********************************* function declaration  → hoisting works *****************************************

greetLang();

function greetLang(){
    console.log("Hello JavaScript");
    
}

console.log(addNumber(10, 10));

function addNumber(a, b){
    return a + b;
}



// *********************** function expression   → not works *****************************


// console.log(addsomeNum(30, 20));

// const addsomeNum = function(a, b){
//     return a + b;
// }


const addsomeNum = function(a, b){
    return a + b;
}

console.log(addsomeNum(30, 20));




//  ******************************** Callback Function ********************************


function greeName(name){
    console.log("Hello", name);
    
}

function processUser(Callback){
    Callback("Akash")
}

processUser(greeName);


// *****************************  Higher-Order Function **********************************


  function greetNam(name){
    return `Hello ${name}`;
  }

  function processUsers(Callback){
    return Callback("Akash");
  }

  let results = processUsers(greetNam);

  console.log(results);
  


//   ***************************************** Closure ***************************************


function outer(){

    let name = "Akash";

    function inner(){
        console.log(name);
        
    }

    return inner;
}


const resiltt = outer();

resiltt();



function counter(){

    let count = 0;
    
    return function (){
        count ++;

        console.log(count);
    }
}

const increment = counter()

increment()
increment()
increment()
increment()
increment();


// ************************* IIFE :- Immediately Invoked Function Expression ****************


(function () {
    console.log("Hello JavaScript");
    
})();


(function (name) {
    console.log(`Hello ${name}`);
    
})("Akash");


const Result = (function (a, b){
    return a + b;
})(10, 20)

console.log(Result);




// ******************************** this keyword with normal function ********************************


const person = {
    name: "Akash",

    greet() {
        console.log("Normal", this.name);
        
    }
};

person.greet();


const student = {
    name: "Akash",
    age: 23,

    showDetails: function () {
        console.log(this.name);
        console.log(this.age);
        
    }
};

student.showDetails();



// *********************** this with Arrow Function ***********************************


const person2 = {

    name: "Rahul",

    greet: () => {
        console.log("Arrow", this.name);
        
    }
};

person2.greet();




// ***************************************************************************************


const user = {
    name: "Akash Shakya",

    greet() {
        console.log(this.name);
        
    }
};

user.greet();



const user1 = {
    
    name: "Akash",

    greet: function () {
        console.log(this.name);
        
    }
};


const user2 = {

    name: "Rahul",
    greet: user1.greet
};

user1.greet();
user2.greet();


const users = {
    name: "Akash",

    greet: () => {
        console.log(this.name);
        
    }
};

users.greet();


// ************************************************************************************

const personalCall = {
    name: "Akash"
};

function introduce(age, city){
    console.log(`my name is ${this.name}`);
    console.log(`i am ${age} years old`);
    console.log(`i live in ${city}`); 
    
};


introduce.call(personalCall, 25, "Bangalore");



const personalApply = {
    name: "Akash"
};


function showInfo(age, city, profession){
    console.log(`Name: ${this.name}`);
    console.log(`Age: ${age}`);
    console.log(`City: ${city}`);
    console.log(`Profession: ${profession}`);
      
};

showInfo.apply(personalApply, [25, "Bangalore", "Full Stack Developer"]);


// ************************************************************************************


const userr = {
    name: "Akash"
};

function greet(age){
    console.log(`my name is ${this.name}`);
    console.log(`my age is ${age}`);

}

const newGreet = greet.bind(userr, 25);

newGreet();


// ********************************************************************************************


function calculateSquare (square) {
    return square * square;
}

console.log(calculateSquare(5));
console.log(calculateSquare(7));
console.log(calculateSquare(10));


const addNums = 0;

function findMax(...num){

    return Math.max(...num);
}

console.log(findMax(10, 20, 30, 40, 50, 70, 80));

