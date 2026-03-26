function check(num1){
    if(num1%2!=0){
        return "Odd";
    }
    else{
        return "Even";
    }

}
let checkNum=check;
console.log(checkNum(9));
console.log(checkNum(4));