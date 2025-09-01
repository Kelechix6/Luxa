
window.addEventListener('DOMContentLoaded', () => {
  const loaderText = document.querySelector('.loader-content');
  if (loaderText) {
    const text = loaderText.textContent;
    loaderText.textContent = '';
    loaderText.style.width = '0';
    let i = 0;
    function typeWriter() {
      if (i <= text.length) {
        loaderText.textContent = text.substring(0, i);
        loaderText.style.width = i + 'ch';
        i++;
        setTimeout(typeWriter, 80);
      }
    }
    typeWriter();
  }

  // GSAP text reveal for #reveal-1, #reveal-2, #reveal-3, #tour
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
      // Smooth text reveal for header
      gsap.from('#header .logo, #header .menu-items li, #header .cta', {
        opacity: 0,
        y: 40,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power2.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: '#header',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });

      // Fade out hero image on scroll (ensure this is present and after registerPlugin)
      gsap.to('#img', {
        opacity: 0,
        duration: 0.8,
        ease: 'power1.out',
        scrollTrigger: {
          trigger: '#img',
          start: 'top 60%',
          end: 'bottom top',
          scrub: true
        }
      });
 
      // Smooth text reveal for #reveal-1 (all children)
      gsap.from('#reveal-1 > *', {
        opacity: 0,
        y: 40,
        duration: 1.1,
        stagger: 0.13,
        ease: 'power2.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: '#reveal-1',
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      });
    gsap.from('#reveal-2', {
      opacity: 0,
      y: 40,
      duration: 1.2,
      delay: 0.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#reveal-2',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
    gsap.from('#reveal-3', {
      opacity: 0,
      y: 40,
      duration: 1.2,
      delay: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#reveal-3',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
    gsap.from('#tour .text', {
      opacity: 0,
      y: 40,
      duration: 1.2,
      delay: 0.2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#tour .text',
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  }
});


// 1. Mobile Nav Animation
const nav = document.querySelector('.nav');
const menu = document.querySelector('.menu-items');

// Create hamburger button if not present
let hamburger = document.querySelector('.hamburger');
if (!hamburger) {
  hamburger = document.createElement('button');
  hamburger.className = 'hamburger';
  hamburger.innerHTML = '<span></span><span></span><span></span>';
  nav.insertBefore(hamburger, menu);
}

// Hamburger styles (quick inline for demo)
hamburger.style.background = 'none';
hamburger.style.border = 'none';
hamburger.style.cursor = 'pointer';
hamburger.style.display = 'flex';
hamburger.style.flexDirection = 'column';
hamburger.style.justifyContent = 'center';
hamburger.style.gap = '4px';
[...hamburger.children].forEach(span => {
  span.style.display = 'block';
  span.style.width = '24px';
  span.style.height = '3px';
  span.style.background = '#fff';
  span.style.borderRadius = '2px';
});

// Hide menu by default on mobile
function checkMobile() {
  if (window.innerWidth < 900) {
    menu.style.display = 'none';
    hamburger.style.display = 'flex';
  } else {
    menu.style.display = 'flex';
    hamburger.style.display = 'none';
  }
}
checkMobile();
window.addEventListener('resize', checkMobile);

// Toggle menu with animation
hamburger.addEventListener('click', () => {
  if (menu.style.display === 'none') {
    menu.style.display = 'flex';
    gsap.fromTo(menu, { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
    gsap.fromTo(menu.querySelectorAll('li'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.3 });
  } else {
    gsap.to(menu, {
      x: 100,
      opacity: 0,
      duration: 0.3,
      onComplete: () => { menu.style.display = 'none'; }
    });
  }
});

// 2. Scroll-triggered Transitions
gsap.registerPlugin(window.ScrollTrigger);

gsap.utils.toArray(['.about', '.services', '.footer']).forEach(section => {
  gsap.from(section, {
    opacity: 0,
    y: 60,
    duration: 3,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });
});

// Animate images in .about and .services
gsap.utils.toArray('.about .grid1 img, .services .img img').forEach(img => {
  gsap.from(img, {
    opacity: 0,
    scale: 0.95,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: img,
      start: 'top 85%',
      toggleActions: 'play none none none'
    }
  });
});

// Animate .main text on load
gsap.from('.main .text .bold', { opacity: 0, y: 40, duration: 1, delay: 0.2 });
gsap.from('.main .text .bot', { opacity: 0, y: 40, duration: 1, delay: 0.5 });
// Text reveal animations for #reveal-1, #reveal-2, #reveal-3, and #tour
gsap.from('#reveal-1', {
  opacity: 0,
  y: 40,
  duration: 1.2,
  delay: 0.2,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '#reveal-1',
    start: 'top 80%',
    toggleActions: 'play none none none'
  }
});
gsap.from('#reveal-2', {
  opacity: 0,
  y: 40,
  duration: 1.2,
  delay: 0.4,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '#reveal-2',
    start: 'top 85%',
    toggleActions: 'play none none none'
  }
});
gsap.from('#reveal-3', {
  opacity: 0,
  y: 40,
  duration: 1.2,
  delay: 0.6,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '#reveal-3',
    start: 'top 85%',
    toggleActions: 'play none none none'
  }
});
gsap.from('#tour .text', {
  opacity: 0,
  y: 40,
  duration: 1.2,
  delay: 0.2,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '#tour .text',
    start: 'top 85%',
    toggleActions: 'play none none none'
  }
});