const clock = document.querySelectorAll(".clock");
const hr = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");
const btn = document.getElementsByClassName("buttons")
let cnt = 0;
let timer;
const fun = (e)=>{
    // console.log(e.target.id)
    if(e.target.id=="start"){
         let val = parseInt(seconds.innerText);
         timer =  setInterval(() => {
         cnt++;
         seconds.innerText = cnt;
   }, 1000);
    }
    else if(e.target.id=="stop"){

        clearInterval(timer);
    }
    else{

        seconds.innerText = "00";
        minutes.innerText = "00";
        hr.innerText = "00";
        // return;
        
    }
}
btn[0].addEventListener("click",fun);

