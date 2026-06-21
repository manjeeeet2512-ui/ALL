/*
let obj = {
  name: "manjeet",
   age: 22,
   weight: 72,
    greet: function(){
        console.log("Helloo ji kaise ho sare")
    }
};

for(let key in obj){
    console.log(key, " ", obj[key]);
}

console.log(obj);
obj.greet();
console.log(typeof(obj));
*/
// Creation of arrays
/*
let arr = [1,2,3,4,5];
//Araay Constructor
let brr = new Array('manjeet',1,true);
brr.push('Rajak');
brr.pop();
brr.shift();
console.log(brr);
brr.unshift('Manjeet');
brr.push(20);
brr.push(30);
brr.push(80);
brr.splice(1,2,'Kunal');
console.log(brr.slice(2,4));
console.log(brr);
console.log(typeof(brr));
*/
/*
let arr=[10, 20, 30];
arr.map((Number,index) => {
    console.log(Number);
    console.log(index);
});
let ansArray = arr.map((number) => {
    return number*number;
});

console.log(ansArray);
let evenArray = arr.filter((number) => {
    if(number%2===0){
        return true;
    }else{
        return false;
    }
});
*/
/*
let arr = [1,2,'Manjeet','rajak'];
let ans = arr.filter((value) => {
    if(typeof(value) == 'number'){
        return true;
    }else{
        return false;
    }
});
console.log(ans);
*/
/*
let arr = [10,20,30,40];
let ans = arr.reduce((acc,curr)=> {
    return acc+curr;
},1);
console.log(ans);
*/
/*
let arr = [5,2,6,3,8,1];
arr.sort();
console.log(arr);
console.log(arr.indexOf(8));
*/
/*
let arr = [10,20,30];
console.log(arr.length);
for(let i=0; i<arr.length; i++){
    console.log(arr[i]);
}
arr.forEach((value, index) => {
    console.log("Number: ",value, "Index: ",index);
});
*/
/*
let arr = [10, 20, 30, 40];
for(let value of arr){
    console.log(value);
}
*/
/*
let fullName = "Manjeet";
for(let val of fullName){
    console.log(val);
}
*/
/*
let arr=[10,20,30,40,50];
function getSum(arr){
    let len = arr.length;
    let sum=0;
    for(let i=0; i<len; i++){
        sum = sum+arr[i];
    }
    return sum;
};
let ans = getSum(arr);
console.log(ans);
*/