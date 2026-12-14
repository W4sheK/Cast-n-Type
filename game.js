const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d")

ctx.imageSmoothingEnabled = false;

let state = "IDLE";

window.addEventListener("keydown", function(event) {
    if (event.code === "Space") {
        if (state === "IDLE") {
            state = "FISHING";
        } else {
            state = "IDLE";
        }
    }
});

function draw() {

}