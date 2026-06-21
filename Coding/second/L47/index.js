/*
class Human {
    //properties
    age=22; //public
    #wt=72;  //Private
    ht=172;

    constructor(newAge, newHeight){
        this.age = newAge;
        this.ht = newHeight;
    }
    //behaviour
    walking(){
        console.log("I am walking");
    }
    running(){
        console.log("I am running", this.#wt);
    }

    get fetchwt(){
        return this.#wt;
    }
    set modifywt(val){
        this.#wt =  val;
    }
}

let obj = new Human(25,170);
console.log(obj.age);
console.log(obj.fetchwt);
obj.running(); 
*/
/*
function sayName(fname = "Manjeet", lname = fname.toUpperCase()){
    console.log("My Name is: ", fname, " ", lname);
}
sayName() 
*/
/*
function solve(value = ["Manjeet","Rajak",22,72]){
    console.log("Hello: ",value);
}
solve()
*/
/*
function getAge(){
    return 30;
}
function utility(name = "manjeet", age = getAge()){
    console.log(name, " ", age);
}
utility();
*/