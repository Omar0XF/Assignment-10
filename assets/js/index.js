// catching scroll position
var navLinks = document.querySelectorAll("a[role=menuitem]");
var sections = document.querySelectorAll("main section");

window.addEventListener("scroll", function () {
  for (var i = 0; i < sections.length; i++) {
    if (
      window.scrollY >= sections[i].offsetTop &&
      window.scrollY < sections[i].offsetTop + sections[i].offsetHeight
    ) {
      for (var j = 0; j < navLinks.length; j++) {
        navLinks[j].classList.remove("active");
        if (
          navLinks[j].getAttribute("href") ===
          "#" + sections[i].getAttribute("id")
        )
          navLinks[j].classList.add("active");
      }
    }
  }
});
//=======================================================
var toTop = document.querySelector("#scroll-to-top");
toTop.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
console.log(toTop);
window.addEventListener("scroll", function () {
  if (window.scrollY > 200) {
    toTop.classList.remove("opacity-0", "invisible");
  } else {
    toTop.classList.add("opacity-0", "invisible");
  }
});
//=======================================================
var buttons = document.querySelectorAll("button[data-filter]");
var WorkItems = document.querySelectorAll(".portfolio-item");
console.log(buttons);

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function (e) {
    var clickedBtn = e.target;
    for (var j = 0; j < WorkItems.length; j++) {
      if (clickedBtn.getAttribute("data-filter") == "all") {
        WorkItems[j].classList.remove("d-none");
      } else if (
        clickedBtn.getAttribute("data-filter") ==
        WorkItems[j].getAttribute("data-category")
      ) {
        WorkItems[j].classList.remove("d-none");
      } else {
        WorkItems[j].classList.add("d-none");
      }
    }
  });
}
//=======================================================
var gearBtn = document.querySelector("#settings-toggle");
var sidebar = document.querySelector("#settings-sidebar");
var btnsFont = document.querySelectorAll(".font-option");


gearBtn.addEventListener("click", function () {
  sidebar.classList.remove("translate-x-full");
  gearBtn.style.right = "20rem";
});

for (var i = 0; i < btnsFont.length; i++) {
  btnsFont[i].addEventListener("click", function (e) {
    for (var j = 0; j < btnsFont.length; j++) {
      btnsFont[j].classList.remove("active");
    }
    var currentFont = "font-" + e.currentTarget.getAttribute("data-font")    
    e.currentTarget.classList.add("active")
    if(document.body.classList.contains("font-cairo")){
      document.body.classList.replace("font-cairo",currentFont)
    }
    else if(document.body.classList.contains("font-tajawal")){
      document.body.classList.replace("font-tajawal",currentFont)
    }
    else if(document.body.classList.contains("font-alexandria")){
      document.body.classList.replace("font-alexandria",currentFont)
    }
   
  });
}
// * THEME MODE TOGGLE
var themeBtn = document.querySelector("#theme-toggle-button")
themeBtn.addEventListener("click",function(){
  if(document.documentElement.classList.contains("dark"))
  document.documentElement.classList.remove("dark");
  else{
    document.documentElement.classList.add("dark");
  }
})
// * Testimonials Carousel 
var prev = document.querySelector("#prev-testimonial")
var next = document.querySelector("#next-testimonial")
var testimonialSlider = document.querySelector("#testimonials-carousel")
var indicators = document.querySelectorAll(".carousel-indicator")
for(var i = 0; i < indicators.length; i++){
  indicators[i].addEventListener("click",function(e){
    clearActive();
    e.target.classList.add("active","bg-accent")
    e.target.classList.remove("dark:bg-slate-600")
    var index = e.target.getAttribute("data-index")
    testimonialSlider.style.transform = `translateX(${(100/3)* index}%)`
  })
}
var val = 0;
var step = 0;
testimonialSlider.style.transform = `translateX(${val}%)`
next.addEventListener("click", function(){
  step++;
  if(step == 4){
    step = 0;
  }
  val = (100/3) * step
  console.log(step, val);
  testimonialSlider.style.transform = `translateX(${val}%)`
})
prev.addEventListener("click", function(){
  step--;
  if(step < 0){
    step = 3;
  }
  val = (100/3) * step
  testimonialSlider.style.transform = `translateX(${val}%)`
  console.log(step, val)
})
function clearActive(){
  for(var i = 0; i < indicators.length; i++){
  indicators[i].classList.remove("active","bg-accent")
  indicators[i].classList.add("dark:bg-slate-600")
}
}