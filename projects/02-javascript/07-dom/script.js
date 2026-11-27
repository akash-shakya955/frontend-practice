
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



const newParagraph = document.createElement("p");

newParagraph.textContent = "This paragraph was created by JavaScript";

document.body.append(newParagraph);

newParagraph.classList.add("created-text");

console.log(newParagraph.classList.contains("created-text"));

newParagraph.remove();

// selectByClass.innerHTML = "<strong>DOM Practice</strong>";
// selectByClass.textContent = "<strong>DOM Practice</strong>";

selectByClass.textContent = "Dom is easy";

console.log(headingElement.parentElement);

console.log(headingElement.parentElement.children);
console.log(headingElement.parentElement.children[0]);
console.log(headingElement.parentElement.children[1]);
console.log(headingElement.parentElement.firstElementChild);
console.log(headingElement.parentElement.lastElementChild);
console.log(headingElement.nextElementSibling);

console.log(headingElement.nextElementSibling.previousElementSibling);

console.log(headingElement.parentElement.children.length);

if (headingElement.parentElement.children.length === 3) {
    console.log("Body has 3 child elements");
    
}


headingElement.parentElement.firstElementChild.textContent = "DOM Practice Complete";

console.log(headingElement.parentElement.lastElementChild.tagName);



const newHeading = document.createElement("h2");

newHeading.textContent = "DOM Revision";

document.body.prepend(newHeading);



const anotherParagraph = document.createElement("p");

anotherParagraph.textContent = "Learning appendChild method";

document.body.appendChild(anotherParagraph);


const temporarySection = document.createElement("section");

temporarySection.textContent = "This section will be removed";

document.body.appendChild(temporarySection);

document.body.removeChild(temporarySection);



const contentContainer = document.createElement("div");

const existingParagraph = document.createElement("p");
existingParagraph.textContent = "I am an existing Paragraph"


const newTitle = document.createElement("h2");
newTitle.textContent = "I am a new heading";

document.body.appendChild(contentContainer);

contentContainer.appendChild(existingParagraph);

contentContainer.insertBefore(newTitle, existingParagraph);


const replacementMessage = document.createElement("h2");
replacementMessage.textContent = "New Message";

const oldMessageElement = document.getElementById("old-message");

oldMessageElement.replaceWith(replacementMessage);





