const gameCanvas=document.querySelector("#gameCanvas");

gameCanvas.width=window.innerWidth;
gameCanvas.height=window.innerHeight;
gameCanvas.style.background="yellow";

const context=gameCanvas.getContext("2d");
// context.fillStyle="red"

// context.fillRect(100,100,50,100);

// //context.fillRect(200,100,50,100);

// context.strokeStyle="green";

// context.strokeRect(300,300,50,50);

// context.beginPath();
// context.arc(200,200,50,0,Math.PI,false);

// context.moveTo(300,300);
// context.lineTo(400,400);
// context.lineTo(600,50);
// context.stroke();
// context.closePath();

// context.font="50px Arial"
// context.fillText("Hello",100,100);
// context.strokeText("Hello",200,100);


class Circle{
     
    constructor(x,y,radius,speed)
    {
        this.x=x;
        this.y=y;
        this.radius=radius;
        this.speed=speed;

    }

    //  display(x,y,radius)
    //  {
    //     this.x=x;
    //     this.y=y;
    //     this.radius=radius;
    //      console.log(this.x);
    //  }
     draw()
     {
        context.beginPath();
        context.arc(this.x+this.speed,this.y+this.speed,this.radius,0,Math.PI*2);
context.stroke();

     }
}
//Circle c;



// let c=new Circle(100,100,40);
// //c.display(100,200,50);
// c.draw();

// let c1=new Circle(200,200,40);
// //c.display(100,200,50);
// c1.draw();

// let circles=[];
// for(i=0;i<10;i++)
// {
//     let x=Math.random()*window.innerWidth;// 0 to windiow.innerWidth;
//     let y=Math.random()*window.innerHeight;// 0 to windiow.innerWidth;
    

//     let c=new Circle(x,y,50);
//     //c.draw();

//     circles.push(c);

// }
// circles.forEach((circle)=>{
//     circle.draw();

// })

let c=new Circle(100,100,50,5);
c.draw();


// console.log("First")
// setTimeout(test,0);
// console.log("Second");

// function test()
// {
//     console.log("test called");

// }
//setInterval(animate,100);
function animate()
{
    requestAnimationFrame(animate);

    context.clearRect(0,0,window.innerWidth,window.innerHeight);

    c.speed+=1;
    c.draw();

}
animate();
