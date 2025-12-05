document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector("h1");
    const nav = document.querySelector("nav");
    const mainContent = document.querySelector("main"); 
    const aside = document.querySelector("aside");
    let count = 0;

    title.textContent = "belajar javascript Dasar - Interaksi pertama!";
    title.addEventListener("click", () => {
       nav.classList.toggle("show-nav")
       title.style.color = `hsl(${Math.random() * 360}, 80%, 50%)`;
})

});
  
    const btnDark = document.getElementById("toggle-dark");
    const btnResize = document.getElementById("resize-title");
    const btnRandom = document.getElementById("random-theme");
    const btnCangetext = document.getElementById("chage-text");


btnDark.addEventListener("click", ("click"), () => {
    let size = parseInt(window.getComputedStyle(title).fontSize);
    title.style.fontSize = (size + 5) + "px";
});

btnRandom.addEventListener("click", () => {
  dokument.body.style.backgroundColor = `hsl(${Math.random()*360}, 50, 80%)`;
});

mainContent.addEventListener("click", () => {
    count++;
    aside.textContent = `Kamu klik konten ini sebanyak ${count} kali`;
});

btnCangetext.addEventListener("click", () => {
    firstParagraph.textContent = "Teks paragraf ini di ubah melalui tombol";
});

window.addEventListener("scroll", () => {
    if(window.scrollY > 200) {
        document.body.style.backgroundColor = `hsl(${Math.random()*360}, 40%, 85%)`;
    }
});

    document.addEventListener("keydown", (event) => {
        if(event.key === "d") {
            document.body.classList.toggle("dark");
        }

    let cont = 0;
    mainContent.addEventListener("click", () => {
        count++;
        aside.textContent = `kamu klik konten ini sebanyak ${count} kali`;
    })
});
