
let defaultClickSound = new Audio('audio/defaultClickSound.mp3');

let animalChooseGrid = document.querySelector('#animalChooseGrid');

for(let i = 0; i < 6; i++) { // ADDS IMGs TO THE BOXES
    animalChooseGrid.innerHTML += `<div onclick="selectAnimal(this, ${i+1}, 'puffer${i+1}.mp3')"><img src="img/puffer${i+1}.png"></div>`;
}


let switchChooserButton1 = document.querySelector('#switchChooserButton1');
let switchChooserButton2 = document.querySelector('#switchChooserButton2');

let whoIsChoosing1 = document.getElementById('whoIsChoosing1');
let whoIsChoosing2 = document.getElementById('whoIsChoosing2');

let inputField1 = document.getElementById('inputField1');
let inputField2 = document.getElementById('inputField2');

let animalDiv = document.querySelector('#animalChooseGrid div');


let isPlayer1Choosing = true;

let isPlayer1Ready = false;
let isPlayer2Ready = false;


function allowBgMusic() {
    let bgMusic = new Audio('audio/bgMusic.mp3');
    
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    bgMusic.play();

    document.getElementById('screenAllowMusic').style.display = 'none';
}
function dontAllowBgMusic() {
    document.getElementById('screenAllowMusic').style.display = 'none';
}


function selectAnimal(element, n, audio) {

    let fishSound = new Audio('audio/' + audio);

    fishSound.currentTime = 0;
    fishSound.play();

    if(isPlayer1Choosing && n != player2.img && !isPlayer1Ready) {

        let options =  document.querySelectorAll('#animalChooseGrid div');
        for(let i = 0; i < 6; i++) {
            if(options[i].id == 'player1Choice') {
                options[i].id = '';
                options[i].style.outline = 'none';
            }
        }

        element.id = 'player1Choice';
        element.style.outline = '3px solid #d24d0f';
        player1.img = n;
        player1.audio = fishSound;
    }
    else {
        if(n != player1.img && !isPlayer2Ready) {
            let options =  document.querySelectorAll('#animalChooseGrid div');
            for(let i = 0; i < 6; i++) {
                if(options[i].id == 'player2Choice') {
                    options[i].id = '';
                    options[i].style.outline = 'none';
                }
            }

            element.id = 'player2Choice';
            element.style.outline = '3px solid #baac50';
            player2.img = n;
            player2.audio = fishSound;
        }
    }

}


function switchChooser(side) { //STYLES AND SWITCHES WHO CAN SELECT A CHARACTER

    if(side == 'left' && !isPlayer1Choosing) {

        if(!isPlayer1Ready) {
            switchChooserButton1.style.opacity = '0.4';
            whoIsChoosing1.style.opacity = '1';
            switchChooserButton2.style.opacity = '1';
            whoIsChoosing2.style.opacity = '0';
            isPlayer1Choosing = !isPlayer1Choosing;
        }

    }
    else if(side == 'right' && isPlayer1Choosing) {

        if(!isPlayer2Ready) {
            switchChooserButton2.style.opacity = '0.4';
            whoIsChoosing2.style.opacity = '1';
            switchChooserButton1.style.opacity = '1';
            whoIsChoosing1.style.opacity = '0';
            isPlayer1Choosing = !isPlayer1Choosing;
        }
    }
}


function player1Ready() {

    defaultClickSound.currentTime = 0;
    defaultClickSound.play();

    let isReady = true;
    let feedbackBox = document.querySelector('#inputFeedback1 p');
    let feedbackBox2 = document.querySelector('#chooseFeedback1');

    if(inputField1.value.trim() == '') {
        feedbackBox.innerHTML = 'What is your fish name?';
        feedbackBox.style.color = '#d24d0fd0';
        isReady = false;
    }
    else if(inputField1.value.length > 8) {
        feedbackBox.innerHTML = 'Please keep it short!';
        feedbackBox.style.color = '#d24d0fd0';
        isReady = false;
    }
    else {
        feedbackBox.innerHTML = 'Perfectly cute name!';
        feedbackBox.style.color = '#fff3c7d0';
    }

    if(player1.img == 0) {
        feedbackBox2.innerHTML = 'Choose your fav fish!';
        isReady = false;
    }
    else {
        feedbackBox2.innerHTML = 'Perfect choice, o ya.';
        feedbackBox2.style.color = '#fff3c7d0';
    }


    if(isReady) {

        document.querySelector('#readyButton1').style.opacity = '0.4';

        player1.name = inputField1.value;
        inputField1.disabled = true;

        switchChooserButton1.style.opacity = '0.4';
        switchChooserButton2.style.opacity = '0.4';
        whoIsChoosing1.style.opacity = '0';
        whoIsChoosing2.style.opacity = '1';
        isPlayer1Choosing = false;

        isPlayer1Ready = true;

        if(isPlayer1Ready && isPlayer2Ready) {
            startGame();
        }
    }
}
function player2Ready() {
    defaultClickSound.currentTime = 0;
    defaultClickSound.play();

    let isReady = true;
    let feedbackBox = document.querySelector('#inputFeedback2 p');
    let feedbackBox2 = document.querySelector('#chooseFeedback2');

    if(inputField2.value.trim() == '') {
        feedbackBox.innerHTML = 'What is your fish name?';
        feedbackBox.style.color = '#baac50d0';
        isReady = false;
    }
    else if(inputField2.value.length > 8) {
        feedbackBox.innerHTML = 'Please keep it short!';
        feedbackBox.style.color = '#baac50d0';
        isReady = false;
    }
    else {
        feedbackBox.innerHTML = 'Perfectly cute name!';
        feedbackBox.style.color = '#f9ffe2d0';
    }

    if(player2.img == 0) {
        feedbackBox2.innerHTML = 'Choose your fav fish!';
        isReady = false;
    }
    else {
        feedbackBox2.innerHTML = 'Perfect choice, o ya.';
        feedbackBox2.style.color = '#f9ffe2d0';
    }


    if(isReady) {

        document.querySelector('#readyButton2').style.opacity = '0.4';

        player2.name = inputField2.value;
        inputField2.disabled = true;

        switchChooserButton2.style.opacity = '0.4';
        switchChooserButton1.style.opacity = '0.4';
        whoIsChoosing2.style.opacity = '0';
        whoIsChoosing1.style.opacity = '1';
        isPlayer1Choosing = true;

        isPlayer2Ready = true;

        if(isPlayer1Ready && isPlayer2Ready) {
            startGame();
        }
    }
}



/* ---------- START GAME -------------------------------------------------------- */

let board = document.querySelector('#board');

for(let i = 0; i < 3; i++) { // GENERATE BOARD FIELDS
    for(let j = 0; j < 3; j++) {
        board.innerHTML += '<div class="field" id="field' + i + j + '" onclick="settingItem(this, ' + i + ', ' + j + ')"></div>';
    }
}


let player1 = {
    name: '',
    img: 0,
    audio: '',
    score: 0
}
let player2 = {
    name: '',
    img: 0,
    audio: '',
    score: 0
}



let screenSelect = document.getElementById('screenSelect');
let screenGame = document.getElementById('screenGame');
let screenGameOver = document.getElementById('screenGameOver');

let arrow1 = document.getElementById('arrowImg1');
let arrow2 = document.getElementById('arrowImg2');


let turn = 1;

let isGameOver = false;
let hasPlayer1Won = false;

let gameMatrix = [
    [-1, -1, -1],
    [-1, -1, -1],
    [-1, -1, -1]
];

function startGame() {

    defaultClickSound.currentTime = 0;
    defaultClickSound.play();

    gameMatrix = [
        [-1, -1, -1],
        [-1, -1, -1],
        [-1, -1, -1]
    ];

    turn = 1;

    isGameOver = false;
    hasPlayer1Won = false;

    let fields = document.querySelectorAll('.field');

    fields.forEach(function(element) {
        element.innerHTML = '';
        element.style.backgroundColor = '#03162aba';
        element.style.cursor = 'pointer';
    });
    
    document.getElementById('whoWonMessage').innerHTML = 'NO ONE MANAGED TO WIN...';

    document.getElementById('name1').innerHTML = player1.name;
    document.getElementById('name2').innerHTML = player2.name;  

    document.getElementById('image1').src = `img/puffer${player1.img}.png`;
    document.getElementById('image2').src = `img/puffer${player2.img}.png`;

    arrow1.classList.remove('arrowFadeIn', 'arrowFadeOut');
    arrow2.classList.remove('arrowFadeIn', 'arrowFadeOut');
    arrow1.style.opacity = '0.8';
    arrow2.style.opacity = '0';

    screenSelect.style.display = 'none';

    screenGameOver.classList.remove('fadeInAnimation');
    screenGameOver.offsetHeight;
    screenGameOver.classList.add('fadeOutAnimation');

    screenGame.classList.remove('fadeOutAnimation');
    screenGame.offsetHeight;
    screenGame.classList.add('fadeInAnimation');
}




function settingItem(element, i, j, audio) { // PLAYER 1 = 1; PLAYER 2 = 10

    if(gameMatrix[i][j] == -1 && !isGameOver) {
        element.style.cursor = 'auto';
        

        if(turn%2 == 0) {
            gameMatrix[i][j] = 10;
            element.innerHTML = `<img src="img/puffer${player2.img}.png">`;

            player2.audio.currentTime = 0;
            player2.audio.play();

            arrow1.classList.remove('arrowFadeOut');
            arrow2.classList.remove('arrowFadeIn');
            
            arrow1.offsetWidth;
            arrow1.classList.add('arrowFadeIn');

            arrow2.offsetWidth;
            arrow2.classList.add('arrowFadeOut');
        }
        else {
            gameMatrix[i][j] = 1;
            element.innerHTML = `<img src="img/puffer${player1.img}.png">`;

            player1.audio.currentTime = 0;
            player1.audio.play();
            
            arrow2.classList.remove('arrowFadeOut');
            arrow1.classList.remove('arrowFadeIn');

            arrow1.offsetWidth;
            arrow1.classList.add('arrowFadeOut');

            arrow2.offsetWidth;
            arrow2.classList.add('arrowFadeIn');
        }

        playBubbleAnimation(element);

        checkForWinner(i, j);
        turn++;
    }
}


function checkForWinner(i, j) { //ASKS WHETHER THERE IS A WIN IN ROW, COLUMN, OR DIAGONAL;     CALLS GAME OVER and related FUNCTIONS

    let value = gameMatrix[i][0] + gameMatrix[i][1] + gameMatrix[i][2];
    let hasWon = checkForWinnerSpecific(value, i, 1);
    
    if(!hasWon) {
        value = gameMatrix[0][j] + gameMatrix[1][j] + gameMatrix[2][j];
        hasWon = checkForWinnerSpecific(value, j, 2);
    }
    if(!hasWon) {
        value = gameMatrix[0][0] + gameMatrix[1][1] + gameMatrix[2][2];
        hasWon = checkForWinnerSpecific(value, -1, 3);
    }
    if(!hasWon) {
        value = gameMatrix[0][2] + gameMatrix[1][1] + gameMatrix[2][0];
        hasWon = checkForWinnerSpecific(value, -1, 4);
    }

    if(hasWon) {
        isGameOver = true;
        showWinner();
        gameOver();
    }
    else if(turn == 9) {
        isGameOver = true;
        gameOver();
    }
}


function checkForWinnerSpecific(value, n, winType) { //FIGURES OUT IF THERE IS A WINNER AND WHO IT IS; ASKS TO SET WINNING SPOTS

    if(value == 30) {
        setWinFields(winType, n);

        return true;
    }
    else if(value == 3) {
        setWinFields(winType, n);
        hasPlayer1Won = true;

        return true;
    }
    else {
        return false;
    }
}

function setWinFields(winType, n) { // CHANGES THE WIN-FIELDS VALUE TO 5
    if(winType == 1) {
        for(let i = 0; i < 3; i++) {
            gameMatrix[n][i] = 5;
        }
    }
    else if(winType == 2) {
        for(let i = 0; i < 3; i++) {
            gameMatrix[i][n] = 5;
        }
    }
    else if(winType == 3) {
        for(let i = 0; i < 3; i++) {
            gameMatrix[i][i] = 5;
        }
    } 
    else {
        gameMatrix[0][2] = 5;
        gameMatrix[1][1] = 5;
        gameMatrix[2][0] = 5;
    }
}


let whoWonMessage = document.querySelector('#whoWonMessage');

function showWinner() { // COLORS WIN FIELD AND PREPARES VARIABLES
    for(let i = 0; i < 3; i++) {
        for(let j = 0; j < 3; j++) {
            if(gameMatrix[i][j] == 5) {

                let fieldus = document.getElementById('field' + i + j);

                fieldus.classList.remove('blinkingAnimation');
                fieldus.offsetHeight;
                fieldus.classList.add('blinkingAnimation');
            }
        }
    }

    if(hasPlayer1Won) {
        whoWonMessage.innerHTML = `${player1.name} WON THIS ROUND!`;

        player1.score++;
        document.getElementById('score1').innerHTML = player1.score;
    }
    else {
        whoWonMessage.innerHTML = `${player2.name} WON THIS ROUND!`;

        player2.score++;
        document.getElementById('score2').innerHTML = player2.score;
    }
}

function gameOver() {

    let fields = document.querySelectorAll('.field');

    fields.forEach(function(element) {
        element.style.cursor = 'auto';
    });

    
    document.getElementById('whoWonMessage')

    setTimeout(function() {
        screenGameOver.classList.remove('fadeOutAnimation');
        screenGameOver.offsetHeight;
        screenGameOver.classList.add('fadeInAnimation');

        screenGame.classList.remove('fadeInAnimation');
        screenGame.offsetHeight;
        screenGame.classList.add('fadeOutAnimation');
    }, 4000);
}


function playBubbleAnimation(element) {

    let element2 = document.createElement('div');
    element2.id = 'bubbleContainer';
    element.appendChild(element2);

    for(let i = 0; i < 15; i++) {
        element2.innerHTML += `<img id="bub${i}" class="bubble" src="img/bubble.png">`;
    }

    setTimeout(function() {
        element.removeChild(element2);
    }, 1900);
}