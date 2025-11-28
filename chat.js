// Firebase config (BURANI DƏYİŞ!)
var firebaseConfig = {
 apiKey: "AIzaSyCyYcE0O1irEGnZ8O0AOxhpLX_NWX4tkLQ",
  authDomain:  "bionx-messenger-373ec.firebaseapp.com",
  databaseURL:"https://bionx-messenger-373ec-default-rtdb.firebaseio.com",
  projectId: "bionx-messenger-373ec",
  storageBucket: "bionx-messenger-373ec.firebasestorage.app",
  messagingSenderId:  "214986428590",
  appId: "1:214986428590:web:0493034d757fd884ac1d3f"
};
firebase.initializeApp(firebaseConfig);

let username = localStorage.getItem("username");
document.getElementById("myName").innerHTML = username;

// Mesaj göndərmə
function sendMessage() {
    let msg = document.getElementById("msgInput").value;
    if (msg.trim() === "") return;

    firebase.database().ref("messages").push({
        name: username,
        text: msg
    });

    document.getElementById("msgInput").value = "";
}

// Mesajları oxuma (real-time)
firebase.database().ref("messages").on("child_added", function(snapshot) {
    let data = snapshot.val();

    let msgDiv = document.createElement("div");
    msgDiv.className = "message";
    msgDiv.innerHTML = "<b>" + data.name + ":</b> " + data.text;

    document.getElementById("messages").appendChild(msgDiv);
});
