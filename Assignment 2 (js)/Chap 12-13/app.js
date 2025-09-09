// 1st question
// var a = 45;
// var b = typeof(a);
// alert(b);
// 1st question

// 2nd question
// var int1 = +prompt("First integer");
// var int2 = +prompt("Second integer");
// if(int1 > int2){
//     alert(int1);
// }
// else if(int1 < int2){
//     alert(int2);
// }
// else{
//     alert("Both are equal");
// }
// 2nd question

// 3rd question
// var a = +prompt("Enter number");
// if (a > 0){
//     alert("This number is positive");
// }
// else if(a < 0){
//     alert("This number is negative");
// }
// else {
//     alert("This is Zero")
// }
// 3rd question

// 4th question
// var char = prompt("Enter single character");
// if(char == "a" || char == "A" || char == "e" || char == "E" || char == "I" || char == "i" || char == "o" || char == "O" || char == "u" || char == "U"){
//     alert("True");
// }
// else{
//     alert("False");
// }
// 4th question

// 5th question
// var pass = "qwerty"
// var password = prompt("Enter password")
// if(password === ""){
//     alert("Please enter your password");
// }
// else if(password === pass){
//     alert("Correct!The password you entered matches the original password.")
// }
// else{
//     alert("Incorrect password");
// }
// 5th question

// 6th question
// var greeting;
// var hour = 13;
// if (hour < 18) {
// greeting = "Good day";
// }
// else{
// greeting = "Good evening";
// }
// alert(greeting);
// 6th question

// 7th question
var time = +prompt("Enter time in (1300) format ");
if(time >= "0000" && time<1200){
    alert("Good Morning");
}
else if(time >= 1200 && time<1700){
    alert("Good Afternoon");
}
else if(time >= 1700 && time<2100){
    alert("Good Evening");
}
else if(time >= 2100 && time<=2359){
    alert("Good Night");
}
// 7th question