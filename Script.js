const output = document.getElementById("output");
const typeSound = document.getElementById("typeSound");

/* MATRIX RAIN */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "01";
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array.from({length: columns}).map(() => 1);

function drawMatrix() {
ctx.fillStyle = "rgba(0,0,0,0.05)";
ctx.fillRect(0, 0, canvas.width, canvas.height);

ctx.fillStyle = "#0f0";
ctx.font = fontSize + "px monospace";

drops.forEach((y, i) => {
const text = letters[Math.floor(Math.random() * letters.length)];
ctx.fillText(text, i * fontSize, y * fontSize);

```
if (y * fontSize > canvas.height && Math.random() > 0.975)
  drops[i] = 0;

drops[i]++;
```

});
}
setInterval(drawMatrix, 30);

/* SCREEN ELEMENTS */
const boot = document.getElementById("boot");
const login = document.getElementById("login");
const terminal = document.getElementById("terminal");

/* BOOT SEQUENCE */
setTimeout(() => {
boot.innerText = "Loading secure modules...";
}, 1500);

setTimeout(() => {
boot.classList.add("hidden");
login.classList.remove("hidden");
crackPassword();
}, 3000);

/* PASSWORD CRACK */
function crackPassword() {
const pass = "FINAL_ACCESS_007";
let i = 0;

function type() {
if (i <= pass.length) {
document.getElementById("password").innerText = pass.substring(0, i);
typeSound.currentTime = 0;
typeSound.play();
i++;
setTimeout(type, 120);
} else {
setTimeout(() => {
login.classList.add("hidden");
terminal.classList.remove("hidden");
startHack();
}, 800);
}
}
type();
}

/* TERMINAL FLOW */
const lines = [
"Target Identified...",
"IP: 172.16.254.1",
"Tracking location: Kerala, India 📍",
"Bypassing firewall...",
"Injecting scripts...",
"Decrypting files...",
"ACCESS GRANTED ✅",
"Downloading data...",
"System override complete ⚠️"
];

let i = 0;

function startHack() {
function nextLine() {
if (i < lines.length) {
let text = lines[i];
let j = 0;

```
  function typeChar() {
    if (j < text.length) {
      output.innerHTML += text[j];
      typeSound.currentTime = 0;
      typeSound.play();
      j++;
      setTimeout(typeChar, 20);
    } else {
      output.innerHTML += "<br>";
      i++;
      setTimeout(nextLine, 300);
    }
    output.scrollTop = output.scrollHeight;
  }

  typeChar();
} else {
  loopLogs();
}
```

}
nextLine();
}

/* LOOP LOGS */
function loopLogs() {
const logs = [
"Monitoring system...",
"Encrypting traffic...",
"Maintaining access...",
"No trace detected...",
"System stable..."
];

setInterval(() => {
const log = logs[Math.floor(Math.random() * logs.length)];
output.innerHTML += log + "<br>";
output.scrollTop = output.scrollHeight;
}, 1200);
}
}
const output = document.getElementById("output");
const typeSound = document.getElementById("typeSound");
const alarm = document.getElementById("alarm");

/* MATRIX */
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "01";
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array.from({length: columns}).map(() => 1);

function drawMatrix() {
ctx.fillStyle = "rgba(0,0,0,0.05)";
ctx.fillRect(0, 0, canvas.width, canvas.height);

ctx.fillStyle = "#0f0";
ctx.font = fontSize + "px monospace";

drops.forEach((y, i) => {
const text = letters[Math.floor(Math.random() * letters.length)];
ctx.fillText(text, i * fontSize, y * fontSize);

```
if (y * fontSize > canvas.height && Math.random() > 0.975)
  drops[i] = 0;

drops[i]++;
```

});
}
setInterval(drawMatrix, 30);

/* ELEMENTS */
const boot = document.getElementById("boot");
const login = document.getElementById("login");
const terminal = document.getElementById("terminal");
const camera = document.getElementById("camera");
const alertBox = document.getElementById("alert");

/* BOOT */
setTimeout(() => {
boot.innerText = "Loading secure modules...";
}, 1500);

setTimeout(() => {
boot.classList.add("hidden");
login.classList.remove("hidden");
crackPassword();
}, 3000);

/* PASSWORD */
function crackPassword() {
const pass = "ULTRA_ACCESS_999";
let i = 0;

function type() {
if (i <= pass.length) {
document.getElementById("password").innerText = pass.substring(0, i);
typeSound.currentTime = 0;
typeSound.play();
i++;
setTimeout(type, 100);
} else {
setTimeout(() => {
login.classList.add("hidden");
terminal.classList.remove("hidden");
startHack();
}, 800);
}
}
type();
}

/* TERMINAL */
const lines = [
"Target locked...",
"IP: 10.0.0.5",
"Tracking location...",
"Accessing device camera...",
];

let i = 0;

function startHack() {
function next() {
if (i < lines.length) {
let text = lines[i];
let j = 0;

```
  function typeChar() {
    if (j < text.length) {
      output.innerHTML += text[j];
      typeSound.currentTime = 0;
      typeSound.play();
      j++;
      setTimeout(typeChar, 20);
    } else {
      output.innerHTML += "<br>";
      i++;
      setTimeout(next, 300);
    }
    output.scrollTop = output.scrollHeight;
  }

  typeChar();
} else {
  showCamera();
}
```

}
next();
}

/* CAMERA */
function showCamera() {
terminal.classList.add("hidden");
camera.classList.remove("hidden");

setTimeout(() => {
triggerAlert();
}, 3000);
}

/* ALERT */
function triggerAlert() {
camera.classList.add("hidden");
alertBox.classList.remove("hidden");
alarm.play();
}
}