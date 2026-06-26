const popup=document.getElementById("popup");
const content=document.getElementById("content");
const music=document.getElementById("bgMusic");

document.addEventListener("click",function(){

music.play();

},{once:true});

function showPhoto(){

popup.style.display="flex";

content.innerHTML=`

<h2>My Favorite Person:33 </h2>

<img src="photo.jpg" class="photo">

`;

}

function showLetter(){

popup.style.display="flex";

content.innerHTML=`

<h2>💌 Happy Birthday!</h2>

<p>

Happy Birthday, my babyy! ❤️

I hope today brings you all the happiness you deserve.

Thank you for always making me smile and for being my safe place.

I'm so grateful to have you in my life.

May all your dreams come true.

I love you so much.

Enjoy your special day! 🎂💖

</p>

`;

}

function closePopup(){

popup.style.display="none";

}

function birthdayAnimation(){

const div=document.createElement("div");

div.id="birthday";

div.innerHTML=`

<h1>🎉 HAPPY BIRTHDAY! 🎉</h1>

<img src="nailong.png">

<h2>🐱 Nailong wishes you the happiest birthday! 💚</h2>

`;

document.body.appendChild(div);

for(let i=0;i<50;i++){

let b=document.createElement("div");

b.className="balloon";

b.innerHTML=["🎈","🎉","⭐","💖","🎂"][Math.floor(Math.random()*5)];

b.style.left=Math.random()*100+"%";

b.style.animationDuration=(3+Math.random()*4)+"s";

div.appendChild(b);

}

setTimeout(()=>{

div.remove();

},8000);

}