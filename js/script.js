const main = document.querySelector("main");
const listeLi = document.querySelectorAll("main li");
const listeImage = document.querySelectorAll("img");

const image1 = listeImage[0];

main.addEventListener("click",function(){
    for (let i = 0; i < listeLi.length; i++){
        listeLi[i].computedStyleMap.backgroundColor = "green";
    }
});

image1.src = "";