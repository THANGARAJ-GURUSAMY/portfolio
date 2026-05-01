// DARK MODE
document.getElementById("toggle").onclick = () => {
    document.body.classList.toggle("light");
};

// TYPING EFFECT
const text = ["Flutter Developer", "App Builder", "Problem Solver"];
let i = 0, j = 0, current = "", isDeleting = false;

function type() {
    current = text[i];

    if (isDeleting) {
        document.getElementById("typing").innerText = current.substring(0, j--);
    } else {
        document.getElementById("typing").innerText = current.substring(0, j++);
    }

    if (!isDeleting && j === current.length) {
        isDeleting = true;
        setTimeout(type, 1000);
        return;
    }

    if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i + 1) % text.length;
    }

    setTimeout(type, isDeleting ? 50 : 100);
}

type();