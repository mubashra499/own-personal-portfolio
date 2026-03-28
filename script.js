window.addEventListener("scroll",()=>{
    let skill=document.querySelectorAll(".fill");
    skill.forEach((bar)=>{
        let position=bar.getBoundingClientRect().top;
        if(position<window.innerHeight-100){
            bar.style.width=bar.getAttribute("data-width");

        }
    });

});
var typed=new Typed(".text",{
    String:["frontend developer","Figma","Software Engineering Student"],
    typedSpeed:100,
    backSpeed:60,
    loop:true
});ScrollReveal().reveal(".about, .projects, .contact", {
    origin: "bottom",
    distance: "50px",
    duration: 1000,
    reset: true
});
let topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
    window.scrollTo({top:0, behavior:'smooth'});
});
window.addEventListener("scroll", () => {
    let nav = document.querySelector("nav");
    nav.classList.toggle("scrolled", window.scrollY > 50);
});