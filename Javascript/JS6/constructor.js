
function User(a){
    this.a=a;
    this.age=function(){
        return 20;
    }
}

let ob1=new User('Raksha');
console.log(ob1.a);
console.log(ob1.age());
