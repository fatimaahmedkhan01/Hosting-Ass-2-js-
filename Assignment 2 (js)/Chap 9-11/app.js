// 1st question
// var city = prompt("Enter your city");
//  if(city==="karachi" || city==="Karachi"){
//     alert("Welcome to the city of lights")
//  }
//  else{
//     alert("Welcome");
//  }
// 1st question

// 2nd question
// var gender = prompt("Gender:");
// if(gender==="Male" || gender==="male"){
//     alert("Good Morning Sir.");
// }
// else if(gender==="Female" || gender==="female"){
//     alert("Good Morning Ma'am.");
// }
// 2nd question

// 3rd question
// var color = prompt("Enter color of road traffic signal");
// if(color==="red" || color==="Red"){
//     alert("Must Stop");
// }
// else if(color==="yellow" || color==="Yellow"){
//     alert("Ready to move");
// }
// else if(color==="Green" || color==="green"){
//     alert("Move Now");
// }
// else{
//     alert("Enter a valid color");
// }
// 3rd question

// 4th question
// var fuel = +prompt("Enter remaining fuel in car (in litre(s))");
// if(fuel < 0.25){
//     alert("Please refill the fuel in your car.");
// }
// else{
//     alert("you are good to go");
// }
// 4th question

// 5th question

// a) (Displayed)
// var a = 4;
// if(++a===5){
//     alert("Given condition for variable a is true.  ")
// }

// b) (Not displayed)
// var b = 82;
// if(b++===83){
//     alert("Given condition for variable b is true.")
// }

// c)
// var c = 12;
// if(c++ === 13){  (Not displayed)
//     alert("Condition 1 is true");
// }
// if(c===13){  (Displayed)
//     alert("Condition 2 is true");
// }
// if(++c < 14){  (Not displayed)
//     alert("Condition 3 is true");
// }
// if(c === 14){  (Displayed)
//     alert("Condition 4 is true");
// }

// d)  (Displayed)
// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if(totalCost === laborCost + materialCost){
//     alert("The cost equals")
// }

// e)
// if(true){  (Displayed)
//     alert("True");
// }
// if(false){  (Not displayed)
//     alert("False");
// }

// f)  (Displayed)
// if("car" < "cat"){  
//     alert("Car is smaller than cat.")
// }

// 5th question

// 6th question
// var sub_1 = +prompt("Enter your marks in Urdu");
// var sub_2 = +prompt("Enter your marks in Computer");
// var sub_3 = +prompt("Enter your marks in Physics");
// var totalMarks = +prompt("Enter total marks");
// var marksObtained = (sub_1 + sub_2 + sub_3);
// var grade;
// var remarks;
// var percentage = marksObtained / totalMarks * 100;
// if(percentage>=80 && percentage<=100){
//     grade = "A-one";
// }
// else if(percentage>=70 && percentage<80){
//     grade= "A";
// }
// else if(percentage>=60 && percentage<70){
//     grade = "B";
// }
// else if(percentage<60 && percentage>=0){
//     grade = "Fail";
// }

// if(grade==="A-one"){
//     remarks = "Excellent";
// }
// else if(grade==="A"){
//     remarks = "Good";
// }
// else if(grade==="b"){
//     remarks = "You need to improve"
// }
// else {
//     remarks = "Sorry"
// }

// document.write( "<h1>Marks Sheet</h1> <b><b><b> Total Marks: " + totalMarks + "<br>" + "Marks Obtained: " + marksObtained + "<br> Percentage: " + percentage + "% <br>" +  "Grade: " + grade + "<br> Remraks: " +remarks);

// 6th question

// 7th question
// var a = 15;
// var b = +prompt("Guess the number");
// if(b === a){
//     alert("Bingo! Correct answer.");
// } 
// else if(b === ++a){
//     alert("Clolse enough to the correct answer.");
// }
// else{
//     alert("Wrong Answer, Try again.")
// }
// 7th question

// 8th question
// var a = +prompt("Enter a number");
// if(a % 3 == 0){
//     alert("Given number is divisible by three.");
// }
// else{
//     alert("Given number is not divisible by three.");
// }
// 8th question

// 9th question
// var a = +prompt("Enter value");
// if(a % 2 == 0){
//     alert("This number is even");
// }
// else{
//     alert("This number is odd.");
// }
// 9th question

// 10th question
// var temp = +prompt("Enter Temperature");
// if(temp > 40){
//     alert("It's too hot outside");
// }
// else if(temp > 30 && temp <=40){
//     alert("The weather today is normal");
// }
// else if(temp > 20 && temp<=30){
//     alert("Today's weather is cool.")
// }
// else if(temp > 10 && temp <= 20){
//     alert("OMG! It's too cold today.")
// }
// else if(temp > 0 && temp <= 10){
//     alert("It's freezing!!!")
// }
// 10th question

// 11th question
// var firstNumber = +prompt("Enter first number");
// var secondNumber = +prompt("Enter second number");
// var operation = prompt("Enter Operation");
// if(operation === "+"){
//     alert(firstNumber + secondNumber);
// }
// else if(operation == "*" || operation === "x"){
//     alert(firstNumber * secondNumber);
// }
// else if(operation == "/" ){
//     alert(firstNumber / secondNumber);
// }
// else if(operation == "%"){
//     alert(firstNumber % secondNumber);
// }
// 11th question
