const playerDisplay = document.querySelector(".playerdisplay");
const tiles = Array.from(document.querySelectorAll(".tile"));
const announcer = document.querySelector(".announcer");
const resetButton = document.getElementById("reset");

// Naming

let board = ['','','','','','','','',''];
let currentPlayer = 'X';
let isGameActive = true;

const PLAYERX_WON = 'PLAYERX_WON';
const PLAYERO_WON = 'PLAYERO_WON';
const TIE ='TIE';

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner (){
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b]&& board [b] === board[c])
        {announce( currentPlayer === 'X'?
            PLAYERX_WON:PLAYERO_WON );
            isGameActive = false;
            return;
        }
    }

    if (!board.includes('')){
        announce(TIE);
    }
}

function announce(type){
    switch (type) {
    case PLAYERX_WON:
      announcer.innerHTML = 'Player <span class="playerX">X</span> Won';
      break;
    case PLAYERO_WON:
      announcer.innerHTML = 'Player <span class="playerO">O</span> Won';
      break;
    case TIE:
      announcer.innerText = "It's a Tie!";
      break;
    }
    announcer.classList.remove("hide");
} 

function checkingTile (tile){
    return tile.textContent === '';
}

function updateBoard(index){
    board[index] = currentPlayer;
}
 function changePlayer(){
    playerDisplay.classList.remove(`player${currentPlayer}`);
    currentPlayer = currentPlayer === 'X'? 'O':'X';
    playerDisplay.textContent = currentPlayer;
    playerDisplay.classList.add(`player${currentPlayer}`);
 }

 function userAction(tile,index){
    if (checkingTile(tile) && isGameActive){
        tile.textContent = currentPlayer;
        tile.classList.add(`player${currentPlayer}`);
        updateBoard(index);
        checkWinner();
        if(isGameActive)changePlayer();
    }
 }
 tiles.forEach((tile,index) => {
    tile.addEventListener('click',()=> userAction(tile,index));
 });

function resetBoard(){
    board = ['', '', '', '', '', '', '', '', '']
    isGameActive = true;
    announcer.classList.add("hide");

    if (currentPlayer === 'O'){
        changePlayer();
    }
    tiles.forEach(tile =>{
        tile.textContent ='';
        tile.classList.remove('playerX','playerO');
    });

}
resetButton.addEventListener('click',resetBoard);




  

  
