let btn = document.getElementById("no");

btn.addEventListener("mouseover", function() {

    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 50)

    btn.style.left = x + "px";
    btn.style.top = y + "px";
})


let yes = document.getElementById("yes");

yes.addEventListener("click", function() {

    window.location.href = "two.html";
})