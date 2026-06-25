const backgrounds = [
    "linear-gradient(135deg, #141E30, #243B55)",
    "linear-gradient(135deg, #ff512f, #dd2476)",
    "linear-gradient(135deg, #00c6ff, #0072ff)",
    "linear-gradient(135deg, #11998e, #38ef7d)",
    "linear-gradient(135deg, #8e2de2, #4a00e0)",
    "linear-gradient(135deg, #f7971e, #ffd200)"
];
let index = 0;
setInterval(() => {
    document.body.style.background = backgrounds[index];
    index++;
    if(index >= backgrounds.length){
        index = 0;
    }
}, 3000);
const form = document.getElementById("guestForm");
const messagesDiv = document.getElementById("messages");
async function loadMessages() {
    const res = await fetch("http://localhost:5000/messages");
    const data = await res.json();
    messagesDiv.innerHTML = "";
    data.forEach(item => {
        messagesDiv.innerHTML += `
    <div class="message-card">
        <h2>👤 ${item.name}</h2>
        <hr>
        <p>💬 ${item.message}</p>
    </div>
`;
    });
}
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const message = document.getElementById("message").value;
    await fetch("http://localhost:5000/messages", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            message
        })
    });
    form.reset();
    loadMessages();
});
loadMessages();