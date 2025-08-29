// console.log("console")
// console.info("info")
// console.warn("warn")
// console.error("err")
// console.assert("err"!=false)
// console.assert("err"==false)

// console.time("a")
// console.timeEnd("a")
// console.time("forLoop")
// for(let i=0; i<5;i++){
// //   console.log(233)
// // }
// console.timeEnd("forLoop")
// alert("enter the value of a!")
// let a=prompt("enter a here")
// a=Number.parseInt(a)
// alert("you entered a of type " +(typeof a))
// document.write(a)
// let write= confirm("do you want to write it to the page")
// if(write){
//   document.write(a)
// }
// else{
//   document.write("please allow me to write")
// }
// console.log(window)
// console.log(document.body)
// document.body.style.background ="red"
// let age= prompt("enter your age")
// age = Number.parseInt(age)

// const canDrive =(age)=>{
//  return age>=18? true:false
 
// }
// if(canDrive (age)){
//   alert("yes you can drive")
//   document.write("yes you can drive")
  
// }
// else{
//   alert("you cannot drive")
//   document.write("ou cannot drive")
// }
// function printingCounting(){
//   for (let i=1;i<=100;i++){
//     console.log(i);
//   }
// }
// printingCounting();
// function printNumber(num){
//   console.log("printingNumber:",num);

// }
// printNumber(6);
// function getAverage(num1,num2){
//   let avg=(num1+num2)/2;
//   console.log("avg:",avg);
// }
// getAverage(6,7);
// function getsum(a,b,c){
//   let sum=a+b+c;
//   return sum;
// }
// let ans= getsum(1,2,3);//we will store the functio in a varibale if we need a result

// console.log("printing sum:",ans);
// function getname(firstname , lastname){
//   let fullname= firstname + " " + lastname;
//   return fullname;

// }
// let  fullname=getname("love", "you");
// console.log(fullname);
// let squarenumber = function(num){
//   let ans= num**2;
//   return ans;
// }
// let ans = squarenumber(5);
// console.log(ans);
// let getExp = (x,y)=>{
//   let ans = x**y;
//   return ans;
// }
// console.log(getExp(2,10));
// let obj ={
//   name:"love",
//   age:21,
//   weight:68,
//   height:"5ft 6inch",
//   greet:function(){
//     console.log("hi sai i love you")
//   }
// };
// console.log(obj)
// obj.greet();
// let arr=[1,2,3,4,5];
// //array constructor 
// // let brr=new Array('love',1,true);
// // console.log(brr);
// // console.log(typeof(brr));
// let ansarray=arr.map((number) =>{
//   return number*number;
// })
// console.log(ansarray)
// let arr=[10,20,30];
// arr.map((number)=>{
//   console.log(number+1);
// })
// let arr =[10,20,30,11,21,44,51];
// let evenarray = arr.filter((number) =>{
//   if(number%2===0){
//     return true;
//   }
//   else {
//     return false;
//   }
// })
// console.log(evenarray);
// let arr=[1,2,'love','kunal',null];
// let ans =arr.filter ((value) => {
// if(typeof(value)==='string'){
//   return true;
// }
// else{
//   return false;
// }
// });
// console.log(ans);
// let arr =[10,20,30,40];
// let ans= arr.reduce ((acc, curr)=>{
//   return acc + curr;
// },0);
// console.log(ans);
// let arr =[9,1,7,4,2,8];
// arr.sort();
// console.log(arr);
//  let arr =[10,20,30];
// // let length =arr.length;
// // console.log("length:", length);

// // for(let index =0;index < length; index++){
// //   console.log(arr[index]);

// arr.forEach((value , index) =>{
//   console.log("number:", value,"index:",index);
// })
// let obj ={
//   name:"love",
//   age:23,
//   weight:"6ft 1 in",
//   greet: function(){
//     console.log("hello jee kaise ho app")
//   }
// };
// for(let key in obj){
//   console.log(key , " ",obj[key]);
// }
// let arr=[10,20,30,40,50];
// function getsum(arr){
//   let len = arr.length;
//   let sum=0;
//   for(let index =0; index <len ; index++){
//     sum = sum + arr[index];
//   }
//   return sum;
// }
// let totalsum = getsum(arr);
// // console.log(totalsum);
//  sayhello();
// let sayhello = function (){
//   console.log("hello jee, kaise ho sare");
// //  }
// function greetme(greet ,fullname){
//   console.log("hello", fullname);
//   greet();
// }
// let greet =function(){
//   console.log("greeting for the day")
// }
// greetme(greet, "shivani");
// function solve(number){
//   return function(number){
//     return number*number;
//   }
// }
// let ans= solve(5);
// let finalans=ans(10);
// console.log(finalans);
// const arr=[
//   function(a,b){
//     return a+b;
// },
//   function(a,b){
//     return a+b;
// },
//   function(a,b){
//     return a+b;
// },
// ];
// let first =arr[0];
// let ans=first(3,45);
// console.log(ans);
// let second =arr[1];
// let and= second(56,45);
// console.log(and);
// let third=arr[2];
// let san = third(90,12);
// console.log(san);


// let obj ={
//   age:23,
//   wt:67,
//   height:130,
//   greet:()=>{
//     console.log("hi ppl");
//   }
// }
// console.log(obj.height);
// obj.greet();

// {
//   var height =180;
// }
// console.log(height);

// class human{
//   age=14;
//  #wt=40;
//   ht=180;

//   constructor(newage, newheight){
//     this.age= newage;
//     this.ht=newheight;
//     this.#wt=newweight;
//   }

//   walking(){
//     console.log("i am walking" , this.#wt)
//   }
//   running(){
//     console.log("i am running")
//   }
//   get fetchweight(){
//     return this.#wt;
//   }
//   set modifyweight(val){
//     this.#wt = val;

//   }
//   }

//   let obj = new human(50,190,101);
//  console.log(obj.fetchweight);

//  obj.walking();

// function sayname(myname="xyz"){
// console.log("myname is :",myname);
// }
// sayname("love");
// function sayname(fname ="uday ",lname=fname.toUpperCase()){
//   console.log("myname is :", fname," ",lname);
// }
// sayname("love");
//  function solve(value=["love","shivani","hi"] ){
//   console.log("hello ji ", value);
//  }
//  solve();
// function getage(){
//   return 190;

// }

// function utility(name="love", age=getage()){
//   console.log(name," ",age);
// }
// utility();console.log
// console.log(Math.PI);
// console.log(Math.max(23,56,890,666,900,1234));
// console.log(Math.min(23,45,67,12,1,90,556));
// console.log(Math.round(2.6));
// let curr = new Date();
// console.log(curr);

// let curr =new Date();
// let date =new Date('June 4 2004 12:00');
// console.log(date);

// let src={
//   age:12,
//   wt: 45,
//   ht:180
// };
// let dest= src;
// src.age =90;
// // let dest ={...src};
// console.log("src", src);
// console.log("dest:", dest);
// //  console.log(obj)
// //  obj.color ="red";
// //  console.log(obj)
// 
// try{
//   console.log("try block starts here");
//   console.log(x);
//   console.log("try me")
// }
// catch(e){
//   console.log("i m done bhaii")
//   console.log("your are gay")
// }
// finally {
//   console.log("hi sai u there")
// }

// let mydiv = document.querySelector('#mydiv');
// // let newElement = document.createElement('span');
// // newElement.textContent = "shivani"
// // mydiv.insertAdjacentElement('beforebegin',newElement);
//  let parent =document.querySelector('#mydiv');
//  let child = document.querySelector('#fpara');
//  parent.removeChild(child);


