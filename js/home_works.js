// Gmail validation
const gmailInput = document.getElementById('gmail_input');
const gmailButton = document.getElementById('gmail_button');
const gmailResult = document.getElementById('gmail_result');

const regExp = /^[^\s@]+@[^\s@]+\.com$/;

gmailButton.onclick = () => {
    if (regExp.test(gmailInput.value)) {
        gmailResult.textContent = 'OK, GOOD!';
        gmailResult.style.color = 'green';
    }else {
        gmailResult.textContent = 'NO, ERROR X(';
        gmailResult.style.color = 'red';
    }
}
// Move block
// const parent = document.querySelector('.parent_block');
// const box = document.querySelector('.child_block');
// let position = 0;

// function move() {
//   const max = parent.clientWidth - box.clientWidth;

//   if (position >= max) return;

//   position += 5;
//   box.style.left = `${position}px`;

//   requestAnimationFrame(move);
// }


// move();
//move block V2
const parentBlock = document.querySelector(".parent_block")
const childBlock = document.querySelector(".child_block")

let posX = 0, posY = 0;
let disX = 1, disY = 0;
const speed = 2;

function move() {
    const fixedParentWidth = parentBlock.clientWidth - childBlock.clientWidth;
    const fixedParentHeight = parentBlock.clientHeight - childBlock.clientHeight;

    if (posX + disX * speed > fixedParentWidth || posX + disX * speed < 0) {
        [disX, disY] = [0, disX];
    }

    if (posY + disY * speed > fixedParentHeight || posY + disY * speed < 0) {
        [disX, disY] = [-disY, 0];
    }

    posX += disX * speed;
    posY += disY * speed;

    childBlock.style.left = `${posX}px`;
    childBlock.style.top = `${posY}px`;

    requestAnimationFrame(move);
}

move();
//part Timer

let alrdGo = null;

const time = document.querySelector("#seconds")


document.querySelector("#start").onclick = () => {
    if (alrdGo != null) return;
    alrdGo = setInterval (() => {
        time.innerHTML++
    }, 700)
}
document.querySelector("#stop").onclick = () => {
    clearInterval(alrdGo)
    alrdGo = null
}
document.querySelector("#reset").onclick = () => {
    clearInterval(alrdGo)
    alrdGo = null
    time.innerHTML = 0
}

