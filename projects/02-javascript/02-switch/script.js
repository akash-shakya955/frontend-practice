
let day = 1;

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



let month = 2;

switch (month) {
    case 1:
        console.log("January");
        break;

    case 2:
        console.log("February");
        break;

    case 3:
        console.log("March");
        break;

    case 4:
        console.log("April");
        break;


    case 5:
        console.log("May");
        break;


    case 6:
        console.log("June");
        break;


    case 7:
        console.log("July");
        break;


    case 8:
        console.log("August");
        break;

    default:
        console.log("Invalid Month");

}



let role = "Admin";

switch (role) {

    case "Admin":
        console.log("Full Access");
        break;

    case "Editor":
        console.log("Edit Access");
        break;

    case "User":
        console.log("View Access");
        break;

    default:
        console.log("No Access");

}


let num1 = 20;
let num2 = 10;

let operator = "+";

switch (operator) {
    case "+":
        console.log(num1 + num2);
        break;

    case "-":
        console.log(num1 - num2);
        break;

    case "*":
        console.log(num1 * num2);
        break;

    case "/":
        console.log(num1 / num2);
        break;

    case "%":
        console.log(num1 % num2);
        break;

    default:
        console.log("Invalid Operator");

}