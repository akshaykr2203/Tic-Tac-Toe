// ---------------------------
//  SELECTING ELEMENTS
// ---------------------------
const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector("#reset");
const newBtn = document.querySelector("#new-btn");
const msgCon = document.querySelector(".msg-con");
const msg = document.querySelector("#msg");

// ---------------------------
//  GAME VARIABLES
// ---------------------------
let turnO = true; // Player O starts

// Winning combinations
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];


// ---------------------------
//  MAIN GAME LOGIC
// ---------------------------
boxes.forEach((box) => {
    box.addEventListener("click", () => {

        // Assign symbol
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled = true;

        checkWinner();
    });
});


// ---------------------------
//  SHOW WINNER
// ---------------------------
const showWinner = (winner) => {
    msg.innerText = `Congratulations, the winner is ${winner}!`;
    msgCon.classList.remove("hide");
};


// ---------------------------
//  DISABLE ALL BOXES
// ---------------------------
const disableBoxes = () => {
    boxes.forEach(box => box.disabled = true);
};


// ---------------------------
//  CHECK WINNER FUNCTION
// ---------------------------
const checkWinner = () => {
    for (let pattern of winPatterns) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {

            if (pos1 === pos2 && pos2 === pos3) {
                showWinner(pos1);
                disableBoxes();
                break;
            }
        }
    }
};


// ---------------------------
//  RESET / NEW GAME FUNCTION
// ---------------------------
const resetGame = () => {
    turnO = true;

    boxes.forEach(box => {
        box.disabled = false;
        box.innerText = "";
    });

    msgCon.classList.add("hide");
};


// ---------------------------
//  BUTTON EVENTS
// ---------------------------
resetBtn.addEventListener("click", resetGame);
newBtn.addEventListener("click", resetGame);