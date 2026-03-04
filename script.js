const button = document.getElementById("loadBtn");
const tableBody = document.getElementById("tableBody");

/* Function to display data on UI */
function displayData(arr){

arr.forEach(item => {

let row = document.createElement("tr");

let id = document.createElement("td");
id.textContent = item.id;

let title = document.createElement("td");
title.textContent = item.title || item.name;

let info = document.createElement("td");
info.textContent = item.body || item.description || item.completed;

row.append(id,title,info);

tableBody.appendChild(row);

});

}


/* ----------- Promise API 1 ----------- */

function promiseAPI1(){

return new Promise((resolve,reject)=>{

setTimeout(()=>{

fetch("https://dummyjson.com/posts")
.then(res => res.json())
.then(data => {

displayData(data.posts)

resolve(true)

})

.catch(err => reject(err))

},1000)

})

}


/* ----------- Promise API 2 ----------- */

function promiseAPI2(){

return new Promise((resolve,reject)=>{

setTimeout(()=>{

fetch("https://dummyjson.com/products")
.then(res => res.json())
.then(data => {

displayData(data.products)

resolve(true)

})

.catch(err => reject(err))

},2000)

})

}


/* ----------- Promise API 3 ----------- */

function promiseAPI3(){

return new Promise((resolve,reject)=>{

setTimeout(()=>{

fetch("https://dummyjson.com/todos")
.then(res => res.json())
.then(data => {

displayData(data.todos)

resolve(true)

})

.catch(err => reject(err))

},3000)

})

}



/* ----------- Button Click Event ----------- */

button.addEventListener("click",()=>{

promiseAPI1()

.then((res1)=>{

if(res1){

return promiseAPI2()

}

})

.then((res2)=>{

if(res2){

return promiseAPI3()

}

})

.catch(err=>console.log(err))

})