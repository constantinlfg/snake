const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const tailleGrille = 20;
let score = 0;
let vitesse = 100;
let changementDirection = false;
let foodX;
let foodY;

let dx = tailleGrille;
let dy = 0;

let snake = [
    {x: 200, y: 200},
    {x: 180, y: 200},
    {x: 160, y: 200}
];

genererNourriture();
main();

document.addEventListener("keydown", changerDirection);

function main() {
    if (finDuJeu()) {
        setTimeout(() => {
            alert("Game Over ! Ton score final est de : " + score + "\nRecharge la page pour rejouer.");
        }, 10);
        return;
    }

    changementDirection = false;
    setTimeout(function() {
        effacerCanvas();
        dessinerNourriture();
        avancerSnake();
        dessinerSnake();
        main();
    }, vitesse);
}

function effacerCanvas() {
    ctx.fillStyle = "#34495e";
    ctx.strokestyle = "#ecf0f1";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeRect(0, 0, canvas.width, canvas.height);
}

function dessinerSnake() {
    snake.forEach(dessinerMorceauSnake);
}

function dessinerMorceauSnake(morceau, index) {
    ctx.fillStyle = index === 0 ? "#27ae60" : "#2ecc71";
    ctx.strokestyle = "#2c3e50";
    ctx.fillRect(morceau.x, morceau.y, tailleGrille, tailleGrille);
    ctx.strokeRect(morceau.x, morceau.y, tailleGrille, tailleGrille);
}

function avancerSnake() {
    const tete = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(tete);

    const aMangeNourriture = snake[0].x === foodX && snake[0].y === foodY;
    if (aMangeNourriture) {
        score += 10;
        document.getElementById('score').innerHTML = "Score : " + score;
        genererNourriture();
        if(vitesse > 50) vitesse -= 2; 
    } else {
        snake.pop();
    }
}

function changerDirection(event) {
    const FLECHE_GAUCHE = 37;
    const FLECHE_DROITE = 39;
    const FLECHE_HAUT = 38;
    const FLECHE_BAS = 40;

    if (changementDirection) return;
    const toucheAppuyee = event.keyCode;

    const vaEnHaut = dy === -tailleGrille;
    const vaEnBas = dy === tailleGrille;
    const vaADroite = dx === tailleGrille;
    const vaAGauche = dx === -tailleGrille;

    if (toucheAppuyee === FLECHE_GAUCHE && !vaADroite) {
        dx = -tailleGrille;
        dy = 0;
        changementDirection = true;
    }
    if (toucheAppuyee === FLECHE_HAUT && !vaEnBas) {
        dx = 0;
        dy = -tailleGrille;
        changementDirection = true;
    }
    if (toucheAppuyee === FLECHE_DROITE && !vaAGauche) {
        dx = tailleGrille;
        dy = 0;
        changementDirection = true;
    }
    if (toucheAppuyee === FLECHE_BAS && !vaEnHaut) {
        dx = 0;
        dy = tailleGrille;
        changementDirection = true;
    }
}

function finDuJeu() {
    for (let i = 4; i < snake.length; i++) {
        if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
    }

    const toucheMurGauche = snake[0].x < 0;
    const toucheMurDroite = snake[0].x >= canvas.width;
    const toucheMurHaut = snake[0].y < 0;
    const toucheMurBas = snake[0].y >= canvas.height;

    return toucheMurGauche || toucheMurDroite || toucheMurHaut || toucheMurBas;
}

function nombreAleatoire(min, max) {
    return Math.round((Math.random() * (max - min) + min) / tailleGrille) * tailleGrille;
}

function genererNourriture() {
    foodX = nombreAleatoire(0, canvas.width - tailleGrille);
    foodY = nombreAleatoire(0, canvas.height - tailleGrille);
    
    snake.forEach(function aMange(part) {
        const estSurLeSerpent = part.x == foodX && part.y == foodY;
        if (estSurLeSerpent) genererNourriture();
    });
}

function dessinerNourriture() {
    ctx.fillStyle = '#e74c3c';
    ctx.strokestyle = '#c0392b';
    ctx.fillRect(foodX, foodY, tailleGrille, tailleGrille);
    ctx.strokeRect(foodX, foodY, tailleGrille, tailleGrille);
}