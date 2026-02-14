
 window.addEventListener("scroll", function() {
    const nav = document.querySelector("nav");
    if (window.scrollY > 50) {
        nav.style.background = "rgba(10,15,44,0.9)";
        nav.style.backdropFilter = "blur(10px)";
    } else {
        nav.style.background = "transparent";
    }
});


// Counter Animation
const counters = document.querySelectorAll('.stat h2');

counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.getAttribute('data-target');
        const current = +counter.innerText.replace(/\D/g,'');
        const increment = target / 100;

        if(current < target){
            counter.innerText = Math.ceil(current + increment) + 
                (counter.innerText.includes('B') ? 'B+' :
                 counter.innerText.includes('%') ? '%' : '+');
            setTimeout(updateCounter, 20);
        } else {
            if(counter.innerText.includes('B'))
                counter.innerText = target + "B+";
            else if(counter.innerText.includes('%'))
                counter.innerText = target + "%";
            else
                counter.innerText = target + "+";
        }
    };

    updateCounter();
});



// Optional subtle fade-in animation on scroll
const cards = document.querySelectorAll('.service-card');

window.addEventListener('scroll', () => {
    cards.forEach(card => {
        const position = card.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});

// Initial state
cards.forEach(card=>{
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.6s ease";
});


// Optional fade-in animation on scroll
const steps = document.querySelectorAll('.step');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.3 });

steps.forEach(step => {
  step.style.opacity = 0;
  step.style.transform = "translateY(40px)";
  step.style.transition = "0.6s ease";
  observer.observe(step);
});



