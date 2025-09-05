let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","purple","green"];

let started=false;
let level=0;
let h2=document.querySelector('h2');

document.addEventListener("keypress",function(){
    if(started==false){
          started=true;
    levelUp();
    }
});

function gameFlash(btn){
btn.classList.add("gameFlash");
setTimeout(function(){                              //game flash white me
    btn.classList.remove("gameFlash")              //flash wali class hata do vapis original
},450);
}
 
function userFlash(btn){                 //user flash green me
btn.classList.add("userFlash");
setTimeout(function(){
    btn.classList.remove("userFlash")              //flash wali class hata do vapis original
},300);
}

function levelUp(){
    userSeq=[];               //har level pe starting se color dalne hoge
    level++;
h2.innerText=`Level-${level}`;
//random button chose then usko flash
let rndInx=Math.floor(Math.random()*3);
let rndColor=btns[rndInx];
let rndBtn=document.querySelector(`.${rndColor}`);
gameSeq.push(rndColor);
gameFlash(rndBtn);
}

function btnPress(){
    //detect which btn pressed and match it
    let btn=this;
    userFlash(btn);
      usercolor=btn.getAttribute("id");
      userSeq.push(usercolor);
      checkAns(userSeq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
    for(btn of allbtns){
        btn.addEventListener("click",btnPress);
    }

    function checkAns(inx){
        // let inx=level-1;
        if(userSeq[inx]==gameSeq[inx]){
            // console.log("same");  2 cases
            if(userSeq.length==gameSeq.length){
               setTimeout(levelUp(),1000);
        }
    }
        else{
            h2.innerHTML=`Game over! Your score was ${level}.
                       <br>  Press any key to start again!`;
         reset();
         document.querySelector("body").style.backgroundColor="red";
         setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
         },400);
        }
    }
    function reset(){
        level=0;
        userSeq=[];
        gameSeq=[];
        started=false;
    }