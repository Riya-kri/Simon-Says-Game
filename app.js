let gameSeq = [];
let userSeq = [];

let btns = ["red" , "yellow", "green" , "purple"];

let level=0;
let started = false;

let h3 = document.querySelector("h3");
document.addEventListener("keypress",function(){
    if(started == false){
        console.log("Game is started");
        started = true;

        levelUp();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },220);
}

function levelUp(){
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);

    btnFlash(randBtn);
}

function check(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
        console.log("same value");
    }else{
        document.querySelector("body").style.backgroundColor = "red";
        h3.innerHTML = `Game Over! Your score is <b>${level} </b> <br>Press any key to start`;
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },150)
        reset();
    }
}

function btnPress(){
    let btn = this;
    btnFlash(btn);

    let user = btn.getAttribute("id");
    userSeq.push(user);

    check(userSeq.length-1);
}

let allBtn = document.querySelectorAll(".btn");
    for(btn of allBtn){
        btn.addEventListener("click",btnPress);
    }

function reset(){
    started = false;
    level = 0;
    userSeq = [];
    gameSeq = [];

}
let url = "https://catfact.ninja/fact";
fetch(url);