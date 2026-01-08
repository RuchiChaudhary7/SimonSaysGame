let gameSq = [];
let userSq = [];

let gameStarted = false;
let level = 0;
let btns = ["red", "green", "yellow", "blue"];

//step- 1
document.addEventListener("keypress",function(){
    if(gameStarted == false){
        alert("Your game has started");
        gameStarted = true;

        levelUp();
    }
});


// step - 2
let h3 = document.querySelector('h3');
function levelUp(){
    userSq = [];
    level++;
    h3.innerText = `Level ${level}`;

    let randIndx = Math.floor(Math.random()*4);
    let randColor = btns[randIndx];
    let randBtn = document.querySelector(`#${randColor}`);
    //flash the random button
    btnFlash(randBtn);

    gameSq.push(randColor);
    console.log("game",gameSq);

}

//step - 3
function btnFlash(btn){
    btn.classList.add('flash');
    setTimeout(function(){
        btn.classList.remove('flash');
    },200);
}


// step - 4
let allBtns = document.querySelectorAll('.btn');
for(let btn of allBtns){
    btn.addEventListener("click", btnPress);
}

//step -5
//for user press
function btnPress(){
    let btn = this;
    btnFlash(btn);
    let userColor = btn.getAttribute('id');
    userSq.push(userColor);
    console.log(`user = ${userSq}`);
    matchSeq(userSq.length-1);
}

//step-6
function matchSeq(idx){
    if(userSq[idx] === gameSq[idx]){
        if(userSq.length == gameSq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        h3.innerText = `Game Over!  your score was ${level}.
        Please press any key to Re-start.`
        h3.style.color = "red";
        document.querySelector('body').style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor = "white";
        },150);
        reset();
    }
}

//step -7

function reset(){
    gameStarted = false;
    gameSq = [];
    userSq = [];
    level = 0;
}


