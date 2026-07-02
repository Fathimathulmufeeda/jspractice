// let p=new Promise((resolve,reject)=>{
//     let success=false

//     if(success){
//         resolve("task completed")
//     }
//     else{
//         reject("task is not completed")
//     }
// })

// p.then(r=> console.log(r)).catch(e=>console.log(e))


// let p=new Promise((resolve)=>{
//     setTimeout(()=>{
//         resolve("data received")
//     },3000)
// })
// p.then(res=>console.log(res))
// console.log("data received or not")


// PROMISE CHAINING

// function s1(){
//     return Promise.resolve("data1")
// }

// function s2(){
//     return Promise.resolve("data2")
// }

// s1().then(r=>{
//     console.log(r)
//     return s2()
// })
// .then(r=>console.log(r)).catch(w=>console.log(w))


//`.then()`

// let p=Promise.resolve("seccess")
// p.then(r=>console.log(r))


// let p=new Promise((resolve)=>{
//     resolve("success")
// })
// p.then(r=>console.log(r))


// Promise.resolve(9).then((num)=>{
//     return num*2
// })
// .then(r=>console.log(r))




//`.catch()`

// let a=Promise.reject("failure")
// a.catch(f=>console.log(f))



// let p=new Promise((reject)=>{
//     console.log("failed")
// })
// p.then(r=>console.log(r))


// Promise.resolve("Success")
// .then((r)=>console.log(r)).finally(()=>console.log("finished"))


//`promise.all()`



// let p1=Promise.resolve(1)
// let p3=Promise.resolve("error")
// let p2=Promise.resolve(3)

// Promise.all([p1,p2,p3]).then((r)=>console.log(r)).catch((q)=>console.log(q))



//`promise.allsettled()

// let p1=Promise.resolve(1)
// let p3=Promise.reject("error")
// let p2=Promise.resolve(3)

// Promise.allSettled([p1,p2,p3]).then((r)=>console.log(r))



//`promise.race()`

let p = new Promise(res => setTimeout(() => res("A"), 2000));
let p1=new Promise(res=>setTimeout(()=>res("two"),2000))
let p2=new Promise(res=>setTimeout(()=>res("three"),1000))

Promise.race([p,p1,p2]).then(r=>console.log(r))