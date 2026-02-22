const navBtns = document.querySelectorAll('.nav-btn');
const activeBar = document.querySelector('.active-bar');
const cardHeroInner = document.querySelector('.card-hero-inner');
const forms = document.querySelector('.forms');
const signinForm = document.getElementById('signinForm');
const signupForm = document.getElementById('signupForm');
const loadingOverlay = document.getElementById('loadingOverlay');

navBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    if (view === 'signup') {
      activeBar.classList.add('signup-active');
      cardHeroInner.classList.add('signup-view');
      forms.classList.add('signup-view');
    } else {
      activeBar.classList.remove('signup-active');
      cardHeroInner.classList.remove('signup-view');
      forms.classList.remove('signup-view');
    }
  });
});

function showLoading() {
  loadingOverlay.classList.add('active');
}

function hideLoading() {
  loadingOverlay.classList.remove('active');
}

function showMessage(form, message, type) {
  const messageEl = form.querySelector('.message');
  messageEl.textContent = message;
  messageEl.className = `message ${type}`;
  
  setTimeout(() => {
    messageEl.textContent = '';
    messageEl.className = 'message';
  }, 5000);
}

signinForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('signin-email').value;
  const password = document.getElementById('signin-password').value;

  showLoading();

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    hideLoading();

    if (response.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('username', data.username);
      showMessage(signinForm, '✓ Login successful! Redirecting...', 'success');
      setTimeout(() => window.location.href = '/home.html', 1200);
    } else {
      showMessage(signinForm, data.message || 'Login failed', 'error');
    }
  } catch (error) {
    hideLoading();
    showMessage(signinForm, 'Connection error. Please try again.', 'error');
  }
});

signupForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('signup-username').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;

  if (password.length < 6) {
    showMessage(signupForm, 'Password must be at least 6 characters', 'error');
    return;
  }

  showLoading();

  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });

    const data = await response.json();
    hideLoading();

    if (response.ok) {
      showMessage(signupForm, '✓ Registration successful! Switching to sign in...', 'success');
      signupForm.reset();
      setTimeout(() => {
        navBtns[0].click();
      }, 1800);
    } else {
      showMessage(signupForm, data.message || 'Registration failed', 'error');
    }
  } catch (error) {
    hideLoading();
    showMessage(signupForm, 'Connection error. Please try again.', 'error');
  }
});

const inputs = document.querySelectorAll('input');
inputs.forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.classList.add('focused');
  });
  
  input.addEventListener('blur', function() {
    this.parentElement.classList.remove('focused');
  });
});
