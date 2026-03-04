let Input = document.getElementById("Input")
let Send = document.getElementById("Send")
let Geoloc = document.getElementById("Geolocation");
let messageContainer = document.getElementById("messageContainer")

let socket = new WebSocket("wss://ws.ifelse.io");

socket.onopen = function () {
    console.log("Connected to server");
};

Send.addEventListener("click", SendEcho)
function SendEcho(){
    const blank = document.createElement("div");
    blank.classList.add("UserMSG", "MSG")
    const text = document.createElement("p");
    text.innerHTML = Input.value;
    socket.send(Input.value);

    blank.appendChild(text)
    messageContainer.appendChild(blank)

    addMessageToChat("Server: " + Input.value);
}

function addMessageToChat(text) {
    const div = document.createElement("div");
    div.textContent = text;
    messageContainer.appendChild(div);
    div.classList.add("ServerMSG", "MSG")
}

Geoloc.addEventListener("click", SendGeo);

function SendGeo() {
    if (!navigator.geolocation) {
        alert("Geolocation not supported");
        return;
    }

    navigator.geolocation.getCurrentPosition(function (position) {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const mapLink = `https://www.openstreetmap.org/#map=18/${latitude}/${longitude}`;

        socket.send(`My location: ${latitude}, ${longitude}`);

        const blank = document.createElement("div");
        blank.classList.add("UserMSG", "MSG");

        const link = document.createElement("a");
        link.href = mapLink;
        link.textContent = "My location";
        link.target = "_blank";

        blank.appendChild(link);
        messageContainer.appendChild(blank);

    }, function () {
        alert("Unable to retrieve location");
    });
}