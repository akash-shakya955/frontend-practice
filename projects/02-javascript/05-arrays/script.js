

const fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruits);

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);

console.log(fruits[fruits.length - 1]);



const students = ["Akash", "Rahul", "Ankit", "Sanjay"];

console.log(students);

console.log(students[0]);
console.log(students[2]);

console.log(students.length);

console.log(students[students.length - 1]);


const colors = ["Red", "Green", "Blue", "Yellow", "Black"];

console.log(colors.length);

console.log(colors[0]);

console.log(colors[4]);

console.log(colors[colors.length - 1]);



const cars = ["BMW", "Audi", "Toyota", "Honda"];

cars[1] = "Mercedes";

cars[3] = "Tesla";

console.log(cars);



const language = ["JavaScript", "Python", "Java"];

language.push("C++");

console.log(language);

const technologies = ["HTML", "CSS"];

technologies.push("JavaScript", "React", "Node.js");

console.log(technologies);


const devices = ["Laptop", "Mobile"];

const total = devices.push("Tablet");

console.log(devices);

console.log(total);



const programming = ["HTML", "CSS", "JavaScript"];

programming.push("React");
programming.push("Node.js", "MongoDB");

console.log(programming);

console.log(programming.length);


const browser = ["Chrome", "Firefox", "Edge", "Safari"];

const removedBrowser = browser.pop();

console.log(browser);

console.log(removedBrowser);


const backendTools = ["Node.js", "Express", "MongoDB", "Mongoose"];

const removedTool = backendTools.pop();

console.log(backendTools);

console.log(removedTool);

console.log(backendTools.length);


const operatingSystems = ["Windows", "Linux", "macOS", "Ubuntu"];

const removedOS = operatingSystems.shift();

console.log(operatingSystems);
console.log(removedOS);


const databases = ["MongoDB", "MySQL", "PostgreSQL", "Redis"];

const removedDatabases = databases.shift();

console.log(databases);

console.log(removedDatabases);
console.log(databases.length);


const frameworks = ["React", "Angular", "Vue"];

frameworks.unshift("Svelte");

console.log(frameworks);


const editors = ["VS Code", "Sublime"];

editors.unshift("Webstorm", "Vim");

console.log(editors);



const terminals = ["PowerShell", "Git Bash"];

const count = terminals.unshift("Command Prompt");

console.log(terminals);
console.log(count);




// ************************************ loop + Array **********************************


const student = ["Akash", "Sanjay", "Ankit", "Rahul", "Sumit"];


for (let i = 0; i < student.length; i++) {
     console.log(student[i]);
     
}



const marks = [10, 20, 30, 40, 50, 60];

let sum = 0;

for (let i = 0; i < marks.length; i++) {
  
    sum = sum + marks[i];
}

console.log(sum);


const numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

let sumNum = 0;

for (let i = 0; i < numbers.length; i++) {
   
    sumNum = sumNum + numbers[i]
}

console.log(sumNum);



const prices = [15, 22, 31, 48, 57, 64, 73, 86];


for(let i = 0; i < prices.length; i++){

    if(prices[i] % 2 === 0){
        console.log(prices[i]);
        
    }
}



const score = [11, 24, 37, 42, 55, 68, 71, 90];

for (let i = 0; i < score.length; i++) {
    
    if (score[i] % 2 !== 0) {
        
        console.log(score[i]);
        
    }
}




 const temperatures = [28, 35, 41, 31, 29, 26];

 let largest = temperatures[0];


 for (let i = 1; i < temperatures.length; i++) {

    if (temperatures[i] > largest) {
         largest = temperatures[i]
    }
    
 }

 console.log(largest);


 const heights = [172, 158, 181, 165, 176, 149, 170];


 let smallest = heights[0];

 for (let i = 1; i < heights.length; i++) {
    

    if (heights[i] < smallest) {
         smallest = heights[i];
    }
 }

 console.log(smallest);



 const countries = ["India", "Japan", "Canada", "Germany", "Australia"];


 for (const country of countries) {

    console.log(country); 
    
 }
 
 


const skills = ["HTML", "CSS", "JavaScript", "React"];

for (const skill of skills) {
    
    console.log(skill);
    
}


const salaries = [25000, 30000, 28000, 35000, 32000];

let totalSalary = 0;

for (const salary of salaries) {
    
    totalSalary = totalSalary + salary;
}

console.log(totalSalary);



const ages = [18, 21, 24, 27, 30, 33, 36];

for (const age of ages) {
    
    if (age % 2 === 0) {
        console.log(age);
        
    }
}


const ratings = [4.2, 3.8, 4.9, 4.5, 4.1];

let highestRating = ratings[0];


for (const rating of ratings) {
    
    if (rating > highestRating) {

        highestRating = rating
        
    }
}


console.log(highestRating);



const distances = [120, 85, 210, 65, 150, 95];

let shortestDistance = distances[0];

for (const distance of distances) {

    if (distance < shortestDistance) {
        
        shortestDistance = distance
    }
    
}

console.log(shortestDistance);


const courses = ["HTML", "CSS", "JavaScript", "React"];

console.log(courses.includes("CSS"));
console.log(courses.includes("Node.js"));



const cities = ["Gwalior", "Delhi", "Jaipur", "Bangalore"];


const hasJaipur = cities.includes("Jaipur");

console.log(hasJaipur);




const movies = ["Inception", "Avtar","Titanic", "Interstellar"];

console.log(movies.indexOf("Avtar"));



const planets = ["Mercury", "Venus", "Earth", "Mars", "Jupiter"];

console.log(planets.indexOf("Earth"));
console.log(planets.indexOf("Jupiter"));


const fileTypes = ["HTML", "CSS", "JavaScript", "React"];

console.log(fileTypes.indexOf("Python"));


const activities = ["Reading", "Running", "Gaming", "Running", "Coding"];

console.log(activities.indexOf("Running"));
console.log(activities.lastIndexOf("Running"));


const priorities = ["High", "Medium", "Low"];

console.log(priorities.lastIndexOf("Urgent"));




const languages = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

console.log(languages.slice(1, 3));

console.log(languages);




const nums = [10, 20, 30, 40, 50, 60];

console.log(nums.slice(3));

console.log(nums);


const courseList = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

console.log(courseList.slice(-3));

console.log(courseList);


const technology = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

console.log(technology.splice(1, 1));
console.log(technology);



const developmentSkills = ["HTML", "CSS", "JavaScript", "React"];

developmentSkills.splice(2, 0, "Node.js")

console.log(developmentSkills);


const programmingLanguage = ["HTML", "CSS", "JavaScript", "React"];

programmingLanguage.splice(2, 1, "TypeScript");

console.log(programmingLanguage);



const frontend = ["HTML", "CSS", "JavaScript"];

const backend = ["Node.js", "Express", "MongoDB"];

const fullstack = frontend.concat(backend)

console.log(fullstack);



const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

weekDays.reverse();

console.log(weekDays);



const countriesList = ["India", "Japan", "Australia", "Canada", "Germany"];

countriesList.sort();

console.log(countriesList);



const randomNumbers = [100, 5, 25, 9, ];

// randomNumbers.sort();

// console.log(randomNumbers);


randomNumbers.sort((a, b) => a -b);

console.log(randomNumbers);



const price = [200, 400, 600, 800];

const doublePrices = price.map((currentPrice) => {
    return currentPrice * 2;
})

console.log(doublePrices);

console.log(price);


const number = [10, 20, 30, 40];

const newNumbers = number.map((num) => {
    return num * 2;
})

console.log(newNumbers);

console.log(number);



const techSkills = ["html", "css", "javascript", "react"];

const upperSkills = techSkills.map((skill) => {
        return skill.toUpperCase();
})

console.log(upperSkills);

console.log(techSkills);



const studentsName = ["Akash", "Rahul", "Ankit"];

const greetings = studentsName.map((student) => {

    return "Hello " + student;
});

console.log(greetings);

console.log(studentsName);


const users = [
    { name: "Akash", age: 25 },
    { name: "Rahul", age: 24 },
    { name: "Ankit", age: 26 },
];

const userNames = users.map((user) => {
    return user.name;
});

console.log(userNames);



const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 30000 },
];


const updatedProducts = products.map((product) => {

    return {
        name: product.name,
        price: product.price,
        category: "Electronics"
    };
});

console.log(updatedProducts);




const marksList = [12, 17, 24, 31, 40, 55, 68];

const evenMarks = marksList.filter((mark) => {
    return mark % 2 === 0;
})


console.log(evenMarks);
console.log(marksList);



const temperaturesList = [22, 35, 18, 41, 29, 33, 15];

const highTemperatures = temperaturesList.filter((temp) => {
    return temp > 30;
})

console.log(highTemperatures);



const skillList = ["HTML", "CSS", "JavaScript", "React", "Java"];

const longSkills = skillList.filter((skill) => {
    return skill.length > 4;
})

console.log(longSkills);



const employeeList = [

    { name: "Akash", age: 25 },
    { name: "Rahul", age: 18 },
    { name: "Ankit", age: 28 },
    { name: "Sanjay", age: 16 },
];


const adultEmployees = employeeList.filter((employee) => {

    return employee.age >= 18;
})

console.log(adultEmployees);

    


const productList = [

    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 30000 },
    { name: "Headphones", price: 3000 },
];


const productPrice = productList.filter((product) => {

    return product.price >= 30000;
})

console.log(productPrice);



const employeesData = [
    { name: "Akash", age: 25 },
    { name: "Rahul", age: 24 },
    { name: "Sanjay", age: 29 },
    { name: "Ankit", age: 23 },
];


const findAge = employeesData.find((employee) => {

    return employee.age === 24;
})


console.log(findAge);



const langaugeList = ["HTML", "CSS", "JavaScript", "React", "Node.js"];


const foundLanguage = langaugeList.find((lang) => {

    return lang.length > 5;
})


console.log(foundLanguage);


const skillName = ["HTML", "CSS", "JavaScript", "React"];


skillName.forEach((lang) => {
    console.log(lang);
    
})


const employeeDetails = [
    { name: "Akash", age: 25 },
    { name: "Rahul", age: 24 },
    { name: "Ankit", age: 26 }
];


 employeeDetails.forEach((employees) => {
     console.log(employees.name);
     
})



const priceList = [100, 200, 300, 400];

const updatedPrices = priceList.map((price) => {
    return price + 100
})

console.log(updatedPrices);



priceList.forEach((price) => {
    console.log(price);
    
})



const markNum = [10, 20, 30, 40, 50];

const TotalMarks = markNum.reduce((acc, currVal) => {
    return acc + currVal;
}, 0)

console.log(TotalMarks);


const cartPrice = [500, 1200, 800, 300, 700];

const TotalPrice = cartPrice.reduce((total, price) => {
    return total + price
}, 0)

console.log(TotalPrice);



const electronicProducts = [
    { name: "Laptop", price: 50000},
    { name: "Mobile", price: 20000},
    { name: "Headphones", price: 3000},
    { name: "Tablet", price: 30000}
];


const totalBill = electronicProducts.reduce((total, product) => {
    return total + product.price
}, 0)


console.log(totalBill);


const langauageIndex = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

const index = langauageIndex.findIndex((lngIndex) => {
    return lngIndex === "React";
})

console.log(index);



const employeeData = [
    { name: "Akash", age: 25 },
    { name: "Rahul", age: 24 },
    { name: "Ankit", age: 26 },
    { name: "Sanjay", age: 29 },
];


const employeeIndex = employeeData.findIndex((employee) => {
    return employee.age === 26;
})


console.log(employeeIndex);




const agesSome = [15, 17, 22, 16];

const hasAdult = agesSome.some((age) => {
    return age >= 18;
})

console.log(hasAdult);


const marksEvery = [65, 72, 80, 90];

const allPassed = marksEvery.every((mark) => {
    return mark >= 40;
})

console.log(allPassed);



























