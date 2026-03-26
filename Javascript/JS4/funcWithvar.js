
let checkNum=function(num1){
    if(num1%2!=0){
        return "Odd";
    }
    else{
        return "Even";
    }

}
console.log(checkNum(9));
console.log(checkNum(4));


//nameless function
let checkNum1=(num1)=>{
    if(num1%2!=0){
        return "Odd";
    }
    else{
        return "Even";
    }

}
console.log(checkNum1(9));
console.log(checkNum1(4));