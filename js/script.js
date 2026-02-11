//1. Project Setup
// Html->canvas, javascript reference , canvas initlization (context)
//2. Player Creation
//3. Velocity=Speed in y direction
//4. Gravity, condition at bottom
//5. Platform
//6. Platform collision (x,y)
//7. Multiple Plaforms
//8. Scrolling Effect
//9. Win Condition
//10. 

let offset=0;

const backImage=new Image();
backImage.src="./images/background.png";

const hillsImage=new Image();
hillsImage.src="./images/hills.png";

const platformSmall=new Image();
platformSmall.src="./images/PlatformsmallTall.png";

const platformBig=new Image();
platformBig.src="./images/platform.png";



const gameCanvas = document.querySelector("#gameCanvas");
gameCanvas.width = window.innerWidth;
gameCanvas.height = window.innerHeight;
gameCanvas.style.background = "yellow";
let gravity = 0.5;
let speed = 2;
const context = gameCanvas.getContext("2d");
const keys = {
    right: {
        pressed: false
    },
    left: {
        pressed: false
    }
}

class Player {
    constructor() {
        this.position = {
            x: 100,
            y: 250
        }
        this.velocity = {
            x: 0,
            y: speed
        }
        this.width = 20;
        this.height = 20;
    }
    draw() {
        context.fillStyle = "black";

        context.fillRect(this.position.x, this.position.y, this.width, this.height)

    }
    update() {

        this.position.y += this.velocity.y;
        this.position.x += this.velocity.x;

        if (this.position.y + this.height + this.velocity.y < window.innerHeight)
            this.velocity.y += gravity;
        else
        {
            this.velocity.y = 0;
           setTimeout(()=>{ window.location.reload();},200);
        }



        this.draw();

    }
}
class Platform {
    constructor(x, y, width, height) {
        this.position = {
            x: x,
            y: y
        }
        this.width = width;
        this.height = height;
    }
    draw() {
        context.fillStyle = "red";

        context.fillRect(this.position.x, this.position.y, this.width, this.height);

    }
}
const player = new Player();
player.draw();
const platforms = [];

const platform1 = new Platform(750, window.innerHeight - 150, 130, 30);
const platform = new Platform(250, window.innerHeight - 150, 30, 100);
const platform2 = new Platform(550, window.innerHeight - 150, 30, 100);
//Base
const platform3 = new Platform(0, window.innerHeight-50, 400, 50);

const platform4 = new Platform(450, window.innerHeight-50, 1000, 50);

platforms.push(platform, platform1, platform2,platform3,platform4);

platform.draw();


function animate() {
    requestAnimationFrame(animate);
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    context.drawImage(backImage,0,0);
     context.drawImage(hillsImage,0-offset,0);

    platforms.forEach((platform) => {
        platform.draw();

    })

    player.update();

    if (keys.right.pressed && player.position.x < 700)
        player.velocity.x = speed;
    else if (keys.left.pressed && player.position.x >= 151)
        player.velocity.x = -speed;
    else {
        
        player.velocity.x = 0;
        if (keys.right.pressed) {
            offset+=speed;
            platforms.forEach((platform) => {
                platform.position.x-= speed;

            })
        }
        if (keys.left.pressed) {
            offset-=speed;
            platforms.forEach((platform) => {
                platform.position.x += speed;

            })
        }
    }

    //console.log("Offset",offset);

    platforms.forEach((platform) => {

        //updated x velocity, collision
        if (player.position.x + player.width + player.velocity.x >= platform.position.x &&
            player.position.x <= platform.position.x + platform.width

            && player.position.y + player.height >= platform.position.y &&

            player.position.y <= platform.position.y + platform.height
        )
            player.velocity.x = 0;

        if (player.position.y + player.height <= platform.position.y &&
            player.position.y + player.height + player.velocity.y >= platform.position.y &&
            player.position.x + player.width >= platform.position.x &&
            player.position.x <= platform.position.x + platform.width

        )
            player.velocity.y = 0;

    })


}
animate();

// addEventListener("keydown",(e)=>{
// //console.log(e);
//     if(e.key=="ArrowRight")
//         player.velocity.x=speed;
//     if(e.key=="ArrowLeft")
//         player.velocity.x=-speed;

// })
// addEventListener("keyup",(e)=>{
// //console.log(e);
//     if(e.key=="ArrowRight")
//         player.velocity.x=0;
//     if(e.key=="ArrowLeft")
//         player.velocity.x=0;

// })

addEventListener("keydown", (e) => {
    //console.log(e);
    if (e.key == "ArrowRight")
        keys.right.pressed = true;
    if (e.key == "ArrowLeft")
        keys.left.pressed = true;
    if (e.key == "ArrowUp")
        player.velocity.y = -13;


})
addEventListener("keyup", (e) => {
    //console.log(e);
    if (e.key == "ArrowRight")
        keys.right.pressed = false;
    if (e.key == "ArrowLeft")
        keys.left.pressed = false;

})