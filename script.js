  const firebaseConfig = {
    apiKey: "AIzaSyAMI7e16v4Z8njjsvlGIBpdOVZDMC1WCfg",
    authDomain: "chrihmahtree.firebaseapp.com",
    databaseURL: "https://chrihmahtree-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "chrihmahtree",
    storageBucket: "chrihmahtree.firebasestorage.app",
    messagingSenderId: "386765378588",
    appId: "1:386765378588:web:e0e8eceb8748f09eeb7bd9",
    measurementId: "G-B3VMCYM2L5"
  };

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");
const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");
const audio = document.querySelectorAll(".audio");


let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

audio.forEach((audios) => {
  audios.volume = 0.2;
});

function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";
    image.style.width = "100px";
    image.style.height = "100px";
 
    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });
 
    tree.appendChild(image);
 
    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});
 
function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}
 
cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;
        const name = nameInput.value.trim();
        const message = messageInput.value.trim();
 
    await notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
    await fetch("https://christmas-slack-bot.vercel.app/gift", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, message }),
  });
    messageInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", function () {
    writeBox.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});