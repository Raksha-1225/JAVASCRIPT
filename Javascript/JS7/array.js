let veges=new Array();
console.log(typeof(veges));

veges=['carrot','potato','tomato'];
console.log(veges);
console.log(veges[2]);
veges[3]='beans';
console.log(veges);
veges.push('pumpkin');
console.log(veges);
veges.unshift('beetroot');
console.log(veges);
veges.pop();
console.log(veges);
veges.shift();
console.log(veges);

for(vege of veges){
    console.log(vege);
}

for(vege in veges){
    console.log(veges[vege]);
}

for(let i=0;i<4;i++){
console.log(veges[i]);
}

console.log(veges.length);