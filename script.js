const chatBox = document.getElementById("chat-box");

function addMessage(message,sender){

    const div = document.createElement("div");

    div.classList.add("message");
    div.classList.add(sender);

    div.innerHTML = message;

    chatBox.appendChild(div);

    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(input){

    input = input.toLowerCase();

    if(input.includes("admission")){

        return `
        📚 Admission Information
        <br><br>
        Admissions are open for 2026.
        <br><br>
        Required Documents:
        <br>• SSC Marksheet
        <br>• HSC Marksheet
        <br>• Aadhaar Card
        <br>• Passport Size Photos
        `;
    }

    if(input.includes("course")){

        return `
        🎓 Available Courses
        <br><br>
        • B.Sc IT
        <br>• BCA
        <br>• B.Com
        <br>• BMS
        <br>• BA
        `;
    }

    if(input.includes("library")){

        return `
        📖 Library Timings
        <br><br>
        Monday - Saturday
        <br>8:00 AM - 6:00 PM
        <br>Sunday Closed
        `;
    }

    if(input.includes("event")){

        return `
        🎉 Upcoming Events
        <br><br>
        • Tech Fest - July 2026
        <br>• Cultural Day - August 2026
        <br>• Sports Week - September 2026
        `;
    }

    if(input.includes("contact")){

        return `
        ☎ Contact Information
        <br><br>
        Phone: +91 9876543210
        <br>Email: info@college.edu
        `;
    }

    return `
    🤖 Sorry, I didn't understand that.
    <br><br>
    Please ask about:
    <br>• Admission
    <br>• Courses
    <br>• Library
    <br>• Events
    <br>• Contact
    `;
}

function sendMessage(){

    const input = document.getElementById("userInput");

    const text = input.value.trim();

    if(text === "") return;

    addMessage(text,"user");

    input.value = "";

    const typing = document.createElement("div");

    typing.classList.add("typing");

    typing.innerHTML = `
    <span class="dot"></span>
    <span class="dot"></span>
    <span class="dot"></span>
    `;

    chatBox.appendChild(typing);

    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {

        typing.remove();

        addMessage(
            getBotReply(text),
            "bot"
        );

    },1500);
}

function quickMessage(text){

    addMessage(text,"user");

    const typing = document.createElement("div");

    typing.classList.add("typing");

    typing.innerHTML = `
    <span class="dot"></span>
    <span class="dot"></span>
    <span class="dot"></span>
    `;

    chatBox.appendChild(typing);

    setTimeout(() => {

        typing.remove();

        addMessage(
            getBotReply(text),
            "bot"
        );

    },1000);
}

document
.getElementById("userInput")
.addEventListener("keypress",function(e){

    if(e.key==="Enter"){
        sendMessage();
    }

});

/* Dark Mode */

const darkBtn =
document.getElementById("darkModeBtn");

darkBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        darkBtn.innerHTML="☀️";
    }else{
        darkBtn.innerHTML="🌙";
    }

});

/* Voice Input */

function startVoice(){

    const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

    if(!SpeechRecognition){
        alert("Speech Recognition is not supported.");
        return;
    }

    const recognition =
    new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.start();

    recognition.onresult = function(event){

        const speech =
        event.results[0][0].transcript;

        document.getElementById("userInput").value =
        speech;

        sendMessage();
    };
}