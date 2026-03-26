let a=12,b=24;

function operation(a,b){
    console.log(a+b*b/a); 
}
function operWithreturn(a,b){
    let c=a*b;
    return c;
}
console.log(operWithreturn(a,b));
operation(a,b);
operation(1023,8);


function check(num1){
    if(num1%2!=0){
        return "Odd";
    }
    else{
        return "Even";
    }

}
console.log(check(12));
console.log(check(3));
