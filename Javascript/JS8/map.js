let map=new Map();
map.set(1,'Harry');
map.set(2,'Ron');
map.set(3,'Draco')
console.log(map);
console.log(map.get(1));
console.log(map.has(2));
map.delete(2);
console.log(map);
console.log(map.size);
for(key of map.keys()){
    console.log(key);
}
for(key of map.values()){
    console.log(key);
}
 