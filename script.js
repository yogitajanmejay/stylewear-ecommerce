const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
    })
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
    })
}


/*Small Img to Mainimg */
var MainImg = document.getElementById("MainImg");
var smallImgs = document.getElementsByClassName("small-img");

for (let i = 0; i < smallImgs.length; i++) {
    smallImgs[i].onclick = function () {
        MainImg.src = smallImgs[i].src;
    };
}


