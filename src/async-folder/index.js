/* import axios from 'axios'; */


/* console.log("Start");

for(let i=0;i<1e9;i++){
    console.log("Hello World");
}
console.log("End"); */   //Synchronous

/* console.log("Before");

setTimeout(()=>{
    console.log("Nawas");
},5000);
 
console.log("After"); */ //Asynchronous

//FREE API
//https://jsonplaceholder.typicode.com/users
//https://dummyjson.com/products
//https://dummyjson.com/todos
//https://dummyjson.com/users

/* async function fetchApi(){
    //const response=await fetch("https://jsonplaceholder.typicode.com/users");
    const ans=await response.json();
    console.log("The Users",ans); // 

    // const response=await axios("https://jsonplaceholder.typicode.com/users");
    console.log("The Users",response.data); //

     //try{
        const response=await axios("https://jsonplaceholder.typicode.com/users");
        console.log("The Users",response.data);
     }catch(error){
        console.log("Error", error);
     }//

}
fetchApi();  */

//FetchMultipleAPI

async function fetchMultipleApis(){
    let urls=[
        "https://jsonplaceholder.typicode.com/users",
        "https://dummyjson.com/products",
        "https://dummyjson.com/todos",
        "https://dummyjson.com/users",
    ];

    let promises=urls.map((item)=>fetch (item).then(res=>(res.json())));
    let data=await Promise.all(promises);
    console.log("The data is printed:",data);

}
fetchMultipleApis();

