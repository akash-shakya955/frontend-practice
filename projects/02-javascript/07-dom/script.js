
const headingElement = document.getElementById("heading");

// console.log(headingElement);

headingElement.textContent = "Welcome to JavaScript";

const headingText = headingElement.textContent;


console.log(headingText);

headingElement.setAttribute("id", "main-heading");

// console.log(headingElement.getAttribute("id"));

headingElement.classList.add("highlight");

headingElement.classList.remove("highlight");

console.log(headingElement.classList.contains("highlight"));

headingElement.classList.toggle("highlight");
headingElement.classList.toggle("highlight");


headingElement.style.color = "blue";
headingElement.style.backgroundColor = "yellow";

headingElement.style.fontSize = "40px"



const selectedHeading = document.querySelector("#main-heading");
// console.log(selectedHeading);


const selectByClass = document.querySelector(".heading");

// console.log(selectByClass);

selectByClass.textContent = "DOM is easy";


const allHeadings = document.querySelectorAll(".heading");
// console.log(allHeadings);

// console.log(allHeadings[0]);
// console.log(allHeadings[1]);


allHeadings.forEach( (items) => {
    items.style.color = "red"
    
} )
