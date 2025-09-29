function randomInt(min,max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
let random1 = randomInt(1,6);
let random2 = randomInt(1,6);
console.log(random1,random2)

const doc1 = document.getElementsByClassName("img1")[0].setAttribute("src",`./images/dice${random1}.png`)

const doc2 = document.getElementsByClassName("img2")[0].setAttribute("src",`./images/dice${random2}.png`)


document.getElementById("myBtn").addEventListener("click", function () {
    location.reload(); // reloads the page
});

const header=document.getElementsByTagName("h1")
if(random1 == random2){
    header[0].innerHTML="🚩Match Draw🚩";
}
else if(random1 > random2){
    header[0].innerHTML="🚩Player 1 Won !!"
}
else{
    header[0].innerHTML="Player 2 Won !!🚩"
}