
let vaqt = 10;

setInterval(() => {

    document.getElementById("vaqt").innerText = vaqt;

    document.getElementById("yashil").style.background = "#222";
    document.getElementById("sariq").style.background = "#222";
    document.getElementById("qizil").style.background = "#222";

    if (vaqt >= 8) {
        document.getElementById("yashil").style.background = "red";
    }
    else if (vaqt >= 5) {
        document.getElementById("sariq").style.background = "yellow";
    }
    else {
        document.getElementById("qizil").style.background = "green";
    }

    vaqt--;

    if (vaqt < 0) {
        vaqt = 10;
    }

}, 1000);
