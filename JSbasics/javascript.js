userInput = parseInt(prompt("Please enter the number you would like to FizzBuzz up to: "));


for(let i = 1;i <= userInput; i++){
    let printNumber = true;
    let stringOutput = "";
    if(i % 3 === 0)
    {
        stringOutput += "Fizz";
        printNumber = false;
    }
    if(i % 5 === 0)
    {
        stringOutput +="Buzz";
        printNumber = false;
    }
    if(printNumber){
        stringOutput = i;
    }
    console.log(stringOutput);
    
    
}