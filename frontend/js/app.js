// ========================================
// ALWAYS - Chat Application
// ========================================


// ---------- Message Elements ----------

const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messages = document.getElementById("messages");


// ---------- Send Message ----------

function sendMessage() {

    const messageText = messageInput.value.trim();

    // Don't send an empty message
    if (messageText === "") {
        return;
    }

    // Create a new message
    const message = document.createElement("div");

    message.classList.add("message", "sent");

    message.innerHTML = `
        <p>${messageText}</p>
        <span>Now ✓</span>
    `;

    // Add the message to the conversation
    messages.appendChild(message);

    // Clear the input
    messageInput.value = "";

    // Scroll to the newest message
    messages.scrollTop = messages.scrollHeight;
}


// Send when button is clicked
sendBtn.addEventListener("click", sendMessage);


// Send when Enter is pressed
messageInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});


// ========================================
// Mobile Chat Navigation
// ========================================

const chatApp = document.querySelector(".chat-app");
const chatItems = document.querySelectorAll(".chat-item");
const backToChats = document.getElementById("backToChats");

const chatMessages = {
    abhi: [
        { type: "received", text: "Hello! 👋", time: "8:40 PM" },
        { type: "sent", text: "Hey! How are you?", time: "8:41 PM ✓✓" },
        { type: "received", text: "I'm good! What about you?", time: "8:41 PM" },
        { type: "sent", text: "I'm doing great.", time: "8:42 PM ✓✓" }
    ],

    rahul: [
        { type: "received", text: "Hey!", time: "7:28 PM" },
        { type: "sent", text: "What's up?", time: "7:29 PM ✓✓" },
        { type: "received", text: "See you tomorrow.", time: "7:30 PM" }
    ],

    college: [
        { type: "received", text: "Hey everyone! 👋", time: "6:10 PM" },
        { type: "sent", text: "What's the plan?", time: "6:12 PM ✓✓" },
        { type: "received", text: "Let's meet tomorrow.", time: "6:15 PM" }
    ],

    suresh: [
        { type: "received", text: "Send me the file.", time: "Yesterday" },
        { type: "sent", text: "Sure, I'll send it.", time: "Yesterday ✓✓" }
    ]
};

function loadMessages(chatName) {

    messages.innerHTML = "";

    chatMessages[chatName].forEach(function (message) {

        const messageDiv = document.createElement("div");

        messageDiv.classList.add("message", message.type);

        messageDiv.innerHTML = `
            <p>${message.text}</p>
            <span>${message.time}</span>
        `;

        messages.appendChild(messageDiv);
    });

    messages.scrollTop = messages.scrollHeight;
}

// ---------- Open Conversation ----------

chatItems.forEach(function (chat) {

    chat.addEventListener("click", function (event) {

        event.preventDefault();

        const chatName = chat.dataset.chat;

        loadMessages(chatName);

        const conversationName =
            document.querySelector(".conversation-user strong");

        if (chatName === "abhi") {
            conversationName.textContent = "Abhi";
        }

        if (chatName === "rahul") {
            conversationName.textContent = "Rahul";
        }

        if (chatName === "college") {
            conversationName.textContent = "College Group";
        }

        if (chatName === "suresh") {
            conversationName.textContent = "Suresh";
        }

        chatApp.classList.add("show-conversation");

    });

});


// ---------- Back to Chat List ----------

backToChats.addEventListener("click", function () {

    chatApp.classList.remove("show-conversation");

});