//1. Project Setup
// Html->canvas, javascript reference , canvas initlization (context)
//2. Player Creation
//3. Velocity=Speed in y direction
//4. Gravity, condition at bottom
//5. Platform
const gameCanvas=document.querySelector("#gameCanvas");
gameCanvas.width=window.innerWidth;
gameCanvas.height=window.innerHeight;
gameCanvas.style.background="yellow";
let gravity=0.5;
let speed=2;
const context=gameCanvas.getContext("2d");
const keys={
    right:{
        pressed:false
    },
    left:{
        pressed:false
    }
}

class Player{
    constructor(){
        this.position={
            x:100,
            y:250
        }
        this.velocity={
            x:0,
            y:speed
        }
        this.width=20;
        this.height=20;
    }
    draw()
    {
        context.fillStyle="black";

        context.fillRect(this.position.x,this.position.y,this.width,this.height)

    }
    update(){

        this.position.y+=this.velocity.y;
        this.position.x+=this.velocity.x;

        if(this.position.y+this.height+this.velocity.y<window.innerHeight)
        this.velocity.y+=gravity;
        else
            this.velocity.y=0;



        this.draw();

    }
}
class Platform{
    constructor(x,y,width,height)
    {
        this.position={
            x:x,
            y:y
        }
        this.width=width;
        this.height=height;
    }
    draw()
    {
        context.fillStyle="red";

        context.fillRect(this.position.x,this.position.y,this.width,this.height);

    }
}
const player=new Player();
player.draw();
const platform=new Platform(250,window.innerHeight-150,150,50);

platform.draw();


function animate()
{
    requestAnimationFrame(animate);
    context.clearRect(0,0,window.innerWidth,window.innerHeight);
platform.draw();

    player.update();
    
    if(keys.right.pressed && player.position.x<700)
        player.velocity.x=speed ;
    else if (keys.left.pressed && player.position.x>=151)
        player.velocity.x=-speed;
    else
        player.velocity.x=0;


    //updated x velocity, collision
    if(player.position.x+player.width+player.velocity.x>=platform.position.x)
        player.velocity.x=0;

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

addEventListener("keydown",(e)=>{
//console.log(e);
    if(e.key=="ArrowRight")
       keys.right.pressed=true;
    if(e.key=="ArrowLeft")
         keys.left.pressed=true;
    if(e.key=="ArrowUp")
        player.velocity.y=-13;


})
addEventListener("keyup",(e)=>{
//console.log(e);
    if(e.key=="ArrowRight")
       keys.right.pressed=false;
    if(e.key=="ArrowLeft")
        keys.left.pressed=false;

})