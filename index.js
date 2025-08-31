var randomNumber1;
randomNumber1=Math.round(Math.random()*6)+1;
if(randomNumber1===1){
    let img= document.querySelector(".img1");
    img.src="/images/dice1.png";
}
else if(randomNumber1===2){
let img= document.querySelector(".img1");
    img.src="/images/dice2.png";
}
else if(randomNumber1===3){
    let img= document.querySelector(".img1");
    img.src="/images/dice3.png";
}
else if(randomNumber1===4){
    let img= document.querySelector(".img1");
    img.src="/images/dice4.png";
}
else if(randomNumber1===5){
    let img= document.querySelector(".img1");
    img.src="/images/dice5.png";
}
else{
    let img= document.querySelector(".img1");
    img.src="/images/dice6.png";
}

var randomNumber2;
randomNumber2=Math.round(Math.random()*6);
if(randomNumber2===1){
    let img= document.querySelector(".img2");
    img.src="/images/dice1.png";
}
else if(randomNumber2===2){
    let img= document.querySelector(".img2");
    img.src="/images/dice2.png";
}
else if(randomNumber2===3){
   let img= document.querySelector(".img2");
    img.src="/images/dice3.png"; 
}
else if(randomNumber2===4){
    let img= document.querySelector(".img2");
    img.src="/images/dice4.png";
}
else if(randomNumber2===5){
    let img= document.querySelector(".img2");
    img.src="/images/dice5.png";
}
else {
let img= document.querySelector(".img2");
    img.src="/images/dice6.png";
}

if(randomNumber1>randomNumber2){
    document.querySelector("h1").innerHTML="Player1 is Winner";
}
else if(randomNumber1<randomNumber2){
    document.querySelector("h1").innerHTML="Player2 is Winner";
}
else {
    document.querySelector("h1").innerHTML="Draw!";
}




