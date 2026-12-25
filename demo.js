/*let arr=["mice","red","pen","board"];
for(let x of arr){
    console.log(x);
        
    
}
console.log("-------------");


//for each
let students=["radha","krishna","ravi"];
students.forEach(function(name){
    console.log(name);
    
    
});/*
/*let promise=new Promise((resolve,reject)=>{
    resolve("hello ");
});
promise.then((result)=>{
    console.log(result);
});*/
/*fetch("https://jsonplaceholder.typicode.com/users")

.then((response) => {
    return response.json();
})

.then((data) => {
    console.log(data);
})

.catch((error) => {
    console.log(error);
})

.finally(() => {
    console.log("Completed");
});
/*console.log("Start");

setTimeout(() => {
    console.log("Waiting completed");
}, 3000);

console.log("End");*/
async function getUsers() {

    let response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    let data = await response.json();

    console.log(data);
}

getUsers();