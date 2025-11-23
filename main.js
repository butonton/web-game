let posY1 = 50;
let posX1 = 50;
let posY2 = 50;
let posX2 = 50;
let targetPosX = 50;
let targetPosY = 50;
let scorep1 = 0;
let scorep2 = 0;
let maxScore = 5;

// \/ main game code
function setRandom(){
    targetPosX = Math.floor(Math.random() * 100);
    targetPosY = Math.floor(Math.random() * 100);
    target.style.top = targetPosY + "%";
    target.style.left = targetPosX + "%";
    console.log(targetPosX, targetPosY);
}
setRandom();

function checkWinner(){
    if(posX1 == targetPosX && posY1 == targetPosY){
        setRandom();
        
        p1.innerText = scorep1 + 1 ;
        scorep1++;
       
    }else if(posX2 == targetPosX && posY2 == targetPosY){
        setRandom();
        p2.innerText = scorep2 + 1 ;
        scorep2++;
        
    }
    checkGlobalWinner()
}

function checkGlobalWinner() {
    if (scorep1 >= maxScore) {
        player2.style.display = `none`
    } else if (scorep2 >= maxScore) {
        player1.style.display = `none`
    }
    
}


document.body.onkeyup= function(e){
    console.log(e.keyCode);

    if (e.keyCode == 80) {
        mainGame.style.display = `none`
        mainMenu.style.display = `flex`
    }

    if(e.keyCode == 38){
        posY1--;
        player1.style.top = posY1 + "%";
        
    }else if(e.keyCode == 40){
        posY1++;
        player1.style.top = posY1 + "%";
        
    }else if(e.keyCode == 37){
        posX1--;
        player1.style.left = posX1 + "%";
        
    }else if(e.keyCode == 39){
        posX1++;
        player1.style.left = posX1 + "%";
        
    }else if(e.keyCode == 87){
        posY2--;
        player2.style.top = posY2 + "%";
        
    }else if(e.keyCode == 83){
        posY2++;
        player2.style.top = posY2 + "%";
        
    }else if(e.keyCode == 65){
        posX2--;
        player2.style.left = posX2 + "%";
        
    }else if(e.keyCode == 68){
        posX2++;
        player2.style.left = posX2 + "%";
        
    }
    checkWinner();
}





function StartMainGame() {
    posX1 = 50
    posY1 = 50
    player1.style.top = posY1 + "%";
    player1.style.left = posX1 + "%";
    posX2 = 50
    posY2 = 50
    player2.style.top = posY2 + "%";
    player2.style.left = posX2 + "%";
}


// /\ main game code
let snap = new Audio("sound/click.mp3")


bgColor1.oninput = function() {
    fakePlayer1.style.backgroundColor = bgColor1.value;
    player1.style.backgroundColor = bgColor1.value;
    
}

outlineColor1.oninput = function() {
    fakePlayer1.style.border = `2px solid ${outlineColor1.value}`;
    player1.style.border = `2px solid ${outlineColor1.value}`;
}

bgColor2.oninput = function() {
    fakePlayer2.style.backgroundColor = bgColor2.value;
    player2.style.backgroundColor = bgColor2.value;
}

outlineColor2.oninput = function() {
    fakePlayer2.style.border = `2px solid ${outlineColor2.value}`;
    player2.style.border = `2px solid ${outlineColor2.value}`;
}

let volume = 1;

setVolume.onclick = function() {
    volume = Number(setVolume.value)/100;
    const click = snap.cloneNode();
    click.volume = volume; 
    click.play();
    return volume
}


StartGame.onclick = function() {
    mainMenu.style.display = `none`;
    preGamePreparation.style.display = `flex`;
    const click = snap.cloneNode() 
    click.volume = volume; 
    click.play()
}
backToMenu.onclick = function() {
    mainMenu.style.display = `flex`;
    preGamePreparation.style.display = `none`;
    const click = snap.cloneNode()
    click.volume = volume; 
    click.play()
}

Play.onclick = function() {
    preGamePreparation.style.display = `none`;
    mainGame.style.display = `block`
    StartMainGame()
    const click = snap.cloneNode()
    click.volume = volume; 
    click.play()
}

// settings \/

let selectScores = [maxScore5, maxScore10, maxScore15];

maxScore5.onclick = function() {
    maxScore = 5
    for (let i = 0; i<selectScores.length; i++) {
        selectScores[i].style.backgroundColor = `#0000003b`
    }
    maxScore5.style.backgroundColor = `#0000006e`
    console.log(maxScore)
}

maxScore10.onclick = function() {
    maxScore = 10
    for (let i = 0; i<selectScores.length; i++) {
        selectScores[i].style.backgroundColor = `#0000003b`
    }
    maxScore10.style.backgroundColor = `#0000006e`
    console.log(maxScore)
}



maxScore15.onclick = function() {
    maxScore = 15
    for (let i = 0; i<selectScores.length; i++) {
        selectScores[i].style.backgroundColor = `#0000003b`
    }
    maxScore15.style.backgroundColor = `#0000006e`
    console.log(maxScore)
}


setVisibleBoard.oninput = function() {

    scoreBoard.style.opacity = setVisibleBoard.value/100;
}


btnSettings.onclick = function() {
    mainMenu.style.display = `none`;
    settings.style.display = `flex`;
    const click = snap.cloneNode()
    click.volume = volume; 
    click.play()
}

goToMenu.onclick = function() {
    settings.style.display = `none`;
    mainMenu.style.display = `flex`;
    const click = snap.cloneNode()
    click.volume = volume; 
    click.play()
}

setBgColor.oninput = function() {
    wrap.style.backgroundColor = setBgColor.value
}

let buttons = document.getElementsByTagName(`button`)

setBtnColor.oninput = function() {
    for (let i = 0; i<buttons.length; i++) {
        buttons[i].style.backgroundColor = setBtnColor.value
    }
}

setBgBoardColor.oninput = function() {
    scoreBoard.style.backgroundColor = setBgBoardColor.value
}


