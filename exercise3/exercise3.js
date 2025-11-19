//int values to compute
let xp = 50;
let gold = 50;
let health = 100;

// status elements
let xp_amount = document.querySelector("#xp_amount");
let gold_amount = document.querySelector("#gold_amount");
let health_amount = document.querySelector("#health_amount");
// buttons
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
//text
const text = document.querySelector("#text");

// event listeners

button1.onclick = goStore;
button2.addEventListener('click',goCave);

function goStore(){
  text.innerText ="You entered the store";
  button1.innerText ="Buy 10 health (10 gold)";
  button2.innerText ="Buy weapon (30 gold)";
  button3.innerText ="Go back to town";

  button1.onclick = buyHealth; 
  button3.onclick = goTown;
}
function goTown(){
 button1.innerText = "Go to store";
 button2.innerText = "Go to cave";
 button3.innerText = "Fight dragon";

//  button1.onclick = goStore;
button1.addEventListener('click',goStore);
//  button2.onclick = goCave;
button2.addEventListener('click',goCave);
//  button3.onclick = goFight;
button3.addEventListener('click',goFight);
text.innerText = "You are in the town square.";
}
function buyHealth(){
  if(gold<10){
    text.innerText = "No enough gold";
    return;
  }
  else{
    gold -=10;
    health +=10;
    gold_amount.innerText = gold;
    health_amount.innerText = health;
    text.innerText = "You bought 10 health";
  }
}
function buyWeapon(){

}

function goCave(){
 button1.innerText = "Fight slime";
 button2.innerText = "Fight fanged beast";
 button3.innerText = "Go back to town";

 button3.onclick = goTown;
}
function goFight(){

}

