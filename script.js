let display = document.getElementById("display");

function append(val){
display.value += val;
}

function calculate(){
try{
display.value = eval(display.value);
}catch{
display.value = "Error";
}
}

// AC
document.querySelector(".light").onclick = ()=>{
display.value="";
}

// Backspace
document.querySelectorAll(".light")[1].onclick = ()=>{
display.value = display.value.slice(0,-1);
}

// Plus Minus
document.querySelectorAll(".light")[2].onclick = ()=>{
if(display.value){
display.value = display.value.startsWith("-")
? display.value.slice(1)
: "-" + display.value;
}
}

// Percent
document.querySelectorAll(".light")[3].onclick = ()=>{
display.value = display.value/100;
}