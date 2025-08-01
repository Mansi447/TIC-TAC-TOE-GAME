let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#ResetBtn");
let msg=document.querySelector(".msg");
let popupNewGame=document.querySelector("#popupNewGame");
let winnerMessage=document.querySelector("#winnerMessage");
let winnerPopup=document.querySelector("#winnerPopup");


let Player1=true;
const winningPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let count=0;
const checkWinner=()=>{
    for(let pattern of winningPatterns){
       let pos1=boxes[pattern[0]].innerText;
       let pos2=boxes[pattern[1]].innerText;
       let pos3=boxes[pattern[2]].innerText;

    if(pos1!=""&& pos2!=""&& pos3!=""){
        if(pos1===pos2&&pos2===pos3){
            console.log(`Winner is: ${pos1}`);
            disablebox();
            showWinner(pos1);
            return true;
        }
    }
}
return false;
 };
const disablebox=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enablebox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
   
};
const clickSound=new Audio("mixkit-fast-double-click-on-mouse-275.wav");
const clickSound2=new Audio("NEWGAME.mp3");
const WinnerSound=new Audio("WINNER.mp3");
const showWinner=(winner)=>{
    WinnerSound.play();
    winnerMessage.innerText= `🎉Congratulations! Winner is: ${winner}`;
    winnerPopup.classList.remove("hide");
     confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
     });
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        clickSound.play();
        if(Player1){
            // console.log("0");
            box.innerText="0";
            Player1=false;
        }
        else{
            // console.log("X");
            box.innerText="X";
            Player1=true;
        }
        box.disabled=true;
        count++;
       let isWinner= checkWinner();
       if(count===9 && !isWinner){
      gameDraw();
       }
    });

});
const gameDraw=()=>{
    winnerMessage.innerText='😅 Game was a Draw! Try Again.';
    winnerPopup.classList.remove("hide");
    disablebox();
     confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
    });
};

const resetGame=()=>{
    clickSound2.play();
    Player1=true;
    count=0;
    enablebox();
    winnerPopup.classList.add("hide");
}
reset.addEventListener("click",resetGame);
popupNewGame.addEventListener("click", resetGame);

