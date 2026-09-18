
const user = {

    name: "Akash",
    age: 25,
    city: "Gwalior",
    skill: "JavaScript"
};


// console.log(user.name);

// console.table([user.name, user.age, user.city, user.skill]);

// console.table(user)

user.age = 26;

// console.log(user.age);

// console.table(user);


user.city = "Bangalore";
user.skill = "React";

// console.table(user)


user.email = "akash@gmail.com";
user.isActive = true;

// console.table(user);

delete user.email;
delete user.isActive;

// console.table(user);



// ******************* Bracket Notation [] *******************

const employee = {
    name: "Akash",
    age: 24,
    city: "Delhi",
    position: "Frontend Developer"
};

// console.table(employee);

// console.log(employee["name"]);
// console.log(employee["age"]);
// console.log(employee["city"]);
// console.log(employee["position"]);


const propertyName = "city";

// console.log(employee[propertyName]);

const employeeProperty = "position";

// console.log(employee[employeeProperty]);


const developer = {
    name: "Akash",
    age: 25,

    address: {
        city: "Gwalior",
        state: "Madhya Pradesh"
    }
};

// console.table(developer);

// console.log(developer.address.city);
// console.log(developer.address.state);


developer.address.city = "Bangalore";
developer.address.state = "Karnataka";

// console.log(developer.address.city);
// console.log(developer.address.state);


developer.address.pincode = 560001;
developer.address.country = "India";

// console.table(developer.address);



// ************************* Arrays of Objects ***********************************


const employees = [

    {
        name: "Akash",
        age: 25,
        position: "Frontend Developer"
    },

    {
        name: "Rahul",
        age: 24,
        position: "Backend Developer"
    },

    {
        name: "Ankit",
        age: 26,
        position: "Full Stack Developer"
    }
];

// console.log(employees);

// console.log(employees[0].name);
// console.log(employees[1].position);
// console.log(employees[2].age);


// ********************************  forEach() with Array of Objects  ************************



const products = [
    {
        title: "Laptop",
        price: 50000,
        category: "Electronics"
    },

    {
        title: "Shoes",
        price: 2500,
        category: "Fashion"
    },

    {
        title: "Headphones",
        price: 3000,
        category: "Electronics"
    },

    
];


// products.forEach((items) => {
//     console.log(items.title);
//     console.log(items.price);
//     console.log(items.category);
    
// })




const students = [
    {
        name: "Ravi",
        marks: 85
    },

      {
        name: "Neha",
        marks: 72
    },

      {
        name: "Vikash",
        marks: 91
    },

      {
        name: "Pooja",
        marks: 64
    },
];


// students.forEach((student) => {

//     if (student.marks >= 80) {
//         console.log(student.name);
        
//     }
// })



const orders = [
    {
        product: "Laptop",
        quantity: 2,
        price: 45000
    },

     {
        product: "Mouse",
        quantity: 3,
        price: 800
    },

     {
        product: "Keyboard",
        quantity: 2,
        price: 1500
    },
];


orders.forEach((order) => {
    const total = order.quantity * order.price

    // console.log(order.product, total);
    
})




const sales = [
    {
        item: "Laptop",
        amount: 50000
    },

    {
        item: "Mobile",
        amount: 25000
    },

    {
        item: "Tablet",
        amount: 18000
    },

    {
        item: "Headphones",
        amount: 3000
    },
];


let totalRevenue = 0;

sales.forEach( (sale) => {
    totalRevenue = totalRevenue + sale.amount;
} )

// console.log("Total Revenue", totalRevenue);



// ************************* Object.keys() *****************************


const course = {
    title: "JavaScript",
    duration: "3 Months",
    level: "Beginner",
    mode: "Online"
};


// console.log(Object.keys(course));



// ******************* Object.keys() + forEach() *******************


const profile = {
    username: "Akash",
    role: "Developer",
    experience: "Fresher",
    location: "Bangalore"
};


const profileKeys = Object.keys(profile);

profileKeys.forEach( (key) => {
    // console.log(key);
    
} )



// ******************* Object.keys() - Key + Value *******************


const Laptop = {
    brand: "Dell",
    ram: "16GB",
    storage: "512GB SSD",
    price: 65000
};


const laptopKeys = Object.keys(Laptop);

laptopKeys.forEach( (property) => {
    // console.log(property, Laptop[property]);
    
} );


// ******************* Object.values() *******************


const mobile = {
    brand: "Samsung",
    model: "Galaxy S24",
    ram: "8GB",
    price: 70000
};


// console.log(Object.values(mobile));



// ******************* Object.values() + forEach() *******************

const book = {
    title: "Atomic Habits",
    author: "James Clear",
    pages: 320,
    price: 499
};


const bookValues = Object.values(book);

bookValues.forEach( (value) => {
    // console.log(value);
    
} )


// ******************* Object.entries() *******************


const car = {
    brand: "Toyota",
    model: "Fortuner",
    year: 2024,
    price: 4200000
};

// console.log(Object.entries(car));



// ******************* Object.entries() + forEach() *******************


const account = {
    username: "akash123",
    email: "akash@gmail.com",
    role: "Developer",
    status: "Active"
};


const accountDetails = Object.entries(account);

// console.log(accountDetails);

accountDetails.forEach( (details) => {
    // console.log(details[0], details[1]);
    
} );



const settings = {
    theme: "dark",
    language: "English",
    notification: true,
    fontSize: 16
};


const settingPairs = Object.entries(settings);

settingPairs.forEach( ([key, value]) => {
    // console.log(key, value);
    
} );


const smartphone = {
    brand: "Apple",
    model: "iPhone 15",
    storage: "128GB",
    price: 65000
};


for (const property in smartphone) {
    // console.log(property);
    
}



const employeeData = {
    name: "Rahul",
    department: "Development",
    experience: 2,
    salary: 35000
};


for (const field in employeeData) {

    // console.log(field,employeeData[field]);
    
}


// ******************* for...in + condition ******************

const courseInfo = {
    title: "JavaScript",
    duration: 6,
    level: "Beginner",
    students: 120
};

for (const key in courseInfo) {
   
       if (typeof courseInfo[key] === "number") {
        //    console.log(key, courseInfo[key]);
              
       }
}



const productInfo = {
    name: "Laptop",
    price: 50000,
    stock: 10,
    category: "Electronics"
};


for (const property in productInfo) {

  if (typeof productInfo[property] === "number") {
      productInfo[property] = productInfo[property] + 100;
  }
}


// console.log(productInfo);



const employeeProfile = {
    name: "Rahul",
    role: "Developer",

    showRole: function () {
        console.log(this.role);
        
    }
}

// employeeProfile.showRole();


const orderSummary = {
    quantity: 3,
    price: 1500,


    calculateTotal: function () {
        console.log(this.quantity * this.price);
        
    }
};

// orderSummary.calculateTotal();



const customerInfo = {
    name: "Ravi",
    age: 25,
    city: "Delhi"
};


const customerName = customerInfo.name;
const customerAge = customerInfo.age;

// console.log(customerName);
// console.log(customerAge);


const jobDetails = {
     company: "Google",
     role: "Frontend Developer",
     salary: 60000
}


const {company, role} = jobDetails;

// console.log(company);
// console.log(role);



const productDetails = {
    title: "Laptop",
    price: 50000,
    category: "Electronics"
};


const {title: productName, price: productPrice} = productDetails;

console.log(productName);
console.log(productPrice);





