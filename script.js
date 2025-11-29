document.addEventListener("DOMContentLoaded", () => {

    const title = document.querySelector("h1");
    const nav = document.querySelector("nav");
    const mainContent = document.querySelector("main");
    const aside = document.querySelector("aside");

    // 1. Judul berubah saat halaman dimuat
    title.textContent = "Belajar JavaScript Dasar - Interaksi Pertama! 😀";

    // 2. Navigation toggle saat klik judul
    title.addEventListener("click", () => {
        nav.classList.toggle("show-nav");
    });

    // 3. Paragraf artikel pertama berubah ketika diklik
    const targetParagraph = document.querySelector("article:first-of-type > p");

    document.querySelector("article:first-of-type").addEventListener("click", () => {
        targetParagraph.textContent = 
        "Tetap konsisten dalam mengerjakan tugas yang tidak ada habisnya!";
    });

    // 4. Dark mode jika tekan tombol D
    document.addEventListener("keydown", (event) => {
        if (event.key === "d" || event.key === "D") {
            document.body.classList.toggle("dark");
        }
    });

    // 5. Hitung klik pada main content
    let count = 0;
    mainContent.addEventListener("click", () => {
        count++;
        aside.textContent = `Kamu klik konten ini sebanyak ${count} kali`;
    });
});

// 6. Font navbar berubah saat tekan F
document.addEventListener("keydown", (event) => {
    if (event.key === "f" || event.key === "F") {
        const navList = document.querySelector("nav ul");
        navList.style.fontSize =
        navList.style.fontSize === "26px" ? "18px" : "26px";
    }
});

// 7. Background berubah setiap scroll 200px
let lastScrollChange = 0;
const colors = ["#ffeaea", "#e8faff", "#fff6d9", "#f0e8ff", "#e0ffe8"];
let colorIndex = 0;

window.addEventListener("scroll", () => {
    if (window.scrollY - lastScrollChange >= 200) {
        colorIndex = (colorIndex + 1) % colors.length;
        document.body.style.backgroundColor = colors[colorIndex];
        lastScrollChange = window.scrollY;
    }
});
console.log("Perubahan berhasil di-commit!");