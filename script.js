var isOn = false;
function turnOn() {
    var bulb = document.getElementById("bulb");
    var button = document.querySelector("button");
    if (!isOn) {
        bulb.src = "https://www.w3schools.com/js/pic_bulbon.gif"; // Bulb on image
        button.textContent = "Turn Off";
        isOn = true;
    } else {
        bulb.src = "https://www.w3schools.com/js/pic_bulboff.gif"; // Bulb off image
        button.textContent = "Turn On";
        isOn = false;
    }
}
