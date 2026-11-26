
let cells = document.querySelectorAll(".cell");
let statusText = document.querySelector("#status");
let resetBtn = document.querySelector("#reset");

let turn = "X";
let gameOver = false;

let winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach((cell) => {
    cell.addEventListener("click", () => {

        if (cell.innerText !== "" || gameOver) {
            return;
        }

        cell.innerText = turn;

        if (checkWinner()) {
            statusText.innerText = "Player " + turn + " Wins!";
            gameOver = true;
            return;
        }

        let isDraw = [...cells].every(
            (cell) => cell.innerText !== ""
        );

        if (isDraw) {
            statusText.innerText = "Game Draw!";
            gameOver = true;
            return;
        }

        turn = turn === "X" ? "O" : "X";

        statusText.innerText = "Player " + turn + "'s Turn";
    });
});

function checkWinner() {
    return winningPatterns.some((pattern) => {
        return pattern.every((index) => {
            return cells[index].innerText === turn;
        });
    });
}

resetBtn.addEventListener("click", () => {
    cells.forEach((cell) => {
        cell.innerText = "";
    });

    turn = "X";
    gameOver = false;

    statusText.innerText = "Player X's Turn";
});
