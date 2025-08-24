let btn1=document.querySelector("#home");
let btn2=document.querySelector("#cat");
let btn3=document.querySelector("#dog");
let btn4=document.querySelector("#help");

btn1.addEventListener("click",()=>{
    console.log("home butoon pressed");
    window.location.href = "/home";
})
btn2.addEventListener("click",()=>{
    console.log("cat butoon pressed");
    window.location.href = "profiles/cat";
})
btn3.addEventListener("click",()=>{
    console.log("dog butoon pressed");
    window.location.href = "profiles/dog";
})
btn4.addEventListener("click",()=>{
    console.log("this is help btn")
    window.location.href = "/help";
})

