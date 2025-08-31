let moon = document.querySelector(".moon");
let sun = document.querySelector(".sun");
let body = document.querySelector("body");

moon.addEventListener("click", () => {
    body.classList.toggle("dark"); // يغير الوضع من عادي لليلي أو العكس
});

sun.addEventListener("click", () => {
    body.classList.toggle("dark"); // نفس الشيء
});
