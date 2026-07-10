const serviceForm = document.getElementById('service-request-form');
const statusMessage = document.getElementById('form-status');

const langToggleBtn = document.getElementById('lang-toggle');
const langToggleBtnSmall = document.getElementById('lang-toggle-small');
const toggleLang = document.querySelectorAll("#lang-toggle, #lang-toggle-small");
const translatableElements = document.querySelectorAll('[data-en]');

// Track current language state
let currentLang = 'en';

function translateInterface(lang) {
    translatableElements.forEach(el => {
        const targetText = el.getAttribute(`data-${lang}`);
        
        if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') {
            el.placeholder = targetText;
        } else {
            el.textContent = targetText;
        }
    });
}

toggleLang.forEach(btn => {
    btn.addEventListener('click', () => {
        if (currentLang === 'en') {
            translateInterface('ml');
            document.body.classList.add('lang-ml');
            langToggleBtnSmall.textContent = 'En';
            langToggleBtn.textContent = 'English';
            currentLang = 'ml';
        } else {
            translateInterface('en');
            document.body.classList.remove('lang-ml');
            langToggleBtnSmall.textContent = 'മ';
            langToggleBtn.textContent = 'മലയാളം';
            currentLang = 'en';
        }
    });
});

if (serviceForm) {
  serviceForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const fullName = document.getElementById('full-name').value.trim();
    const phoneNumber = document.getElementById('phone-number').value.trim();
    const serviceType = document.getElementById('service-type').value.trim();
    const serviceLocation = document.getElementById('service-location').value.trim();
    const streetAddress = document.getElementById('street-address').value.trim();

    if (!fullName || !phoneNumber || !serviceType || !serviceLocation || !streetAddress) {
      statusMessage.textContent = 'Please fill in the required fields so we can help you faster.';
      statusMessage.className = 'form-status error';
      return;
    }

    statusMessage.textContent = `Thanks, ${fullName}! We will contact you shortly about your ${serviceType.toLowerCase()} request.`;
    statusMessage.className = 'form-status success';
    alert(`Thank you, ${fullName}! Your ${serviceType.toLowerCase()} request has been submitted. We will contact you shortly at ${phoneNumber}.`);
    serviceForm.reset();
  });
}
