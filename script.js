// console.log("HELLO BEAUTY");
// var a=10;
// var b=20
// console.log(a+e);


// let b = 200;
// {
//     let c=500;
//     console.log(c);
// }
// let c = 600;
// console.log(c);

/*************************************************
* JAVASCRIPT BASIC REFERENCE MATERIAL DAY - 1
*************************************************/

/* =================================================
1. COMMENTS
================================================= */

// Single-line comment

/*
Multi-line comment
Used to explain code blocks
*/

/* =================================================
2. VARIABLES (var, let, const)
================================================= */

/*
var → Function scoped (old way, avoid using)
let → Block scoped (recommended)
const → Block scoped, value cannot be reassigned
*/

var oldValue = 100;
let currentValue = 200;
const fixedValue = 300;

// Block scope example
{
var oldValue = 500; // Overrides previous var value
let blockValue = 600; // Exists only inside block
const blockConst = 700; // Exists only inside block
}

oldValue = 800; // Allowed
currentValue = 900; // Allowed
// fixedValue = 1000; // Error: Cannot reassign const

console.log(oldValue);
console.log(currentValue);
console.log(fixedValue);

/* =================================================
3. DATA TYPES
================================================= */

/* 1. Number */
let integerNumber = 10;
let decimalNumber = 10.5;

console.log(integerNumber, typeof integerNumber);
console.log(decimalNumber, typeof decimalNumber);

/* 2. String */
let collegeName = "BIT";

let grade = 'A';

console.log(collegeName, typeof collegeName);
console.log(grade, typeof grade);

/* 3. Boolean */
let isPassed = true;
console.log(isPassed, typeof isPassed);

/* 4. Null */
let emptyValue = null;
console.log(emptyValue, typeof emptyValue); // object (JS bug)

/* 5. Undefined */
let notAssigned;
console.log(notAssigned, typeof notAssigned);

/* 6. BigInt */
let phoneNumber = BigInt(9876543210987654);
console.log(phoneNumber, typeof phoneNumber);

/* =================================================
4. OPERATORS
================================================= */

/* Arithmetic Operators */
let num1 = 20;
let num2 = 10;

console.log(num1 + num2); // Addition
console.log(num1 - num2); // Subtraction
console.log(num1 * num2); // Multiplication
console.log(num1 / num2); // Division
console.log(num1 % num2); // Modulus
console.log(2 ** 3); // Exponent

/* Assignment Operator */
num1 += num2;
console.log("Updated num1:", num1);

/* Comparison Operators */
let a = 30, b = 20;

console.log(a > b);
console.log(a < b);
console.log(a >= b);
console.log(a <= b);
console.log(a == b); // Value comparison
console.log(a === b); // Value + type comparison

console.log('10' == 10); // true
console.log('10' === 10); // false

/* Logical Operators */
console.log(a > b && a == b);
console.log(a > b || a == b);
console.log(!(a > b));

/* Bitwise Operators */

console.log(a & b);
console.log(a | b);
console.log(a ^ b);
console.log(~a);
console.log(a << 1);
console.log(a >> 1);

/* =================================================
5. TYPE COERCION (INTERVIEW IMPORTANT)
================================================= */

console.log((1 + 2) * (3 - 1) / 2);
console.log(10 + '5'); // "105"
console.log(10 - '5'); // 5
console.log(10 * '10'); // 100
console.log('10' * '5'); // 50
console.log(1 == true); // true

/* =================================================
6. USER INPUT (Browser Only)
================================================= */

// let userName = prompt("Enter your name");
// alert("Welcome " + userName);

// let x = Number(prompt("Enter number 1"));
// let y = Number(prompt("Enter number 2"));
// console.log("Sum:", x + y);

/* =================================================
7. CONDITIONAL STATEMENTS
================================================= */

/* if - else */
let age = 20;
let partyName = "tvk";

if (age < 18 && partyName === "tvk") {
console.log("Not Eligible to Vote");
} else {
console.log("Eligible to Vote");
}

/* else-if ladder */
let marks = 85;

if (marks >= 90) {
console.log("A Grade");
} else if (marks >= 60) {
console.log("B Grade");
} else {
console.log("C Grade");
}

/* switch case */
let day = 2;

switch (day) {
case 1:
console.log("Monday");
break;
case 2:
console.log("Tuesday");
break;
case 3:
console.log("Wednesday");
break;
default:
console.log("Invalid Day");
}

/* =================================================
8. LOOPS
================================================= */

/* while loop */
let i = 1;
while (i <= 5) {
console.log(i);
i++;
}

/* do-while loop */
let j = 1;
do {
console.log(j);

j++;
} while (j <= 3);

/* for loop */
for (let k = 1; k <= 5; k++) {
console.log(k);
}

/* Nested loop (Pattern) */
let n = 3;
for (let row = 1; row <= n; row++) {
let pattern = "";
for (let col = 1; col <= n; col++) {
pattern += "* ";
}
console.log(pattern);
}

/* =================================================
9. FUNCTIONS
================================================= */

/* Function Declaration */
function greetUser(name) {
console.log("Welcome", name);
}

greetUser("BIT");
greetUser("Arockia");

/* Function Expression */
const addNumbers = function (x, y) {
return x + y;
};
console.log(addNumbers(10, 20));

/* Arrow Function */
const multiplyNumbers = (a, b, c) => a * b * c;
console.log(multiplyNumbers(10, 5, 3));

const add = (a,b) => a+b
console.log(add(5,6))

/* Function Call back */

function greets(name,callback){
    console.log("Welcome ",name)
    callback("PRASANTH",dude)
}
function thanks(name,callback){
    console.log(name," Will Prepose You!!!")
    callback("Oh is That True..!",tail)
}
function dude(name,callback){
    console.log(name,"I,m Waiting For Him...")
    callback("Love You So Much",end)
}
function tail(name,callback){
    console.log(name,"BABYMAA.....")
    callback("I Love You Too.....")
}
function end(name){
    console.log(name)
}
greets("BABY ",thanks)


/* default Function */

const adds = (a,b=10) => a+b
console.log(adds(5))

/* settimeout */

setTimeout(function well(name) {
    console.log(name, "BABYMAA.....");
}, 2000, "Prasanth");

setTimeout((a=10,b=15)=>{
    console.log(a+b)
},2000)

setTimeout(()=>{
    console.log("CUTE PONNU FOLOW ME.........")
},1000)


/* setInterval */

// setInterval((a=10,b=15)=>{
//     console.log(a+b,"why U CALL ME.......")
// },2000)

let count =0
const timer = setInterval(()=>{
    console.log("HEY BABY PLS HEART AH VITTU NII KONJAM PORIYAAA.......");
    count++;
    if(count==5)
        {
            clearInterval(timer)
            console.log("MAPPULA THANNI ADIKKA VECHA MARRIAGE MACHAN GALIJUUUU")
        }
        },2000
    )

/* =================================================
10. RECURSION
================================================= */
function factorial(number) {
if (number <= 1) return 1;
return number * factorial(number - 1);
}

console.log("Factorial:", factorial(5));

/* =================================================*/

/* ARRAY */

let array =[1,2,3,"BOY",true,'a','b']
console.log(array)
console.log(array[3])
array[3] = "VANAKKAM"
console.log(array[3])
console.log(array.length)
let len = array.length
console.log(array[len-1])
console.log(array)
array.push('c')
console.log(array[len])
console.log(array.pop())
array.shift()
console.log(array)
array.unshift('a')
console.log(array)
array.forEach((val)=>
console.log(val)
)


let arr2 = [6,7,8,9,10]
let arr1 = [5,4,3,2,1]
console.log(arr1.sort())
console.log(arr1.reverse())
console.log(arr1.includes(5))
console.log(arr1.indexOf(2))
console.log(arr1.slice(1,3))
arr3 = arr1.concat(arr2)

newarray = [...arr1]
arr4 = [...arr2]
arr5 = [...arr1,...arr2]
console.log(newarray)
console.log(arr4)
console.log(arr5)

/* higher order function */

let arr = [1,2,3,4]
let ans = arr.map((val)=>val*2)
console.log(ans)
let evennum=arr.filter((val)=>val%2==0)
console.log(evennum)
let totalsum=arr.reduce((acc,val)=>acc+val,0)
console.log(totalsum)

array = [100,20,50,35,90]
let answ = array.map((val)=>(val+5)*10)
console.log(answ)
console.log(answ[0])

User = {
    username : "PRASANTH",
    age : 20,
    city : "INDIA",
    Login(){
        console.log("YOU ARE LOGGED IN",User.username)
    },
    Logout : function(){
        console.log("LOGGED OUT SUCCESSFULLY")
    },
    User2 :{
        username : "SOWMIYA",
        age : 19,
        city : "INDIA"
    }
}
console.log(User)
console.log(User.username)
User.city = "NORWAY"
console.log(User)
User.Login()
User.Logout()
console.log(User.User2.username)

function change(){
    let h1 = document.getElementById('H1')
    console.log(h1)
    h1.innerHTML="THANKS FOR VOTING TVK..."
}
