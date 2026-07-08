// let text = document.getElementById('text');
// let leaf = document.getElementById('leaf');
// let hill1 = document.getElementById('hill1');
// let hill4 = document.getElementById('hill4');
// let hill5 = document.getElementById('hill5');

// window.addEventListener('scroll',() => {
//     let value = window.scrollY;


//     text.style.marginTop =value * 2.5+'px';
//     leaf.style.top=value * -1.5+'px';
//     leaf.style.left=value * 1.5+'px';
//     hill5.style.left=value * 1.5+'px';
//     hill4.style.left=value * -1.5+'px';
//     hill1.style.top=value * 1 +'px';
// });

const text = document.getElementById("text");
const leaf = document.getElementById("leaf");
const hill1 = document.getElementById("hill1");
const hill4 = document.getElementById("hill4");
const hill5 = document.getElementById("hill5");

window.addEventListener("scroll", () => {
    const value = window.scrollY;

    // Text moves down
    if (text) {
        text.style.transform = `translateY(${value * 2.5}px)`;
    }

    // Leaf moves diagonally
    if (leaf) {
        leaf.style.transform = `translate(${value * 1.5}px, ${-value * 1.5}px) rotate(${value * 0.1}deg)`;
    }

    // Hills
    if (hill5) {
        hill5.style.transform = `translateX(${value * 1.5}px)`;
    }

    if (hill4) {
        hill4.style.transform = `translateX(${-value * 1.5}px)`;
    }

    if (hill1) {
        hill1.style.transform = `translateY(${value}px)`;
    }
});

