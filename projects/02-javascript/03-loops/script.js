
for (let i = 0; i <= 5; i++) {
    
    console.log(i);
    
}


for (let i = 5; i >= 0; i--) {
    
    console.log("reverse", i);
    
}


for (let i = 0; i <= 10; i += 2) {
    
    console.log(i);
    
}


for (let i = 1; i <= 11; i += 2) {
    
    console.log(i);
}




let num = 5

for (let i = 1; i <= 10; i++) {
     
    console.log(`${num} * ${i} = ${num * i}`);
    
}


let sum = 0

for (let i = 1; i <= 10; i++) {

    sum = sum + i
    
}

    console.log("Total",sum);



    
for (let i = 0; i <=20; i++) {
    
    if(i%2 === 0){
        console.log("Even", i);
        
    }
    
}


for (let i = 0; i <=20; i++) {
    
    if(i%2 === 1){
        console.log("Odd", i);
        
    }
    
}


let count = 0

for (let i = 0; i <=20; i++) {
    
    if(i%2 === 0){
       count ++
        
    }
    
}

console.log("Even Count", count);





for (let i = 0; i <= 3; i++) {
    
     console.log("Outer I:-", i);
     
    for (let j = 0; j <= 3; j++) {
        console.log("Inner J:-",j);
        
    }
}


for (let i = 2; i <= 10; i++) {

    for (let j = 1; j <= 10; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }

}


for(let i = 1; i <= 20; i++){

    if(i === 10){
        break;
    }
    console.log(i);
    
}



for(let i = 1; i <= 20; i++){

    if(i === 10){
        continue;
        
    }
    console.log(i);
    
}


// ******************************************** while loop start ******************************************



let i = 1

while (i <= 5) {
    console.log(i);
    i++;
}


let j = 5

while (j >= 0) {
    console.log(j);
    j--;
}



let nums = 5;

while (nums >= 1) {
     console.log("CountDown", nums);
     nums--
     
}



// ************************************* do...while loop start ************************************************************************



let numbers = 1;

do {
    console.log(numbers);
    numbers++
    
} while (numbers <= 5);