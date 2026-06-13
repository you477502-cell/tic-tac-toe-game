let currentPlayer = "x";
let winner = document.querySelector(".winner")
let btns = document.querySelectorAll(".box");
let newgame = document.querySelector(".new-game");
let resetbtn = document.querySelector(".reset");

function resetgame()  {
     currentPlayer = "x";


    btns.forEach((btn) => {
    btn.innerText = "";
    btn.disabled = false;
     });
    winner.innerText = "";
}

newgame.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);

const winpatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


function checkwinner() {

    for(let pattern of winpatterns){

        let pos1 = btns[pattern[0]].innerText;
        let pos2 = btns[pattern[1]].innerText;
        let pos3 = btns[pattern[2]].innerText;

        if(pos1 !== "" && pos2 !== "" && pos3 !== "" ){
            if(pos1 === pos2 &&  pos2 === pos3){
                winner.innerText = `🏆winner is ${pos1}🌹`;
                diseblebox();
                return true;
            }
        }
    }
    return false;
}

btns.forEach((btn) => {
    btn.addEventListener("click", () => {

        if(btn.innerText !== "") return;

        btn.innerText = currentPlayer;

        if(checkwinner()){
            return;
        }

        currentPlayer = currentPlayer === "x" ? "o" : "x";
    });
});


function diseblebox() {
    btns.forEach((btn) => {
        btn.disabled = true;
    });
}