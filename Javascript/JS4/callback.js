function operation(op,a,b){
    return op(a,b);
}
let add=(a,b)=>a+b;
function sub(a,b){
    return a-b;
}
console.log(operation(add,3,2));
console.log(operation(sub,3,2));