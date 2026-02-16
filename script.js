// Generate grid photos
let grid = document.getElementById("grid");
if(grid){
  for(let i=1;i<=14;i++){
    grid.innerHTML += `<img src="photos/photo${i}.jpg" onclick="openPopup(${i})">`;
  }
}

let likeCount = 24823;

function openPopup(i){
  document.getElementById("popup").style.display = "flex";
  document.getElementById("popupImg").src = `photos/photo${i}.jpg`;

  let captions = [
    "The Eshant saying sorry 😂",
    "Pookie Eshu 😏",
    "💀",
    "Chair durability test 🤣",
    "Meme potential detected",
    "Late night chaos",
    "Hat Tima Tim Tim",
    "That smile though",
    "Family > Everything ❤️",
    "Future influencer",
    "Eshu Oppa",
    "Faaaaaaaaah",
    "What is this behaviour?",
    "Charger connected successfully 🚀"
  ];

  document.getElementById("popupText").innerText = captions[i-1];

  likeCount = 24823;
  let likesEl = document.getElementById("likesText");

  setInterval(()=>{
    likeCount += Math.floor(Math.random()*15);
    likesEl.innerText = likeCount.toLocaleString() + " likes";
  }, 600);
}

function closePopup(){
  document.getElementById("popup").style.display = "none";
}
