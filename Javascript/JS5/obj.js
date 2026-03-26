let a={
    name:'Raksha',
    age:20
};
let b=a;
console.log(a,b);
b={};
console.log(a,b);
b.age=21;
console.log(a,b);