function welcome() {

alert("🇮🇳 Welcome to BharatVerse!\n\nHello  🚀\n\nThis website provides:\n\n⚖️ Legal Knowledge\n💰 Finance & Business\n🛡️ Cyber Security\n🎯 Career Guidance\n📚 Learning Resources\n\nTogether, let's empower India through knowledge.\n\nJai Hind! 🇮🇳");

}
function updateClock(){

let now = new Date();

let time = now.toLocaleTimeString();

document.getElementById("clock").innerHTML = time;

}

setInterval(updateClock,1000);

updateClock();function changeTheme(){

document.body.classList.toggle("light");

}