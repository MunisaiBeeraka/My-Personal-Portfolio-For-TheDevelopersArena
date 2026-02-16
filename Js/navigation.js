const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

// Toggle menu
burger.addEventListener('click', () => {
  burger.classList.toggle('toggle');
  nav.classList.toggle('nav-active');
});

// Keyboard accessibility
burger.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    burger.click();
  }
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // Close mobile menu
    if (nav.classList.contains('nav-active')) {
      burger.classList.remove('toggle');
      nav.classList.remove('nav-active');
    }
  });
});

document.getElementById('submit-btn').addEventListener('click', (e) => {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let valid = true;

  document.querySelectorAll('.error, .success').forEach(el => {
    el.textContent = '';
    el.style.color = '';
    el.classList.remove('show');
  });

  if (name && (name.length < 4 || !/[A-Z]/.test(name))) {
    const nameError = document.querySelector('#name + .error');
    nameError.textContent = 'Name must be 4+ characters with capital letter';
    nameError.style.color = '#e74c3c';
    nameError.classList.add('show');
    valid = false;
} else if (name) {
    const nameSuccess = document.querySelector('#name + .error');
    nameSuccess.textContent = 'Name looks good ✓';
    nameSuccess.style.color = '#27ae60';
    nameSuccess.className = 'show';
}

  if (!email || !emailPattern.test(email)) {
    const emailError = document.querySelector('#email + .error');
    emailError.textContent = 'Valid email is required';
    emailError.style.color = '#e74c3c';
    emailError.classList.add('show');
    valid = false;
  } else {
    const emailSuccess = document.querySelector('#email + .error');
    emailSuccess.textContent = 'Email looks good ✓';
    emailSuccess.style.color = '#27ae60';
    emailSuccess.className = 'show';
  }

  if (!message || message.length < 10) {
    const messageError = document.querySelector('#message + .error');
    messageError.textContent = 'Message must be at least 10 characters';
    messageError.style.color = '#e74c3c';
    messageError.classList.add('show');
    valid = false;
  } else {
    const messageSuccess = document.querySelector('#message + .error');
    messageSuccess.textContent = 'Message looks good ✓';
    messageSuccess.style.color = '#27ae60';
    messageSuccess.className = 'show';
  }

  if (valid) {
    alert('Thank you! Message sent successfully.');
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
  }
});


// Scroll animation for about section
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
  const aboutContent = document.querySelector('.about-content');
  if (aboutContent) {
    observer.observe(aboutContent);
  }
});

const skillsList = document.querySelector('.skills-list');
if (skillsList) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, { threshold: 0.2 });
  observer.observe(skillsList);
}

const contactSection = document.querySelector('#contact');
if (contactSection) {
  observer.observe(contactSection);
}
