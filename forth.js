// const t1=performance.now()
// for (let i=1; i<=100; i++){
//   let para = document.createElement('p');
//   para.textContent="this is para " +i;
//   document.body.appendChild(para);
// }
// const t2 = performance.now();
// console.log("total time by code 1:" + (t2-t1))


// const t3 =performance.now() 
// let mydiv= document.createElement('div');

// for(let i=1; i<=100 ; i++) {
//   let para =document.createElement('p');
  
//   para.textContent="this is para" + i ;
//   mydiv.appendChild(para);

// }
// document.body.appendChild(mydiv);
// const t4 = performance.now();
// console.log("total time by code 2:" + (t4-t3))
 


// let fragment =document.createElement('p');
  

// for (let i=1; i<=100; i++) {
//   let para = document.createElement ('p');
//   para.textContent = "this is para" + i;
   
//   fragment.appendChild(para);

// }
// document.body.appendChild(fragment);


// let firstpromise =new Promise((resolve , reject)=>{
// //   console.log("shivani");
// //    reject (new Error ("internal server error"));
// // });
//  setTimeout(function saymyname(){
//   console.log("my name iss sexy");
//  } , 15000);
// return 1;
// });

// let promise = new Promise ((resolve , reject) => {
//   let success =true;
//   if(success){
//     resolve (10);
//   }
//   else {
//     reject (-1);
//   }
// });
// promise.then ((message) => {
//   console.log("first  message is : " + message );
//   return 20;
// }) .then ((message)=>{
//   console.log("second msg :" + message);
//   return 30;
// }) .then ((message)=>{
//   console.log("third msg :" + message);
// })





// let promise1 = new Promise (( resolve, reject)=>{
//   setTimeout(resolve , 1000 , "first");
// })

// let promise2 = new Promise ((resolve , reject)=>{
//   setTimeout (resolve , 2000 , "second");
// })

// let promise3 = new Promise ((resolve , reject)=>{
//    setTimeout(resolve , 4000, "third");
// })
// Promise.all ([ promise1 , promise2 , promise3])
// .then ((values)=>{
//   console.log(values);
// })
// .catch ((error)=> {
//   console.error(error);
// }) . finally((message)=> {
//   console.log("main to final hu chlo sath pkka ")
// })
async function getData(){
  setTimeout(function (){
    console.log ("i am inside a timeout block")
  } , 3000);
}
getData();
