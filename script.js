const chatBox = document.getElementById("chat-box");

async function sendMessage() {
  const inputField = document.getElementById("user-input");
  const userText = inputField.value;

  if (!userText) return;

  appendMessage(userText, "user");
  inputField.value = "";

  appendMessage("Typing...", "bot");

const response = await fetch("http://localhost:3000/api/chat", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ message: userText })
});


  const data = await response.json();
  const botReply = data.choices[0].message.content;
  removeTyping();
  appendMessage(botReply, "bot");
}

function appendMessage(message, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.innerText = message;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTyping() {
  const bots = document.querySelectorAll(".bot");
  if (bots.length > 0 && bots[bots.length - 1].innerText === "Typing...") {
    bots[bots.length - 1].remove();
  }
}

window.onload = function () {
  const inputField = document.getElementById("user-input");
  const sendButton = document.querySelector("button");

  inputField.addEventListener("keydown", function (event) {
    if (event.key === "Enter" && inputField.value.trim() !== "") {
      event.preventDefault();
      sendButton.click(); // ← this mimics a real Send button click
    }
  });
};
