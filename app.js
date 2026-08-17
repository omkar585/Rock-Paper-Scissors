let userscore = 0;
let compscore = 0;

const  choices =document.querySelectorAll(".choice");
const msg = document.querySelector(" #msg");

const userscorepara = document.querySelector("#userscore");
const compscorepara = document.querySelector("#compscore");


const computerchoice = () => {
    const option = ["rock","paper","scissors"];
    const random = Math.floor(Math.random() * 3);
    return option[random];
}

const drawGame = () => {
    
        msg.innerText = "game has drawn ! play again";
        msg.style.backgroundColor = "blue";
         

};

const showwinner = (userwin,userchoice,computer) => {
    if(userwin){
        userscore ++;
        userscorepara.innerText = userscore;
        msg.innerText = `You Win ! ${userchoice} beats  ${computer}`;
        msg.style.backgroundColor = "green";

    } else{
        compscore ++;
        compscorepara.innerText = compscore;
        msg.innerText = `You Loss !  ${computer} beats  ${userchoice}`;
        msg.style.backgroundColor = "red";

    }

};

const playgame = (userchoice) =>{
    console.log("userchoice = ",userchoice);
    const computer =  computerchoice();
     console.log("computer = ",computer);

     if(userchoice === computer){
       drawGame();
     }
     else {
        let userwin = true ;

        if(userchoice === "rock"){
            userwin = computer === "paper" ? false : true;
        }
        else if(userchoice === "paper"){
            userwin = computer === "scissors" ? false :true;
        }
        else{
            userwin = computer ==="rock" ? false : true;
        }
        showwinner(userwin,userchoice,computer);
     }
     
};



choices.forEach((choice) =>{
    choice.addEventListener("click",() =>{
        const userchoice = choice.getAttribute("id");
        playgame( userchoice)
    })
})