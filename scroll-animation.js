const hiddenElements =
document.querySelectorAll(
".featured, .about, .why-us, .gallery, .contact"
);

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach((el)=>{

    el.classList.add("hidden");

    observer.observe(el);

});

// --- Efek Dinamis Navbar ---
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    // Jika halaman di-scroll lebih dari 50px ke bawah
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});