let btn = document.querySelectorAll(".btn");
console.log(btn);
let p1 = "true";
let reset=document.querySelector(".reset")
let winpat=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let msg=document.querySelector(".msg")
let player1=document.querySelector(".player1")
let player2= document.querySelector(".player2")
let bb = document.querySelector(".bb")
let userPlayer1=prompt("player 1 name:")
let userPlayer2=prompt("player 2 name : ")
if(p1==="true"){
    player1.classList.add('ch')
}
function play(){
    for(let i of btn){
        i.addEventListener("click",()=>{
            if(p1==="true"){
                p1="false"
                i.innerText="X"
                player2.classList.add("ch")
                player1.classList.remove("ch")
            }else{
                i.innerText="0";
                p1="true"
                player2.classList.remove("ch")
                player1.classList.add("ch")
            }
            i.disabled=true
            check()

        })
        
        
    }
}
function check(){
    for(let i of winpat){
        if(btn[i[0]].innerText!==""&&btn[i[0]].innerText===btn[i[1]].innerText&&btn[i[1]].innerText===btn[i[2]].innerText){
            if(btn[i[0]].innerText==="X"){
                msg.innerText=`winner is ${userPlayer1}`
            }else{
                msg.innerText=`winner is ${userPlayer2} `
            }
            msg.classList.remove("hide")
            msg.classList.add("ch")
            bb.classList.remove("hide")
            console.log("hello")
            dis()
            player1.classList.remove("ch")
            player2.classList.remove("ch")
        }else if(btn[0].innerText!==""&&btn[1].innerText!==""&&btn[2].innerText!==""&&btn[3].innerText!==""&&btn[4].innerText!==""&&btn[5].innerText!==""&&btn[6].innerText!==""&&btn[7]!==""&&btn[8].innerText!==""){
    msg.innerText="match draw"
    msg.classList.remove("hide")
            msg.classList.add("ch")
            bb.classList.remove("hide")
            player1.classList.remove("ch")
            player2.classList.remove("ch")

}
        
    }
}
function dis(){
    for(let i of btn){
        i.disabled=true
    }
}
function ena(){
    for(let i of btn){
        i.disabled=false;
    }
}
reset.addEventListener("click",()=>{
    for(let i of btn){
        i.innerText="";

    }
    ena()
    p1="true";
    msg.classList.add("hide")
    bb.classList.add("hide")
    player1.classList.add("ch")
})
bb.addEventListener("click",()=>{
    for(let i of btn){
        i.innerText="";

    }
    ena()
    p1="true";
    msg.classList.add("hide")
    bb.classList.add("hide")
    player1.classList.add("ch")
})

play();
console.log(btn[0])
if(btn[0]!==""&&btn[1]!==""&&btn[2]!==""&&btn[3]!==""&&btn[4]!==""&&btn[5]!==""&&btn[6]!==""&&btn[7]!==""&&btn[8]!==""){
    msg.innerText 
}
player1.innerText=`${userPlayer1} chance`
player2.innerText=`${userPlayer2} chance`
