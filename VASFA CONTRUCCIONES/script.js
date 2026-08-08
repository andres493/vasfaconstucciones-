// Menú móvil
var menuToggle = document.getElementById('menuToggle');
var menuClose = document.getElementById('menuClose');
var mobileMenu = document.getElementById('mobileMenu');
var mobileOverlay = document.getElementById('mobileOverlay');

function openMenu(){
  mobileMenu.classList.add('active');
  mobileOverlay.classList.add('active');
  menuToggle.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMenu(){
  mobileMenu.classList.remove('active');
  mobileOverlay.classList.remove('active');
  menuToggle.classList.remove('active');
  document.body.style.overflow = '';
}

if(menuToggle){
  menuToggle.addEventListener('click', function(){
    if(mobileMenu.classList.contains('active')){
      closeMenu();
    } else {
      openMenu();
    }
  });
}

if(menuClose){
  menuClose.addEventListener('click', closeMenu);
}

if(mobileOverlay){
  mobileOverlay.addEventListener('click', closeMenu);
}

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.mobile-nav a').forEach(function(link){
  link.addEventListener('click', closeMenu);
});

// Botón volver arriba
var backToTop = document.getElementById('backToTop');

if(backToTop){
  window.addEventListener('scroll', function(){
    if(window.scrollY > 400){
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
  
  backToTop.addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: 'smooth'});
  });
}

// Scroll Reveal - Intersection Observer
function setupScrollReveal(){
  var reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });
  
  reveals.forEach(function(el){
    observer.observe(el);
  });
}

// Navegación activa al hacer scroll
function setupActiveNav(){
  var sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', function(){
    var scrollPos = window.scrollY + 100;
    
    sections.forEach(function(section){
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      var link = document.querySelector('nav a[href="#' + id + '"]');
      
      if(link){
        if(scrollPos >= top && scrollPos < top + height){
          document.querySelectorAll('nav a.top-link').forEach(function(a){
            a.classList.remove('active');
          });
          link.classList.add('active');
        }
      }
    });
  });
}

// Contadores animados
function animateCounters(){
  var counters = document.querySelectorAll('.hl-num');
  
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        var target = entry.target;
        var text = target.textContent;
        var hasPlus = text.includes('+');
        var hasPercent = text.includes('%');
        var num = parseInt(text.replace(/[^0-9]/g, ''));
        var current = 0;
        var duration = 1500;
        var step = num / (duration / 16);
        
        target.textContent = '0';
        
        var timer = setInterval(function(){
          current += step;
          if(current >= num){
            current = num;
            clearInterval(timer);
          }
          var display = Math.floor(current);
          if(hasPlus) display = '+' + display;
          if(hasPercent) display = display + '%';
          target.textContent = display;
        }, 16);
        
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });
  
  counters.forEach(function(c){
    observer.observe(c);
  });
}

// Inicializar
document.addEventListener('DOMContentLoaded', function(){
  setupScrollReveal();
  setupActiveNav();
  animateCounters();
});