
let src = {
    age:22,
    wt:72,
    ht:172
};
// ...Cloning
/*
let dest = {...src};
src.age = 30;
console.log("src: ", src);
console.log("dest: ",dest);
*/

// Cloning with the help of .assign
/*
let dest = Object.assign({},src);
src.age = 30;
console.log("src: ", src);
console.log("dest: ",dest);
*/

// Cloning using Iteration
/*
let dest = {};
for(let key in src){
    let newKey = key;
    let newValue = src[key];
    // insert newKey and value in dest and create a clone
    dest[newKey] = newValue;
}
src.age = 30;
console.log("src: ", src);
console.log("dest: ",dest);
*/