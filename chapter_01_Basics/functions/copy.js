let o =[1,2,3,4,5];
let copy1 =[...o];
console.log(copy1);


let copy2 = o.slice();
console.log(copy2);

let copy3 = Array.from(o);
console.log(copy3);

let copy4 = o.map(x => x);
console.log(copy4);

let copy5 = o.concat();
console.log(copy5);

console.log("----");
copy1.push(99);
console.log(copy1);
console.log(o);

let deep_cpo_arry = o;
o.push(91);
console.log(deep_cpo_arry);
